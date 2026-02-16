import { Joke } from '../models/Joke';

export interface IJokeService {
  fetchJoke(): Promise<Joke>;
}
