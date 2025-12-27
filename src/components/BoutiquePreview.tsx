'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { boutiques } from '@/data/boutiques';

const BoutiquePreview = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    const featuredBoutiques = boutiques.slice(0, 4);

    return (
        <section ref={sectionRef} className="section-padding bg-ivory-warm relative overflow-hidden">
            <div className="container-luxury">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <span className="text-gold-dark text-xs tracking-[0.3em] uppercase font-light">
                        Visit Us
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-navy-900 mt-4 mb-6">
                        Our <span className="text-gold-gradient">Boutiques</span>
                    </h2>
                    <div className="divider-gold mx-auto" />
                    <p className="text-navy-700/70 max-w-2xl mx-auto mt-6 text-lg">
                        Experience Chronos Elite in person at our exclusive boutiques worldwide.
                        Book a private consultation with our expert horologists.
                    </p>
                </div>

                {/* Boutiques Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {featuredBoutiques.map((boutique, index) => (
                        <div
                            key={boutique.id}
                            className={`group relative overflow-hidden transition-all duration-700 ${isVisible
                                    ? 'opacity-100 translate-y-0'
                                    : 'opacity-0 translate-y-10'
                                }`}
                            style={{ transitionDelay: `${index * 150}ms` }}
                        >
                            <div className="relative aspect-[4/5] overflow-hidden">
                                <Image
                                    src={boutique.image}
                                    alt={boutique.name}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/40 to-transparent" />

                                {/* Content */}
                                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                                    <h3 className="font-display text-xl text-ivory mb-1">
                                        {boutique.city}
                                    </h3>
                                    <p className="text-ivory/70 text-sm mb-4">
                                        {boutique.country}
                                    </p>

                                    {/* Address - Shows on hover */}
                                    <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                                        <p className="text-ivory/60 text-xs mb-3">
                                            {boutique.address}
                                        </p>
                                        <p className="text-gold text-xs">
                                            {boutique.hours.weekdays}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* CTA Section */}
                <div className="mt-16 text-center">
                    <div className="inline-flex flex-col sm:flex-row gap-4">
                        <Link href="/boutiques" className="btn-primary bg-navy-900 hover:bg-navy-800">
                            Find a Boutique
                        </Link>
                        <Link href="/boutiques#appointment" className="btn-secondary border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-ivory">
                            Book Appointment
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BoutiquePreview;
