
import React, { useState, useEffect } from 'react';
import GameWrapper from '../components/GameWrapper.tsx';
import { useInterval } from '../hooks/useInterval.ts';

const Toycoon: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [money, setMoney] = useState(100);
    const [toys, setToys] = useState(0);
    const [factories, setFactories] = useState(1);
    const [workers, setWorkers] = useState(0);

    const factoryCost = 50 * Math.pow(1.5, factories);
    const workerCost = 10 * Math.pow(1.2, workers);
    const toysPerSecond = factories * (workers + 1);
    const toySellPrice = 2;

    useInterval(() => {
        setToys(prevToys => prevToys + toysPerSecond);
    }, 1000);

    useInterval(() => {
        if (toys > 0) {
            const sellAmount = Math.min(toys, toysPerSecond * 2); // Sell up to 2 seconds of production
            setToys(t => t - sellAmount);
            setMoney(m => m + sellAmount * toySellPrice);
        }
    }, 500);
    
    const buyFactory = () => {
        if (money >= factoryCost) {
            setMoney(m => m - factoryCost);
            setFactories(f => f + 1);
        }
    }

    const hireWorker = () => {
        if (money >= workerCost) {
            setMoney(m => m - workerCost);
            setWorkers(w => w + 1);
        }
    }

    return (
        <GameWrapper title="Toy Tycoon" onBack={onBack}>
            <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1 space-y-4">
                    <h2 className="text-2xl font-bold text-center mb-4 text-amber-400">Your Factory</h2>
                    <div className="bg-slate-900 p-4 rounded-lg text-center">
                        <p className="text-lg text-slate-400">Money</p>
                        <p className="text-4xl font-bold text-green-400">${money.toFixed(0)}</p>
                    </div>
                    <div className="bg-slate-900 p-4 rounded-lg text-center">
                        <p className="text-lg text-slate-400">Toys in Stock</p>
                        <p className="text-4xl font-bold text-cyan-400">{toys.toFixed(0)}</p>
                    </div>
                    <div className="bg-slate-900 p-4 rounded-lg text-center">
                        <p className="text-slate-400">Production</p>
                        <p className="text-2xl font-semibold">{toysPerSecond} toys/sec</p>
                    </div>
                </div>

                <div className="flex-1 space-y-4">
                    <h2 className="text-2xl font-bold text-center mb-4 text-amber-400">Upgrades</h2>
                    <button onClick={buyFactory} disabled={money < factoryCost} className="w-full text-left p-4 bg-slate-700 rounded-lg hover:bg-slate-600 disabled:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 transition-colors">
                        <p className="text-lg font-bold">Buy New Factory</p>
                        <p>Increases base production.</p>
                        <p className="font-semibold text-green-400 mt-1">Cost: ${factoryCost.toFixed(0)}</p>
                        <p className="text-sm text-slate-400">You have {factories} factories.</p>
                    </button>
                    <button onClick={hireWorker} disabled={money < workerCost} className="w-full text-left p-4 bg-slate-700 rounded-lg hover:bg-slate-600 disabled:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 transition-colors">
                        <p className="text-lg font-bold">Hire Worker</p>
                        <p>Increases production per factory.</p>
                        <p className="font-semibold text-green-400 mt-1">Cost: ${workerCost.toFixed(0)}</p>
                        <p className="text-sm text-slate-400">You have {workers} workers.</p>
                    </button>
                </div>
            </div>
        </GameWrapper>
    );
};

export default Toycoon;