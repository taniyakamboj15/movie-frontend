import type { FilterType } from '../types/movie';
import type { FilterControlsProps } from '../types/components';

const FilterControls = ({ currentFilter, onFilterChange }: FilterControlsProps) => {
    const filters: FilterType[] = ['All', 'Watched', 'Unwatched'];

    return (
        <div className="flex gap-2 p-1.5 bg-surface border border-border rounded-2xl w-fit shadow-inner">
            {filters.map((filter) => {
                const isActive = currentFilter === filter;
                const buttonClasses = `px-6 py-2 rounded-xl font-bold transition-all ${isActive
                    ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105'
                    : 'text-muted hover:text-text hover:bg-white/5'
                    }`;

                return (
                    <button
                        key={filter}
                        type="button"
                        onClick={() => onFilterChange(filter)}
                        className={buttonClasses}
                    >
                        {filter}
                    </button>
                );
            })}
        </div>
    );
};

export default FilterControls;
