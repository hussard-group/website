/* Native smooth scrolling, reduced-motion aware. The platform owns
   interruptibility and velocity; no animation library involved. */

const REDUCED = '(prefers-reduced-motion: reduce)';

export const scrollToY = (target: number): void => {
    const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const top = Math.min(Math.max(target, 0), max);
    window.scrollTo({ top, behavior: window.matchMedia(REDUCED).matches ? 'auto' : 'smooth' });
};

export const scrollToEl = (target: Element | string): void => {
    const el = typeof target === 'string' ? document.getElementById(target) : target;
    if (!el) return;
    const margin = Number.parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    scrollToY(el.getBoundingClientRect().top + window.scrollY - margin);
};
