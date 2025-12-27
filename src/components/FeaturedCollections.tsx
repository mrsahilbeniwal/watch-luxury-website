'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { collections } from '@/data/products';

const FeaturedCollections = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section className="section-padding bg-navy-900 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent" />

            <div className="container-luxury relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                        Discover Excellence
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ivory mt-4 mb-6">
                        Our <span className="text-gold-gradient">Collections</span>
                    </h2>
                    <div className="divider-gold mx-auto" />
                    <p className="text-ivory/60 max-w-2xl mx-auto mt-6 text-lg">
                        Each collection represents a different facet of horological excellence,
                        from timeless classics to modern complications.
                    </p>
                </div>

                {/* Collections Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {collections.map((collection, index) => (
                        <Link
                            key={collection.id}
                            href={`/collections?category=${collection.slug}`}
                            className="group featured-card relative overflow-hidden"
                            onMouseEnter={() => setActiveIndex(index)}
                        >
                            {/* Card Container */}
                            <div className="relative aspect-[3/4] overflow-hidden bg-navy-800">
                                {/* Image */}
                                <Image
                                    src={collection.image}
                                    alt={collection.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

                                {/* Content */}
                                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                    {/* Collection Number */}
                                    <span className="text-gold/50 text-6xl font-display font-bold absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                                        0{index + 1}
                                    </span>

                                    {/* Title */}
                                    <h3 className="font-display text-2xl text-ivory mb-2 transform group-hover:-translate-y-2 transition-transform duration-500">
                                        {collection.name}
                                    </h3>

                                    {/* Description */}
                                    <p className="text-ivory/60 text-sm mb-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                        {collection.description}
                                    </p>

                                    {/* Product Count & Arrow */}
                                    <div className="flex items-center justify-between">
                                        <span className="text-gold text-xs tracking-wider">
                                            {collection.productCount} Timepieces
                                        </span>
                                        <div className="w-8 h-8 rounded-full border border-gold/30 flex items-center justify-center group-hover:bg-gold group-hover:border-gold transition-all duration-300">
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className="h-4 w-4 text-gold group-hover:text-navy-900 transform group-hover:translate-x-0.5 transition-all duration-300"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                                                />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                {/* Shine Effect */}
                                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                                </div>
                            </div>

                            {/* Bottom Border Animation */}
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                        </Link>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center mt-12">
                    <Link href="/collections" className="btn-secondary inline-flex items-center gap-2 group">
                        <span>View All Collections</span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-300"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 8l4 4m0 0l-4 4m4-4H3"
                            />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default FeaturedCollections;
