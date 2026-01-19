# Aerospace Engineering Student Portfolio

A professional, modern portfolio website for aerospace engineering students, built with React and Tailwind CSS.

## Features

- **Clean, Minimal Design**: Professional aesthetic with subtle muted pink accents
- **Fully Responsive**: Optimized for mobile, tablet, and desktop
- **Smooth Navigation**: Sticky navigation bar with smooth scroll behavior
- **Comprehensive Sections**:
  - Hero section with introduction and CTAs
  - About Me with professional photo and bio
  - Projects showcase with technology badges
  - Research & Experience timeline
  - Resume section with PDF viewer/download
  - Skills categorized by type
  - Contact form with social links
  - Footer with social icons

## Tech Stack

- **React 18** - Component-based UI library
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Icons** - Icon library

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Customization

### Personal Information

Update the following files with your personal information:

- **Hero Section** (`src/components/Hero.jsx`): Update name, title, and tagline
- **About Section** (`src/components/About.jsx`): Add your photo, bio, and quick facts
- **Projects** (`src/components/Projects.jsx`): Replace placeholder projects with your own
- **Research & Experience** (`src/components/Research.jsx`): Update with your experiences
- **Skills** (`src/components/Skills.jsx`): Customize skill categories and items
- **Contact** (`src/components/Contact.jsx`): Update email and social media links
- **Footer** (`src/components/Footer.jsx`): Update name and social links

### Resume PDF

1. Place your resume PDF in the `public` folder as `resume.pdf`
2. Uncomment the iframe section in `src/components/Resume.jsx` if you want to embed the PDF
3. Update the download button to link to your actual PDF file

### Colors

Customize colors in `tailwind.config.js`:
- `pink-muted`: Main muted pink color
- `pink-accent`: Accent pink for highlights
- `pink-hover`: Hover state pink
- `charcoal`: Main text color
- `slate-muted`: Secondary text color
- `lavender-gray`: Tertiary text color
- `warm-white`: Background color

### Fonts

The project uses Inter font by default. You can change fonts in:
- `index.html`: Update Google Fonts link
- `tailwind.config.js`: Update font family configuration

## Deployment

### GitHub Pages

1. Install `gh-pages` package:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json` scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```

3. Deploy:
```bash
npm run deploy
```

### Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

Or connect your GitHub repository directly on [Vercel](https://vercel.com).

## Project Structure

```
├── public/
│   └── resume.pdf (add your resume here)
├── src/
│   ├── components/
│   │   ├── Navigation.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Research.jsx
│   │   ├── Resume.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Accessibility

The website includes:
- Semantic HTML structure
- ARIA labels where appropriate
- Keyboard navigation support
- High contrast color ratios
- Focus states for interactive elements

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal use.
