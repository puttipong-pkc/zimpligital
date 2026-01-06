
import React, { useState } from 'react';
import { Screen, Track, Playlist } from './types';
import Home from './components/Home';
import Search from './components/Search';
import Library from './components/Library';
import CreatePlaylist from './components/CreatePlaylist';
import Player from './components/Player';
import SongDetail from './components/SongDetail';
import CategoryDetail from './components/CategoryDetail';
import { MOCK_TRACKS, SEARCH_CATEGORIES } from './constants';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.HOME);
  const [currentTrack, setCurrentTrack] = useState<Track | null>(MOCK_TRACKS[1]);
  const [selectedTrackForDetail, setSelectedTrackForDetail] = useState<Track | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<typeof SEARCH_CATEGORIES[0] | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showFullPlayer, setShowFullPlayer] = useState(false);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [selectedPlaylistId, setSelectedPlaylistId] = useState<string>('');
  const [addingToPlaylistId, setAddingToPlaylistId] = useState<string | null>(null);
  const [playingFrom, setPlayingFrom] = useState<string>('Library');

  const selectedPlaylist = playlists.length > 0 
    ? (playlists.find(p => p.id === selectedPlaylistId) || playlists[0])
    : null;

  const navigateToPlaylist = (playlist: Playlist) => {
    setSelectedPlaylistId(playlist.id);
    setCurrentScreen(Screen.LIBRARY);
  };

  const handleCreatePlaylist = (newPlaylist: Playlist) => {
    setPlaylists(prev => [newPlaylist, ...prev]);
    setSelectedPlaylistId(newPlaylist.id);
    setCurrentScreen(Screen.LIBRARY);
  };

  const handleDeletePlaylist = (id: string) => {
    setPlaylists(prev => prev.filter(p => p.id !== id));
    setCurrentScreen(Screen.HOME);
  };

  const handleUpdatePlaylist = (updatedPlaylist: Playlist) => {
    setPlaylists(prev => prev.map(p => p.id === updatedPlaylist.id ? updatedPlaylist : p));
  };

  const addTrackToPlaylist = (track: Track, targetPlaylistId?: string) => {
    const finalTargetId = targetPlaylistId || addingToPlaylistId || selectedPlaylistId || (playlists.length > 0 ? playlists[0].id : null);
    
    if (!finalTargetId) return;

    setPlaylists(prev => prev.map(p => {
      if (p.id === finalTargetId) {
        if (p.tracks.find(t => t.id === track.id)) return p;
        const updatedTrack = { ...track, isNew: true };
        return { ...p, tracks: [...p.tracks, updatedTrack] };
      }
      return p;
    }));
  };

  const removeTrackFromPlaylist = (playlistId: string, trackId: string) => {
    setPlaylists(prev => prev.map(p => {
      if (p.id === playlistId) {
        return { ...p, tracks: p.tracks.filter(t => t.id !== trackId) };
      }
      return p;
    }));
  };

  const startAddingMusic = (playlistId: string) => {
    setAddingToPlaylistId(playlistId);
    setCurrentScreen(Screen.SEARCH);
  };

  const openSongDetail = (track: Track) => {
    setSelectedTrackForDetail(track);
    setCurrentScreen(Screen.SONG_DETAIL);
  };

  const openCategoryDetail = (cat: typeof SEARCH_CATEGORIES[0]) => {
    setSelectedCategory(cat);
    setCurrentScreen(Screen.CATEGORY_DETAIL);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.HOME:
        return (
          <Home 
            playlists={playlists} 
            onPlaylistClick={navigateToPlaylist} 
            onCreatePlaylist={() => setCurrentScreen(Screen.CREATE)}
            onSearchClick={() => setCurrentScreen(Screen.SEARCH)}
          />
        );
      case Screen.SEARCH:
        const currentAddingPlaylist = playlists.find(p => p.id === addingToPlaylistId);
        return (
          <Search 
            onTrackSelect={openSongDetail} 
            onAddTrack={addingToPlaylistId ? (t) => addTrackToPlaylist(t) : undefined}
            onCategorySelect={openCategoryDetail}
            activePlaylist={currentAddingPlaylist}
            onDone={() => { setAddingToPlaylistId(null); setCurrentScreen(Screen.LIBRARY); }}
          />
        );
      case Screen.LIBRARY:
        return selectedPlaylist ? (
          <Library 
            playlist={selectedPlaylist} 
            onBack={() => { setAddingToPlaylistId(null); setCurrentScreen(Screen.HOME); }} 
            onTrackSelect={openSongDetail}
            onAddSongs={() => startAddingMusic(selectedPlaylist.id)}
            onRemoveTrack={(trackId) => removeTrackFromPlaylist(selectedPlaylist.id, trackId)}
            onDeletePlaylist={handleDeletePlaylist}
            onUpdatePlaylist={handleUpdatePlaylist}
          />
        ) : (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center gap-6 animate-in fade-in duration-500">
             <div className="size-24 rounded-full bg-surface-dark flex items-center justify-center border border-white/5 shadow-2xl">
                <span className="material-symbols-outlined text-5xl text-primary opacity-40">library_music</span>
             </div>
             <div>
                <h2 className="text-2xl font-black tracking-tight text-white uppercase italic">Your Library is Empty</h2>
                <p className="text-sm text-text-secondary mt-2 leading-relaxed">Start your musical journey by creating your first custom playlist.</p>
             </div>
             <button 
               onClick={() => setCurrentScreen(Screen.CREATE)} 
               className="h-14 bg-primary text-black px-8 rounded-full font-black uppercase tracking-widest shadow-lg shadow-primary/20 active:scale-95 transition-all"
             >
               Create Playlist
             </button>
          </div>
        );
      case Screen.CREATE:
        return (
          <CreatePlaylist 
            onBack={() => setCurrentScreen(Screen.HOME)} 
            onAddMusic={(newPlaylist) => {
              setPlaylists(prev => [newPlaylist, ...prev]);
              setAddingToPlaylistId(newPlaylist.id);
              setSelectedPlaylistId(newPlaylist.id);
              setCurrentScreen(Screen.SEARCH);
            }} 
            onCreate={handleCreatePlaylist}
          />
        );
      case Screen.SONG_DETAIL:
        return selectedTrackForDetail ? (
          <SongDetail 
            track={selectedTrackForDetail} 
            playlists={playlists}
            onBack={() => {
              if (selectedCategory) setCurrentScreen(Screen.CATEGORY_DETAIL);
              else if (addingToPlaylistId) setCurrentScreen(Screen.SEARCH);
              else setCurrentScreen(Screen.HOME);
            }} 
            onPlay={(t) => {
              setCurrentTrack(t);
              setPlayingFrom('Song Detail');
              setIsPlaying(true);
              setShowFullPlayer(true);
            }}
            onAddToPlaylist={addTrackToPlaylist}
          />
        ) : null;
      case Screen.CATEGORY_DETAIL:
        return selectedCategory ? (
          <CategoryDetail 
            category={selectedCategory} 
            onBack={() => {
              setSelectedCategory(null);
              setCurrentScreen(Screen.SEARCH);
            }} 
            onTrackSelect={openSongDetail}
          />
        ) : null;
      default:
        return (
          <Home 
            playlists={playlists} 
            onPlaylistClick={navigateToPlaylist} 
            onCreatePlaylist={() => setCurrentScreen(Screen.CREATE)} 
            onSearchClick={() => setCurrentScreen(Screen.SEARCH)}
          />
        );
    }
  };

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden max-w-md mx-auto shadow-2xl bg-background-dark text-white border-x border-white/5">
      {/* Scrollable Content Area */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {renderScreen()}
      </div>

      {/* Full Player Overlay */}
      {showFullPlayer && currentTrack && (
        <Player 
          track={currentTrack} 
          playingFrom={playingFrom}
          isPlaying={isPlaying} 
          onClose={() => setShowFullPlayer(false)} 
          onPlayPause={() => setIsPlaying(!isPlaying)}
        />
      )}

      {/* Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around bg-black/90 py-3 backdrop-blur-2xl border-t border-white/10 max-w-md mx-auto">
        <button onClick={() => { setAddingToPlaylistId(null); setSelectedCategory(null); setCurrentScreen(Screen.HOME); }} className="flex flex-col items-center gap-1 group">
          <span className={`material-symbols-outlined transition-colors ${currentScreen === Screen.HOME ? 'text-primary' : 'text-gray-500 group-hover:text-white'}`}>home</span>
          <span className={`text-[10px] transition-colors ${currentScreen === Screen.HOME ? 'text-primary font-bold' : 'text-gray-500 group-hover:text-white'}`}>Home</span>
        </button>
        <button onClick={() => { setAddingToPlaylistId(null); setSelectedCategory(null); setCurrentScreen(Screen.SEARCH); }} className="flex flex-col items-center gap-1 group">
          <span className={`material-symbols-outlined transition-colors ${[Screen.SEARCH, Screen.CATEGORY_DETAIL].includes(currentScreen) ? 'text-primary' : 'text-gray-500 group-hover:text-white'}`}>search</span>
          <span className={`text-[10px] transition-colors ${[Screen.SEARCH, Screen.CATEGORY_DETAIL].includes(currentScreen) ? 'text-primary font-bold' : 'text-gray-500 group-hover:text-white'}`}>Search</span>
        </button>
        <button onClick={() => { setAddingToPlaylistId(null); setSelectedCategory(null); setCurrentScreen(Screen.LIBRARY); }} className="flex flex-col items-center gap-1 group">
          <span className={`material-symbols-outlined transition-colors ${currentScreen === Screen.LIBRARY ? 'text-primary' : 'text-gray-500 group-hover:text-white'}`}>library_music</span>
          <span className={`text-[10px] transition-colors ${currentScreen === Screen.LIBRARY ? 'text-primary font-bold' : 'text-gray-500 group-hover:text-white'}`}>Library</span>
        </button>
        <button onClick={() => { setAddingToPlaylistId(null); setSelectedCategory(null); setCurrentScreen(Screen.CREATE); }} className="flex flex-col items-center gap-1 group">
          <span className={`material-symbols-outlined transition-colors ${currentScreen === Screen.CREATE ? 'text-primary' : 'text-gray-500 group-hover:text-white'}`}>add_circle</span>
          <span className={`text-[10px] transition-colors ${currentScreen === Screen.CREATE ? 'text-primary font-bold' : 'text-gray-500 group-hover:text-white'}`}>Create</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
