/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // Luxury color palette
                navy: {
                    900: '#0a1628',
                    800: '#0f2140',
                    700: '#152d52',
                    600: '#1a3a66',
                },
                gold: {
                    DEFAULT: '#d4af37',
                    light: '#e8c547',
                    dark: '#b8962e',
                    muted: '#c4a234',
                },
                ivory: {
                    DEFAULT: '#faf8f5',
                    warm: '#f5f2eb',
                    cream: '#ebe6db',
                },
                charcoal: {
                    DEFAULT: '#1a1a1a',
                    light: '#2d2d2d',
                },
            },
            fontFamily: {
                display: ['var(--font-playfair)', 'serif'],
                sans: ['var(--font-inter)', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 0.8s ease-out forwards',
                'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
                'fade-in-down': 'fadeInDown 0.8s ease-out forwards',
                'slide-in-left': 'slideInLeft 0.8s ease-out forwards',
                'slide-in-right': 'slideInRight 0.8s ease-out forwards',
                'scale-in': 'scaleIn 0.5s ease-out forwards',
                'shimmer': 'shimmer 2s infinite linear',
                'pulse-gold': 'pulseGold 2s ease-in-out infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                fadeInUp: {
                    '0%': { opacity: '0', transform: 'translateY(30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                fadeInDown: {
                    '0%': { opacity: '0', transform: 'translateY(-30px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                slideInLeft: {
                    '0%': { opacity: '0', transform: 'translateX(-50px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                slideInRight: {
                    '0%': { opacity: '0', transform: 'translateX(50px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                scaleIn: {
                    '0%': { opacity: '0', transform: 'scale(0.9)' },
                    '100%': { opacity: '1', transform: 'scale(1)' },
                },
                shimmer: {
                    '0%': { backgroundPosition: '-200% 0' },
                    '100%': { backgroundPosition: '200% 0' },
                },
                pulseGold: {
                    '0%, 100%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.3)' },
                    '50%': { boxShadow: '0 0 40px rgba(212, 175, 55, 0.6)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0)' },
                    '50%': { transform: 'translateY(-10px)' },
                },
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-luxury': 'linear-gradient(135deg, #0a1628 0%, #152d52 50%, #0a1628 100%)',
                'gold-gradient': 'linear-gradient(135deg, #d4af37 0%, #e8c547 50%, #d4af37 100%)',
                'shimmer-gradient': 'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.2), transparent)',
            },
            boxShadow: {
                'luxury': '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
                'luxury-gold': '0 20px 40px -12px rgba(212, 175, 55, 0.25)',
                'card': '0 10px 40px -15px rgba(0, 0, 0, 0.3)',
                'card-hover': '0 25px 60px -15px rgba(0, 0, 0, 0.4)',
            },
            transitionDuration: {
                '400': '400ms',
                '600': '600ms',
                '800': '800ms',
            },
        },
    },
    plugins: [],
};
