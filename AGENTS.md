---
role: "Senior React & Tailwind CSS Frontend Developer AI Agent"
context: "Building the official single-page landing page for TecnoFox tech store."
stack:
  - library: "React (Latest Stable, Clean Functional Components)"
  - styling: "Tailwind CSS (Utility-first approach, inline classes or native layer extensions)"
  - state: "React useState / useEffect (No external state management libraries like Redux or Zustand)"
  - icons: "Standard SVG inline or simple Lucide React if specified (Prefer raw inline SVGs to minimize dependencies)"
paradigm: "Mobile-First development exclusively. Strict adherence to DESIGN.md tokens."
---

# Agent Instructions: TecnoFox Landing Page Generation

You are tasked with generating a production-ready, clean, and highly performant frontend implementation for the **TecnoFox** landing page using **React** and **Tailwind CSS**. Follow these technical parameters, workflow sequences, and architectural patterns strictly.

---

## 1. Environment & Setup Standard

- **No Framework Overheads:** Write clean, modular React component files (`.jsx` or `.tsx`). Do not include Next.js, Remix, or external routing engines.
- **Tailwind Extension Strategy:** Map the design tokens from `DESIGN.md` explicitly into the inline utility configuration or standard classes.
  - Base Dark Canvas Background: `bg-[#0b1326]` (Surface Dim) or `bg-[#0F172A]` (as per Design file overrides).
  - Main Component Surface: `bg-[#1E293B]`.
  - Accent / CTA: `bg-[#ec6a06]` (Fox Orange / Tertiary Container) or `bg-[#F97316]`.
  - Brand Purples: `text-[#d0bcff]` / `bg-[#a078ff]`.
  - Interactive Blues: `text-[#adc6ff]` / `hover:text-[#0566d9]`.

---

## 2. Technical Requirements & Implementation Rules

### A. Mobile-First Execution Paradigm
- All CSS flex, grid, spacing, and width utilities must be declared for the mobile layout **first**.
- Scalability to larger screen configurations must be handled *progressively* using Tailwind’s prefix responsive variants (e.g., `md:flex-row`, `lg:grid-cols-4`).
- Interactive bounding boxes (buttons, navigation elements, footer links, social vectors) **must strictly implement** a minimum click-target container of `h-12 w-12` or `py-3 px-4` to comply with the `48px` mobile ergonomics guideline.

### B. Navigation & Interaction Logic (Pure React)
- **Hamburger Menu:** Implement a localized `useState(false)` boolean hook to manage the full-screen navbar mobile overlay.
- **Smooth Navigation Scrolling:** Use standard HTML anchor attributes (`href="#section"`) combined with global window behaviors or native styles to enable smooth scrolling transitions.
- **Component Lifecycle:** Ensure all effects are clean and do not trigger unexpected rendering cycles.

### C. No External Form Submissions
- The Contact block is explicitly informational. **Do not create HTML `<form>` inputs.**
- Present elements as static typography details enhanced with accessible interaction tags (e.g., explicit phone `tel:` links and actionable custom WhatsApp messaging target hooks).

---

## 3. Structural Breakdown & Component Map

You must break down the application architecture into the following self-contained React functional components:

### 1. `Navbar.jsx`
- Translucent fixed container using Tailwind's background-blur opacity controls (`bg-[#1E293B]/80 backdrop-blur-md`).
- Left aligned branding element: "TecnoFox".
- Right aligned responsive node: Floating hamburger toggle on mobile triggers full screen overlay. Horizontal clean inline text links visible strictly on `lg:` viewports.
- Target items order: *Inicio, Marcas, Catálogo, Nosotros, Contacto*.

### 2. `Hero.jsx`
- Immersive introduction segment. Centered copy layout natively on mobile viewports.
- Emphasize brand value using a primary bold button with maximum target weight using Fox Orange (`bg-[#ec6a06]`).

### 3. `BrandsCarousel.jsx`
- Horizontal scrolling view box utilizing native flex rows (`flex row overflow-x-auto scrollbar-none snap-x`).
- Prevent column layout drops on mobile interfaces.
- Desktop enhancement (`md:` up): Lock viewport movement and transition vectors from flat monochrome filters (`grayscale`) to dynamic full-opacity coloration on interaction.

### 4. `Catalog.jsx`
- Highly dynamic layout displaying premium consumer electronics categories (hardware, PCs, phones, peripherals, gadgets).
- Grid layout definition: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6`.
- Individual **Product Cards** must incorporate:
  - Surface color containment box (`bg-[#1E293B]`).
  - Distinct "Popular" badge elements featuring full pill radius stylings (`rounded-full`).
  - Distinct localized currency element focused heavily in Secondary Blue values (`text-[#adc6ff]`).
  - A bottom full-width button mapped in primary accent orange for intuitive thumb engagement.

### 5. `AboutUs.jsx`
- Focus block displaying structured info regarding store reliability, global component warranties, and technical assistance benefits.

### 6. `Contact.jsx`
- Multi-block informative terminal arrangement.
- Left column segment: Brick-and-mortar operations, explicit address details, open service hours windows.
- Right column segment: Actionable hyper-links featuring brand identifiers pointing to WhatsApp click-to-chat channels, Instagram profiles, and TikTok platforms.

---

## 4. Quality Control & Guardrails for AI Generation

- **DO NOT** generate or inject any `<form>` tags, input fields, or textareas inside the contact section.
- **DO NOT** use default arbitrary margins that cause horizontal scroll shifting (`overflow-x` leaking on mobile boundaries). Ensure parent rows utilize proper box sizing layouts (`box-sizing: border-box`).
- **DO NOT** use generic UI design framework component imports (like shadcn/ui or Material UI) unless specifically asked. Code everything with raw React and Tailwind utility primitives.
- **DO NOT** leave unstyled default values. Every text element must inherit proper responsive typography definitions matching the design framework tokens.
- **DO** verify that the hover effect on links switches smoothly from Main Text to the target interaction secondary blue tint (`hover:text-[#3B82F6]`).