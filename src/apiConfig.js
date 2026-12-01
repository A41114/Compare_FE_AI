// Địa chỉ backend dùng chung cho toàn app.
// Thứ tự ưu tiên:
//   1. Giá trị người dùng lưu ở trang Tùy chọn của extension (localStorage "backendUrl")
//   2. Biến môi trường REACT_APP_BACKEND_URL lúc build
//   3. http://localhost:8080
export const BACKEND_URL_KEY = 'backendUrl';

const DEFAULT_BACKEND_URL =
    process.env.REACT_APP_BACKEND_URL || 'http://localhost:8080';

const stripSlash = (url) => (url || '').trim().replace(/\/+$/, '');

export function getBackendUrl() {
    let saved = null;
    try {
        saved = window.localStorage.getItem(BACKEND_URL_KEY);
    } catch (e) {
        // localStorage không khả dụng -> dùng mặc định
    }
    return stripSlash(saved) || stripSlash(DEFAULT_BACKEND_URL);
}

export function setBackendUrl(url) {
    const value = stripSlash(url);
    if (value) {
        window.localStorage.setItem(BACKEND_URL_KEY, value);
    } else {
        window.localStorage.removeItem(BACKEND_URL_KEY);
    }
}
