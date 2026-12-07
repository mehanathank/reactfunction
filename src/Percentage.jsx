import { useState } from "react";

function Percentage() {
    const [num, setNum] = useState("");
    const [percent, setPercent] = useState("");
    const [result, setResult] = useState(null);

    const calculate = () => {
        const value = (parseFloat(num) * parseFloat(percent)) / 100;
        setResult(value.toFixed(2));
    };

    return (
        <div className="page">
            <h2 className="page-title">💯 Percentage Calculator</h2>
            <div className="card" style={{ maxWidth: "420px" }}>
                <p style={{ color: "#888", fontSize: "13px", marginBottom: "18px" }}>
                    Formula: (Number × Percentage) ÷ 100
                </p>
                <div style={{ marginBottom: "14px" }}>
                    <label style={{ fontSize: "13px", fontWeight: "600", color: "#636e72", display: "block", marginBottom: "6px" }}>Number</label>
                    <input className="input" type="number" placeholder="e.g. 500" value={num} onChange={(e) => setNum(e.target.value)} />
                </div>
                <div style={{ marginBottom: "20px" }}>
                    <label style={{ fontSize: "13px", fontWeight: "600", color: "#636e72", display: "block", marginBottom: "6px" }}>Percentage (%)</label>
                    <input className="input" type="number" placeholder="e.g. 20" value={percent} onChange={(e) => setPercent(e.target.value)} />
                </div>
                <button className="btn btn-info" onClick={calculate}>
                    Calculate
                </button>
                {result !== null && (
                    <div className="result-box" style={{ marginTop: "20px" }}>
                        {percent}% of {num} = <strong>{result}</strong>
                    </div>
                )}
            </div>
        </div>
    );
}
export default Percentage;
