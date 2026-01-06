
import React from 'react';
import { Track } from '../types';
import { SEARCH_CATEGORIES, MOCK_TRACKS } from '../constants';

interface CategoryDetailProps {
  category: typeof SEARCH_CATEGORIES[0];
  onBack: () => void;
  onTrackSelect: (t: Track) => void;
}

const CategoryDetail: React.FC<CategoryDetailProps> = ({ category, onBack, onTrackSelect }) => {
  const tracks = MOCK_TRACKS.filter(t => t.genre.toLowerCase() === category.name.toLowerCase());

  return (
    <div className="flex flex-col h-full bg-background-dark animate-in fade-in slide-in-from-bottom-4 duration-500 overflow-y-auto no-scrollbar pb-32">
      {/* Category Header */}
      <div className={`relative h-[220px] shrink-0 bg-gradient-to-br ${category.gradient} overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute -right-10 -bottom-10 size-64 bg-white/10 rounded-full blur-3xl"></div>
        
        <header className="relative z-20 flex items-center p-4">
          <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full bg-black/20 backdrop-blur-md text-white">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        </header>

        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 z-10">
          <h1 className="text-5xl font-black tracking-tighter text-white drop-shadow-2xl uppercase italic">{category.name}</h1>
          <p className="text-white/60 font-bold tracking-[0.3em] text-[10px] mt-2 uppercase">Genre Explorer</p>
        </div>
      </div>

      {/* Track List */}
      <div className="flex-1 px-4 py-6">
        <div className="flex items-center justify-between mb-6 px-2">
          <h3 className="text-xs font-black text-white/40 uppercase tracking-[0.2em]">Featured Tracks</h3>
          <span className="text-[10px] font-bold text-primary">{tracks.length} Results</span>
        </div>

        {tracks.length > 0 ? (
          <div className="flex flex-col gap-2">
            {tracks.map((track) => (
              <div 
                key={track.id}
                onClick={() => onTrackSelect(track)}
                className="flex items-center gap-4 p-3 rounded-2xl bg-surface-dark/40 border border-white/5 hover:bg-white/5 active:bg-white/10 transition-all cursor-pointer group"
              >
                <div className="relative size-14 shrink-0 overflow-hidden rounded-lg">
                  <img src={track.coverUrl} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-primary fill-1">play_arrow</span>
                  </div>
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <h4 className="text-sm font-bold text-white truncate group-hover:text-primary transition-colors">{track.title}</h4>
                  <p className="text-xs text-text-secondary truncate">{track.artist}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-white/30">{track.duration}</span>
                  <span className="material-symbols-outlined text-white/20 group-hover:text-white">more_vert</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 flex flex-col items-center justify-center text-center px-8 opacity-20">
            <span className="material-symbols-outlined text-6xl mb-4">music_off</span>
            <p className="text-lg font-bold">No tracks in {category.name}</p>
            <p className="text-sm">We're expanding our library soon!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryDetail;
