import { defineConfig } from 'vite';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';
import path from 'node:path';

export default defineConfig({
  base: '',
  plugins: [
    createSvgIconsPlugin({
      iconDirs: [path.resolve(__dirname, 'src/icons')],
      symbolId: '[name]',
      inject: 'body-last',
    }),
  ],
  server: {
    open: 'index.html',
    host: true,
  },
});
