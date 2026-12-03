import { getToken } from "./authStorage";

const PRODUCTION_API_URL = "https://react-portfolio-backend-xd82.onrender.com";

function resolveBaseUrl() {
    const configured = import.meta.env.VITE_API_URL;
    if (configured) {
        return configured;
    }

    const hostname = typeof window !== "undefined" ? window.location.hostname : "";
    const isLocal =
        hostname === "localhost" ||
        hostname === "127.0.0.1" ||
        hostname === "[::1]" ||
        hostname === "";

    return isLocal ? "http://localhost:3000" : PRODUCTION_API_URL;
}

const BASE_URL = resolveBaseUrl();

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
