// Trang Tùy chọn chạy cùng origin chrome-extension://<id> với app,
// nên dùng chung localStorage key "backendUrl" mà src/apiConfig.js đọc.
const KEY = 'backendUrl';
const defaultUrl = (self.EXT_DEFAULT_BACKEND_URL || 'http://localhost:8080').replace(/\/+$/, '');
const input = document.getElementById('backendUrl');
const status = document.getElementById('status');

document.getElementById('defaultUrl').textContent = defaultUrl;
input.value = localStorage.getItem(KEY) || defaultUrl;

function show(msg, ok = true) {
  status.style.color = ok ? '#0a7a2f' : '#b00020';
  status.textContent = msg;
}

document.getElementById('save').addEventListener('click', () => {
  const value = input.value.trim().replace(/\/+$/, '');
  try {
    if (value) new URL(value);
  } catch (e) {
    show('URL không hợp lệ', false);
    return;
  }
  if (value && value !== defaultUrl) localStorage.setItem(KEY, value);
  else localStorage.removeItem(KEY);
  show('Đã lưu. Tải lại tab app để áp dụng.');
});

document.getElementById('reset').addEventListener('click', () => {
  localStorage.removeItem(KEY);
  input.value = defaultUrl;
  show('Đã về mặc định.');
});

document.getElementById('test').addEventListener('click', async () => {
  const value = input.value.trim().replace(/\/+$/, '');
  show('Đang kiểm tra...');
  try {
    const res = await fetch(value + '/', { method: 'GET' });
    show('Kết nối được (HTTP ' + res.status + ').');
  } catch (e) {
    show('Không kết nối được: ' + e.message, false);
  }
});
