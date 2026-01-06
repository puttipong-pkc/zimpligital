
import React, { useState, useEffect } from 'react';
import { Track, Playlist } from '../types';
import { getArtistDetails, getSongInsights } from '../services/geminiService';
import { MOCK_ARTISTS, MOCK_TRACKS } from '../constants';

interface SongDetailProps {
  track: Track;
  playlists: Playlist[];
  onBack: () => void;
  onPlay: (t: Track) => void;
  onAddToPlaylist: (t: Track, playlistId: string) => void;
}

const SongDetail: React.FC<SongDetailProps> = ({ track, playlists, onBack, onPlay, onAddToPlaylist }) => {
  const [artistInfo, setArtistInfo] = useState<{ bio: string; fact: string } | null>(null);
  const [songInsights, setSongInsights] = useState<{ lyrics: string; mood: string; vibeColor: string; bpm: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const [trackToAddToPlaylist, setTrackToAddToPlaylist] = useState<Track | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [lastAddedTo, setLastAddedTo] = useState("");
  const [lastAddedTrack, setLastAddedTrack] = useState<Track | null>(null);

  const artistObj = MOCK_ARTISTS.find(a => a.name === track.artist);
  const relatedSongs = MOCK_TRACKS.filter(t => t.artist === track.artist && t.id !== track.id).slice(0, 3);

  useEffect(() => {
    const fetchAllInfo = async () => {
      setLoading(true);
      try {
        const [aInfo, sInfo] = await Promise.all([
          getArtistDetails(track.artist),
          getSongInsights(track.title, track.artist)
        ]);
        setArtistInfo(aInfo);
        setSongInsights(sInfo);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllInfo();
  }, [track.id]);

  const openPicker = (t: Track) => {
    setTrackToAddToPlaylist(t);
    setIsPickerOpen(true);
  };

  const handleSelectPlaylist = (playlist: Playlist) => {
    if (trackToAddToPlaylist) {
      onAddToPlaylist(trackToAddToPlaylist, playlist.id);
      setLastAddedTo(playlist.name);
      setLastAddedTrack(trackToAddToPlaylist);
      setIsPickerOpen(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  return (
    <div className="relative flex flex-col h-full bg-background-dark animate-in fade-in slide-in-from-right duration-500 overflow-y-auto no-scrollbar pb-32">
      
      {/* Toast Feedback */}
      {showToast && lastAddedTrack && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-[320px] bg-primary/20 backdrop-blur-2xl border border-primary/40 rounded-full py-3 px-6 shadow-[0_8px_32px_rgba(15,240,90,0.3)] animate-in slide-in-from-top-4 duration-300">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-xl">check_circle</span>
            <p className="text-white text-xs font-bold leading-tight">
              Added <span className="text-primary italic">"{lastAddedTrack.title}"</span> to {lastAddedTo}
            </p>
          </div>
        </div>
      )}

      {/* Dynamic Background Header */}
      <div className="relative h-[420px] w-full shrink-0">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img 
            src={track.coverUrl} 
            className="w-full h-full object-cover blur-3xl opacity-30 scale-150 transition-all duration-1000"
            style={songInsights ? { filter: `blur(80px) opacity(0.4)`, backgroundColor: songInsights.vibeColor } : {}}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/20 to-transparent"></div>
        </div>

        <header className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between p-4 bg-transparent">
          <button onClick={onBack} className="size-10 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10 hover:bg-black/60 transition-all">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex gap-2">
            <button 
              onClick={() => setIsLiked(!isLiked)}
              className={`size-10 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md border border-white/10 transition-all ${isLiked ? 'text-primary' : 'text-white'}`}
            >
              <span className={`material-symbols-outlined ${isLiked ? 'fill-1' : ''}`}>favorite</span>
            </button>
            <button className="size-10 flex items-center justify-center rounded-full bg-black/40 backdrop-blur-md text-white border border-white/10 hover:bg-black/60 transition-all">
              <span className="material-symbols-outlined">share</span>
            </button>
          </div>
        </header>

        <div className="absolute inset-0 flex flex-col items-center justify-end pb-10 px-6 gap-6 z-10">
          <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-2xl overflow-hidden shadow-[0_24px_50px_rgba(0,0,0,0.6)] ring-1 ring-white/20 group active:scale-95 transition-transform cursor-pointer relative">
            <img src={track.coverUrl} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <span className="text-white text-[10px] font-black uppercase tracking-widest bg-primary/20 backdrop-blur-md px-2 py-1 rounded">View Album</span>
            </div>
          </div>
          <div className="text-center w-full max-w-[300px]">
            <h1 className="text-4xl font-black tracking-tight text-white mb-1 line-clamp-1 drop-shadow-lg">{track.title}</h1>
            <p className="text-primary font-black text-xl tracking-wide uppercase">{track.artist}</p>
          </div>
        </div>
      </div>

      {/* Action Bar */}
      <div className="flex items-center justify-center gap-4 px-6 mb-10 relative z-20">
        <button 
          onClick={() => onPlay(track)}
          className="flex-1 h-16 rounded-full bg-primary text-background-dark font-black flex items-center justify-center gap-3 shadow-xl shadow-primary/20 active:scale-95 hover:scale-[1.02] transition-all"
        >
          <span className="material-symbols-outlined fill-1 text-3xl">play_arrow</span>
          <span className="text-lg uppercase tracking-tight">Play Song</span>
        </button>
        <button 
          onClick={() => openPicker(track)}
          className={`size-16 rounded-full border flex items-center justify-center active:scale-95 transition-all ${isPickerOpen && trackToAddToPlaylist?.id === track.id ? 'bg-primary border-primary text-background-dark' : 'bg-surface-dark border-white/10 text-white hover:bg-white/5'}`}
          title="Add to Playlist"
        >
          <span className="material-symbols-outlined text-3xl">playlist_add</span>
        </button>
      </div>

      {/* AI Insights & Lyrics Section */}
      <section className="px-6 mb-10 space-y-6">
        <div className="bg-surface-dark/40 rounded-3xl p-6 border border-white/5 backdrop-blur-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl text-primary">auto_awesome</span>
          </div>

          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-black text-primary uppercase tracking-[0.25em] flex items-center gap-2">
              <span className="size-2 rounded-full bg-primary animate-pulse"></span>
              AI Insights
            </h3>
            {songInsights && (
              <span className="text-[10px] font-bold text-white/40 bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
                {songInsights.bpm} BPM
              </span>
            )}
          </div>

          {loading ? (
            <div className="space-y-4 animate-pulse">
              <div className="h-4 bg-white/5 rounded w-full"></div>
              <div className="h-4 bg-white/5 rounded w-5/6"></div>
              <div className="h-24 bg-white/5 rounded-xl w-full"></div>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase">
                  {songInsights?.mood || 'Vibrant'}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-white/60 text-[10px] font-black uppercase">
                  {track.genre}
                </span>
              </div>

              <div className="relative">
                <span className="material-symbols-outlined absolute -left-2 -top-2 text-primary/20 text-4xl">format_quote</span>
                <p className="text-lg italic font-medium text-white/90 leading-relaxed pl-6 border-l-2 border-primary/30 py-1">
                  {songInsights?.lyrics.split('\n').map((line, i) => (
                    <span key={i} className="block">{line}</span>
                  ))}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5">
                <div className="flex items-center gap-4">
                  <div className="size-14 rounded-full overflow-hidden border-2 border-primary/20 shrink-0">
                    <img src={artistObj?.imageUrl || track.coverUrl} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-white font-black text-sm uppercase tracking-wider">{track.artist}</h4>
                    <p className="text-xs text-text-secondary line-clamp-2 mt-1 leading-snug">
                      {artistInfo?.bio}
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Artist Stats / Fact */}
      {!loading && artistInfo && (
        <section className="px-6 mb-10">
          <div className="bg-primary/5 rounded-2xl p-5 border border-primary/10 flex items-start gap-4">
            <span className="material-symbols-outlined text-primary text-2xl mt-0.5">verified</span>
            <div>
              <p className="text-[10px] font-black text-primary uppercase tracking-[0.2em] mb-1">Artist Fact</p>
              <p className="text-sm text-white/80 font-medium leading-relaxed italic">
                "{artistInfo.fact}"
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Related Tracks */}
      {relatedSongs.length > 0 && (
        <section className="px-6 mb-12">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-black text-white/30 uppercase tracking-[0.2em]">More by this artist</h3>
            <button className="text-[10px] font-black text-primary uppercase tracking-widest">See All</button>
          </div>
          <div className="flex flex-col gap-2">
            {relatedSongs.map(t => (
              <div 
                key={t.id}
                onClick={() => onPlay(t)}
                className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/5 transition-all cursor-pointer group active:scale-[0.98]"
              >
                <div className="relative size-12 rounded-lg overflow-hidden shrink-0">
                  <img src={t.coverUrl} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-primary fill-1 text-xl">play_circle</span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-white truncate group-hover:text-primary transition-colors">{t.title}</p>
                  <p className="text-[10px] text-text-secondary truncate font-medium uppercase tracking-wider">{t.album}</p>
                </div>
                <button 
                  onClick={(e) => { e.stopPropagation(); openPicker(t); }}
                  className="size-8 flex items-center justify-center rounded-full text-white/30 hover:text-white hover:bg-white/5"
                >
                  <span className="material-symbols-outlined text-xl">add_circle</span>
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Playlist Picker Overlay */}
      {isPickerOpen && (
        <>
          <div 
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm animate-in fade-in duration-300"
            onClick={() => { setIsPickerOpen(false); setTrackToAddToPlaylist(null); }}
          ></div>
          <div className="fixed bottom-0 left-0 right-0 z-[90] max-w-md mx-auto bg-surface-dark border-t border-primary/20 rounded-t-[2.5rem] shadow-[0_-20px_60px_rgba(0,0,0,0.8)] animate-in slide-in-from-bottom duration-500 max-h-[70vh] flex flex-col">
            <div className="p-6 pb-2 text-center relative shrink-0">
              <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-6"></div>
              <h3 className="text-xl font-black text-white uppercase tracking-wider">Add to Playlist</h3>
              <p className="text-xs text-text-secondary mt-1">Select a destination for <span className="text-white">"{trackToAddToPlaylist?.title}"</span></p>
            </div>
            
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2 no-scrollbar">
              {playlists.length > 0 ? playlists.map(p => (
                <button 
                  key={p.id}
                  onClick={() => handleSelectPlaylist(p)}
                  className="w-full flex items-center gap-4 p-3 rounded-2xl hover:bg-primary/10 active:bg-primary/20 transition-all border border-transparent hover:border-primary/20 group"
                >
                  <img src={p.coverUrl} className="size-14 rounded-xl object-cover shadow-lg border border-white/5" />
                  <div className="flex flex-col items-start min-w-0 flex-1">
                    <span className="text-base font-bold text-white group-hover:text-primary transition-colors truncate w-full text-left">{p.name}</span>
                    <span className="text-xs text-text-secondary font-medium uppercase tracking-widest">{p.tracks.length} Tracks</span>
                  </div>
                  <span className="material-symbols-outlined text-text-secondary group-hover:text-primary opacity-0 group-hover:opacity-100 transition-all">add_circle</span>
                </button>
              )) : (
                <div className="py-12 flex flex-col items-center justify-center opacity-40 gap-2">
                  <span className="material-symbols-outlined text-4xl">playlist_add</span>
                  <p className="text-sm font-bold">No Playlists Found</p>
                </div>
              )}
            </div>

            <div className="p-6 pt-2 shrink-0">
              <button 
                onClick={() => { setIsPickerOpen(false); setTrackToAddToPlaylist(null); }}
                className="w-full h-14 rounded-full bg-white/5 text-white font-bold uppercase tracking-widest text-xs hover:bg-white/10 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default SongDetail;
