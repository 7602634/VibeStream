
import React, { useState } from 'react';
import { Track, PlayerState } from '../types';
import { 
  PlayIcon, PauseIcon, SkipForwardIcon, SkipBackIcon, 
  HeartIcon, DownloadIcon 
} from './Icons';

interface PlayerProps {
  player: PlayerState;
  setPlayer: React.Dispatch<React.SetStateAction<PlayerState>>;
  onToggleLyrics: () => void;
  onAddToPlaylist?: () => void;
}

export const Player: React.FC<PlayerProps> = ({ player, setPlayer, onToggleLyrics, onAddToPlaylist }) => {
  const { currentTrack, isPlaying, currentTime, volume } = player;
  const [isExpanded, setIsExpanded] = useState(false);

  if (!currentTrack) return null;

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (currentTime / currentTrack.duration) * 100;

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-40 transition-all duration-500 ${isExpanded ? 'h-full bg-zinc-950 overflow-y-auto' : 'h-24 glass border-t border-white/5'}`}>
      
      {/* Mini Player State */}
      {!isExpanded && (
        <div className="h-full flex items-center px-4 md:px-6 justify-between max-w-screen-2xl mx-auto">
          <div className="flex items-center space-x-4 cursor-pointer" onClick={() => setIsExpanded(true)}>
            <img src={currentTrack.coverUrl} className="w-14 h-14 rounded shadow-md" alt={currentTrack.title} />
            <div className="hidden sm:block">
              <h4 className="font-semibold text-sm line-clamp-1">{currentTrack.title}</h4>
              <p className="text-xs text-zinc-400 line-clamp-1">{currentTrack.artist}</p>
            </div>
          </div>

          <div className="flex flex-col items-center flex-1 max-w-xl px-4">
            <div className="flex items-center space-x-6">
              <button className="text-zinc-400 hover:text-white transition-colors">
                <SkipBackIcon size={20} />
              </button>
              <button 
                onClick={() => setPlayer(p => ({ ...p, isPlaying: !p.isPlaying }))}
                className="bg-white rounded-full p-2 text-black hover:scale-105 transition-transform"
              >
                {isPlaying ? <PauseIcon size={24} fill="black" /> : <PlayIcon size={24} fill="black" />}
              </button>
              <button className="text-zinc-400 hover:text-white transition-colors">
                <SkipForwardIcon size={20} />
              </button>
            </div>
            <div className="w-full flex items-center space-x-2 mt-2">
              <span className="text-[10px] text-zinc-500">{formatTime(currentTime)}</span>
              <div className="flex-1 h-1 bg-zinc-800 rounded-full relative overflow-hidden group">
                <div className="absolute top-0 left-0 h-full bg-emerald-500 rounded-full group-hover:bg-emerald-400" style={{ width: `${progress}%` }}></div>
              </div>
              <span className="text-[10px] text-zinc-500">{formatTime(currentTrack.duration)}</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
             <button className="text-zinc-400 hover:text-emerald-500"><HeartIcon size={20} filled={currentTrack.isLiked} /></button>
             <button onClick={onToggleLyrics} className="text-zinc-400 hover:text-white text-xs font-bold px-2 py-1 border border-zinc-700 rounded transition-colors">LYRICS</button>
          </div>
        </div>
      )}

      {/* Full Expanded Player State */}
      {isExpanded && (
        <div className="min-h-full flex flex-col p-8 md:p-12 max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <button onClick={() => setIsExpanded(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
            </button>
            <div className="text-center">
              <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Playing Now</p>
              <p className="text-sm font-semibold truncate max-w-[200px]">{currentTrack.album}</p>
            </div>
            <button onClick={onAddToPlaylist} className="p-2 hover:bg-white/10 rounded-full text-zinc-400 hover:text-emerald-500 transition-colors" title="Add to Playlist">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </button>
          </div>

          <div className="flex-1 flex flex-col md:flex-row items-center justify-center gap-12 mt-8">
            <div className="relative group">
              <img 
                src={currentTrack.coverUrl} 
                className="w-full max-w-sm aspect-square rounded-2xl shadow-2xl shadow-emerald-500/10 object-cover" 
                alt={currentTrack.title} 
              />
              <div className="absolute inset-0 bg-black/40 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <button className="bg-emerald-500 text-black p-4 rounded-full shadow-lg scale-110 active:scale-95 transition-all">
                    <DownloadIcon size={32} />
                 </button>
              </div>
            </div>
            <div className="flex flex-col w-full md:w-1/2">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h1 className="text-3xl font-bold md:text-5xl">{currentTrack.title}</h1>
                  <p className="text-xl text-zinc-400 mt-2">{currentTrack.artist}</p>
                </div>
                <button className="text-emerald-500 hover:scale-110 transition-transform"><HeartIcon size={32} filled={currentTrack.isLiked} /></button>
              </div>

              <div className="space-y-4">
                <div className="h-1.5 bg-zinc-800 rounded-full relative group cursor-pointer">
                  <div className="absolute top-0 left-0 h-full bg-emerald-500 rounded-full group-hover:bg-emerald-400 transition-all" style={{ width: `${progress}%` }}></div>
                  <div className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow opacity-0 group-hover:opacity-100 transition-opacity" style={{ left: `${progress}%` }}></div>
                </div>
                <div className="flex justify-between text-xs text-zinc-500 font-mono">
                  <span>{formatTime(currentTime)}</span>
                  <span className="bg-zinc-800 px-2 rounded text-zinc-300">{currentTrack.bitrate} | {currentTrack.sampleRate}</span>
                  <span>{formatTime(currentTrack.duration)}</span>
                </div>
              </div>

              <div className="flex justify-between items-center mt-12">
                <button className="text-zinc-400 hover:text-white transition-colors" title="Shuffle">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
                </button>
                <button className="text-zinc-300 hover:text-white transition-colors"><SkipBackIcon size={36} /></button>
                <button 
                  onClick={() => setPlayer(p => ({ ...p, isPlaying: !p.isPlaying }))}
                  className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 active:scale-95 transition-all shadow-xl shadow-white/5"
                >
                  {isPlaying ? <PauseIcon size={40} fill="black" /> : <PlayIcon size={40} fill="black" />}
                </button>
                <button className="text-zinc-300 hover:text-white transition-colors"><SkipForwardIcon size={36} /></button>
                <button className="text-zinc-400 hover:text-white transition-colors" title="Download for Offline">
                  <DownloadIcon size={28} />
                </button>
              </div>

              <div className="flex justify-between items-center mt-12 py-8 border-t border-white/5">
                 <button onClick={onToggleLyrics} className="flex items-center space-x-2 text-zinc-400 hover:text-emerald-500 font-bold tracking-widest text-xs transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" /></svg>
                    <span>LYRICS</span>
                 </button>
                 <div className="flex items-center space-x-3 w-32 group">
                    <svg className="w-5 h-5 text-zinc-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" /></svg>
                    <div className="flex-1 h-1 bg-zinc-800 rounded-full relative">
                      <div className="absolute h-full bg-emerald-500 rounded-full" style={{ width: `${volume * 100}%` }}></div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
