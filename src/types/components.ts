import type { Movie, FilterType } from './movie';

export interface MovieFormProps {
    onAddMovie: (title: string) => void;
}

export interface MovieListProps {
    movies: Movie[];
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export interface MovieItemProps {
    movie: Movie;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export interface FilterControlsProps {
    currentFilter: FilterType;
    onFilterChange: (filter: FilterType) => void;
}
