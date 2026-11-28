import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  build: { assetsInlineLimit: 100_000, modulePreload: false },
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'offline-presentation',
      apply: 'build',
      enforce: 'post',
      generateBundle(_, bundle) {
        const html = bundle['index.html']
        if (html?.type !== 'asset') this.error('Expected the presentation entry point')
        // Keep the normal site build and add a double-clickable copy with its fonts.
        const offline = String(html.source)
          .replace(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g, (_, url: string) => {
            const chunk = bundle[url.replace(/^\//, '')]
            if (chunk?.type !== 'chunk') this.error('Missing offline script: ' + url)
            return '<script type="module">' + chunk.code.replace(/<\/script/gi, '<\\/script') + '</script>'
          })
          .replace(/<link\b[^>]*\bhref="([^"]+\.css)"[^>]*>/g, (_, url: string) => {
            const css = bundle[url.replace(/^\//, '')]
            if (css?.type !== 'asset') this.error('Missing offline stylesheet: ' + url)
            return '<style>' + css.source + '</style>'
          })
        this.emitFile({ type: 'asset', fileName: 'presentation.html', source: offline })
      },
    },
  ],
})
