/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-cyan-500/30 flex flex-col relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-cyan-900/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-pink-900/20 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col lg:flex-row items-center justify-center p-6 gap-12 relative z-10 w-full max-w-7xl mx-auto h-full min-h-screen">
        
        {/* Left/Top Area: The Game */}
        <div className="flex-1 w-full flex items-center justify-center">
          <SnakeGame />
        </div>

        {/* Right/Bottom Area: Player & Details */}
        <div className="w-full lg:w-[400px] flex flex-col items-center justify-center gap-8 shrink-0">
          <div className="text-center w-full">
             <h1 className="text-5xl lg:text-7xl font-bold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-br from-cyan-400 to-pink-500 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">CYBER<br/>SNAKE</h1>
             <p className="text-zinc-400 max-w-sm mx-auto">Immerse yourself in the grid. Survive the neon labyrinth while the AI generated soundscape evolves.</p>
          </div>

          <MusicPlayer />
          
          <div className="text-zinc-600 text-xs w-full text-center mt-8">
            <p className="flex justify-center items-center gap-2">
               Developed by AI <span className="inline-block w-2 h-2 rounded-full bg-cyan-500 animate-pulse"></span>
            </p>
          </div>
        </div>

      </main>
    </div>
  );
}
