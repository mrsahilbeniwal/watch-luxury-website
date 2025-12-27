'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Collections', href: '/collections' },
        { name: 'Heritage', href: '/heritage' },
        { name: 'Boutiques', href: '/boutiques' },
        { name: 'Services', href: '/services' },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
                    ? 'bg-navy-900/95 backdrop-blur-lg shadow-luxury py-4'
                    : 'bg-transparent py-6'
                }`}
        >
            <nav className="container-luxury flex items-center justify-between px-6 lg:px-12">
                {/* Logo */}
                <Link href="/" className="relative z-10 group">
                    <div className="flex flex-col items-center">
                        <span className="text-2xl md:text-3xl font-display font-bold tracking-wider text-gold-gradient">
                            CHRONOS
                        </span>
                        <span className="text-[10px] md:text-xs tracking-[0.4em] text-ivory/80 font-light">
                            ELITE
                        </span>
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <ul className="hidden lg:flex items-center space-x-12">
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <Link
                                href={link.href}
                                className="text-sm tracking-widest uppercase text-ivory/90 hover:text-gold transition-colors duration-300 link-underline"
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                </ul>

                {/* Desktop Actions */}
                <div className="hidden lg:flex items-center space-x-6">
                    {/* Search */}
                    <button
                        className="text-ivory/80 hover:text-gold transition-colors duration-300"
                        aria-label="Search"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={1.5}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                        </svg>
                    </button>

                    {/* Wishlist */}
                    <button
                        className="text-ivory/80 hover:text-gold transition-colors duration-300"
                        aria-label="Wishlist"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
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

                    {/* Book Appointment */}
                    <Link
                        href="/boutiques"
                        className="px-6 py-2.5 border border-gold/50 text-gold text-xs tracking-widest uppercase hover:bg-gold hover:text-navy-900 transition-all duration-300"
                    >
                        Book Appointment
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="lg:hidden relative z-10 p-2 text-ivory"
                    aria-label="Toggle menu"
                >
                    <div className="w-6 h-5 flex flex-col justify-between">
                        <span
                            className={`w-full h-0.5 bg-current transform transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                                }`}
                        />
                        <span
                            className={`w-full h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''
                                }`}
                        />
                        <span
                            className={`w-full h-0.5 bg-current transform transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                                }`}
                        />
                    </div>
                </button>

                {/* Mobile Menu */}
                <div
                    className={`lg:hidden fixed inset-0 bg-navy-900/98 backdrop-blur-xl transition-all duration-500 ${isMobileMenuOpen
                            ? 'opacity-100 pointer-events-auto'
                            : 'opacity-0 pointer-events-none'
                        }`}
                >
                    <div className="flex flex-col items-center justify-center h-full space-y-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-2xl tracking-widest uppercase text-ivory hover:text-gold transition-colors duration-300"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <div className="pt-8 border-t border-gold/20 mt-8">
                            <Link
                                href="/boutiques"
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="btn-secondary"
                            >
                                Book Appointment
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
