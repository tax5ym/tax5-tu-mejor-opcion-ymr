'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import * as Tone from 'tone';
import {
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Trophy,
  Apple,
  Star,
  Gift,
  RefreshCw
} from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';

// --- GAME CONFIG ---
const BOARD_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_FOOD = { x: 15, y: 15 };

const LEVEL_CONFIG = [
    { level: 1, speed: 200, scoreToNext: 5 },
    { level: 2, speed: 170, scoreToNext: 10 },
    { level: 3, speed: 140, scoreToNext: 15 },
    { level: 4, speed: 110, scoreToNext: 20 },
    { level: 5, speed: 80, scoreToNext: 25 },
    { level: 6, speed: 70, scoreToNext: 30 },
    { level: 7, speed: 60, scoreToNext: 35 },
    { level: 8, speed: 50, scoreToNext: 40 },
];
const MAX_LEVEL = LEVEL_CONFIG.length;

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

// --- SOUNDS ---
const playSound = (sound: 'eat' | 'gameOver' | 'start' | 'nextLevel' | 'win') => {
  // This will only run on the client
  (async () => {
    try {
      await Tone.start();
      const now = Tone.now();
      if (sound === 'eat') {
        const synth = new Tone.Synth().toDestination();
        synth.triggerAttackRelease('C5', '16n', now);
      } else if (sound === 'start') {
        const synth = new Tone.FMSynth().toDestination();
        synth.triggerAttackRelease('C4', '8n', now);
      } else if (sound === 'gameOver') {
        const synth = new Tone.NoiseSynth({ noise: { type: 'brown' }, envelope: { attack: 0.005, decay: 0.1, sustain: 0 } }).toDestination();
        synth.triggerAttackRelease("8n", now);
      } else if (sound === 'nextLevel' || sound === 'win') {
          const polySynth = new Tone.PolySynth(Tone.Synth).toDestination();
          const notes = sound === 'win' ? ['C4', 'E4', 'G4', 'C5'] : ['C4', 'G4'];
          polySynth.triggerAttackRelease(notes, '0.5s', now);
      }
    } catch (error) {
      console.error(`Could not play sound: ${sound}`, error);
    }
  })();
};

