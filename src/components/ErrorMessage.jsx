import './ErrorMessage.css';

/**
 * Error state with message and retry button.
 *
 * @param {{ message: string, onRetry: () => void }} props
 */
export default function ErrorMessage({ message, onRetry }) {
    return (
        <div className="error-state" role="alert">
            <div className="error-state__icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="12" />
                    <circle cx="12" cy="16" r="0.5" fill="currentColor" />
                </svg>
            </div>
            <h2 className="error-state__title">Something went wrong</h2>
            <p className="error-state__message">{message}</p>
            <p className="error-state__hint">Check CORS or API availability</p>
            {onRetry && (
                <button className="error-state__retry" onClick={onRetry}>
                    Try Again
                </button>
            )}
        </div>
    );
}
