import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const rootDir = process.cwd();
const tmpWork = fs.mkdtempSync(path.join(os.tmpdir(), 'taj-cf-zip-'));
const pkgRoot = path.join(tmpWork, 'taj-furniture-website');
const publicZipPath = path.join(rootDir, 'public', 'taj-furniture-website.zip');

function copyDirFiltered(src, dest, excludeRelPaths = new Set()) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const relPath = path.relative(rootDir, srcPath);
    if (excludeRelPaths.has(relPath)) continue;
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirFiltered(srcPath, destPath, excludeRelPaths);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

try {
  // 1. Generate clean production dist/ build via Vite for Cloudflare Pages Direct Upload
  //    (Ensures NODE_ENV=production and strips transient AI Studio dev keys from portable dist/)
  execFileSync('npm', ['run', 'build'], {
    cwd: rootDir,
    stdio: 'inherit',
    env: {
      ...process.env,
      NODE_ENV: 'production',
      VITE_GOOGLE_MAPS_API_KEY: '',
      VITE_EXPORT_BUILD: 'true',
    },
  });

  const distDir = path.join(rootDir, 'dist');
  const distIndex = path.join(distDir, 'index.html');
  if (!fs.existsSync(distIndex)) {
    throw new Error('Production build failed: dist/index.html is missing');
  }

  fs.mkdirSync(pkgRoot, { recursive: true });

  // 2. Copy actual generated dist/ folder directly into package root
  copyDirFiltered(distDir, path.join(pkgRoot, 'dist'));

  // 3. Copy complete project configuration and source files
  const rootFilesToCopy = [
    'package.json',
    'index.html',
    'vite.config.ts',
    'tsconfig.json',
    'metadata.json',
    '.env.example',
    '.gitignore',
  ];
  for (const fileName of rootFilesToCopy) {
    const srcFile = path.join(rootDir, fileName);
    if (fs.existsSync(srcFile)) {
      fs.copyFileSync(srcFile, path.join(pkgRoot, fileName));
    }
  }

  copyDirFiltered(path.join(rootDir, 'src'), path.join(pkgRoot, 'src'));
  if (fs.existsSync(path.join(rootDir, 'scripts'))) {
    copyDirFiltered(path.join(rootDir, 'scripts'), path.join(pkgRoot, 'scripts'));
  }

  // Copy public/ excluding the generated ZIP archive itself and temporary reference uploads
  if (fs.existsSync(path.join(rootDir, 'public'))) {
    copyDirFiltered(
      path.join(rootDir, 'public'),
      path.join(pkgRoot, 'public'),
      new Set(['public/taj-furniture-website.zip', 'public/assets/aistudio'])
    );
  }

  // 4. Write concise deployment README
  const readmeContent = `# Taj Furniture — Complete Project & Cloudflare Pages Build

## Cloudflare Pages Direct Upload (\`dist/\`)
The \`dist/\` folder inside this archive contains the complete, production-ready Vite build:
- \`dist/index.html\`
- \`dist/assets/\` (compiled production CSS & JavaScript bundles)
- \`dist/src/assets/images/\` (showroom & furniture photographs)

Upload the \`dist\` folder directly via **Cloudflare Pages → Workers & Pages → Create → Direct Upload**.

## Rebuilding From Source
1. \`npm install\`
2. \`npm run build\` (outputs production files to \`dist/\`)
3. \`npm run preview\` (preview the production build locally)
`;
  fs.writeFileSync(path.join(pkgRoot, 'README.md'), readmeContent, 'utf8');

  // 5. Create complete ZIP archive at public/taj-furniture-website.zip
  fs.mkdirSync(path.dirname(publicZipPath), { recursive: true });
  const pyScript = `
import os, zipfile, sys

src_dir = sys.argv[1]
zip_path = sys.argv[2]
base_parent = os.path.dirname(src_dir)

with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zf:
    for root, dirs, files in os.walk(src_dir):
        dirs.sort()
        for f in sorted(files):
            full_path = os.path.join(root, f)
            arcname = os.path.relpath(full_path, base_parent)
            zf.write(full_path, arcname)
`;
  execFileSync('python3', ['-c', pyScript, pkgRoot, publicZipPath], { stdio: 'inherit' });

  const zipSizeMb = (fs.statSync(publicZipPath).size / (1024 * 1024)).toFixed(2);
  console.log(`Created complete project + dist ZIP: ${publicZipPath} (${zipSizeMb} MB)`);
} finally {
  fs.rmSync(tmpWork, { recursive: true, force: true });
}
