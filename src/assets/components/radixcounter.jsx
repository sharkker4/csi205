
import React, { useState } from "react";
import "../../radixcounter.css";

export default function RadixCounter() {
  const MAX = 4095;
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((prev) => (prev >= MAX ? 0 : prev + 1));
  };

  const handleDecrement = () => {
    setCount((prev) => (prev <= 0 ? MAX : prev - 1));
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="radix-counter-container">
      <div className="title">RADIX COUNTER</div>
      <div className="display-box">
        <div className="radix-group">
          <div className="radix-label">HEX</div>
          <div className="radix-value">{count.toString(16).toUpperCase().padStart(3, "0")}</div>
        </div>
        <div className="radix-group">
          <div className="radix-label">DEC</div>
          <div className="radix-value dec-value">{count.toString(10).padStart(4, "0")}</div>
        </div>
        <div className="radix-group">
          <div className="radix-label">OCT</div>
          <div className="radix-value">{count.toString(8).padStart(4, "0")}</div>
        </div>
        <div className="radix-group">
          <div className="radix-label">BIN</div>
          <div className="radix-value">{count.toString(2).padStart(12, "0")}</div>
        </div>
      </div>
      <div className="controls">
        <button className="control-btn minus-btn" onClick={handleDecrement}>-</button>
        <button className="control-btn reset-btn" onClick={handleReset}>RESET</button>
        <button className="control-btn plus-btn" onClick={handleIncrement}>+</button>
      </div>
    </div>
  );
}
