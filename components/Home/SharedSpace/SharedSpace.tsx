'use client'
import React from 'react';
import Image from 'next/image';
import '../../../styles/Shared.css';
import Button from '@/components/Shared/Buttons/Button';
import ButtonSecondary from '@/components/Shared/Buttons/ButttonsSecondary';
import WorkspaceTabs from './WorkspaceTabs';

const features = [
    'Reserved permanent workspace as long as you need',
    'Book a desk by the hour or day in anyplace',
    'A well-prepared place for your service and comfort',
    'Hot desk as often as you need in any place',
];

const SharedSpace = () => {
    return (

        <>
            <div style={{marginBottom:"-100px",marginTop:"100px",zIndex:100}}>
                <WorkspaceTabs />
            </div>

            <section className="shared-space-section">

                

                {/* ===== LEFT: Content ===== */}
                <div className="shared-space-left">
                    <h2>Shared Space</h2>
                    <p className="shared-space-subtitle">(CO Work Space)</p>

                    <p className="shared-space-desc">
                        Rent as many desks as you need in a dynamic, shared office space.
                        Business Address and storage options included.
                    </p>

                    {/* Features */}
                    <ul className="shared-features-list">
                        {features.map((feature, index) => (
                            <li key={index} className="shared-feature-item">
                                <span className="shared-feature-dot" />
                                {feature}
                            </li>
                        ))}
                    </ul>


                    <hr className="shared-divider" />


                    <div className="shared-price">

                        <svg viewBox="0 0 24 24">
                            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                            <line x1="7" y1="7" x2="7.01" y2="7" />
                        </svg>
                        Price Starting From: <strong>1250 EGP</strong>
                    </div>

                    {/* Buttons */}
                    <div className="shared-btn-group btn-group">
                        <Button text="View Products" />

                        <ButtonSecondary text="Book Now" />
                    </div>
                </div>


                <div className="shared-space-right">
                    <div className="shared-img-card">
                        <Image
                            src="/assets/shared.jpg"
                            alt="Shared co-working space"
                            width={700}
                            height={420}
                            style={{ width: '100%', height: '420px', objectFit: 'cover' }}
                        />
                    </div>
                </div>

            </section>
        </>
    );
};

export default SharedSpace;