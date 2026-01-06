
export interface Track {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  coverUrl: string;
  genre: string; // Added genre for filtering
  isNew?: boolean;
}

export interface Playlist {
  id: string;
  name: string;
  description: string;
  creator: string;
  updatedAt: string;
  duration: string;
  coverUrl: string;
  tracks: Track[];
}

export interface Artist {
  id: string;
  name: string;
  imageUrl: string;
  bio?: string;
}

export enum Screen {
  HOME = 'HOME',
  SEARCH = 'SEARCH',
  LIBRARY = 'LIBRARY',
  CREATE = 'CREATE',
  SONG_DETAIL = 'SONG_DETAIL',
  CATEGORY_DETAIL = 'CATEGORY_DETAIL' // New screen
}
