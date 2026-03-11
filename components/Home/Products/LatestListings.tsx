import React from 'react';
import ProductCard, { ProductCardProps } from './ProductCard';
import "../../../styles/LatestListings.css";
import Header from '@/components/Shared/Header';
const listings: ProductCardProps[] = [
    {
        image: '/assets/product.jpg',
        available: true,
        type: 'Shared Area',
        rating: 4.9,
        reviewCount: 162,
        title: 'Spot Co-Working Space',
        description:
            'Chair location is a website where you can search, find and reserve co-working space, including co-working',
        capacity: 12,
        isOpen: true,
        pricePerHour: 20,
        currency: 'SAR',
    },
    {
        image: '/assets/product.jpg',
        available: false,
        type: 'Meeting Room',
        rating: 4.9,
        reviewCount: 162,
        title: 'Spot Co-Working Space',
        description:
            'Chair location is a website where you can search, find and reserve co-working space, including co-working',
        capacity: 12,
        isOpen: false,
        pricePerHour: 20,
        currency: 'SAR',
    },
    {
        image: '/assets/product.jpg',
        available: true,
        type: 'Private Office',
        rating: 4.9,
        reviewCount: 162,
        title: 'Spot Co-Working Space',
        description:
            'Chair location is a website where you can search, find and reserve co-working space, including co-working',
        capacity: 12,
        isOpen: false,
        pricePerHour: 20,
        currency: 'SAR',
    },
    {
        image: '/assets/product.jpg',
        available: true,
        type: 'Meeting Room',
        rating: 4.9,
        reviewCount: 162,
        title: 'Spot Co-Working Space',
        description:
            'Chair location is a website where you can search, find and reserve co-working space, including co-working',
        capacity: 12,
        isOpen: false,
        pricePerHour: 20,
        currency: 'SAR',
    },
];

const LatestListings = () => {
    return (
        <section className="latest-listings">

            <Header
                title="Latest Listings"
                description="Check our latest listings"
            />
            {/* Cards Grid */}
            <div className="listings-grid">
                {listings.map((item, index) => (
                    <ProductCard key={index} {...item} />
                ))}
            </div>

        </section>
    );
};

export default LatestListings;