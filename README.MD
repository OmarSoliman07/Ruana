# RUA — Front-End Dashboard & Responsive Layout Implementation

A responsive front-end dashboard built with **HTML5**, **CSS3**, **Bootstrap 5**, and **Swiper.js**, featuring a collapsible sidebar navigation, top bar with search/controls, announcement banner, hero slider, card sections, and contact layout.

## Tech Stack & Used Tools

* **HTML5**: Semantic structure (`nav`, `aside`, `main`, `section`) and custom SVG icons/logos.
* **Bootstrap 5.3**: Responsive grid system (`container`, `row`, `col-*`, `g-*`), spacing, display helpers (`d-none`, `d-md-block`, `d-md-none`), and truncation utilities (`text-truncate`).
* **Custom CSS (`style.css`)**: CSS custom properties (`:root` variables for colors and theme tokens), custom spacing/typography classes, responsive media queries, and mobile drawer/slider rules.
* **Swiper.js (v11)**: Touch-friendly sliders for the hero banner and mobile-only carousels (`max-width: 768px`) controlled dynamically via `matchMedia`.

## Layout Architecture & Technical Decisions

### 1. Mobile Navigation Drawer & TopBar Layering

* On mobile screens (`max-width: 768px`), `#side-nav` uses `position: fixed` with a high `z-index` so it overlays the layout cleanly instead of squeezing adjacent content.
* Because `#burger` is inside `.topBar`, `.topBar` is positioned with a higher `z-index` than `#side-nav` so the toggle button stays accessible when opening and closing the menu.

### 2. Grid Setup, Mobile Swiper & Using AI Effectively

* **What I initially tried & why it broke**:
  * I built the layout as a grid first and had everything set up, but as soon as I tried to turn it into a Swiper (`slidesPerView: 2`, `spaceBetween: 12`), the layout broke on mobile—causing spacing/alignment conflicts (such as partial visibility of the next card or top-border clipping) and requiring clean reset behavior when switching back to desktop.
  * Part of the friction came from not knowing how to frame the problem and use AI effectively in that exact spot—where I already had a working grid and wanted Swiper to take over on mobile without breaking it.

* **Why we made the CSS & Swiper adjustments we did**:
  * Using AI to understand what Swiper changes on mobile versus desktop helped isolate the mobile slider rules (`max-width: 768px`), keep top/overflow spacing clean so card borders aren't clipped, and keep the desktop grid layout intact without lingering Swiper styles.

## Key Takeaways & Revisions

* **Text Truncation (`text-truncate`)**: Reviewed how `text-truncate` behaves inside constrained responsive containers so long labels and titles truncate cleanly without overflowing.


## Project Structure

```text
├── index.html      # Main page markup
├── style.css       # Theme variables, layout rules, media queries, and component styles
├── index.js        # Swiper initialization/destruction and interactive UI handlers
├── assets/         # Images, logos, and icons
└── README.md       # Project documentation and technical notes
```