export interface Torrent {
  url: string;
  hash: string;
  quality: string;
  type: string;
  seeds: number;
  peers: number;
  size: string;
  size_bytes: number;
  date_uploaded?: string;
  date_uploaded_unix?: number;
}

export interface Movie {
  id: number;
  title: string;
  rating: number;
  genres: string[];
  description_full: string;
  summary?: string;
  year: number;
  medium_cover_image?: string;
  large_cover_image?: string;
  torrents?: Torrent[];
}

interface MovieDetailsResponse {
  movie: Movie;
}

interface MovieListResponse {
  movies: Movie[];
  movie_count: number;
}

const API_BASE_URL = "https://movies-api.accel.li/api/v2/";

async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

  if (!response.ok) {
    throw new Error(`API Query error: ${response.statusText}`);
  }

  const json = await response.json();
  return (json.data ?? json) as T;
}

export const MovieService = {
  async getMovies(page: number = 1): Promise<MovieListResponse> {
    return fetchApi<MovieListResponse>(
      `list_movies.json/?limit=24&page=${page}`,
    );
  },

  async getMovieById(id: number): Promise<MovieDetailsResponse> {
    return fetchApi<MovieDetailsResponse>(`movie_details.json/?movie_id=${id}`);
  },

  async getMovieByGenre(
    genre: string,
    page: number = 1,
  ): Promise<MovieListResponse> {
    return fetchApi<MovieListResponse>(
      `list_movies.json?limit=24&genre=${encodeURIComponent(genre)}&page=${page}`,
    );
  },

  async searchMovies(query: string): Promise<MovieListResponse> {
    return fetchApi<MovieListResponse>(
      `list_movies.json/?query_term=${encodeURIComponent(query)}`,
    );
  },
};
