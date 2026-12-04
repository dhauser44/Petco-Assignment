import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export default defineConfig({
  plugins: [
    {
      name: 'include-submission',
      apply: 'build',
      generateBundle() {
        this.emitFile({
          type: 'asset',
          fileName: 'SUBMISSION.md',
          source: readFileSync(new URL('./SUBMISSION.md', import.meta.url))
        });
      }
    }
  ],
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
