import axios from 'axios'

export const url = "http://localhost:5152";


const api = axios.create({
    baseURL: "http://localhost:5152/api",
    headers: {
        "X-API-KEY": "BIOb2f94a3e0d87490ab58a67c52f53c4a80dd8e79a15c4e2d083e4a5b1c9e7d2f0"
    }
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});
export default api;