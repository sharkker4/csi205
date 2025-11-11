import React, { useState } from 'react';

const Tempareture = () => {
    const [c, setC] = useState(0.0);
    const step = 1.0;

    const toF = (celsius) => (celsius * 9) / 5 + 32;
    const toK = (celsius) => celsius + 273.15;

    return (
        <div>
            <div style={{ textAlign: 'center', marginBottom: 12 }}>
                <div className="badge-inline">{c.toFixed(2)} °C</div>
                <div className="badge-inline">{toF(c).toFixed(2)} °F</div>
                <div className="badge-inline">{toK(c).toFixed(2)} K</div>
            </div>
            <div className="sub-row">
                <div className="sub-card">
                    <div className="sub-title">Celsius</div>
                    <div className="sub-value">{c.toFixed(2)}</div>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                        <button className="btn-red" onClick={() => setC((p) => +(p - step).toFixed(2))}>-</button>
                        <button className="btn-gray" onClick={() => setC(0)}>RESET</button>
                        <button className="btn-green" onClick={() => setC((p) => +(p + step).toFixed(2))}>+</button>
                    </div>
                </div>
                <div className="sub-card">
                    <div className="sub-title">Fahrenheit</div>
                    <div className="sub-value">{toF(c).toFixed(2)}</div>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                        <button className="btn-red" onClick={() => setC((p) => +(p - step).toFixed(2))}>-</button>
                        <button className="btn-gray" onClick={() => setC(0)}>RESET</button>
                        <button className="btn-green" onClick={() => setC((p) => +(p + step).toFixed(2))}>+</button>
                    </div>
                </div>
                <div className="sub-card">
                    <div className="sub-title">Kelvin</div>
                    <div className="sub-value">{toK(c).toFixed(2)}</div>
                    <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
                        <button className="btn-red" onClick={() => setC((p) => +(p - step).toFixed(2))}>-</button>
                        <button className="btn-gray" onClick={() => setC(0)}>RESET</button>
                        <button className="btn-green" onClick={() => setC((p) => +(p + step).toFixed(2))}>+</button>
                    </div>
                </div>
            </div>
        </div>
    )   
}

export default Tempareture