
import React, { useState, useEffect } from 'react';
import GameWrapper from '../components/GameWrapper.tsx';

const generateRandomColor = () => {
    return '#' + ('000000' + Math.floor(Math.random() * 16777215).toString(16)).slice(-6).toUpperCase();
};

const ColorGuesser: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [correctColor, setCorrectColor] = useState('');
    const [options, setOptions] = useState<string[]>([]);
    const [message, setMessage] = useState('');
    const [score, setScore] = useState(0);

    const newRound = () => {
        const color = generateRandomColor();
        setCorrectColor(color);
        const newOptions = [color, generateRandomColor(), generateRandomColor()].sort(() => Math.random() - 0.5);
        setOptions(newOptions);
        setMessage('');
    };

    useEffect(() => {
        newRound();
    }, []);

    const handleGuess = (guess: string) => {
        if (guess === correctColor) {
            setMessage('Correct! 🎉');
            setScore(s => s + 1);
            setTimeout(newRound, 1000);
        } else {
            setMessage('Wrong, try again.');
            setScore(0);
        }
    };

    return (
        <GameWrapper title="Color Guesser" onBack={onBack}>
            <div className="flex flex-col items-center">
                <div className="mb-4 text-2xl font-bold">Score: {score}</div>
                <div
                    className="w-full h-48 md:h-64 rounded-lg mb-6 border-4 border-slate-700"
                    style={{ backgroundColor: correctColor }}
                ></div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                    {options.map(option => (
                        <button
                            key={option}
                            onClick={() => handleGuess(option)}
                            className="bg-slate-700 hover:bg-slate-600 text-white font-mono text-2xl py-4 px-6 rounded-lg transition-colors"
                        >
                            {option}
                        </button>
                    ))}
                </div>
                {message && <p className={`mt-6 text-2xl font-bold ${message.startsWith('Correct') ? 'text-green-400' : 'text-rose-400'}`}>{message}</p>}
            </div>
        </GameWrapper>
    );
};

export default ColorGuesser;