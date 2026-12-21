import { resolve } from 'node:path';
import { emitArtifacts } from '@hussard-group/shared-ts/seo/build';
import { buildEmitPlan } from '../src/seo/manifest.js';

const distDir = resolve(process.argv[2] ?? 'dist');
const rootDir = resolve(import.meta.dirname, '..');

await emitArtifacts(distDir, await buildEmitPlan(rootDir));
console.log(
    `emit-seo: generated sitemap, robots, headers, speculation, feeds, llms, and markdown mirrors in ${distDir}`,
);
