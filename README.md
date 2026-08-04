# RainFocus UI Challenge

A responsive single-page React application built from the provided RainFocus design.

## Technologies

- React
- Vite
- SCSS (Sass)
- JavaScript

## Prerequisites

- Node.js 20+
- npm

## Running the Project

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Open your browser and navigate to the local URL displayed in the terminal (typically `http://localhost:5173`).

## Building for Production

To generate the production build:

```bash
npm run build
```

The compiled application will be generated in the `build` folder.

## Previewing the Production Build

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
src/
├── assets/
├── components/
├── styles/
├── App.jsx
└── main.jsx
```

## Notes

- Built with React and Vite.
- Styled using SCSS without Bootstrap, Tailwind, or other CSS frameworks.
- Responsive layout designed for desktop and mobile (down to 320px).
- Icons and images were exported from the provided design file.
- Includes a functional "Edit Event" modal and navigation with placeholder "Coming Soon" pages for unfinished sections.