import { designSource } from '@sinstry-research/design/dev-resolve';
import { createAstroHierarchyConfig } from '@sinstry-research/design/vite';
import { defineConfig } from 'astro/config';

const hierarchy = createAstroHierarchyConfig();

export default defineConfig({
    output: 'static',
    compressHTML: true,
    trailingSlash: 'never',
    prefetch: {
        prefetchAll: true,
        defaultStrategy: 'hover',
    },
    build: {
        inlineStylesheets: 'auto',
    },
    vite: {
        plugins: [...hierarchy.vitePlugins, designSource()],
        build: {
            target: 'esnext',
            reportCompressedSize: false,
        },
        optimizeDeps: {
            exclude: ['@sinstry-research/design'],
        },
        server: {
            fs: {
                allow: ['..'],
            },
        },
    },
});
