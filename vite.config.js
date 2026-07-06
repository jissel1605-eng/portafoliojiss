import { defineConfig } from 'vite';
import purgeCss from 'vite-plugin-purgecss';

export default defineConfig({
  base: process.env.DEPLOY_BASE_URL || '/',
  build: {
    minify: 'esbuild',
    cssMinify: true
  },
  plugins: [
    purgeCss({
      content: ['./index.html', './src/**/*.js']
    })
  ]
});