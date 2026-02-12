import type { IconProps } from '../../types/icons';

export const PlusIcon = ({ className = "w-5 h-5", ...props }: IconProps) => (
    <svg
        className={className}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        {...props}
    >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
    </svg>
);
