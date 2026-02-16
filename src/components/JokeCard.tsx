import { Joke } from '../models/Joke';

interface JokeCardProps {
  joke: Joke;
}

export const JokeCard = ({ joke }: JokeCardProps) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full">
      <p className="text-lg text-gray-800 mb-4">{joke.setup}</p>
      <p className="text-xl font-semibold text-indigo-600">{joke.punchline}</p>
    </div>
  );
};
