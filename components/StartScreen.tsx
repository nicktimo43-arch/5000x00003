
import React from 'react';

interface StartScreenProps {
    questionId: number;
    onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ questionId, onStart }) => {
    return (
        <div className="text-center p-8">
            <p className="text-lg mb-8 text-gray-400">Click below when you are ready to begin the next question. The 30-second timer will start immediately after.</p>
            <button
                onClick={onStart}
                className="py-4 px-10 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xl rounded-lg transition duration-200 shadow-xl"
            >
                Start Question {questionId}
            </button>
        </div>
    );
};

export default StartScreen;
