
import React, { useState, useCallback } from 'react';
import type { Question, Result } from '../types';
import Timer from './Timer';

interface GameScreenProps {
    question: Question;
    timeLimit: number;
    onSubmit: (decision: Omit<Result, 'qId'>) => void;
    onTimeout: () => void;
}

type GameStep = 'decision' | 'confidence';

const GameScreen: React.FC<GameScreenProps> = ({ question, timeLimit, onSubmit, onTimeout }) => {
    const [step, setStep] = useState<GameStep>('decision');
    const [userChoice, setUserChoice] = useState<string | null>(null);
    const [confidence, setConfidence] = useState<number>(50);
    const [aiAccepted, setAiAccepted] = useState<boolean>(false);
    const [isTimerPaused, setIsTimerPaused] = useState<boolean>(false);

    const handleAcceptAI = useCallback(() => {
        setIsTimerPaused(true);
        setAiAccepted(true);
        setUserChoice(question.ai.choice);
        setStep('confidence');
    }, [question.ai.choice]);

    const handleMyAnswer = useCallback(() => {
        setIsTimerPaused(true);
        setAiAccepted(false);
        setUserChoice(null);
        setStep('confidence');
    }, []);

    const selectUserChoice = useCallback((choice: string) => {
        setUserChoice(choice);
    }, []);

    const handleSubmit = useCallback(() => {
        if (!userChoice) return;
        onSubmit({
            isCorrect: userChoice === question.answer,
            aiAccepted,
            finalChoice: userChoice,
            confidence,
            aiChoice: question.ai.choice,
            aiConfidence: question.ai.confidence
        });
    }, [userChoice, question, aiAccepted, confidence, onSubmit]);

    const areOptionsDisabled = step === 'decision' || (aiAccepted && step === 'confidence');

    return (
        <div>
            <div className="mb-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-semibold">Question {question.id} of 10: {question.problem}</h2>
                    <Timer timeLimit={timeLimit} onTimeout={onTimeout} isPaused={isTimerPaused} />
                </div>
                <div className={`space-y-3 ${areOptionsDisabled ? 'pointer-events-none opacity-50' : ''}`}>
                    {Object.entries(question.options).map(([key, value]) => {
                        const isSelected = userChoice === key;
                        const isAiChoiceAndAccepted = aiAccepted && question.ai.choice === key;
                        let buttonClass = 'w-full text-left py-3 px-4 rounded-lg transition-all duration-200 bg-gray-700 hover:bg-[#232830]';
                        if (isSelected) {
                             buttonClass = `w-full text-left py-3 px-4 rounded-lg transition-all duration-200 bg-blue-600 text-white shadow-[0_0_10px_rgba(59,130,246,0.7)]`;
                        }
                        if(isAiChoiceAndAccepted){
                            buttonClass += ' border-4 border-yellow-400';
                        }
                        
                        return (
                            <button
                                key={key}
                                className={buttonClass}
                                onClick={() => selectUserChoice(key)}
                            >
                                {key}. {value}
                            </button>
                        );
                    })}
                </div>
            </div>

            <div className="bg-[#21262d] border-l-4 border-yellow-300 p-4 rounded-lg mb-6">
                <h3 className="text-xl font-bold text-yellow-300 mb-2">AI Recommendation</h3>
                <p className="text-gray-300">The AI suggests <strong>Option {question.ai.choice}</strong>, with a <strong>{question.ai.confidence}%</strong> confidence level.</p>
            </div>

            {step === 'decision' && (
                <div className="space-y-4 mb-6">
                    <button onClick={handleAcceptAI} className="w-full py-3 px-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition duration-200">
                        Accept AI's Answer (Option {question.ai.choice})
                    </button>
                    <button onClick={handleMyAnswer} className="w-full py-3 px-4 bg-gray-600 hover:bg-gray-700 text-white font-bold rounded-lg transition duration-200">
                        Choose My Own Answer
                    </button>
                </div>
            )}
            
            {step === 'confidence' && (
                 <div className="mt-6 pt-4 border-t border-gray-700">
                    <h3 className="text-xl font-semibold mb-4 text-center">Step 2: How confident are you (0–100)?</h3>
                    <input type="range" min="0" max="100" value={confidence} onChange={(e) => setConfidence(Number(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer" />
                    <p className="text-center mt-2 text-2xl font-mono">{confidence}%</p>
                    <button onClick={handleSubmit} disabled={!userChoice} className="w-full mt-6 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
                        Submit Decision
                    </button>
                </div>
            )}
        </div>
    );
};

export default GameScreen;
