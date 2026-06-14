import { defineConfig } from 'vite';
import { resolve } from 'path';
import { readdirSync } from 'fs';
const root = resolve(__dirname, 'event-hive');
const htmlInputs = Object.fromEntries(
  readdirSync(root).filter(f => f.endsWith('.html')).map(f => [f.replace('.html',''), resolve(root, f)])
);
export default defineConfig({
  root,
  server: { port: 8080, host: '::' },
  build: { outDir: resolve(__dirname, 'dist'), emptyOutDir: true, rollupOptions: { input: htmlInputs } }
});