import { useState, useCallback } from 'react';
import type { FormEvent } from 'react';
import type { MovieFormProps } from '../types/components';
import { PlusIcon } from './icons';

const MovieForm = ({ onAddMovie }: MovieFormProps) => {
    const [title, setTitle] = useState('');

    const handleSubmit = useCallback((e: FormEvent) => {
        e.preventDefault();
        const trimmedTitle = title.trim();
        if (trimmedTitle) {
            onAddMovie(trimmedTitle);
            setTitle('');
        }
    }, [title, onAddMovie]);

    return (
        <form onSubmit={handleSubmit} className="mb-4">
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1 group">
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="What are we watching today?"
                        className="w-full px-6 py-4 bg-surface border border-border rounded-2xl focus:ring-4 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted text-text shadow-inner"
                        aria-label="Movie title"
                    />
                    <div className="absolute inset-0 rounded-2xl bg-linear-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity" />
                </div>
                <button
                    type="submit"
                    disabled={!title.trim()}
                    className="bg-primary hover:bg-primary-hover disabled:bg-surface disabled:text-muted disabled:border-border disabled:cursor-not-allowed text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-lg hover:shadow-primary/40 hover:-translate-y-1 active:translate-y-0 flex items-center justify-center gap-2"
                >
                    <PlusIcon className="w-5 h-5" />
                    Add Movie
                </button>
            </div>
        </form>
    );
};

export default MovieForm;
