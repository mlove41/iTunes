import MovieCard from './MovieCard';
import './MovieGrid.css';

/**
 * Responsive grid layout that renders a list of MovieCard components.
 *
 * @param {{ movies: Array }} props
 */
export default function MovieGrid({ movies }) {
    if (!movies || movies.length === 0) return null;

    return (
        <div className="movie-grid" role="tabpanel">
            {movies.map((movie, index) => (
                <MovieCard key={movie.id} movie={movie} index={index} />
            ))}
        </div>
    );
}
