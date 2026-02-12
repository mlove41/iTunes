import { useState, useEffect, useCallback } from 'react';
import { fetchMovies } from '../services/api';

/**
 * Custom hook for fetching movies from a given API URL.
 * Supports lazy loading — won't fetch until `enabled` is true.
 *
 * @param {string} url — API endpoint URL
 * @param {boolean} enabled — whether to trigger the fetch
 * @returns {{ movies: Array, loading: boolean, error: string|null, refetch: Function }}
 */
export function useMovies(url, enabled = true) {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [fetchCount, setFetchCount] = useState(0);

    const refetch = useCallback(() => {
        setFetchCount((c) => c + 1);
    }, []);

    useEffect(() => {
        if (!enabled) return;

        let cancelled = false;
        setLoading(true);
        setError(null);

        fetchMovies(url)
            .then((data) => {
                if (!cancelled) {
                    setMovies(data);
                    setLoading(false);
                }
            })
            .catch((err) => {
                if (!cancelled) {
                    setError(err.message);
                    setLoading(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [url, enabled, fetchCount]);

    return { movies, loading, error, refetch };
}
