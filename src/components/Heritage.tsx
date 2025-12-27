'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { timeline } from '@/data/boutiques';

const Heritage = () => {
    const [activeYear, setActiveYear] = useState(0);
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

    return (
        <section ref={sectionRef} className="section-padding bg-navy-800 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4af37' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }} />
            </div>

            <div className="container-luxury relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    {/* Left Content */}
                    <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
                        <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                            Our Legacy
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl text-ivory mt-4 mb-6">
                            150 Years of
                            <br />
                            <span className="text-gold-gradient">Swiss Excellence</span>
                        </h2>
                        <div className="divider-gold mb-8" />

                        <p className="text-ivory/70 text-lg leading-relaxed mb-6">
                            Since 1875, Chronos Elite has been at the forefront of horological innovation.
                            Our master watchmakers continue the tradition of creating timepieces that
                            transcend generations, combining centuries-old craftsmanship with cutting-edge precision.
                        </p>

                        <p className="text-ivory/60 leading-relaxed mb-8">
                            Every Chronos Elite watch is born in our Swiss manufacture, where over 200
                            artisans dedicate themselves to the pursuit of perfection. From the first
                            sketch to the final polish, each timepiece undergoes more than 800 hours
                            of meticulous work.
                        </p>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-8 mb-10">
                            <div className="text-center">
                                <p className="text-4xl font-display text-gold mb-2">150+</p>
                                <p className="text-ivory/60 text-sm">Years of Heritage</p>
                            </div>
                            <div className="text-center">
                                <p className="text-4xl font-display text-gold mb-2">200+</p>
                                <p className="text-ivory/60 text-sm">Master Artisans</p>
                            </div>
                            <div className="text-center">
                                <p className="text-4xl font-display text-gold mb-2">45</p>
                                <p className="text-ivory/60 text-sm">Patents Held</p>
                            </div>
                        </div>

                        <Link href="/heritage" className="btn-secondary inline-flex items-center gap-2 group">
                            <span>Explore Our Journey</span>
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

                    {/* Right - Timeline */}
                    <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
                        <div className="relative">
                            {/* Timeline Line */}
                            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-gold via-gold/50 to-transparent" />

                            {/* Timeline Events */}
                            <div className="space-y-8 pl-8">
                                {timeline.slice(0, 5).map((event, index) => (
                                    <div
                                        key={event.year}
                                        className={`relative cursor-pointer transition-all duration-300 ${activeYear === index ? 'opacity-100' : 'opacity-60 hover:opacity-80'
                                            }`}
                                        onClick={() => setActiveYear(index)}
                                    >
                                        {/* Timeline Dot */}
                                        <div className={`absolute -left-8 top-0 w-4 h-4 rounded-full border-2 transition-all duration-300 ${activeYear === index
                                                ? 'bg-gold border-gold scale-125'
                                                : 'bg-navy-800 border-gold/50'
                                            }`}>
                                            {activeYear === index && (
                                                <div className="absolute inset-0 rounded-full bg-gold animate-ping opacity-50" />
                                            )}
                                        </div>

                                        {/* Content */}
                                        <div className={`glass p-6 transition-all duration-300 ${activeYear === index ? 'border-gold/30' : 'border-transparent'
                                            }`}>
                                            <p className="text-gold font-display text-2xl mb-2">{event.year}</p>
                                            <h4 className="text-ivory font-display text-lg mb-2">{event.title}</h4>
                                            <p className={`text-ivory/60 text-sm leading-relaxed transition-all duration-300 ${activeYear === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                                                }`}>
                                                {event.description}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* View More Link */}
                            <div className="pl-8 mt-6">
                                <Link
                                    href="/heritage#timeline"
                                    className="text-gold text-sm tracking-wider hover:text-gold-light transition-colors duration-300"
                                >
                                    View Complete Timeline →
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Heritage;
