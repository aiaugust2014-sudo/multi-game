
import React, { useState, useEffect } from 'react';
import GameWrapper from '../components/GameWrapper.tsx';

const WORDS = ["COMPUTER", "PROGRAMMING", "KEYBOARD", "NORWAY", "JAVASCRIPT", "GAMEPLATFORM"];
const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const Hangman: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [word, setWord] = useState('');
    const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
    const [mistakes, setMistakes] = useState(0);

    const startNewGame = () => {
        setWord(WORDS[Math.floor(Math.random() * WORDS.length)]);
        setGuessedLetters([]);
        setMistakes(0);
    };

    useEffect(() => {
        startNewGame();
    }, []);

    const handleGuess = (letter: string) => {
        if (guessedLetters.includes(letter)) return;
        
        const newGuessedLetters = [...guessedLetters, letter];
        setGuessedLetters(newGuessedLetters);

        if (!word.includes(letter)) {
            setMistakes(m => m + 1);
        }
    };
    
    const isWon = word && word.split('').every(letter => guessedLetters.includes(letter));
    const isLost = mistakes >= 6;
    const isGameOver = isWon || isLost;

    const displayedWord = word.split('').map(letter => guessedLetters.includes(letter) ? letter : '_').join(' ');
    
    return (
        <GameWrapper title="Hangman" onBack={onBack}>
            <div className="flex flex-col items-center">
                <p className="mb-6 text-4xl tracking-widest font-mono">{displayedWord}</p>

                <div className="mb-6 h-24 text-center">
                    {isWon && <p className="text-3xl font-bold text-green-400">You Won!</p>}
                    {isLost && <p className="text-3xl font-bold text-rose-500">You lost! The word was {word}.</p>}
                </div>
                
                <p className="mb-4">Mistakes: {mistakes} / 6</p>

                <div className="flex flex-wrap gap-2 justify-center max-w-lg mb-8">
                    {ALPHABET.map(letter => (
                        <button
                            key={letter}
                            onClick={() => handleGuess(letter)}
                            disabled={isGameOver || guessedLetters.includes(letter)}
                            className="w-10 h-10 bg-slate-700 text-lg font-bold rounded
                                       hover:bg-slate-600 disabled:bg-slate-800 disabled:opacity-50
                                       transition-colors"
                        >
                            {letter}
                        </button>
                    ))}
                </div>
                
                <button
                    onClick={startNewGame}
                    className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg"
                >
                    New Game
                </button>
            </div>
        </GameWrapper>
    );
};

export default Hangman;