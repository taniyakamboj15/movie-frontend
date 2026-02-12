export interface Movie {
    id: string;
    title: string;
    watched: boolean;
    createdAt: number;
}

export type FilterType = 'All' | 'Watched' | 'Unwatched';
