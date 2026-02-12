'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import * as Tone from 'tone';
import { Car, ChevronsLeft, ChevronsRight, ShieldAlert, Timer, Trophy, Star, RefreshCw, Gift } from 'lucide-react';
import { Button } from './ui/button';

// --- GAME CONFIG ---
const LANES = 3;
const LEVEL_CONFIG = [
  { level: 1, speed: 6, spawnRate: 55, timeToNext: 15 },
  { level: 2, speed: 7, spawnRate: 50, timeToNext: 30 },
  { level: 3, speed: 8, spawnRate: 45, timeToNext: 45 },
  { level: 4, speed: 9, spawnRate: 40, timeToNext: 60 },
  { level: 5, speed: 10, spawnRate: 35, timeToNext: 90 },
  { level: 6, speed: 11, spawnRate: 32, timeToNext: 105 },
  { level: 7, speed: 12, spawnRate: 29, timeToNext: 120 },
  { level: 8, speed: 13, spawnRate: 26, timeToNext: 150 },
];
const MAX_LEVEL = LEVEL_CONFIG.length;


// --- SOUNDS ---
const playSound = (sound: 'move' | 'crash' | 'start' | 'nextLevel' | 'win') => {
  // This will only run on the client
  (async () => {
    try {
      await Tone.start();
      const now = Tone.now();
      if (sound === 'move') {
        const synth = new Tone.Synth({ oscillator: { type: 'sine' }, envelope: { attack: 0.005, decay: 0.1, sustain: 0.3, release: 0.1 } }).toDestination();
        synth.triggerAttackRelease('C3', '32n', now);
      } else if (sound === 'start') {
          const synth = new Tone.FMSynth().toDestination();
          synth.triggerAttackRelease('C4', '8n', now);
      } else if (sound === 'crash') {
        const noiseSynth = new Tone.NoiseSynth({ noise: { type: 'brown' }, envelope: { attack: 0.005, decay: 0.2, sustain: 0 } }).toDestination();
        noiseSynth.triggerAttackRelease("8n", now);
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


const RacingGame = ({ onGameWin }: { onGameWin: () => void }) => {
  const [level, setLevel] = useState(1);
  const [playerLane, setPlayerLane] = useState(1);
  const [obstacles, setObstacles] = useState<{ id: number, lane: number, top: number }[]>([]);
  const [time, setTime] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isGameActive, setIsGameActive] = useState(false);
  const [isLevelComplete, setIsLevelComplete] = useState(false);
  const [isGameWon, setIsGameWon] = useState(false);
  const gameLoopRef = useRef<number>();
  const obstacleCounterRef = useRef(0);
  const timeRef = useRef(0);
  
  const currentLevelConfig = LEVEL_CONFIG[level - 1];

  const startGame = useCallback((startLevel = 1) => {
    playSound('start');
    setLevel(startLevel);
    setPlayerLane(1);
    setObstacles([]);
    timeRef.current = 0;
    setTime(0);
    setIsGameOver(false);
    setIsGameActive(true);
    setIsLevelComplete(false);
    setIsGameWon(false);
  }, []);

  const goToNextLevel = () => {
    if (level < MAX_LEVEL) {
        playSound('nextLevel');
        setLevel(prev => prev + 1);
        setObstacles([]);
        timeRef.current = 0;
        setTime(0);
        setIsLevelComplete(false);
        setIsGameActive(true);
    } else {
        playSound('win');
        setIsGameWon(true);
        setIsGameActive(false);
    }
  }

  const movePlayer = (direction: 'left' | 'right') => {
    if (!isGameActive || isGameOver) return;
    playSound('move');
    setPlayerLane(prev => {
      const newLane = direction === 'left' ? prev - 1 : prev + 1;
      return Math.max(0, Math.min(LANES - 1, newLane));
    });
  };
  
  const gameLoop = useCallback(() => {
    if (!isGameActive || isGameOver) return;

    // Move obstacles
    setObstacles(prev => 
      prev.map(o => ({ ...o, top: o.top + currentLevelConfig.speed }))
          .filter(o => o.top < 500) // Remove off-screen obstacles
    );
    
    // Spawn new obstacles
    obstacleCounterRef.current += 1;
    if (obstacleCounterRef.current >= currentLevelConfig.spawnRate ) {
        obstacleCounterRef.current = 0;
        const newObstacleLane = Math.floor(Math.random() * LANES);
        // Avoid spawning on top of another recent obstacle
        if (!obstacles.some(o => o.lane === newObstacleLane && o.top < 100)) {
            setObstacles(prev => [...prev, { id: Date.now(), lane: newObstacleLane, top: -50 }]);
        }
    }

    // Check for collisions
    for (const obstacle of obstacles) {
      if (
        obstacle.lane === playerLane &&
        obstacle.top > 350 &&
        obstacle.top < 450
      ) {
        playSound('crash');
        setIsGameOver(true);
        setIsGameActive(false);
        break;
      }
    }

    // Increase time
    timeRef.current += 1 / 60; // Assuming 60fps
    const currentTime = Math.floor(timeRef.current);
    setTime(currentTime);

    if (currentTime >= currentLevelConfig.timeToNext) {
        if (level === MAX_LEVEL) {
            setIsGameWon(true);
        } else {
            setIsLevelComplete(true);
        }
        setIsGameActive(false);
    }

    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, [isGameActive, isGameOver, playerLane, obstacles, currentLevelConfig, level]);

  useEffect(() => {
    if (isGameActive) {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    } else {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    }
    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [isGameActive, gameLoop]);
  

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex justify-between w-full text-lg font-semibold">
        <div className="flex items-center gap-2 text-primary">
          <Timer className="h-5 w-5" />
          <span>{time}s / {currentLevelConfig.timeToNext}s</span>
        </div>
        <div className="flex items-center gap-2 text-foreground/80">
          <Star className="h-5 w-5" />
          <span>Nivel: {level}</span>
        </div>
      </div>
      
      <div className="relative w-full h-96 bg-gray-800/50 rounded-lg overflow-hidden border-2 border-dashed border-primary/30">
        {(!isGameActive || isGameOver || isGameWon || isLevelComplete) && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-4 z-20 animate-fade-in-down rounded-lg">
             {isGameOver ? (
              <>
                <h3 className="text-2xl font-bold text-white">¡Colisión!</h3>
                <p className="text-lg text-foreground/80">Nivel {level}, Tiempo: {time}s</p>
                <Button onClick={() => startGame(1)} variant="outline" className="h-12 text-lg bg-transparent">
                  Intentar de Nuevo
                </Button>
              </>
            ) : isGameWon ? (
                <>
                  <Trophy className="w-16 h-16 text-yellow-400" />
                  <h3 className="text-2xl font-bold text-white">¡Rey de la Pista!</h3>
                  <p className="text-lg text-foreground/80">Has conquistado la Cyber-Pista.</p>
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
                <p className="text-lg text-foreground/80">Tiempo: {time}s</p>
                <Button onClick={goToNextLevel} className="h-12 text-lg">
                    Siguiente Nivel
                </Button>
              </>
            ) : (
              <Button onClick={() => startGame(1)} className="h-14 text-xl">
                ¡Arrancar!
              </Button>
            )}
          </div>
        )}

        {/* Lanes */}
        <div className="absolute inset-0 flex justify-around">
            <div className="h-full w-1 bg-primary/10 border-r border-l border-dashed border-primary/20"></div>
            <div className="h-full w-1 bg-primary/10 border-r border-l border-dashed border-primary/20"></div>
        </div>
        
        {/* Player */}
        <div
          className="absolute bottom-4 w-1/3 h-20 transition-all duration-100 ease-linear"
          style={{ left: `${playerLane * (100 / LANES)}%` }}
        >
            <Car className="w-full h-full text-primary drop-shadow-lg" />
        </div>

        {/* Obstacles */}
        {obstacles.map(o => (
            <div key={o.id} className="absolute w-1/3 h-20" style={{ left: `${o.lane * (100 / LANES)}%`, top: `${o.top}px` }}>
                <ShieldAlert className="w-full h-full text-red-500/80" />
            </div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2 w-full mt-4">
        <Button size="lg" className="h-16 text-xl" onClick={() => movePlayer('left')}><ChevronsLeft /></Button>
        <Button size="lg" className="h-16 text-xl" onClick={() => movePlayer('right')}><ChevronsRight /></Button>
      </div>
    </div>
  );
};

export default RacingGame;
