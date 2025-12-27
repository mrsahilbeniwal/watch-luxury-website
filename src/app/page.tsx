import Hero from '@/components/Hero';
import FeaturedCollections from '@/components/FeaturedCollections';
import Heritage from '@/components/Heritage';
import FeaturedProducts from '@/components/FeaturedProducts';
import BoutiquePreview from '@/components/BoutiquePreview';

export default function Home() {
    return (
        <>
            {/* Hero Section */}
            <Hero />

            {/* Featured Collections */}
            <FeaturedCollections />

            {/* Featured Products */}
            <FeaturedProducts />

            {/* Heritage & Timeline */}
            <Heritage />

            {/* Boutique Preview */}
            <BoutiquePreview />

            {/* Craftsmanship Section */}
            <section className="section-padding bg-navy-900 relative overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-navy-900 via-navy-900/95 to-navy-900/80" />
                </div>

                <div className="container-luxury relative z-10">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Content */}
                        <div>
                            <span className="text-gold text-xs tracking-[0.3em] uppercase font-light">
                                Atelier Secrets
                            </span>
                            <h2 className="font-display text-4xl md:text-5xl text-ivory mt-4 mb-6">
                                The Art of
                                <br />
                                <span className="text-gold-gradient">Craftsmanship</span>
                            </h2>
                            <div className="divider-gold mb-8" />

                            <div className="space-y-6 text-ivory/70">
                                <p className="text-lg leading-relaxed">
                                    In our Swiss manufacture, master artisans dedicate over 800 hours
                                    to craft each Grand Complication timepiece. Every component is
                                    meticulously finished by hand using centuries-old techniques.
                                </p>

                                <p>
                                    From hand-beveling the bridges to polishing each screw head to a
                                    mirror finish, our craftsmen pursue perfection in every detail—even
                                    those invisible to the naked eye.
                                </p>
                            </div>

                            {/* Craftsmanship Stats */}
                            <div className="grid grid-cols-2 gap-8 mt-10">
                                <div className="glass p-6">
                                    <p className="text-3xl font-display text-gold mb-2">800+</p>
                                    <p className="text-ivory/60 text-sm">Hours per Grand Complication</p>
                                </div>
                                <div className="glass p-6">
                                    <p className="text-3xl font-display text-gold mb-2">350</p>
                                    <p className="text-ivory/60 text-sm">Components per movement</p>
                                </div>
                                <div className="glass p-6">
                                    <p className="text-3xl font-display text-gold mb-2">40</p>
                                    <p className="text-ivory/60 text-sm">Master watchmakers</p>
                                </div>
                                <div className="glass p-6">
                                    <p className="text-3xl font-display text-gold mb-2">100%</p>
                                    <p className="text-ivory/60 text-sm">In-house movements</p>
                                </div>
                            </div>
                        </div>

                        {/* Video/Image */}
                        <div className="relative">
                            <div className="aspect-square relative">
                                <div className="absolute inset-4 border border-gold/20" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="relative w-full h-full bg-navy-800 overflow-hidden">
                                        <video
                                            autoPlay
                                            loop
                                            muted
                                            playsInline
                                            className="w-full h-full object-cover opacity-80"
                                            poster="https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?w=800&q=80"
                                        >
                                            <source src="/videos/craftsmanship.mp4" type="video/mp4" />
                                        </video>
                                        {/* Play Button Overlay */}
                                        <div className="absolute inset-0 flex items-center justify-center bg-navy-900/40 cursor-pointer group hover:bg-navy-900/20 transition-colors duration-300">
                                            <div className="w-20 h-20 rounded-full border-2 border-gold flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    className="h-8 w-8 text-gold ml-1"
                                                    fill="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path d="M8 5v14l11-7z" />
                                                </svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <p className="text-center mt-6 text-ivory/50 text-sm">
                                Watch: The making of Heritage Chronograph 1875
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="py-20 bg-gradient-luxury relative overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-3xl" />
                </div>

                <div className="container-luxury relative z-10 text-center">
                    <h2 className="font-display text-3xl md:text-4xl text-ivory mb-4">
                        Stay <span className="text-gold-gradient">Connected</span>
                    </h2>
                    <p className="text-ivory/60 max-w-xl mx-auto mb-8">
                        Subscribe to receive exclusive previews, event invitations,
                        and insights into the world of Chronos Elite.
                    </p>

                    <form className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
                        <input
                            type="email"
                            placeholder="Your email address"
                            className="flex-1 px-6 py-4 bg-navy-800/50 border border-gold/20 text-ivory placeholder:text-ivory/40 
                       focus:outline-none focus:border-gold/50 transition-colors duration-300"
                        />
                        <button type="submit" className="btn-primary whitespace-nowrap">
                            Subscribe
                        </button>
                    </form>

                    <p className="text-ivory/40 text-xs mt-4">
                        By subscribing, you agree to our Privacy Policy and consent to receive updates.
                    </p>
                </div>
            </section>
        </>
    );
}
