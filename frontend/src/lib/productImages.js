import images from "./productImages.json";

export function productImage(source) {
    const backend = (process.env.REACT_APP_BACKEND_URL || "").replace(/\/$/, "");
    // Match only legacy /static assets; admin-supplied custom images stay intact.
    let path;
    try { path = decodeURIComponent(new URL(source, window.location.origin).pathname); } catch { path = source; }
    const legacy = path?.startsWith("/static/") && images[path.slice(8)];
    if (legacy) return legacy;
    return {src: source?.startsWith("/static/") ? `${backend}${source}` : source};
}
