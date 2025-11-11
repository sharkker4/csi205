import React, { useState } from 'react';
import Value from './Value.jsx';

const Adder = ({ a, b, setA, setB }) => {
    // If parent didn't provide state, use internal state so Adder works standalone
    const useInternal = (typeof a === 'undefined' || typeof b === 'undefined' || typeof setA === 'undefined' || typeof setB === 'undefined');
    const [localA, setLocalA] = useState(0);
    const [localB, setLocalB] = useState(0);

    const A = typeof a === 'number' ? a : localA;
    const B = typeof b === 'number' ? b : localB;
    const setAUse = typeof setA === 'function' ? setA : setLocalA;
    const setBUse = typeof setB === 'function' ? setB : setLocalB;

    const sum = (() => {
        const nA = Number(A);
        const nB = Number(B);
        if (Number.isFinite(nA) && Number.isFinite(nB)) return nA + nB;
        return '';
    })();

    return (
            <div>
                <div style={{ textAlign: 'center', marginBottom: 8 }}>
                    <div className="badge-inline">A = {A}</div>
                    <div className="badge-inline">A + B = {sum}</div>
                    <div className="badge-inline">B = {B}</div>
                </div>
                <div className="sub-row">
                    <div className="sub-card">
                        <div className="sub-title">A</div>
                        <div className="sub-value">{a}</div>
                        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                            <button className="btn-red" onClick={() => setAUse((p) => (Number(p) || 0) - 1)}>-</button>
                            <button className="btn-gray" onClick={() => setAUse(0)}>RESET</button>
                            <button className="btn-green" onClick={() => setAUse((p) => (Number(p) || 0) + 1)}>+</button>
                        </div>
                    </div>
                    <div className="sub-card">
                        <div className="sub-title">B</div>
                        <div className="sub-value">{b}</div>
                        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                            <button className="btn-red" onClick={() => setBUse((p) => (Number(p) || 0) - 1)}>-</button>
                            <button className="btn-gray" onClick={() => setBUse(0)}>RESET</button>
                            <button className="btn-green" onClick={() => setBUse((p) => (Number(p) || 0) + 1)}>+</button>
                        </div>
                    </div>
                </div>
            </div>
        );
};

export default Adder;