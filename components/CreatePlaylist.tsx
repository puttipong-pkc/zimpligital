
import React, { useState, useRef } from 'react';
import { Playlist } from '../types';

interface CreatePlaylistProps {
  onBack: () => void;
  onAddMusic: (playlist: Playlist) => void;
  onCreate: (playlist: Playlist) => void;
}

const DEFAULT_COVER = "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=300&h=300";

const CreatePlaylist: React.FC<CreatePlaylistProps> = ({ onBack, onAddMusic, onCreate }) => {
  const [name, setName] = useState('');
  const [coverImage, setCoverImage] = useState<string | null>(null);
  const [aiTracks, setAiTracks] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const constructPlaylist = (): Playlist => {
    return {
      id: `p-${Date.now()}`,
      name: name.trim() || "Untitled Playlist",
      description: "",
      creator: "Alex",
      updatedAt: "Just now",
      duration: "0m",
      coverUrl: coverImage || DEFAULT_COVER,
      tracks: []
    };
  };

  const handleCreate = () => {
    if (!name.trim()) return;
    onCreate(constructPlaylist());
  };

  const handleAddMusicClick = () => {
    if (!name.trim()) return;
    onAddMusic(constructPlaylist());
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col h-full bg-background-dark animate-in fade-in duration-500">
      <header className="sticky top-0 z-50 flex items-center justify-between bg-background-dark/95 backdrop-blur-xl px-4 py-4 border-b border-white/5">
        <button onClick={onBack} className="text-slate-400 hover:text-white transition-colors text-sm font-medium">Cancel</button>
        <h1 className="text-white text-base font-bold tracking-tight">New Playlist</h1>
        <button 
          onClick={handleCreate}
          disabled={!name.trim()} 
          className="text-primary font-bold disabled:opacity-30 disabled:grayscale transition-all active:scale-95 px-2"
        >
          Create
        </button>
      </header>

      <main className="flex-1 flex flex-col items-center px-6 py-8 gap-8 w-full max-w-md mx-auto pb-40">
        {/* Playlist Cover Upload */}
        <div className="flex flex-col items-center gap-4 group cursor-pointer" onClick={triggerFileInput}>
          <input 
            type="file" 
            ref={fileInputRef} 
            className="hidden" 
            accept="image/*" 
            onChange={handleImageUpload} 
          />
          <div className="relative w-48 h-48 md:w-56 md:h-56 shadow-2xl rounded-2xl overflow-hidden bg-surface-dark flex items-center justify-center border border-white/5 transition-all group-active:scale-95 group-hover:border-primary/30">
            {coverImage ? (
              <img src={coverImage} className="absolute inset-0 w-full h-full object-cover" alt="Playlist cover" />
            ) : (
              <>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-50"></div>
                <div className="flex flex-col items-center gap-3 text-primary/60 group-hover:text-primary transition-colors z-10">
                  <span className="material-symbols-outlined !text-5xl">add_a_photo</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest">Add Cover</span>
                </div>
              </>
            )}
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-white text-xs font-bold uppercase tracking-wider">
                {coverImage ? 'Change Image' : 'Select Image'}
              </span>
            </div>
          </div>
        </div>

        {/* Inputs */}
        <div className="w-full flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <input 
              autoFocus
              className="w-full bg-transparent border-0 border-b border-white/10 px-0 py-3 text-center text-2xl md:text-3xl font-bold text-white placeholder:text-white/10 focus:border-primary focus:ring-0 transition-all" 
              placeholder="Give it a name..." 
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
        </div>

        {/* Settings */}
        <div className="w-full">
          <div className="flex items-center justify-between bg-surface-dark px-5 py-4 rounded-2xl border border-white/5">
            <div className="flex flex-col gap-0.5">
              <span className="text-white text-base font-bold">Public Playlist</span>
              <span className="text-slate-400 text-xs font-medium">Visible on your profile</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input defaultChecked className="sr-only peer" type="checkbox" />
              <div className="w-11 h-6 bg-slate-700 rounded-full peer peer-checked:bg-primary after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full shadow-inner"></div>
            </label>
          </div>
        </div>

        {/* AI Suggested Mood */}
        {aiTracks.length > 0 && (
          <div className="w-full space-y-4 animate-in slide-in-from-bottom-2 duration-500">
            <h3 className="text-primary text-[10px] font-black uppercase tracking-[0.2em] px-1">Suggested Vibe</h3>
            <div className="flex flex-col gap-2">
              {aiTracks.map((track, i) => (
                <div key={i} className="flex items-center justify-between bg-primary/5 p-4 rounded-2xl border border-primary/10">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-sm">music_note</span>
                    <span className="text-sm font-bold text-white/90">{track}</span>
                  </div>
                  <span className="material-symbols-outlined text-primary text-xl">add_circle</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Improved Add Music Button */}
        <div className="w-full mt-2">
          <button 
            onClick={handleAddMusicClick}
            disabled={!name.trim()}
            className={`group w-full flex items-center justify-between p-1.5 pr-4 rounded-full border transition-all duration-300 ${
              name.trim() 
              ? 'bg-primary/10 border-primary/30 hover:bg-primary/20 hover:border-primary/50' 
              : 'bg-surface-dark border-white/5 opacity-40 cursor-not-allowed'
            }`}
          >
            <div className="flex items-center gap-4 pl-4 py-3">
              <div className={`flex h-12 w-12 items-center justify-center rounded-full transition-colors ${
                name.trim() ? 'bg-primary text-black' : 'bg-white/5 text-slate-500'
              }`}>
                <span className="material-symbols-outlined font-bold">library_music</span>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-white text-base font-extrabold">Add Music</span>
                <span className="text-slate-400 text-[11px] font-medium uppercase tracking-wider">Start building your vibe</span>
              </div>
            </div>
            <div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center transition-all group-hover:translate-x-1">
              <span className={`material-symbols-outlined text-base ${name.trim() ? 'text-primary' : 'text-slate-500'}`}>chevron_right</span>
            </div>
          </button>
        </div>
      </main>
    </div>
  );
};

export default CreatePlaylist;
