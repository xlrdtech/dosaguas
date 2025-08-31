# Dosaaguas - Modern Water Filtration Website

A modern, professional website for dosaaguas.com built with Next.js, TypeScript, and Tailwind CSS.

## Features

- 🎨 **Modern Design**: Clean, professional interface with branded hero sections
- 📱 **Mobile Responsive**: Fully responsive design that works on all devices
- ⚡ **Fast Performance**: Built with Next.js for optimal loading speed
- 🔍 **SEO Optimized**: Comprehensive meta tags and structured data
- ♿ **Accessible**: WCAG 2.1 compliant with proper ARIA labels
- 🛠️ **Professional Components**: Header, Hero, Products, Trust elements, Footer

## Pages

- **Homepage** (`/`) - Hero banner, featured products, trust elements
- **Products** (`/products`) - Product catalog with filters and detailed information
- **About** (`/about`) - Company story, mission, values, and why choose us
- **Contact** (`/contact`) - Contact form, location info, and service areas
- **FAQ** (`/faq`) - Frequently asked questions with detailed answers

## Tech Stack

- **Framework**: Next.js 14.0.0
- **Language**: TypeScript 5.2.0
- **Styling**: Tailwind CSS 3.3.5
- **Fonts**: Inter (body), Poppins (headings)
- **Development**: ESLint, PostCSS, Autoprefixer

## Project Structure

```
dosaaguas/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Header.tsx       # Navigation header
│   │   ├── Hero.tsx         # Hero banner section
│   │   ├── FeaturedProducts.tsx  # Product showcase
│   │   ├── TrustElements.tsx     # Certifications & testimonials
│   │   └── Footer.tsx       # Site footer
│   ├── pages/              # Next.js pages
│   │   ├── _app.tsx        # App wrapper
│   │   ├── index.tsx       # Homepage
│   │   ├── products.tsx    # Products page
│   │   ├── about.tsx       # About page
│   │   ├── contact.tsx     # Contact page
│   │   └── faq.tsx         # FAQ page
│   ├── styles/             # Global styles
│   │   └── globals.css     # Tailwind imports & custom styles
│   ├── lib/                # Utility functions
│   └── types/              # TypeScript type definitions
├── public/                 # Static assets
│   ├── images/             # Image assets
│   └── icons/              # Icon files
├── package.json            # Dependencies and scripts
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── README.md               # This file
```

## Getting Started

### Prerequisites

- Node.js 18.0.0 or later
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dosaguas
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run export` - Export static site

## Customization

### Colors & Branding

Update the color scheme in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    // Update these values
    500: '#0089ff',
    600: '#006ecc',
    // ... etc
  }
}
```

### Content

- Update company information in components
- Replace placeholder images with actual product photos
- Customize contact information and service areas
- Add real customer testimonials and certifications

### SEO

- Update meta descriptions for each page
- Add structured data markup
- Configure sitemap.xml
- Set up Google Analytics and Search Console

## Deployment

### Static Export (Recommended)

```bash
npm run export
```

Deploy the `out/` folder to any static hosting provider.

### Vercel (Easy deployment)

1. Connect your GitHub repository to Vercel
2. Deploy automatically on push to main branch

### Other Platforms

- **Netlify**: Deploy from Git repository
- **AWS S3**: Upload static files to S3 bucket
- **Cloudflare Pages**: Connect Git repository

## Features to Implement

### Phase 1 (MVP)
- [x] Basic page structure and navigation
- [x] Responsive design
- [x] SEO meta tags
- [x] Contact form structure
- [ ] Contact form submission handling
- [ ] Product image integration

### Phase 2 (Enhanced)
- [ ] Product filtering functionality
- [ ] Customer review system
- [ ] Live chat integration
- [ ] Blog/news section
- [ ] Customer portal

### Phase 3 (Advanced)
- [ ] E-commerce integration
- [ ] Online appointment booking
- [ ] Water testing scheduler
- [ ] Customer account management
- [ ] Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions:
- Email: info@dosaaguas.com
- Phone: +1 (555) 123-4567
- Website: https://dosaaguas.com

---

Built with ❤️ for clean water solutions.
