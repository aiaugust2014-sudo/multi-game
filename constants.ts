
import { Game } from './types.ts';
import { JoystickIcon, BrainIcon, HandIcon, SnakeIcon, PaletteIcon, KeyboardIcon, ThoughtBubbleIcon, TargetIcon, FactoryIcon, MousePointerIcon } from './components/icons/GameIcons.tsx';

export const GAMES: Game[] = [
  {
    id: 'toycoon',
    title: 'Toy Tycoon',
    description: 'Build your own toy empire from scratch.',
    icon: FactoryIcon,
    color: 'bg-amber-500',
  },
  {
    id: 'tictactoe',
    title: 'Tic Tac Toe',
    description: 'A classic duel of X and O.',
    icon: TargetIcon,
    color: 'bg-rose-500',
  },
  {
    id: 'memorymatch',
    title: 'Memory Match',
    description: 'Find matching pairs and test your memory.',
    icon: BrainIcon,
    color: 'bg-violet-500',
  },
  {
    id: 'rockpaperscissors',
    title: 'Rock, Paper, Scissors',
    description: 'Challenge the computer in this timeless game.',
    icon: HandIcon,
    color: 'bg-emerald-500',
  },
  {
    id: 'whackamole',
    title: 'Whack-a-Mole',
    description: 'Quick reflexes get the highest score!',
    icon: JoystickIcon,
    color: 'bg-orange-500',
  },
  {
    id: 'snake',
    title: 'Snake',
    description: 'Control the snake, eat apples, and grow big.',
    icon: SnakeIcon,
    color: 'bg-lime-500',
  },
  {
    id: 'colorguesser',
    title: 'Color Guesser',
    description: 'Test your color vision by guessing HEX codes.',
    icon: PaletteIcon,
    color: 'bg-sky-500',
  },
  {
    id: 'typingtest',
    title: 'Typing Test',
    description: 'How fast can you type? Find out now.',
    icon: KeyboardIcon,
    color: 'bg-fuchsia-500',
  },
  {
    id: 'hangman',
    title: 'Hangman',
    description: 'Guess the word before it\'s too late.',
    icon: ThoughtBubbleIcon,
    color: 'bg-teal-500',
  },
  {
    id: 'clickergame',
    title: 'Clicker Game',
    description: 'Click your way to the top and buy upgrades.',
    icon: MousePointerIcon,
    color: 'bg-indigo-500',
  },
];