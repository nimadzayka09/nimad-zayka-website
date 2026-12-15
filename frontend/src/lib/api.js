import axios from "axios";

const BACKEND_URL = (process.env.REACT_APP_BACKEND_URL || "").replace(/\/$/, "");
export const API = `${BACKEND_URL}/api`;

// Keep transactional requests patient because a cold backend can take time to
// wake up. Public catalogue/settings reads have local fallbacks and should
// fail quickly so the page stays responsive.
export const api = axios.create({ baseURL: API, timeout: 45000 });
const publicApi = axios.create({ baseURL: API, timeout: 10000 });

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Retries a request a few times with increasing delay. This is what actually
// rides out a Render cold start: the 1st call is the one that wakes the
// server (and may time out or fail), the 2nd/3rd call hits the now-warm
// server and succeeds - instead of the caller silently falling back to
// stale/empty data after a single failed attempt.
const withRetry = async (fn, { retries = 3, baseDelay = 2000 } = {}) => {
    let lastError;
    for (let attempt = 0; attempt <= retries; attempt++) {
        try {
            return await fn();
        } catch (err) {
            lastError = err;
            if (attempt < retries) {
                await sleep(baseDelay * (attempt + 1));
            }
        }
    }
    throw lastError;
};

const withPublicRetry = (fn) => withRetry(fn, { retries: 1, baseDelay: 500 });

export const fetchProducts = (params = {}) =>
    withPublicRetry(() => publicApi.get("/products", { params }).then((r) => r.data));

export const fetchProduct = (slug) =>
    withPublicRetry(() => publicApi.get(`/products/${slug}`).then((r) => r.data));

export const fetchSettings = () =>
    withPublicRetry(() => publicApi.get("/settings").then((r) => r.data));

export const submitInquiry = (payload) =>
    api.post("/inquiries", payload).then((r) => r.data);
