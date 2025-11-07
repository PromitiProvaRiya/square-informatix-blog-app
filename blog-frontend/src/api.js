export const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8080";

async function asJson(res) {
    if (!res.ok) {
        const text = await res.text();
        throw new Error(`${res.status} ${res.statusText}: ${text}`);
    }
    return res.status === 204 ? null : res.json();
}

export const api = {
    // public
    getApproved: () => fetch(`${API_BASE}/api/posts`).then(asJson),
    createPost: ({ title, content }) =>
        fetch(`${API_BASE}/api/posts/json`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title, content }),
        }).then(asJson),

    // admin
    getPending: (key) =>
        fetch(`${API_BASE}/api/posts/pending`, {
            headers: { "X-ADMIN-KEY": key },
        }).then(asJson),

    approve: (id, key) =>
        fetch(`${API_BASE}/api/posts/${id}/approve`, {
            method: "PATCH",
            headers: { "X-ADMIN-KEY": key },
        }).then(asJson),

    reject: (id, key) =>
        fetch(`${API_BASE}/api/posts/${id}/reject`, {
            method: "PATCH",
            headers: { "X-ADMIN-KEY": key },
        }).then(asJson),

    deletePost: (id, key) =>
        fetch(`${API_BASE}/api/posts/${id}`, {
            method: "DELETE",
            headers: { "X-ADMIN-KEY": key },
        }).then(asJson),
};
