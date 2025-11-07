import { useState } from "react";
import { api } from "../api";

export default function CreatePost() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [msg, setMsg] = useState("");

    async function onSubmit(e) {
        e.preventDefault();
        setMsg("");
        try {
            await api.createPost({ title, content });
            setTitle("");
            setContent("");
            setMsg("Submitted! Waiting for approval.");
        } catch (err) {
            setMsg(err.message);
        }
    }

    return (
        <div>
            <h2>Create a post</h2>
            <form onSubmit={onSubmit} style={{ display: "grid", gap: 8, maxWidth: 480 }}>
                <input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
                <textarea rows={5} placeholder="Content" value={content} onChange={(e) => setContent(e.target.value)} />
                <button type="submit">Submit</button>
            </form>
            {msg && <p style={{ marginTop: 8 }}>{msg}</p>}
            <p style={{ fontSize: 12, opacity: 0.7 }}>New posts start as PENDING until approved.</p>
            <hr />
        </div>
    );
}
