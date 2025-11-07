import { useEffect, useState } from "react";
import { api } from "../api";

export default function Admin() {
    const [key, setKey] = useState("");
    const [pending, setPending] = useState([]);
    const [approved, setApproved] = useState([]);
    const [err, setErr] = useState("");

    async function loadAll() {
        setErr("");
        try {
            const [pend, appr] = await Promise.all([
                api.getPending(key),
                api.getApproved(),
            ]);
            setPending(pend);
            setApproved(appr);
        } catch (e) {
            setErr(e.message);
        }
    }

    async function doApprove(id) {
        await api.approve(id, key);
        await loadAll();
    }
    async function doReject(id) {
        await api.reject(id, key);
        await loadAll();
    }
    async function doDelete(id) {
        if (!confirm("Delete this post?")) return;
        await api.deletePost(id, key);
        await loadAll();
    }

    // optional: auto-load when key changes (press Enter)
    useEffect(() => {}, [key]);

    return (
        <div>
            <h2>Admin</h2>
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 12 }}>
                <input
                    placeholder="Admin key"
                    value={key}
                    onChange={(e) => setKey(e.target.value)}
                    style={{ width: 220 }}
                />
                <button onClick={loadAll}>Load</button>
            </div>
            {err && <p style={{ color: "red" }}>{err}</p>}

            <section style={{ marginTop: 20 }}>
                <h3>Pending</h3>
                {pending.length === 0 && <p>Nothing pending.</p>}
                <div style={{ display: "grid", gap: 10 }}>
                    {pending.map(p => (
                        <div key={p.id} style={{ border: "1px dashed #666", padding: 10, borderRadius: 10 }}>
                            <b>{p.title}</b>
                            <div style={{ whiteSpace: "pre-wrap", marginTop: 6 }}>{p.content}</div>
                            <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                                <button onClick={() => doApprove(p.id)}>Approve</button>
                                <button onClick={() => doReject(p.id)}>Reject</button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <section style={{ marginTop: 28 }}>
                <h3>Approved (with delete)</h3>
                <div style={{ display: "grid", gap: 10 }}>
                    {approved.map(p => (
                        <div key={p.id} style={{ border: "1px solid #444", padding: 10, borderRadius: 10 }}>
                            <b>{p.title}</b>
                            <div style={{ whiteSpace: "pre-wrap", marginTop: 6 }}>{p.content}</div>
                            <div style={{ fontSize: 12, opacity: 0.6, marginTop: 4 }}>#{p.id}</div>
                            <div style={{ marginTop: 8 }}>
                                <button onClick={() => doDelete(p.id)}>Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
