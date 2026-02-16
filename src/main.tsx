import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { JokeApiService } from './services/JokeApiService.ts'

const jokeService = new JokeApiService();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App jokeService={jokeService} />
  </React.StrictMode>,
)
