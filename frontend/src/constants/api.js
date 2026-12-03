import { getToken } from "./authStorage";

const BASE_URL = "http://localhost:3000";

export async function apiRequest(path, options = {}) {
    const { headers, ...rest } = options;
    const token = getToken();

    const response = await fetch(`${BASE_URL}${path}`, {
        ...rest,
        headers: {
            "Content-Type": "application/json",
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...headers
        }
    });

    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
        const error = new Error(payload.message || `Request failed (${response.status})`);
        error.status = response.status;
        throw error;
    }
    return payload;
}
