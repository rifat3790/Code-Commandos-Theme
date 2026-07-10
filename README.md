# ⚜️ Code Commandos Shopify Theme

[![Shopify OS 2.0](https://img.shields.io/badge/Shopify-Online%20Store%202.0-green.svg?style=flat-square)](https://shopify.dev/themes)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg?style=flat-square)](https://opensource.org/licenses/MIT)

An ultra-premium, luxury-focused Shopify Online Store 2.0 theme crafted specifically for high-end boutique stores, fashion lookbooks, artisan portfolios, and rich brand storytelling. Equipped with over 50 custom-designed sections, interactive user interfaces, and custom page templates, it provides merchants with total creative layout freedom.

---

## 📖 Table of Contents
* [✨ Core Highlights](#-core-highlights)
* [🧩 Interactive Sections Catalog](#-interactive-sections-catalog)
  * [1. Brand Storytelling & Creative Layouts](#1-brand-storytelling--creative-layouts)
  * [2. High-Conversion E-Commerce Engines](#2-high-conversion-e-commerce-engines)
  * [3. Structural & Content Blocks](#3-structural-&-content-blocks)
* [🎨 Styling & Design System](#-styling--design-system)
* [📁 Directory Structure](#-directory-structure)
* [🚀 Installation & Setup](#-installation--setup)
* [🛠️ Developer Customization Guide](#-developer-customization-guide)

---

## ✨ Core Highlights

* **Visual-First Brand Storytelling:** Immersive scroll effects, parallax lookbooks, interactive timelines, and circular showreels designed to evoke emotions and highlight artisan details.
* **Custom Blocks Builder:** A flexible drag-and-drop page builder system built directly into native Shopify sections, allowing customizable blocks (Heading, Text, Image, Video, Button, and Product links) in single wrappers.
* **High-Conversion Utility Suite:** Includes an integrated wishlist engine, a side-by-side product comparison chart, a dynamic bundle selector, and a slide-out AJAX cart drawer.
* **Modern CSS & Variables Pipeline:** Scope schemes automatically dynamically mapping background, text, borders, buttons, and badges based on merchant settings.

---

## 🧩 Interactive Sections Catalog

### 1. Brand Storytelling & Creative Layouts

Our suite of luxury sections lets you present your brand dna, milestones, and craft without writing a line of code.

| Section Filename | Features & Description |
| :--- | :--- |
| `luxury-circular-showreel.liquid` | A spinning circular layout showcasing interactive video clips and product showreels. |
| `luxury-hotspots.liquid` | Overlay interactive pins (hotspots) onto an image; hovering or clicking triggers a detailed product card popup. |
| `luxury-story-timeline.liquid` | Highlight key years, accomplishments, or milestones on a responsive horizontal brand timeline. |
| `luxury-parallax-lookbook.liquid` | Parallax scrolling columns showcasing matching editorial photos and shopping buttons. |
| `luxury-spinning-pillars.liquid` | Interactive cards styling that tilts or spins upon user hover to present products or categories. |
| `luxury-interactive-story.liquid` | Multistage tab-controlled storytelling segments with rich descriptions and numbers. |
| `luxury-scrolling-words.liquid` | Vertical or horizontal marquee scrolling terms mapping brand statements or values. |
| `luxury-artisans-team.liquid` | Custom grids optimized to display artisan signatures, profile images, and bios. |
| `luxury-brand-dna.liquid` | Grid segment mapping icons, title metrics, and brand features. |

### 2. High-Conversion E-Commerce Engines

Empower your customers to shop directly from interactive pages, customize their orders, and compare products.

* **Product Bundle Builder (`product-bundle.liquid`):** Allows shoppers to choose combinations of matching products and add them together with a discounted or bundle price in a single click.
* **Product Comparison Engine (`luxury-product-comparison.liquid` / `main-compare.liquid`):** Responsive grid outlining product specs, ratings, price differences, and custom parameters.
* **Wishlist Page (`main-wishlist.liquid`):** Native cookies-backed or customer-backed wishlist tracker displaying product cards in real-time.
* **Cart & Drawer (`cart-drawer.liquid`):** AJAX slide-out cart drawer containing notes input, dynamic cart-item counts, and express checkout triggers.
* **Age Verifier (`age-verifier.liquid`):** Splash screen age validation popup before users enter the site or specific collections.

### 3. Structural & Content Blocks

* **Custom Blocks Builder (`custom-blocks-builder.liquid`):** Fully customizable layout builder where merchants can drag, drop, reorder, and modify child snippets:
  * `builder-heading.liquid` - Highly-styled typographic headings.
  * `builder-text.liquid` - Rich paragraphs with layout rules.
  * `builder-image.liquid` - Responsive images with optional borders/radius.
  * `builder-video.liquid` - Embedded HTML5 or YouTube/Vimeo blocks.
  * `builder-product.liquid` - Direct cart-buy/quickview cards.
  * `builder-button.liquid` - Color scheme tailored CTA link vectors.

---

## 🎨 Styling & Design System

The theme operates on a unified design token pipeline injected in `layout/theme.liquid`:

### Typography Scale
* **Headings Font:** Backed by *Cormorant Garamond* (Serif) or custom merchant CDN WebFont injection (`settings.custom_font_heading_url`).
* **Body Font:** Backed by *Jost* (Sans-serif) or custom body CDN Font injection.
* **Dynamic Sizes:** Controlled via CSS variables:
  ```css
  --font-size-h1: {{ settings.font_size_h1 }}px;
  --font-size-body: {{ settings.font_size_body }}px;
  --font-weight-h1: {{ settings.font_weight_h1 }};
  ```

### Color Schemes Scoping
Shopify's dynamic OS 2.0 scheme variables are mapped cleanly. Every section wrapping element inherits class indicators:
```html
<div class="color-{{ section.settings.color_scheme }}">...</div>
```
This scopes colors automatically inside the CSS:
* `--color-bg`
* `--color-text`
* `--color-primary`
* `--color-btn-bg` / `--color-btn-text`

### Curvatures & Padding Defaults
Border radii are configurable globally via the theme customization pane:
* `--button-border-radius` (Buttons curvature)
* `--card-border-radius` (Product card elements)
* `--image-border-radius` (Editorial image blocks)

---

## 📁 Directory Structure

```text
├── assets/                  # CSS Stylesheets, Javascript Components, and Vendor libraries
│   ├── global.css           # Core styling rules, buttons, grids, layout rules
│   ├── global.js            # Base theme logic, helper drawers, AJAX Cart logic
│   ├── component-search-popup.js # Dynamic slide search components
│   └── section-*.css / .js  # Scoped style sheet / scripts loaded per section
│
├── config/                  
│   ├── settings_data.json   # Theme presets and saved customizer configurations
│   └── settings_schema.json # Admin customizer panel schemas and settings configurations
│
├── layout/                  
│   └── theme.liquid         # Base layout document housing CDNs, fonts, global styles, and headers
│
├── locales/                 
│   └── en.default.json      # English translations mapping all text placeholders
│
├── sections/                
│   ├── custom-blocks-builder.liquid # Drag-and-drop layout builder
│   ├── luxury-*.liquid      # Luxury interactive sections library
│   ├── main-*.liquid        # Templates mapping (product page, cart page, search page)
│   └── *.liquid             # Standard layouts (header, footer, announcement-bar)
│
├── snippets/                
│   ├── builder-*.liquid     # Block fragments for Custom Blocks Builder
│   ├── product-card.liquid  # Reusable product card component
│   └── *.liquid             # General snippets (icons, search drawers, meta-tags)
│
└── templates/               
    └── *.json               # JSON templates mapping OS 2.0 page configuration
```

---

## 🚀 Installation & Setup

1. **Upload the Theme zip:**
   * Go to your Shopify Admin Dashboard > **Online Store** > **Themes**.
   * Click **Add theme** > **Upload zip file**.
   * Choose the project root archive folder containing the structural folders.
2. **Enable Customer Accounts:**
   * Needed to leverage full functionality of the native Wishlist pages.
3. **Configure Customizer Options:**
   * Click **Customize** to access settings.
   * Add color palettes inside the **Theme settings** > **Colors** pane.
   * Adjust typography settings and choose custom fonts.

---

## 🛠️ Developer Customization Guide

### Creating a New Luxury Section
1. Create your section in `sections/my-new-luxury-section.liquid`.
2. Define a matching stylesheet `assets/section-my-new-luxury-section.css` and load it at the top:
   ```liquid
   {{ 'section-my-new-luxury-section.css' | asset_url | stylesheet_tag }}
   ```
3. Use the CSS variables to maintain visual consistency:
   ```css
   .my-luxury-element {
     font-family: var(--font-heading);
     color: var(--color-text);
     transition: var(--transition-smooth);
   }
   ```
4. Define the proper schema layout containing `color_scheme` inside your schemas definitions.

---

*Theme Developed and Maintained by the Code Commandos Engineering Team.*
