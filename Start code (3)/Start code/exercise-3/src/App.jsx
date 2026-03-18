import React, { useState } from "react";

function App() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const onA = (e) => {
    setA(e.target.value);
  };

  const onB = (e) => {
    setB(e.target.value);
  };

  const onCompute = () => {
    if (isNaN(a) || isNaN(b) || a === "" || b === "") {
      setError("Please enter valid numbers");
      setResult("");
    } else {
      setResult(Number(a) + Number(b));
      setError("");
    }
  };

  return (
    <main>
      <h1>Calculator</h1>

      <label>A =</label>
      <input value={a} onChange={onA} />

      <label>B =</label>
      <input value={b} onChange={onB} />

      <label>A + B =</label>

      {/* Show result OR error */}
      <input
        value={error ? error : result}
        disabled
        style={{ color: error ? "red" : "black" }}
      />

      <button onClick={onCompute}>Compute</button>
    </main>
  );
}

export default App;