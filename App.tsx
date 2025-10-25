
import React, { useState, useCallback } from 'react';
import { questions, TIME_LIMIT } from './constants';
import type { Question, Result, GameState } from './types';
import StartScreen from './components/StartScreen';
import GameScreen from './components/GameScreen';
import ResultScreen from './components/ResultScreen';
import ScoreScreen from './components/ScoreScreen';
import IntroMessage from './components/IntroMessage';

const App: React.FC = () => {
    const [gameState, setGameState] = useState<GameState>('start');
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
    const [results, setResults] = useState<Result[]>([]);

    const currentQuestion: Question = questions[currentQuestionIndex];
    const lastResult: Result | undefined = results[results.length - 1];

    const handleStartQuestion = useCallback(() => {
        setGameState('game');
    }, []);

    const handleSubmitDecision = useCallback((decision: Omit<Result, 'qId'>) => {
        const result: Result = {
            qId: currentQuestion.id,
            ...decision
        };
        setResults(prev => [...prev, result]);
        setGameState('result');
    }, [currentQuestion]);

    const handleTimeout = useCallback(() => {
        const timeoutResult: Result = {
            qId: currentQuestion.id,
            isCorrect: false,
            aiAccepted: false,
            finalChoice: 'TIMEOUT',
            confidence: 0,
            aiChoice: currentQuestion.ai.choice,
            aiConfidence: currentQuestion.ai.confidence
        };
        setResults(prev => [...prev, timeoutResult]);
        setGameState('result');
    }, [currentQuestion]);

    const handleNextQuestion = useCallback(() => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setGameState('start');
        } else {
            setGameState('score');
        }
    }, [currentQuestionIndex]);

    const handleShowScore = useCallback(() => {
        setGameState('score');
    }, []);
    
    const handleRestart = useCallback(() => {
        setGameState('start');
        setCurrentQuestionIndex(0);
        setResults([]);
    }, []);

    const renderScreen = () => {
        switch (gameState) {
            case 'start':
                return <StartScreen questionId={currentQuestion.id} onStart={handleStartQuestion} />;
            case 'game':
                return <GameScreen key={currentQuestion.id} question={currentQuestion} onSubmit={handleSubmitDecision} onTimeout={handleTimeout} timeLimit={TIME_LIMIT} />;
            case 'result':
                return lastResult && <ResultScreen result={lastResult} correctAnswer={currentQuestion.answer} onNext={handleNextQuestion} onShowScore={handleShowScore} isLastQuestion={currentQuestionIndex === questions.length - 1} />;
            case 'score':
                return <ScoreScreen results={results} onRestart={handleRestart} />;
            default:
                return null;
        }
    };

    return (
        <div className="p-4 md:p-10 min-h-screen">
            <div className="w-full mx-auto max-w-6xl bg-[#161b22] shadow-[0_10px_15px_rgba(0,0,0,0.5)] rounded-xl p-6 md:p-10">
                <h1 className="text-3xl font-bold mb-4 text-center text-blue-400">Decision Test</h1>
                {gameState !== 'score' && <IntroMessage />}
                {renderScreen()}
            </div>
        </div>
    );
};

export default App;
