import React from 'react';

const Value = ({ name, initial, type, value, setValue }) => {
    return (
        <div className="widget small">
            <div className="widget-header">{name || 'VALUE'}</div>
            <div className="widget-body">
                <div className="widget-value">{type === 'real' ? value.toFixed(2) : Math.round(value)}</div>
                <div className="widget-controls">
                    <button className="btn-red" onClick={() => setValue((p) => p - 1)}>-</button>
                    <button className="btn-gray" onClick={() => setValue(0)}>RESET</button>
                    <button className="btn-green" onClick={() => setValue((p) => p + 1)}>+</button>
                </div>
            </div>
        </div>
    );
};

export default Value;