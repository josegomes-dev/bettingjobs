import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { resolve } from 'node:path';
export default defineConfig({plugins:[react(),tailwindcss()],base:'/',build:{outDir:'dist-be',rollupOptions:{input:{nl:resolve('be.html'),fr:resolve('fr/index.html')}}}});
