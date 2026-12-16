import { vitePreprocess } from '@astrojs/svelte';
import { designSveltePreprocess } from '@hussard-group/design/vite';

export default {
    preprocess: [designSveltePreprocess(), vitePreprocess()],
};
