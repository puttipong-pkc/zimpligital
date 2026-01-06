
import React from 'react';
import { Track } from '../types';

interface PlayerProps {
  track: Track;
  playingFrom: string;
  isPlaying: boolean;
  onClose: () => void;
  onPlayPause: () => void;
}

const Player: React.FC<PlayerProps> = ({ track, playingFrom, isPlaying, onClose, onPlayPause }) => {
  return (
    <div className="fixed inset-0 z-[60] bg-background-dark flex flex-col h-full w-full animate-in slide-in-from-bottom duration-300 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 sm:px-6 pt-4 sm:pt-6 pb-2 shrink-0">
        <button onClick={onClose} className="size-10 flex items-center justify-center rounded-full text-white/70 hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-3xl">keyboard_arrow_down</span>
        </button>
        <div className="flex flex-col items-center max-w-[180px] sm:max-w-[240px]">
          <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.2em] text-primary/70 mb-0.5">Playing from</span>
          <span className="text-xs sm:text-sm font-bold text-white truncate w-full text-center">{playingFrom}</span>
        </div>
        <button className="size-10 flex items-center justify-center rounded-full text-white/70 hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined">more_vert</span>
        </button>
      </div>

      {/* Album Art Area */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-8 py-4 relative min-h-0">
        {/* Dynamic Glow Effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/20 blur-[60px] sm:blur-[80px] rounded-full pointer-events-none opacity-40"></div>
        
        <div className="relative w-full max-w-[320px] aspect-square mx-auto rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden group">
          <img 
            src={track.coverUrl} 
            className={`w-full h-full object-cover transform transition-transform duration-[10000ms] ease-linear ${isPlaying ? 'scale-110' : 'scale-100'}`} 
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl pointer-events-none"></div>
        </div>
      </div>

      {/* Song Info */}
      <div className="px-6 sm:px-8 pb-1 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-0.5 overflow-hidden pr-4">
            <h2 className="text-2xl sm:text-3xl font-bold truncate tracking-tight text-white leading-tight">{track.title}</h2>
            <p className="text-base sm:text-lg text-primary/80 font-medium truncate">{track.artist}</p>
          </div>
          <button className="group p-2 -mr-2 text-white/40 hover:text-primary transition-all active:scale-90 shrink-0">
            <span className="material-symbols-outlined text-2xl sm:text-3xl">favorite</span>
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-6 sm:px-8 py-2 w-full shrink-0">
        <div className="relative group cursor-pointer py-2">
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full relative shadow-[0_0_10px_rgba(15,240,90,0.8)]" style={{ width: '37%' }}></div>
          </div>
          <div className="absolute top-[10px] left-[37%] -ml-1.5 h-3 w-3 bg-white rounded-full shadow-lg transform transition-transform group-hover:scale-125"></div>
        </div>
        <div className="flex justify-between items-center mt-1">
          <p className="text-[9px] sm:text-[10px] font-bold text-white/40 tracking-wider">1:24</p>
          <p className="text-[9px] sm:text-[10px] font-bold text-white/40 tracking-wider">{track.duration}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="px-4 py-2 flex items-center justify-around w-full max-w-sm mx-auto shrink-0">
        <button className="p-2 text-white/40 hover:text-white transition-colors shrink-0">
          <span className="material-symbols-outlined text-xl sm:text-2xl">shuffle</span>
        </button>
        <button className="p-2 hover:text-primary hover:scale-110 transition-all active:scale-90 shrink-0">
          <span className="material-symbols-outlined text-[32px] sm:text-[40px] fill-1">skip_previous</span>
        </button>
        <button 
          onClick={onPlayPause}
          className="h-16 w-16 sm:h-20 sm:w-20 flex items-center justify-center bg-primary text-background-dark rounded-full shadow-[0_0_30px_rgba(15,240,90,0.4)] hover:scale-105 active:scale-95 transition-all duration-300 shrink-0"
        >
          <span className="material-symbols-outlined text-[44px] sm:text-[54px] filled ml-1 leading-none">{isPlaying ? 'pause' : 'play_arrow'}</span>
        </button>
        <button className="p-2 hover:text-primary hover:scale-110 transition-all active:scale-90 shrink-0">
          <span className="material-symbols-outlined text-[32px] sm:text-[40px] fill-1">skip_next</span>
        </button>
        <button className="p-2 text-primary relative shrink-0">
          <span className="material-symbols-outlined text-xl sm:text-2xl">repeat</span>
          <span className="absolute bottom-1.5 right-2 w-1 h-1 bg-primary rounded-full"></span>
        </button>
      </div>

      {/* Footer Actions */}
      <div className="px-6 sm:px-8 pt-2 pb-6 sm:pb-8 flex items-center justify-between w-full shrink-0">
        <button className="flex items-center gap-2 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.15em] text-white/40 hover:text-primary transition-colors">
          <span className="material-symbols-outlined text-lg sm:text-xl">speaker_group</span>
          <span className="hidden xs:inline">Connect to device</span>
          <span className="xs:hidden">Device</span>
        </button>
        <div className="flex items-center gap-4 sm:gap-6">
          <button className="text-white/40 hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-xl sm:text-2xl">playlist_add</span>
          </button>
          <button className="text-white/40 hover:text-primary transition-colors">
            <span className="material-symbols-outlined text-xl sm:text-2xl">share</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Player;
