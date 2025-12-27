'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { products } from '@/data/products';

interface ProductPageProps {
    params: { id: string };
}

export default function ProductPage({ params }: ProductPageProps) {
    const product = products.find((p) => p.id === params.id);
    const [selectedImage, setSelectedImage] = useState(0);
    const [isWishlisted, setIsWishlisted] = useState(false);

    if (!product) {
        notFound();
    }

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const relatedProducts = products
        .filter((p) => p.collection === product.collection && p.id !== product.id)
        .slice(0, 3);

    return (
        <>
            {/* Breadcrumb */}
            <div className="bg-navy-900 pt-24 pb-4 border-b border-gold/10">
                <div className="container-luxury px-6 lg:px-12">
                    <nav className="flex items-center gap-2 text-sm text-ivory/60">
                        <Link href="/" className="hover:text-gold transition-colors">Home</Link>
                        <span>/</span>
                        <Link href="/collections" className="hover:text-gold transition-colors">Collections</Link>
                        <span>/</span>
                        <Link
                            href={`/collections?category=${product.collection.toLowerCase().replace(/\s+/g, '-')}`}
                            className="hover:text-gold transition-colors"
                        >
                            {product.collection}
                        </Link>
                        <span>/</span>
                        <span className="text-gold">{product.name}</span>
                    </nav>
                </div>
            </div>

            {/* Product Section */}
            <section className="section-padding bg-navy-900">
                <div className="container-luxury">
                    <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
                        {/* Images */}
                        <div className="space-y-4">
                            {/* Main Image */}
                            <div className="relative aspect-square bg-navy-800 overflow-hidden group">
                                <Image
                                    src={product.images[selectedImage]}
                                    alt={product.name}
                                    fill
                                    className="object-contain p-8 transition-transform duration-700 group-hover:scale-110"
                                    priority
                                />

                                {/* Badges */}
                                <div className="absolute top-6 left-6 flex flex-col gap-2">
                                    {product.isNew && (
                                        <span className="px-4 py-2 bg-gold text-navy-900 text-xs font-semibold tracking-wider uppercase">
                                            New
                                        </span>
                                    )}
                                    {product.isLimitedEdition && (
                                        <span className="px-4 py-2 bg-navy-900 border border-gold text-gold text-xs font-semibold tracking-wider uppercase">
                                            Limited Edition
                                        </span>
                                    )}
                                </div>

                                {/* 360 View Button */}
                                <button className="absolute bottom-6 right-6 glass px-4 py-2 flex items-center gap-2 text-ivory text-sm hover:text-gold transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                    360° View
                                </button>
                            </div>

                            {/* Thumbnails */}
                            <div className="flex gap-4">
                                {product.images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        className={`relative w-24 h-24 bg-navy-800 overflow-hidden transition-all duration-300 ${selectedImage === index
                                                ? 'ring-2 ring-gold'
                                                : 'opacity-60 hover:opacity-100'
                                            }`}
                                    >
                                        <Image
                                            src={image}
                                            alt={`${product.name} view ${index + 1}`}
                                            fill
                                            className="object-contain p-2"
                                        />
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Product Info */}
                        <div>
                            <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                                {product.collection}
                            </span>
                            <h1 className="font-display text-4xl md:text-5xl text-ivory mt-2 mb-4">
                                {product.name}
                            </h1>
                            <p className="text-3xl text-gold font-display mb-6">
                                {formatPrice(product.price)}
                            </p>

                            <div className="divider-gold mb-8" />

                            <p className="text-ivory/70 text-lg leading-relaxed mb-8">
                                {product.description}
                            </p>

                            {/* Actions */}
                            <div className="flex flex-col sm:flex-row gap-4 mb-10">
                                <Link href="/boutiques" className="btn-primary flex-1 text-center">
                                    Book Appointment
                                </Link>
                                <button
                                    onClick={() => setIsWishlisted(!isWishlisted)}
                                    className={`btn-secondary flex items-center justify-center gap-2 ${isWishlisted ? 'bg-gold text-navy-900' : ''
                                        }`}
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5"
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
                                    {isWishlisted ? 'In Wishlist' : 'Add to Wishlist'}
                                </button>
                            </div>

                            {/* Features */}
                            <div className="space-y-4 mb-10">
                                <h3 className="text-gold font-display text-lg">Key Features</h3>
                                <ul className="space-y-2">
                                    {product.features.map((feature, index) => (
                                        <li key={index} className="flex items-center gap-3 text-ivory/70">
                                            <svg className="w-5 h-5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Specifications */}
                            <div className="glass p-6">
                                <h3 className="text-gold font-display text-lg mb-4">Technical Specifications</h3>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <p className="text-ivory/50 mb-1">Movement</p>
                                        <p className="text-ivory">{product.specifications.movement}</p>
                                    </div>
                                    <div>
                                        <p className="text-ivory/50 mb-1">Case</p>
                                        <p className="text-ivory">{product.specifications.case}</p>
                                    </div>
                                    <div>
                                        <p className="text-ivory/50 mb-1">Diameter</p>
                                        <p className="text-ivory">{product.specifications.caseDiameter}</p>
                                    </div>
                                    <div>
                                        <p className="text-ivory/50 mb-1">Thickness</p>
                                        <p className="text-ivory">{product.specifications.caseThickness}</p>
                                    </div>
                                    <div>
                                        <p className="text-ivory/50 mb-1">Crystal</p>
                                        <p className="text-ivory">{product.specifications.crystal}</p>
                                    </div>
                                    <div>
                                        <p className="text-ivory/50 mb-1">Water Resistance</p>
                                        <p className="text-ivory">{product.specifications.waterResistance}</p>
                                    </div>
                                    <div>
                                        <p className="text-ivory/50 mb-1">Bracelet</p>
                                        <p className="text-ivory">{product.specifications.bracelet}</p>
                                    </div>
                                    <div>
                                        <p className="text-ivory/50 mb-1">Dial</p>
                                        <p className="text-ivory">{product.specifications.dial}</p>
                                    </div>
                                </div>

                                <div className="mt-6 pt-6 border-t border-gold/10">
                                    <p className="text-ivory/50 mb-2 text-sm">Functions</p>
                                    <div className="flex flex-wrap gap-2">
                                        {product.specifications.functions.map((func, index) => (
                                            <span key={index} className="px-3 py-1 bg-navy-800 text-ivory text-xs tracking-wider">
                                                {func}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <section className="section-padding bg-navy-800">
                    <div className="container-luxury">
                        <div className="text-center mb-12">
                            <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                                You May Also Like
                            </span>
                            <h2 className="font-display text-3xl md:text-4xl text-ivory mt-4">
                                Related <span className="text-gold-gradient">Timepieces</span>
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {relatedProducts.map((relatedProduct) => (
                                <Link
                                    key={relatedProduct.id}
                                    href={`/collections/${relatedProduct.id}`}
                                    className="group"
                                >
                                    <div className="relative bg-navy-900 overflow-hidden">
                                        <div className="relative aspect-square overflow-hidden">
                                            <Image
                                                src={relatedProduct.images[0]}
                                                alt={relatedProduct.name}
                                                fill
                                                className="object-contain p-8 transition-transform duration-700 group-hover:scale-105"
                                            />
                                        </div>
                                        <div className="p-6">
                                            <p className="text-gold text-xs tracking-widest uppercase mb-2">
                                                {relatedProduct.collection}
                                            </p>
                                            <h3 className="font-display text-xl text-ivory group-hover:text-gold transition-colors">
                                                {relatedProduct.name}
                                            </h3>
                                            <p className="text-gold font-display text-lg mt-2">
                                                {formatPrice(relatedProduct.price)}
                                            </p>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </>
    );
}
