# Alpha Space 🚀

A modern web application showcasing space exploration news and information. Built with React, TypeScript, and Vite, this project provides an elegant interface to explore news from NASA, SpaceX, James Webb Space Telescope, Hubble, and more.

This is a fun project to explore **Vite** and **shadcn/ui** — perfect for learning modern React development with cutting-edge tooling and beautiful UI components.

## Features

- **Space News Feed**: Browse the latest space exploration news from various sources via Spaceflight News API
- **Multiple Space Programs**: Dedicated pages for:
  - SpaceX missions and updates
  - James Webb Space Telescope discoveries
  - Hubble Space Telescope images
  - NASA's Astronomy Picture of the Day (APOD)
- **Responsive Design**: Mobile-friendly interface with adaptive navigation
- **Modern UI**: Built with Tailwind CSS and shadcn/ui components
- **Fast Performance**: Powered by Vite for lightning-fast development and builds

## Tech Stack

- **Frontend Framework**: React 19.2.0
- **Language**: TypeScript 5.9.3
- **Build Tool**: Vite 7.2.4
- **Routing**: React Router DOM 7.11.0
- **Styling**: Tailwind CSS 4.1.18
- **HTTP Client**: Axios 1.13.2
- **UI Components**: Radix UI, shadcn/ui
- **Icons**: Lucide React

## Project Structure

```
src/
├── assets/           # Static assets (fonts, images)
├── components/       # Reusable React components
│   ├── ui/          # shadcn/ui components
│   ├── CardsGrid.tsx
│   ├── Navbar.tsx
│   ├── Header.tsx
│   ├── Footer.tsx
│   └── ...
├── pages/           # Page components
│   ├── Landing.tsx
│   ├── News.tsx
│   ├── SpaceX.tsx
│   ├── Webb.tsx
│   ├── Hubble.tsx
│   └── Apod.tsx
├── utils/           # Utility functions and types
│   ├── customFetch.ts
│   ├── links.ts
│   └── types.ts
├── lib/             # Library utilities
└── main.tsx         # Application entry point
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd alpha-space
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint for code quality checks

## API Integration

This project uses the [Spaceflight News API](https://api.spaceflightnewsapi.net/v4/) to fetch the latest space-related news articles. The API provides:
- News articles from various space news sources
- Article metadata (title, summary, publish date, images)
- Filtering and pagination capabilities

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is private and not licensed for public use.

## Acknowledgments

- [Spaceflight News API](https://spaceflightnewsapi.net/) for providing space news data
- [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- NASA and space agencies for inspiring this project
