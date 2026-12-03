# Premium Immersive Personal Portfolio

An award-winning personal developer portfolio engineered for an Informatics student & aspiring software engineer. Built with Next.js App Router, React 19, Three.js / React Three Fiber, GSAP ScrollTrigger, Tailwind CSS v4, and Lenis smooth scrolling.

---

## Visual Direction & Aesthetic

- **Theme**: Dark premium aesthetic with metallic accents and editorial typography.
- **Palette**:
  - Background: `#08090B`
  - Secondary / Card: `#17191E` / `#0E1015`
  - Text: `#E8EAF0` (Primary) / `#747B8A` (Muted)
  - Accent: `#A8B8FF` (Electric Periwinkle)
- **Typography**:
  - Headlines: `Space Grotesk`
  - Body & Captions: `Inter`
  - Display & Counters: `Sora`

---

## Architecture & Section Hierarchy

1. **Section 01 — Hero**: Split headline entrance (*"I BUILD DIGITAL EXPERIENCES"*), interactive 3D metallic sculpture (`HeroScene`), pointer parallax, live availability badge, and scroll indicators.
2. **Section 02 — About Me**: Asymmetric editorial layout (*"CURIOUS BY NATURE. DEVELOPER BY PASSION"*), Informatics academic background, software engineering philosophy, and algorithmic discipline matrix.
3. **Section 03 — Selected Works**: High-contrast project showcase (*"SELECTED WORKS"*), metrics, tech badges, live demo and repository links.
4. **Section 04 — Tech Stack**: Categorized tools showcase (*"TOOLS OF MY CRAFT"*), interactive category switching, and production-ready module badges.
5. **Section 05 — Journey**: Refined chronological timeline (*"ALWAYS LEARNING. ALWAYS BUILDING"*), academic milestones, leadership roles, and competition awards.
6. **Section 06 — Contact**: Direct interaction hub (*"HAVE AN IDEA? LET'S BUILD IT"*), one-click clipboard email copy, and direct social links.
7. **Footer**: Live UTC+7 local time clock, architectural sign-off, and back-to-top navigation.

---

## Customizing Your Content

All personal content, project details, skills, journey milestones, and social links are managed in a single, strictly-typed file:

👉 `src/data/portfolioData.ts`

Modify your name, bio, projects, and contact info there and the entire portfolio updates automatically.

---

## Tech Stack & Libraries

- **Framework**: [Next.js](https://nextjs.org/) 16+ (App Router, Turbopack)
- **Runtime**: [React 19](https://react.dev/)
- **3D Graphics**: [Three.js](https://threejs.org/) & [@react-three/fiber](https://r3f.docs.pmnd.rs/)
- **Motion & Timelines**: [GSAP](https://gsap.com/) & ScrollTrigger
- **Smooth Scrolling**: [Lenis](https://lenis.darkroom.engineering/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/) & Custom SVG icons

---

## Running Locally

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```
