import { useState, useMemo, useCallback } from 'react';
import MovieForm from './components/MovieForm';
import MovieList from './components/MovieList';
import FilterControls from './components/FilterControls';
import type { Movie, FilterType } from './types/movie';
import { useLocalStorage } from './hooks/useLocalStorage';

import { FilmIcon } from './components/icons';

const App = () => {
  const [movies, setMovies] = useLocalStorage<Movie[]>('movie-watchlist', []);
  const [filter, setFilter] = useState<FilterType>('All');

  const addMovie = useCallback((title: string) => {
    // Prevent duplicates (case-insensitive)
    const isDuplicate = movies.some(m => m.title.toLowerCase() === title.toLowerCase());
    if (isDuplicate) {
      alert('This movie is already in your watchlist!');
      return;
    }

    const newMovie: Movie = {
      id: crypto.randomUUID(),
      title,
      watched: false,
      createdAt: Date.now(),
    };
    setMovies(prev => [newMovie, ...prev]);
  }, [movies, setMovies]);

  const toggleMovie = useCallback((id: string) => {
    setMovies(prev => prev.map(movie =>
      movie.id === id ? { ...movie, watched: !movie.watched } : movie
    ));
  }, [setMovies]);

  const deleteMovie = useCallback((id: string) => {
    setMovies(prev => prev.filter(movie => movie.id !== id));
  }, [setMovies]);

  // Derived state for filtering - Performance optimized with useMemo
  const filteredMovies = useMemo(() => {
    switch (filter) {
      case 'Watched':
        return movies.filter(m => m.watched);
      case 'Unwatched':
        return movies.filter(m => !m.watched);
      default:
        return movies;
    }
  }, [movies, filter]);

  return (
    <div className="min-h-screen bg-main text-text py-12 px-4 sm:px-6 lg:px-8 selection:bg-primary/30">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-2xl mx-auto relative z-10">
        {/* Header Section */}
        <header className="mb-16 text-center">
          <div className="inline-flex p-4 rounded-3xl bg-surface border border-border shadow-xl mb-6 transform hover:scale-105 transition-transform">
            <FilmIcon className="w-10 h-10 text-primary" />
          </div>
          <h1 className="text-5xl font-black tracking-tighter sm:text-6xl mb-4 bg-clip-text text-transparent bg-linear-to-r from-white via-white to-primary/50">
            Movie <span className="text-primary">Watchlist</span>
          </h1>
          <p className="text-muted text-lg max-w-md mx-auto font-medium">
            Keep track of all the cinematic masterpieces you want to experience.
          </p>
        </header>

        {/* Main Content Area */}
        <main className="bg-surface/50 backdrop-blur-xl border border-border/50 p-6 sm:p-10 rounded-[2.5rem] shadow-premium">
          <MovieForm onAddMovie={addMovie} />

          <div className="mt-12 space-y-8">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-border/50 pb-8">
              <h2 className="text-2xl font-bold text-white flex items-center gap-3">
                <span className="w-2 h-8 bg-primary rounded-full"></span>
                Your Collection
              </h2>
              <FilterControls
                currentFilter={filter}
                onFilterChange={setFilter}
              />
            </div>

            <div className="min-h-[300px]">
              <MovieList
                movies={filteredMovies}
                onToggle={toggleMovie}
                onDelete={deleteMovie}
              />
            </div>
          </div>
        </main>

        <footer className="mt-16 text-center text-muted font-medium">
          <p className="flex items-center justify-center gap-2">
            Built with <span className="text-accent">♥</span> using React + TypeScript + Tailwind
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
