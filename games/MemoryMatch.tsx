
import React, { useState, useEffect } from 'react';
import GameWrapper from '../components/GameWrapper.tsx';

const EMOJIS = ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼'];

const MemoryMatch: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [cards, setCards] = useState<(string | null)[]>([]);
    const [flipped, setFlipped] = useState<number[]>([]);
    const [matched, setMatched] = useState<string[]>([]);
    const [moves, setMoves] = useState(0);

    const setupGame = () => {
        const duplicatedEmojis = [...EMOJIS, ...EMOJIS];
        setCards(duplicatedEmojis.sort(() => Math.random() - 0.5));
        setFlipped([]);
        setMatched([]);
        setMoves(0);
    };

    useEffect(() => {
        setupGame();
    }, []);

    useEffect(() => {
        if (flipped.length === 2) {
            const [firstIndex, secondIndex] = flipped;
            if (cards[firstIndex] === cards[secondIndex]) {
                setMatched(prev => [...prev, cards[firstIndex]!]);
            }
            setTimeout(() => setFlipped([]), 1000);
        }
    }, [flipped, cards]);

    const handleCardClick = (index: number) => {
        if (flipped.length === 2 || flipped.includes(index) || matched.includes(cards[index]!)) {
            return;
        }
        setFlipped(prev => [...prev, index]);
        setMoves(prev => prev + 1);
    };
    
    const isGameWon = matched.length === EMOJIS.length;

    return (
        <GameWrapper title="Memory Match" onBack={onBack}>
            <div className="flex flex-col items-center">
                <div className="mb-4 text-xl">Moves: {Math.floor(moves / 2)}</div>
                 {isGameWon && (
                    <div className="mb-4 text-2xl font-bold text-green-400">You Win!</div>
                )}
                <div className="grid grid-cols-4 gap-4 mb-6">
                    {cards.map((card, index) => {
                        const isFlipped = flipped.includes(index) || matched.includes(card!);
                        return (
                            <div key={index}
                                 className={`w-20 h-24 md:w-24 md:h-28 rounded-lg flex items-center justify-center text-4xl cursor-pointer
                                 transform transition-transform duration-500
                                 ${isFlipped ? 'bg-cyan-500 [transform:rotateY(180deg)]' : 'bg-slate-700 hover:bg-slate-600'}`}
                                 style={{ transformStyle: 'preserve-3d' }}
                                 onClick={() => handleCardClick(index)}>
                                <div className={`absolute transition-opacity duration-300 ${isFlipped ? 'opacity-100' : 'opacity-0'}`} style={{ transform: 'rotateY(180deg)' }}>
                                    {card}
                                </div>
                            </div>
                        );
                    })}
                </div>
                <button
                    onClick={setupGame}
                    className="bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
                >
                    Reset Game
                </button>
            </div>
        </GameWrapper>
    );
};

export default MemoryMatch;