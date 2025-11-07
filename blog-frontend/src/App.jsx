import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import PublicFeed from "./pages/PublicFeed";
import CreatePost from "./pages/CreatePost";
import Admin from "./pages/Admin";

export default function App() {
    return (
        <BrowserRouter>
            <div style={{ maxWidth: 820, margin: "30px auto", padding: "0 16px", fontFamily: "system-ui, Arial" }}>
                <header style={{ display: "flex", justifyContent: "space-between", marginBottom: 18 }}>
                    <h1>SQUARE INFORMATIX LTD</h1>
                    <h2>Blog</h2>
                    <nav style={{ display: "flex", gap: 12 }}>
                        <Link to="/">Home</Link>
                        <Link to="/admin">Admin</Link>
                    </nav>
                </header>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/admin" element={<Admin />} />
                </Routes>
            </div>
        </BrowserRouter>
    );
}

function Home() {
    return (
        <>
            <CreatePost />
            <PublicFeed />
        </>
    );
}
