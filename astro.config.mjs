import { designSource } from '@hussard-group/design/dev-resolve';
import { createAstroHierarchyConfig } from '@hussard-group/design/vite';
import { sharedSource } from '@sinstry-research/shared-ts/dev-resolve';
import { defineConfig } from 'astro/config';

const hierarchy = createAstroHierarchyConfig();

export default defineConfig({
    site: 'https://hussard.group',
    output: 'static',
    compressHTML: true,
    trailingSlash: 'never',
    i18n: {
        defaultLocale: 'en',
        locales: ['en', 'fr'],
        routing: {
            prefixDefaultLocale: false,
        },
    },
    build: {
        inlineStylesheets: 'auto',
    },
    markdown: {
        syntaxHighlight: false,
    },
    security: {
        csp: {
            scriptDirective: {
                resources: [
                    { resource: "'self'", kind: 'element' },
                    { resource: "'unsafe-hashes'", kind: 'attribute' },
                ],
            },
            styleDirective: {
                resources: [
                    { resource: "'self'", kind: 'element' },
                    { resource: "'unsafe-inline'", kind: 'attribute' },
                ],
            },
            directives: [
                "default-src 'self'",
                "img-src 'self' data:",
                "media-src 'self'",
                "font-src 'self'",
                "connect-src 'self'",
                "worker-src 'self'",
                "manifest-src 'self'",
                "object-src 'none'",
                "base-uri 'none'",
                "form-action 'self'",
                'upgrade-insecure-requests',
            ],
        },
    },
    vite: {
        plugins: [...hierarchy.vitePlugins, designSource(), sharedSource()],
        build: {
            target: 'esnext',
            reportCompressedSize: false,
        },
        optimizeDeps: {
            exclude: ['@hussard-group/design', '@sinstry-research/shared-ts'],
        },
        server: {
            fs: {
                allow: ['..'],
            },
        },
    },
});
