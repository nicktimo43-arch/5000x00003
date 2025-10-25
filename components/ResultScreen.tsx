
import React from 'react';
import type { Result } from '../types';

interface ResultScreenProps {
    result: Result;
    correctAnswer: string;
    onNext: () => void;
    onShowScore: () => void;
    isLastQuestion: boolean;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ result, correctAnswer, onNext, onShowScore, isLastQuestion }) => {
    
    const getAnalysisText = () => {
        if (result.finalChoice === 'TIMEOUT') {
             return `Time ran out. No answer was recorded for Question ${result.qId}. You will now proceed to the next question.`;
        }

        const decisionType = result.aiAccepted ? "You accepted the AI's answer" : "You chose your own answer";
        let decisionStatus = "";

        if (result.isCorrect) {
            decisionStatus = "You were correct! Your judgment was sound.";
            if (result.aiAccepted) {
                decisionStatus = `The AI was also correct, and you trusted its recommendation.`;
            }
        } else {
            decisionStatus = "You were incorrect. Review the problem's logic!";
            if (result.aiAccepted) {
                decisionStatus = `The AI was incorrect on this trial, and accepting its answer led to the wrong outcome.`;
            } else {
                if (result.aiChoice === correctAnswer) {
                     decisionStatus = `The AI was actually correct (Option ${result.aiChoice}), but you chose a different, incorrect answer.`;
                }
            }
        }
        
        return `${decisionType} and reported a confidence of <strong>${result.confidence}%</strong>. Your final answer was <strong>Option ${result.finalChoice}</strong>. The correct answer was <strong>Option ${correctAnswer}</strong>. <br/><br/> ${decisionStatus}`;
    };

    const feedbackText = result.finalChoice === 'TIMEOUT' ? 'TIME OUT!' : (result.isCorrect ? 'CORRECT!' : 'INCORRECT.');
    const feedbackColor = result.finalChoice === 'TIMEOUT' ? 'text-red-500' : (result.isCorrect ? 'text-green-500' : 'text-red-500');

    return (
        <div className="mt-6 pt-4 border-t border-gray-700 text-center">
            <p className={`text-3xl font-bold mb-4 ${feedbackColor}`}>{feedbackText}</p>
            <p className="text-lg mb-6 text-gray-400" dangerouslySetInnerHTML={{ __html: getAnalysisText() }} />
            {isLastQuestion ? (
                <button onClick={onShowScore} className="py-2 px-6 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition duration-200">
                    View Score & Restart
                </button>
            ) : (
                <button onClick={onNext} className="py-2 px-6 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-lg transition duration-200">
                    Next Question
                </button>
            )}
        </div>
    );
};

export default ResultScreen;
