# Semantic HTML + SCSS + TypeScript Template

This template provides a modern development environment for building semantic HTML markup styled with SCSS and powered by TypeScript. It follows best practices for maintainability and uses Sass’s module system (`@use`/`@forward`) to avoid deprecated `@import` rules【18806136761799†L17-L26】. The SCSS is organized using a scalable folder structure inspired by the 7‑1 pattern and modular design systems【794058724401315†L63-L75】【221251946373630†L114-L124】.

## Features

- **Semantic HTML**: The `index.html` file uses semantic elements such as `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` and `<footer>` to improve accessibility, SEO and maintainability. MDN stresses that using the correct HTML elements for their intended purpose is essential【471702632214485†L189-L246】.
- **Modern SCSS**: Uses Dart Sass with the module system. Variables, functions, mixins and theme maps are defined in `src/scss/abstracts`. Components, layouts and utilities are split into their own directories for easy maintenance【221251946373630†L114-L124】.
- **Theming via CSS variables**: Theme maps are converted into CSS custom properties for each theme (`.theme-light`, `.theme-dark`) using a loop. You can toggle themes at runtime by toggling a class on the `<body>` element, and hover states are precomputed for each theme【221251946373630†L901-L914】.
- **Reusable mixins and utilities**: Includes mixins for flexbox and responsive properties, a simple grid system, spacing and z-index utilities, and display helper classes. You can extend these as needed.
- **TypeScript integration**: A simple `main.ts` toggles between light and dark themes to demonstrate how you might add interactivity. The `tsconfig.json` compiles TypeScript to modern JavaScript in `dist/js`.
- **NPM scripts**: Scripts to build and watch SCSS/TS files.

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Compile assets**

   - One‑off build: `npm run build` (compiles SCSS and TypeScript).
   - Watch files for changes: `npm run watch`.

3. **Preview**

   Open `index.html` in your browser. Use the “Toggle theme” button in the header to switch between light and dark modes.

## Folder Structure

```
semantic-html-scss-ts-template/
├── dist/                 # Compiled CSS and JS output
│   ├── css/
│   └── js/
├── src/
│   ├── scripts/          # TypeScript files
│   │   └── main.ts
│   └── scss/             # SCSS source
│       ├── abstracts/    # Variables, functions, mixins
│       ├── base/         # Reset, typography
│       ├── layout/       # Grid, container
│       ├── components/   # Buttons, cards, etc.
│       ├── utilities/    # Spacing, z-index, display helpers
│       └── themes/       # Theme generation via CSS variables
├── index.html            # Semantic HTML page
├── package.json          # Project metadata and scripts
├── tsconfig.json         # TypeScript configuration
└── README.md             # Project overview (this file)
```

## Notes on SCSS

- The template uses Dart Sass (via the `sass` package). The older `@import` rule is deprecated【18806136761799†L17-L26】; therefore this project relies on `@use` and `@forward` to load modules, ensuring each file is loaded only once【13911687309967†L146-L153】【887861214669179†L108-L118】.
- Themes are defined as maps in `src/scss/abstracts/_variables.scss` and converted to CSS variables inside `src/scss/themes/_index.scss`. You can add more themes or tokens by editing these files.
- To add new components or utilities, create a new partial (e.g., `_alerts.scss`) in the appropriate directory and forward it through the `_index.scss` file.

## Notes on Semantic HTML

MDN emphasises that using the appropriate elements (such as `<button>` instead of a `<div>` when creating a button) enhances accessibility and keyboard navigation【471702632214485†L209-L246】. This template follows those guidelines by structuring content with semantic tags and meaningful headings.

## Extending the Template

Feel free to extend this template by adding more components, layouts or utilities. If you need additional SCSS features (e.g., maps, lists or mathematical functions), you can import Sass’s built‑in modules like `sass:map`, `sass:list` and `sass:math` as needed. See the official Sass documentation for details.
