# eGov Foundation – React Landing Page

A pixel-faithful React + Vite + Tailwind CSS rebuild of the eGov Foundation landing page.

## 🚀 Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Add your static images

Copy all image files into the `public/statics/` folder:

```
public/
  statics/
    eGov.png
    EGO.png
    ENG.avif
    animate-bg1t.png
    People1.png
    crowd2.jpeg
    ICU-Equipment.G16.2k-1-3.png
    covid-vaccine-1.png
    thumb-1.jpg
    thumb-2.png
    digit-n.png
    DIGIT-Image-Only.png
    State-led-Thumb.jpg
    DOT-September-Thumb.jpg
    dot-2025-5.jpg
    Group-20708-1.png
    sup-1.png
    sup-2.png
    sup-3.png
    sup-4.png
    email_.png
```

> **Note:** All images use placeholder fallbacks if the files are missing, so the app works without images too.

### 3. Start the dev server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for production

```bash
npm run build
```

---

## 📁 Project Structure

```
src/
  components/
    TopBar.jsx          – Top bar with links and language switcher
    Navbar.jsx          – Sticky responsive navbar with mobile menu
    HeroSection.jsx     – Hero with headline, description and CTA buttons
    ImpactSection.jsx   – Impact stats on background image
    ApproachesSection.jsx – Tabbed approach cards (Public Health, etc.)
    SustainingSection.jsx – "Sustaining change" section with story cards
    DigitSection.jsx    – DIGIT platform section (dark blue)
    LatestSection.jsx   – ⭐ Products section with search + filter + loading + no-results
    ProductCard.jsx     – Individual product/article card
    SkeletonCard.jsx    – Loading skeleton card
    SupportersSection.jsx – Supporter logos
    Footer.jsx          – Footer with subscribe form + social links
  data/
    mockData.js         – Mock JSON data for "Latest at eGov"
  App.jsx               – Root component
  main.jsx              – Entry point
  index.css             – Global styles + Tailwind directives
```

---

## ✅ Features Implemented

- ✅ All sections from reference HTML/CSS recreated
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Product cards (image, title, author, date, chips)
- ✅ **Search bar** – filter by title or tag in real time
- ✅ **Category filter** – tab buttons for each category
- ✅ **Loading state** – skeleton cards with shimmer animation (800ms simulated fetch)
- ✅ **"No results found"** state with clear filters button
- ✅ See all / Show less toggle
- ✅ Mobile hamburger menu
- ✅ Scroll reveal animations
- ✅ Image fallbacks (placeholders if statics are missing)
- ✅ Subscribe form with validation

---

## 🛠 Tech Stack

- **React 18** – functional components + hooks
- **Vite 5** – fast dev server & build tool
- **Tailwind CSS 3** – utility-first styling
- **DM Sans** – Google Fonts (matches original)
- **Bootstrap Icons** – icon set (matches original)
