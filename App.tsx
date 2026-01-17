
import React, { useState, useEffect, useCallback } from 'react';
import { TabType, Track, PlayerState, AppSettings, Playlist } from './types';
import { INITIAL_TRACKS, MOCK_LYRICS } from './constants';
import { LoadingScreen } from './components/LoadingScreen';
import { Player } from './components/Player';
import { LyricsView } from './components/LyricsView';
import { SearchIcon, MenuIcon, HeartIcon, PlayIcon, DownloadIcon } from './components/Icons';
import { searchMusic, fetchLyrics } from './services/geminiService';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('Home');
  const [tracks, setTracks] = useState<Track[]>(INITIAL_TRACKS);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [lyrics, setLyrics] = useState<string[]>([]);
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [showPlaylistSelector, setShowPlaylistSelector] = useState<Track | null>(null);
  const [isCreatingPlaylist, setIsCreatingPlaylist] = useState(false);
  const [newPlaylistName, setNewPlaylistName] = useState('');
  const [editingPlaylist, setEditingPlaylist] = useState<Playlist | null>(null);

  const [player, setPlayer] = useState<PlayerState>({
    isPlaying: false,
    currentTime: 0,
    currentTrack: INITIAL_TRACKS[0],
    volume: 0.8,
    isLyricsOpen: false,
    isSleepTimerActive: false,
    sleepTimeRemaining: null,
  });

  const [settings, setSettings] = useState<AppSettings>({
    accentColor: '#1db954',
    theme: 'dark',
    quality: '320kbps',
  });

  // Simulation of music progression
  useEffect(() => {
    let interval: any;
    if (player.isPlaying && player.currentTrack) {
      interval = setInterval(() => {
        setPlayer(prev => {
          if (prev.currentTime >= (prev.currentTrack?.duration || 0)) {
            return { ...prev, isPlaying: false, currentTime: 0 };
          }
          return { ...prev, currentTime: prev.currentTime + 1 };
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [player.isPlaying, player.currentTrack]);

  // Initial Loading Simulation
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  // Fetch lyrics when track changes or lyrics open
  useEffect(() => {
    if (player.isLyricsOpen && player.currentTrack) {
      fetchLyrics(player.currentTrack.title, player.currentTrack.artist)
        .then(setLyrics)
        .catch(() => setLyrics(MOCK_LYRICS));
    }
  }, [player.isLyricsOpen, player.currentTrack]);

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setIsSearching(true);
    try {
      const results = await searchMusic(searchQuery);
      setTracks(results);
      setActiveTab('Home');
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const playTrack = (track: Track) => {
    setPlayer(prev => ({
      ...prev,
      currentTrack: track,
      isPlaying: true,
      currentTime: 0,
    }));
  };

  const createPlaylist = () => {
    if (!newPlaylistName.trim()) return;
    const newPlaylist: Playlist = {
      id: Date.now().toString(),
      name: newPlaylistName,
      tracks: [],
      createdAt: Date.now(),
    };
    setPlaylists([...playlists, newPlaylist]);
    setNewPlaylistName('');
    setIsCreatingPlaylist(false);
  };

  const deletePlaylist = (id: string) => {
    setPlaylists(playlists.filter(p => p.id !== id));
  };

  const updatePlaylistName = () => {
    if (!editingPlaylist || !newPlaylistName.trim()) return;
    setPlaylists(playlists.map(p => 
      p.id === editingPlaylist.id ? { ...p, name: newPlaylistName } : p
    ));
    setEditingPlaylist(null);
    setNewPlaylistName('');
  };

  const addTrackToPlaylist = (track: Track, playlistId: string) => {
    setPlaylists(playlists.map(p => {
      if (p.id === playlistId) {
        if (p.tracks.some(t => t.id === track.id)) return p;
        return { ...p, tracks: [...p.tracks, track] };
      }
      return p;
    }));
    setShowPlaylistSelector(null);
  };

  if (isLoading) return <LoadingScreen />;

  return (
    <div className="h-screen w-screen flex flex-col bg-[#09090b] text-zinc-100 selection:bg-emerald-500/30">
      
      {/* Header */}
      <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 glass sticky top-0 z-30">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20">
            <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
          </div>
          <span className="text-xl font-bold tracking-tighter">VIBE<span className="text-emerald-500">STREAM</span></span>
        </div>

        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full group">
            <input 
              type="text" 
              placeholder="Search artists, songs, albums..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-full py-2 px-10 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:bg-zinc-800 transition-all"
            />
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-emerald-500">
              <SearchIcon size={18} />
            </div>
          </div>
        </form>

        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-white/5 rounded-full md:hidden" onClick={() => setActiveTab('Settings')}>
            <SearchIcon size={24} />
          </button>
          <div className="w-9 h-9 bg-zinc-800 rounded-full border border-zinc-700 flex items-center justify-center cursor-pointer hover:border-emerald-500 transition-colors">
            <img src="https://picsum.photos/100" className="w-full h-full rounded-full" alt="Profile" />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto pb-32">
        <div className="max-w-screen-2xl mx-auto p-6">
          
          {/* Section Tabs */}
          <nav className="flex space-x-8 border-b border-white/5 mb-8">
            {(['Home', 'Library', 'History', 'Account', 'Settings'] as TabType[]).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-4 text-sm font-semibold tracking-wide transition-all relative ${activeTab === tab ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
              >
                {tab}
                {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-emerald-500"></div>}
              </button>
            ))}
          </nav>

          {/* Render Active Tab */}
          <div className="animate-[fadeIn_0.4s_ease-out]">
            {activeTab === 'Home' && (
              <div className="space-y-10">
                <section>
                  <h2 className="text-2xl font-bold mb-6">Trending Now</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
                    {tracks.map((track) => (
                      <div key={track.id} className="group relative">
                        <div className="relative aspect-square mb-3 overflow-hidden rounded-xl bg-zinc-900 shadow-xl cursor-pointer" onClick={() => playTrack(track)}>
                          <img 
                            src={track.coverUrl} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                            alt={track.title} 
                          />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                            <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center shadow-lg">
                              <PlayIcon size={28} fill="black" />
                            </div>
                          </div>
                        </div>
                        <div className="flex justify-between items-start">
                          <div className="flex-1 truncate cursor-pointer" onClick={() => playTrack(track)}>
                            <h3 className="font-semibold text-sm truncate">{track.title}</h3>
                            <p className="text-xs text-zinc-500 truncate">{track.artist}</p>
                          </div>
                          <button 
                            onClick={() => setShowPlaylistSelector(track)}
                            className="p-1 text-zinc-600 hover:text-white transition-colors"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"/></svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="bg-gradient-to-r from-emerald-500/10 to-transparent p-8 rounded-3xl border border-white/5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-3xl font-bold mb-2">Listen Offline</h2>
                      <p className="text-zinc-400 max-w-md">Access your local device storage and listen to high-quality audio formats up to 48kHz.</p>
                      <button className="mt-6 px-6 py-2 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform">
                        Explore Local Files
                      </button>
                    </div>
                    <DownloadIcon size={80} />
                  </div>
                </section>
              </div>
            )}

            {activeTab === 'Library' && (
              <div className="space-y-10">
                <div className="flex items-center justify-between">
                   <h2 className="text-2xl font-bold">Your Playlists</h2>
                   <button 
                    onClick={() => setIsCreatingPlaylist(true)}
                    className="flex items-center space-x-2 bg-zinc-800 hover:bg-zinc-700 px-4 py-2 rounded-full text-sm transition-colors"
                   >
                     <span>Create Playlist</span>
                     <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
                   </button>
                </div>

                {playlists.length === 0 ? (
                  <div className="text-center py-20 bg-zinc-900/50 rounded-3xl border border-zinc-800">
                    <div className="mb-4 inline-block p-4 bg-zinc-800 rounded-full">
                      <MenuIcon size={40} />
                    </div>
                    <h2 className="text-xl font-bold">No Playlists Yet</h2>
                    <p className="text-zinc-500 mt-2">Create your first playlist and start organizing your favorite tunes.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {playlists.map(p => (
                      <div key={p.id} className="bg-zinc-900/40 rounded-2xl p-6 border border-white/5 hover:border-emerald-500/30 transition-all group">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-emerald-500">{p.name}</h3>
                            <p className="text-sm text-zinc-500">{p.tracks.length} Tracks</p>
                          </div>
                          <div className="flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                              onClick={() => { setEditingPlaylist(p); setNewPlaylistName(p.name); }}
                              className="p-2 hover:bg-white/10 rounded-full text-zinc-400 hover:text-white"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                            </button>
                            <button 
                              onClick={() => deletePlaylist(p.id)}
                              className="p-2 hover:bg-red-500/20 rounded-full text-zinc-400 hover:text-red-500"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                            </button>
                          </div>
                        </div>
                        <div className="space-y-3 max-h-64 overflow-y-auto pr-2 custom-scroll">
                          {p.tracks.map(t => (
                            <div key={t.id} className="flex items-center justify-between p-2 hover:bg-white/5 rounded-lg group/track cursor-pointer" onClick={() => playTrack(t)}>
                              <div className="flex items-center space-x-3">
                                <img src={t.coverUrl} className="w-8 h-8 rounded" alt={t.title} />
                                <div className="max-w-[150px]">
                                  <p className="text-xs font-semibold truncate">{t.title}</p>
                                  <p className="text-[10px] text-zinc-500 truncate">{t.artist}</p>
                                </div>
                              </div>
                              <PlayIcon size={14} fill="gray" />
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'Settings' && (
              <div className="max-w-2xl space-y-8">
                <div className="p-6 bg-zinc-900/50 rounded-2xl border border-white/5">
                  <h3 className="text-lg font-bold mb-4">Audio Quality</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {['256kbps', '320kbps'].map(q => (
                      <button 
                        key={q}
                        onClick={() => setSettings(s => ({ ...s, quality: q as any }))}
                        className={`py-3 px-4 rounded-xl border transition-all ${settings.quality === q ? 'bg-emerald-500/20 border-emerald-500 text-emerald-500' : 'bg-zinc-800 border-transparent text-zinc-400'}`}
                      >
                        {q} (High Definition)
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-6 bg-zinc-900/50 rounded-2xl border border-white/5">
                  <h3 className="text-lg font-bold mb-4">UI Customization</h3>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-zinc-400">Accent Color:</span>
                    {['#1db954', '#3b82f6', '#ef4444', '#f59e0b', '#8b5cf6'].map(color => (
                      <button 
                        key={color}
                        style={{ backgroundColor: color }}
                        className={`w-8 h-8 rounded-full border-2 ${settings.accentColor === color ? 'border-white' : 'border-transparent'}`}
                        onClick={() => setSettings(s => ({ ...s, accentColor: color }))}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Playlist Select Modal */}
      {showPlaylistSelector && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 glass">
          <div className="bg-zinc-900 rounded-3xl p-8 w-full max-w-sm border border-white/10 shadow-2xl animate-in zoom-in duration-300">
            <h3 className="text-xl font-bold mb-6">Add to Playlist</h3>
            <div className="space-y-2 mb-8 max-h-60 overflow-y-auto">
              {playlists.length === 0 && <p className="text-zinc-500 text-center italic">No playlists created yet.</p>}
              {playlists.map(p => (
                <button 
                  key={p.id}
                  onClick={() => addTrackToPlaylist(showPlaylistSelector, p.id)}
                  className="w-full text-left p-4 rounded-xl hover:bg-emerald-500/10 hover:text-emerald-500 border border-transparent hover:border-emerald-500/20 transition-all"
                >
                  {p.name}
                </button>
              ))}
            </div>
            <div className="flex space-x-3">
              <button 
                onClick={() => { setShowPlaylistSelector(null); setIsCreatingPlaylist(true); }}
                className="flex-1 bg-zinc-800 hover:bg-zinc-700 py-3 rounded-full font-bold transition-colors"
              >
                New
              </button>
              <button 
                onClick={() => setShowPlaylistSelector(null)}
                className="flex-1 bg-white text-black hover:bg-zinc-200 py-3 rounded-full font-bold transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create/Edit Playlist Modal */}
      {(isCreatingPlaylist || editingPlaylist) && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 glass">
          <div className="bg-zinc-900 rounded-3xl p-8 w-full max-w-sm border border-white/10 shadow-2xl">
            <h3 className="text-xl font-bold mb-6">{editingPlaylist ? 'Rename Playlist' : 'Create New Playlist'}</h3>
            <input 
              autoFocus
              type="text" 
              placeholder="Playlist name..."
              value={newPlaylistName}
              onChange={(e) => setNewPlaylistName(e.target.value)}
              className="w-full bg-zinc-800 border border-zinc-700 rounded-xl py-3 px-4 mb-8 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              onKeyDown={(e) => e.key === 'Enter' && (editingPlaylist ? updatePlaylistName() : createPlaylist())}
            />
            <div className="flex space-x-3">
              <button 
                onClick={() => { setIsCreatingPlaylist(false); setEditingPlaylist(null); setNewPlaylistName(''); }}
                className="flex-1 bg-zinc-800 hover:bg-zinc-700 py-3 rounded-full font-bold transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={editingPlaylist ? updatePlaylistName : createPlaylist}
                className="flex-1 bg-emerald-500 text-black hover:bg-emerald-400 py-3 rounded-full font-bold transition-colors shadow-lg shadow-emerald-500/20"
              >
                {editingPlaylist ? 'Save' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}

      <Player 
        player={player} 
        setPlayer={setPlayer} 
        onToggleLyrics={() => setPlayer(p => ({ ...p, isLyricsOpen: !p.isLyricsOpen }))} 
        onAddToPlaylist={() => setShowPlaylistSelector(player.currentTrack)}
      />

      <LyricsView 
        track={player.currentTrack!} 
        currentTime={player.currentTime} 
        isOpen={player.isLyricsOpen} 
        lyrics={lyrics}
        onClose={() => setPlayer(p => ({ ...p, isLyricsOpen: false }))} 
      />

      {/* Floating Action Button (Search) */}
      <button 
        onClick={() => { setActiveTab('Home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        className="fixed bottom-28 right-6 w-14 h-14 bg-emerald-500 text-black rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all z-40 md:hidden"
      >
        <SearchIcon size={24} />
      </button>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .custom-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scroll::-webkit-scrollbar-thumb {
          background: #3f3f46;
          border-radius: 10px;
        }
      `}</style>
    </div>
  );
};

export default App;
