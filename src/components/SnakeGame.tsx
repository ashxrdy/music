import React, { useState, useEffect, useCallback } from 'react';
import { useInterval } from '../hooks/useInterval';
import { RotateCcw, Play } from 'lucide-react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_FOOD = { x: 5, y: 5 };
const GAME_SPEED = 120; // ms

type Point = { x: number; y: number };

export function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>(INITIAL_FOOD);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const [nextDirection, setNextDirection] = useState<Point>(INITIAL_DIRECTION);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setNextDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setHasStarted(true);
    placeFood(INITIAL_SNAKE);
  };

  const placeFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    let isOccupied = true;
    while (isOccupied) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOccupied = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
    }
    setFood(newFood!);
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!hasStarted) return;
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', ' ', 'Spacebar'].includes(e.key)) {
        e.preventDefault();
      }

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (direction.y !== 1) setNextDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (direction.y !== -1) setNextDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (direction.x !== 1) setNextDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (direction.x !== -1) setNextDirection({ x: 1, y: 0 });
          break;
        case ' ':
        case 'Escape':
          setIsPaused((p) => !p);
          break;
      }
    },
    [direction, hasStarted]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (gameOver) {
      if (score > highScore) setHighScore(score);
    }
  }, [gameOver, score, highScore]);

  const moveSnake = useCallback(() => {
    if (gameOver || isPaused) return;

    setSnake((prevSnake) => {
      const newSnake = [...prevSnake];
      const head = newSnake[0];
      const newHead = { x: head.x + nextDirection.x, y: head.y + nextDirection.y };
      
      setDirection(nextDirection);

      // Check wall collision
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setGameOver(true);
        return prevSnake;
      }

      // Check self collision
      if (newSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
         setGameOver(true);
         return prevSnake;
      }

      newSnake.unshift(newHead);

      // Check food collision
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore((s) => s + 10);
        placeFood(newSnake);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  }, [gameOver, isPaused, nextDirection, food, placeFood]);

  useInterval(moveSnake, gameOver || isPaused ? null : GAME_SPEED);

  return (
    <div className="flex w-full h-full max-w-4xl mx-auto items-center flex-col md:flex-row gap-8">
      {/* Center: Game Window */}
      <div className="flex-1 relative flex items-center justify-center w-full">
        <div className="w-full max-w-[500px] aspect-square bg-[#0A0A0A] border-2 border-zinc-800 relative rounded-sm shadow-2xl overflow-hidden">
          {/* Grid Pattern Overlay */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '25px 25px' }}></div>
          
          {/* Snake & Food container */}
          <div className="absolute inset-0 z-10 p-3">
             {/* Food */}
             <div
              className="absolute bg-rose-500 rounded-sm animate-pulse shadow-[0_0_15px_rgba(244,63,94,0.8)]"
              style={{
                width: `calc(100% / ${GRID_SIZE})`,
                height: `calc(100% / ${GRID_SIZE})`,
                left: `calc(${(food.x / GRID_SIZE) * 100}%)`,
                top: `calc(${(food.y / GRID_SIZE) * 100}%)`,
              }}
            />
            {/* Snake */}
            {snake.map((segment, index) => {
              const isHead = index === 0;
              return (
                <div
                  key={`${segment.x}-${segment.y}-${index}`}
                  className={`absolute bg-green-400 border border-black ${isHead ? 'z-20 p-0.5' : ''}`}
                  style={{
                    width: `calc(100% / ${GRID_SIZE})`,
                    height: `calc(100% / ${GRID_SIZE})`,
                    left: `calc(${(segment.x / GRID_SIZE) * 100}%)`,
                    top: `calc(${(segment.y / GRID_SIZE) * 100}%)`,
                  }}
                >
                  {isHead && (
                    <div className="w-full h-full relative">
                      <div className="absolute right-1 top-1 w-1 h-1 bg-black rounded-full"></div>
                      <div className="absolute right-1 bottom-1 w-1 h-1 bg-black rounded-full"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Borders */}
          <div className="absolute inset-0 pointer-events-none border-[12px] border-zinc-900/50 z-40"></div>

          {/* Status Corner Labels */}
          <div className="absolute top-4 left-4 text-[10px] text-green-400 font-mono z-50">SECURE_LINK_STABLE</div>
          <div className="absolute bottom-4 right-4 text-[10px] text-zinc-600 font-mono z-50">RENDER_MODE: 4K_NEON</div>

          {/* Overlays */}
          {(!hasStarted || gameOver || isPaused) && (
            <div className="absolute inset-0 z-50 bg-[#050505]/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
              {gameOver ? (
                <>
                  <h2 className="text-4xl font-bold text-rose-500 mb-2 uppercase animate-pulse drop-shadow-[0_0_15px_rgba(244,63,94,0.8)]">System Failure</h2>
                  <p className="text-zinc-300 text-lg mb-8">Final Score: <span className="font-mono text-green-400">{score.toString().padStart(5, '0')}</span></p>
                  <button 
                    onClick={resetGame}
                    className="flex items-center gap-2 bg-green-400 hover:bg-green-300 text-black font-bold py-3 px-8 rounded-full transition-transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(74,222,128,0.5)]"
                  >
                    <RotateCcw className="w-5 h-5" /> Reboot
                  </button>
                </>
              ) : !hasStarted ? (
                 <>
                  <h2 className="text-4xl font-bold text-green-400 mb-6 uppercase tracking-wider drop-shadow-[0_0_15px_rgba(74,222,128,0.5)]">NeonSnake</h2>
                  <button 
                    onClick={resetGame}
                    className="flex items-center gap-2 bg-green-400 hover:bg-green-300 text-black font-bold py-3 px-8 rounded-full transition-transform hover:scale-105 active:scale-95 shadow-[0_0_15px_rgba(74,222,128,0.5)]"
                  >
                    <Play className="w-5 h-5 fill-current" /> Initialize
                  </button>
                  <p className="text-zinc-500 text-sm mt-6 flex gap-4">
                    <span><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-white">W</kbd><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-white ml-1">A</kbd><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-white ml-1">S</kbd><kbd className="bg-zinc-800 px-1 py-0.5 rounded text-white ml-1">D</kbd> to move</span>
                  </p>
                </>
              ) : isPaused && (
                <>
                  <h2 className="text-3xl font-bold text-yellow-500 mb-6 uppercase tracking-widest">Paused</h2>
                  <button 
                    onClick={() => setIsPaused(false)}
                    className="flex items-center gap-2 border-2 border-green-400 text-green-400 hover:bg-green-400 hover:text-black font-bold py-3 px-8 rounded-full transition-all hover:scale-105 active:scale-95"
                  >
                    <Play className="w-4 h-4 fill-current" /> Resume Status
                  </button>
                  <p className="text-zinc-500 text-xs mt-4 uppercase">Press Space</p>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Stats & Meta */}
      <div className="w-full md:w-32 flex flex-row md:flex-col justify-start md:justify-center border-t md:border-t-0 md:border-l border-zinc-800 pt-6 md:pt-0 pl-0 md:pl-8 mt-4 md:mt-0 gap-6 md:gap-0">
         <div className="hidden md:block rotate-90 origin-left whitespace-nowrap md:my-auto">
           <span className="text-[10px] tracking-[0.5em] text-zinc-500 uppercase">Procedural Generation System v2.04</span>
         </div>
         <div className="w-full flex md:flex-col justify-between md:justify-end gap-6 md:mt-auto md:space-y-8 md:pb-4">
           <div>
             <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Score</p>
             <p className="text-2xl font-mono text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]">{score.toString().padStart(5, '0')}</p>
           </div>
           <div>
             <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">High</p>
             <p className="text-xl font-mono text-white">{highScore.toString().padStart(5, '0')}</p>
           </div>
           <div>
             <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Length</p>
             <p className="text-lg font-bold text-white">{snake.length} Units</p>
           </div>
         </div>
      </div>
    </div>
  );
}
