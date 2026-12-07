import { useState } from "react";

function Calculator() {
    const [num1, setNum1] = useState("");
    const [num2, setNum2] = useState("");
    const [result, setResult] = useState(null);

    const add = () => setResult(parseFloat(num1) + parseFloat(num2));
    const subtract = () => setResult(parseFloat(num1) - parseFloat(num2));
    const multiply = () => setResult(parseFloat(num1) * parseFloat(num2));
    const divide = () => {
        if (parseFloat(num2) === 0) {
            setResult("Cannot divide by zero");
        } else {
            setResult(parseFloat(num1) / parseFloat(num2));
        }
    };
    const percentage = () => setResult((parseFloat(num1) / parseFloat(num2)) * 100);

    const inputStyle = {
        padding: "8px",
        margin: "5px",
        width: "150px",
        fontSize: "16px",
        borderRadius: "5px",
        border: "1px solid #ccc"
    };

    const btnStyle = {
        padding: "10px 20px",
        margin: "5px",
        fontSize: "16px",
        cursor: "pointer",
        borderRadius: "5px",
        border: "none",
        background: "#4CAF50",
        color: "white"
    };

    return (
        <div style={{ padding: "30px" }}>
            <h2>Calculator</h2>
            <div>
                <input
                    type="number"
                    placeholder="Number 1"
                    value={num1}
                    onChange={(e) => setNum1(e.target.value)}
                    style={inputStyle}
                />
                <input
                    type="number"
                    placeholder="Number 2"
                    value={num2}
                    onChange={(e) => setNum2(e.target.value)}
                    style={inputStyle}
                />
            </div>
            <div style={{ marginTop: "10px" }}>
                <button style={btnStyle} onClick={add}>Add (+)</button>
                <button style={btnStyle} onClick={subtract}>Subtract (-)</button>
                <button style={btnStyle} onClick={multiply}>Multiply (×)</button>
                <button style={btnStyle} onClick={divide}>Divide (÷)</button>
                <button style={{ ...btnStyle, background: "#2196F3" }} onClick={percentage}>Percentage (%)</button>
            </div>
            {result !== null && (
                <h3 style={{ marginTop: "20px", color: "#333" }}>
                    Result: <span style={{ color: "#4CAF50" }}>{result}</span>
                </h3>
            )}
        </div>
    );
}

export default Calculator;
