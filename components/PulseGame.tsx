
'use client';

import { useState, useEffect, useCallback } from 'react';
import * as Tone from 'tone';
import { Hand, Repeat, Trophy, Gift, Star, RefreshCw } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';

// --- GAME CONFIG ---
const BUTTON_COUNT = 5;
const LEVEL_CONFIG = [
  { level: 1, sequenceLength: 3, speed: 500 },
  { level: 2, sequenceLength: 4, speed: 450 },
  { level: 3, sequenceLength: 5, speed: 400 },
  { level: 4, sequenceLength: 6, speed: 350 },
  { level: 5, sequenceLength: 7, speed: 300 },
  { level: 6, sequenceLength: 8, speed: 275 },
  { level: 7, sequenceLength: 9, speed: 250 },
  { level: 8, sequenceLength: 10, speed: 225 },
];
const MAX_LEVEL = LEVEL_CONFIG.length;
const COLORS = [
    'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500'
];
const HOVER_COLORS = [
    'hover:bg-red-600', 'hover:bg-blue-600', 'hover:bg-green-600', 'hover:bg-yellow-600', 'hover:bg-purple-600'
];
const NOTES = ['C4', 'D4', 'E4', 'F4', 'G4'];


// --- SOUNDS ---
const playNote = async (note: string) => {
  try {
    await Tone.start();
    const synth = new Tone.Synth().toDestination();
    synth.triggerAttackRelease(note, '8n', Tone.now());
  } catch (error) {
    console.error(`Could not play note: ${note}`, error);
  }
};

const playSound = async (sound: 'gameOver' | 'start' | 'nextLevel' | 'win') => {
  try {
    await Tone.start();
    const now = Tone.now();
    if (sound === 'start') {
        const fmSynth = new Tone.FMSynth().toDestination();
        fmSynth.triggerAttackRelease('C4', '8n', now);
    } else if (sound === 'gameOver') {
      const noiseSynth = new Tone.NoiseSynth({ noise: { type: 'brown' }, envelope: { attack: 0.005, decay: 0.1, sustain: 0 } }).toDestination();
      noiseSynth.triggerAttackRelease("8n", now);
    } else if (sound === 'nextLevel' || sound === 'win') {
        const polySynth = new Tone.PolySynth(Tone.Synth).toDestination();
        const notes = sound === 'win' ? ['C4', 'E4', 'G4', 'C5'] : ['C4', 'G4'];
        polySynth.triggerAttackRelease(notes, '0.5s', now);
    }
  } catch (error) {
    console.error(`Could not play sound: ${sound}`, error);
  }
};


