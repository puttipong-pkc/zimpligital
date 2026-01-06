
import React, { useState, useMemo } from 'react';
import { MOCK_TRACKS, MOCK_ARTISTS, SEARCH_CATEGORIES } from '../constants';
import { Track, Playlist } from '../types';

interface SearchProps {
  onTrackSelect: (t: Track) => void;
  onAddTrack?: (t: Track) => void;
  onCategorySelect: (cat: typeof SEARCH_CATEGORIES[0]) => void; // New prop
  activePlaylist?: Playlist;
  onDone?: () => void;
}

type FilterType = 'All' | 'Songs' | 'Artists' | 'Albums';

const Search: React.FC<SearchProps> = ({ onTrackSelect, onAddTrack, onCategorySelect, activePlaylist, onDone }) => {
  const [query, setQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<FilterType>('All');
  const [addedIds, setAddedIds] = useState<Set<string>>(new Set());

  const filters: FilterType[] = ['All', 'Songs', 'Artists', 'Albums'];

  const handleAddTrack = (e: React.MouseEvent, track: Track) => {
    e.stopPropagation();
    if (onAddTrack) {
      onAddTrack(track);
      setAddedIds(prev => new Set(prev).add(track.id));
      // Reset visual feedback after a short while
      setTimeout(() => {
        setAddedIds(prev => {
          const next = new Set(prev);
          next.delete(track.id);
          return next;
        });
      }, 1500);
    }
  };

  const searchResults = useMemo(() => {
    if (!query) return { tracks: [], artists: [] };
    const lowerQuery = query.toLowerCase();

    const tracks = MOCK_TRACKS.filter(t => 
      t.title.toLowerCase().includes(lowerQuery) || 
      t.artist.toLowerCase().includes(lowerQuery)
    );

    const artists = MOCK_ARTISTS.filter(a => 
      a.name.toLowerCase().includes(lowerQuery)
    );

    return { tracks, artists };
  }, [query]);

  const showSongs = selectedFilter === 'All' || selectedFilter === 'Songs';
  const showArtists = selectedFilter === 'All' || selectedFilter === 'Artists';

  return (
    <div className="flex flex-col min-h-full pb-40">
      {/* Sticky Header */}
      <div className="sticky top-0 z-50 bg-background-dark/95 backdrop-blur-xl pt-4 pb-2 px-4 border-b border-white/5">
        <div className="flex flex-col gap-4">
          {activePlaylist && (
            <div className="flex items-center justify-between px-1 animate-in slide-in-from-top duration-300">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Adding to Playlist</span>
                <span className="text-sm font-bold text-white truncate max-w-[150px]">{activePlaylist.name}</span>
              </div>
              <button 
                onClick={onDone}
                className="text-xs font-bold bg-primary text-black px-4 py-1.5 rounded-full shadow-lg shadow-primary/20 transition-transform active:scale-95"
              >
                Done
              </button>
            </div>
          )}
          
          <div className="flex items-center gap-3">
            <div className="flex-1 relative group">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 material-symbols-outlined text-text-secondary group-focus-within:text-primary transition-colors">search</span>
              <input 
                autoFocus={!!activePlaylist}
                className="w-full pl-12 pr-4 py-3.5 bg-[#1b271f] border-none rounded-xl text-sm font-medium placeholder:text-text-secondary focus:ring-2 focus:ring-primary focus:outline-none transition-all shadow-inner"
                placeholder="What do you want to listen to?" 
                type="text" 
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  if (selectedFilter !== 'All') setSelectedFilter('All');
                }}
              />
              {query && (
                <button 
                  onClick={() => setQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-text-secondary hover:text-white"
                >
                  <span className="material-symbols-outlined text-xl">close</span>
                </button>
              )}
            </div>
            {!activePlaylist && !query && (
              <button className="text-sm font-bold text-text-secondary hover:text-white transition-colors">Cancel</button>
            )}
          </div>

          {/* Filters - Always visible in search mode */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {filters.map(filter => (
              <button
                key={filter}
                onClick={() => setSelectedFilter(filter)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                  selectedFilter === filter 
                  ? 'bg-primary text-black' 
                  : 'bg-surface-dark text-white hover:bg-white/5'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        {query ? (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-400">
            {/* Song Results */}
            {showSongs && searchResults.tracks.length > 0 && (
              <section className="mb-8">
                <h3 className="text-lg font-bold mb-3 px-1">Songs</h3>
                <div className="flex flex-col gap-1">
                  {searchResults.tracks.map(track => {
                    const isInPlaylist = activePlaylist?.tracks.some(t => t.id === track.id);
                    const isRecentlyAdded = addedIds.has(track.id);
                    return (
                      <div 
                        key={track.id} 
                        onClick={() => onTrackSelect(track)}
                        className="flex items-center gap-3 p-3 rounded-2xl hover:bg-white/5 active:bg-white/10 transition-colors group cursor-pointer"
                      >
                        <img src={track.coverUrl} className="h-14 w-14 rounded-lg object-cover shrink-0 shadow-md" />
                        <div className="flex flex-col flex-1 min-w-0">
                          <span className="text-base font-bold truncate group-hover:text-primary transition-colors">{track.title}</span>
                          <span className="text-sm text-text-secondary truncate">{track.artist}</span>
                        </div>
                        {onAddTrack && (
                          <button 
                            disabled={isInPlaylist}
                            onClick={(e) => handleAddTrack(e, track)}
                            className={`h-10 w-10 flex items-center justify-center rounded-full transition-all shrink-0 ${
                              isRecentlyAdded || isInPlaylist
                              ? 'bg-primary text-black' 
                              : 'bg-white/5 text-white hover:bg-white/20'
                            } ${isInPlaylist ? 'opacity-40' : ''}`}
                          >
                            <span className="material-symbols-outlined text-2xl">
                              {isRecentlyAdded || isInPlaylist ? 'check' : 'add'}
                            </span>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Artist Results */}
            {showArtists && searchResults.artists.length > 0 && (
              <section>
                <h3 className="text-lg font-bold mb-3 px-1">Artists</h3>
                <div className="flex flex-col gap-1">
                  {searchResults.artists.map(artist => (
                    <div key={artist.id} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 active:bg-white/10 transition-colors cursor-pointer group">
                      <img src={artist.imageUrl} className="h-14 w-14 rounded-full object-cover shadow-lg" />
                      <span className="text-base font-bold group-hover:text-primary transition-colors">{artist.name}</span>
                      <span className="ml-auto material-symbols-outlined text-text-secondary">chevron_right</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {searchResults.tracks.length === 0 && searchResults.artists.length === 0 && (
              <div className="py-20 flex flex-col items-center justify-center text-center px-8 opacity-40">
                <span className="material-symbols-outlined text-6xl mb-4">search_off</span>
                <p className="text-lg font-bold">No results found for "{query}"</p>
                <p className="text-sm">Check your spelling or try different keywords.</p>
              </div>
            )}
          </div>
        ) : (
          <section className="animate-in fade-in duration-500">
            {/* Browse All Grid */}
            <h3 className="text-xl font-bold mb-5 px-1 tracking-tight">Browse All</h3>
            <div className="grid grid-cols-2 gap-4 mb-10">
              {SEARCH_CATEGORIES.map((cat) => (
                <div 
                  key={cat.id}
                  onClick={() => onCategorySelect(cat)}
                  className={`relative aspect-[1.8/1] rounded-xl overflow-hidden group cursor-pointer active:scale-95 transition-transform shadow-lg bg-gradient-to-br ${cat.gradient}`}
                >
                  <span className="absolute top-3 left-3 text-lg font-extrabold text-white z-10 drop-shadow-md">{cat.name}</span>
                  <div className="absolute -right-4 -bottom-4 h-16 w-16 rotate-12 bg-white/20 rounded-lg group-hover:rotate-0 transition-transform duration-500"></div>
                  <div className="absolute right-2 bottom-2 w-10 h-10 bg-white/10 blur-md rounded-full group-hover:scale-150 transition-transform"></div>
                </div>
              ))}
            </div>

            <h3 className="text-lg font-bold mb-4 px-1">Popular Artists</h3>
            <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
              {MOCK_ARTISTS.map(artist => (
                <div key={artist.id} className="flex flex-col items-center gap-2 shrink-0 w-24 group cursor-pointer">
                  <div className="h-24 w-24 rounded-full overflow-hidden shadow-xl ring-0 group-hover:ring-4 ring-primary/20 transition-all duration-300">
                    <img src={artist.imageUrl} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </div>
                  <span className="text-[11px] font-bold text-center line-clamp-1 group-hover:text-primary transition-colors">{artist.name}</span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Floating Mode Indicator */}
      {activePlaylist && activePlaylist.tracks.length > 0 && (
        <div className="fixed bottom-24 left-4 right-4 z-[80] bg-surface-dark/95 backdrop-blur-2xl p-4 rounded-2xl border border-white/10 shadow-[0_-8px_32px_rgba(0,0,0,0.6)] animate-in slide-in-from-bottom duration-300 max-w-md mx-auto">
          <div className="flex items-center justify-between mb-3 px-1">
            <h4 className="text-xs font-bold text-primary flex items-center gap-2 uppercase tracking-widest">
              <span className="material-symbols-outlined text-base">playlist_add_check</span>
              {activePlaylist.tracks.length} tracks added
            </h4>
            <button onClick={onDone} className="text-[10px] font-bold text-white/50 hover:text-white uppercase">Finish</button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar py-1">
            {[...activePlaylist.tracks].reverse().slice(0, 10).map((t, idx) => (
              <div key={`${t.id}-${idx}`} className="flex flex-col shrink-0 w-14 gap-1.5 animate-in zoom-in duration-300">
                <div className="relative aspect-square w-14 rounded-lg overflow-hidden ring-1 ring-white/10 shadow-lg">
                  <img src={t.coverUrl} className="w-full h-full object-cover" />
                  {t.isNew && (
                    <div className="absolute inset-0 bg-primary/20 border-2 border-primary rounded-lg flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary text-xl font-bold">star</span>
                    </div>
                  )}
                </div>
                <span className="text-[9px] truncate text-center font-bold text-text-secondary leading-tight">{t.title}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Search;
