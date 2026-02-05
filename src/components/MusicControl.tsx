import React, { useState, useRef, useEffect } from 'react';
import { Music, Volume2 } from 'lucide-react';
import song from "../MUs/original sound - .mahmoud_2009_musicaldown.com_1770287446.mp3"

export const MusicControl: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // We'll use a royalty-free piano track for ambient mood
  // Source: A gentle piano loop
  const AUDIO_URL = song; 

  useEffect(() => {
    audioRef.current = new Audio(AUDIO_URL);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      // Browsers require interaction to play
      audioRef.current.play().catch(e => console.log("Audio play failed:", e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <button
      onClick={toggleMusic}
      className="fixed bottom-6 right-6 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white transition-all shadow-lg group"
      title={isPlaying ? "Mute Music" : "Play Music"}
    >
      {isPlaying ? (
        <div className="relative">
             <Volume2 size={24} />
             <span className="absolute -top-1 -right-1 flex h-3 w-3">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
               <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
             </span>
        </div>
      ) : (
        <Music size={24} className="opacity-70 group-hover:opacity-100" />
      )}
    </button>
  );
};