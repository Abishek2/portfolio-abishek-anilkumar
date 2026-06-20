# Abishek Anilkumar - TV SDK & Frameworks Developer Portfolio

> **Main Message:** "I build JavaScript that survives beyond the browser."
> **Concept:** A Smart TV / CTV-style interactive portfolio designed for spatial remote-control environments.

This portfolio is built to reflect the unique technical challenges of the **Software Engineer - TV Frameworks & SDKs** role. Instead of a standard scrolling webpage, it implements a responsive, TV-like streaming interface optimized for 2D spatial navigation (D-pad remotes / arrow keys), while remaining completely scrollable and responsive for recruiters on desktop and mobile viewports.

---

## 📺 Spatial Interaction Model

1. **Remote Navigation (Enhancement):** 
   - Use `ArrowUp` (↑), `ArrowDown` (↓), `ArrowLeft` (←), and `ArrowRight` (→) keys to navigate between cards, CTAs, and lists.
   - Press `Enter` to select/trigger an action (e.g. download resume, open modal, or external links).
   - Press `Backspace` or `Escape` to go back or close active overlay panes.
2. **HbbTV Red Button Overlay:**
   - Press the **`R`** key (or click the pulsing red HbbTV teaser at the bottom-right) to toggle the red-button hybrid broadcast overlay.
   - Once open, use color keys:
     - **`R` (Red):** Close overlay
     - **`G` (Green):** Trigger email client
     - **`Y` (Yellow):** Navigate to GitHub profile
     - **`B` (Blue):** Navigate to LinkedIn profile
3. **Virtual Remote Control (Desktop Visual Aid):**
   - A floating visual TV remote on the left allows recruiters using a mouse to click keys (Up, Down, Left, Right, OK, Back, R) and see the spatial focus respond immediately.
4. **Standard Scrolling (Fallback):**
   - The site remains completely readable and click-friendly for mouse scroll-wheel users and touch screens.

---

## 🛠️ Architecture & Technical Stack

The portfolio demonstrates production-quality engineering constraints:
- **Framework-Free Core:** Designed with zero frameworks (no React, Angular, Vue, or Tailwind) to represent light runtime constraints on low-memory TV chips.
- **Strict TypeScript + Vanilla CSS:** Employs modular components, clean classes, and strict type safety.
- **Custom Spatial Navigation Engine (`FocusManager`):** Calculates 2D spatial candidate scoring based on axis distance and perpendicular penalty to enable seamless keyboard directional flow.
- **HbbTV / Smart TV Compliance:** Uses normalized mapping for standard remote keycodes (including Samsung Tizen, LG webOS, and HbbTV keys).
- **Reduced Motion Support:** Listens to system preferences (`prefers-reduced-motion`) to bypass slide-in and scaling animations.

---

## 📂 File Structure

```
src/
  ├── main.ts                   # Bootstraps elements, remote controller simulator, and overlay services
  ├── data/
  │   └── portfolio-data.ts     # Holds candidate details, project profiles, timeline, and stack
  ├── navigation/
  │   ├── remote.ts             # Captures and maps remote controller keycodes to normalized commands
  │   └── focus-manager.ts      # Tracks spatial 2D coordinates to move outline selections
  ├── ui/
  │   ├── cards.ts              # Modular VanillaJS component renderers (SDK items, timeline, skills)
  │   ├── modals.ts             # Contextual focus locking modal (Project Deep Dive)
  │   └── overlays.ts           # HbbTV Red-Button side drawer panel and color key events
  └── styles/
      ├── global.css            # Base browser resets, Outfit/Inter typography, and neon variables
      ├── tv-interface.css      # Remote panels, OLED colors, overlays, and pulsing indicators
      └── responsive.css        # Stacking column layouts for tablets, mobile, and accessibility
public/
  └── Abishek-Anilkumar-Resume.pdf  # Downloadable PDF resume (Placeholder)
```

---

## 🚀 Getting Started

### 1. Installation
Install the project dependencies in the project folder:
```bash
npm install
```

### 2. Local Development
Run the local dev server with Vite:
```bash
npm run dev
```
Open the local URL (usually `http://localhost:5173`) in your browser.

### 3. Production Build
Compile TypeScript files and bundle the optimized static site with Vite:
```bash
npm run build
```

### 4. Local Preview
Preview the production build locally:
```bash
npm run preview
```

---

## ☁️ Deployment Instructions

This project is a static site and can be hosted for free on either Cloudflare Pages or GitHub Pages.

### Option A: Cloudflare Pages (Recommended)
1. Commit and push the repository to GitHub.
2. Sign in to your [Cloudflare Dashboard](https://dash.cloudflare.com/) and go to **Workers & Pages**.
3. Click **Create Application** -> **Pages** -> **Connect to Git**.
4. Select this repository (`abishek-tv-sdk-portfolio`).
5. In the build settings:
   - **Framework Preset:** `Vite` (or None)
   - **Build Command:** `npm run build`
   - **Build Output Directory:** `dist`
6. Click **Save and Deploy**. Cloudflare will build and host it automatically on every push.

### Option B: GitHub Pages
1. Install the `gh-pages` package:
   ```bash
   npm install gh-pages --save-dev
   ```
2. Add deployment scripts to `package.json`:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run the deploy script to push the compiled bundle to a `gh-pages` branch:
   ```bash
   npm run deploy
   ```
4. In your GitHub repository settings, go to **Pages**, and ensure the source is set to build from the `gh-pages` branch.

---

## ✏️ Customization & Updating Links

To customize the portfolio with your actual URLs, modify the properties in [portfolio-data.ts](file:///home/abishek/Desktop/Projects/Portofolio/src/data/portfolio-data.ts):

- **GitHub Repository Link:** Replace `featuredProject.githubUrl` with your actual repo link.
- **Live Demo Link:** Replace `featuredProject.liveDemoUrl` with your hosted pages URL.
- **Downloadable Resume:** Overwrite the placeholder PDF at `public/Abishek-Anilkumar-Resume.pdf` with your actual resume PDF (ensure the filename remains identical or update `candidate.resumePdf`).
- **Contact Details:** Update the email, linkedin, and github handles inside `candidate` block.
