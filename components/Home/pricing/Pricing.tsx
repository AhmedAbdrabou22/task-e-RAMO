'use client';

import React, { useState } from 'react';
import PricingCard from './PricingCard';
import PricingToggle from './PricingToggle';
import '../../../styles/pricing.css';
import PricingSidebar from './PricingSidebar';

const plans = [
    {
        popular: false,
        target: 'For individuals',
        planName: 'Basic',
        description: 'Lorem ipsum dolor sit amet doloroli sitiol conse ctetur adipiscing elit.',
        price: 99,
        features: [
            { text: '10 Hours / Week' },
            { text: '25 Hours in Shared area / Month' },
            { text: 'Free 1 hour private office' },
            { text: 'Up to 3 team members' },
        ],
        icon: (
            <svg viewBox="0 0 24 24" style={{ width: 24, height: 24, stroke: 'var(--color-action)', fill: 'none', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }}>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
        ),
    },
    {
        popular: true,
        target: 'For mid companies',
        planName: 'Enterprise',
        description: 'Lorem ipsum dolor sit amet doloroli sitiol conse ctetur adipiscing elit.',
        price: 199,
        features: [
            { text: 'All analytics features' },
            { text: 'Up to (1 Million) tracked visits' },
            { text: 'Premium support' },
            { text: 'Up to 10 team members' },
        ],
        icon: (
            <svg viewBox="0 0 24 24" style={{ width: 24, height: 24, stroke: '#fff', fill: 'none', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }}>
                <rect x="2" y="7" width="20" height="15" rx="2" />
                <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
            </svg>
        ),
    },
    {
        popular: false,
        target: 'For big companies',
        planName: 'Enterprise',
        description: 'Lorem ipsum dolor sit amet doloroli sitiol conse ctetur adipiscing elit.',
        price: 399,
        features: [
            { text: 'All analytics features' },
            { text: 'Up to (5 Million) tracked visits' },
            { text: 'Dedicated support' },
            { text: 'Up to 50 team members' },
        ],
        icon: (
            <svg viewBox="0 0 24 24" style={{ width: 24, height: 24, stroke: 'var(--color-action)', fill: 'none', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }}>
                <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
        ),
    },
];

const Pricing = () => {
    const [isAnnual, setIsAnnual] = useState(true);
    const [activeTab, setActiveTab] = useState('meeting');

    return (
        <section className="pricing-section">

            
            <div className="pricing-header">
                <p className="pricing-label">Pricing</p>
                <h2>Simple, transparent pricing</h2>
                <p>
                    Lorem ipsum dolor sit amet consectetur adipiscing elit dolor
                    posuere vel venenatis eu sit massa volutpat.
                </p>

                
                <PricingToggle isAnnual={isAnnual} onChange={setIsAnnual} />
            </div>

        
            <div className="pricing-body">

               
                <PricingSidebar activeTab={activeTab} onTabChange={setActiveTab} />

                
                <div className="pricing-cards">
                    {plans.map((plan, i) => (
                        <PricingCard
                            key={i}
                            {...plan}
                            price={isAnnual ? Math.round(plan.price * 10) : plan.price}
                            period={isAnnual ? '/annually' : '/monthly'}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Pricing;