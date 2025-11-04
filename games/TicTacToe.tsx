
import React, { useState, useEffect } from 'react';
import GameWrapper from '../components/GameWrapper.tsx';

const TicTacToe: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [board, setBoard] = useState(Array(9).fill(null));
    const [isXNext, setIsXNext] = useState(true);
    const winner = calculateWinner(board);

    const handleClick = (i: number) => {
        if (winner || board[i]) return;
        const newBoard = board.slice();
        newBoard[i] = isXNext ? 'X' : 'O';
        setBoard(newBoard);
        setIsXNext(!isXNext);
    };

    const handleReset = () => {
        setBoard(Array(9).fill(null));
        setIsXNext(true);
    }

    const renderSquare = (i: number) => (
        <button 
            className={`w-24 h-24 bg-slate-700 text-5xl font-bold rounded-lg flex items-center justify-center
                        hover:bg-slate-600 transition-colors
                        ${board[i] === 'X' ? 'text-cyan-400' : 'text-rose-400'}`}
            onClick={() => handleClick(i)}
        >
            {board[i]}
        </button>
    );

    let status;
    if (winner) {
        status = `Winner: ${winner}`;
    } else if (board.every(Boolean)) {
        status = 'It\'s a draw!';
    } else {
        status = `Next player: ${isXNext ? 'X' : 'O'}`;
    }

    return (
        <GameWrapper title="Tic Tac Toe" onBack={onBack}>
            <div className="flex flex-col items-center">
                <div className="mb-6 text-2xl font-semibold">{status}</div>
                <div className="grid grid-cols-3 gap-3">
                    {Array.from({ length: 9 }).map((_, i) => renderSquare(i))}
                </div>
                <button 
                    onClick={handleReset}
                    className="mt-8 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
                >
                    Reset Game
                </button>
            </div>
        </GameWrapper>
    );
};

function calculateWinner(squares: (string | null)[]) {
    const lines = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6],
    ];
    for (let i = 0; i < lines.length; i++) {
        const [a, b, c] = lines[i];
        if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
            return squares[a];
        }
    }
    return null;
}

export default TicTacToe;