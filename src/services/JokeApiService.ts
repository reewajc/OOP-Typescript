import { IJokeService } from '../interfaces/IJokeService';
import { Joke } from '../models/Joke';
import { JokeBuilder } from '../builders/JokeBuilder';

export class JokeApiService implements IJokeService {
  private readonly apiUrl = 'https://official-joke-api.appspot.com/random_joke';

  async fetchJoke(): Promise<Joke> {
    const response = await fetch(this.apiUrl);
    if (!response.ok) {
      throw new Error('Failed to fetch joke');
    }
    const data = await response.json();
    return new JokeBuilder()
      .setId(data.id.toString())
      .setSetup(data.setup)
      .setPunchline(data.punchline)
      .build();
  }
}
