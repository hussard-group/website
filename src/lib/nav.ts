import {
    MOUSE_REVEAL_ZONE_HEIGHT,
    SCROLL_AT_TOP_PX,
    SCROLL_DELTA_THRESHOLD,
    SCROLL_TOP_THRESHOLD,
} from '@hussard-group/design/platform';
import { BreakpointLgRem } from '@hussard-group/design/tokens/responsive';

export interface ScrollState {
    readonly atTop: boolean;
    readonly hidden: boolean;
}

export function nextScrollState(y: number, lastY: number, hidden: boolean): ScrollState {
    const atTop = y <= SCROLL_AT_TOP_PX;
    const delta = y - lastY;
    let nextHidden = hidden;

    if (y <= SCROLL_TOP_THRESHOLD) nextHidden = false;
    else if (delta > SCROLL_DELTA_THRESHOLD) nextHidden = true;
    else if (delta < -SCROLL_DELTA_THRESHOLD) nextHidden = false;

    return { atTop, hidden: nextHidden };
}

export function bindNav(header: HTMLElement | null): () => void {
    if (!header) return () => {};

    const themeTop = header.dataset.themeTop ?? 'dark';
    let lastY = window.scrollY;
    let hidden = false;
    let frame = 0;

    const set = (key: string, value: string) => {
        if (header.dataset[key] !== value) header.dataset[key] = value;
    };

    const apply = () => {
        frame = 0;
        const y = window.scrollY;
        const next = nextScrollState(y, lastY, hidden);
        hidden = next.hidden;
        lastY = y;

        set('atTop', String(next.atTop));
        set('scrolled', String(!next.atTop));
        set('hidden', String(hidden));
        set('theme', next.atTop ? themeTop : 'light');
    };

    const schedule = () => {
        if (frame) return;
        frame = requestAnimationFrame(apply);
    };

    const reveal = (event: PointerEvent) => {
        if (!hidden || event.clientY > MOUSE_REVEAL_ZONE_HEIGHT) return;
        hidden = false;
        set('hidden', 'false');
    };

    const dialog = document.getElementById('mobile-nav');
    const trigger = header.querySelector<HTMLElement>('[aria-controls="mobile-nav"]');
    const cleanups: (() => void)[] = [];

    const suffix = `${window.location.search}${window.location.hash}`;
    if (suffix) {
        for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-locale-link]')) {
            const href = link.getAttribute('href');
            if (href && !href.includes('?')) link.setAttribute('href', `${href}${suffix}`);
        }
    }

    const panel = document.getElementById('locale-menu');
    const panelTrigger = header.querySelector<HTMLElement>('[aria-controls="locale-menu"]');
    if (panel && panelTrigger) {
        const syncPanel = () =>
            panelTrigger.setAttribute('aria-expanded', String(panel.matches(':popover-open')));

        panel.addEventListener('toggle', syncPanel);
        cleanups.push(() => panel.removeEventListener('toggle', syncPanel));
        syncPanel();
    }

    if (dialog instanceof HTMLDialogElement) {
        const sync = () => trigger?.setAttribute('aria-expanded', String(dialog.open));
        const close = () => dialog.close();
        const desktop = window.matchMedia(`(width >= ${BreakpointLgRem()}rem)`);
        const closeAtDesktop = () => {
            if (desktop.matches) close();
        };
        const onDialogClick = (event: MouseEvent) => {
            if (event.target === dialog) close();
        };

        dialog.addEventListener('toggle', sync);
        dialog.addEventListener('click', onDialogClick);
        desktop.addEventListener('change', closeAtDesktop);
        cleanups.push(() => {
            dialog.removeEventListener('toggle', sync);
            dialog.removeEventListener('click', onDialogClick);
            desktop.removeEventListener('change', closeAtDesktop);
        });

        for (const link of dialog.querySelectorAll('a')) {
            link.addEventListener('click', close);
            cleanups.push(() => link.removeEventListener('click', close));
        }

        sync();
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('pointermove', reveal, { passive: true });
    window.addEventListener('pageshow', apply);
    apply();

    return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('pointermove', reveal);
        window.removeEventListener('pageshow', apply);
        for (const cleanup of cleanups) cleanup();
    };
}
