'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import * as Tone from 'tone';
import {
  Rocket,
  Cpu,
  Orbit,
  Bot,
  RefreshCw,
  Trophy,
  History,
  type LucideIcon,
  Atom,
  Shield,
  KeyRound,
  Satellite,
  RadioTower,
  Fingerprint,
  Gift,
  Binary,
  CircuitBoard,
  Network,
  Server,
} from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';

// --- GAME CONFIG ---
const ALL_ICONS: LucideIcon[] = [
  Rocket,
  Cpu,
  Orbit,
  Bot,
  Atom,
  Shield,
  KeyRound,
  Satellite,
  RadioTower,
  Fingerprint,
  Binary,
  CircuitBoard,
  Network,
  Server,
];

const LEVEL_CONFIG = [
  { level: 1, pairs: 4, grid: 'grid-cols-4 grid-rows-2' },
  { level: 2, pairs: 6, grid: 'grid-cols-4 grid-rows-3' },
  { level: 3, pairs: 8, grid: 'grid-cols-4 grid-rows-4' },
  { level: 4, pairs: 10, grid: 'grid-cols-4 grid-rows-5' },
  { level: 5, pairs: 10, grid: 'grid-cols-5 grid-rows-4' },
  { level: 6, pairs: 12, grid: 'grid-cols-4 grid-rows-6' },
  { level: 7, pairs: 12, grid: 'grid-cols-6 grid-rows-4' },
  { level: 8, pairs: 14, grid: 'grid-cols-7 grid-rows-4' },
];
const MAX_LEVEL = LEVEL_CONFIG.length;

const CARD_FLIP_DELAY = 700; // ms

// --- TYPES ---
type Card = {
  id: number;
  icon: LucideIcon;
  isFlipped: boolean;
  isMatched: boolean;
};

// --- HELPER FUNCTIONS ---
const shuffleArray = (array: any[]) => {
  return array
    .map((value) => ({ value, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ value }) => value);
};

const createNewDeck = (level: number): Card[] => {
  const config = LEVEL_CONFIG[level - 1];
  const iconsForLevel = ALL_ICONS.slice(0, config.pairs);
  const pairedIcons = [...iconsForLevel, ...iconsForLevel];

  return shuffleArray(
    pairedIcons.map((Icon, index) => ({
      id: index,
      icon: Icon,
      isFlipped: false,
      isMatched: false,
    }))
  );
};

// --- SOUNDS ---
const playSound = (sound: 'flip' | 'match' | 'win' | 'start' | 'next-level') => {
  // This function will only run on the client
  (async () => {
    try {
      await Tone.start();
      const now = Tone.now();
      if (sound === 'flip') {
        const synth = new Tone.MembraneSynth().toDestination();
        synth.triggerAttackRelease('C2', '8n', now);
      } else if (sound === 'match') {
        const synth = new Tone.MetalSynth({
          frequency: 200,
          envelope: { attack: 0.001, decay: 0.1, release: 0.05 },
          harmonicity: 5.1,
          modulationIndex: 32,
          resonance: 4000,
          octaves: 1.5,
        }).toDestination();
        synth.triggerAttackRelease('E4', '32n', now);
      } else if (sound === 'win' || sound === 'next-level') {
        const polySynth = new Tone.PolySynth(Tone.Synth).toDestination();
        const notes = sound === 'win' ? ['C4', 'E4', 'G4', 'C5'] : ['C4', 'E4', 'G4'];
        polySynth.triggerAttackRelease(notes, '0.5s', now);
      } else if (sound === 'start') {
        const synth = new Tone.FMSynth().toDestination();
        synth.triggerAttackRelease('C4', '8n', now);
      }
    } catch (error) {
      console.error(`Could not play sound: ${sound}`, error);
    }
  })();
};


