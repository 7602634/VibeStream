
import React, { useEffect, useState, useRef } from 'react';
import { Track } from '../types';

interface LyricsViewProps {
  track: Track;
  currentTime: number;
  isOpen: boolean;
  onClose: () => void;
  lyrics: string[];
}

export const LyricsView: React.FC<LyricsViewProps> = ({ track, currentTime, isOpen, onClose, lyrics }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const activeIndex = Math.floor((currentTime / track.duration) * lyrics.length);

  useEffect(() => {
    if (containerRef.current) {
      const activeElement = containerRef.current.children[activeIndex] as HTMLElement;
      if (activeElement) {
        activeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [activeIndex]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 glass flex flex-col animate-[fadeIn_0.3s_ease-out]">
      <div className="flex justify-between items-center p-6">
        <div className="flex items-center space-x-4">
          <img src={track.coverUrl} className="w-12 h-12 rounded shadow-lg" alt={track.title} />
          <div>
            <h3 className="font-bold">{track.title}</h3>
            <p className="text-sm text-zinc-400">{track.artist}</p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto px-8 py-20 flex flex-col items-center space-y-8 no-scrollbar"
      >
        {lyrics.map((line, idx) => (
          <div 
            key={idx}
            className={`text-2xl md:text-4xl font-bold transition-all duration-500 text-center max-w-2xl 
              ${idx === activeIndex ? 'text-white lyric-glow scale-110' : 'text-white/30 scale-100 hover:text-white/50'}`}
          >
            {line}
          </div>
        ))}
        {lyrics.length === 0 && (
          <div className="text-zinc-500 text-xl italic">Fetching lyrics from Gemini...</div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};
