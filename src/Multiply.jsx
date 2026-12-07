import { useState } from "react";

function Multiply() {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [result, setResult] = useState(null);

    return (
        <div className="page">
            <h2 className="page-title">✖️ Multiplication</h2>
            <div className="card" style={{ maxWidth: "420px" }}>
                <div style={{ marginBottom: "14px" }}>
                    <label style={{ fontSize: "13px", fontWeight: "600", color: "#636e72", display: "block", marginBottom: "6px" }}>Number 1</label>
                    <input className="input" type="number" placeholder="Enter first number" value={num1} onChange={(e) => setNum1(e.target.value)} />
                </div>
                <div style={{ marginBottom: "20px" }}>
                    <label style={{ fontSize: "13px", fontWeight: "600", color: "#636e72", display: "block", marginBottom: "6px" }}>Number 2</label>
                    <input className="input" type="number" placeholder="Enter second number" value={num2} onChange={(e) => setNum2(e.target.value)} />
                </div>
                <button className="btn btn-purple" onClick={() => setResult(parseFloat(num1) * parseFloat(num2))}>
                    Calculate
                </button>
                {result !== null && (
                    <div className="result-box" style={{ marginTop: "20px" }}>
                        {num1} × {num2} = <strong>{result}</strong>
                    </div>
                )}
            </div>
        </div>
    );
}
export default Multiply;
