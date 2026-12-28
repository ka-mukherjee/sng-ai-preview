import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const isGitHubPages =
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env
    ?.GITHUB_PAGES === 'true';

export default defineConfig({
  base: isGitHubPages ? '/sng-ai-preview/' : '/',
  plugins: [react(), tailwindcss()],
});
