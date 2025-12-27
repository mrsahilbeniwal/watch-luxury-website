import Link from 'next/link';

export default function ServicesPage() {
    const services = [
        {
            id: 'servicing',
            title: 'Watch Servicing',
            description: 'Our master watchmakers provide complete maintenance and restoration services to ensure your timepiece performs flawlessly for generations.',
            features: [
                'Complete movement overhaul',
                'Case and bracelet refinishing',
                'Crystal replacement',
                'Water resistance testing',
                'Movement regulation and timing',
                '2-year service warranty',
            ],
            image: 'https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=800&q=80',
        },
        {
            id: 'personalization',
            title: 'Personalization',
            description: 'Make your Chronos Elite truly unique with our bespoke personalization services, from engraving to custom dials.',
            features: [
                'Case back engraving',
                'Custom dial designs',
                'Strap personalization',
                'Diamond setting',
                'Unique serialization',
                'Gift packaging',
            ],
            image: 'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=80',
        },
        {
            id: 'authentication',
            title: 'Authentication',
            description: 'Our experts provide comprehensive authentication services for pre-owned Chronos Elite timepieces.',
            features: [
                'Movement verification',
                'Serial number validation',
                'Provenance research',
                'Condition assessment',
                'Certificate of authenticity',
                'Valuation services',
            ],
            image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=800&q=80',
        },
        {
            id: 'insurance',
            title: 'Insurance',
            description: 'Protect your investment with our comprehensive insurance solutions tailored for luxury timepieces.',
            features: [
                'Worldwide coverage',
                'Theft protection',
                'Accidental damage',
                'No depreciation',
                'Easy claims process',
                'Annual appraisals',
            ],
            image: 'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800&q=80',
        },
    ];

    return (
        <>
            {/* Hero Section */}
            <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center bg-navy-900">
                <div className="absolute inset-0 bg-gradient-to-b from-navy-800 to-navy-900" />
                <div className="relative z-10 text-center">
                    <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                        At Your Service
                    </span>
                    <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-ivory mt-4 mb-6">
                        Our <span className="text-gold-gradient">Services</span>
                    </h1>
                    <div className="divider-gold mx-auto" />
                    <p className="text-ivory/70 max-w-xl mx-auto mt-6">
                        Comprehensive care for your exceptional timepiece
                    </p>
                </div>
            </section>

            {/* Services */}
            {services.map((service, index) => (
                <section
                    key={service.id}
                    id={service.id}
                    className={`section-padding ${index % 2 === 0 ? 'bg-navy-900' : 'bg-navy-800'}`}
                >
                    <div className="container-luxury">
                        <div className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''
                            }`}>
                            <div className={index % 2 !== 0 ? 'lg:order-2' : ''}>
                                <div className="relative aspect-[4/3] overflow-hidden">
                                    <img
                                        src={service.image}
                                        alt={service.title}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 border border-gold/20 m-4 pointer-events-none" />
                                </div>
                            </div>

                            <div className={index % 2 !== 0 ? 'lg:order-1' : ''}>
                                <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                                    Premium Service
                                </span>
                                <h2 className="font-display text-4xl text-ivory mt-4 mb-6">
                                    {service.title}
                                </h2>
                                <div className="divider-gold mb-8" />

                                <p className="text-ivory/70 text-lg leading-relaxed mb-8">
                                    {service.description}
                                </p>

                                <ul className="space-y-3 mb-8">
                                    {service.features.map((feature, idx) => (
                                        <li key={idx} className="flex items-center gap-3 text-ivory/70">
                                            <svg className="w-5 h-5 text-gold shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <Link href="/boutiques" className="btn-secondary">
                                    Book a Consultation
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>
            ))}

            {/* CTA */}
            <section className="section-padding bg-gradient-luxury">
                <div className="container-luxury text-center">
                    <h2 className="font-display text-4xl text-ivory mb-6">
                        Need <span className="text-gold-gradient">Assistance?</span>
                    </h2>
                    <p className="text-ivory/60 max-w-xl mx-auto mb-8">
                        Our client care team is available to help with any questions about our services.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/boutiques#appointment" className="btn-primary">
                            Schedule Appointment
                        </Link>
                        <a href="mailto:services@chronoselite.com" className="btn-secondary">
                            Contact Us
                        </a>
                    </div>
                </div>
            </section>
        </>
    );
}
