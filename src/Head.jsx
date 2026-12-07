import { useEffect, useState } from 'react';

function Head() {
    const [count, setCount] = useState(0);

    const increment = () => setCount(count + 1);
    const decrement = () => setCount(count - 1);
    const reset = () => setCount(0);

    useEffect(() => {
        console.log("count has changed:", count);
    }, [count]);

    const getColor = () => {
        if (count > 0) return "#00b894";
        if (count < 0) return "#d63031";
        return "#2a5298";
    };

    return (
        <div className="page" style={{ display: "flex", justifyContent: "center" }}>
            <div className="card" style={{
                textAlign: "center",
                width: "340px",
                padding: "50px 40px"
            }}>
                {/* Title */}
                <h2 style={{ fontSize: "22px", fontWeight: "700", color: "#2d3436", marginBottom: "6px" }}>
                    🔢 Counter
                </h2>
                <p style={{ color: "#b2bec3", fontSize: "13px", marginBottom: "40px" }}>
                    Click the buttons to change the count
                </p>

                {/* Count Display */}
                <div style={{
                    width: "130px",
                    height: "130px",
                    borderRadius: "50%",
                    background: "#f5f6fa",
                    border: `4px solid ${getColor()}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 40px",
                    transition: "border-color 0.3s"
                }}>
                    <span style={{
                        fontSize: "48px",
                        fontWeight: "800",
                        color: getColor(),
                        transition: "color 0.3s"
                    }}>
                        {count}
                    </span>
                </div>

                {/* Buttons */}
                <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginBottom: "16px" }}>
                    <button
                        className="btn btn-success"
                        style={{ width: "90px", fontSize: "22px", padding: "10px" }}
                        onClick={increment}
                    >＋</button>
                    <button
                        className="btn btn-danger"
                        style={{ width: "90px", fontSize: "22px", padding: "10px" }}
                        onClick={decrement}
                    >－</button>
                </div>
                <button
                    className="btn"
                    style={{ background: "#dfe6e9", color: "#636e72", width: "192px", fontWeight: "600" }}
                    onClick={reset}
                >↺ Reset</button>

                {/* Status */}
                <p style={{
                    marginTop: "28px",
                    fontSize: "13px",
                    fontWeight: "600",
                    color: getColor()
                }}>
                    {count > 0 ? "▲ Positive" : count < 0 ? "▼ Negative" : "● Zero"}
                </p>
            </div>
        </div>
    );
}

export default Head;
