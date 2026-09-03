# Rakshitha L U — Accessible Personal Portfolio Website

A production-quality personal portfolio website built for **Rakshitha L U** (Frontend Developer, UI/UX Designer, AI & ML Enthusiast, Database Engineer, and 2× International Hackathon Winner).

Built with strict adherence to **Semantic HTML5**, **CSS3**, **Vanilla JavaScript ES6+**, **Bootstrap 5**, **WCAG 2.1 AAA Accessibility**, **Technical SEO**, and **Performance Optimization**.

---

## 🚀 Key Highlights & Lighthouse Targets

- ♿ **Lighthouse Accessibility Score**: **100**
- 🔍 **Lighthouse SEO Score**: **100**
- 🛡️ **Lighthouse Best Practices Score**: **100**
- ⚡ **Lighthouse Performance Score**: **90+**
- ⌨️ **Keyboard Navigation**: Full support for Tab, Shift+Tab, Enter, Space, Escape, and Skip Navigation.
- 🌓 **Theme Management**: Dark/Light mode switcher with system preference auto-detection and `localStorage` persistence.
- 📱 **Mobile First**: Pixel-perfect responsive breakpoints for 320px, 375px, 425px, 768px, 1024px, 1440px, and 1920px.

---

## 📁 Repository Structure

```text
c:\Users\piyus\OneDrive\Desktop\rash'1st project\
│
├── index.html              # Main semantic HTML5 application
├── robots.txt              # Technical SEO Crawler configuration
├── sitemap.xml             # XML Sitemap for search engines
├── README.md               # Architecture documentation
│
├── css/
│   ├── style.css           # Core design system & CSS variables
│   ├── responsive.css      # Breakpoint media queries
│   └── accessibility.css   # Focus rings, skip link & reduced motion
│
├── js/
│   ├── main.js             # Entry point & dynamic renderer
│   ├── navigation.js       # Mobile drawer & scrollspy
│   ├── projects.js         # Accessible project filter
│   ├── contact.js          # Form validation & live feedback
│   ├── accessibility.js    # Focus helpers & skip link listener
│   └── theme.js            # Light/Dark theme switcher
│
├── data/
│   └── portfolio.js        # Centralized resume data model
│
└── assets/
    ├── images/             # Vector SVG assets & preview graphics
    └── icons/              # Favicon SVG
```

---

## 🛠️ How to Extend for Future Sections

All portfolio data is decoupled into `data/portfolio.js`. To add future sections (e.g. **Blog**, **Services**, **Testimonials**, **Publications**):

1. **Add Data Array** in `data/portfolio.js`:
   ```javascript
   PORTFOLIO_DATA.services = [
     { title: "Frontend Engineering", description: "..." }
   ];
   ```
2. **Add Section HTML** in `index.html` using a semantic `<section id="services">`.
3. **Add Navigation Link** in `<nav>`:
   ```html
   <li><a href="#services" class="nav-link-custom">Services</a></li>
   ```
4. **Render in `js/main.js`** using a clean helper function.

---

## 🌐 Local Testing & Preview

To run locally using Python HTTP server or Node `http-server`:

```bash
# Python 3
python -m http.server 8000

# Or npx http-server
npx http-server ./ -p 8000
```
Open `http://localhost:8000` in your browser.
