'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { timeline } from '@/data/boutiques';

export default function HeritagePage() {
    const [activeTimeline, setActiveTimeline] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const timelineRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.1 }
        );
        if (timelineRef.current) observer.observe(timelineRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <>
            {/* Hero Section */}
            <section className="relative h-[70vh] min-h-[600px] flex items-center justify-center overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1495364141860-b0d03eccd065?w=1920&q=80"
                    alt="Swiss Watchmaking Heritage"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/80 to-navy-900/70" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-navy-900/50" />

                <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
                    <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                        Since 1875
                    </span>
                    <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-ivory mt-4 mb-6">
                        150 Years of <br />
                        <span className="text-gold-gradient">Swiss Excellence</span>
                    </h1>
                    <div className="divider-gold mx-auto" />
                    <p className="text-ivory/70 text-lg max-w-2xl mx-auto mt-6">
                        From a small atelier in Geneva to a global symbol of horological mastery,
                        discover the story of Chronos Elite.
                    </p>
                </div>
            </section>

            {/* Founder Story */}
            <section className="section-padding bg-navy-900">
                <div className="container-luxury">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <div className="aspect-[4/5] relative">
                                <div className="absolute inset-4 border border-gold/20" />
                                <Image
                                    src="https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=800&q=80"
                                    alt="Heinrich Chronos"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-8 -right-8 glass p-6 max-w-xs">
                                <p className="text-gold font-display text-lg italic">
                                    &ldquo;Excellence is not a destination, but a journey without end.&rdquo;
                                </p>
                                <p className="text-ivory/60 text-sm mt-2">— Heinrich Chronos, Founder</p>
                            </div>
                        </div>

                        <div>
                            <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                                The Beginning
                            </span>
                            <h2 className="font-display text-4xl md:text-5xl text-ivory mt-4 mb-6">
                                A Vision of <br />
                                <span className="text-gold-gradient">Perfection</span>
                            </h2>
                            <div className="divider-gold mb-8" />

                            <div className="space-y-6 text-ivory/70">
                                <p className="text-lg leading-relaxed">
                                    In 1875, Heinrich Chronos opened his watchmaking atelier on the shores of
                                    Lake Geneva. With nothing but a dream and unwavering dedication to
                                    craftsmanship, he began creating timepieces that would forever change the
                                    world of horology.
                                </p>
                                <p>
                                    His philosophy was simple yet revolutionary: every component, visible or
                                    hidden, must be finished to the same exceptional standard. This
                                    uncompromising approach to quality became the foundation of everything
                                    we create today.
                                </p>
                                <p>
                                    What started as a one-man workshop has grown into a manufacture of over
                                    500 artisans, yet the spirit of Heinrich Chronos lives on in every
                                    timepiece we create.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section ref={timelineRef} className="section-padding bg-navy-800" id="timeline">
                <div className="container-luxury">
                    <div className="text-center mb-16">
                        <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                            Through the Ages
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl text-ivory mt-4 mb-6">
                            Our <span className="text-gold-gradient">Journey</span>
                        </h2>
                        <div className="divider-gold mx-auto" />
                    </div>

                    {/* Timeline Navigation */}
                    <div className="flex justify-center gap-2 mb-12 overflow-x-auto pb-4 scrollbar-hide">
                        {timeline.map((event, index) => (
                            <button
                                key={event.year}
                                onClick={() => setActiveTimeline(index)}
                                className={`px-4 py-2 text-sm whitespace-nowrap transition-all duration-300 ${activeTimeline === index
                                        ? 'bg-gold text-navy-900'
                                        : 'bg-navy-900/50 text-ivory/60 hover:text-ivory'
                                    }`}
                            >
                                {event.year}
                            </button>
                        ))}
                    </div>

                    {/* Timeline Content */}
                    <div className="max-w-4xl mx-auto">
                        {timeline.map((event, index) => (
                            <div
                                key={event.year}
                                className={`transition-all duration-500 ${activeTimeline === index ? 'block animate-fade-in' : 'hidden'
                                    }`}
                            >
                                <div className="grid md:grid-cols-2 gap-12 items-center">
                                    {event.image && (
                                        <div className="relative aspect-video overflow-hidden">
                                            <Image
                                                src={event.image}
                                                alt={event.title}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    )}
                                    <div className={event.image ? '' : 'md:col-span-2 text-center'}>
                                        <p className="text-gold font-display text-6xl mb-4">{event.year}</p>
                                        <h3 className="font-display text-2xl text-ivory mb-4">{event.title}</h3>
                                        <p className="text-ivory/70 leading-relaxed">{event.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Craftsmanship */}
            <section className="section-padding bg-navy-900" id="craftsmanship">
                <div className="container-luxury">
                    <div className="text-center mb-16">
                        <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                            Master Artistry
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl text-ivory mt-4 mb-6">
                            The Art of <span className="text-gold-gradient">Craftsmanship</span>
                        </h2>
                        <div className="divider-gold mx-auto" />
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Hand Finishing',
                                description: 'Every bridge, wheel, and spring is finished by hand using techniques unchanged for centuries.',
                                image: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=600&q=80',
                            },
                            {
                                title: 'Movement Assembly',
                                description: 'Each movement comprises up to 350 components, assembled with microscopic precision.',
                                image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=80',
                            },
                            {
                                title: 'Quality Control',
                                description: 'Every timepiece undergoes 21 days of rigorous testing before leaving our manufacture.',
                                image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&q=80',
                            },
                        ].map((item, index) => (
                            <div key={index} className="group">
                                <div className="relative aspect-[4/3] overflow-hidden mb-6">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />
                                </div>
                                <h3 className="font-display text-xl text-ivory mb-3">{item.title}</h3>
                                <p className="text-ivory/60 text-sm leading-relaxed">{item.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="section-padding bg-gradient-luxury">
                <div className="container-luxury">
                    <div className="text-center mb-16">
                        <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                            Our Philosophy
                        </span>
                        <h2 className="font-display text-4xl md:text-5xl text-ivory mt-4 mb-6">
                            Core <span className="text-gold-gradient">Values</span>
                        </h2>
                        <div className="divider-gold mx-auto" />
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { icon: '◆', title: 'Excellence', description: 'Pursuing perfection in every detail' },
                            { icon: '◇', title: 'Heritage', description: 'Honoring 150 years of tradition' },
                            { icon: '○', title: 'Innovation', description: 'Pioneering horological advances' },
                            { icon: '□', title: 'Integrity', description: 'Unwavering commitment to quality' },
                        ].map((value, index) => (
                            <div key={index} className="text-center glass p-8">
                                <div className="text-4xl text-gold mb-4">{value.icon}</div>
                                <h3 className="font-display text-xl text-ivory mb-2">{value.title}</h3>
                                <p className="text-ivory/60 text-sm">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-navy-900">
                <div className="container-luxury text-center">
                    <h2 className="font-display text-4xl text-ivory mb-6">
                        Experience Our <span className="text-gold-gradient">Legacy</span>
                    </h2>
                    <p className="text-ivory/60 max-w-xl mx-auto mb-8">
                        Visit one of our boutiques to discover the artistry behind every Chronos Elite timepiece.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/collections" className="btn-primary">
                            Explore Collections
                        </Link>
                        <Link href="/boutiques" className="btn-secondary">
                            Find a Boutique
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
