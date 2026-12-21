import { describe, expect, it } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const read = (path: string): Buffer => readFileSync(resolve(root, path));
const text = (path: string): string => read(path).toString('utf8');
const UNSAFE_SVG_RE = /<script|<image|<foreignObject/;

describe('generated brand assets', () => {
    it('ships the complete favicon and PWA stack', () => {
        for (const path of [
            'public/favicon.svg',
            'public/favicon.ico',
            'public/apple-touch-icon.png',
            'public/icon-192.png',
            'public/icon-512.png',
            'public/icon-maskable-512.png',
            'public/logo.svg',
        ])
            expect(read(path).byteLength).toBeGreaterThan(0);
    });

    it('removes the legacy duplicate logo files', () => {
        for (const path of [
            'public/assets/favicon.svg',
            'public/assets/hussard-group.svg',
            'public/assets/logo.svg',
            'public/assets/logo-light.svg',
        ])
            expect(existsSync(resolve(root, path))).toBe(false);
    });

    it('keeps the svg self-contained and linked', () => {
        const svg = text('public/favicon.svg');
        expect(svg).toContain('viewBox="0 0 512 512"');
        expect(svg).toContain('prefers-color-scheme: dark');
        expect(svg).not.toMatch(UNSAFE_SVG_RE);

        const layout = text('src/layouts/Layout.astro');
        expect(layout).toContain('href="/favicon.ico" sizes="32x32"');
        expect(layout).toContain('href="/favicon.svg"');
        expect(layout).toContain('href="/apple-touch-icon.png"');
    });

    it('declares the non-maskable and maskable icons separately', () => {
        const manifest = JSON.parse(text('public/manifest.json')) as {
            icons: Array<{ src: string; purpose: string }>;
        };
        const purposed = new Map(manifest.icons.map((icon) => [icon.src, icon.purpose]));
        expect(purposed.get('/icon-192.png')).toBe('any');
        expect(purposed.get('/icon-512.png')).toBe('any');
        expect(purposed.get('/icon-maskable-512.png')).toBe('maskable');
    });
});
