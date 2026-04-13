import React, { useState, useEffect } from 'react';
import GameCanvas from './components/GameCanvas';
import { Trophy, Zap, Play } from 'lucide-react';

export type GameState = 'START' | 'PLAYING' | 'GAMEOVER';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('START');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return Number(localStorage.getItem('neo-racer-highscore')) || 0;
  });

  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('neo-racer-highscore', score.toString());
    }
  }, [score, highScore]);

  const startGame = () => {
    setScore(0);
    setGameState('PLAYING');
  };

  const handleGameOver = (finalScore: number) => {
    setScore(finalScore);
    setGameState('GAMEOVER');
  };

  return (
    <div className="relative w-screen h-screen flex flex-col items-center justify-center bg-black overflow-hidden">
      {/* Game Viewport Container */}
      <div className="relative w-full max-w-4xl aspect-[4/3] bg-gray-900 overflow-hidden shadow-2xl border-4 border-cyan-500/30">
        <GameCanvas 
          gameState={gameState} 
          onGameOver={handleGameOver}
          onScoreUpdate={setScore}
        />

        {/* HUD Layer */}
        {gameState === 'PLAYING' && (
          <div className="absolute top-4 left-4 right-4 flex justify-between pointer-events-none">
            <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg border border-cyan-500/50 flex items-center gap-2">
              <Zap className="text-yellow-400 w-5 h-5 animate-pulse" />
              <div className="flex flex-col">
                <span className="text-[10px] text-cyan-300 uppercase tracking-widest leading-none">Score</span>
                <span className="text-xl font-bold text-white font-mono">{Math.floor(score).toLocaleString()}</span>
              </div>
            </div>
            <div className="bg-black/60 backdrop-blur-md px-4 py-2 rounded-lg border border-pink-500/50 flex items-center gap-2">
              <Trophy className="text-pink-400 w-5 h-5" />
              <div className="flex flex-col items-end">
                <span className="text-[10px] text-pink-300 uppercase tracking-widest leading-none">High Score</span>
                <span className="text-xl font-bold text-white font-mono">{highScore.toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}

        {/* Start Overlay */}
        {gameState === 'START' && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm p-8 text-center">
            <h1 className="text-6xl md:text-8xl font-black text-white italic tracking-tighter mb-2">
              NEO<span className="text-cyan-400">RACER</span>
            </h1>
            <p className="text-cyan-300/80 mb-12 tracking-[0.2em] uppercase text-sm">Synthetic Highway • 198X</p>
            
            <button 
              onClick={startGame}
              className="group relative px-12 py-4 bg-transparent border-2 border-cyan-400 text-cyan-400 font-bold text-xl uppercase tracking-widest hover:bg-cyan-400 hover:text-black transition-all duration-300 transform hover:scale-110 active:scale-95 overflow-hidden"
            >
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <div className="flex items-center gap-3">
                <Play className="fill-current" />
                Start Race
              </div>
            </button>
            
            <div className="mt-12 grid grid-cols-2 gap-8 text-white/50 text-xs uppercase tracking-widest">
              <div>[W/S] Accelerate / Brake</div>
              <div>[A/D] Steering</div>
            </div>
          </div>
        )}

        {/* Game Over Overlay */}
        {gameState === 'GAMEOVER' && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 p-8 text-center animate-in fade-in duration-700">
            <h2 className="text-6xl font-black text-pink-500 italic tracking-tighter mb-4">CRASHED!</h2>
            <div className="text-white mb-8 space-y-2">
              <p className="text-gray-400 uppercase tracking-widest text-sm">Final Score</p>
              <p className="text-5xl font-mono font-bold text-white">{Math.floor(score).toLocaleString()}</p>
            </div>
            <button 
              onClick={startGame}
              className="px-12 py-4 bg-pink-500 text-white font-bold text-xl uppercase tracking-widest hover:bg-white hover:text-pink-600 transition-all duration-300 transform hover:scale-105 active:scale-95"
            >
              Retry Race
            </button>
          </div>
        )}
      </div>
      
      {/* Decorative Floor Reflection (Styling Only) */}
      <div className="absolute bottom-0 w-full h-[30vh] bg-gradient-to-t from-cyan-900/20 to-transparent -z-10" />
    </div>
  );
};

export default App;
