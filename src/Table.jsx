import { useState, useEffect } from "react";
import axios from "axios";

function Table() {
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [user, setUser] = useState([]);
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(true);
    const API_URL = "https://jsonplaceholder.typicode.com/users";

    const fetchData = async () => {
        const res = await axios.get(API_URL);
        setUser(res.data);
        setLoading(false);
    };

    const handleAdd = async () => {
        if (!name || !username) return;
        const maxId = user.length > 0 ? Math.max(...user.map((u) => u.id)) : 0;
        const useradd = { id: maxId + 1, name, username };
        await axios.post(API_URL, useradd);
        setUser([...user, useradd]);
        setName("");
        setUsername("");
    };

    const handleDelete = async (id) => {
        await axios.delete(`${API_URL}/${id}`);
        setUser(user.filter((u) => u.id !== id));
    };

    const handleEdit = (item) => {
        setName(item.name);
        setUsername(item.username);
        setEditId(item.id);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleUpdate = async () => {
        const user2 = { name, username };
        await axios.put(`${API_URL}/${editId}`, user2);
        setUser(user.map((item) =>
            item.id === editId ? { ...item, name, username } : item
        ));
        setName("");
        setUsername("");
        setEditId(null);
    };

    const handleCancel = () => {
        setEditId(null);
        setName("");
        setUsername("");
    };

    useEffect(() => { fetchData(); }, []);

    return (
        <div style={{ maxWidth: "860px", margin: "36px auto", padding: "0 20px" }}>

            {/* Page Header */}
            <div style={{ marginBottom: "28px" }}>
                <h2 style={{ fontSize: "28px", fontWeight: "800", color: "#1e3c72", marginBottom: "4px" }}>
                    User Management
                </h2>
                <p style={{ color: "#888", fontSize: "14px" }}>
                    {user.length} users loaded from API
                </p>
            </div>

            {/* Form Card */}
            <div style={{
                background: "white",
                borderRadius: "14px",
                padding: "28px",
                boxShadow: "0 2px 16px rgba(0,0,0,0.08)",
                marginBottom: "28px",
                borderLeft: `5px solid ${editId ? "#e17055" : "#2a5298"}`
            }}>
                <h3 style={{ fontSize: "15px", fontWeight: "700", color: "#2d3436", marginBottom: "20px" }}>
                    {editId ? "✏️  Editing User #" + editId : "➕  Add New User"}
                </h3>
                <div style={{ display: "flex", gap: "16px", flexWrap: "wrap", alignItems: "flex-end" }}>
                    <div style={{ flex: 1, minWidth: "160px" }}>
                        <label style={{ fontSize: "12px", fontWeight: "700", color: "#636e72", display: "block", marginBottom: "7px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                            Full Name
                        </label>
                        <input
                            className="input"
                            type="text"
                            placeholder="e.g. John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>
                    <div style={{ flex: 1, minWidth: "160px" }}>
                        <label style={{ fontSize: "12px", fontWeight: "700", color: "#636e72", display: "block", marginBottom: "7px", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                            Username
                        </label>
                        <input
                            className="input"
                            type="text"
                            placeholder="e.g. johndoe"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>
                    <div style={{ display: "flex", gap: "10px" }}>
                        {editId ? (
                            <>
                                <button className="btn btn-warning" onClick={handleUpdate}>💾 Update</button>
                                <button className="btn" style={{ background: "#dfe6e9", color: "#636e72" }} onClick={handleCancel}>✕ Cancel</button>
                            </>
                        ) : (
                            <button className="btn btn-primary" onClick={handleAdd}>+ Add User</button>
                        )}
                    </div>
                </div>
            </div>

            {/* Table Card */}
            <div style={{
                background: "white",
                borderRadius: "14px",
                overflow: "hidden",
                boxShadow: "0 2px 16px rgba(0,0,0,0.08)"
            }}>
                {loading ? (
                    <div style={{ textAlign: "center", padding: "50px", color: "#888", fontSize: "15px" }}>
                        Loading users...
                    </div>
                ) : (
                    <table style={{ width: "100%", borderCollapse: "collapse" }}>
                        <thead>
                            <tr style={{ background: "linear-gradient(135deg, #1e3c72, #2a5298)" }}>
                                <th style={{ padding: "14px 20px", color: "white", textAlign: "left", fontSize: "12px", letterSpacing: "0.8px", textTransform: "uppercase", fontWeight: "600" }}>ID</th>
                                <th style={{ padding: "14px 20px", color: "white", textAlign: "left", fontSize: "12px", letterSpacing: "0.8px", textTransform: "uppercase", fontWeight: "600" }}>Name</th>
                                <th style={{ padding: "14px 20px", color: "white", textAlign: "left", fontSize: "12px", letterSpacing: "0.8px", textTransform: "uppercase", fontWeight: "600" }}>Username</th>
                                <th style={{ padding: "14px 20px", color: "white", textAlign: "right", fontSize: "12px", letterSpacing: "0.8px", textTransform: "uppercase", fontWeight: "600" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {user.map((item, index) => (
                                <tr key={item.id} style={{
                                    background: editId === item.id ? "#fff8f0" : index % 2 === 0 ? "white" : "#fafbff",
                                    borderBottom: "1px solid #f0f0f0",
                                    transition: "background 0.2s"
                                }}>
                                    <td style={{ padding: "14px 20px", color: "#b2bec3", fontWeight: "700", fontSize: "13px" }}>
                                        #{item.id}
                                    </td>
                                    <td style={{ padding: "14px 20px" }}>
                                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                            <div style={{
                                                width: "34px", height: "34px", borderRadius: "50%",
                                                background: `hsl(${item.id * 37}, 60%, 65%)`,
                                                display: "flex", alignItems: "center", justifyContent: "center",
                                                color: "white", fontWeight: "700", fontSize: "13px", flexShrink: 0
                                            }}>
                                                {item.name.charAt(0).toUpperCase()}
                                            </div>
                                            <span style={{ fontWeight: "600", fontSize: "14px", color: "#2d3436" }}>{item.name}</span>
                                        </div>
                                    </td>
                                    <td style={{ padding: "14px 20px", color: "#636e72", fontSize: "14px" }}>
                                        @{item.username}
                                    </td>
                                    <td style={{ padding: "14px 20px", textAlign: "right" }}>
                                        <button
                                            onClick={() => handleEdit(item)}
                                            style={{
                                                padding: "6px 16px", fontSize: "13px", fontWeight: "600",
                                                background: "#eaf4ff", color: "#0984e3", border: "1px solid #c5e3ff",
                                                borderRadius: "6px", cursor: "pointer", marginRight: "8px", transition: "all 0.2s"
                                            }}>
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(item.id)}
                                            style={{
                                                padding: "6px 16px", fontSize: "13px", fontWeight: "600",
                                                background: "#fff0f0", color: "#d63031", border: "1px solid #ffd5d5",
                                                borderRadius: "6px", cursor: "pointer", transition: "all 0.2s"
                                            }}>
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default Table;
