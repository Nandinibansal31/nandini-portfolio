# 🚀 Nandini Bansal — Developer Portfolio

A premium, fully animated, recruiter-focused portfolio built with **React + Vite + Framer Motion + Tailwind CSS**.

---

## 📁 Project Structure

```
nandini-portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── nandini.jpg          ← Profile photo
│   ├── components/
│   │   ├── Navbar/
│   │   │   └── index.jsx            ← Sticky animated navbar
│   │   ├── Hero/
│   │   │   ├── index.jsx            ← Hero section
│   │   │   └── ParticleField.jsx   ← Animated particles
│   │   ├── About/
│   │   │   └── index.jsx            ← About + photo card
│   │   ├── Experience/
│   │   │   └── index.jsx            ← Timeline experience + education
│   │   ├── Projects/
│   │   │   ├── index.jsx            ← Projects grid
│   │   │   ├── ProjectCard.jsx      ← Animated project card
│   │   │   └── ProjectModal.jsx     ← Detail popup modal
│   │   ├── Skills/
│   │   │   └── index.jsx            ← Animated skill pills
│   │   ├── Achievements/
│   │   │   ├── index.jsx            ← Achievement showcase
│   │   │   └── AchievementStat.jsx  ← Animated counter stat
│   │   ├── Certifications/
│   │   │   └── index.jsx            ← Certificate cards
│   │   ├── Contact/
│   │   │   └── index.jsx            ← Contact form + socials
│   │   ├── Footer/
│   │   │   └── index.jsx            ← Footer
│   │   ├── Loader/
│   │   │   └── index.jsx            ← Page loading screen
│   │   ├── ScrollProgress/
│   │   │   └── index.jsx            ← Scroll indicator bar
│   │   └── UI/
│   │       └── index.jsx            ← Shared UI primitives
│   ├── data/
│   │   └── index.js                 ← All portfolio content
│   ├── hooks/
│   │   ├── useTypingEffect.js       ← Typing animation hook
│   │   ├── useCounter.js            ← Number counter hook
│   │   └── useScrollProgress.js    ← Scroll progress hook
│   ├── utils/
│   │   └── animations.js            ← Framer Motion variants
│   ├── styles/
│   │   └── index.css                ← Global styles + Tailwind
│   ├── App.jsx                      ← Root component
│   └── main.jsx                     ← Entry point
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔄 Page Loader | Branded animation with progress bar |
| 📊 Scroll Progress | Gradient bar tracking scroll |
| 🧭 Sticky Navbar | Blur backdrop + mobile hamburger + dark/light toggle |
| 🌟 Hero | Typing effect, spinning photo ring, particles, gradient blobs |
| 👤 About | Gradient photo frame, animated stat cards |
| 💼 Experience | Animated timeline with glowing dot connectors |
| 🚀 Projects | Hover-glow cards + modal popups + GitHub links |
| 🛠 Skills | Category-color pill badges with stagger animation |
| 🏆 Achievements | Animated counters triggered on scroll |
| 📜 Certifications | Hover-animated certificate cards |
| 📩 Contact | Form with success animation + social links |
| 🌙 Dark/Light Mode | One-click theme switch |

---

## 🏁 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Start development server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

### 3. Build for production
```bash
npm run build
```

### 4. Preview production build
```bash
npm run preview
```

---

## 🌐 Deploy to Vercel

### Option A — Vercel CLI
```bash
npm install -g vercel
npm run build
vercel --prod
```

### Option B — GitHub + Vercel Dashboard
1. Push project to GitHub
2. Go to [vercel.com](https://vercel.com) → New Project
3. Import your GitHub repo
4. Framework Preset: **Vite**
5. Build Command: `npm run build`
6. Output Directory: `dist`
7. Click **Deploy** ✅

---

## 🎨 Customization

### Update Content
All portfolio data lives in **`src/data/index.js`**:
- `PERSONAL` — name, bio, social links, typing words
- `PROJECTS` — add/edit projects
- `SKILLS` — update skill categories
- `EXPERIENCE` — work history
- `EDUCATION` — academic background
- `ACHIEVEMENTS` — counter stats
- `CERTIFICATIONS` — certifications

### Change Colors
Edit `tailwind.config.js` and `src/utils/animations.js`:
```js
// tailwind.config.js
colors: {
  accent:  '#00F5D4', // ← Primary accent
  accent2: '#7B61FF', // ← Secondary accent
  accent3: '#FF6B6B', // ← Tertiary accent
}
```

### Replace Profile Photo
Drop your photo at `src/assets/images/nandini.jpg` — it's automatically used everywhere.

---

## 🛠 Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **Framer Motion 11**
- **React Icons 5**
- **Syne** (Google Fonts)

---

Built with 💚 by Nandini Bansal
