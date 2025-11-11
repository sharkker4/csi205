// EasyCalculator.jsx
import './EasyCalculator.css';
import React, { useEffect, useState, useRef } from 'react';


export default function EasyCalculator() {
  const [current, setCurrent] = useState('0');
  const [stored, setStored] = useState(null);
  const [pendingOp, setPendingOp] = useState(null);
  const [justCalculated, setJustCalculated] = useState(false);
  const displayRef = useRef(null);

  // --- Logic Functions (ใช้โค้ดเดิม) ---

  const formatted = (value) => {
    // ปรับปรุง logic การแสดงผลตัวเลขยาว
    if (value == null || value === '') return '0';
    const num = Number(value);
    if (!Number.isFinite(num)) return value;
    const str = String(value);

    // ตรวจสอบความยาวตัวเลข
    if (str.length > 12) {
      if (str.includes('e')) {
        return num.toExponential(8);
      }
      // ตัดให้เหลือเพียง 12 ตัวอักษร
      return str.substring(0, 12); 
    }
    return value;
  };

  function inputDigit(d) {
    if (justCalculated || current === '0' || (current === '-0' && d !== '.')) {
      setCurrent(d === '.' ? '0.' : d);
      setJustCalculated(false);
      return;
    }
    if (d === '.' && current.includes('.')) {
        return;
    }
    setCurrent((prev) => prev + d);
  }

  function compute(a, b, op) {
    const numA = parseFloat(a);
    const numB = parseFloat(b);
    if (op === '+') return numA + numB;
    if (op === '-') return numA - numB;
    if (op === '×') return numA * numB;
    if (op === '÷') return numA / numB;
    if (op === '%') return numA * (numB / 100);
    return numB;
  }

  function applyOperator(op) {
    const currNum = parseFloat(current);
    if (op === '+/-') {
        setCurrent(String(-currNum));
        setJustCalculated(true);
        return;
    }

    setStored((prevStored) => {
      if (pendingOp && prevStored !== null && !justCalculated) {
        const result = compute(prevStored, currNum, pendingOp);
        setCurrent(String(result));
        return result;
      }
      return currNum;
    });

    setPendingOp(op);
    setJustCalculated(false);
    setCurrent('0');
  }

  function doEquals() {
    if (pendingOp === null) {
      setJustCalculated(true);
      return;
    }
    const currNum = parseFloat(current);
    const base = stored === null ? 0 : stored;
    const result = compute(base, currNum, pendingOp);
    setCurrent(String(result));
    setStored(null);
    setPendingOp(null);
    setJustCalculated(true);
  }

  function doClear() { 
    setCurrent('0');
    setStored(null);
    setPendingOp(null);
    setJustCalculated(false);
  }
  
  function inputDecimal() {
    if (justCalculated) {
      setCurrent('0.');
      setJustCalculated(false);
      return;
    }
    if (!current.includes('.')) {
      setCurrent(prev => prev + '.');
    }
  }
  
  // --- Render (Grid 4x5) ---

  return (
    <main className="calculator-wrapper" role="application" aria-label="Easy Calculator">
      <h1 className="title">Easy Calculator</h1>

      {/* 🛑 Display อยู่บนสุด กินพื้นที่ 4 คอลัมน์ 🛑 */}
      <div className="display" id="display" aria-live="polite" ref={displayRef}>
        {formatted(current)}
      </div>
      
      {/* 🛑 Grid ปุ่ม: 4 คอลัมน์ 5 แถว 🛑 */}
      <div className="buttons classic-layout">
        
        {/* แถว 1: C, +/-, %, ÷ */}
        <button className="calc-btn control-red" onClick={doClear} aria-label="Clear">C</button>
        <button className="calc-btn op-green" onClick={() => applyOperator('+/-')} aria-label="Change Sign">+/-</button>
        <button className="calc-btn op-green" onClick={() => applyOperator('%')} aria-label="Modulo">%</button>
        <button className="calc-btn op-green" onClick={() => applyOperator('÷')} aria-label="Divide">÷</button>

        {/* แถว 2: 7, 8, 9, × */}
        <button className="calc-btn num" onClick={() => inputDigit('7')} aria-label="Number 7">7</button>
        <button className="calc-btn num" onClick={() => inputDigit('8')} aria-label="Number 8">8</button>
        <button className="calc-btn num" onClick={() => inputDigit('9')} aria-label="Number 9">9</button>
        <button className="calc-btn op-green" onClick={() => applyOperator('×')} aria-label="Multiply">×</button>

        {/* แถว 3: 4, 5, 6, - */}
        <button className="calc-btn num" onClick={() => inputDigit('4')} aria-label="Number 4">4</button>
        <button className="calc-btn num" onClick={() => inputDigit('5')} aria-label="Number 5">5</button>
        <button className="calc-btn num" onClick={() => inputDigit('6')} aria-label="Number 6">6</button>
        <button className="calc-btn op-green" onClick={() => applyOperator('-')} aria-label="Minus">-</button>

        {/* แถว 4: 1, 2, 3, + */}
        <button className="calc-btn num" onClick={() => inputDigit('1')} aria-label="Number 1">1</button>
        <button className="calc-btn num" onClick={() => inputDigit('2')} aria-label="Number 2">2</button>
        <button className="calc-btn num" onClick={() => inputDigit('3')} aria-label="Number 3">3</button>
        <button className="calc-btn op-green" onClick={() => applyOperator('+')} aria-label="Plus">+</button>

        {/* แถว 5: 0 (กิน 2 ช่อง), ., = */}
        {/* ปุ่ม 0 กิน 2 คอลัมน์ */}
        <button className="calc-btn num zero-btn" onClick={() => inputDigit('0')} aria-label="Number 0">0</button> 
        {/* ปุ่ม . อยู่ถัดไป (คอลัมน์ 3) */}
        <button className="calc-btn num decimal-btn" onClick={inputDecimal} aria-label="Decimal Point">.</button>
        {/* ปุ่ม = อยู่สุดท้าย (คอลัมน์ 4) */}
        <button className="calc-btn control-red equals-btn-right" onClick={doEquals} aria-label="Equals">=</button>
        
      </div>

    </main>
  );
}