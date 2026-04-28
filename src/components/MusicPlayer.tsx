import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack } from 'lucide-react';

export const TRACKS = [
  { id: 1, title: 'Neon Pulse', artist: 'Aether-AI Dynamics', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Synthwave Horizon', artist: 'Digital Drift', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Cyber Dreams', artist: 'Neural Network', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio playback error:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleAudioEnded = () => {
    handleNext();
  };

  return (
    <div className="w-full h-full flex flex-col justify-between py-4 space-y-8">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={handleAudioEnded}
      />
      
      <div className="space-y-8 hidden lg:block">
        <div className="p-6 rounded-2xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-xl">
          <div className="aspect-square bg-gradient-to-br from-green-600 to-cyan-900 rounded-lg mb-4 shadow-2xl relative overflow-hidden">
             <div className="absolute inset-0 opacity-20 flex items-center justify-center">
               <div className="w-32 h-32 border-4 border-white rounded-full"></div>
             </div>
             {/* Spinning track ring to match playing state */}
             {isPlaying && (
               <div className="absolute inset-0 flex items-center justify-center">
                 <div className="w-24 h-24 border-t-2 border-r-2 border-white/50 rounded-full animate-spin"></div>
               </div>
             )}
          </div>
          <h2 className="text-xl font-bold truncate text-white">{currentTrack.title}</h2>
          <p className="text-zinc-400 text-sm italic">{currentTrack.artist}</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Queue</h3>
          <div className="space-y-2 text-sm font-medium">
            {TRACKS.map((track, i) => {
              const isActive = i === currentTrackIndex;
              return (
                <div key={track.id} className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer ${isActive ? 'text-green-400 bg-green-500/10' : 'text-zinc-400 hover:text-white'}`} onClick={() => { setCurrentTrackIndex(i); setIsPlaying(true); }}>
                   <span className="text-[10px] opacity-50">{(i + 1).toString().padStart(2, '0')}</span>
                   <span className="truncate">{track.title}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Mobile simple view */}
      <div className="lg:hidden p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 backdrop-blur-xl text-center">
         <h2 className="text-lg font-bold truncate text-white">{currentTrack.title}</h2>
         <p className="text-zinc-400 text-xs italic">{currentTrack.artist}</p>
      </div>

      {/* Playback Controls */}
      <div className="flex items-center justify-between bg-zinc-900/80 p-4 rounded-full border border-white/5 mt-auto">
        <button onClick={handlePrev} className="p-2 text-zinc-400 hover:text-green-400 transition-colors">
          <SkipBack className="w-5 h-5 fill-current" />
        </button>
        <button 
          onClick={handlePlayPause}
          className="w-12 h-12 rounded-full bg-green-400 text-black flex items-center justify-center shadow-[0_0_20px_rgba(74,222,128,0.6)] hover:scale-105 transition-transform"
        >
          {isPlaying ? (
            <Pause className="w-5 h-5 fill-current" />
          ) : (
            <Play className="w-5 h-5 fill-current ml-1" />
          )}
        </button>
        <button onClick={handleNext} className="p-2 text-zinc-400 hover:text-green-400 transition-colors">
          <SkipForward className="w-5 h-5 fill-current" />
        </button>
      </div>
    </div>
  );
}

