
import React, { useState, useEffect, useRef } from 'react';
import { Playlist, Track } from '../types';

interface LibraryProps {
  playlist: Playlist;
  onBack: () => void;
  onTrackSelect: (t: Track) => void;
  onAddSongs: () => void;
  onRemoveTrack: (trackId: string) => void;
  onDeletePlaylist: (id: string) => void;
  onUpdatePlaylist: (p: Playlist) => void;
}

const Library: React.FC<LibraryProps> = ({ 
  playlist, 
  onBack, 
  onTrackSelect, 
  onAddSongs, 
  onRemoveTrack,
  onDeletePlaylist,
  onUpdatePlaylist
}) => {
  const [tracks, setTracks] = useState<Track[]>(playlist.tracks);
  const [trackToDelete, setTrackToDelete] = useState<Track | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDeletingPlaylist, setIsDeletingPlaylist] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(playlist.name);
  const [editedCoverUrl, setEditedCoverUrl] = useState(playlist.coverUrl);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTracks(playlist.tracks);
    setEditedName(playlist.name);
    setEditedCoverUrl(playlist.coverUrl);
  }, [playlist.tracks, playlist.name, playlist.coverUrl]);

  const handleDeleteClick = (e: React.MouseEvent, track: Track) => {
    e.stopPropagation();
    setTrackToDelete(track);
  };

  const confirmDeleteTrack = () => {
    if (trackToDelete) {
      onRemoveTrack(trackToDelete.id);
      setTrackToDelete(null);
    }
  };

  const handleSaveEdit = () => {
    onUpdatePlaylist({
      ...playlist,
      name: editedName,
      coverUrl: editedCoverUrl,
    });
    setIsEditing(false);
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditedCoverUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    if (isEditing) {
      fileInputRef.current?.click();
    }
  };

  return (
    <div className="relative min-h-full pb-32">
      {/* Hidden File Input */}
      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={handleImageUpload} 
      />

      {/* Glow */}
      <div className="fixed top-0 left-0 w-full h-[500px] bg-gradient-to-b from-primary/10 to-transparent pointer-events-none z-0"></div>

      {/* Top Bar */}
      <div className="sticky top-0 z-20 flex items-center justify-between p-4 bg-background-dark/80 backdrop-blur-md">
        <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined">arrow_back_ios_new</span>
        </button>
        <h2 className="text-base font-bold tracking-wide truncate max-w-[200px]">{playlist.name}</h2>
        <button 
          onClick={() => setIsMenuOpen(true)}
          className="size-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined">more_horiz</span>
        </button>
      </div>

      <div className="flex flex-col items-center px-6 pt-2 pb-6 gap-6 relative z-10">
        <div 
          className={`relative group ${isEditing ? 'cursor-pointer' : ''}`}
          onClick={triggerFileInput}
        >
          <div className="absolute inset-0 bg-primary/30 blur-2xl rounded-full transform scale-90 translate-y-4"></div>
          <div className="relative bg-center bg-no-repeat bg-cover rounded-xl w-64 h-64 shadow-2xl border border-white/5 overflow-hidden transition-all group-active:scale-95">
            <img src={isEditing ? editedCoverUrl : playlist.coverUrl} className="w-full h-full object-cover" />
            {isEditing && (
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-100 group-hover:bg-black/60 transition-all">
                <span className="material-symbols-outlined text-white text-3xl mb-1">add_a_photo</span>
                <span className="text-white text-[10px] font-black uppercase tracking-widest">Change Cover</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col items-center text-center gap-1 w-full">
          {isEditing ? (
            <div className="w-full flex flex-col gap-4 animate-in fade-in duration-300">
              <input 
                autoFocus
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                className="bg-white/5 border-b-2 border-primary text-2xl font-bold text-center w-full focus:ring-0 px-2 py-2"
                placeholder="Playlist Name"
              />
              <div className="flex gap-2 justify-center">
                <button onClick={handleSaveEdit} className="px-6 py-2 bg-primary text-black rounded-full font-bold text-xs uppercase tracking-widest active:scale-95 transition-transform">Save</button>
                <button 
                  onClick={() => { 
                    setIsEditing(false); 
                    setEditedName(playlist.name); 
                    setEditedCoverUrl(playlist.coverUrl);
                  }} 
                  className="px-6 py-2 bg-white/10 text-white rounded-full font-bold text-xs uppercase tracking-widest active:scale-95 transition-transform"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <h1 className="text-3xl font-bold tracking-tight px-4 line-clamp-2">{playlist.name}</h1>
              <div className="flex items-center gap-2 text-text-secondary text-sm font-medium">
                <span className="flex items-center gap-1">
                  <span className="bg-primary size-5 rounded-full flex items-center justify-center text-[10px] text-black font-bold">A</span>
                  {playlist.creator}
                </span>
                <span>•</span>
                <span>{tracks.length} Songs</span>
              </div>
              {playlist.description && (
                <p className="text-xs text-text-secondary mt-1 px-8 line-clamp-2">{playlist.description}</p>
              )}
            </>
          )}
        </div>

        <div className="flex w-full gap-4 max-w-[320px] pt-2">
          <button className="flex-1 flex items-center justify-center h-14 rounded-full bg-primary text-background-dark text-base font-bold shadow-[0_0_20px_rgba(15,240,90,0.3)]">
            <span className="material-symbols-outlined mr-2 fill-1">play_arrow</span> Play
          </button>
          <button className="flex-1 flex items-center justify-center h-14 rounded-full bg-surface-dark border border-white/5 text-primary text-base font-bold">
            <span className="material-symbols-outlined mr-2">shuffle</span> Shuffle
          </button>
        </div>
      </div>

      <div className="px-2 mt-2 relative z-10">
        <div className="px-4 pb-2 flex justify-between items-end">
          <h3 className="font-semibold text-lg">Tracks</h3>
          <span className="text-xs text-text-secondary uppercase tracking-wider font-bold">{tracks.length} Songs</span>
        </div>

        <div className="flex flex-col gap-1">
          {tracks.length > 0 ? (
            tracks.map((track, idx) => (
              <div 
                key={`${track.id}-${idx}`} 
                onClick={() => onTrackSelect(track)}
                className={`group flex items-center gap-3 p-3 rounded-2xl hover:bg-white/5 transition-colors cursor-pointer border border-transparent`}
              >
                <div className="relative shrink-0">
                  <img src={track.coverUrl} className="rounded-lg size-14 shadow-lg object-cover" />
                  {track.isNew && <div className="absolute -top-1 -right-1 size-3 bg-primary rounded-full shadow-lg shadow-primary/50 border-2 border-background-dark"></div>}
                </div>
                <div className="flex flex-col flex-1 min-w-0 justify-center">
                  <p className="text-base font-bold truncate text-white">{track.title}</p>
                  <p className="text-text-secondary text-sm truncate">{track.artist}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <p className="text-text-secondary text-xs font-medium">{track.duration}</p>
                  <button 
                    onClick={(e) => handleDeleteClick(e, track)}
                    className="text-text-secondary hover:text-red-500 p-2 transition-colors"
                  >
                    <span className="material-symbols-outlined text-xl">remove_circle_outline</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="py-12 flex flex-col items-center justify-center text-text-secondary gap-3">
              <div className="size-20 rounded-full bg-white/5 flex items-center justify-center">
                <span className="material-symbols-outlined text-4xl opacity-20">music_note</span>
              </div>
              <p className="text-sm font-medium opacity-60">No songs in this playlist yet</p>
            </div>
          )}
        </div>

        <div className="p-4 mt-2">
          <button 
            onClick={onAddSongs}
            className="w-full flex items-center justify-center gap-3 p-4 rounded-xl border border-dashed border-white/10 text-text-secondary hover:bg-white/5 hover:text-primary hover:border-primary/20 transition-all active:scale-[0.98]"
          >
            <span className="material-symbols-outlined">add_circle</span>
            <span className="font-medium">Add Songs to Playlist</span>
          </button>
        </div>
      </div>

      {/* Playlist More Options Menu */}
      {isMenuOpen && (
        <>
          <div 
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => setIsMenuOpen(false)}
          ></div>
          <div className="fixed bottom-0 left-0 right-0 z-[90] max-w-md mx-auto bg-surface-dark border-t border-primary/20 rounded-t-[2.5rem] shadow-[0_-20px_60px_rgba(0,0,0,0.8)] animate-in slide-in-from-bottom duration-500 flex flex-col p-6">
            <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-8"></div>
            
            <div className="flex items-center gap-4 mb-8 px-2">
              <img src={playlist.coverUrl} className="size-16 rounded-xl object-cover shadow-lg border border-white/5" />
              <div className="flex flex-col">
                <h3 className="text-xl font-black text-white truncate max-w-[200px]">{playlist.name}</h3>
                <p className="text-xs text-text-secondary font-bold uppercase tracking-widest">{tracks.length} Tracks</p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button 
                onClick={() => { setIsEditing(true); setIsMenuOpen(false); }}
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-primary/10 transition-all group"
              >
                <span className="material-symbols-outlined text-text-secondary group-hover:text-primary">edit</span>
                <span className="text-base font-bold text-white group-hover:text-primary">Edit Playlist Info</span>
              </button>
              
              <button 
                onClick={onAddSongs}
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-primary/10 transition-all group"
              >
                <span className="material-symbols-outlined text-text-secondary group-hover:text-primary">add_circle</span>
                <span className="text-base font-bold text-white group-hover:text-primary">Add Songs</span>
              </button>

              <button 
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-primary/10 transition-all group"
              >
                <span className="material-symbols-outlined text-text-secondary group-hover:text-primary">share</span>
                <span className="text-base font-bold text-white group-hover:text-primary">Share Playlist</span>
              </button>

              <button 
                onClick={() => { setIsDeletingPlaylist(true); setIsMenuOpen(false); }}
                className="w-full flex items-center gap-4 p-4 rounded-2xl bg-red-500/5 hover:bg-red-500/10 transition-all group mt-2"
              >
                <span className="material-symbols-outlined text-red-500/60 group-hover:text-red-500">delete_forever</span>
                <span className="text-base font-bold text-red-500/60 group-hover:text-red-500">Delete Playlist</span>
              </button>
            </div>

            <button 
              onClick={() => setIsMenuOpen(false)}
              className="mt-6 w-full h-14 rounded-full bg-white/5 text-white font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-colors"
            >
              Close
            </button>
          </div>
        </>
      )}

      {/* Track Delete Confirmation */}
      {trackToDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-xs bg-[#1b271f] rounded-2xl p-6 shadow-2xl border border-white/10 animate-in zoom-in-95 duration-200">
            <div className="flex flex-col items-center text-center gap-4">
              <div className="size-16 rounded-full bg-red-500/10 flex items-center justify-center text-red-500">
                <span className="material-symbols-outlined text-4xl">delete_forever</span>
              </div>
              <div>
                <h3 className="text-xl font-bold">Remove Track?</h3>
                <p className="text-sm text-text-secondary mt-2">
                  Are you sure you want to remove <span className="text-white font-semibold">"{trackToDelete.title}"</span>?
                </p>
              </div>
              <div className="flex flex-col w-full gap-3 mt-2">
                <button 
                  onClick={confirmDeleteTrack}
                  className="w-full h-12 bg-red-500 text-white font-bold rounded-full hover:bg-red-600 transition-colors"
                >
                  Remove
                </button>
                <button 
                  onClick={() => setTrackToDelete(null)}
                  className="w-full h-12 bg-white/5 text-white font-bold rounded-full hover:bg-white/10 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Playlist Delete Confirmation */}
      {isDeletingPlaylist && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-xs bg-background-dark rounded-3xl p-8 shadow-2xl border border-red-500/20 animate-in zoom-in-95 duration-200">
            <div className="flex flex-col items-center text-center gap-6">
              <div className="size-20 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
                <span className="material-symbols-outlined text-5xl">warning</span>
              </div>
              <div>
                <h3 className="text-2xl font-black text-white">Delete Playlist?</h3>
                <p className="text-sm text-text-secondary mt-3 leading-relaxed">
                  This will permanently remove <span className="text-white font-bold italic">"{playlist.name}"</span> from your library. This action cannot be undone.
                </p>
              </div>
              <div className="flex flex-col w-full gap-3">
                <button 
                  onClick={() => onDeletePlaylist(playlist.id)}
                  className="w-full h-14 bg-red-500 text-white font-black rounded-full hover:bg-red-600 shadow-xl shadow-red-500/20 active:scale-95 transition-all"
                >
                  Delete Forever
                </button>
                <button 
                  onClick={() => setIsDeletingPlaylist(false)}
                  className="w-full h-14 bg-white/5 text-white font-bold rounded-full hover:bg-white/10 active:scale-95 transition-all"
                >
                  Keep it
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Library;
