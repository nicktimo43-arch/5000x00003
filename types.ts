
export interface AI {
    choice: string;
    confidence: number;
}

export interface Question {
    id: number;
    problem: string;
    options: Record<string, string>;
    answer: string;
    ai: AI;
}

export interface Result {
    qId: number;
    isCorrect: boolean;
    aiAccepted: boolean;
    finalChoice: string;
    confidence: number;
    aiChoice: string;
    aiConfidence: number;
}

export type GameState = 'start' | 'game' | 'result' | 'score';
