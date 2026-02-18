// Shared nested types (TMDB API style)
export interface Genre {
  id: number;
  name: string;
}

export interface Collection {
  id: number;
  name: string;
  poster_path: string | null;
  backdrop_path: string | null;
}

export interface ProductionCompany {
  id: number;
  logo_path: string | null;
  name: string;
  origin_country: string;
}

export interface ProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface SpokenLanguage {
  iso_639_1: string;
  name: string;
}

// TMDB API list response (now_playing, popular, etc.)
export interface TmdbMovieListResponse {
  results: Movie[];
  total_pages: number;
  total_results: number;
}

// Movie (listing/card view)
export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  video: boolean;
  adult: boolean;
  original_language: string;
  original_title: string;
  genre_ids: number[];
  most_popular?: boolean;
}

// Movie detail (full view)
export interface MovieDetail {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  video: boolean;
  adult: boolean;
  original_language: string;
  original_title: string;
  genres: Genre[];
  homepage: string | null;
  imdb_id: string | null;
  budget: number;
  revenue: number;
  runtime: number | null;
  status: string;
  tagline: string | null;
  belongs_to_collection: Collection | null;
  production_companies: ProductionCompany[];
  production_countries: ProductionCountry[];
  spoken_languages: SpokenLanguage[];
  most_popular?: boolean;
}

// Known-for movie (in person results)
export interface KnownForMovie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  popularity: number;
  video: boolean;
  adult: boolean;
  original_language: string;
  original_title: string;
  genre_ids: number[];
  media_type: string;
}

// Person
export interface Person {
  id: number;
  name: string;
  popularity: number;
  profile_path: string | null;
  known_for: KnownForMovie[];
  adult: boolean;
}
