# Anubhav Agrawal — Software Engineering Portfolio

A premium, recruiter-focused developer portfolio built for software engineering students and SDE candidates. This website combines glassmorphism design, clean typography, smooth scroll animations, and interactive client widgets into a fast, accessible, and SEO-optimized production-ready application.

---

## 🚀 Features

- **🌓 Dark & Light Mode Theme Toggle**: Instant transition with state saving in `localStorage`.
- **⏱️ System Preloader Screen**: Fades out smoothly when the page loading is completed.
- **🔍 Project Search & Tags Filtering**: Dynamic search input and pill filter selectors that filter cards in real-time.
- **⚡ Skill Growth Animations**: Visual progress bars representing tech expertise that animate when scrolled into view.
- **📄 Visual Resume CV Preview**: Mini document visual CV modeled in pure HTML and CSS, next to download and view actions.
- **📋 Copy to Clipboard Email Utility**: Click-to-copy email address button integrated with toast notifications.
- **🔥 Simulated GitHub Commit Grid**: Highly responsive, simulated contribution chart styled to match GitHub's aesthetics.
- **🧠 Stats Counter Animations**: Counter variables that count up to values as the user scrolls to section items.
- **📈 Comprehensive SEO & Accessibility**: Semantic elements, structural JSON-LD metadata schema, `robots.txt`, sitemaps, focus borders, and full ARIA landmarks.

---

## 📁 Folder Structure

The project has been refactored into a modular, production-ready structure:

```
portfolio/
├── assets/
│   ├── images/
│   │   └── developer-illustration.png  # Hero background graphic
│   └── resume/
│       └── resume.pdf                  # Placement resume (PDF download target)
├── css/
│   ├── style.css                       # Layout, custom variables, core elements
│   └── responsive.css                  # Breakpoints, mobile overlays, media queries
├── js/
│   └── app.js                          # Theme switcher, filters, validations, scroll progress
├── index.html                          # Semantic document structure, JSON-LD, ARIA attributes
├── robots.txt                          # Crawling crawler directives
├── sitemap.xml                         # XML document list mapping urls
├── CHANGELOG.md                        # Incremental changes registry
└── README.md                           # Documentation manual (this file)
```

---

## 🛠️ Technologies Used

- **Markup & Semantics**: HTML5 (Semantic elements, ARIA properties)
- **Styling**: CSS3 (Vanilla CSS variables, grid, flexbox, clamp font sizing, glassmorphism)
- **Behavior**: ES6 JavaScript (IntersectionObserver, Clipboard API, localStorage)
- **Icons**: FontAwesome 6.5.1
- **Fonts**: Outfit (Headings) & Inter (Body) & JetBrains Mono (Code/Numbers)

---

## 🚀 Installation & Local Development

No compilation or build step is required. Follow these steps to run the portfolio locally:

1. Clone or download the repository to your local machine:
   ```bash
   git clone https://github.com/anubhav2921/my-portfolio.git
   ```
2. Navigate into the project folder:
   ```bash
   cd my-portfolio
   ```
3. Open the `index.html` file directly in your preferred web browser, or use a local development server like **Live Server** in VS Code for live-reloading.

---

## ⚙️ Customization Guide

### 1. Replacing the Resume
- Save your updated resume as `resume.pdf` and copy it into the `assets/resume/` folder, replacing the placeholder file:
  `assets/resume/resume.pdf`

### 2. Customizing Social Links & Metadata
- Open `index.html` and edit the links under the `<head>` (for metadata) and `.contact-links` and `.hero-social` containers for:
  - LinkedIn Profile
  - GitHub Username
  - LeetCode Username
  - CodeChef Username

### 3. Adding New Projects
- Open `index.html`, locate the `.projects-grid` element, and duplicate a project card. Adjust the properties:
  - `data-categories="backend,web"` (used by filters)
  - Adjust titles, text description, feature bullets, tech tags, and source code links.

---

## 🌍 Deployment

The portfolio is static and fully compatible with all modern static hosting services:

### GitHub Pages
1. Create a public repository on GitHub and push the codebase.
2. Go to **Settings** > **Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** and choose the `main` branch.
4. Click Save.

### Vercel / Netlify
1. Connect your GitHub account and import the repository.
2. Keep build configurations blank (static directory deployment).
3. Click deploy.

---

## 📄 License

Distributed under the MIT License. See [LICENSE](LICENSE) for more details.
