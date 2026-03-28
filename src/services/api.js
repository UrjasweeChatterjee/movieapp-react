import axios from 'axios';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || 'trilogy';
const BASE_URL = 'https://www.omdbapi.com';

const api = axios.create({ baseURL: BASE_URL });

/**
 * Search movies by query string and page number.
 * @param {string} query - Search term
 * @param {number} page  - Page number (1-based)
 */
export const searchMovies = async (query, page = 1) => {
  const { data } = await api.get('/', {
    params: { s: query, page, type: 'movie', apikey: API_KEY },
  });
  if (data.Response === 'False') throw new Error(data.Error || 'No results found');
  return data; // { Search: [], totalResults: string, Response: 'True' }
};

/**
 * Fetch full movie details by IMDb ID.
 * @param {string} imdbID - IMDb ID (e.g. "tt0468569")
 */
export const getMovieById = async (imdbID) => {
  const { data } = await api.get('/', {
    params: { i: imdbID, plot: 'full', apikey: API_KEY },
  });
  if (data.Response === 'False') throw new Error(data.Error || 'Movie not found');
  return data;
};
