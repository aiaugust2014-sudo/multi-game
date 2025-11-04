
import React, { useState, useEffect, useCallback } from 'react';
import GameWrapper from '../components/GameWrapper.tsx';
import { useInterval } from '../hooks/useInterval.ts';

const GRID_SIZE = 20;
const TILE_SIZE = 24; // in pixels

const Snake: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [snake, setSnake] = useState([{ x: 10, y: 10 }]);
    const [food, setFood] = useState({ x: 15, y: 15 });
    const [direction, setDirection] = useState({ x: 0, y: -1 });
    const [isGameOver, setIsGameOver] = useState(false);
    const [speed, setSpeed] = useState<number | null>(null);

    const startGame = () => {
        setSnake([{ x: 10, y: 10 }]);
        setFood(getRandomFood());
        setDirection({ x: 0, y: -1 });
        setIsGameOver(false);
        setSpeed(200);
    };

    const getRandomFood = () => {
        return {
            x: Math.floor(Math.random() * GRID_SIZE),
            y: Math.floor(Math.random() * GRID_SIZE),
        };
    };

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        switch (e.key) {
            case 'ArrowUp':
                if (direction.y === 0) setDirection({ x: 0, y: -1 });
                break;
            case 'ArrowDown':
                if (direction.y === 0) setDirection({ x: 0, y: 1 });
                break;
            case 'ArrowLeft':
                if (direction.x === 0) setDirection({ x: -1, y: 0 });
                break;
            case 'ArrowRight':
                if (direction.x === 0) setDirection({ x: 1, y: 0 });
                break;
        }
    }, [direction]);

    useEffect(() => {
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);
    
    const gameLoop = () => {
        const newSnake = [...snake];
        const head = { ...newSnake[0] };
        head.x += direction.x;
        head.y += direction.y;

        // Check for wall collision
        if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
            setIsGameOver(true);
            setSpeed(null);
            return;
        }

        // Check for self collision
        for (const segment of newSnake) {
            if (segment.x === head.x && segment.y === head.y) {
                setIsGameOver(true);
                setSpeed(null);
                return;
            }
        }
        
        newSnake.unshift(head);

        // Check for food
        if (head.x === food.x && head.y === food.y) {
            setFood(getRandomFood());
            if (speed && speed > 50) setSpeed(s => s! * 0.95);
        } else {
            newSnake.pop();
        }
        setSnake(newSnake);
    };

    useInterval(gameLoop, speed);

    return (
        <GameWrapper title="Snake" onBack={onBack}>
            <div className="flex flex-col items-center">
                <div className="mb-4 text-xl">Score: {snake.length - 1}</div>
                 <div style={{ width: GRID_SIZE * TILE_SIZE, height: GRID_SIZE * TILE_SIZE }}
                     className="bg-slate-900 border-2 border-slate-600 relative">
                    {isGameOver && (
                        <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center z-10">
                            <p className="text-4xl font-bold text-rose-500">Game Over</p>
                            <button onClick={startGame} className="mt-4 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg">
                                Play Again
                            </button>
                        </div>
                    )}
                    {snake.map((segment, index) => (
                        <div key={index} style={{ left: segment.x * TILE_SIZE, top: segment.y * TILE_SIZE, width: TILE_SIZE, height: TILE_SIZE }}
                             className={`absolute ${index === 0 ? 'bg-lime-400' : 'bg-lime-600'}`}></div>
                    ))}
                     <div style={{ left: food.x * TILE_SIZE, top: food.y * TILE_SIZE, width: TILE_SIZE, height: TILE_SIZE }}
                          className="absolute bg-rose-500 rounded-full"></div>
                </div>
                 {speed === null && !isGameOver && (
                    <button onClick={startGame} className="mt-6 bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-8 rounded-lg text-xl">
                        Start Game
                    </button>
                )}
            </div>
        </GameWrapper>
    );
};

export default Snake;