import { describe, expect, it } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { auditDist } from '@sinstry-research/shared-ts/seo/build';
import { SINSTRY_URL, SITE_URL } from '../src/lib/site';
import worker from '../worker';

const DIST = resolve(import.meta.dirname, '../dist');

describe('hussard.group built SEO verification', () => {
    it('passes full structural, protocol, graph, and information-theoretic audit on dist/', () => {
        expect(existsSync(DIST)).toBe(true);
        const report = auditDist(DIST, {
            origin: SITE_URL,
            thresholds: {
                maxClickDepth: 2,
                minEntropyBits: 2.5,
                minJensenDivergence: 0.12,
                minFiedlerValue: 1e-4,
            },
        });

        expect(report.errors).toEqual([]);
        expect(report.valid).toBe(true);
        expect(report.fiedlerValue).toBeGreaterThan(0);
        expect(report.maxClickDepth).toBeLessThanOrEqual(2);
        expect(report.pages.length).toBe(8);

        const homeHtml = readFileSync(resolve(DIST, 'index.html'), 'utf8');
        expect(homeHtml).toContain(`"@id":"${SITE_URL}/#organization"`);
        expect(homeHtml).toContain(`"@id":"${SINSTRY_URL}/#organization"`);
        expect(homeHtml).not.toContain('EMAIL');
        expect(homeHtml).not.toContain("content['site.description']");
        expect(homeHtml).toContain(SINSTRY_URL);

        const headers = readFileSync(resolve(DIST, '_headers'), 'utf8');
        expect(headers).not.toContain('*/');
        expect(headers).toContain('Speculation-Rules');
        expect(headers).toContain('Use-As-Dictionary');

        const sitemap = readFileSync(resolve(DIST, 'sitemap.xml'), 'utf8');
        expect(sitemap).toContain('<video:video>');
        expect(sitemap).toContain('hreflang="x-default"');

        const md = readFileSync(resolve(DIST, '__md/index.md'), 'utf8');
        expect(md).toContain('SINSTRY');
    });

    it('negotiates text/markdown and adds noindex on preview hosts in worker.ts', async () => {
        const assets = {
            fetch: async (input: Request | string | URL) => {
                const raw =
                    typeof input === 'string'
                        ? input
                        : input instanceof URL
                          ? input.href
                          : input.url;
                const url = new URL(raw);
                if (url.pathname === '/__md/index.md') {
                    return new Response(readFileSync(resolve(DIST, '__md/index.md'), 'utf8'), {
                        status: 200,
                    });
                }
                return new Response(readFileSync(resolve(DIST, 'index.html'), 'utf8'), {
                    status: 200,
                    headers: { 'Content-Type': 'text/html; charset=utf-8' },
                });
            },
        };

        const htmlRes = await worker.fetch(new Request(`${SITE_URL}/`), { ASSETS: assets });
        expect(htmlRes.headers.get('Vary')).toContain('Accept');
        expect(htmlRes.headers.get('X-Robots-Tag')).toBeNull();

        const mdRes = await worker.fetch(
            new Request(`${SITE_URL}/`, { headers: { Accept: 'text/markdown' } }),
            { ASSETS: assets },
        );
        expect(mdRes.headers.get('Content-Type')).toBe('text/markdown; charset=utf-8');
        expect(Number(mdRes.headers.get('x-markdown-tokens'))).toBeGreaterThan(20);

        const previewRes = await worker.fetch(
            new Request('https://preview.hussard-website.workers.dev/'),
            { ASSETS: assets },
        );
        expect(previewRes.headers.get('X-Robots-Tag')).toBe('noindex, nofollow');
    });
});
