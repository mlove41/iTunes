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
    { id: 'new-releases', label: 'New Release', key: 'newReleases' },
    { id: 'now-rentals', label: 'Now for Rent', key: 'nowRentals' },
    { id: 'pre-orders', label: 'Pre-Orders', key: 'preOrders' },
];

/**
 * Panel for a single tab. Fetches data from the given URL.
 * If url is null, shows "No Data" immediately without fetching.
 */
function TabPanel({ url, isActive }) {
    const hasUrl = Boolean(url);
    const { movies, loading, error, refetch } = useMovies(url, isActive && hasUrl);

    if (!isActive) return null;
    if (!hasUrl || error || (!loading && movies.length === 0)) {
        return (
            <div className="no-data-state">
                <p className="no-data-state__text">No Data</p>
            </div>
        );
    }
    if (loading) return <LoadingGrid count={12} />;

    return <MovieGrid movies={movies} />;
}

export default function App() {
    const [activeTab, setActiveTab] = useState(TAB_DEFS[0].id);
    const [storefront, setStorefront] = useState(DEFAULT_STOREFRONT);

    const isThailand = storefront === DEFAULT_STOREFRONT;

    // Fixed URLs for Thailand (UTS API shelves)
    const fixedUrls = useMemo(() => getFixedUrls(), []);
    // Dynamic URLs for the selected storefront (RSS feeds for other countries)
    const apiUrls = useMemo(() => getApiUrls(storefront), [storefront]);

    const urlMap = {
        newReleases: isThailand ? fixedUrls.newReleases : apiUrls.newReleases,
        nowRentals: isThailand ? fixedUrls.nowRentals : apiUrls.nowRentals,
        preOrders: apiUrls.preOrders,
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
                        key={`${tab.id}-${storefront}`}
                        url={urlMap[tab.key]}
                        isActive={activeTab === tab.id}
                    />
                ))}
            </main>
        </>
    );
}
