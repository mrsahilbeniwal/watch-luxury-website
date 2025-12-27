'use client';

import Image from 'next/image';
import Link from 'next/link';
import { products } from '@/data/products';

const FeaturedProducts = () => {
    const featuredProducts = products.slice(0, 3);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <section className="section-padding bg-navy-900 relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/5 rounded-full blur-3xl" />

            <div className="container-luxury relative z-10">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                        Masterpieces
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-ivory mt-4 mb-6">
                        Featured <span className="text-gold-gradient">Timepieces</span>
                    </h2>
                    <div className="divider-gold mx-auto" />
                </div>

                {/* Featured Products Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {featuredProducts.map((product, index) => (
                        <Link
                            key={product.id}
                            href={`/collections/${product.id}`}
                            className="group relative"
                        >
                            <div className="relative bg-navy-800 p-8 transition-all duration-500 hover:shadow-luxury-gold">
                                {/* Badge */}
                                {(product.isNew || product.isLimitedEdition) && (
                                    <div className="absolute top-6 left-6 z-10">
                                        <span className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase ${product.isLimitedEdition
                                                ? 'bg-navy-900 border border-gold text-gold'
                                                : 'bg-gold text-navy-900'
                                            }`}>
                                            {product.isLimitedEdition ? 'Limited Edition' : 'New'}
                                        </span>
                                    </div>
                                )}

                                {/* Image */}
                                <div className="relative aspect-square mb-8 overflow-hidden">
                                    <Image
                                        src={product.images[0]}
                                        alt={product.name}
                                        fill
                                        className="object-contain transition-transform duration-700 group-hover:scale-105 watch-shadow"
                                    />
                                </div>

                                {/* Content */}
                                <div className="text-center">
                                    <p className="text-gold text-xs tracking-widest uppercase mb-3">
                                        {product.collection}
                                    </p>
                                    <h3 className="font-display text-2xl text-ivory mb-3 group-hover:text-gold transition-colors duration-300">
                                        {product.name}
                                    </h3>
                                    <p className="text-ivory/60 text-sm mb-4 line-clamp-2">
                                        {product.shortDescription}
                                    </p>
                                    <p className="text-gold font-display text-xl mb-6">
                                        {formatPrice(product.price)}
                                    </p>

                                    {/* Key Specs */}
                                    <div className="flex justify-center gap-6 text-xs text-ivory/50 border-t border-gold/10 pt-6">
                                        <div>
                                            <p className="text-gold mb-1">Movement</p>
                                            <p>{product.specifications.movement.split(',')[0]}</p>
                                        </div>
                                        <div>
                                            <p className="text-gold mb-1">Case</p>
                                            <p>{product.specifications.caseDiameter}</p>
                                        </div>
                                        <div>
                                            <p className="text-gold mb-1">Water</p>
                                            <p>{product.specifications.waterResistance}</p>
                                        </div>
                                    </div>
                                </div>

                                {/* Hover Overlay */}
                                <div className="absolute inset-0 border border-gold/0 group-hover:border-gold/30 transition-all duration-500 pointer-events-none" />
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View All Button */}
                <div className="text-center mt-12">
                    <Link href="/collections" className="btn-primary inline-flex items-center gap-2 group">
                        <span>Discover All Timepieces</span>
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
        </section>
    );
};

export default FeaturedProducts;
