import { describe, expect, it } from 'bun:test';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const read = (path: string): string => readFileSync(resolve(root, path), 'utf8');

describe('marketing body typography', () => {
    it('keeps section copy on the canonical body-large role', () => {
        for (const path of [
            'src/components/Company.astro',
            'src/components/Enemy.astro',
            'src/components/Manifesto.astro',
        ]) {
            expect(read(path)).toContain('typo-body-lg');
        }
    });
});
