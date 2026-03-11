// components/ProductCard.tsx
import React from 'react';
import Image from 'next/image';
import { FaStar, FaUser, FaCalendarAlt, FaShareAlt, FaHeart, FaArrowRight } from 'react-icons/fa';
import '../../../styles/ProductCard.css';

export interface ProductCardProps {
    image: string;
    available: boolean;
    type: string;
    rating: number;
    reviewCount: number;
    title: string;
    description: string;
    capacity: number;
    isOpen: boolean;
    pricePerHour: number;
    currency?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
    image,
    available,
    type,
    rating,
    reviewCount,
    title,
    description,
    capacity,
    isOpen,
    pricePerHour,
    currency = 'SAR',
}) => {
    return (
        <div className="product-card">
            <div className="card-image-wrapper">
                <Image
                    src={image}
                    alt={title}
                    width={400}
                    height={200}
                    style={{ width: '100%', height: '200px', objectFit: 'cover' }}
                />

                <span className={`card-ribbon ${available ? 'available' : 'not-available'}`}>
                    {available ? 'Available' : 'Not Available'}
                </span>

                <div className="card-actions">
                    <button className="card-action-btn share" aria-label="Share">
                        <FaShareAlt />
                    </button>
                    <button className="card-action-btn wish" aria-label="Wishlist">
                        <FaHeart />
                    </button>
                </div>
            </div>

            <div className="card-body">
                <div className="card-meta">
                    <span className="card-type-tag">{type}</span>
                    <span className="card-rating">
                        <FaStar className="star" /> {rating} ({reviewCount} Review)
                    </span>
                </div>

                <h3 className="card-title">{title}</h3>
                <p className="card-desc">{description}</p>

                <div className="card-info">
                    <div className="card-info-row">
                        <FaUser style={{ stroke: 'var(--color-text-secondary)', fill: 'none' }} /> {capacity} Per
                    </div>

                    <div className={`card-info-row ${isOpen ? 'open' : 'closed'}`}>
                        <FaCalendarAlt /> {isOpen ? 'Open' : 'Closed'}
                    </div>
                </div>

                <hr className="card-divider" />

                <div className="card-footer">
                    <span className="card-price">
                        Starts From : <strong>{pricePerHour}{currency}</strong> /HOUR
                    </span>
                    <span className="card-arrow">
                        <FaArrowRight />
                    </span>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;