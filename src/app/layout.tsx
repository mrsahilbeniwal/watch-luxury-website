import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const inter = Inter({
    subsets: ['latin'],
    variable: '--font-inter',
    display: 'swap',
});

const playfair = Playfair_Display({
    subsets: ['latin'],
    variable: '--font-playfair',
    display: 'swap',
});

export const metadata: Metadata = {
    title: 'Chronos Elite | Luxury Swiss Timepieces',
    description:
        'Discover exceptional Swiss watchmaking. Chronos Elite represents the pinnacle of horological craftsmanship, combining 150 years of heritage with modern excellence.',
    keywords: [
        'luxury watches',
        'Swiss watches',
        'chronograph',
        'tourbillon',
        'fine watchmaking',
        'Chronos Elite',
    ],
    openGraph: {
        title: 'Chronos Elite | Luxury Swiss Timepieces',
        description:
            'Discover exceptional Swiss watchmaking. 150 years of horological excellence.',
        type: 'website',
        locale: 'en_US',
        siteName: 'Chronos Elite',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
            <body className="antialiased">
                <Navbar />
                <main>{children}</main>
                <Footer />
            </body>
        </html>
    );
}
