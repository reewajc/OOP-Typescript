import { Joke } from '../models/Joke';

export class JokeBuilder {
  private id: string = '';
  private setup: string = '';
  private punchline: string = '';

  setId(id: string): this {
    this.id = id;
    return this;
  }

  setSetup(setup: string): this {
    this.setup = setup;
    return this;
  }

  setPunchline(punchline: string): this {
    this.punchline = punchline;
    return this;
  }

  build(): Joke {
    return new Joke(this.id, this.setup, this.punchline);
  }
}
