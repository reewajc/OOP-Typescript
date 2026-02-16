import { useState } from 'react';
import { IJokeService } from '../interfaces/IJokeService';
import { Joke } from '../models/Joke';

export const useJokeFetcher = (jokeService: IJokeService) => {
  const [joke, setJoke] = useState<Joke | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchJoke = async () => {
    setLoading(true);
    setError(null);
    try {
      const newJoke = await jokeService.fetchJoke();
      setJoke(newJoke);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return { joke, loading, error, fetchJoke };
};
