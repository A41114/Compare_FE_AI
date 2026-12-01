import axios from 'axios';
import { getBackendUrl } from './apiConfig';


const instance = axios.create({
    baseURL: getBackendUrl(),
    withCredentials: true
});

// Đọc lại URL mỗi request để thay đổi ở trang Tùy chọn có hiệu lực ngay
instance.interceptors.request.use((config) => {
    config.baseURL = getBackendUrl();
    return config;
});

instance.interceptors.response.use(
    (response) => {
        const { data } = response;
        return response.data;
    },
);

 export default instance;
