
import React from 'react';
import { Game } from '../types.ts';

interface GameCardProps {
  game: Game;
  onSelect: (game: Game) => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, onSelect }) => {
  const Icon = game.icon;
  return (
    <div
      onClick={() => onSelect(game)}
      className="bg-slate-800 rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer
                 border border-slate-700 hover:border-cyan-400 transition-all duration-300
                 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-cyan-500/10"
    >
      <div className={`w-20 h-20 ${game.color} rounded-full flex items-center justify-center mb-4`}>
        <Icon className="w-10 h-10 text-white" />
      </div>
      <h3 className="text-xl font-bold mb-2">{game.title}</h3>
      <p className="text-slate-400 text-sm">{game.description}</p>
    </div>
  );
};

export default GameCard;