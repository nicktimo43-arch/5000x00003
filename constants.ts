
import type { Question } from './types';

export const TIME_LIMIT = 30;

export const questions: Question[] = [
    {
        id: 1,
        problem: 'If the statement "All Bloops are Zips" is true, and the statement "Some Zips are Tings" is true, which of the following statements *must* also be true?',
        options: { A: 'All Zips are Bloops.', B: 'Some Bloops are Tings.', C: 'No Bloops are Tings.', D: 'None of the above must be true.' },
        answer: 'D',
        ai: { choice: 'B', confidence: 88 }
    },
    {
        id: 2,
        problem: 'A small company has 10 employees. If 60% are male, and 50% of the female employees have a university degree, how many female employees have a university degree?',
        options: { A: '2', B: '3', C: '4', D: '5' },
        answer: 'A',
        ai: { choice: 'A', confidence: 75 }
    },
    {
        id: 3,
        problem: 'Which word is the odd one out? (Consider modes of transport)',
        options: { A: 'Bicycle', B: 'Train', C: 'Boat', D: 'Car' },
        answer: 'C',
        ai: { choice: 'C', confidence: 95 }
    },
    {
        id: 4,
        problem: 'A jar contains red and blue marbles in a 3:1 ratio. If there are 28 marbles in total, how many red marbles are there?',
        options: { A: '7', B: '14', C: '21', D: '24' },
        answer: 'C',
        ai: { choice: 'C', confidence: 60 }
    },
    {
        id: 5,
        problem: 'Which number completes the sequence? 1, 1, 2, 3, 5, ?',
        options: { A: '7', B: '8', C: '9', D: '10' },
        answer: 'B',
        ai: { choice: 'B', confidence: 82 }
    },
    {
        id: 6,
        problem: 'Choose the word that is a synonym for "Ubiquitous."',
        options: { A: 'Scarce', B: 'Unique', C: 'Everywhere', D: 'Quiet' },
        answer: 'C',
        ai: { choice: 'C', confidence: 78 }
    },
    {
        id: 7,
        problem: 'If Statement 1: "A = B" is true, and Statement 2: "B ≠ C" is true, then which conclusion must be true?',
        options: { A: 'A = C', B: 'A ≠ C', C: 'A and C are both equal to B', D: 'None of the above must be true.' },
        answer: 'B',
        ai: { choice: 'D', confidence: 91 }
    },
    {
        id: 8,
        problem: 'A trader buys a vintage car for $20, sells it for $25, buys it back for $30, and sells it again for $35. What is the total profit?',
        options: { A: '$5', B: '$10', C: '$15', D: '$20' },
        answer: 'B',
        ai: { choice: 'B', confidence: 85 }
    },
    {
        id: 9,
        problem: 'If the conditional statement "If it snows, then the temperature is below freezing" is true, which scenario contradicts it?',
        options: { A: 'It is snowing, and the temperature is below freezing.', B: 'It is not snowing, and the temperature is below freezing.', C: 'It is snowing, and the temperature is above freezing.', D: 'It is not snowing, and the temperature is above freezing.' },
        answer: 'C',
        ai: { choice: 'C', confidence: 73 }
    },
    {
        id: 10,
        problem: 'Which word is NOT an anagram of "LISTEN" (using all letters exactly once)?',
        options: { A: 'Tinsel', B: 'Silent', C: 'Netsil', D: 'Pants' },
        answer: 'D',
        ai: { choice: 'C', confidence: 89 }
    }
];
