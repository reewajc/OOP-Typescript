# Joke Fetcher App

A React + TypeScript application built with Vite and Tailwind CSS that fetches jokes from a public API using OOP and SOLID principles.

## SOLID Principles Applied

- **Single Responsibility**: Each class/component has one reason to change
  - `Joke` model: Represents joke data
  - `JokeApiService`: Handles API communication
  - `JokeCard`: Displays joke UI
  
- **Open/Closed**: `IJokeService` interface allows extending with new joke sources without modifying existing code

- **Liskov Substitution**: Any implementation of `IJokeService` can replace `JokeApiService`

- **Interface Segregation**: `IJokeService` has a focused, minimal interface

- **Dependency Inversion**: App depends on `IJokeService` abstraction, not concrete implementation

## Setup

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```
