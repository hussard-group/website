/* Fits the zoom mask word to its container: measures the rendered string
   once per resize (canvas text metrics) and writes the largest font-size
   that keeps the word inside the pin box. Layout-time work only — scroll
   motion is pure CSS scroll-driven animation. */

const WORD_W = 0.82;

export const fit = (els: Iterable<HTMLElement>): (() => void) => {
    const items: { pin: HTMLElement; text: SVGTextElement }[] = [];
    for (const el of els) {
        const pin = el.querySelector<HTMLElement>('.zoom-pin');
        const text = el.querySelector<SVGTextElement>('.zoom-word-text');
        if (pin && text) items.push({ pin, text });
    }
    if (!items.length) return () => {};
    const ctx = document.createElement('canvas').getContext('2d');

    const layout = () => {
        if (!ctx) return;
        for (const { pin, text } of items) {
            const { width: w, height: h } = pin.getBoundingClientRect();
            if (!w || !h) continue;
            const cs = getComputedStyle(text);
            ctx.font = `${cs.fontWeight} 100px ${cs.fontFamily}`;
            if ('letterSpacing' in ctx) ctx.letterSpacing = cs.letterSpacing;
            const wordW = ctx.measureText(text.textContent ?? '').width || 1;
            text.setAttribute('font-size', String(Math.min((WORD_W * w) / wordW, h / 72) * 100));
        }
    };

    layout();
    document.fonts?.ready.then(layout);
    window.addEventListener('resize', layout, { passive: true });
    return () => window.removeEventListener('resize', layout);
};
