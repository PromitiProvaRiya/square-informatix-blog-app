import { useEffect, useState } from "react";
import { api } from "../api";

export default function PublicFeed() {
    const [posts, setPosts] = useState([]);
    const [err, setErr] = useState("");

    useEffect(() => {
        api.getApproved().then(setPosts).catch(e => setErr(e.message));
    }, []);

    return (
        <div>
            <h2>Latest posts</h2>
            {err && <p style={{ color: "red" }}>{err}</p>}
            <div style={{ display: "grid", gap: 12, maxWidth: 560 }}>
                {posts.map(p => (
                    <div key={p.id} style={{ border: "1px solid #444", borderRadius: 12, padding: 12 }}>
                        <div style={{ fontWeight: 600 }}>{p.title}</div>
                        <div style={{ whiteSpace: "pre-wrap", marginTop: 6 }}>{p.content}</div>
                        <div style={{ fontSize: 12, opacity: 0.6, marginTop: 8 }}>
                            #{p.id} — {p.status}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
