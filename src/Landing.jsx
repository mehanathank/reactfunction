import { Link } from "react-router-dom";

const features = [
    { to: "/crud",       icon: "📋", label: "CRUD",        desc: "Manage users — Add, Edit, Delete", color: "#2a5298" },
    { to: "/counter",    icon: "🔢", label: "Counter",     desc: "Increment & Decrement counter",    color: "#00b894" },
    { to: "/add",        icon: "➕", label: "Addition",    desc: "Add two numbers",                  color: "#00b894" },
    { to: "/subtract",   icon: "➖", label: "Subtraction", desc: "Subtract two numbers",             color: "#d63031" },
    { to: "/multiply",   icon: "✖️", label: "Multiply",    desc: "Multiply two numbers",             color: "#6c5ce7" },
    { to: "/divide",     icon: "➗", label: "Division",    desc: "Divide two numbers",               color: "#e17055" },
    { to: "/percentage", icon: "💯", label: "Percentage",  desc: "Find X% of a number",              color: "#0984e3" },
];

function Landing() {
    return (
        <div style={{ minHeight: "100vh", background: "#f5f6fa" }}>
            {/* Hero */}
            <div style={{
                background: "linear-gradient(135deg, #1e3c72, #2a5298)",
                color: "white",
                textAlign: "center",
                padding: "70px 20px 60px"
            }}>
                <h1 style={{ fontSize: "46px", fontWeight: "800", marginBottom: "14px", letterSpacing: "-0.5px" }}>
                    React Training App
                </h1>
                <p style={{ fontSize: "18px", opacity: 0.8, maxWidth: "480px", margin: "0 auto" }}>
                    Explore CRUD operations, a counter, and a full calculator — all in one place.
                </p>
            </div>

            {/* Cards */}
            <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "22px",
                justifyContent: "center",
                padding: "50px 30px",
                maxWidth: "1000px",
                margin: "0 auto"
            }}>
                {features.map((f) => (
                    <Link key={f.to} to={f.to} style={{ textDecoration: "none" }}>
                        <div className="card" style={{
                            width: "200px",
                            textAlign: "center",
                            borderTop: `4px solid ${f.color}`
                        }}>
                            <div style={{ fontSize: "38px", marginBottom: "10px" }}>{f.icon}</div>
                            <h3 style={{ fontSize: "16px", fontWeight: "700", color: "#2d3436", marginBottom: "6px" }}>{f.label}</h3>
                            <p style={{ fontSize: "13px", color: "#888", lineHeight: "1.4" }}>{f.desc}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}

export default Landing;
