/* Native smooth scrolling, reduced-motion aware. The platform owns
   interruptibility, viewport clamping and scroll-margin; no rect math. */

const REDUCED = '(prefers-reduced-motion: reduce)';

export const scrollToEl = (target: Element | string): void => {
    const el = typeof target === 'string' ? document.getElementById(target) : target;
    if (!el) return;
    el.scrollIntoView({
        block: 'start',
        behavior: window.matchMedia(REDUCED).matches ? 'auto' : 'smooth',
    });
};
