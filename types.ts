
export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  coverUrl: string;
  duration: number; // in seconds
  bitrate: string;
  sampleRate: string;
  lyrics?: string[];
  isLiked?: boolean;
}

export interface Playlist {
  id: string;
  name: string;
  tracks: Track[];
  createdAt: number;
}

export interface AppSettings {
  accentColor: string;
  theme: 'dark' | 'light' | 'custom';
  quality: '256kbps' | '320kbps';
}

export type TabType = 'Home' | 'Library' | 'History' | 'Account' | 'Settings';

export interface PlayerState {
  isPlaying: boolean;
  currentTime: number;
  currentTrack: Track | null;
  volume: number;
  isLyricsOpen: boolean;
  isSleepTimerActive: boolean;
  sleepTimeRemaining: number | null;
}