// --- MAIN COMPONENT ---
const Game = ({ onGameWin }: { onGameWin: () => void }) => {
  const [level, setLevel] = useState(1);
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [isChecking, setIsChecking] = useState(false);
  const [isLevelComplete, setIsLevelComplete] = useState(false);
  const [isGameWon, setIsGameWon] = useState(false);
  
  const [highScore, setHighScore] = useState<number | null>(null);

  useEffect(() => {
    // Load high score from local storage on mount
    const storedHighScore = localStorage.getItem(`memory-game-highscore-l${level}`);
    if (storedHighScore) {
      setHighScore(parseInt(storedHighScore, 10));
    } else {
      setHighScore(null);
    }
    setCards(createNewDeck(level));
  }, [level]);

  const startGame = useCallback((startLevel = 1) => {
    playSound('start');
    setLevel(startLevel);
    setFlippedIndices([]);
    setMoves(0);
    setIsLevelComplete(false);
    setIsGameWon(false);
    setIsChecking(false);
    if (startLevel === 1) { // Only fully reset when starting from the beginning
        setCards(createNewDeck(1));
    }
  }, []);

  const goToNextLevel = () => {
      if (level < MAX_LEVEL) {
          playSound('next-level');
          setLevel(prev => prev + 1);
          setCards([]); // Clear cards to show loading or empty state
          setFlippedIndices([]);
          setMoves(0);
          setIsLevelComplete(false);
          setIsChecking(false);
      }
  }
  
  const handleCardClick = (index: number) => {
    if (isChecking || cards[index].isFlipped || flippedIndices.includes(index)) {
      return;
    }
    
    playSound('flip');

    const newFlippedIndices = [...flippedIndices, index];
    const newCards = cards.map((card, i) =>
      i === index ? { ...card, isFlipped: true } : card
    );

    setCards(newCards);
    setFlippedIndices(newFlippedIndices);
  };
  
  const matchedPairs = useMemo(() => cards.filter(c => c.isMatched).length / 2, [cards]);
  const totalPairs = useMemo(() => LEVEL_CONFIG[level - 1]?.pairs || 0, [level]);


  useEffect(() => {
    if (totalPairs > 0 && matchedPairs === totalPairs) {
        if (level === MAX_LEVEL) {
            setIsGameWon(true);
            playSound('win');
        } else {
            setIsLevelComplete(true);
            playSound('next-level');
        }

      if (highScore === null || moves < highScore) {
        setHighScore(moves);
        localStorage.setItem(`memory-game-highscore-l${level}`, moves.toString());
      }
    }
  }, [matchedPairs, totalPairs, level, moves, highScore, onGameWin]);


  // --- CARD MATCHING LOGIC ---
  useEffect(() => {
    if (flippedIndices.length === 2) {
      setIsChecking(true);
      setMoves((prevMoves) => prevMoves + 1);

      const [firstIndex, secondIndex] = flippedIndices;
      const card1 = cards[firstIndex];
      const card2 = cards[secondIndex];

      if (card1.icon === card2.icon) {
        // It's a match
        playSound('match');
        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((card) =>
              card.icon === card1.icon ? { ...card, isMatched: true } : card
            )
          );
          setFlippedIndices([]);
          setIsChecking(false);
        }, CARD_FLIP_DELAY / 2);
      } else {
        // Not a match
        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((card, index) =>
              index === firstIndex || index === secondIndex
                ? { ...card, isFlipped: false }
                : card
            )
          );
          setFlippedIndices([]);
          setIsChecking(false);
        }, CARD_FLIP_DELAY);
      }
    }
  }, [flippedIndices, cards]);

  const currentGridConfig = LEVEL_CONFIG[level - 1];

  return (
    <>
      <div className="flex flex-col items-center gap-4">
        {/* Game Header */}
        <div className="flex justify-between w-full text-lg font-semibold">
           <div className="flex items-center gap-2 text-primary">
            <span className='text-foreground/80'>Nivel: {level}</span>
          </div>
          <div className="flex items-center gap-2 text-primary">
            <History className="h-5 w-5" />
            <span>Intentos: {moves}</span>
          </div>
          <div className="flex items-center gap-2 text-foreground/80">
            <Trophy className="h-5 w-5" />
            <span>Mejor: {highScore ?? '-'}</span>
          </div>
        </div>

        {/* Game Board */}
        <div className="relative w-full" style={{ aspectRatio: currentGridConfig.grid.includes('5') || currentGridConfig.grid.includes('6') ? '4 / 5' : '1 / 1' }}>
          <div className={cn("grid gap-2 md:gap-3 w-full h-full", currentGridConfig.grid)}>
            {cards.map((card, index) => (
              <CardComponent
                key={card.id}
                card={card}
                onClick={() => handleCardClick(index)}
              />
            ))}
          </div>
          {(isLevelComplete || isGameWon) && (
             <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-4 z-10 animate-fade-in-down rounded-lg">
               <Trophy className="w-16 h-16 text-yellow-400" />
               <h3 className="text-2xl font-bold text-white">{isGameWon ? '¡Has ganado!' : '¡Nivel Superado!'}</h3>
               <p className="text-lg text-foreground/80">Completado en {moves} intentos.</p>
               {isGameWon && (
                  <Button onClick={onGameWin} className="h-12 text-lg bg-yellow-500 hover:bg-yellow-600 text-black">
                      <Gift className="mr-2 h-5 w-5" />
                      Reclamar Premio
                  </Button>
               )}
               {isLevelComplete && !isGameWon && (
                  <Button onClick={goToNextLevel} className="h-12 text-lg">
                      Siguiente Nivel
                  </Button>
               )}
               <Button onClick={() => startGame(1)} variant="outline" className="h-12 text-lg bg-transparent">
                 <RefreshCw className="mr-2 h-5 w-5" />
                 Jugar de Nuevo
               </Button>
             </div>
          )}
        </div>
        
         {!isLevelComplete && !isGameWon && (
            <Button onClick={() => startGame(1)} variant="outline" className="w-full h-12 rounded-full mt-2">
              <RefreshCw className="mr-2 h-5 w-5" />
              Reiniciar Juego
            </Button>
          )}
      </div>
    </>
  );
};


// --- CARD SUB-COMPONENT ---
const CardComponent = ({ card, onClick }: { card: Card; onClick: () => void; }) => {
  const Icon = card.icon;

  return (
    <div className="perspective-1000" onClick={onClick}>
      <div
        className={cn(
          'relative w-full h-full transform-style-3d transition-transform duration-500 rounded-md',
          card.isFlipped ? 'rotate-y-180' : ''
        )}
      >
        {/* Card Back */}
        <div className="absolute w-full h-full backface-hidden flex items-center justify-center bg-primary/20 hover:bg-primary/40 border-2 border-primary/50 rounded-md cursor-pointer">
           <p className="font-headline text-primary text-3xl opacity-50">5</p>
        </div>

        {/* Card Front */}
        <div
          className={cn(
            'absolute w-full h-full backface-hidden rotate-y-180 flex items-center justify-center rounded-md',
            card.isMatched ? 'bg-green-500/30 border-green-500' : 'bg-primary/80 border-primary',
            'border-2'
          )}
        >
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>
    </div>
  );
};

export default Game;
