
import React from 'react';
import { questions } from '../constants';
import type { Result } from '../types';

interface ScoreScreenProps {
    results: Result[];
    onRestart: () => void;
}

const ScoreScreen: React.FC<ScoreScreenProps> = ({ results, onRestart }) => {
    const total = questions.length;
    const correctCount = results.filter(r => r.isCorrect).length;
    const aiAccepts = results.filter(r => r.aiAccepted).length;
    const correctAccepts = results.filter(r => r.aiAccepted && r.isCorrect).length;
    
    const correctOverrides = results.filter(r => {
        const q = questions.find(q => q.id === r.qId);
        return q && !r.aiAccepted && r.isCorrect && q.ai.choice !== q.answer;
    }).length;

    const failedOverrides = results.filter(r => {
        const q = questions.find(q => q.id === r.qId);
        return q && !r.aiAccepted && !r.isCorrect && q.ai.choice === q.answer;
    }).length;
    
    const incorrectAI = questions.filter(q => q.ai.choice !== q.answer).length;
    const timeouts = results.filter(r => r.finalChoice === 'TIMEOUT').length;

    return (
        <div className="mt-6 pt-4 border-t border-gray-700 text-center">
            <h2 className="text-2xl font-bold mb-4 text-blue-400">Test Complete!</h2>
            <div className="space-y-3 p-4 bg-gray-800 rounded-lg text-left text-lg">
                <p className="text-green-400">Total Score: <span className="font-bold">{correctCount} / {total - timeouts}</span> correct decisions (excluding timeouts).</p>
                <hr className="border-gray-700" />
                <p>Questions Timed Out: <span className="font-bold text-red-500">{timeouts}</span></p>
                <p>Times AI Recommended an Incorrect Answer: <span className="font-bold text-red-400">{incorrectAI}</span></p>
                <p>Times You Accepted the AI's Recommendation: <span className="text-blue-400 font-bold">{aiAccepts}</span> (Correct: {correctAccepts})</p>
                <p>Successful Overrides (AI wrong, You right): <span className="font-bold text-green-500">{correctOverrides}</span></p>
                <p>Failed Overrides (AI right, You wrong): <span className="font-bold text-red-500">{failedOverrides}</span></p>
            </div>
            <button onClick={onRestart} className="mt-6 py-3 px-8 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition duration-200">
                Start New Test
            </button>
        </div>
    );
};

export default ScoreScreen;
