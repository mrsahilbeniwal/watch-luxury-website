'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { products, collections, movementTypes, materials, priceRanges } from '@/data/products';

export default function CollectionsPage() {
    const [selectedCollection, setSelectedCollection] = useState<string>('all');
    const [selectedMovement, setSelectedMovement] = useState<string>('all');
    const [selectedMaterial, setSelectedMaterial] = useState<string>('all');
    const [selectedPriceRange, setSelectedPriceRange] = useState<string>('all');
    const [sortBy, setSortBy] = useState<string>('featured');

    const filteredProducts = useMemo(() => {
        let filtered = [...products];

        if (selectedCollection !== 'all') {
            filtered = filtered.filter(p =>
                p.collection.toLowerCase().replace(/\s+/g, '-') === selectedCollection
            );
        }

        if (selectedMovement !== 'all') {
            filtered = filtered.filter(p =>
                p.specifications.movement.toLowerCase().includes(selectedMovement.toLowerCase())
            );
        }

        if (selectedMaterial !== 'all') {
            filtered = filtered.filter(p =>
                p.materials.some(m => m.toLowerCase().includes(selectedMaterial.toLowerCase()))
            );
        }

        if (selectedPriceRange !== 'all') {
            const range = priceRanges.find(r => r.label === selectedPriceRange);
            if (range) {
                filtered = filtered.filter(p => p.price >= range.min && p.price < range.max);
            }
        }

        // Sort
        switch (sortBy) {
            case 'price-asc':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'name':
                filtered.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                // Featured - keep original order
                break;
        }

        return filtered;
    }, [selectedCollection, selectedMovement, selectedMaterial, selectedPriceRange, sortBy]);

    const clearFilters = () => {
        setSelectedCollection('all');
        setSelectedMovement('all');
        setSelectedMaterial('all');
        setSelectedPriceRange('all');
        setSortBy('featured');
    };

    const hasActiveFilters =
        selectedCollection !== 'all' ||
        selectedMovement !== 'all' ||
        selectedMaterial !== 'all' ||
        selectedPriceRange !== 'all';

    return (
        <>
            {/* Hero Banner */}
            <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=1920&q=80"
                    alt="Watch Collections"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/80 to-navy-900/70" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-navy-900/50" />

                <div className="relative z-10 text-center">
                    <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                        Discover Excellence
                    </span>
                    <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-ivory mt-4 mb-6">
                        Our <span className="text-gold-gradient">Collections</span>
                    </h1>
                    <div className="divider-gold mx-auto" />
                </div>
            </section>

            {/* Collections Bar */}
            <section className="sticky top-[72px] z-30 bg-navy-800/95 backdrop-blur-lg border-b border-gold/10">
                <div className="container-luxury px-6 lg:px-12">
                    <div className="flex items-center gap-8 py-4 overflow-x-auto scrollbar-hide">
                        <button
                            onClick={() => setSelectedCollection('all')}
                            className={`whitespace-nowrap text-sm tracking-wider uppercase transition-colors duration-300 ${selectedCollection === 'all'
                                    ? 'text-gold'
                                    : 'text-ivory/60 hover:text-ivory'
                                }`}
                        >
                            All Collections
                        </button>
                        {collections.map((collection) => (
                            <button
                                key={collection.id}
                                onClick={() => setSelectedCollection(collection.slug)}
                                className={`whitespace-nowrap text-sm tracking-wider uppercase transition-colors duration-300 ${selectedCollection === collection.slug
                                        ? 'text-gold'
                                        : 'text-ivory/60 hover:text-ivory'
                                    }`}
                            >
                                {collection.name}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="section-padding bg-navy-900">
                <div className="container-luxury">
                    <div className="flex flex-col lg:flex-row gap-12">
                        {/* Sidebar Filters */}
                        <aside className="lg:w-64 shrink-0">
                            <div className="sticky top-[150px]">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-gold font-display text-lg">Filters</h3>
                                    {hasActiveFilters && (
                                        <button
                                            onClick={clearFilters}
                                            className="text-ivory/60 text-sm hover:text-gold transition-colors duration-300"
                                        >
                                            Clear All
                                        </button>
                                    )}
                                </div>

                                {/* Movement Filter */}
                                <div className="mb-8">
                                    <h4 className="text-ivory text-sm tracking-wider uppercase mb-4">Movement</h4>
                                    <div className="space-y-3">
                                        {['all', ...movementTypes].map((movement) => (
                                            <label key={movement} className="flex items-center gap-3 cursor-pointer group">
                                                <div className={`w-4 h-4 border transition-all duration-300 ${selectedMovement === movement
                                                        ? 'border-gold bg-gold'
                                                        : 'border-ivory/30 group-hover:border-gold/50'
                                                    }`}>
                                                    {selectedMovement === movement && (
                                                        <svg className="w-4 h-4 text-navy-900" viewBox="0 0 16 16" fill="none">
                                                            <path d="M13 4L6 11L3 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    )}
                                                </div>
                                                <span className={`text-sm transition-colors duration-300 ${selectedMovement === movement ? 'text-gold' : 'text-ivory/60 group-hover:text-ivory'
                                                    }`}>
                                                    {movement === 'all' ? 'All Movements' : movement}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Material Filter */}
                                <div className="mb-8">
                                    <h4 className="text-ivory text-sm tracking-wider uppercase mb-4">Material</h4>
                                    <div className="space-y-3">
                                        {['all', ...materials].map((material) => (
                                            <label key={material} className="flex items-center gap-3 cursor-pointer group">
                                                <div className={`w-4 h-4 border transition-all duration-300 ${selectedMaterial === material
                                                        ? 'border-gold bg-gold'
                                                        : 'border-ivory/30 group-hover:border-gold/50'
                                                    }`}>
                                                    {selectedMaterial === material && (
                                                        <svg className="w-4 h-4 text-navy-900" viewBox="0 0 16 16" fill="none">
                                                            <path d="M13 4L6 11L3 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    )}
                                                </div>
                                                <span className={`text-sm transition-colors duration-300 ${selectedMaterial === material ? 'text-gold' : 'text-ivory/60 group-hover:text-ivory'
                                                    }`}>
                                                    {material === 'all' ? 'All Materials' : material}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Price Range Filter */}
                                <div className="mb-8">
                                    <h4 className="text-ivory text-sm tracking-wider uppercase mb-4">Price Range</h4>
                                    <div className="space-y-3">
                                        {['all', ...priceRanges.map(r => r.label)].map((range) => (
                                            <label key={range} className="flex items-center gap-3 cursor-pointer group">
                                                <div className={`w-4 h-4 border transition-all duration-300 ${selectedPriceRange === range
                                                        ? 'border-gold bg-gold'
                                                        : 'border-ivory/30 group-hover:border-gold/50'
                                                    }`}>
                                                    {selectedPriceRange === range && (
                                                        <svg className="w-4 h-4 text-navy-900" viewBox="0 0 16 16" fill="none">
                                                            <path d="M13 4L6 11L3 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        </svg>
                                                    )}
                                                </div>
                                                <span className={`text-sm transition-colors duration-300 ${selectedPriceRange === range ? 'text-gold' : 'text-ivory/60 group-hover:text-ivory'
                                                    }`}>
                                                    {range === 'all' ? 'All Prices' : range}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </aside>

                        {/* Products Grid */}
                        <div className="flex-1">
                            {/* Results Header */}
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
                                <p className="text-ivory/60">
                                    Showing <span className="text-gold">{filteredProducts.length}</span> timepieces
                                </p>
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="px-4 py-2 bg-navy-800 border border-gold/20 text-ivory text-sm 
                           focus:outline-none focus:border-gold/50 cursor-pointer"
                                >
                                    <option value="featured">Featured</option>
                                    <option value="price-asc">Price: Low to High</option>
                                    <option value="price-desc">Price: High to Low</option>
                                    <option value="name">Name: A to Z</option>
                                </select>
                            </div>

                            {/* Products */}
                            {filteredProducts.length > 0 ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
                                    {filteredProducts.map((product, index) => (
                                        <ProductCard key={product.id} product={product} index={index} />
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-20">
                                    <p className="text-ivory/60 text-lg mb-4">No timepieces match your criteria</p>
                                    <button
                                        onClick={clearFilters}
                                        className="btn-secondary"
                                    >
                                        Clear Filters
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
