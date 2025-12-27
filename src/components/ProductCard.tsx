'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types';

interface ProductCardProps {
    product: Product;
    index?: number;
}

const ProductCard = ({ product, index = 0 }: ProductCardProps) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isWishlisted, setIsWishlisted] = useState(false);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0,
        }).format(price);
    };

    return (
        <div
            className="group relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{ animationDelay: `${index * 100}ms` }}
        >
            {/* Card Container */}
            <div className="relative bg-navy-800 overflow-hidden transition-all duration-500 group-hover:shadow-luxury-gold">
                {/* Image Container */}
                <div className="relative aspect-square overflow-hidden">
                    <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Secondary Image on Hover */}
                    {product.images[1] && (
                        <Image
                            src={product.images[1]}
                            alt={`${product.name} alternate view`}
                            fill
                            className={`object-cover transition-all duration-700 ${isHovered ? 'opacity-100' : 'opacity-0'
                                }`}
                        />
                    )}

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                        {product.isNew && (
                            <span className="px-3 py-1 bg-gold text-navy-900 text-xs font-semibold tracking-wider uppercase">
                                New
                            </span>
                        )}
                        {product.isLimitedEdition && (
                            <span className="px-3 py-1 bg-navy-900/90 border border-gold text-gold text-xs font-semibold tracking-wider uppercase">
                                Limited Edition
                            </span>
                        )}
                    </div>

                    {/* Wishlist Button */}
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            setIsWishlisted(!isWishlisted);
                        }}
                        className="absolute top-4 right-4 w-10 h-10 rounded-full bg-navy-900/80 backdrop-blur-sm flex items-center justify-center 
                     opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gold hover:text-navy-900"
                        aria-label="Add to wishlist"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className={`h-5 w-5 transition-colors duration-300 ${isWishlisted ? 'fill-gold text-gold' : 'text-ivory'
                                }`}
                            fill={isWishlisted ? 'currentColor' : 'none'}
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                            />
                        </svg>
                    </button>

                    {/* Quick View Button */}
                    <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                        <Link
                            href={`/collections/${product.id}`}
                            className="w-full btn-primary text-center text-xs py-3"
                        >
                            View Details
                        </Link>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6">
                    {/* Collection */}
                    <p className="text-gold/80 text-xs tracking-widest uppercase mb-2">
                        {product.collection}
                    </p>

                    {/* Name */}
                    <h3 className="font-display text-xl text-ivory mb-2 group-hover:text-gold transition-colors duration-300">
                        {product.name}
                    </h3>

                    {/* Short Description */}
                    <p className="text-ivory/60 text-sm mb-4 line-clamp-2">
                        {product.shortDescription}
                    </p>

                    {/* Price & Action */}
                    <div className="flex items-center justify-between">
                        <p className="text-gold font-display text-xl">
                            {formatPrice(product.price)}
                        </p>
                        <Link
                            href={`/collections/${product.id}`}
                            className="text-ivory/60 text-sm flex items-center gap-1 group-hover:text-gold transition-colors duration-300"
                        >
                            <span>Explore</span>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </Link>
                    </div>
                </div>

                {/* Bottom Border Animation */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </div>
        </div>
    );
};

export default ProductCard;
