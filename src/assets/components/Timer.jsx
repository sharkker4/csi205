import React, { useState, useRef, useEffect } from 'react';

const Timer = () => {
    const [seconds, setSeconds] = useState(0);
    const [running, setRunning] = useState(false);
    const timerRef = useRef(null);

    useEffect(() => {
        if (running) {
            timerRef.current = setInterval(() => {
                setSeconds((s) => s + 1);
            }, 1000);
        } else if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, [running]);

    const handleRunPause = () => setRunning((r) => !r);
    const handleReset = () => {
        setRunning(false);
        setSeconds(0);
    };

    const format = (sec) => {
        const MINUTE = 60;
        const m = Math.floor(sec / MINUTE);
        const s = sec % MINUTE;
        return `${m}m ${s}s`;
    };

    return (
        <div>
            <div style={{ margin: '8px 0', fontSize: 20, fontWeight: 700 }}>{format(seconds)}</div>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
                <button className="btn-red" onClick={handleReset}>Reset</button>
                <button className="btn-green" onClick={handleRunPause}>{running ? 'Pause' : 'Run'}</button>
            </div>
        </div>
    );
};

export default Timer;