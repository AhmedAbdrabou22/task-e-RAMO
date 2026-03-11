'use client';

import React from 'react';

interface PricingToggleProps {
    isAnnual: boolean;
    onChange: (val: boolean) => void;
}

const PricingToggle: React.FC<PricingToggleProps> = ({ isAnnual, onChange }) => {
    return (
        <div className="pricing-toggle">
            <span>Monthly</span>

            <label className="toggle-switch">
                <input
                    type="checkbox"
                    checked={isAnnual}
                    onChange={(e) => onChange(e.target.checked)}
                />
                <span className="toggle-track" />
                <span className="toggle-thumb" />
            </label>

            <span>Annually</span>
        </div>
    );
};

export default PricingToggle;