const SnakeGame = ({ onGameWin }: { onGameWin: () => void }) => {
  const [level, setLevel] = useState(1);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState(INITIAL_FOOD);
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isGameActive, setIsGameActive] = useState(false);
  const [isLevelComplete, setIsLevelComplete] = useState(false);
  const [isGameWon, setIsGameWon] = useState(false);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const currentLevelConfig = LEVEL_CONFIG[level - 1];

  const startGame = useCallback((startLevel = 1) => {
    playSound('start');
    setLevel(startLevel);
    setSnake(INITIAL_SNAKE);
    setFood(createFood(INITIAL_SNAKE));
    setDirection('RIGHT');
    setScore(0);
    setIsGameOver(false);
    setIsGameActive(true);
    setIsLevelComplete(false);
    setIsGameWon(false);
  }, []);
  
  const createFood = (currentSnake: {x:number, y:number}[]) => {
    let newFoodPosition;
    do {
      newFoodPosition = {
        x: Math.floor(Math.random() * BOARD_SIZE),
        y: Math.floor(Math.random() * BOARD_SIZE),
      };
    } while (currentSnake.some(segment => segment.x === newFoodPosition.x && segment.y === newFoodPosition.y));
    return newFoodPosition;
  };

  const goToNextLevel = () => {
    if (level < MAX_LEVEL) {
        playSound('nextLevel');
        setLevel(prev => prev + 1);
        setIsLevelComplete(false);
        setIsGameActive(true);
    } else {
        playSound('win');
        setIsGameWon(true);
        setIsGameActive(false);
    }
  }
  
  const moveSnake = useCallback(() => {
    if (isGameOver || !isGameActive) return;

    setSnake(prevSnake => {
      const newSnake = [...prevSnake];
      const head = { ...newSnake[0] };

      switch (direction) {
        case 'UP': head.y -= 1; break;
        case 'DOWN': head.y += 1; break;
        case 'LEFT': head.x -= 1; break;
        case 'RIGHT': head.x += 1; break;
      }
      
      // Wall collision
      if (head.x < 0 || head.x >= BOARD_SIZE || head.y < 0 || head.y >= BOARD_SIZE) {
        setIsGameOver(true);
        setIsGameActive(false);
        playSound('gameOver');
        return prevSnake;
      }

      // Self collision
      for (let i = 1; i < newSnake.length; i++) {
        if (head.x === newSnake[i].x && head.y === newSnake[i].y) {
          setIsGameOver(true);
          setIsGameActive(false);
          playSound('gameOver');
          return prevSnake;
        }
      }

      newSnake.unshift(head);

      // Food collision
      if (head.x === food.x && head.y === food.y) {
        playSound('eat');
        const newScore = score + 1;
        setScore(newScore);
        if (newScore >= currentLevelConfig.scoreToNext) {
            if (level === MAX_LEVEL) {
                setIsGameWon(true);
            } else {
                setIsLevelComplete(true);
            }
            setIsGameActive(false);
        }
        setFood(createFood(newSnake));
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [direction, food, isGameOver, isGameActive, score, currentLevelConfig, level]);
  
  useEffect(() => {
    if (!isGameActive) {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
      return;
    }
    gameLoopRef.current = setInterval(moveSnake, currentLevelConfig.speed);
    return () => {
      if (gameLoopRef.current) {
        clearInterval(gameLoopRef.current);
      }
    };
  }, [isGameActive, moveSnake, currentLevelConfig.speed]);


  const changeDirection = (newDir: Direction) => {
    const isOpposite = (dir1: Direction, dir2: Direction) => {
      return (
        (dir1 === 'UP' && dir2 === 'DOWN') ||
        (dir1 === 'DOWN' && dir2 === 'UP') ||
        (dir1 === 'LEFT' && dir2 === 'RIGHT') ||
        (dir1 === 'RIGHT' && dir2 === 'LEFT')
      );
    };
    if (!isOpposite(direction, newDir)) {
      setDirection(newDir);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp': changeDirection('UP'); break;
        case 'ArrowDown': changeDirection('DOWN'); break;
        case 'ArrowLeft': changeDirection('LEFT'); break;
        case 'ArrowRight': changeDirection('RIGHT'); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex justify-between w-full text-lg font-semibold">
        <div className="flex items-center gap-2 text-primary">
          <Apple className="h-5 w-5" />
          <span>{score} / {currentLevelConfig.scoreToNext}</span>
        </div>
        <div className="flex items-center gap-2 text-foreground/80">
          <Star className="h-5 w-5" />
          <span>Nivel: {level}</span>
        </div>
      </div>
      
      <div
        className="relative grid bg-primary/10 rounded-lg border-2 border-dashed border-primary/30"
        style={{
          gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)`,
          gridTemplateRows: `repeat(${BOARD_SIZE}, 1fr)`,
          width: '100%',
          aspectRatio: '1 / 1',
        }}
      >
        {(!isGameActive || isGameOver || isGameWon || isLevelComplete) && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-4 z-10 animate-fade-in-down rounded-lg">
            {isGameOver ? (
              <>
                <h3 className="text-2xl font-bold text-white">¡Fin del Juego!</h3>
                <p className="text-lg text-foreground/80">Nivel {level}, Puntuación: {score}</p>
                <Button onClick={() => startGame(1)} variant="outline" className="h-12 text-lg bg-transparent">
                  <RotateCcw className="mr-2 h-5 w-5" />
                  Jugar de Nuevo
                </Button>
              </>
            ) : isGameWon ? (
                <>
                  <Trophy className="w-16 h-16 text-yellow-400" />
                  <h3 className="text-2xl font-bold text-white">¡Maestro de la Culebra!</h3>
                  <p className="text-lg text-foreground/80">Has completado todos los niveles.</p>
                  <Button onClick={onGameWin} className="h-12 text-lg bg-yellow-500 hover:bg-yellow-600 text-black">
                      <Gift className="mr-2 h-5 w-5" />
                      Reclamar Premio
                  </Button>
                  <Button onClick={() => startGame(1)} variant="outline" className="h-12 text-lg bg-transparent">
                    <RefreshCw className="mr-2 h-5 w-5" />
                    Jugar de Nuevo
                  </Button>
                </>
            ) : isLevelComplete ? (
              <>
                <Star className="w-16 h-16 text-green-400" />
                <h3 className="text-2xl font-bold text-white">¡Nivel Superado!</h3>
                <Button onClick={goToNextLevel} className="h-12 text-lg">
                    Siguiente Nivel
                </Button>
              </>
            ) : (
              <Button onClick={() => startGame(1)} className="h-14 text-xl">
                ¡Empezar!
              </Button>
            )}
          </div>
        )}
        {snake.map((segment, index) => (
          <div
            key={index}
            className={cn("bg-primary rounded-sm", index === 0 && 'bg-orange-300')}
            style={{ gridColumn: segment.x + 1, gridRow: segment.y + 1 }}
          />
        ))}
        <div
          className="flex items-center justify-center"
          style={{ gridColumn: food.x + 1, gridRow: food.y + 1 }}
        >
            <Apple className="h-full w-full text-red-500 animate-pulse" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 w-48 mt-4">
        <div />
        <Button size="icon" className="h-14 w-14" onClick={() => changeDirection('UP')}><ChevronUp /></Button>
        <div />
        <Button size="icon" className="h-14 w-14" onClick={() => changeDirection('LEFT')}><ChevronLeft /></Button>
        <Button size="icon" className="h-14 w-14" onClick={() => changeDirection('DOWN')}><ChevronDown /></Button>
        <Button size="icon" className="h-14 w-14" onClick={() => changeDirection('RIGHT')}><ChevronRight /></Button>
      </div>
    </div>
  );
};

export default SnakeGame;
