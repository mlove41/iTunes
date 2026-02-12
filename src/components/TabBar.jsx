import './TabBar.css';

/**
 * Tab navigation bar for switching between content categories.
 *
 * @param {{ tabs: Array<{id: string, label: string}>, activeTab: string, onTabChange: (id: string) => void }} props
 */
export default function TabBar({ tabs, activeTab, onTabChange }) {
    return (
        <nav className="tab-bar" role="tablist" aria-label="Content categories">
            <div className="tab-bar__track">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        role="tab"
                        aria-selected={activeTab === tab.id}
                        className={`tab-bar__button ${activeTab === tab.id ? 'tab-bar__button--active' : ''}`}
                        onClick={() => onTabChange(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>
        </nav>
    );
}
