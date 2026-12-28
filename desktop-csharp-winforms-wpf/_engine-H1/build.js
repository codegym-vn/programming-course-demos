// node build.js — ghép common.css + layout.js + common.js vào từng trang
const fs = require('fs'), path = require('path');
const D = __dirname, ROOT = path.join(D, '..');
const PAGES = {
  'anchor-va-dock': 'module-2-winforms-co-ban/2-3-bo-cuc/anchor-va-dock',
  'table-flow-split': 'module-2-winforms-co-ban/2-3-bo-cuc/table-flow-split',
  'grid-auto-sao-px': 'module-4-wpf-xaml/4-2-bo-cuc-wpf/grid-auto-sao-px',
  'panel-wpf': 'module-4-wpf-xaml/4-2-bo-cuc-wpf/panel-wpf'
};
const css = fs.readFileSync(path.join(D, 'common.css'), 'utf8');
const js = fs.readFileSync(path.join(D, 'layout.js'), 'utf8').replace(/^if \(typeof module.*$/m, '') + '\n' + fs.readFileSync(path.join(D, 'common.js'), 'utf8');
for (const [slug, out] of Object.entries(PAGES)) {
  const src = path.join(D, 'pages', slug + '.html');
  if (!fs.existsSync(src)) continue;
  let html = fs.readFileSync(src, 'utf8');
  html = html.replace('/*@CSS*/', () => css).replace('/*@JS*/', () => js);
  const dir = path.join(ROOT, out);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'index.html'), html);
  console.log('built', out, html.length);
}
