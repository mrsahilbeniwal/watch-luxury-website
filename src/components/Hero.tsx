'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Hero = () => {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    return (
        <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=1920&q=80"
                    alt="Luxury Swiss Watch"
                    fill
                    className="object-cover object-center"
                    priority
                    quality={90}
                />
                {/* Overlay Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/70 to-navy-900/50" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-navy-900/30" />
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-1/4 right-10 w-72 h-72 bg-gold/5 rounded-full blur-3xl animate-pulse-gold" />
            <div className="absolute bottom-1/4 left-10 w-96 h-96 bg-gold/5 rounded-full blur-3xl animate-pulse-gold delay-1000" />

            {/* Content */}
            <div className="relative z-10 container-luxury px-6 lg:px-12">
                <div className="max-w-3xl">
                    {/* Badge */}
                    <div
                        className={`inline-flex items-center gap-3 mb-8 transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                            }`}
                    >
                        <div className="w-12 h-px bg-gradient-to-r from-transparent to-gold" />
                        <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                            Swiss Excellence Since 1875
                        </span>
                    </div>

                    {/* Main Heading */}
                    <h1
                        className={`font-display text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-ivory leading-[1.1] mb-6 transition-all duration-1000 delay-200 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                            }`}
                    >
                        Time is an
                        <br />
                        <span className="text-gold-gradient">Art Form</span>
                    </h1>

                    {/* Subtitle */}
                    <p
                        className={`text-ivory/70 text-lg md:text-xl max-w-xl leading-relaxed mb-10 transition-all duration-1000 delay-400 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                            }`}
                    >
                        Discover the pinnacle of horological craftsmanship. Each Chronos Elite timepiece
                        represents generations of Swiss mastery, designed for those who appreciate
                        the extraordinary.
                    </p>

                    {/* CTA Buttons */}
                    <div
                        className={`flex flex-col sm:flex-row gap-4 transition-all duration-1000 delay-600 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                            }`}
                    >
                        <Link href="/collections" className="btn-primary group">
                            <span>Explore Collections</span>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="h-4 w-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300"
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
                        <Link href="/heritage" className="btn-secondary">
                            Our Heritage
                        </Link>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div
                className={`absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-all duration-1000 delay-1000 ${isLoaded ? 'opacity-100' : 'opacity-0'
                    }`}
            >
                <span className="text-ivory/50 text-xs tracking-widest uppercase">Discover</span>
                <div className="w-6 h-10 border border-gold/30 rounded-full flex justify-center pt-2">
                    <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" />
                </div>
            </div>

            {/* Featured Watch Badge */}
            <div
                className={`hidden lg:block absolute right-12 xl:right-24 top-1/2 -translate-y-1/2 transition-all duration-1000 delay-800 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'
                    }`}
            >
                <div className="relative">
                    <div className="w-[300px] h-[300px] xl:w-[400px] xl:h-[400px] rounded-full border border-gold/20 flex items-center justify-center animate-float">
                        <div className="w-[280px] h-[280px] xl:w-[380px] xl:h-[380px] rounded-full border border-gold/10 flex items-center justify-center">
                            <Image
                                src="https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80"
                                alt="Heritage Chronograph"
                                width={320}
                                height={320}
                                className="rounded-full object-cover watch-shadow"
                            />
                        </div>
                    </div>
                    {/* Watch Info */}
                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass px-6 py-3 text-center whitespace-nowrap">
                        <p className="text-xs text-gold tracking-wider uppercase mb-1">New Arrival</p>
                        <p className="text-ivory font-display text-sm">Heritage Chronograph 1875</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
