import { useJokeFetcher } from './hooks/useJokeFetcher';
import { JokeCard } from './components/JokeCard';
import { IJokeService } from './interfaces/IJokeService';

interface AppProps {
  jokeService: IJokeService;
}

function App({ jokeService }: AppProps) {
  const { joke, loading, error, fetchJoke } = useJokeFetcher(jokeService);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 flex flex-col items-center justify-center p-4">
      <h1 className="text-4xl font-bold text-white mb-8">Joke Fetcher</h1>
      
      {joke && <JokeCard joke={joke} />}
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-md w-full">
          {error}
        </div>
      )}
      
      <button
        onClick={fetchJoke}
        disabled={loading}
        className="mt-6 bg-white text-purple-600 font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        {loading ? 'Loading...' : 'Get New Joke'}
      </button>
    </div>
  );
}

export default App;
