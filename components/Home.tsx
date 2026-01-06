
import React from 'react';
import { MOCK_TRACKS } from '../constants';
import { Playlist } from '../types';

interface HomeProps {
  playlists: Playlist[];
  onPlaylistClick: (p: Playlist) => void;
  onCreatePlaylist: () => void;
  onSearchClick: () => void;
}

const Home: React.FC<HomeProps> = ({ playlists, onPlaylistClick, onCreatePlaylist, onSearchClick }) => {
  const latestPlaylist = playlists.length > 0 ? playlists[0] : null;

  return (
    <div className="pb-32">
      {/* Header */}
      <header className="sticky top-0 z-20 flex items-center bg-background-dark/90 backdrop-blur-md p-4 justify-between">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 overflow-hidden rounded-full border border-white/10">
            <img className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCYtkA2EbgNY-LBc7mxCMLn6REjUz7OFm1cgHlmNMvVVaLhQSyG8i7eXiloNLeW7cOBh49kLB4LStCKM80TX7NENGMbgzEDFhbs_hc4xVixOZqI2R9_LYKgBY7OBbOYJ0LaGjqOUowvHyTUM2dDNt2KOo2INJlRHyrNBrcWulyMd9igebnaA9BixbsP0J35YStMzaFnAB87_ynf77Sk8s6iPPCMgLw_ZGZ1gKRcVivfVou9qZmvpShy8xyUpdDP54dbTRs9soSFos" />
          </div>
          <div className="flex flex-col">
            <span className="text-xs text-gray-400">Welcome back</span>
            <h2 className="text-base font-bold leading-tight">Alex</h2>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="p-2 hover:bg-white/10 rounded-full"><span className="material-symbols-outlined">notifications</span></button>
          <button 
            onClick={onSearchClick}
            className="p-2 hover:bg-white/10 rounded-full"
          >
            <span className="material-symbols-outlined">search</span>
          </button>
        </div>
      </header>

      {/* Hero */}
      <div className="px-4 py-2">
        {latestPlaylist ? (
          <div 
            className="relative overflow-hidden rounded-xl bg-surface-dark p-4 shadow-lg ring-1 ring-white/5 cursor-pointer hover:bg-white/5 transition-colors"
            onClick={() => onPlaylistClick(latestPlaylist)}
          >
            <div className="flex items-center gap-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg shadow-md">
                <img src={latestPlaylist.coverUrl} className="h-full w-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <span className="material-symbols-outlined text-white">equalizer</span>
                </div>
              </div>
              <div className="flex flex-1 flex-col justify-center">
                <p className="mb-1 text-xs font-medium uppercase tracking-wider text-primary">
                  {latestPlaylist.id.startsWith('p-') ? 'Recently Created' : 'Jump back in'}
                </p>
                <h3 className="text-lg font-bold truncate max-w-[150px]">{latestPlaylist.name}</h3>
                <p className="text-sm text-gray-400 truncate max-w-[150px]">{latestPlaylist.creator}</p>
              </div>
              <button className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-black shadow-[0_0_15px_rgba(15,240,90,0.4)] transition-transform active:scale-95">
                <span className="material-symbols-outlined fill-1">play_arrow</span>
              </button>
            </div>
          </div>
        ) : (
          <div 
            onClick={onCreatePlaylist}
            className="group relative overflow-hidden rounded-xl bg-surface-dark/50 p-8 border border-dashed border-white/10 flex flex-col items-center justify-center text-center gap-3 cursor-pointer hover:bg-white/5 hover:border-primary/30 transition-all active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-4xl text-primary/40 group-hover:text-primary/60 transition-colors">playlist_add</span>
            <div>
              <p className="font-bold text-white">No playlists yet</p>
              <p className="text-xs text-text-secondary">Create your first one to start your journey.</p>
            </div>
            <div className="mt-2 text-[10px] font-black text-primary uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
              Tap to Create
            </div>
          </div>
        )}
      </div>

      {/* Playlists Section */}
      {playlists.length > 0 && (
        <div className="pt-6">
          <div className="flex items-center justify-between px-4 pb-3">
            <h2 className="text-xl font-bold">Your Playlists</h2>
            <button className="text-sm font-medium text-primary hover:opacity-80">See all</button>
          </div>
          <div className="no-scrollbar flex gap-4 overflow-x-auto px-4 pb-4">
            {playlists.map(playlist => (
              <div 
                key={playlist.id} 
                onClick={() => onPlaylistClick(playlist)}
                className="flex w-36 shrink-0 flex-col gap-2 cursor-pointer group"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-surface-dark shadow-md">
                  <img src={playlist.coverUrl} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute bottom-2 right-2 bg-black/60 backdrop-blur-md rounded-full size-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-primary text-xl fill-1">play_arrow</span>
                  </div>
                </div>
                <p className="truncate text-sm font-bold">{playlist.name}</p>
                <p className="truncate text-xs text-gray-400">{playlist.tracks.length} tracks</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recently Played */}
      <div className="pt-4">
        <div className="flex items-center justify-between px-4 pb-3">
          <h2 className="text-xl font-bold">Recent Tracks</h2>
        </div>
        <div className="no-scrollbar flex gap-4 overflow-x-auto px-4 pb-4">
          {MOCK_TRACKS.map(track => (
            <div key={track.id} className="flex w-32 shrink-0 flex-col gap-2 cursor-pointer group">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-surface-dark shadow-md">
                <img src={track.coverUrl} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <p className="truncate text-sm font-bold">{track.title}</p>
              <p className="truncate text-xs text-gray-400">{track.artist}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Made For You */}
      <div className="pt-4">
        <h2 className="px-4 pb-3 text-xl font-bold">Made For You</h2>
        <div className="grid grid-cols-2 gap-4 px-4">
          <div className="group relative h-24 overflow-hidden rounded-xl bg-gradient-to-br from-indigo-900 to-slate-900 p-3 flex flex-col justify-end cursor-pointer">
             <div className="absolute right-[-10px] top-[-10px] h-20 w-20 rotate-12 rounded-lg bg-white/10 backdrop-blur-sm"></div>
             <span className="text-[10px] font-bold uppercase text-white/60 mb-auto">Daily Mix 1</span>
             <h3 className="font-bold group-hover:text-primary transition-colors">Chill Vibes</h3>
          </div>
          <div className="group relative h-24 overflow-hidden rounded-xl bg-gradient-to-br from-rose-900 to-slate-900 p-3 flex flex-col justify-end cursor-pointer">
             <div className="absolute right-[-10px] top-[-10px] h-20 w-20 rotate-12 rounded-lg bg-white/10 backdrop-blur-sm"></div>
             <span className="text-[10px] font-bold uppercase text-white/60 mb-auto">Daily Mix 2</span>
             <h3 className="font-bold group-hover:text-primary transition-colors">Workout</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
