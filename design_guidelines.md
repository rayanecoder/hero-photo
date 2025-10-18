# Design Guidelines: Superhero Photo Transformation SaaS Landing Page

## Design Approach
**Selected Approach:** Reference-Based (Visual-Heavy SaaS)
Drawing inspiration from creative SaaS platforms like Canva, Remove.bg, and Lensa AI that showcase visual transformations. The design emphasizes the dramatic before/after transformation and the fun, empowering nature of becoming a superhero.

**Core Principles:**
- Bold, heroic visual identity that excites and inspires
- Clear demonstration of product value through visual examples
- Simplified user journey (upload → choose → download)
- Trust-building through quality showcase

---

## Color Palette

**Dark Mode (Primary):**
- Background: 220 15% 8% (deep slate)
- Surface: 220 12% 12% (elevated cards)
- Primary Brand: 220 90% 56% (electric blue - heroic, trustworthy)
- Accent: 0 85% 60% (vibrant red - action, power)
- Gold Highlight: 45 95% 58% (for premium features/CTAs)
- Text Primary: 0 0% 95%
- Text Secondary: 220 10% 70%

**Light Mode:**
- Background: 220 20% 98%
- Surface: 0 0% 100%
- Primary Brand: 220 85% 48%
- Accent: 0 80% 55%
- Gold Highlight: 45 90% 52%

---

## Typography

**Font Families:**
- Headings: 'Exo 2' (Google Fonts) - Bold, futuristic, superhero aesthetic
- Body: 'Inter' (Google Fonts) - Clean, modern readability
- Accent/CTAs: 'Exo 2' SemiBold

**Hierarchy:**
- Hero Headline: text-6xl/text-7xl, font-bold, tracking-tight
- Section Titles: text-4xl/text-5xl, font-bold
- Subsections: text-2xl/text-3xl, font-semibold
- Body: text-base/text-lg, font-normal
- CTAs: text-lg, font-semibold, uppercase tracking-wide

---

## Layout System

**Spacing Units:** Tailwind units of 4, 8, 12, 16, 20, 24, 32
- Component padding: p-8, p-12
- Section spacing: py-20, py-24, py-32 (desktop), py-12, py-16 (mobile)
- Card gaps: gap-8, gap-12
- Container: max-w-7xl for full sections, max-w-4xl for focused content

**Grid Strategy:**
- Hero: Single column, centered
- How It Works: 3-column grid (desktop), stack mobile
- Gallery: 2-3 column masonry/grid for before/after
- Superhero Selection: 4-6 column grid (icons/cards)
- Features: 3-column grid

---

## Component Library

**Hero Section:**
- Full-width hero with gradient overlay (220 90% 56% to 280 85% 45%)
- Large headline emphasizing transformation ("Transforme-se em Seu Super-Herói Favorito")
- Subheading explaining AI-powered service
- Primary CTA button (gold accent) + Secondary CTA (outline)
- Hero image: Composite showing multiple superhero transformations side-by-side, or single dramatic before/after split

**How It Works (3-Step Process):**
- Three cards with numbered icons (1, 2, 3)
- Upload icon, Superhero selection icon, Download icon
- Short description per step
- Visual flow indicators (arrows/lines) between steps

**Transformation Gallery:**
- Before/After comparison cards with slider or side-by-side layout
- 6-9 examples showcasing different superheroes
- Hover effects revealing superhero name
- Mix of Marvel/DC inspired transformations (Batman, Superman, Wonder Woman, Iron Man, Spider-Man, Captain America)

**Superhero Selection Showcase:**
- Grid of superhero options with iconic silhouettes/logos
- Vibrant background colors per hero (red for Iron Man, blue for Superman, etc.)
- 8-12 superhero options displayed
- "E muito mais" (and many more) card at the end

**Social Proof Section:**
- Stats counter: "X+ fotos transformadas", "X+ heróis satisfeitos"
- Simple testimonial cards with user avatar placeholders
- Rating display (5 stars)

**CTA Section:**
- Bold headline: "Pronto para Sua Transformação Heroica?"
- Large primary button: "Começar Agora - Grátis"
- Subtext about trial or first free transformation

**Footer:**
- Multi-column layout: About, Contact, Legal, Social Links
- Newsletter signup with inline form
- "Powered by Nano Banana AI" badge
- Social media icons (Instagram, Twitter, Facebook)

**Buttons:**
- Primary: Gold background (45 95% 58%), white text, rounded-lg, shadow-lg
- Secondary/Outline: Border-2 white/primary color, backdrop-blur-sm when on images
- Sizes: px-8 py-4 for primary CTAs, px-6 py-3 for secondary

**Cards:**
- Rounded-xl, shadow-xl
- Dark: bg-surface with subtle border
- Light: white with soft shadow
- Hover: transform scale-105, transition-transform

---

## Images

**Required Images:**

1. **Hero Image (Large):** Panoramic composite showing 4-6 people in dramatic superhero transformations. Should feel cinematic and high-quality. Position: Hero section background with gradient overlay.

2. **Gallery Images (6-9 sets):** Before/After comparison pairs showing realistic photo transformations into various superheroes. Each set should demonstrate different superhero styles and diverse people.

3. **Superhero Icons/Silhouettes:** Visual representations for selection grid - can use stylized silhouettes or emblems for each superhero option.

4. **Step Icons:** Upload cloud icon, superhero mask icon, download arrow icon for the process section.

**Image Treatment:**
- Rounded corners (rounded-lg to rounded-2xl)
- Subtle shadow effects
- Gradient overlays on hero for text readability

---

## Animations

**Minimal, Strategic Use:**
- Hero CTA: Subtle pulse effect on primary button
- Gallery: Smooth reveal on scroll (fade-up)
- Cards: Gentle hover lift (transform scale-105)
- Before/After slider: Smooth drag interaction
- Stats counter: Count-up animation on viewport enter

**Avoid:** Excessive parallax, complex scroll animations, auto-playing carousels

---

## Accessibility & Responsive

- Maintain WCAG AA contrast ratios
- All interactive elements min 44x44px touch target
- Responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Single column stack on mobile, multi-column on desktop
- Images with descriptive alt text
- Form labels and proper ARIA attributes