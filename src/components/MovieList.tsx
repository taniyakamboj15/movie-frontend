import { memo } from 'react';
import type { MovieListProps } from '../types/components';
import MovieItem from './MovieItem';
import { FilmIcon } from './icons';

const MovieList = memo(({ movies, onToggle, onDelete }: MovieListProps) => {
    if (movies.length === 0) {
        return (
            <div className="text-center py-20 px-4 bg-surface/30 rounded-[2rem] border-2 border-dashed border-border flex flex-col items-center gap-4">
                <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center text-muted border border-border">
                    <FilmIcon className="w-8 h-8" />
                </div>
                <p className="text-muted text-lg font-medium mx-auto max-w-xs">Your watchlist is empty. Add a movie to get started!</p>
            </div>
        );
    }

    return (
        <div className="space-y-1">
            {movies.map((movie) => (
                <MovieItem
                    key={movie.id}
                    movie={movie}
                    onToggle={onToggle}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
});

MovieList.displayName = 'MovieList';

export default MovieList;
