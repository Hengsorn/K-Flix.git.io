export interface Show {
  id: string;
  title: string;
  koreanTitle?: string;
  type: 'drama' | 'movie';
  posterUrl: string;
  backdropUrl: string;
  rating: number;
  year: number;
  seasonCount?: number;
  episodeCount?: number;
  description: string;
  genres: string[];
  cast: string[];
  director: string;
  duration?: string;
  features?: string[]; // e.g. ["Exciting story", "Dark", "Mystery"]
}

export type GenreType = 'Action' | 'Adventure' | 'Biography' | 'Crime' | 'Comedy' | 'Documentary' | 'Drama';

export type SortOption = 'latest' | 'year' | 'alphabetical';
