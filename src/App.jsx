import { useState, useMemo } from 'react';
import TabBar from './components/TabBar';
import MovieGrid from './components/MovieGrid';
import LoadingGrid from './components/LoadingGrid';
import ErrorMessage from './components/ErrorMessage';
import Logo from './components/Logo';
import { useMovies } from './hooks/useMovies';
import { STOREFRONTS, DEFAULT_STOREFRONT, getApiUrls, getFixedUrls } from './services/api';
import './App.css';

const TAB_DEFS = [
    { id: 'new-releases', label: 'New Movies', key: 'newReleases' },
    { id: 'now-rentals', label: 'Now for Rent', key: 'nowRentals' },
    { id: 'pre-orders', label: 'Pre-Orders', key: 'preOrders' },
];

/**
 * Panel for a single tab. Fetches data from the given URL.
 */
function TabPanel({ url, isActive }) {
    const { movies, loading, error, refetch } = useMovies(url, isActive);

    if (!isActive) return null;
    if (loading) return <LoadingGrid count={12} />;
    if (error) return <ErrorMessage message={error} onRetry={refetch} />;
    if (movies.length === 0) {
        return <ErrorMessage message="No content found." onRetry={refetch} />;
    }

    return <MovieGrid movies={movies} />;
}

export default function App() {
    const [activeTab, setActiveTab] = useState(TAB_DEFS[0].id);
    const [storefront, setStorefront] = useState(DEFAULT_STOREFRONT);

    // Fixed URLs for New Releases & Rentals (always Thailand)
    const fixedUrls = useMemo(() => getFixedUrls(), []);
    // Dynamic URL for Pre-Orders (changes with country)
    const preOrderUrl = useMemo(() => getApiUrls(storefront).preOrders, [storefront]);

    const urlMap = {
        newReleases: fixedUrls.newReleases,
        nowRentals: fixedUrls.nowRentals,
        preOrders: preOrderUrl,
    };

    return (
        <>
            <header className="app-header">
                <div className="app-branding">
                    <Logo />
                    <h1 className="app-title">
                        Movies, Rentals & Pre-Orders
                    </h1>
                </div>
                <div className="storefront-selector">
                    <label htmlFor="storefront-select" className="storefront-label">Country:</label>
                    <select
                        id="storefront-select"
                        className="storefront-select"
                        value={storefront}
                        onChange={(e) => setStorefront(e.target.value)}
                        aria-label="Select country for pre-orders"
                    >
                        {STOREFRONTS.map((sf) => (
                            <option key={sf.id} value={sf.id}>
                                {sf.label}
                            </option>
                        ))}
                    </select>
                </div>
            </header>

            <TabBar tabs={TAB_DEFS} activeTab={activeTab} onTabChange={setActiveTab} />

            <main>
                {TAB_DEFS.map((tab) => (
                    <TabPanel
                        key={tab.key === 'preOrders' ? `${tab.id}-${storefront}` : tab.id}
                        url={urlMap[tab.key]}
                        isActive={activeTab === tab.id}
                    />
                ))}
            </main>
        </>
    );
}
