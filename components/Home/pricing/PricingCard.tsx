import React from 'react';

export interface PricingFeature {
    text: string;
}

export interface PricingCardProps {
    popular?: boolean;
    target: string;
    planName: string;
    description: string;
    currency?: string;
    price: number;
    period?: string;
    features: PricingFeature[];
    icon: React.ReactNode;
}

const PricingCard: React.FC<PricingCardProps> = ({
    popular = false,
    target,
    planName,
    description,
    currency = 'SAR',
    price,
    period = '/monthly',
    features,
    icon,
}) => {
    return (
        <div className={`pricing-card ${popular ? 'popular' : ''}`}>

            {/* Popular Badge */}
            {popular && (
                <div className="popular-badge">
                    <svg viewBox="0 0 24 24">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                    Popular Plan (Best Sales)
                </div>
            )}

            {/* Icon + Target + Name */}
            <div className="card-icon-row">
                <div className="card-icon-box">
                    {icon}
                </div>
                <div>
                    <p className="card-target">{target}</p>
                    <h3 className="card-plan-name">{planName}</h3>
                </div>
            </div>

            {/* Description */}
            <p className="card-desc">{description}</p>

            {/* Price */}
            <div className="card-price">
                <span className="currency">{currency}</span>
                <span className="amount">{price}</span>
                <span className="period">{period}</span>
            </div>

            {/* Features */}
            <div>
                <p className="card-features-title">What&apos;s included</p>
                <ul className="card-features-list">
                    {features.map((f, i) => (
                        <li key={i} className="card-feature-item">
                            <span className="check-icon">
                                <svg viewBox="0 0 24 24">
                                    <polyline points="20 6 9 17 4 12" />
                                </svg>
                            </span>
                            {f.text}
                        </li>
                    ))}
                </ul>
            </div>

            {/* CTA */}
            <button className={`card-cta ${popular ? 'light' : 'dark'}`}>
                Get started
            </button>

        </div>
    );
};

export default PricingCard;