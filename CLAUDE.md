# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an OpenTelemetry Interactive Learning Hub - a static educational web application that explains the OpenTelemetry ecosystem. The project is built with vanilla HTML, CSS, and JavaScript with no build process or dependencies.

## Architecture

- **Single-page application**: All content is in `index.html` with sections for different OpenTelemetry topics
- **Static assets**: Uses CDN-loaded libraries (Prism.js for syntax highlighting, Font Awesome for icons)
- **Interactive components**:
  - Three Pillars switcher (traces/metrics/logs)
  - Instrumentation tabs (auto/manual/hybrid)
  - Mobile navigation with hamburger menu
  - Smooth scrolling navigation with active section highlighting
- **Responsive design**: Mobile-first approach with breakpoints at 1000px

## File Structure

- `index.html` - Main HTML content with all sections and interactive elements
- `script.js` - JavaScript for navigation, tab switching, scroll effects, and animations
- `styles.css` - CSS styling with responsive layout and animations
- `README.md` - Project documentation and deployment instructions

## Development

### Local Development
```bash
# Serve locally (recommended)
python3 -m http.server 8080
# then browse to http://localhost:8080

# Or open index.html directly in browser
```

### Deployment
This project is designed for GitHub Pages deployment:
- No build step required
- All assets are static or loaded from CDNs
- `.nojekyll` file ensures proper static asset serving

## Key JavaScript Components

- **Navigation system**: Intersection Observer API for active section tracking
- **Interactive tabs**: Pillar switcher and instrumentation tabs with `.active` class management
- **Scroll animations**: Reveal animations using Intersection Observer with opacity/transform transitions
- **Mobile navigation**: Hamburger menu toggle with responsive behavior

## Styling Architecture

- CSS custom properties for consistent theming
- Flexbox and CSS Grid for layout
- Smooth transitions and subtle animations
- Mobile-first responsive design
- Component-based class naming (e.g., `.pillar-btn`, `.arch-component`)

## Content Structure

The application covers:
1. Introduction to OpenTelemetry
2. Three Pillars (traces, metrics, logs)
3. Architecture (API/SDK/Collector)
4. Ecosystem overview
5. Maturity matrix and roadmap
6. Getting started guide with practical examples