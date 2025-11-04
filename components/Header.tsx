
import React from 'react';
import { JoystickIcon } from './icons/GameIcons.tsx';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-800/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <JoystickIcon className="w-8 h-8 text-cyan-400" />
          <h1 className="text-2xl font-bold tracking-tight">Game Platform</h1>
        </div>
      </div>
    </header>
  );
};

export default Header;