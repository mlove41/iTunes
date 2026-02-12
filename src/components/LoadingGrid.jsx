import './LoadingGrid.css';

/**
 * Skeleton loading grid that mirrors the MovieGrid layout.
 *
 * @param {{ count: number }} props — number of skeleton cards to show
 */
export default function LoadingGrid({ count = 12 }) {
    return (
        <div className="loading-grid" aria-busy="true" aria-label="Loading movies">
            {Array.from({ length: count }, (_, i) => (
                <div key={i} className="skeleton-card" style={{ animationDelay: `${i * 0.05}s` }}>
                    <div className="skeleton-card__poster">
                        <div className="skeleton-shimmer" />
                    </div>
                    <div className="skeleton-card__info">
                        <div className="skeleton-line skeleton-line--title" />
                        <div className="skeleton-line skeleton-line--meta" />
                    </div>
                </div>
            ))}
        </div>
    );
}
