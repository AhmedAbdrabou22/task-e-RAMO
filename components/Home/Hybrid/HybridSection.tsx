import React from 'react';
import Image from 'next/image';
import '../../../styles/Hyprid.css';

const images = [
    { src: '/assets/grid1.jpg', alt: 'Modern co-working office with bookshelves' },
    { src: '/assets/grid2.jpg', alt: 'Bright open workspace with plants' },
    { src: '/assets/grid.jpg', alt: 'Spacious open-plan office' },
];

const HybridSection = () => {
    return (
        <section className="hybrid-section">

            {/* Header */}
            <div className="hybrid-header">
                <h2>Hybrid working can work for you</h2>
                <p>
                    Hybrid working offers you the freedom to work closer to clients,
                    colleagues or home. It&apos;s also greener and more cost-effective.
                    With over 4,000 locations globally, nobody is better placed than
                    Chair Location to help you make the best of it.
                </p>
            </div>

            {/* Images Grid */}
            <div className="hybrid-images-grid">
                {images.map((img, index) => (
                    <div key={index} className="hybrid-img-card">
                        <Image
                            src={img.src}
                            alt={img.alt}
                            width={600}
                            height={450}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </div>
                ))}
            </div>

        </section>
    );
};

export default HybridSection;