
import React, { useState } from 'react';
import GameWrapper from '../components/GameWrapper.tsx';
import { useInterval } from '../hooks/useInterval.ts';
import { MousePointerIcon } from '../components/icons/GameIcons.tsx';

const ClickerGame: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [clicks, setClicks] = useState(0);
    const [clickPower, setClickPower] = useState(1);
    const [autoClickers, setAutoClickers] = useState(0);

    const clickPowerCost = Math.ceil(10 * Math.pow(1.5, clickPower - 1));
    const autoClickerCost = Math.ceil(25 * Math.pow(1.7, autoClickers));
    
    const clicksPerSecond = autoClickers;

    useInterval(() => {
        setClicks(c => c + clicksPerSecond);
    }, 1000);
    
    const handleMainClick = () => {
        setClicks(c => c + clickPower);
    };

    const buyClickPower = () => {
        if (clicks >= clickPowerCost) {
            setClicks(c => c - clickPowerCost);
            setClickPower(p => p + 1);
        }
    };
    
    const buyAutoClicker = () => {
        if (clicks >= autoClickerCost) {
            setClicks(c => c - autoClickerCost);
            setAutoClickers(a => a + 1);
        }
    };
    
    return (
        <GameWrapper title="Clicker Game" onBack={onBack}>
            <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                    <div className="text-center">
                        <p className="text-6xl font-bold text-cyan-400">{Math.floor(clicks)}</p>
                        <p className="text-slate-400">{clicksPerSecond} per second</p>
                    </div>
                    <button
                        onClick={handleMainClick}
                        className="w-48 h-48 bg-indigo-600 rounded-full flex items-center justify-center
                                   text-white text-3xl font-bold shadow-lg
                                   transform transition-transform active:scale-95 hover:bg-indigo-500"
                    >
                        <MousePointerIcon className="w-16 h-16" />
                    </button>
                    <p>+{clickPower} per click</p>
                </div>

                <div className="flex-1 space-y-4">
                    <h2 className="text-2xl font-bold text-center mb-4 text-amber-400">Shop</h2>
                    <button onClick={buyClickPower} disabled={clicks < clickPowerCost} className="w-full text-left p-4 bg-slate-700 rounded-lg hover:bg-slate-600 disabled:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 transition-colors">
                        <p className="text-lg font-bold">Upgrade Click (+1)</p>
                        <p className="font-semibold text-cyan-400 mt-1">Cost: {clickPowerCost} clicks</p>
                        <p className="text-sm text-slate-400">Current level: {clickPower}</p>
                    </button>
                    <button onClick={buyAutoClicker} disabled={clicks < autoClickerCost} className="w-full text-left p-4 bg-slate-700 rounded-lg hover:bg-slate-600 disabled:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 transition-colors">
                        <p className="text-lg font-bold">Buy Auto-Clicker (+1/s)</p>
                        <p className="font-semibold text-cyan-400 mt-1">Cost: {autoClickerCost} clicks</p>
                        <p className="text-sm text-slate-400">You have {autoClickers} auto-clickers.</p>
                    </button>
                </div>
            </div>
        </GameWrapper>
    );
};

export default ClickerGame;