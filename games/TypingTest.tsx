
import React, { useState, useEffect, useRef } from 'react';
import GameWrapper from '../components/GameWrapper.tsx';

const TEXT_SAMPLES = [
    "The coastal express sails along the beautiful Norwegian coast every single day.",
    "Electric scooters have become a popular means of transport in many cities.",
    "Programming in React with TypeScript provides robust and scalable code.",
    "The quick brown fox jumps over the lazy dog.",
];

const TypingTest: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [textToType, setTextToType] = useState('');
    const [userInput, setUserInput] = useState('');
    const [startTime, setStartTime] = useState<number | null>(null);
    const [wpm, setWpm] = useState(0);
    const [accuracy, setAccuracy] = useState(0);
    const [isFinished, setIsFinished] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);

    const startNewTest = () => {
        const newText = TEXT_SAMPLES[Math.floor(Math.random() * TEXT_SAMPLES.length)];
        setTextToType(newText);
        setUserInput('');
        setStartTime(null);
        setWpm(0);
        setAccuracy(0);
        setIsFinished(false);
        inputRef.current?.focus();
    };

    useEffect(() => {
        startNewTest();
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        if (isFinished) return;

        if (!startTime) {
            setStartTime(Date.now());
        }

        if (value.length >= textToType.length) {
            setUserInput(textToType);
            const endTime = Date.now();
            const duration = (endTime - startTime!) / 1000 / 60; // in minutes
            const words = textToType.split(' ').length;
            setWpm(Math.round(words / duration));

            let correctChars = 0;
            for(let i=0; i<textToType.length; i++) {
                if(textToType[i] === value[i]) correctChars++;
            }
            setAccuracy(Math.round((correctChars / textToType.length) * 100));

            setIsFinished(true);
        } else {
            setUserInput(value);
        }
    };
    
    return (
        <GameWrapper title="Typing Test" onBack={onBack}>
            <div className="flex flex-col items-center">
                <div className="bg-slate-900 p-6 rounded-lg mb-6 text-2xl tracking-wider font-mono">
                    {textToType.split('').map((char, index) => {
                        let color = 'text-slate-500';
                        if (index < userInput.length) {
                            color = char === userInput[index] ? 'text-green-400' : 'text-rose-500 line-through';
                        }
                        return <span key={index} className={color}>{char}</span>
                    })}
                </div>

                <input
                    ref={inputRef}
                    type="text"
                    value={userInput}
                    onChange={handleInputChange}
                    disabled={isFinished}
                    className="w-full p-4 bg-slate-700 border-2 border-slate-600 rounded-lg text-xl font-mono focus:outline-none focus:border-cyan-500"
                    placeholder="Start typing here..."
                />

                {isFinished && (
                    <div className="mt-8 text-center">
                        <h2 className="text-3xl font-bold text-amber-400">Results</h2>
                        <div className="flex gap-8 mt-4 text-2xl">
                            <div>Words per minute: <span className="font-bold text-cyan-400">{wpm}</span></div>
                            <div>Accuracy: <span className="font-bold text-cyan-400">{accuracy}%</span></div>
                        </div>
                        <button onClick={startNewTest} className="mt-6 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-6 rounded-lg">
                            Try Again
                        </button>
                    </div>
                )}
            </div>
        </GameWrapper>
    );
};

export default TypingTest;