import Link from 'next/link';

const Footer = () => {
    const currentYear = new Date().getFullYear();

    const footerLinks = {
        collections: [
            { name: 'Heritage', href: '/collections?category=heritage' },
            { name: 'Navigator', href: '/collections?category=navigator' },
            { name: 'Grand Complication', href: '/collections?category=grand-complication' },
            { name: 'Sport Elite', href: '/collections?category=sport-elite' },
        ],
        services: [
            { name: 'Watch Servicing', href: '/services#servicing' },
            { name: 'Personalization', href: '/services#personalization' },
            { name: 'Authentication', href: '/services#authentication' },
            { name: 'Insurance', href: '/services#insurance' },
        ],
        company: [
            { name: 'Our Heritage', href: '/heritage' },
            { name: 'Craftsmanship', href: '/heritage#craftsmanship' },
            { name: 'Boutiques', href: '/boutiques' },
            { name: 'Careers', href: '/careers' },
        ],
        support: [
            { name: 'Contact Us', href: '/contact' },
            { name: 'FAQ', href: '/faq' },
            { name: 'Warranty', href: '/warranty' },
            { name: 'Care Guide', href: '/care-guide' },
        ],
    };

    const socialLinks = [
        { name: 'Instagram', icon: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z' },
        { name: 'Facebook', icon: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z' },
        { name: 'Twitter', icon: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z' },
        { name: 'YouTube', icon: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z' },
    ];

    return (
        <footer className="bg-navy-900 border-t border-gold/10">
            {/* Newsletter Section */}
            <div className="border-b border-gold/10">
                <div className="container-luxury px-6 lg:px-12 py-16">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                        <div className="text-center lg:text-left">
                            <h3 className="text-2xl md:text-3xl font-display text-ivory mb-2">
                                Join the <span className="text-gold-gradient">Chronos Elite</span> Circle
                            </h3>
                            <p className="text-ivory/60 max-w-md">
                                Receive exclusive previews, event invitations, and insights into the world of fine watchmaking.
                            </p>
                        </div>
                        <form className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="px-6 py-4 bg-navy-800 border border-gold/20 text-ivory placeholder:text-ivory/40 
                         focus:outline-none focus:border-gold/50 transition-colors duration-300 min-w-[300px]"
                            />
                            <button
                                type="submit"
                                className="btn-primary whitespace-nowrap"
                            >
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Main Footer Content */}
            <div className="container-luxury px-6 lg:px-12 py-16">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
                    {/* Brand Column */}
                    <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-8 lg:mb-0">
                        <Link href="/" className="inline-block mb-6">
                            <div className="flex flex-col">
                                <span className="text-2xl font-display font-bold tracking-wider text-gold-gradient">
                                    CHRONOS
                                </span>
                                <span className="text-[10px] tracking-[0.4em] text-ivory/80 font-light">
                                    ELITE
                                </span>
                            </div>
                        </Link>
                        <p className="text-ivory/60 text-sm leading-relaxed mb-6 max-w-xs">
                            Since 1875, crafting exceptional timepieces that transcend generations.
                            Swiss excellence, timeless elegance.
                        </p>
                        {/* Social Links */}
                        <div className="flex space-x-4">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href="#"
                                    aria-label={social.name}
                                    className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center 
                           text-ivory/60 hover:text-gold hover:border-gold transition-all duration-300"
                                >
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d={social.icon} />
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Collections */}
                    <div>
                        <h4 className="text-gold font-display text-sm tracking-wider uppercase mb-6">
                            Collections
                        </h4>
                        <ul className="space-y-3">
                            {footerLinks.collections.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-ivory/60 text-sm hover:text-gold transition-colors duration-300"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-gold font-display text-sm tracking-wider uppercase mb-6">
                            Services
                        </h4>
                        <ul className="space-y-3">
                            {footerLinks.services.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-ivory/60 text-sm hover:text-gold transition-colors duration-300"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h4 className="text-gold font-display text-sm tracking-wider uppercase mb-6">
                            Company
                        </h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-ivory/60 text-sm hover:text-gold transition-colors duration-300"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-gold font-display text-sm tracking-wider uppercase mb-6">
                            Support
                        </h4>
                        <ul className="space-y-3">
                            {footerLinks.support.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-ivory/60 text-sm hover:text-gold transition-colors duration-300"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-gold/10">
                <div className="container-luxury px-6 lg:px-12 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-ivory/40 text-sm">
                        <p>© {currentYear} Chronos Elite. All rights reserved.</p>
                        <div className="flex flex-wrap justify-center gap-6">
                            <Link href="/privacy" className="hover:text-gold transition-colors duration-300">
                                Privacy Policy
                            </Link>
                            <Link href="/terms" className="hover:text-gold transition-colors duration-300">
                                Terms of Service
                            </Link>
                            <Link href="/cookies" className="hover:text-gold transition-colors duration-300">
                                Cookie Settings
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
