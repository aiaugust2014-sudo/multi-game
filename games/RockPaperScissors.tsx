
import React, { useState } from 'react';
import GameWrapper from '../components/GameWrapper.tsx';

const CHOICES = ['rock', 'paper', 'scissors'];
const EMOJIS: { [key: string]: string } = { 'rock': '✊', 'paper': '✋', 'scissors': '✌️' };

const RockPaperScissors: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [playerChoice, setPlayerChoice] = useState<string | null>(null);
    const [computerChoice, setComputerChoice] = useState<string | null>(null);
    const [result, setResult] = useState<string | null>(null);
    const [scores, setScores] = useState({ player: 0, computer: 0 });

    const handlePlayerChoice = (choice: string) => {
        const computerChoice = CHOICES[Math.floor(Math.random() * CHOICES.length)];
        setPlayerChoice(choice);
        setComputerChoice(computerChoice);
        determineWinner(choice, computerChoice);
    };

    const determineWinner = (player: string, computer: string) => {
        if (player === computer) {
            setResult('It\'s a draw!');
        } else if (
            (player === 'rock' && computer === 'scissors') ||
            (player === 'scissors' && computer === 'paper') ||
            (player === 'paper' && computer === 'rock')
        ) {
            setResult('You win!');
            setScores(s => ({ ...s, player: s.player + 1 }));
        } else {
            setResult('You lose!');
            setScores(s => ({ ...s, computer: s.computer + 1 }));
        }
    };

    return (
        <GameWrapper title="Rock, Paper, Scissors" onBack={onBack}>
            <div className="flex flex-col items-center">
                <div className="mb-8 text-xl font-semibold">
                    Score: You {scores.player} - {scores.computer} CPU
                </div>
                <div className="w-full flex justify-around mb-8">
                    <div className="text-center">
                        <p className="text-lg mb-2">You Chose</p>
                        <div className="text-6xl">{playerChoice ? EMOJIS[playerChoice] : '?'}</div>
                    </div>
                    <div className="text-center">
                        <p className="text-lg mb-2">CPU Chose</p>
                        <div className="text-6xl">{computerChoice ? EMOJIS[computerChoice] : '?'}</div>
                    </div>
                </div>

                {result && <div className="mb-8 text-3xl font-bold">{result}</div>}

                <p className="mb-4 text-lg">Choose your move:</p>
                <div className="flex gap-4">
                    {CHOICES.map(choice => (
                        <button
                            key={choice}
                            onClick={() => handlePlayerChoice(choice)}
                            className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-4 px-6 rounded-lg text-4xl transition-transform transform hover:scale-110"
                        >
                            {EMOJIS[choice]}
                        </button>
                    ))}
                </div>
            </div>
        </GameWrapper>
    );
};

export default RockPaperScissors;