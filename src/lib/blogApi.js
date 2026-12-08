
const API_BASE_URL = (
    import.meta.env.VITE_API_URL || 'http://localhost:5000'
).replace(/\/$/, '');

export async function blogRequest(path = '', options = {}) {
    const { token, ...fetchOptions } = options;

    const headers = {
        ...(fetchOptions.body && !(fetchOptions.body instanceof FormData)
            ? { 'Content-Type': 'application/json' }
            : {}),
        ...fetchOptions.headers,
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(
        `${API_BASE_URL}/api/blogs${path}`,
        {
            ...fetchOptions,
            headers,
        }
    );

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.message || 'Unable to complete the request.');
    }

    return data;
}

export { API_BASE_URL };
