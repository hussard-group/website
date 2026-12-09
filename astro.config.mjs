import { designSource } from '@hussard-group/design/dev-resolve';
import { createAstroHierarchyConfig } from '@hussard-group/design/vite';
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
            exclude: ['@hussard-group/design'],
        },
        server: {
            fs: {
                allow: ['..'],
            },
        },
    },
});
