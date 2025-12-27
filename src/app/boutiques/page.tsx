'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { boutiques } from '@/data/boutiques';
import { Boutique } from '@/types';

export default function BoutiquesPage() {
    const [selectedBoutique, setSelectedBoutique] = useState<Boutique>(boutiques[0]);
    const [isVisible, setIsVisible] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        interests: [] as string[],
        message: '',
    });
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) setIsVisible(true);
            },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleInterestToggle = (interest: string) => {
        setFormData(prev => ({
            ...prev,
            interests: prev.interests.includes(interest)
                ? prev.interests.filter(i => i !== interest)
                : [...prev.interests, interest]
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Thank you for your appointment request! Our team will contact you shortly.');
        setFormData({
            name: '',
            email: '',
            phone: '',
            date: '',
            time: '',
            interests: [],
            message: '',
        });
    };

    const interestOptions = ['Heritage Collection', 'Navigator Collection', 'Grand Complication', 'Sport Elite', 'Limited Editions', 'Watch Servicing'];

    return (
        <>
            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
                <Image
                    src="https://images.unsplash.com/photo-1582037928769-181f2644ecb7?w=1920&q=80"
                    alt="Chronos Elite Boutique"
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-navy-900/95 via-navy-900/80 to-navy-900/70" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-transparent to-navy-900/50" />

                <div className="relative z-10 text-center">
                    <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                        Experience Excellence
                    </span>
                    <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-ivory mt-4 mb-6">
                        Our <span className="text-gold-gradient">Boutiques</span>
                    </h1>
                    <div className="divider-gold mx-auto" />
                    <p className="text-ivory/70 max-w-xl mx-auto mt-6">
                        Visit our exclusive boutiques worldwide for a personalized luxury experience
                    </p>
                </div>
            </section>

            {/* Boutique Locator */}
            <section className="section-padding bg-navy-900">
                <div className="container-luxury">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Map Placeholder */}
                        <div className="relative h-[500px] bg-navy-800 overflow-hidden">
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                    </div>
                                    <p className="text-gold font-display text-xl mb-2">Interactive Map</p>
                                    <p className="text-ivory/50 text-sm">{boutiques.length} Boutiques Worldwide</p>
                                </div>
                            </div>

                            {/* Boutique Markers (simulated) */}
                            <div className="absolute inset-0 p-8">
                                {boutiques.map((boutique, index) => (
                                    <button
                                        key={boutique.id}
                                        onClick={() => setSelectedBoutique(boutique)}
                                        className={`absolute w-4 h-4 rounded-full transition-all duration-300 ${selectedBoutique.id === boutique.id
                                                ? 'bg-gold scale-150'
                                                : 'bg-gold/50 hover:bg-gold hover:scale-125'
                                            }`}
                                        style={{
                                            top: `${20 + (index * 12)}%`,
                                            left: `${15 + (index * 13)}%`,
                                        }}
                                        aria-label={boutique.name}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* Boutique List */}
                        <div>
                            <h2 className="font-display text-2xl text-ivory mb-6">Select a Boutique</h2>
                            <div className="space-y-4 max-h-[450px] overflow-y-auto pr-4 custom-scrollbar">
                                {boutiques.map((boutique) => (
                                    <button
                                        key={boutique.id}
                                        onClick={() => setSelectedBoutique(boutique)}
                                        className={`w-full text-left p-4 transition-all duration-300 ${selectedBoutique.id === boutique.id
                                                ? 'glass border-gold/30'
                                                : 'bg-navy-800 hover:bg-navy-700'
                                            }`}
                                    >
                                        <div className="flex items-start gap-4">
                                            <div className="w-16 h-16 relative overflow-hidden shrink-0">
                                                <Image
                                                    src={boutique.image}
                                                    alt={boutique.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                            <div className="flex-1">
                                                <h3 className="font-display text-ivory text-lg">
                                                    {boutique.city}
                                                </h3>
                                                <p className="text-ivory/60 text-sm">{boutique.country}</p>
                                                <p className="text-gold text-xs mt-1">{boutique.hours.weekdays}</p>
                                            </div>
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                className={`h-5 w-5 shrink-0 transition-colors ${selectedBoutique.id === boutique.id ? 'text-gold' : 'text-ivory/30'
                                                    }`}
                                                fill="none" viewBox="0 0 24 24" stroke="currentColor"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                            </svg>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Selected Boutique Details */}
            <section className="section-padding bg-navy-800">
                <div className="container-luxury">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Image */}
                        <div className="relative aspect-[4/3] overflow-hidden">
                            <Image
                                src={selectedBoutique.image}
                                alt={selectedBoutique.name}
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-navy-900/50 to-transparent" />
                        </div>

                        {/* Details */}
                        <div>
                            <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                                {selectedBoutique.country}
                            </span>
                            <h2 className="font-display text-4xl text-ivory mt-2 mb-4">
                                {selectedBoutique.name}
                            </h2>
                            <div className="divider-gold mb-6" />

                            <div className="space-y-4 text-ivory/70">
                                <div className="flex items-start gap-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gold shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                    </svg>
                                    <p>{selectedBoutique.address}</p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gold shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                    <p>{selectedBoutique.phone}</p>
                                </div>
                                <div className="flex items-start gap-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gold shrink-0 mt-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <div>
                                        <p>Mon–Fri: {selectedBoutique.hours.weekdays}</p>
                                        <p>Saturday: {selectedBoutique.hours.saturday}</p>
                                        <p>Sunday: {selectedBoutique.hours.sunday}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Services */}
                            <div className="mt-8">
                                <h3 className="text-gold font-display mb-4">Services</h3>
                                <div className="flex flex-wrap gap-2">
                                    {selectedBoutique.services.map((service, index) => (
                                        <span key={index} className="px-4 py-2 bg-navy-900 text-ivory text-sm">
                                            {service}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Consultants */}
            <section className="section-padding bg-navy-900">
                <div className="container-luxury">
                    <div className="text-center mb-12">
                        <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                            Meet Our Experts
                        </span>
                        <h2 className="font-display text-3xl md:text-4xl text-ivory mt-4">
                            Personal <span className="text-gold-gradient">Consultants</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {selectedBoutique.consultants.map((consultant) => (
                            <div key={consultant.id} className="glass p-6 text-center group">
                                <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden">
                                    <Image
                                        src={consultant.image}
                                        alt={consultant.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                                <h3 className="font-display text-xl text-ivory mb-1">{consultant.name}</h3>
                                <p className="text-gold text-sm mb-3">{consultant.title}</p>
                                <p className="text-ivory/60 text-sm mb-4">{consultant.bio}</p>
                                <div className="flex flex-wrap justify-center gap-2 mb-4">
                                    {consultant.languages.map((lang, index) => (
                                        <span key={index} className="px-2 py-1 bg-navy-800 text-ivory/70 text-xs">
                                            {lang}
                                        </span>
                                    ))}
                                </div>
                                <p className="text-gold/60 text-xs">{consultant.experience} years experience</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Appointment Booking */}
            <section id="appointment" ref={sectionRef} className="section-padding bg-ivory-warm">
                <div className="container-luxury">
                    <div className="max-w-3xl mx-auto">
                        <div className="text-center mb-12">
                            <span className="text-gold-dark text-xs tracking-[0.3em] uppercase font-light">
                                Private Experience
                            </span>
                            <h2 className="font-display text-4xl text-navy-900 mt-4 mb-4">
                                Book an <span className="text-gold-gradient">Appointment</span>
                            </h2>
                            <p className="text-navy-700/70">
                                Schedule a private consultation with our expert horologists
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-navy-900 text-sm mb-2">Full Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 bg-white border border-navy-900/20 text-navy-900 
                             focus:outline-none focus:border-gold transition-colors"
                                        placeholder="Your name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-navy-900 text-sm mb-2">Email Address *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 bg-white border border-navy-900/20 text-navy-900 
                             focus:outline-none focus:border-gold transition-colors"
                                        placeholder="your@email.com"
                                    />
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-navy-900 text-sm mb-2">Phone Number</label>
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="w-full px-4 py-3 bg-white border border-navy-900/20 text-navy-900 
                             focus:outline-none focus:border-gold transition-colors"
                                        placeholder="+1 (555) 000-0000"
                                    />
                                </div>
                                <div>
                                    <label className="block text-navy-900 text-sm mb-2">Preferred Boutique *</label>
                                    <select
                                        name="boutique"
                                        required
                                        className="w-full px-4 py-3 bg-white border border-navy-900/20 text-navy-900 
                             focus:outline-none focus:border-gold transition-colors cursor-pointer"
                                    >
                                        {boutiques.map((boutique) => (
                                            <option key={boutique.id} value={boutique.id}>
                                                {boutique.city}, {boutique.country}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-navy-900 text-sm mb-2">Preferred Date *</label>
                                    <input
                                        type="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 bg-white border border-navy-900/20 text-navy-900 
                             focus:outline-none focus:border-gold transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-navy-900 text-sm mb-2">Preferred Time *</label>
                                    <select
                                        name="time"
                                        value={formData.time}
                                        onChange={handleInputChange}
                                        required
                                        className="w-full px-4 py-3 bg-white border border-navy-900/20 text-navy-900 
                             focus:outline-none focus:border-gold transition-colors cursor-pointer"
                                    >
                                        <option value="">Select a time</option>
                                        <option value="10:00">10:00 AM</option>
                                        <option value="11:00">11:00 AM</option>
                                        <option value="12:00">12:00 PM</option>
                                        <option value="14:00">2:00 PM</option>
                                        <option value="15:00">3:00 PM</option>
                                        <option value="16:00">4:00 PM</option>
                                        <option value="17:00">5:00 PM</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-navy-900 text-sm mb-2">Areas of Interest</label>
                                <div className="flex flex-wrap gap-3">
                                    {interestOptions.map((interest) => (
                                        <button
                                            key={interest}
                                            type="button"
                                            onClick={() => handleInterestToggle(interest)}
                                            className={`px-4 py-2 text-sm transition-all duration-300 ${formData.interests.includes(interest)
                                                    ? 'bg-gold text-navy-900'
                                                    : 'bg-white border border-navy-900/20 text-navy-900 hover:border-gold'
                                                }`}
                                        >
                                            {interest}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="block text-navy-900 text-sm mb-2">Additional Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleInputChange}
                                    rows={4}
                                    className="w-full px-4 py-3 bg-white border border-navy-900/20 text-navy-900 
                           focus:outline-none focus:border-gold transition-colors resize-none"
                                    placeholder="Tell us about your preferences or any specific requests..."
                                />
                            </div>

                            <div className="text-center">
                                <button type="submit" className="btn-primary bg-navy-900 hover:bg-navy-800">
                                    Request Appointment
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
}
