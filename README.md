# Casiqueno - Band Website

A modern, responsive band website for Casiqueno with a dreamy disco/acid-jazz aesthetic.

## Tech Stack

- **Next.js 14** (App Router) with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- Static export for GitHub Pages deployment

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
# Build and export static files
npm run build
```

The static files will be in the `out/` directory.

## Project Structure

```
├── app/
│   ├── globals.css     # Global styles with Tailwind
│   ├── layout.tsx      # Root layout with metadata
│   └── page.tsx        # Main page
├── components/
│   ├── Hero.tsx        # Hero section with logo and CTAs
│   ├── Release.tsx     # Featured release with Spotify embed
│   ├── Credits.tsx     # Production credits
│   ├── Contact.tsx     # Contact section
│   └── Footer.tsx      # Footer
├── public/
│   ├── Cover-Mentolado.png  # Album artwork
│   └── logo.png             # Band logo
└── ...config files
```

## Deployment

This site is configured for GitHub Pages deployment. The `next.config.js` is set up with the correct base path for `/Labs/Casiqueno/`.

To deploy manually:

1. Run `npm run build`
2. Copy the contents of `out/` to your GitHub Pages repository

## Credits

- **Co-Producers**: Fede Crespo, Gonzalo Abadía
- **Lyrics & Guitars**: Gonzalo Abadía

## License

© 2024 Casiqueno. All rights reserved.

