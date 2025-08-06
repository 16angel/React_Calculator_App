import React, { useState, useEffect } from "react";
import "./Calculator.css"; 

const Calculator = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  useEffect(() => {
    if (result !== "") {
      console.log("Calculation done! Result:", result);
    }
  }, [result]);

  const handleClick = (value) => {
    setInput((prev) => prev + value);
  };

  const handleClear = () => {
    setInput("");
    setResult("");
  };

 useEffect(() => {
    const handleKeyDown = (event) => {
      const { key } = event;

      // If key is a number or operator, add to input
      if (/[\d+\-*/.%]/.test(key)) {
        setInput((prev) => prev + key);
      } else if (key === "Enter") {
        handleEqual(); // Calculate result
      } else if (key === "Backspace") {
        setInput((prev) => prev.slice(0, -1)); // Remove last char
      } else if (key.toLowerCase() === "c") {
        handleClear(); // Clear input & result
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown); // Clean up
    };
  }, [input]);
  

  const handleEqual = () => {
    try {
      const evalResult = eval(input);
      setResult(evalResult);
    } catch {
      setResult("Error");
    }
  };

  return (
    
    <div className="calculator-container">
        <h1>Calculator App</h1>
      <div className="calculator-display">
        <div>{input || "0"}</div>
        <div style={{ fontWeight: "bold" }}>{result}</div>
      </div>

      <div className="calculator-grid">
        {["7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "%", "+"].map((btn) => (
          <button key={btn} onClick={() => handleClick(btn)} className="calculator-button">
            {btn}
          </button>
        ))}

        <button onClick={handleClear} className="calculator-button">C</button>
        <button onClick={handleEqual} className="calculator-button">=</button>
      </div>
    </div>
  );
};

export default Calculator;
