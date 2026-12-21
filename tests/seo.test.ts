import { describe, expect, it } from 'bun:test';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { auditDist } from '@hussard-group/shared-ts/seo/build';
import { HUSSARD_AI_URL, SITE_URL } from '../src/lib/site';

const DIST = resolve(import.meta.dirname, '../dist');

describe('hussard.group built SEO verification', () => {
    it('passes full structural, protocol, graph, and information-theoretic audit on dist/', async () => {
        expect(existsSync(DIST)).toBe(true);
        const report = await auditDist(DIST, {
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
        expect(homeHtml).toContain(`"@id":"${HUSSARD_AI_URL}/#organization"`);
        expect(homeHtml).not.toContain('EMAIL');
        expect(homeHtml).not.toContain("content['site.description']");
        expect(homeHtml).toContain(HUSSARD_AI_URL);

        const headers = readFileSync(resolve(DIST, '_headers'), 'utf8');
        expect(headers).not.toContain('*/');
        expect(headers).toContain('Speculation-Rules');
        expect(headers).toContain('Use-As-Dictionary');

        const sitemap = readFileSync(resolve(DIST, 'sitemap.xml'), 'utf8');
        expect(sitemap).toContain(`<loc>${SITE_URL}/</loc>`);
        expect(sitemap).toContain('hreflang="x-default"');

        const md = readFileSync(resolve(DIST, '__md/index.md'), 'utf8');
        expect(md).toContain('Hussard AI');
    });
});
