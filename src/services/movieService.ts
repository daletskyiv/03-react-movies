import axios from 'axios';
import type { Movie } from '../types/movie';

const myKey = import.meta.env.VITE_API_KEY;

interface MoviesHttpResponse {
  results: Movie[];
}

export default async function fetchMovies(query: string): Promise<Movie[]> {
  const { data } = await axios.get<MoviesHttpResponse>(
    'https://api.themoviedb.org/3/search/movie',
    {
      params: {
        query: query,
        include_adult: false,
        language: 'en-US',
        page: 1,
      },
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${myKey}`,
      },
    },
  );
  return data.results;
}
