
import React from 'react';

export const LoadingScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] bg-[#09090b] flex flex-col items-center justify-center">
      <div className="relative w-24 h-24">
        <div className="absolute inset-0 border-4 border-emerald-500/20 rounded-full"></div>
        <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="absolute inset-4 border-2 border-emerald-400/40 rounded-full animate-pulse"></div>
      </div>
      <h1 className="mt-8 text-2xl font-light tracking-widest text-emerald-500 animate-pulse">
        VIBESTREAM PRO
      </h1>
      <p className="mt-2 text-zinc-500 text-sm tracking-wider uppercase">Initializing Audio Engine...</p>
      
      <div className="absolute bottom-12 w-48 h-1 bg-zinc-800 rounded-full overflow-hidden">
        <div className="h-full bg-emerald-500 w-1/2 animate-[loading_2s_ease-in-out_infinite]"></div>
      </div>
      
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};
