import { defineConfig } from 'vite';

export default defineConfig({
    publicDir: false,
    build: {
        target: ['chrome111', 'edge111', 'firefox114', 'safari14'],
        outDir: 'www/assets',
        emptyOutDir: false,
        minify: true,
        lib: {
            entry: 'assets/monitoring.js',
            formats: ['iife'],
            name: 'KofeinMonitoring',
            fileName: () => 'monitoring.js',
        },
    },
});