const PulseGame = ({ onGameWin }: { onGameWin: () => void }) => {
  const [level, setLevel] = useState(1);
  const [sequence, setSequence] = useState<number[]>([]);
  const [playerSequence, setPlayerSequence] = useState<number[]>([]);
  const [activeButton, setActiveButton] = useState<number | null>(null);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isGameActive, setIsGameActive] = useState(false);
  const [isDisplayingSequence, setIsDisplayingSequence] = useState(false);
  const [isLevelComplete, setIsLevelComplete] = useState(false);
  const [isGameWon, setIsGameWon] = useState(false);

  const currentLevelConfig = LEVEL_CONFIG[level - 1];

  const startGame = useCallback((startLevel = 1) => {
    playSound('start');
    setLevel(startLevel);
    setSequence([]);
    setPlayerSequence([]);
    setIsGameOver(false);
    setIsGameActive(true);
    setIsLevelComplete(false);
    setIsGameWon(false);
    setTimeout(() => nextRound(startLevel), 500);
  }, []);

  const nextRound = useCallback((currentLvl: number) => {
    const config = LEVEL_CONFIG[currentLvl - 1];
    setIsDisplayingSequence(true);
    setPlayerSequence([]);

    const newSequence = Array.from({ length: config.sequenceLength }, () => Math.floor(Math.random() * BUTTON_COUNT));
    setSequence(newSequence);
    
    // Display the sequence to the player
    let i = 0;
    const interval = setInterval(() => {
        if (i < newSequence.length) {
            setActiveButton(newSequence[i]);
            playNote(NOTES[newSequence[i]]);
            i++;
        }
        if (i >= newSequence.length) {
            clearInterval(interval);
            setTimeout(() => {
              setActiveButton(null);
              setIsDisplayingSequence(false);
            }, config.speed / 2);
        }
    }, config.speed);

  }, []);

  const goToNextLevel = () => {
    if (level < MAX_LEVEL) {
        playSound('nextLevel');
        setLevel(prev => prev + 1);
        setIsLevelComplete(false);
        setIsGameActive(true);
        setTimeout(() => nextRound(level + 1), 500);
    } else {
        playSound('win');
        setIsGameWon(true);
        setIsGameActive(false);
    }
  }

  const handlePlayerInput = (buttonIndex: number) => {
    if (!isGameActive || isDisplayingSequence || isGameOver) return;
    
    playNote(NOTES[buttonIndex]);
    setActiveButton(buttonIndex);
    setTimeout(() => setActiveButton(null), 150);

    const newPlayerSequence = [...playerSequence, buttonIndex];
    setPlayerSequence(newPlayerSequence);

    // Check if the input is correct
    if (sequence[newPlayerSequence.length - 1] !== buttonIndex) {
      playSound('gameOver');
      setIsGameOver(true);
      setIsGameActive(false);
      return;
    }

    // Check if the round is complete
    if (newPlayerSequence.length === sequence.length) {
      setIsLevelComplete(true);
      setIsGameActive(false);
    }
  };
  

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex justify-between w-full text-lg font-semibold">
        <div className="flex items-center gap-2 text-primary">
          <Hand className="h-5 w-5" />
          <span>Secuencia: {currentLevelConfig.sequenceLength}</span>
        </div>
        <div className="flex items-center gap-2 text-foreground/80">
          <Star className="h-5 w-5" />
          <span>Nivel: {level}</span>
        </div>
      </div>
      
      <div className="relative w-full aspect-square bg-gray-800/50 rounded-full overflow-hidden border-2 border-dashed border-primary/30 flex items-center justify-center">
        {(!isGameActive || isGameWon) && (
          <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-4 z-20 animate-fade-in-down rounded-full">
             {isGameOver ? (
              <>
                <h3 className="text-2xl font-bold text-white">¡Secuencia Rota!</h3>
                <p className="text-lg text-foreground/80">Nivel alcanzado: {level}</p>
                <Button onClick={() => startGame(1)} variant="outline" className="h-12 text-lg bg-transparent">
                  <Repeat className="mr-2 h-5 w-5"/>
                  Reintentar
                </Button>
              </>
            ) : isGameWon ? (
                <>
                  <Trophy className="w-16 h-16 text-yellow-400" />
                  <h3 className="text-2xl font-bold text-white">¡Maestro del Pulso!</h3>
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
                ¡Iniciar Pulso!
              </Button>
            )}
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
            {COLORS.map((color, index) => (
                <button
                    key={index}
                    onClick={() => handlePlayerInput(index)}
                    disabled={!isGameActive || isDisplayingSequence}
                    className={cn(
                        "w-28 h-28 rounded-lg transition-all duration-150",
                        index === 4 && 'col-span-2 place-self-center',
                        color,
                        HOVER_COLORS[index],
                        activeButton === index ? 'opacity-100 scale-105' : 'opacity-50'
                    )}
                />
            ))}
        </div>
      </div>
      
      <div className="h-12 mt-4 text-center">
        {isGameActive && !isGameOver && (
          <p className="text-lg text-primary animate-pulse">
            {isDisplayingSequence ? 'Observa...' : 'Tu turno...'}
          </p>
        )}
      </div>

    </div>
  );
};

export default PulseGame;
