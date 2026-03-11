import React from 'react';
import "../../../styles/Content.css";
import Image from 'next/image';
import Button from '@/components/Shared/Buttons/Button';
import ButtonSecondary from '@/components/Shared/Buttons/ButttonsSecondary';
import { DM_Sans } from "next/font/google";
const dmSans = DM_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
    variable: "--font-dm-sans",
});
const ContentSection = () => {
    return (
        <section className="content-section">

            {/* ===== LEFT: Text Content ===== */}
            <div className={`content-left ${dmSans.className}`}>
                <h2>About Chair Location</h2>

                <p>
                    "Chair location" is a website where you can search, find and reserve co-working space,
                    including co-working offices, private offices, meeting rooms, and virtual offices near you.
                    It shows the features and amenities this space can provide. Professionals and businesses
                    can then compare all available co-working spaces to find one with the services and
                    facilities that best suit their requirements.
                </p>

                <h3 className="why-title">Why Chair Location</h3>

                <ul className="features-list">
                    <li className="feature-item">
                        <span className="feature-icon">
                            {/* Location Pin Icon */}
                            <svg viewBox="0 0 24 24">
                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                                <circle cx="12" cy="9" r="2.5" />
                            </svg>
                        </span>
                        <span className="feature-text">More Than (4652) Location</span>
                    </li>

                    <li className="feature-item">
                        <span className="feature-icon">
                            {/* Amenities / Person Icon */}
                            <svg viewBox="0 0 24 24">
                                <circle cx="12" cy="7" r="3" />
                                <path d="M5.5 21v-2a5.5 5.5 0 0 1 11 0v2" />
                                <line x1="17" y1="11" x2="22" y2="11" />
                                <line x1="17" y1="14" x2="22" y2="14" />
                            </svg>
                        </span>
                        <span className="feature-text">We Offer All Amenities in Our All Location</span>
                    </li>

                    <li className="feature-item">
                        <span className="feature-icon">
                            {/* 24/7 Clock Icon */}
                            <svg viewBox="0 0 24 24">
                                <circle cx="12" cy="12" r="9" />
                                <polyline points="12 6 12 12 16 14" />
                            </svg>
                        </span>
                        <span className="feature-text">All Kinda Of Supports 24/7</span>
                    </li>
                </ul>

                <div className="btn-group">
                    <Button text="View Products" />

                    <ButtonSecondary text="Book Now" />
                </div>
            </div>


            <div className="content-right">
                <div className="img-card">
                    <Image
                        src="/assets/body1.jpg"
                        alt="Professionals working on laptops"
                        width={800}
                        height={195}
                        style={{ width: '100%', height: '195px', objectFit: 'cover' }}
                    />
                </div>
                <div className="img-card">
                    <Image
                        src="/assets/body2.jpg"
                        alt="Modern open co-working office"
                        width={800}
                        height={195}
                        style={{ width: '100%', height: '195px', objectFit: 'cover' }}
                    />
                </div>
                <div className="img-card">
                    <Image
                        src="/assets/body3.jpg"
                        alt="Professionals working on laptops"
                        width={800}
                        height={195}
                        style={{ width: '100%', height: '195px', objectFit: 'cover' }}
                    />
                </div>
            </div>

        </section>
    );
};

export default ContentSection;