
import React, { useState, useEffect } from 'react';

interface TimerProps {
    timeLimit: number;
    onTimeout: () => void;
    isPaused: boolean;
}

const Timer: React.FC<TimerProps> = ({ timeLimit, onTimeout, isPaused }) => {
    const [timeLeft, setTimeLeft] = useState(timeLimit);

    useEffect(() => {
        if (isPaused || timeLeft <= 0) return;

        const intervalId = setInterval(() => {
            setTimeLeft(prevTime => prevTime - 1);
        }, 1000);

        return () => clearInterval(intervalId);
    }, [isPaused, timeLeft]);

    useEffect(() => {
        if (timeLeft === 0) {
            onTimeout();
        }
    }, [timeLeft, onTimeout]);

    const isUrgent = timeLeft <= 5;
    const timerClasses = `text-2xl font-mono p-2 bg-red-900/30 rounded-lg min-w-[80px] text-center font-bold ${
        isUrgent ? 'text-yellow-300 animate-pulse' : 'text-red-400'
    }`;

    return (
        <div className={timerClasses}>
            {timeLeft}s
        </div>
    );
};

export default Timer;
