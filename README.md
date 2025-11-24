# Sree Geethanjali Group of Schools - Landing Page

A premium, elegant, and fully responsive landing page for Sree Geethanjali Group of Schools, built with React and Tailwind CSS.

## Features

- 🎨 **Premium Design**: Classic and elegant layout with navy/royal blue and gold color scheme
- 📱 **Fully Responsive**: Optimized for all screen sizes (mobile, tablet, desktop)
- ✨ **Smooth Animations**: Fade-in, slide-up, and scroll-reveal effects
- 🏫 **Complete Sections**:
  - Hero section with compelling CTA
  - About the Institution
  - Key Features/Highlights
  - Academic Programs
  - Campus Life Gallery
  - Testimonials Carousel
  - Contact & Footer

## Tech Stack

- **React 18** - JavaScript library for building user interfaces
- **Tailwind CSS 3** - Utility-first CSS framework
- **Custom Fonts**: Playfair Display (serif) + Inter (sans-serif)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

The application will open in your browser at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
geethanjali-schools/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Hero.js
│   │   ├── About.js
│   │   ├── Features.js
│   │   ├── AcademicPrograms.js
│   │   ├── CampusLife.js
│   │   ├── Testimonials.js
│   │   └── Footer.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Customization

### Colors

Edit `tailwind.config.js` to customize the color palette:
- `royal-blue`: Primary dark blue
- `navy`: Darkest blue for text and backgrounds
- `gold`: Accent color for CTAs and highlights
- `warm-gold`: Hover state for gold elements

### Content

Update the content in each component file:
- `Hero.js` - Main headline and CTA
- `About.js` - Institution information and statistics
- `Features.js` - Key features and highlights
- `AcademicPrograms.js` - Academic program offerings
- `CampusLife.js` - Campus gallery images
- `Testimonials.js` - Parent and student testimonials
- `Footer.js` - Contact information and links

### Images

Replace the Unsplash placeholder images with your own:
1. Add images to `public/images/` folder
2. Update image URLs in component files

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© 2025 Sree Geethanjali Group of Schools. All rights reserved.

## Contact

For support or inquiries:
- Email: info@geethanjaligroups.edu
- Phone: +91 12345 67890
