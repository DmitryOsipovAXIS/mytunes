export type GuestMetrics = {
  energy: number;
  danceability: number;
  familiarity: number;
  discoveryOpenness: number;
};

export type GuestProfile = {
  id: string;
  name: string;
  /** Short emoji used in a styled avatar chip (no external images). */
  avatar: string;
  topArtists: string[];
  topTracks: string[];
  genres: string[];
  vibeTags: string[];
  metrics: GuestMetrics;
};
