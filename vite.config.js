import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  build: {
    rollupOptions: {
      input: Object.fromEntries(
        ['index.html', '01-html-css/index.html', '02-react-typescript/index.html', '03-debugging-qa/debugging.html', '03-debugging-qa/corrected.html'].map(
          path => [path, fileURLToPath(new URL(path, import.meta.url))]
        )
      )
    }
  }
});
