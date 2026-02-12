import { memo } from 'react';
import type { MovieItemProps } from '../types/components';

import { CheckIcon, TrashIcon } from './icons';

const MovieItem = memo(({ movie, onToggle, onDelete }: MovieItemProps) => {
    const containerClasses = `flex items-center justify-between p-4 mb-3 rounded-xl transition-all ${movie.watched ? 'bg-slate-800/50 opacity-60' : 'bg-movie-card border border-slate-800'
        } hover:border-slate-700 group shadow-sm hover:shadow-md`;

    const toggleButtonClasses = `w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${movie.watched
        ? 'bg-primary-500 border-primary-500'
        : 'border-slate-600 hover:border-primary-400'
        }`;

    const titleClasses = `ml-4 text-lg truncate transition-all ${movie.watched ? 'line-through text-slate-500' : 'text-slate-100'
        }`;

    return (
        <div className={containerClasses}>
            <div className="flex items-center flex-1 min-w-0 mr-4">
                <button
                    type="button"
                    onClick={() => onToggle(movie.id)}
                    className={toggleButtonClasses}
                    aria-label={movie.watched ? "Mark as unwatched" : "Mark as watched"}
                >
                    {movie.watched && (
                        <CheckIcon className="w-4 h-4 text-white" />
                    )}
                </button>
                <span className={titleClasses}>
                    {movie.title}
                </span>
            </div>

            <button
                onClick={() => onDelete(movie.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-slate-500 hover:text-red-400 transition-all rounded-lg hover:bg-red-500/10"
                aria-label="Delete movie"
            >
                <TrashIcon className="w-5 h-5" />
            </button>
        </div>
    );
});

MovieItem.displayName = 'MovieItem';

export default MovieItem;
