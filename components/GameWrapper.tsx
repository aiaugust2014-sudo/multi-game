
import React from 'react';

interface GameWrapperProps {
  title: string;
  onBack: () => void;
  children: React.ReactNode;
}

const GameWrapper: React.FC<GameWrapperProps> = ({ title, onBack, children }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-4xl mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-cyan-400">{title}</h1>
        <button
          onClick={onBack}
          className="bg-slate-700 hover:bg-slate-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          &larr; Back to Games
        </button>
      </div>
      <div className="w-full max-w-4xl bg-slate-800 rounded-xl p-6 md:p-8 border border-slate-700">
        {children}
      </div>
    </div>
  );
};

export default GameWrapper;