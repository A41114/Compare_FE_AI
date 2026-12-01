// Build app React thành Chrome extension (Manifest V3) trong thư mục build/.
// Dùng: REACT_APP_BACKEND_URL=https://ten-app.onrender.com npm run build:extension
const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const buildDir = path.join(root, 'build');
const extDir = path.join(root, 'extension');

const env = {
  ...process.env,
  // MV3 cấm script inline -> không nhúng runtime chunk vào index.html
  INLINE_RUNTIME_CHUNK: 'false',
  GENERATE_SOURCEMAP: 'false',
  // Đường dẫn tài nguyên tương đối với gốc extension
  PUBLIC_URL: '/',
};

const result = spawnSync(
  process.execPath,
  [require.resolve('react-scripts/scripts/build')],
  { cwd: root, env, stdio: 'inherit' }
);
if (result.status !== 0) process.exit(result.status || 1);

// Chép manifest, background, trang Tùy chọn vào build/
for (const file of fs.readdirSync(extDir)) {
  fs.copyFileSync(path.join(extDir, file), path.join(buildDir, file));
}

// URL backend mặc định cho trang Tùy chọn (app đọc từ REACT_APP_BACKEND_URL lúc build)
const defaultUrl = process.env.REACT_APP_BACKEND_URL || readDotEnvUrl() || 'http://localhost:8080';
fs.writeFileSync(
  path.join(buildDir, 'ext-config.js'),
  `self.EXT_DEFAULT_BACKEND_URL = ${JSON.stringify(defaultUrl)};\n`
);

// Bỏ link tới web-app manifest (manifest.json giờ là manifest của extension)
const indexPath = path.join(buildDir, 'index.html');
const html = fs.readFileSync(indexPath, 'utf8')
  .replace(/<link rel="manifest"[^>]*>/, '');
fs.writeFileSync(indexPath, html);

console.log(`\nExtension sẵn sàng trong build/ (backend mặc định: ${defaultUrl}).`);
console.log('Mở chrome://extensions, bật Developer mode, chọn "Load unpacked" rồi chọn thư mục build/.');

function readDotEnvUrl() {
  for (const name of ['.env.production.local', '.env.local', '.env.production', '.env']) {
    const p = path.join(root, name);
    if (!fs.existsSync(p)) continue;
    const m = fs.readFileSync(p, 'utf8').match(/^REACT_APP_BACKEND_URL=(.*)$/m);
    if (m && m[1].trim()) return m[1].trim();
  }
  return null;
}
