# Changelog

All significant modifications to Anubhav Agrawal's developer portfolio are tracked below:

## [1.0.0] - 2026-07-30

### Added
- **Dark/Light Theme Toggle**: Implemented a theme selector in the navigation bar using CSS variables that toggle via Javascript and save the user state in `localStorage`.
- **Preloader Screen**: Added a styled preloading screen (`#preloader`) featuring typing brand details and a progress bar that dissolves upon the page finishing load.
- **Projects Search & Filter**: Added an interactive search box and filtering buttons (All, Java, Backend, Web Dev) that dynamically search tags and titles to update project visibility.
- **Skill Progress Bar System**: Redesigned static skill tags into animated visual progress bars that trigger smoothly when scrolled into view.
- **CodeChef Profile Card**: Added CodeChef star and rating scores under the Coding Profiles section.
- **Visual Resume Component**: Added a visual paper-style mockup of a resume next to the download controls, showcasing education, projects, and skills.
- **Copy Email Button**: Added an email copying clipboard widget next to the email address in the contact section with toast alerts.
- **SEO Elements**: Added schema structures (JSON-LD JSON script), Open Graph card values, Twitter card tags, sitemaps (`sitemap.xml`), and spider guidelines (`robots.txt`).
- **Screen Reader Support**: Integrated ARIA roles, skip navigation links, and styled keyboard focus outlines.

### Changed
- **Directory Reorganization**: Moved codebase files to tidy subdirectories:
  - Styling sheets moved to `css/`
  - JavaScript files moved to `js/`
  - Graphics, illustrations, and documents relocated under `assets/` subfolders (`assets/images/`, `assets/resume/`).
- **CSS Modularization**: Separated media queries out of `style.css` into a standalone stylesheet `css/responsive.css` to clean up build details.
- **Branding Refinement**: Custom colors adjusted to sleek deep backgrounds (`#0B1120`, `#111827`) and vibrant cyan/blue gradients (`#3B82F6` and `#06B6D4`). Adjusted fonts to `Outfit` (headings) and `Inter` (body paragraphs).

### Removed
- Removed old root level stylesheets and script elements (`style.css` and `script.js`).
