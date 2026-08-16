import { useState } from 'react';
import './MovieCard.css';

/**
 * Individual movie card with poster, title, genre, and duration.
 *
 * @param {{ movie: { id: string, title: string, genre: string, duration: string, posterUrl: string|null, link: string }, index: number }} props
 */
export default function MovieCard({ movie, index }) {
    const [imageLoaded, setImageLoaded] = useState(false);
    const [imageError, setImageError] = useState(false);

    return (
        <a
            href={movie.link}
            target="_blank"
            rel="noopener noreferrer"
            className="movie-card"
            style={{ animationDelay: `${Math.min(index * 0.04, 0.8)}s` }}
        >
            <div className="movie-card__poster">
                {movie.posterUrl && !imageError ? (
                    <img
                        src={movie.posterUrl}
                        alt={movie.title}
                        className={`movie-card__image ${imageLoaded ? 'movie-card__image--loaded' : ''}`}
                        onLoad={() => setImageLoaded(true)}
                        onError={() => setImageError(true)}
                        loading="lazy"
                    />
                ) : (
                    <div className="movie-card__placeholder">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="2" y="2" width="20" height="20" rx="2" />
                            <path d="M10 9l5 3-5 3V9z" />
                        </svg>
                    </div>
                )}
                {movie.futureRentalAvailabilityDate && (
                    <div className="movie-card__rental-date">
                        Available for rent: {new Date(movie.futureRentalAvailabilityDate).toLocaleDateString()}
                    </div>
                )}
            </div>
            <div className="movie-card__info">
                <h3 className="movie-card__title">{movie.title}</h3>
                <div className="movie-card__meta">
                    {movie.genre && <span className="movie-card__badge">{movie.genre}</span>}
                    {movie.duration && <span className="movie-card__duration">{movie.duration}</span>}
                </div>
            </div>
        </a>
    );
}
