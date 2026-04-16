import axios from 'axios';
window.axios = axios;

window.axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
window.axios.defaults.headers.common['Accept'] = 'application/json';
window.axios.defaults.withCredentials = true;

const getCsrfToken = () => {
    const token = document.querySelector('meta[name="csrf-token"]');
    return token ? token.getAttribute('content') : null;
};

if (getCsrfToken()) {
    window.axios.defaults.headers.common['X-CSRF-TOKEN'] = getCsrfToken();
}

// Refresh CSRF token on 419 errors
window.axios.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 419) {
            // Refresh CSRF token and retry the request
            const newToken = getCsrfToken();
            if (newToken) {
                window.axios.defaults.headers.common['X-CSRF-TOKEN'] = newToken;
                // Retry the original request with new token
                return window.axios(error.config);
            }
        }
        return Promise.reject(error);
    }
);
