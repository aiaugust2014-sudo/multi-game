
import React, { useState } from 'react';
import { Game } from './types.ts';
import { GAMES } from './constants.ts';
import Header from './components/Header.tsx';
import GameCard from './components/GameCard.tsx';
import Toycoon from './games/Toycoon.tsx';
import TicTacToe from './games/TicTacToe.tsx';
import MemoryMatch from './games/MemoryMatch.tsx';
import RockPaperScissors from './games/RockPaperScissors.tsx';
import WhackAMole from './games/WhackAMole.tsx';
import Snake from './games/Snake.tsx';
import ColorGuesser from './games/ColorGuesser.tsx';
import TypingTest from './games/TypingTest.tsx';
import Hangman from './games/Hangman.tsx';
import ClickerGame from './games/ClickerGame.tsx';

const gameComponentMap: { [key: string]: React.FC<{ onBack: () => void }> } = {
  toycoon: Toycoon,
  tictactoe: TicTacToe,
  memorymatch: MemoryMatch,
  rockpaperscissors: RockPaperScissors,
  whackamole: WhackAMole,
  snake: Snake,
  colorguesser: ColorGuesser,
  typingtest: TypingTest,
  hangman: Hangman,
  clickergame: ClickerGame,
};

const App: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  const handleSelectGame = (game: Game) => {
    setSelectedGame(game);
  };

  const handleBack = () => {
    setSelectedGame(null);
  };

  const renderGame = () => {
    if (!selectedGame) return null;
    const GameComponent = gameComponentMap[selectedGame.id];
    return GameComponent ? <GameComponent onBack={handleBack} /> : <div>Game not found!</div>;
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {selectedGame ? (
          renderGame()
        ) : (
          <div>
            <h1 className="text-4xl font-bold mb-2 text-center text-cyan-400">Choose a Game</h1>
            <p className="text-center text-slate-400 mb-8">10 cool games made for you</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {GAMES.map((game) => (
                <GameCard key={game.id} game={game} onSelect={handleSelectGame} />
              ))}
            </div>
          </div>
        )}
      </main>
      <footer className="text-center py-6 text-slate-500">
        <p>Made with ❤️ by a React engineer.</p>
      </footer>
    </div>
  );
};

export default App;