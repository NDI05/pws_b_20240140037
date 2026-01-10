import axios from 'axios';

// Create generic axios instance for Next.js API routes
const api = axios.create({
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add a request interceptor to inject the token
api.interceptors.request.use(
    (config) => {
        // Check if we are in a browser environment
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('token');
            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Add a response interceptor to handle auth errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // If we are in the browser, redirect to login
            if (typeof window !== 'undefined' && !window.location.pathname.includes('/login')) {
                // Only redirect if not already on login page to avoid loops
                // localStorage.removeItem('token'); // Optional: clear token
                // window.location.href = '/login'; 
                // Better to handle this in auth context or components
            }
        }
        return Promise.reject(error);
    }
);

export default api;
