# Editorial Studio

A modern, elegant portfolio website for designers and developers. Built with React, TypeScript, and Tailwind CSS, featuring smooth animations and a beautiful editorial design aesthetic.

## Features

- **Responsive Design** - Fully optimized for desktop, tablet, and mobile devices
- **Smooth Animations** - GSAP-powered scroll animations and transitions
- **Smooth Scrolling** - Lenis smooth scroll implementation for a premium feel
- **Modern UI Components** - Built with shadcn/ui and Radix UI primitives
- **Booking Integration** - Cal.com embed for scheduling discovery calls
- **SEO Optimized** - Proper meta tags and semantic HTML structure
- **Dark Mode Support** - Theme switching capability via next-themes

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [React 18](https://react.dev/) | UI Framework |
| [TypeScript](https://www.typescriptlang.org/) | Type Safety |
| [Vite](https://vitejs.dev/) | Build Tool & Dev Server |
| [Tailwind CSS](https://tailwindcss.com/) | Styling |
| [shadcn/ui](https://ui.shadcn.com/) | UI Component Library |
| [GSAP](https://greensock.com/gsap/) | Animations |
| [Lenis](https://github.com/darkroomengineering/lenis) | Smooth Scrolling |
| [React Router](https://reactrouter.com/) | Client-side Routing |
| [React Query](https://tanstack.com/query) | Data Fetching & Caching |
| [Vitest](https://vitest.dev/) | Testing Framework |

## Project Structure

```
src/
├── assets/           # Images and static assets
├── components/       # React components
│   ├── ui/           # shadcn/ui components
│   ├── Hero.tsx      # Hero section with intro
│   ├── Portfolio.tsx # Work showcase grid
│   ├── Services.tsx  # Services listing
│   ├── Testimonial.tsx
│   ├── FAQ.tsx       # Accordion FAQ section
│   ├── Booking.tsx   # Cal.com booking integration
│   └── ...
├── hooks/            # Custom React hooks
│   ├── useLenis.ts   # Smooth scroll hook
│   ├── useGSAP.ts    # GSAP animation hook
│   └── use-mobile.tsx
├── lib/              # Utility functions
├── pages/            # Route pages
│   ├── Index.tsx     # Home page
│   ├── Contact.tsx   # Contact page
│   └── NotFound.tsx  # 404 page
└── test/             # Test files
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd editorial-studio-78
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:8080](http://localhost:8080) in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server on port 8080 |
| `npm run build` | Build for production |
| `npm run build:dev` | Build in development mode |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |

## Customization

### Updating Content

- **Hero Section**: Edit `src/components/Hero.tsx` to update intro text and CTA buttons
- **Portfolio Items**: Modify the `portfolioItems` array in `src/pages/Index.tsx`
- **Services**: Update the `services` array in `src/components/Services.tsx`
- **FAQ**: Edit the `faqs` array in `src/components/FAQ.tsx`
- **Footer Links**: Modify `src/components/Footer.tsx`

### Styling

The project uses a custom design system with:

- **Fonts**: Cormorant Garamond (serif) + Inter (sans-serif)
- **Colors**: Warm cream backgrounds, charcoal text, blush accents
- **Theme Variables**: Defined in `src/index.css` using CSS custom properties

Tailwind configuration is in `tailwind.config.ts`.

### Adding New Pages

1. Create a new component in `src/pages/`
2. Add the route in `src/App.tsx`

## Deployment

Build the production bundle:

```bash
npm run build
```

The output will be in the `dist/` directory, ready for deployment to any static hosting service:

- Vercel
- Netlify
- Cloudflare Pages
- GitHub Pages
- AWS S3 + CloudFront

## License

This project is private and proprietary.
