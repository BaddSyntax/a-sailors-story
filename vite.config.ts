import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { defaultClientConditions, defineConfig } from 'vite';
import pkg from './package.json' with { type: 'json' };

/** Builds are numbered by the commit that will hold them. */
const build = () => { try { return 1 + Number(execSync('git rev-list --count HEAD').toString()); } catch { return 0; } };

// The build is a single file: game/index.html holds the script and styles, and works when opened straight from disk.
// A folder `private` beside this file holds units that are not in this repository. `--mode private` builds them into game/ass.html, which stays on this computer; the dev server shows them unless GAME_PUBLIC is set.
export default defineConfig(({ mode, command, isPreview }) => { const own = mode === 'private' || (command === 'serve' && !isPreview && !process.env.GAME_PUBLIC && existsSync(new URL('private/data.ts', import.meta.url))), file = own ? 'ass.html' : 'index.html'; return {
  root: 'src',
  resolve: { conditions: [...(own ? ['private'] : []), ...defaultClientConditions] },
  base: './',
  define: { __VERSION__: JSON.stringify(pkg.version), __BUILD__: String(build()), __BUILT__: JSON.stringify(new Date().toISOString().slice(0, 16).replace('T', ' ') + ' UTC') },
  build: {
    outDir: '../game', emptyOutDir: false, target: 'es2022', modulePreload: false, chunkSizeWarningLimit: 1500,
    rollupOptions: { output: { format: 'iife', entryFileNames: 'game.js', assetFileNames: 'game[extname]' } },
  },
  plugins: [{
    name: 'single-file', enforce: 'post',
    generateBundle(_, bundle) {
      const page = bundle['index.html'], tag = /[ \t]*<script[^>]*src="\.\/game\.js"[^>]*><\/script>\n?/;
      const js = bundle['game.js']; if (page?.type !== 'asset' || js?.type !== 'chunk' || !tag.test(String(page.source))) throw new Error('single-file: nothing to put in the page');
      // Sequences that would end or confuse an inline script are escaped; both only ever occur inside strings.
      const code = js.code.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');
      page.source = String(page.source).replace(tag, '').replace('</body>', () => `<script>\n${code}</script>\n</body>`); delete bundle['game.js'];
      const left = Object.keys(bundle).filter((f) => f !== 'index.html'); if (left.length) throw new Error('single-file: extra files ' + left.join(', ')); page.fileName = file;
    },
  }],
}; });
