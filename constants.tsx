
import { Track } from './types';

export const INITIAL_TRACKS: Track[] = [
  {
    id: '1',
    title: 'Midnight City',
    artist: 'M83',
    album: 'Hurry Up, We\'re Dreaming',
    coverUrl: 'https://picsum.photos/id/10/400/400',
    duration: 243,
    bitrate: '320kbps',
    sampleRate: '48000Hz',
    isLiked: true
  },
  {
    id: '2',
    title: 'Starboy',
    artist: 'The Weeknd',
    album: 'Starboy',
    coverUrl: 'https://picsum.photos/id/20/400/400',
    duration: 230,
    bitrate: '320kbps',
    sampleRate: '48000Hz'
  },
  {
    id: '3',
    title: 'Blinding Lights',
    artist: 'The Weeknd',
    album: 'After Hours',
    coverUrl: 'https://picsum.photos/id/30/400/400',
    duration: 200,
    bitrate: '320kbps',
    sampleRate: '48000Hz'
  }
];

export const MOCK_LYRICS = [
  "Looking at the sky",
  "The city is a light",
  "We're heading for the dawn",
  "I'm waiting for the sign",
  "Waiting for the sign",
  "Waiting for the sign",
  "Waiting for the sign",
  "The city is my own",
  "Waiting for the sign",
  "Waiting for the sign",
  "Waiting for the sign",
  "Midnight city",
  "The city is my own"
];
