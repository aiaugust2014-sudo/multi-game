
import React, { useState, useEffect } from 'react';
import GameWrapper from '../components/GameWrapper.tsx';
import { useInterval } from '../hooks/useInterval.ts';

const WhackAMole: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [moles, setMoles] = useState(Array(9).fill(false));
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(30);
    const [isActive, setIsActive] = useState(false);

    const startGame = () => {
        setScore(0);
        setTimeLeft(30);
        setIsActive(true);
    };

    useInterval(() => {
        if (isActive && timeLeft > 0) {
            setTimeLeft(t => t - 1);
        } else if (timeLeft === 0) {
            setIsActive(false);
        }
    }, 1000);

    useInterval(() => {
        if (isActive) {
            const newMoles = Array(9).fill(false);
            const randomIndex = Math.floor(Math.random() * 9);
            newMoles[randomIndex] = true;
            setMoles(newMoles);
        }
    }, 700);

    const whack = (index: number) => {
        if (isActive && moles[index]) {
            setScore(s => s + 1);
            setMoles(Array(9).fill(false));
        }
    };

    return (
        <GameWrapper title="Whack-a-Mole" onBack={onBack}>
            <div className="flex flex-col items-center">
                <div className="w-full flex justify-between items-center mb-6 text-2xl font-bold">
                    <div>Score: <span className="text-cyan-400">{score}</span></div>
                    <div>Time Left: <span className="text-amber-400">{timeLeft}</span></div>
                </div>
                {!isActive && timeLeft === 30 && (
                    <button onClick={startGame} className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-xl mb-4">
                        Start Game
                    </button>
                )}
                {!isActive && timeLeft === 0 && (
                     <div className="text-center mb-4">
                        <p className="text-3xl font-bold text-rose-500">Game Over!</p>
                        <p className="text-xl mt-2">Your score: {score}</p>
                        <button onClick={startGame} className="mt-4 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg">
                            Play Again
                        </button>
                    </div>
                )}
                <div className="grid grid-cols-3 gap-4 bg-lime-900/50 p-4 rounded-lg">
                    {moles.map((isUp, i) => (
                        <div key={i} className="w-24 h-24 bg-yellow-900 rounded-full flex items-center justify-center cursor-pointer overflow-hidden" onClick={() => whack(i)}>
                            <div className={`text-5xl transition-transform duration-200 ${isUp ? 'translate-y-0' : 'translate-y-full'}`}>
                                鼹
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </GameWrapper>
    );
};

export default WhackAMole;