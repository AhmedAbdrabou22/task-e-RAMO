import React from 'react';

interface SidebarTab {
    id: string;
    label: string;
    icon: React.ReactNode;
}

interface PricingSidebarProps {
    activeTab: string;
    onTabChange: (id: string) => void;
}

const tabs: SidebarTab[] = [
    {
        id: 'shared',
        label: 'Shared Space',
        icon: (
            <svg viewBox="0 0 24 24">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
        ),
    },
    {
        id: 'meeting',
        label: 'Meeting Rooms',
        icon: (
            <svg viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18" />
                <path d="M9 21V9" />
            </svg>
        ),
    },
    {
        id: 'private',
        label: 'Private Offices',
        icon: (
            <svg viewBox="0 0 24 24">
                <rect x="2" y="7" width="20" height="15" rx="2" />
                <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            </svg>
        ),
    },
    {
        id: 'virtual',
        label: 'Virtual Offices',
        icon: (
            <svg viewBox="0 0 24 24">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8" />
                <path d="M12 17v4" />
            </svg>
        ),
    },
];

const PricingSidebar: React.FC<PricingSidebarProps> = ({ activeTab, onTabChange }) => {
    return (
        <div className="pricing-sidebar">
            <p className="sidebar-title">Select Form The Upcoming Options.</p>

            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    className={`sidebar-tab ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => onTabChange(tab.id)}
                >
                    {tab.icon}
                    {tab.label}
                </button>
            ))}

            {/* Footer */}
            <div className="sidebar-footer">
                <h4>Do you face Any Problems ?</h4>
                <p>Contact us Any time Anyplace we will be Happy.</p>
                <div className="sidebar-footer-links">
                    <button>
                        <svg viewBox="0 0 24 24">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                            <circle cx="9" cy="7" r="4" />
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                        </svg>
                        Available 24/7
                    </button>
                    <a href="/contact">Contact Us</a>
                </div>
            </div>
        </div>
    );
};

export default PricingSidebar;