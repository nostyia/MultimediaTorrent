export interface Movie {
  id: number;
  title: string;
  rating: number;
  genres: [];
  summary: string;
  year: number;
  medium_cover_image?: string;
  torrents: [];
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
  async getMovies(page: number = 1): Promise<Movie[]> {
    return fetchApi<Movie[]>(`list_movies.json/?limit=24&page=${page}`);
  },

  async getMovieById(id: number): Promise<Movie> {
    return fetchApi<Movie>(`movie_details.json/?movie_id=${id}`);
  },

  async getMovieByGenre(genre: string, page: number = 1): Promise<Movie> {
    return fetchApi<Movie>(
      `list_movies.json?limit=24&genre=${genre}&page=${page}`,
    );
  },

  async searchMovies(query: string): Promise<Movie[]> {
    return fetchApi<Movie[]>(
      `list_movies.json/?query_term=${encodeURIComponent(query)}`,
    );
  },
};

