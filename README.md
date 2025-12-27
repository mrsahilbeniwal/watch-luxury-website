# ⌚ Chronos Elite

> A luxury Swiss watch brand website built with Next.js 14, TypeScript, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Overview

Chronos Elite represents the pinnacle of horological craftsmanship, combining 150 years of Swiss heritage with modern digital excellence. This website serves as both a showcase for exquisite timepieces and a gateway to personalized luxury experiences.

### 🎯 Key Features

- **🏠 Immersive Homepage** - Cinematic hero, featured collections carousel, heritage storytelling
- **⌚ Product Showcase** - Detailed catalog with filtering by movement, material, and price
- **🔍 360° Product Views** - High-resolution imagery with zoom functionality
- **🗺️ Boutique Locator** - Interactive global store finder with appointment booking
- **📅 Appointment System** - Complete booking form with consultant selection
- **📜 Heritage Timeline** - Interactive brand history from 1875 to present

---


## 🚀 Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/chronos-elite.git
   cd chronos-elite
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:4028
   ```

---

## 📁 Project Structure

```
chronos-elite/
├── public/                 # Static assets
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── layout.tsx     # Root layout
│   │   ├── page.tsx       # Homepage
│   │   ├── collections/   # Product pages
│   │   ├── boutiques/     # Store locator
│   │   ├── heritage/      # Brand history
│   │   └── services/      # Service offerings
│   ├── components/        # Reusable UI components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── Hero.tsx
│   │   ├── ProductCard.tsx
│   │   └── ...
│   ├── data/              # Sample data
│   │   ├── products.ts    # 6 luxury watches
│   │   └── boutiques.ts   # 6 global locations
│   └── types/             # TypeScript interfaces
├── tailwind.config.js     # Tailwind configuration
├── next.config.mjs        # Next.js configuration
└── package.json
```

---

## 🎨 Design System

### Colors

| Name | Hex | Usage |
|------|-----|-------|
| Navy 900 | `#0a1628` | Primary background |
| Gold | `#d4af37` | Accent, CTAs |
| Ivory | `#faf8f5` | Primary text |

### Typography

- **Display**: Playfair Display (elegant serif)
- **Body**: Inter (clean sans-serif)

### Animations

- Fade-in reveals
- Hover scale effects
- Scroll-based navbar
- Gold shimmer effects

---

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (port 4028) |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Fix ESLint issues |
| `npm run format` | Format with Prettier |

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) with App Router
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Fonts**: [Google Fonts](https://fonts.google.com/) (Playfair Display, Inter)
- **Images**: [Unsplash](https://unsplash.com/) (luxury watch photography)

---

## 📄 Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage with hero, collections, heritage |
| `/collections` | Product listing with filters |
| `/collections/[id]` | Product detail page |
| `/boutiques` | Store locator & appointment booking |
| `/heritage` | Brand history & timeline |
| `/services` | Servicing, personalization, authentication |

---

## 🌐 Deployment

### Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

```bash
npm run build
```

### Other Platforms

The project can be deployed to any platform supporting Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

---

## 📝 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- Watch imagery from [Unsplash](https://unsplash.com/)
- Icons from [Heroicons](https://heroicons.com/)
- Fonts from [Google Fonts](https://fonts.google.com/)

---

<p align="center">
  <strong>Chronos Elite</strong> — Swiss Excellence Since 1875
</p>

Created by: Sahil Beniwal 
Liscense: MIT 