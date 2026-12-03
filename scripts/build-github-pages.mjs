import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const outDir = path.join(rootDir, 'github-pages');
const tmpImgDir = fs.mkdtempSync(path.join(os.tmpdir(), 'taj-gh-pages-'));

try {
  // Build production bundle with empty VITE_GOOGLE_MAPS_API_KEY so public GitHub Pages
  // uses the key-free Google Maps iframe embed and never leaks private keys.
  execFileSync('npx', ['vite', 'build'], {
    cwd: rootDir,
    stdio: 'inherit',
    env: {
      ...process.env,
      VITE_GOOGLE_MAPS_API_KEY: '',
    },
  });

  const distHtmlPath = path.join(distDir, 'index.html');
  let html = fs.readFileSync(distHtmlPath, 'utf8');

  const assetsDir = path.join(distDir, 'assets');
  const assetFiles = fs.readdirSync(assetsDir);
  const cssFile = assetFiles.find((f) => f.endsWith('.css'));
  const jsFile = assetFiles.find((f) => f.endsWith('.js'));

  if (!cssFile || !jsFile) {
    throw new Error('Expected built CSS and JS files in dist/assets');
  }

  const cssContent = fs.readFileSync(path.join(assetsDir, cssFile), 'utf8');
  let jsContent = fs.readFileSync(path.join(assetsDir, jsFile), 'utf8');

  // Optimize and inline all generated furniture images as base64 data URIs
  const srcImgDir = path.join(rootDir, 'src', 'assets', 'images');
  const imageFiles = fs.readdirSync(srcImgDir).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));

  for (const imgName of imageFiles) {
    const srcPath = path.join(srcImgDir, imgName);
    const optPath = path.join(tmpImgDir, imgName);
    const maxDim = imgName.startsWith('hero_') ? '1600x1600>' : '1200x1200>';

    execFileSync('convert', [srcPath, '-strip', '-interlace', 'Plane', '-quality', '82', '-resize', maxDim, optPath]);

    const base64 = fs.readFileSync(optPath).toString('base64');
    const dataUri = `data:image/jpeg;base64,${base64}`;
    const targetUrl = `/src/assets/images/${imgName}`;
    jsContent = jsContent.split(targetUrl).join(dataUri);
  }

  // Prevent premature </script> or </style> termination inside inline blocks
  const safeJsContent = jsContent.replace(/<\/script>/gi, '<\\/script>');
  const safeCssContent = cssContent.replace(/<\/style>/gi, '<\\/style>');

  // Remove external script & stylesheet tags and inject inline CSS in <head> and inline JS before </body>
  html = html.replace(/<link\b[^>]*rel=["']stylesheet["'][^>]*>/gi, '');
  html = html.replace(/<script\b[^>]*type=["']module["'][^>]*src=["'][^"']*["'][^>]*><\/script>/gi, '');
  html = html.replace('</head>', () => `    <style>${safeCssContent}</style>\n  </head>`);
  html = html.replace('</body>', () => `    <script type="module">${safeJsContent}</script>\n  </body>`);

  fs.mkdirSync(outDir, { recursive: true });
  const outHtmlPath = path.join(outDir, 'index.html');
  fs.writeFileSync(outHtmlPath, html, 'utf8');

  const sizeMb = (fs.statSync(outHtmlPath).size / (1024 * 1024)).toFixed(2);
  console.log(`Built self-contained GitHub Pages file: ${outHtmlPath} (${sizeMb} MB)`);
} finally {
  fs.rmSync(tmpImgDir, { recursive: true, force: true });
}
