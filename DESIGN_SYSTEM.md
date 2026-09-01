# DESIGN_SYSTEM.md — Human-Grade Frontend Constitution

> **Purpose:** A reusable design and implementation constitution for AI coding agents (Codex, Cursor, Claude, Kimi, Copilot, Windsurf, Cline, Aider, or any other model) working on React/Next.js frontends.
>
> **Primary objective:** Produce websites and interfaces that look **specific, authored, brand-aware, content-aware, accessible, responsive, and production-ready** — never like a generic AI-generated template.
>
> **Scope:** New websites, landing pages, redesigns, existing-site improvements, individual components, dashboards, forms, ecommerce surfaces, editorial pages, portfolios, and design-system work.

---

## Thuis Verduurzaamd — Client Brand Guide (Authoritative)

> **Client-supplied brand manual.** These values take priority over generic defaults elsewhere in this file.
> Implemented in `src/config/brand.ts` and `src/app/globals.css`.

### Primary colors

| Name | HEX | RGB | Usage |
|------|-----|-----|--------|
| **Evergreen** | `#0C3321` | 12, 51, 33 | Dark backgrounds, primary text on light surfaces, footer |
| **Turf Green** | `#0A713C` | 10, 113, 60 | Primary buttons, links, brand highlights |
| **Canary Yellow** | `#EAF960` | 234, 249, 96 | Accent CTAs, focus rings, highlights (use dark text on top) |

### Secondary colors

| Name | HEX | RGB | Usage |
|------|-----|-----|--------|
| **Carbon Black** | `#1A1A1A` | 26, 26, 26 | Body text, UI labels |
| **Bright Snow** | `#F9F9F7` | 249, 249, 247 | Page background, light surfaces |

### 60–30–10 composition (this brand)

- **60%** Bright Snow + white cards
- **30%** Evergreen + Turf Green
- **10%** Canary Yellow (sparingly — buttons, accents)

### Typography (client-approved)

| Role | Font | Weights | Usage |
|------|------|---------|--------|
| **Primary** | **Poppins** | 600, 700 | Headings, display type, primary buttons |
| **Secondary** | **Inter** | 400, 500 | Body copy, form labels, navigation, paragraphs |

Do not substitute other fonts unless the client updates this guide.

---

## 0. The Definition of “AI Slop”

An element is **not** AI slop merely because it uses a gradient, cards, a Bento layout, Lucide icons, Tailwind, shadcn/ui, Motion, or any other popular technique.

It becomes AI slop when the model chooses a pattern **by default**, without a defensible connection to the brand, content, audience, interaction, information architecture, or existing product language.

**The test:**

> If the logo, company name, copy, and images were swapped with another random startup, would the interface still look equally “correct”?

If yes, the design is probably under-authored.

**Never optimize for “looks like a polished template.” Optimize for “could only reasonably belong to this product/brand.”**

---

## 1. Instruction Priority

When instructions conflict, apply this order:

1. Explicit user/client requirements.
2. Existing product behavior, data contracts, accessibility, and functional constraints.
3. Existing repository conventions and established design language.
4. This `DESIGN_SYSTEM.md`.
5. A library's demo styling or AI model defaults.

Do not use this file to erase a client-approved visual language. Use it to prevent lazy design decisions.

---

## 2. Mandatory Pre-Design Audit

Before changing UI, inspect what exists.

### For an existing website/app

You **MUST** inspect:

- `package.json` and lockfile.
- Framework/router structure.
- Existing CSS strategy.
- Theme/tokens/CSS variables.
- Font loading.
- Existing component primitives.
- Button, input, card, modal, nav, table, typography and spacing patterns.
- Existing icon family.
- Existing motion library.
- Existing breakpoints/container widths.
- Existing page templates.
- Real content and real data states.
- Brand assets: logo, imagery, illustrations, product screenshots.
- Accessibility conventions.
- Dark/light theme behavior if present.

Then write an internal implementation decision:

`KEEP` / `EXTEND` / `REFACTOR` / `REPLACE`

Do not replace an established system merely because you know another library.

### For a new website/app

Infer or extract:

- Brand personality: restrained, editorial, technical, playful, luxury, industrial, local, corporate, experimental, etc.
- Audience sophistication and intent.
- Primary conversion goal.
- Information density.
- Content types.
- Logo geometry.
- Brand colors and useful neutrals.
- Image/photography style.
- Type personality.
- Required trust signals.
- Device priorities.
- Performance constraints.
- Accessibility constraints.
- Technical constraints.

If source material is thin, make **conservative layout assumptions**, not invented business claims.

---

## 3. Two Operating Modes

### MODE A — NEW BUILD

1. Extract brand cues.
2. Pick one coherent design direction.
3. Define tokens before decorating components.
4. Create hierarchy from content, not from a starter template.
5. Select the smallest library stack that supports the direction.
6. Build key primitives.
7. Build one representative page.
8. Test responsive behavior.
9. Extend the system.
10. Run the anti-slop audit before considering the page finished.

### MODE B — EXISTING FRONTEND IMPROVEMENT

1. Preserve working behavior.
2. Preserve recognizable brand cues unless redesign is explicitly requested.
3. Reuse existing dependencies before adding new ones.
4. Extract current tokens and identify inconsistencies.
5. Improve hierarchy, spacing, composition, states, and responsiveness first.
6. Add a new primitive library only if the current stack cannot solve the need safely.
7. Do not mix multiple visually opinionated component systems.
8. Match existing component APIs where reasonable.
9. Migrate incrementally.
10. Show visual improvement without making the page look like it came from a different company.

---

## 4. Library Selection Law

**Libraries are implementation ingredients, never the creative direction.**

Selection order:

1. Existing project primitive/component.
2. Existing project utility/library.
3. Native platform/CSS capability.
4. A small headless primitive.
5. A source-owned component pattern.
6. A specialized library for a genuinely complex interaction.
7. A full visual component system only when the product context benefits from it.

### Hard constraints

- Prefer **one primary primitive family**.
- Prefer **one icon family**.
- Prefer **one animation engine**.
- Prefer **one form strategy**.
- Prefer **one toast system**.
- Prefer **one charting system per visual language**, unless a special visualization needs another.
- Never install a package just to avoid writing 15–30 lines of straightforward UI code.
- Never combine MUI + Chakra + Ant + shadcn on the same surface merely because components are convenient.
- Never make public marketing pages inherit the untouched demo aesthetic of a UI kit.
- Verify current package compatibility, maintenance, licensing, and Next.js/React support **at implementation time** before adding a dependency.

---

## 5. Design Direction Before Components

Before coding a major page, choose a direction using this template:

```md
DESIGN DIRECTION
- Brand adjectives:
- Audience:
- Primary action:
- Content density:
- Visual reference cues from supplied assets:
- Typography approach:
- Shape language:
- Color behavior:
- Image behavior:
- Motion behavior:
- Layout rhythm:
- Signature motif:
- Explicitly avoided clichés:
```

A **signature motif** should be a small repeatable idea derived from the brand: linework from the logo, a crop treatment, grid behavior, typographic device, material texture, corner geometry, photographic framing, data motif, illustration rule, etc.

Do not invent a motif that competes with the logo.

---

## 6. Token System

Use tokens before arbitrary values.

```css
:root {
  --bg: ...;
  --surface: ...;
  --surface-raised: ...;
  --text: ...;
  --text-muted: ...;
  --border: ...;
  --brand: ...;
  --brand-contrast: ...;
  --accent: ...;
  --danger: ...;
  --success: ...;

  --radius-xs: ...;
  --radius-sm: ...;
  --radius-md: ...;
  --radius-lg: ...;

  --space-1: ...;
  --space-2: ...;
  --space-3: ...;
  --space-4: ...;
  --space-5: ...;
  --space-6: ...;

  --shadow-1: ...;
  --shadow-2: ...;

  --container: ...;
  --reading: ...;
}
```

Token rules:

- Use fewer radii than an AI model naturally wants.
- Use fewer shadows than an AI model naturally wants.
- Surface contrast should do more work than borders + shadows + glows stacked together.
- Brand color should not automatically become a full-page gradient.
- Use semantic tokens rather than scattering raw hex values.
- Use fluid type/space carefully; clamp values must have deliberate min/max behavior.
- Maintain consistent control heights.
- Maintain intentional vertical rhythm, not repeated `py-24` everywhere.

---

## 7. Layout Rules

- Let content determine section structure.
- Use grids for alignment, not as decoration.
- Break the grid only for a reason.
- Use asymmetry when it improves emphasis, storytelling, or image composition.
- Avoid making every section `max-w-7xl mx-auto px-6 py-24`.
- Vary section density intentionally.
- Reading content needs a narrower measure than product grids.
- Do not cardify content that can live directly on the page.
- Do not put a container inside a container inside a card without a structural reason.
- Use whitespace to express grouping and hierarchy.
- Reorder or simplify at mobile rather than merely stacking everything.
- Hero height must respond to content and device; do not force `min-h-screen` by default.
- Navigation must remain usable at 320px-equivalent widths and at 200% zoom.
- Footer structure should reflect the actual site architecture, not a generic four-column template.

---

## 8. Typography Rules

- Typography is a design system, not a font-size lottery.
- Prefer 1–2 type families unless brand guidance requires more.
- Establish a clear display/body/utility relationship.
- Do not use Inter/geometric sans by reflex when brand assets imply another character.
- Avoid arbitrarily huge 72–96px headings on ordinary local/business sites.
- Avoid gradient text as default emphasis.
- Avoid excessive `font-bold`; use weight hierarchy.
- Avoid all-caps microcopy everywhere.
- Keep body line length readable.
- Balance headings only when it improves real wrapping.
- Preserve language-specific typography and punctuation.
- Use real typographic quotes/dashes where content warrants them.
- Do not convert every paragraph into muted gray.

---

## 9. Color Rules

- Extract color logic from brand assets and existing product surfaces.
- Do not “modernize” every brand into indigo/purple/cyan.
- Ensure text/background contrast is accessible.
- Use neutrals that fit the brand temperature.
- Keep semantic colors distinct from decorative brand colors.
- Do not use success green for decorative accents.
- Avoid many barely-different tinted surfaces.
- Dark mode is a separate color-composition problem, not an inversion filter.
- Gradients require a reason: brand transition, depth, lighting, visualization, or authored art direction.
- If a flat color is clearer, use a flat color.

---

## 10. Image & Media Art Direction

Use provided assets first.

- Do not replace real product/site photography with abstract AI-style art unless asked.
- Preserve product proportions and meaningful crops.
- Art-direct crops per breakpoint.
- Use `next/image` or the project image strategy appropriately.
- Provide intrinsic dimensions/aspect ratio to reduce layout shift.
- Avoid generic laptop/browser mockups when a direct screenshot is clearer.
- Avoid floating screenshots surrounded by random glow.
- Avoid hiding weak layout behind oversized imagery.
- Avoid decorative stock photos that communicate nothing about the actual company.
- For image-heavy brands, design around imagery rather than forcing images into equal cards.

---

## 11. Component Geometry

Each component type should have a reason for its geometry.

- Buttons do not all need pill radius.
- Cards do not all need 24px radius.
- Inputs should visually belong to the same control family as buttons/selects.
- A destructive action must not look like a neutral secondary action.
- Interactive cards must have clear affordance.
- Non-interactive cards must not mimic buttons on hover.
- Icon-only buttons require accessible names and appropriate hit targets.
- Use dividers when they communicate grouping; do not border every object.
- Avoid nesting multiple visually raised surfaces.

---

## 12. Motion Constitution

Motion must explain state, hierarchy, causality, spatial relationships, or brand character.

Use motion for:

- Enter/exit state.
- Layout change.
- Feedback.
- Navigation continuity.
- Gesture response.
- Storytelling where content order matters.
- One or two art-directed moments.

Do not use motion simply because a library makes it easy.

Rules:

- Respect `prefers-reduced-motion`.
- Avoid universal fade-up-on-scroll.
- Avoid animation delays that block reading.
- Avoid hover motion that shifts layout.
- Avoid scaling text until it becomes blurry.
- Avoid smooth scrolling if it harms native navigation or accessibility.
- Never make every section “perform.”
- Reserve dramatic motion for the most important moment.

---

## 13. Responsive Design

Responsive design is not “desktop, then stack.”

For every component test:

- 320px-ish narrow viewport.
- 375/390px common mobile.
- 768px tablet.
- 1024px small desktop/tablet landscape.
- 1280px laptop.
- 1440–1600px desktop.
- Wide displays.
- 200% browser zoom.
- Long translated strings.
- Very short and very long content.
- Keyboard-only interaction.

Mobile rules:

- Prioritize the primary action.
- Recompose hero media instead of shrinking it blindly.
- Collapse only navigation that truly needs collapsing.
- Maintain tap target sizes.
- Do not hide essential comparison information.
- Avoid horizontal scroll except intentional data/rail patterns.
- Avoid tiny carousels where vertical content would be easier.
- Do not preserve decorative desktop whitespace at the cost of scroll fatigue.

---

## 14. Accessibility Gate

Target WCAG 2.2 AA behavior unless stricter requirements are supplied.

Must consider:

- Keyboard navigation.
- Visible focus.
- Focus order.
- Modal focus management.
- Escape behavior where appropriate.
- Screen-reader names.
- Form labels and errors.
- Color contrast.
- Non-color cues.
- Reduced motion.
- Zoom/reflow.
- Touch target usability.
- Semantic HTML.
- Heading hierarchy.
- Skip/navigation mechanisms for complex pages.
- Live regions only when genuinely needed.
- No inaccessible custom controls where native or proven primitives suffice.

Automated tests are a first line, not proof of full accessibility.

---

## 15. Content Integrity Rules

**Never invent business facts.**

Do not fabricate:

- Testimonials.
- Customer names.
- Customer logos.
- Ratings.
- Review counts.
- Revenue.
- Conversion lifts.
- Percentages.
- Awards.
- Certifications.
- Security claims.
- Compliance claims.
- “Trusted by 10,000+.”
- Press mentions.
- Partner relationships.
- Years in business.
- Team members.
- Office locations.
- Product capabilities.

If content is missing, use clearly marked placeholders or structure the page to work with the real content available.

Use specific language from client material. Remove generic AI marketing filler.

---

## 16. State Completeness

Every interactive feature must consider:

- Default.
- Hover.
- Focus-visible.
- Active/pressed.
- Disabled.
- Loading.
- Empty.
- Error.
- Success.
- Partial data.
- Long content.
- Offline/network failure where relevant.
- Permission denied where relevant.
- Destructive confirmation where relevant.

A beautiful “happy path” with missing states is unfinished design.

---

## 17. Performance Rules

- Keep Client Components scoped.
- Prefer Server Components where interaction is not required.
- Do not ship a heavy animation/3D/chart library for a tiny flourish.
- Lazy-load expensive experiential modules.
- Avoid autoplay video if a static poster communicates equally well.
- Optimize image dimensions and formats.
- Avoid dozens of webfont files/weights.
- Avoid layout shift.
- Avoid effect libraries that trigger continuous paint without value.
- Prefer CSS for simple transitions.
- Analyze bundle impact when adding substantial libraries.
- Keep performance decisions aligned with the actual audience/device profile.

---

## 18. The Anti-Template Test

Before finalizing, answer:

1. What visual choice came from the **brand**?
2. What layout choice came from the **content**?
3. What component choice came from the **interaction**?
4. What was intentionally **not** added?
5. What makes this page recognizably different from a shadcn/Tailwind starter?
6. Which parts would look wrong if pasted onto an unrelated SaaS site?
7. Does the mobile composition feel designed, or merely stacked?
8. Are all trust claims real?
9. Could any card be converted to simpler typography/layout?
10. Could any effect be removed without losing meaning? If yes, strongly consider removing it.

---

## 19. Recommended Library Decision Matrix

**This is a toolbox, not a shopping list. Never install all of it.**
There are **215 unique libraries/tools** below.

### Preference tiers

- **Tier A — default-quality primitives:** headless/accessibility-first tools, Tailwind/Panda/vanilla-extract, Motion, GSAP for advanced motion, React Hook Form, Zod/Valibot, TanStack tools, Embla, dnd kit, Storybook, Playwright.
- **Tier B — context-dependent systems:** MUI, Chakra, Mantine, Ant, HeroUI, PrimeReact, Fluent, Carbon, etc. Excellent when the product type matches.
- **Tier C — visual registries/effect libraries:** Aceternity, Magic UI, animation registries, template/component galleries. Treat as inspiration/source code only. They have a **high probability of creating AI-looking pages when used without art direction**.

### Selection algorithm

```text
IF improving existing site:
    inspect dependencies
    IF suitable existing primitive exists:
        reuse it
    ELSE IF native/CSS solution is small:
        implement locally
    ELSE:
        choose one compatible headless/specialized library
ELSE new site:
    establish brand tokens + direction
    choose styling strategy
    choose at most one primary primitive family
    add specialized libraries only for real needs

FOR every proposed library:
    verify current maintenance + docs
    verify React/Next compatibility
    verify SSR/RSC/client boundary implications
    verify accessibility behavior
    verify bundle/licensing constraints
    explain why it beats existing code
```



| Category | Package / tool | Human-facing name | Use guidance |
|---|---|---|---|
| Foundation | `next` | Next.js | Primary React framework; preserve App Router/Pages Router already used. |
| Foundation | `react` | React | UI runtime; follow the repository's supported React version. |
| Styling | `tailwindcss` | Tailwind CSS | Fast token-driven styling when Tailwind already exists or suits the build. |
| Styling | `postcss` | PostCSS | CSS transformation pipeline; useful for project-specific CSS tooling. |
| Styling | `sass` | Sass | Use when the existing site already relies on SCSS/Sass architecture. |
| Styling | `@pandacss/dev` | Panda CSS | Type-safe design tokens and recipes for strongly governed systems. |
| Styling | `@vanilla-extract/css` | vanilla-extract | Zero-runtime typed CSS for design-system-heavy applications. |
| Styling | `@emotion/react` | Emotion | CSS-in-JS when required by the existing stack or component ecosystem. |
| Styling | `styled-components` | styled-components | Use only when already established or SSR requirements are understood. |
| Styling | `@linaria/core` | Linaria | Zero-runtime CSS-in-JS option for teams wanting JS authoring with extracted CSS. |
| Styling | `@stylexjs/stylex` | StyleX | Atomic typed styling for large systems where its constraints fit. |
| Styling | `unocss` | UnoCSS | On-demand atomic CSS when the project intentionally chooses it. |
| Styling | `lightningcss` | Lightning CSS | Modern CSS parser/minifier/transpiler; performance-oriented CSS pipeline. |
| Styling | `clsx` | clsx | Small conditional-class helper. |
| Styling | `classnames` | classnames | Conditional-class helper; prefer the one already used in the repo. |
| Styling | `class-variance-authority` | CVA | Component variants without hardcoding ad-hoc class strings everywhere. |
| Styling | `tailwind-merge` | tailwind-merge | Resolve conflicting Tailwind utilities in reusable components. |
| Styling | `tailwind-variants` | Tailwind Variants | Variant/slot composition for Tailwind component systems. |
| Styling | `tailwindcss-animate` | tailwindcss-animate | Small Tailwind animation utilities; do not use as animation art direction. |
| Styling | `tw-animate-css` | tw-animate-css | CSS animation utilities commonly paired with modern Tailwind/shadcn stacks. |
| Styling | `open-props` | Open Props | Low-level CSS custom-property primitives; cherry-pick, do not import a new aesthetic. |
| Styling | `@radix-ui/colors` | Radix Colors | Accessible-ish color scales as raw ingredients, then adapt to brand tokens. |
| Primitives | `radix-ui` | Radix Primitives | Accessible unstyled primitives; excellent for brand-specific interfaces. |
| Primitives | `@base-ui-components/react` | Base UI | Unstyled React primitives; strong when full visual ownership is required. |
| Primitives | `react-aria-components` | React Aria Components | Accessibility-first components and interaction patterns. |
| Primitives | `@ariakit/react` | Ariakit | Accessible headless components with strong composability. |
| Primitives | `@headlessui/react` | Headless UI | Headless interactions; especially natural in Tailwind projects. |
| Primitives | `@ark-ui/react` | Ark UI | Headless components built around state machines; good for custom systems. |
| Primitives | `@zag-js/react` | Zag.js | Framework bindings for headless state-machine components. |
| Primitives | `@floating-ui/react` | Floating UI | Positioning for popovers, tooltips, menus, floating elements. |
| Primitives | `downshift` | Downshift | Combobox/autocomplete/select behavior with full markup control. |
| Primitives | `react-aria` | React Aria | Low-level accessible behavior hooks when Components are too opinionated. |
| Primitives | `react-stately` | React Stately | State primitives that pair with React Aria. |
| Primitives | `focus-trap-react` | focus-trap-react | Focus containment for custom overlays when a primitive library is not used. |
| Primitives | `tabbable` | tabbable | Focusable/tabbable element utilities for accessibility infrastructure. |
| UI System | `shadcn` | shadcn/ui | Source-owned components. Restyle heavily; never accept default demo aesthetics as the brand. |
| UI System | `@mui/material` | Material UI | Strong app/dashboard system; avoid for brand-led marketing sites unless intentionally customized. |
| UI System | `@chakra-ui/react` | Chakra UI | Accessible component system; useful for product/admin UIs. |
| UI System | `@mantine/core` | Mantine | Broad component system with hooks; strong for applications and tooling. |
| UI System | `antd` | Ant Design | Enterprise/product UI; use when dense workflows matter more than bespoke marketing art direction. |
| UI System | `@heroui/react` | HeroUI | Modern React UI kit; customize tokens and do not inherit demo-page personality. |
| UI System | `primereact` | PrimeReact | Large enterprise component catalog; useful for complex app surfaces. |
| UI System | `react-bootstrap` | React Bootstrap | Best for existing Bootstrap ecosystems, not as a default new aesthetic. |
| UI System | `@blueprintjs/core` | Blueprint | Dense desktop-style applications and internal tools. |
| UI System | `@fluentui/react-components` | Fluent UI React | Microsoft-fluent product surfaces or enterprise environments. |
| UI System | `@carbon/react` | Carbon | IBM-style enterprise design system when its system language is appropriate. |
| UI System | `grommet` | Grommet | Application component system; consider only if its conventions fit. |
| UI System | `evergreen-ui` | Evergreen | Product UI components; prefer when already in use. |
| UI System | `flowbite-react` | Flowbite React | Tailwind component set; useful for speed but must be de-templated. |
| UI System | `daisyui` | daisyUI | Tailwind component classes; okay for prototypes/internal tools, heavily theme for public brands. |
| UI System | `preline` | Preline UI | Tailwind components/patterns; use as implementation reference, not visual identity. |
| UI System | `@park-ui/react` | Park UI | Composable components with Ark/Panda-style foundations. |
| UI System | `@tremor/react` | Tremor | Dashboard/data-visualization components; avoid forcing it onto marketing pages. |
| UI Registry | `kibo-ui` | Kibo UI | Composable component source; use selectively and restyle. |
| UI Registry | `origin-ui` | Origin UI | Component patterns/source; adapt to the site's tokens and geometry. |
| UI Registry | `aceternity-ui` | Aceternity UI | Effect-heavy patterns; use sparingly and only when brand/art direction justifies them. |
| UI Registry | `magicui` | Magic UI | Animated/effect components; high AI-slop risk if copied wholesale. |
| UI Registry | `animate-ui` | Animate UI | Motion-focused component patterns; integrate only where interaction needs motion. |
| UI Registry | `hyperui` | HyperUI | Tailwind component examples; reference selectively, never assemble a site from defaults. |
| UI System | `@adobe/react-spectrum` | React Spectrum | Accessibility-rich Adobe design system for app interfaces. |
| Motion | `motion` | Motion for React | Default choice for React layout, gesture, enter/exit and scroll animation. |
| Motion | `gsap` | GSAP | Use for complex timelines, scroll choreography, SVG/canvas or art-directed motion. |
| Motion | `@gsap/react` | @gsap/react | React lifecycle integration for GSAP. |
| Motion | `@react-spring/web` | React Spring | Physics-based animation when spring-driven state transitions fit. |
| Motion | `@formkit/auto-animate` | AutoAnimate | Tiny automatic layout transitions for low-complexity UI changes. |
| Motion | `animejs` | Anime.js | General animation engine for deliberate custom sequences. |
| Motion | `lottie-react` | Lottie React | Playback of authored Lottie assets; assets must match brand and performance budgets. |
| Motion | `@rive-app/react-canvas` | Rive React | Interactive vector animation/state machines for intentionally authored brand motion. |
| Motion | `@theatre/core` | Theatre.js | Advanced authored animation sequencing for experiential sites. |
| Motion | `lenis` | Lenis | Smooth scrolling only when it improves the experience and accessibility is preserved. |
| Motion | `@use-gesture/react` | use-gesture | Gesture recognition for drag/pinch/hover interactions. |
| Motion | `react-transition-group` | React Transition Group | Low-level enter/exit transitions; useful in existing stacks. |
| Motion | `react-flip-toolkit` | React Flip Toolkit | FLIP layout animation when Motion is not the chosen engine. |
| Motion | `react-fast-marquee` | React Fast Marquee | Use only for content that genuinely benefits from marquee behavior. |
| Motion | `react-scroll-parallax` | React Scroll Parallax | Parallax for art-directed sections; avoid decorative default use. |
| Motion | `react-parallax-tilt` | React Parallax Tilt | Occasional pointer-depth effect; never apply to every card. |
| Motion | `react-intersection-observer` | react-intersection-observer | Viewport visibility hooks for progressive behavior/animation. |
| Motion | `next-view-transitions` | next-view-transitions | View-transition helper where project compatibility is verified. |
| Carousel | `embla-carousel-react` | Embla Carousel | Preferred low-level accessible-ish carousel engine with full styling control. |
| Carousel | `keen-slider` | Keen Slider | Lightweight touch slider/carousel alternative. |
| Carousel | `swiper` | Swiper | Feature-rich slider when complex modules are actually needed. |
| Carousel | `@splidejs/react-splide` | Splide React | Accessible carousel alternative with many options. |
| Forms | `react-hook-form` | React Hook Form | High-performance forms with minimal rerenders. |
| Forms | `@tanstack/react-form` | TanStack Form | Type-safe headless form state for complex applications. |
| Forms | `formik` | Formik | Mature forms; prefer when already used rather than adding to a new modern stack. |
| Forms | `react-final-form` | React Final Form | Subscription-based form state; mostly for existing ecosystems. |
| Forms | `@conform-to/react` | Conform | Server-friendly progressive forms, especially useful with modern routing/actions. |
| Validation | `zod` | Zod | Schema validation and TypeScript inference. |
| Validation | `valibot` | Valibot | Small modular schema validation alternative. |
| Validation | `yup` | Yup | Mature schema validation, primarily when already in the project. |
| Validation | `arktype` | ArkType | Type-oriented runtime validation for TypeScript-heavy codebases. |
| Validation | `superstruct` | Superstruct | Composable data validation alternative. |
| Validation | `vest` | Vest | Validation suite model for complex forms. |
| Forms | `react-select` | React Select | Feature-rich select; style carefully to match system. |
| Forms | `react-day-picker` | React DayPicker | Calendar/date picker building block. |
| Forms | `react-dropzone` | React Dropzone | File-drop interactions. |
| Forms | `react-phone-number-input` | react-phone-number-input | International phone input when required. |
| Forms | `input-otp` | input-otp | Accessible OTP input behavior. |
| Command | `cmdk` | cmdk | Command menu/autocomplete primitive; only add command palettes where useful. |
| Overlay | `vaul` | Vaul | Drawer/sheet interaction, especially on mobile. |
| Feedback | `sonner` | Sonner | Toast notifications; customize density/position/content to the product. |
| Feedback | `react-hot-toast` | React Hot Toast | Toast alternative; use one toast system only. |
| Data | `@tanstack/react-table` | TanStack Table | Headless table/data-grid logic with complete styling control. |
| Data | `ag-grid-react` | AG Grid React | Heavy-duty enterprise data grids. |
| Data | `@mui/x-data-grid` | MUI X Data Grid | Data grids in MUI ecosystems. |
| Charts | `recharts` | Recharts | Composable React charts for common product/dashboard needs. |
| Charts | `@nivo/core` | Nivo | Rich chart types with React-friendly APIs. |
| Charts | `@visx/visx` | Visx | Low-level visualization primitives for bespoke data graphics. |
| Charts | `victory` | Victory | Declarative React charts. |
| Charts | `echarts` | Apache ECharts | Powerful interactive charts for complex data. |
| Charts | `echarts-for-react` | echarts-for-react | React wrapper for ECharts. |
| Charts | `chart.js` | Chart.js | Canvas charts for conventional dashboard visualizations. |
| Charts | `react-chartjs-2` | react-chartjs-2 | React wrapper for Chart.js. |
| Charts | `highcharts` | Highcharts | Feature-rich commercial-friendly charting; verify licensing. |
| Charts | `highcharts-react-official` | Highcharts React | Official React wrapper for Highcharts. |
| Charts | `apexcharts` | ApexCharts | Interactive charts; verify current licensing/fit. |
| Charts | `react-apexcharts` | React ApexCharts | React wrapper for ApexCharts. |
| Charts | `plotly.js` | Plotly.js | Scientific/analytical interactive visualization. |
| Charts | `react-plotly.js` | React Plotly | React wrapper for Plotly. |
| Charts | `d3` | D3 | Maximum control for bespoke data visualization. |
| Charts | `@observablehq/plot` | Observable Plot | Concise grammar for data visualizations. |
| Charts | `frappe-charts` | Frappe Charts | Simple SVG charts for lightweight needs. |
| Diagrams | `@xyflow/react` | React Flow / XYFlow | Node/edge editors, workflow builders and diagrams. |
| State | `@tanstack/react-query` | TanStack Query | Server-state caching/synchronization. |
| State | `swr` | SWR | Lightweight remote-data fetching/cache. |
| State | `zustand` | Zustand | Small client-state store. |
| State | `jotai` | Jotai | Atomic state for composable client state. |
| State | `@reduxjs/toolkit` | Redux Toolkit | Structured global state for large apps or existing Redux estates. |
| State | `xstate` | XState | Explicit state machines/workflows for complex interaction logic. |
| State | `valtio` | Valtio | Proxy-based lightweight state. |
| State | `mobx` | MobX | Reactive state, mainly when already established. |
| State | `nuqs` | nuqs | Type-safe URL/query-string state in Next.js. |
| State | `react-use` | react-use | General React hooks collection; import narrowly. |
| State | `ahooks` | ahooks | Hooks collection; use only targeted utilities. |
| State | `usehooks-ts` | usehooks-ts | TypeScript hook utilities; avoid duplicating project helpers. |
| Editor | `@tiptap/react` | Tiptap | Extensible rich-text editor on ProseMirror. |
| Editor | `lexical` | Lexical | Extensible editor framework by Meta. |
| Editor | `slate` | Slate | Custom rich-text editing framework. |
| Editor | `@udecode/plate` | Plate | Plugin-rich editor framework on top of Slate. |
| Editor | `@blocknote/react` | BlockNote | Block-based editor UX. |
| Editor | `@editorjs/editorjs` | Editor.js | Block-style structured content editor. |
| Editor | `novel` | Novel | Notion-like editor patterns; verify current project/package fit before adopting. |
| Markdown | `react-markdown` | react-markdown | Render Markdown through React safely with controlled plugins. |
| Markdown | `@mdx-js/react` | MDX | Component-enabled Markdown content. |
| Markdown | `next-mdx-remote` | next-mdx-remote | Remote MDX rendering for Next.js when needed. |
| Markdown | `unified` | unified | Content processing pipeline. |
| Markdown | `remark` | remark | Markdown AST ecosystem. |
| Markdown | `rehype` | rehype | HTML AST ecosystem. |
| Code | `shiki` | Shiki | High-quality syntax highlighting using TextMate grammars. |
| Code | `react-syntax-highlighter` | React Syntax Highlighter | Straightforward code highlighting component. |
| Icons | `lucide-react` | Lucide | Neutral icon set; do not plaster icons on every heading/card. |
| Icons | `@heroicons/react` | Heroicons | Clean icon set; especially natural with Tailwind. |
| Icons | `@phosphor-icons/react` | Phosphor Icons | Expressive multi-weight icon family. |
| Icons | `@tabler/icons-react` | Tabler Icons | Large consistent outline icon set. |
| Icons | `@radix-ui/react-icons` | Radix Icons | Compact interface icons for Radix-style systems. |
| Icons | `@iconify/react` | Iconify | Huge icon ecosystem; lock to one family for visual consistency. |
| Icons | `react-icons` | React Icons | Aggregator; choose one underlying family rather than mixing randomly. |
| Icons | `simple-icons` | Simple Icons | Brand/service logos; verify trademark usage. |
| Media | `react-photo-album` | React Photo Album | Responsive gallery layouts. |
| Media | `yet-another-react-lightbox` | Yet Another React Lightbox | Full-featured image lightbox. |
| Media | `react-medium-image-zoom` | react-medium-image-zoom | Simple accessible-ish image zoom interaction. |
| Media | `react-easy-crop` | react-easy-crop | Image crop UI. |
| Media | `react-avatar-editor` | react-avatar-editor | Avatar crop/edit flow. |
| Media | `blurhash` | BlurHash | Compact image placeholders. |
| Media | `plaiceholder` | Plaiceholder | Generate image placeholders in supported pipelines. |
| Media | `sharp` | Sharp | Server/build-time image processing. |
| 3D | `three` | Three.js | WebGL rendering for truly 3D/experiential requirements. |
| 3D | `@react-three/fiber` | React Three Fiber | React renderer for Three.js. |
| 3D | `@react-three/drei` | Drei | Helpers for React Three Fiber. |
| 3D | `@react-three/postprocessing` | React Three Postprocessing | Postprocessing effects for R3F scenes. |
| 3D | `@splinetool/react-spline` | Spline React | Embed authored Spline scenes; budget performance carefully. |
| Canvas | `pixi.js` | PixiJS | High-performance 2D WebGL/canvas scenes. |
| Canvas | `@pixi/react` | Pixi React | React bindings for PixiJS. |
| Canvas | `konva` | Konva | Canvas drawing/interaction engine. |
| Canvas | `react-konva` | React Konva | React bindings for Konva. |
| Maps | `maplibre-gl` | MapLibre GL JS | Open-source vector maps with full styling control. |
| Maps | `react-map-gl` | react-map-gl | React map components for Mapbox/MapLibre-compatible workflows. |
| Maps | `mapbox-gl` | Mapbox GL JS | Mapbox maps where its service/licensing fits. |
| Maps | `leaflet` | Leaflet | Lightweight raster/vector web maps. |
| Maps | `react-leaflet` | React Leaflet | React bindings for Leaflet. |
| Maps | `deck.gl` | deck.gl | Large-scale geospatial visualization layers. |
| Date | `date-fns` | date-fns | Modular date utilities. |
| Date | `dayjs` | Day.js | Small Moment-like date API. |
| Date | `luxon` | Luxon | Timezone/locale-friendly date-time library. |
| Date | `@js-temporal/polyfill` | Temporal polyfill | Use when Temporal semantics are valuable and runtime support requires a polyfill. |
| i18n | `next-intl` | next-intl | Next.js-focused internationalization. |
| i18n | `react-i18next` | react-i18next | React bindings for i18next. |
| i18n | `i18next` | i18next | Mature localization engine. |
| i18n | `react-intl` | React Intl / FormatJS | ICU-message based localization. |
| DnD | `@dnd-kit/react` | dnd kit | Modern drag-and-drop primitives; verify package generation/API in project docs. |
| DnD | `@hello-pangea/dnd` | hello-pangea/dnd | Maintained fork for list-style drag-and-drop. |
| DnD | `react-dnd` | React DnD | Flexible HTML5 drag/drop abstractions. |
| DnD | `@atlaskit/pragmatic-drag-and-drop` | Pragmatic drag and drop | Atlassian drag/drop primitives for complex interfaces. |
| Virtualization | `@tanstack/react-virtual` | TanStack Virtual | Headless list/grid virtualization. |
| Virtualization | `react-window` | react-window | Small virtualization library for fixed/variable lists. |
| Virtualization | `react-virtuoso` | React Virtuoso | Feature-rich virtualization for lists, tables and feeds. |
| Utility | `react-use-measure` | react-use-measure | Element measurement hook for responsive/motion geometry. |
| Utility | `react-wrap-balancer` | React Wrap Balancer | Headline text balancing when native CSS support/project policy does not cover it. |
| Utility | `react-textarea-autosize` | react-textarea-autosize | Autosizing textarea behavior. |
| Utility | `react-error-boundary` | react-error-boundary | Error-boundary utilities for resilient product UI. |
| QA | `storybook` | Storybook | Isolated component development, docs and interaction/a11y testing. |
| QA | `@storybook/addon-a11y` | Storybook a11y addon | Automated axe-based checks inside component stories. |
| QA | `@chromatic-com/storybook` | Chromatic integration | Visual regression workflow when Chromatic is used. |
| Testing | `@playwright/test` | Playwright | Cross-browser E2E and interaction testing. |
| Testing | `vitest` | Vitest | Fast unit/component testing in modern toolchains. |
| Testing | `jest` | Jest | Mature test runner, mainly for existing ecosystems. |
| Testing | `@testing-library/react` | React Testing Library | User-centric component testing. |
| Testing | `@testing-library/user-event` | Testing Library user-event | Realistic interaction simulation. |
| Testing | `msw` | MSW | Network mocking for UI states and Storybook/tests. |
| Testing | `cypress` | Cypress | E2E/component testing alternative. |
| A11y | `axe-core` | axe-core | Automated accessibility rule engine. |
| A11y | `jest-axe` | jest-axe | axe assertions in Jest-compatible tests. |
| Performance | `@lhci/cli` | Lighthouse CI | Performance/accessibility/SEO budget checks in CI. |
| Performance | `@next/bundle-analyzer` | Next Bundle Analyzer | Inspect client/server bundle composition. |
| Performance | `web-vitals` | web-vitals | Measure Core Web Vitals in the browser. |


---

## 20. Common Stack Recipes — Choose by Product, Not Trend

### Brand-led marketing site
- Next.js
- Tailwind CSS **or** vanilla-extract/Panda
- Radix **or** Base UI **or** React Aria for the few complex primitives
- Motion for restrained interaction
- Embla only if a carousel is truly justified
- Custom page composition and typography

### High-polish experiential site
- Next.js
- custom CSS/Tailwind/Panda
- Motion
- GSAP only for complex authored choreography
- optional Lenis after accessibility review
- Rive/Lottie/Three/Spline only with authored assets and a performance budget

### SaaS/product application
- Next.js
- shadcn + Radix/Base UI/React Aria **or** Mantine/MUI depending product needs
- React Hook Form + Zod/Valibot
- TanStack Query/Table/Virtual
- dnd kit when required
- Storybook + Playwright + axe

### Enterprise/admin
- MUI / Ant / PrimeReact / Fluent / Carbon / Mantine
- Prefer system consistency and dense usability over decorative marketing effects
- Do not wrap every enterprise control in a bespoke glass card

### Editorial/content site
- Strong type scale
- narrow reading measure
- MDX/remark/rehype if needed
- minimal primitives
- restrained motion
- image art direction and caption hierarchy

### Local service/business site
- Prioritize clarity, trust, real photos, service coverage, contact paths, reviews only if real
- Avoid pretending the business is a VC-backed SaaS startup
- Avoid fake product dashboards, glowing orbs, and abstract 3D art
- Strong mobile contact/WhatsApp/call behavior when appropriate

---

## 21. Explicitly Forbidden Agent Behaviors

- Do not overwrite working design just to “modernize” it.
- Do not add sections that the user did not ask for merely to fill a landing-page template.
- Do not invent content.
- Do not install packages without checking whether equivalent capability exists.
- Do not use a component registry as a page generator.
- Do not copy a library demo verbatim.
- Do not replace custom brand fonts with a generic sans without reason.
- Do not introduce arbitrary gradients.
- Do not add animated backgrounds by default.
- Do not make everything a card.
- Do not make everything rounded.
- Do not use the same `fadeInUp` on every section.
- Do not turn simple navigation into a mega menu.
- Do not make every CTA a pill.
- Do not add dark mode unless requested or naturally supported by the product.
- Do not use fake browser chrome.
- Do not add “Trusted by” without real logos/data.
- Do not add fake metrics.
- Do not add fake testimonial portraits.
- Do not add a pricing section unless the product/site actually needs one.
- Do not hide important information in carousels just to create motion.
- Do not use hover-only essential interactions.
- Do not sacrifice accessibility for visual novelty.
- Do not sacrifice mobile readability for desktop composition.
- Do not make a site “minimal” by deleting useful information.
- Do not make a site “premium” by simply increasing whitespace and font size.

---

## 22. AI Slop Catalog — 3,000+ Atomic Detection Rules

### How to interpret this catalog

The catalog is intentionally granular. The same visual cliché in a hero, pricing card, footer, modal, or dashboard has different consequences and therefore appears as separate scoped rules.

A match is a **warning**, not an automatic ban. A pattern is acceptable only when the agent can state a concrete reason tied to brand, content, interaction, or an established design language.

**Default action on a match:** remove, simplify, or replace with a more specific solution.



- **AI-SLOP-0001 — global page composition:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0002 — global page composition:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0003 — global page composition:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0004 — global page composition:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0005 — global page composition:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0006 — global page composition:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0007 — global page composition:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0008 — global page composition:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0009 — global page composition:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0010 — global page composition:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0011 — global page composition:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0012 — global page composition:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0013 — global page composition:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0014 — global page composition:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0015 — global page composition:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0016 — global page composition:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0017 — global page composition:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0018 — global page composition:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0019 — global page composition:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0020 — global page composition:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0021 — global page composition:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0022 — global page composition:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0023 — global page composition:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0024 — global page composition:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0025 — global page composition:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0026 — global page composition:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0027 — global page composition:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0028 — global page composition:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0029 — global page composition:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0030 — global page composition:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0031 — global page composition:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0032 — global page composition:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0033 — global page composition:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0034 — global page composition:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0035 — global page composition:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0036 — global page composition:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0037 — global page composition:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0038 — global page composition:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0039 — global page composition:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0040 — global page composition:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0041 — global page composition:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0042 — global page composition:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0043 — global page composition:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0044 — global page composition:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0045 — global page composition:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0046 — global page composition:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0047 — global page composition:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0048 — global page composition:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0049 — global page composition:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0050 — global page composition:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0051 — header:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0052 — header:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0053 — header:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0054 — header:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0055 — header:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0056 — header:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0057 — header:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0058 — header:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0059 — header:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0060 — header:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0061 — header:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0062 — header:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0063 — header:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0064 — header:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0065 — header:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0066 — header:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0067 — header:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0068 — header:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0069 — header:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0070 — header:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0071 — header:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0072 — header:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0073 — header:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0074 — header:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0075 — header:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0076 — header:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0077 — header:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0078 — header:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0079 — header:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0080 — header:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0081 — header:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0082 — header:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0083 — header:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0084 — header:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0085 — header:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0086 — header:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0087 — header:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0088 — header:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0089 — header:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0090 — header:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0091 — header:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0092 — header:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0093 — header:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0094 — header:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0095 — header:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0096 — header:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0097 — header:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0098 — header:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0099 — header:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0100 — header:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0101 — desktop navigation:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0102 — desktop navigation:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0103 — desktop navigation:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0104 — desktop navigation:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0105 — desktop navigation:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0106 — desktop navigation:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0107 — desktop navigation:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0108 — desktop navigation:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0109 — desktop navigation:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0110 — desktop navigation:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0111 — desktop navigation:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0112 — desktop navigation:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0113 — desktop navigation:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0114 — desktop navigation:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0115 — desktop navigation:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0116 — desktop navigation:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0117 — desktop navigation:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0118 — desktop navigation:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0119 — desktop navigation:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0120 — desktop navigation:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0121 — desktop navigation:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0122 — desktop navigation:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0123 — desktop navigation:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0124 — desktop navigation:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0125 — desktop navigation:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0126 — desktop navigation:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0127 — desktop navigation:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0128 — desktop navigation:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0129 — desktop navigation:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0130 — desktop navigation:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0131 — desktop navigation:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0132 — desktop navigation:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0133 — desktop navigation:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0134 — desktop navigation:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0135 — desktop navigation:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0136 — desktop navigation:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0137 — desktop navigation:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0138 — desktop navigation:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0139 — desktop navigation:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0140 — desktop navigation:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0141 — desktop navigation:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0142 — desktop navigation:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0143 — desktop navigation:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0144 — desktop navigation:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0145 — desktop navigation:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0146 — desktop navigation:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0147 — desktop navigation:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0148 — desktop navigation:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0149 — desktop navigation:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0150 — desktop navigation:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0151 — mobile navigation:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0152 — mobile navigation:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0153 — mobile navigation:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0154 — mobile navigation:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0155 — mobile navigation:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0156 — mobile navigation:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0157 — mobile navigation:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0158 — mobile navigation:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0159 — mobile navigation:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0160 — mobile navigation:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0161 — mobile navigation:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0162 — mobile navigation:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0163 — mobile navigation:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0164 — mobile navigation:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0165 — mobile navigation:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0166 — mobile navigation:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0167 — mobile navigation:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0168 — mobile navigation:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0169 — mobile navigation:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0170 — mobile navigation:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0171 — mobile navigation:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0172 — mobile navigation:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0173 — mobile navigation:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0174 — mobile navigation:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0175 — mobile navigation:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0176 — mobile navigation:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0177 — mobile navigation:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0178 — mobile navigation:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0179 — mobile navigation:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0180 — mobile navigation:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0181 — mobile navigation:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0182 — mobile navigation:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0183 — mobile navigation:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0184 — mobile navigation:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0185 — mobile navigation:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0186 — mobile navigation:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0187 — mobile navigation:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0188 — mobile navigation:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0189 — mobile navigation:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0190 — mobile navigation:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0191 — mobile navigation:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0192 — mobile navigation:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0193 — mobile navigation:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0194 — mobile navigation:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0195 — mobile navigation:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0196 — mobile navigation:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0197 — mobile navigation:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0198 — mobile navigation:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0199 — mobile navigation:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0200 — mobile navigation:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0201 — announcement bar:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0202 — announcement bar:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0203 — announcement bar:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0204 — announcement bar:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0205 — announcement bar:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0206 — announcement bar:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0207 — announcement bar:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0208 — announcement bar:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0209 — announcement bar:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0210 — announcement bar:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0211 — announcement bar:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0212 — announcement bar:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0213 — announcement bar:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0214 — announcement bar:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0215 — announcement bar:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0216 — announcement bar:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0217 — announcement bar:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0218 — announcement bar:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0219 — announcement bar:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0220 — announcement bar:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0221 — announcement bar:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0222 — announcement bar:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0223 — announcement bar:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0224 — announcement bar:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0225 — announcement bar:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0226 — announcement bar:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0227 — announcement bar:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0228 — announcement bar:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0229 — announcement bar:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0230 — announcement bar:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0231 — announcement bar:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0232 — announcement bar:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0233 — announcement bar:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0234 — announcement bar:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0235 — announcement bar:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0236 — announcement bar:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0237 — announcement bar:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0238 — announcement bar:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0239 — announcement bar:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0240 — announcement bar:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0241 — announcement bar:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0242 — announcement bar:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0243 — announcement bar:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0244 — announcement bar:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0245 — announcement bar:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0246 — announcement bar:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0247 — announcement bar:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0248 — announcement bar:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0249 — announcement bar:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0250 — announcement bar:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0251 — hero:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0252 — hero:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0253 — hero:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0254 — hero:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0255 — hero:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0256 — hero:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0257 — hero:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0258 — hero:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0259 — hero:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0260 — hero:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0261 — hero:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0262 — hero:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0263 — hero:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0264 — hero:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0265 — hero:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0266 — hero:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0267 — hero:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0268 — hero:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0269 — hero:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0270 — hero:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0271 — hero:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0272 — hero:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0273 — hero:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0274 — hero:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0275 — hero:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0276 — hero:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0277 — hero:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0278 — hero:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0279 — hero:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0280 — hero:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0281 — hero:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0282 — hero:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0283 — hero:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0284 — hero:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0285 — hero:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0286 — hero:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0287 — hero:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0288 — hero:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0289 — hero:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0290 — hero:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0291 — hero:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0292 — hero:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0293 — hero:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0294 — hero:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0295 — hero:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0296 — hero:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0297 — hero:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0298 — hero:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0299 — hero:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0300 — hero:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0301 — hero media:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0302 — hero media:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0303 — hero media:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0304 — hero media:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0305 — hero media:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0306 — hero media:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0307 — hero media:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0308 — hero media:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0309 — hero media:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0310 — hero media:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0311 — hero media:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0312 — hero media:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0313 — hero media:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0314 — hero media:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0315 — hero media:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0316 — hero media:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0317 — hero media:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0318 — hero media:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0319 — hero media:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0320 — hero media:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0321 — hero media:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0322 — hero media:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0323 — hero media:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0324 — hero media:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0325 — hero media:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0326 — hero media:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0327 — hero media:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0328 — hero media:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0329 — hero media:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0330 — hero media:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0331 — hero media:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0332 — hero media:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0333 — hero media:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0334 — hero media:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0335 — hero media:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0336 — hero media:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0337 — hero media:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0338 — hero media:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0339 — hero media:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0340 — hero media:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0341 — hero media:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0342 — hero media:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0343 — hero media:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0344 — hero media:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0345 — hero media:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0346 — hero media:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0347 — hero media:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0348 — hero media:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0349 — hero media:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0350 — hero media:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0351 — hero CTA group:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0352 — hero CTA group:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0353 — hero CTA group:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0354 — hero CTA group:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0355 — hero CTA group:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0356 — hero CTA group:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0357 — hero CTA group:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0358 — hero CTA group:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0359 — hero CTA group:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0360 — hero CTA group:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0361 — hero CTA group:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0362 — hero CTA group:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0363 — hero CTA group:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0364 — hero CTA group:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0365 — hero CTA group:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0366 — hero CTA group:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0367 — hero CTA group:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0368 — hero CTA group:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0369 — hero CTA group:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0370 — hero CTA group:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0371 — hero CTA group:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0372 — hero CTA group:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0373 — hero CTA group:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0374 — hero CTA group:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0375 — hero CTA group:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0376 — hero CTA group:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0377 — hero CTA group:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0378 — hero CTA group:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0379 — hero CTA group:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0380 — hero CTA group:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0381 — hero CTA group:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0382 — hero CTA group:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0383 — hero CTA group:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0384 — hero CTA group:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0385 — hero CTA group:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0386 — hero CTA group:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0387 — hero CTA group:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0388 — hero CTA group:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0389 — hero CTA group:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0390 — hero CTA group:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0391 — hero CTA group:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0392 — hero CTA group:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0393 — hero CTA group:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0394 — hero CTA group:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0395 — hero CTA group:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0396 — hero CTA group:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0397 — hero CTA group:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0398 — hero CTA group:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0399 — hero CTA group:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0400 — hero CTA group:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0401 — trust strip:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0402 — trust strip:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0403 — trust strip:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0404 — trust strip:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0405 — trust strip:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0406 — trust strip:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0407 — trust strip:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0408 — trust strip:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0409 — trust strip:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0410 — trust strip:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0411 — trust strip:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0412 — trust strip:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0413 — trust strip:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0414 — trust strip:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0415 — trust strip:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0416 — trust strip:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0417 — trust strip:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0418 — trust strip:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0419 — trust strip:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0420 — trust strip:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0421 — trust strip:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0422 — trust strip:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0423 — trust strip:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0424 — trust strip:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0425 — trust strip:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0426 — trust strip:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0427 — trust strip:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0428 — trust strip:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0429 — trust strip:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0430 — trust strip:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0431 — trust strip:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0432 — trust strip:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0433 — trust strip:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0434 — trust strip:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0435 — trust strip:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0436 — trust strip:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0437 — trust strip:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0438 — trust strip:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0439 — trust strip:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0440 — trust strip:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0441 — trust strip:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0442 — trust strip:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0443 — trust strip:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0444 — trust strip:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0445 — trust strip:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0446 — trust strip:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0447 — trust strip:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0448 — trust strip:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0449 — trust strip:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0450 — trust strip:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0451 — logo cloud:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0452 — logo cloud:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0453 — logo cloud:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0454 — logo cloud:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0455 — logo cloud:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0456 — logo cloud:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0457 — logo cloud:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0458 — logo cloud:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0459 — logo cloud:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0460 — logo cloud:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0461 — logo cloud:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0462 — logo cloud:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0463 — logo cloud:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0464 — logo cloud:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0465 — logo cloud:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0466 — logo cloud:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0467 — logo cloud:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0468 — logo cloud:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0469 — logo cloud:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0470 — logo cloud:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0471 — logo cloud:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0472 — logo cloud:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0473 — logo cloud:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0474 — logo cloud:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0475 — logo cloud:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0476 — logo cloud:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0477 — logo cloud:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0478 — logo cloud:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0479 — logo cloud:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0480 — logo cloud:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0481 — logo cloud:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0482 — logo cloud:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0483 — logo cloud:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0484 — logo cloud:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0485 — logo cloud:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0486 — logo cloud:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0487 — logo cloud:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0488 — logo cloud:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0489 — logo cloud:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0490 — logo cloud:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0491 — logo cloud:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0492 — logo cloud:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0493 — logo cloud:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0494 — logo cloud:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0495 — logo cloud:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0496 — logo cloud:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0497 — logo cloud:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0498 — logo cloud:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0499 — logo cloud:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0500 — logo cloud:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0501 — intro section:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0502 — intro section:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0503 — intro section:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0504 — intro section:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0505 — intro section:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0506 — intro section:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0507 — intro section:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0508 — intro section:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0509 — intro section:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0510 — intro section:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0511 — intro section:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0512 — intro section:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0513 — intro section:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0514 — intro section:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0515 — intro section:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0516 — intro section:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0517 — intro section:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0518 — intro section:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0519 — intro section:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0520 — intro section:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0521 — intro section:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0522 — intro section:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0523 — intro section:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0524 — intro section:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0525 — intro section:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0526 — intro section:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0527 — intro section:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0528 — intro section:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0529 — intro section:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0530 — intro section:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0531 — intro section:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0532 — intro section:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0533 — intro section:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0534 — intro section:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0535 — intro section:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0536 — intro section:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0537 — intro section:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0538 — intro section:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0539 — intro section:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0540 — intro section:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0541 — intro section:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0542 — intro section:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0543 — intro section:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0544 — intro section:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0545 — intro section:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0546 — intro section:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0547 — intro section:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0548 — intro section:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0549 — intro section:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0550 — intro section:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0551 — feature section:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0552 — feature section:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0553 — feature section:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0554 — feature section:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0555 — feature section:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0556 — feature section:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0557 — feature section:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0558 — feature section:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0559 — feature section:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0560 — feature section:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0561 — feature section:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0562 — feature section:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0563 — feature section:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0564 — feature section:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0565 — feature section:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0566 — feature section:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0567 — feature section:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0568 — feature section:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0569 — feature section:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0570 — feature section:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0571 — feature section:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0572 — feature section:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0573 — feature section:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0574 — feature section:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0575 — feature section:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0576 — feature section:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0577 — feature section:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0578 — feature section:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0579 — feature section:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0580 — feature section:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0581 — feature section:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0582 — feature section:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0583 — feature section:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0584 — feature section:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0585 — feature section:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0586 — feature section:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0587 — feature section:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0588 — feature section:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0589 — feature section:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0590 — feature section:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0591 — feature section:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0592 — feature section:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0593 — feature section:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0594 — feature section:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0595 — feature section:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0596 — feature section:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0597 — feature section:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0598 — feature section:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0599 — feature section:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0600 — feature section:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0601 — feature card:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0602 — feature card:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0603 — feature card:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0604 — feature card:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0605 — feature card:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0606 — feature card:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0607 — feature card:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0608 — feature card:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0609 — feature card:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0610 — feature card:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0611 — feature card:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0612 — feature card:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0613 — feature card:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0614 — feature card:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0615 — feature card:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0616 — feature card:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0617 — feature card:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0618 — feature card:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0619 — feature card:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0620 — feature card:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0621 — feature card:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0622 — feature card:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0623 — feature card:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0624 — feature card:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0625 — feature card:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0626 — feature card:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0627 — feature card:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0628 — feature card:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0629 — feature card:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0630 — feature card:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0631 — feature card:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0632 — feature card:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0633 — feature card:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0634 — feature card:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0635 — feature card:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0636 — feature card:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0637 — feature card:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0638 — feature card:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0639 — feature card:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0640 — feature card:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0641 — feature card:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0642 — feature card:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0643 — feature card:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0644 — feature card:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0645 — feature card:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0646 — feature card:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0647 — feature card:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0648 — feature card:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0649 — feature card:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0650 — feature card:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0651 — benefits section:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0652 — benefits section:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0653 — benefits section:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0654 — benefits section:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0655 — benefits section:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0656 — benefits section:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0657 — benefits section:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0658 — benefits section:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0659 — benefits section:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0660 — benefits section:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0661 — benefits section:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0662 — benefits section:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0663 — benefits section:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0664 — benefits section:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0665 — benefits section:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0666 — benefits section:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0667 — benefits section:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0668 — benefits section:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0669 — benefits section:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0670 — benefits section:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0671 — benefits section:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0672 — benefits section:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0673 — benefits section:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0674 — benefits section:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0675 — benefits section:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0676 — benefits section:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0677 — benefits section:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0678 — benefits section:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0679 — benefits section:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0680 — benefits section:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0681 — benefits section:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0682 — benefits section:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0683 — benefits section:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0684 — benefits section:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0685 — benefits section:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0686 — benefits section:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0687 — benefits section:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0688 — benefits section:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0689 — benefits section:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0690 — benefits section:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0691 — benefits section:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0692 — benefits section:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0693 — benefits section:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0694 — benefits section:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0695 — benefits section:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0696 — benefits section:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0697 — benefits section:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0698 — benefits section:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0699 — benefits section:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0700 — benefits section:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0701 — process section:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0702 — process section:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0703 — process section:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0704 — process section:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0705 — process section:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0706 — process section:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0707 — process section:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0708 — process section:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0709 — process section:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0710 — process section:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0711 — process section:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0712 — process section:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0713 — process section:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0714 — process section:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0715 — process section:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0716 — process section:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0717 — process section:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0718 — process section:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0719 — process section:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0720 — process section:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0721 — process section:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0722 — process section:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0723 — process section:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0724 — process section:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0725 — process section:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0726 — process section:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0727 — process section:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0728 — process section:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0729 — process section:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0730 — process section:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0731 — process section:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0732 — process section:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0733 — process section:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0734 — process section:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0735 — process section:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0736 — process section:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0737 — process section:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0738 — process section:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0739 — process section:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0740 — process section:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0741 — process section:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0742 — process section:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0743 — process section:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0744 — process section:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0745 — process section:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0746 — process section:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0747 — process section:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0748 — process section:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0749 — process section:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0750 — process section:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0751 — how-it-works section:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0752 — how-it-works section:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0753 — how-it-works section:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0754 — how-it-works section:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0755 — how-it-works section:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0756 — how-it-works section:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0757 — how-it-works section:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0758 — how-it-works section:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0759 — how-it-works section:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0760 — how-it-works section:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0761 — how-it-works section:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0762 — how-it-works section:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0763 — how-it-works section:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0764 — how-it-works section:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0765 — how-it-works section:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0766 — how-it-works section:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0767 — how-it-works section:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0768 — how-it-works section:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0769 — how-it-works section:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0770 — how-it-works section:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0771 — how-it-works section:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0772 — how-it-works section:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0773 — how-it-works section:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0774 — how-it-works section:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0775 — how-it-works section:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0776 — how-it-works section:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0777 — how-it-works section:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0778 — how-it-works section:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0779 — how-it-works section:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0780 — how-it-works section:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0781 — how-it-works section:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0782 — how-it-works section:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0783 — how-it-works section:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0784 — how-it-works section:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0785 — how-it-works section:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0786 — how-it-works section:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0787 — how-it-works section:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0788 — how-it-works section:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0789 — how-it-works section:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0790 — how-it-works section:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0791 — how-it-works section:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0792 — how-it-works section:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0793 — how-it-works section:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0794 — how-it-works section:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0795 — how-it-works section:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0796 — how-it-works section:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0797 — how-it-works section:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0798 — how-it-works section:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0799 — how-it-works section:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0800 — how-it-works section:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0801 — services section:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0802 — services section:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0803 — services section:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0804 — services section:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0805 — services section:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0806 — services section:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0807 — services section:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0808 — services section:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0809 — services section:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0810 — services section:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0811 — services section:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0812 — services section:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0813 — services section:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0814 — services section:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0815 — services section:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0816 — services section:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0817 — services section:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0818 — services section:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0819 — services section:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0820 — services section:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0821 — services section:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0822 — services section:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0823 — services section:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0824 — services section:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0825 — services section:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0826 — services section:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0827 — services section:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0828 — services section:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0829 — services section:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0830 — services section:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0831 — services section:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0832 — services section:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0833 — services section:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0834 — services section:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0835 — services section:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0836 — services section:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0837 — services section:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0838 — services section:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0839 — services section:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0840 — services section:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0841 — services section:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0842 — services section:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0843 — services section:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0844 — services section:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0845 — services section:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0846 — services section:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0847 — services section:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0848 — services section:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0849 — services section:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0850 — services section:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0851 — product showcase:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0852 — product showcase:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0853 — product showcase:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0854 — product showcase:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0855 — product showcase:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0856 — product showcase:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0857 — product showcase:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0858 — product showcase:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0859 — product showcase:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0860 — product showcase:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0861 — product showcase:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0862 — product showcase:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0863 — product showcase:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0864 — product showcase:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0865 — product showcase:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0866 — product showcase:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0867 — product showcase:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0868 — product showcase:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0869 — product showcase:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0870 — product showcase:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0871 — product showcase:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0872 — product showcase:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0873 — product showcase:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0874 — product showcase:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0875 — product showcase:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0876 — product showcase:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0877 — product showcase:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0878 — product showcase:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0879 — product showcase:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0880 — product showcase:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0881 — product showcase:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0882 — product showcase:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0883 — product showcase:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0884 — product showcase:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0885 — product showcase:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0886 — product showcase:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0887 — product showcase:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0888 — product showcase:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0889 — product showcase:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0890 — product showcase:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0891 — product showcase:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0892 — product showcase:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0893 — product showcase:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0894 — product showcase:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0895 — product showcase:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0896 — product showcase:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0897 — product showcase:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0898 — product showcase:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0899 — product showcase:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0900 — product showcase:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0901 — case-study section:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0902 — case-study section:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0903 — case-study section:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0904 — case-study section:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0905 — case-study section:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0906 — case-study section:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0907 — case-study section:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0908 — case-study section:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0909 — case-study section:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0910 — case-study section:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0911 — case-study section:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0912 — case-study section:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0913 — case-study section:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0914 — case-study section:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0915 — case-study section:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0916 — case-study section:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0917 — case-study section:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0918 — case-study section:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0919 — case-study section:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0920 — case-study section:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0921 — case-study section:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0922 — case-study section:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0923 — case-study section:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0924 — case-study section:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0925 — case-study section:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0926 — case-study section:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0927 — case-study section:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0928 — case-study section:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0929 — case-study section:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0930 — case-study section:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0931 — case-study section:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0932 — case-study section:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0933 — case-study section:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0934 — case-study section:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0935 — case-study section:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0936 — case-study section:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0937 — case-study section:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0938 — case-study section:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0939 — case-study section:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0940 — case-study section:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0941 — case-study section:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0942 — case-study section:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0943 — case-study section:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0944 — case-study section:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0945 — case-study section:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0946 — case-study section:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0947 — case-study section:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0948 — case-study section:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0949 — case-study section:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-0950 — case-study section:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-0951 — portfolio section:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-0952 — portfolio section:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-0953 — portfolio section:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-0954 — portfolio section:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-0955 — portfolio section:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-0956 — portfolio section:** uses the same card treatment for unrelated content types.
- **AI-SLOP-0957 — portfolio section:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-0958 — portfolio section:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-0959 — portfolio section:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-0960 — portfolio section:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-0961 — portfolio section:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-0962 — portfolio section:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-0963 — portfolio section:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-0964 — portfolio section:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-0965 — portfolio section:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-0966 — portfolio section:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-0967 — portfolio section:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-0968 — portfolio section:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-0969 — portfolio section:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-0970 — portfolio section:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-0971 — portfolio section:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-0972 — portfolio section:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-0973 — portfolio section:** uses identical soft shadows on every elevation level.
- **AI-SLOP-0974 — portfolio section:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-0975 — portfolio section:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-0976 — portfolio section:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-0977 — portfolio section:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-0978 — portfolio section:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-0979 — portfolio section:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-0980 — portfolio section:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-0981 — portfolio section:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-0982 — portfolio section:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-0983 — portfolio section:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-0984 — portfolio section:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-0985 — portfolio section:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-0986 — portfolio section:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-0987 — portfolio section:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-0988 — portfolio section:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-0989 — portfolio section:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-0990 — portfolio section:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-0991 — portfolio section:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-0992 — portfolio section:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-0993 — portfolio section:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-0994 — portfolio section:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-0995 — portfolio section:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-0996 — portfolio section:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-0997 — portfolio section:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-0998 — portfolio section:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-0999 — portfolio section:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1000 — portfolio section:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1001 — testimonial section:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1002 — testimonial section:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1003 — testimonial section:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1004 — testimonial section:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1005 — testimonial section:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1006 — testimonial section:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1007 — testimonial section:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1008 — testimonial section:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1009 — testimonial section:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1010 — testimonial section:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1011 — testimonial section:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1012 — testimonial section:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1013 — testimonial section:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1014 — testimonial section:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1015 — testimonial section:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1016 — testimonial section:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1017 — testimonial section:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1018 — testimonial section:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1019 — testimonial section:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1020 — testimonial section:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1021 — testimonial section:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1022 — testimonial section:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1023 — testimonial section:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1024 — testimonial section:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1025 — testimonial section:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1026 — testimonial section:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1027 — testimonial section:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1028 — testimonial section:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1029 — testimonial section:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1030 — testimonial section:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1031 — testimonial section:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1032 — testimonial section:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1033 — testimonial section:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1034 — testimonial section:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1035 — testimonial section:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1036 — testimonial section:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1037 — testimonial section:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1038 — testimonial section:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1039 — testimonial section:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1040 — testimonial section:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1041 — testimonial section:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1042 — testimonial section:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1043 — testimonial section:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1044 — testimonial section:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1045 — testimonial section:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1046 — testimonial section:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1047 — testimonial section:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1048 — testimonial section:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1049 — testimonial section:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1050 — testimonial section:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1051 — testimonial card:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1052 — testimonial card:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1053 — testimonial card:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1054 — testimonial card:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1055 — testimonial card:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1056 — testimonial card:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1057 — testimonial card:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1058 — testimonial card:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1059 — testimonial card:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1060 — testimonial card:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1061 — testimonial card:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1062 — testimonial card:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1063 — testimonial card:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1064 — testimonial card:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1065 — testimonial card:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1066 — testimonial card:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1067 — testimonial card:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1068 — testimonial card:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1069 — testimonial card:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1070 — testimonial card:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1071 — testimonial card:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1072 — testimonial card:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1073 — testimonial card:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1074 — testimonial card:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1075 — testimonial card:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1076 — testimonial card:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1077 — testimonial card:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1078 — testimonial card:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1079 — testimonial card:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1080 — testimonial card:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1081 — testimonial card:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1082 — testimonial card:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1083 — testimonial card:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1084 — testimonial card:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1085 — testimonial card:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1086 — testimonial card:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1087 — testimonial card:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1088 — testimonial card:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1089 — testimonial card:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1090 — testimonial card:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1091 — testimonial card:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1092 — testimonial card:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1093 — testimonial card:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1094 — testimonial card:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1095 — testimonial card:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1096 — testimonial card:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1097 — testimonial card:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1098 — testimonial card:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1099 — testimonial card:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1100 — testimonial card:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1101 — metrics section:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1102 — metrics section:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1103 — metrics section:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1104 — metrics section:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1105 — metrics section:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1106 — metrics section:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1107 — metrics section:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1108 — metrics section:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1109 — metrics section:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1110 — metrics section:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1111 — metrics section:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1112 — metrics section:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1113 — metrics section:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1114 — metrics section:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1115 — metrics section:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1116 — metrics section:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1117 — metrics section:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1118 — metrics section:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1119 — metrics section:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1120 — metrics section:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1121 — metrics section:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1122 — metrics section:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1123 — metrics section:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1124 — metrics section:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1125 — metrics section:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1126 — metrics section:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1127 — metrics section:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1128 — metrics section:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1129 — metrics section:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1130 — metrics section:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1131 — metrics section:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1132 — metrics section:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1133 — metrics section:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1134 — metrics section:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1135 — metrics section:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1136 — metrics section:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1137 — metrics section:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1138 — metrics section:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1139 — metrics section:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1140 — metrics section:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1141 — metrics section:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1142 — metrics section:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1143 — metrics section:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1144 — metrics section:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1145 — metrics section:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1146 — metrics section:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1147 — metrics section:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1148 — metrics section:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1149 — metrics section:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1150 — metrics section:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1151 — pricing section:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1152 — pricing section:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1153 — pricing section:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1154 — pricing section:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1155 — pricing section:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1156 — pricing section:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1157 — pricing section:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1158 — pricing section:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1159 — pricing section:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1160 — pricing section:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1161 — pricing section:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1162 — pricing section:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1163 — pricing section:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1164 — pricing section:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1165 — pricing section:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1166 — pricing section:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1167 — pricing section:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1168 — pricing section:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1169 — pricing section:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1170 — pricing section:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1171 — pricing section:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1172 — pricing section:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1173 — pricing section:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1174 — pricing section:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1175 — pricing section:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1176 — pricing section:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1177 — pricing section:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1178 — pricing section:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1179 — pricing section:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1180 — pricing section:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1181 — pricing section:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1182 — pricing section:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1183 — pricing section:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1184 — pricing section:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1185 — pricing section:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1186 — pricing section:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1187 — pricing section:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1188 — pricing section:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1189 — pricing section:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1190 — pricing section:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1191 — pricing section:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1192 — pricing section:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1193 — pricing section:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1194 — pricing section:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1195 — pricing section:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1196 — pricing section:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1197 — pricing section:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1198 — pricing section:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1199 — pricing section:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1200 — pricing section:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1201 — pricing card:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1202 — pricing card:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1203 — pricing card:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1204 — pricing card:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1205 — pricing card:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1206 — pricing card:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1207 — pricing card:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1208 — pricing card:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1209 — pricing card:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1210 — pricing card:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1211 — pricing card:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1212 — pricing card:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1213 — pricing card:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1214 — pricing card:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1215 — pricing card:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1216 — pricing card:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1217 — pricing card:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1218 — pricing card:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1219 — pricing card:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1220 — pricing card:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1221 — pricing card:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1222 — pricing card:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1223 — pricing card:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1224 — pricing card:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1225 — pricing card:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1226 — pricing card:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1227 — pricing card:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1228 — pricing card:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1229 — pricing card:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1230 — pricing card:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1231 — pricing card:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1232 — pricing card:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1233 — pricing card:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1234 — pricing card:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1235 — pricing card:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1236 — pricing card:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1237 — pricing card:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1238 — pricing card:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1239 — pricing card:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1240 — pricing card:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1241 — pricing card:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1242 — pricing card:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1243 — pricing card:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1244 — pricing card:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1245 — pricing card:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1246 — pricing card:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1247 — pricing card:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1248 — pricing card:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1249 — pricing card:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1250 — pricing card:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1251 — comparison table:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1252 — comparison table:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1253 — comparison table:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1254 — comparison table:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1255 — comparison table:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1256 — comparison table:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1257 — comparison table:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1258 — comparison table:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1259 — comparison table:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1260 — comparison table:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1261 — comparison table:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1262 — comparison table:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1263 — comparison table:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1264 — comparison table:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1265 — comparison table:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1266 — comparison table:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1267 — comparison table:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1268 — comparison table:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1269 — comparison table:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1270 — comparison table:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1271 — comparison table:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1272 — comparison table:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1273 — comparison table:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1274 — comparison table:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1275 — comparison table:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1276 — comparison table:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1277 — comparison table:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1278 — comparison table:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1279 — comparison table:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1280 — comparison table:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1281 — comparison table:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1282 — comparison table:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1283 — comparison table:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1284 — comparison table:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1285 — comparison table:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1286 — comparison table:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1287 — comparison table:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1288 — comparison table:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1289 — comparison table:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1290 — comparison table:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1291 — comparison table:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1292 — comparison table:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1293 — comparison table:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1294 — comparison table:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1295 — comparison table:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1296 — comparison table:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1297 — comparison table:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1298 — comparison table:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1299 — comparison table:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1300 — comparison table:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1301 — FAQ section:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1302 — FAQ section:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1303 — FAQ section:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1304 — FAQ section:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1305 — FAQ section:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1306 — FAQ section:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1307 — FAQ section:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1308 — FAQ section:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1309 — FAQ section:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1310 — FAQ section:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1311 — FAQ section:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1312 — FAQ section:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1313 — FAQ section:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1314 — FAQ section:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1315 — FAQ section:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1316 — FAQ section:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1317 — FAQ section:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1318 — FAQ section:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1319 — FAQ section:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1320 — FAQ section:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1321 — FAQ section:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1322 — FAQ section:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1323 — FAQ section:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1324 — FAQ section:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1325 — FAQ section:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1326 — FAQ section:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1327 — FAQ section:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1328 — FAQ section:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1329 — FAQ section:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1330 — FAQ section:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1331 — FAQ section:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1332 — FAQ section:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1333 — FAQ section:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1334 — FAQ section:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1335 — FAQ section:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1336 — FAQ section:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1337 — FAQ section:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1338 — FAQ section:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1339 — FAQ section:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1340 — FAQ section:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1341 — FAQ section:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1342 — FAQ section:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1343 — FAQ section:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1344 — FAQ section:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1345 — FAQ section:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1346 — FAQ section:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1347 — FAQ section:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1348 — FAQ section:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1349 — FAQ section:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1350 — FAQ section:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1351 — accordion:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1352 — accordion:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1353 — accordion:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1354 — accordion:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1355 — accordion:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1356 — accordion:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1357 — accordion:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1358 — accordion:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1359 — accordion:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1360 — accordion:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1361 — accordion:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1362 — accordion:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1363 — accordion:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1364 — accordion:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1365 — accordion:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1366 — accordion:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1367 — accordion:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1368 — accordion:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1369 — accordion:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1370 — accordion:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1371 — accordion:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1372 — accordion:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1373 — accordion:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1374 — accordion:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1375 — accordion:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1376 — accordion:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1377 — accordion:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1378 — accordion:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1379 — accordion:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1380 — accordion:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1381 — accordion:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1382 — accordion:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1383 — accordion:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1384 — accordion:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1385 — accordion:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1386 — accordion:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1387 — accordion:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1388 — accordion:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1389 — accordion:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1390 — accordion:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1391 — accordion:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1392 — accordion:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1393 — accordion:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1394 — accordion:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1395 — accordion:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1396 — accordion:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1397 — accordion:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1398 — accordion:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1399 — accordion:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1400 — accordion:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1401 — CTA section:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1402 — CTA section:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1403 — CTA section:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1404 — CTA section:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1405 — CTA section:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1406 — CTA section:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1407 — CTA section:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1408 — CTA section:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1409 — CTA section:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1410 — CTA section:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1411 — CTA section:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1412 — CTA section:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1413 — CTA section:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1414 — CTA section:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1415 — CTA section:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1416 — CTA section:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1417 — CTA section:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1418 — CTA section:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1419 — CTA section:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1420 — CTA section:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1421 — CTA section:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1422 — CTA section:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1423 — CTA section:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1424 — CTA section:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1425 — CTA section:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1426 — CTA section:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1427 — CTA section:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1428 — CTA section:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1429 — CTA section:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1430 — CTA section:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1431 — CTA section:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1432 — CTA section:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1433 — CTA section:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1434 — CTA section:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1435 — CTA section:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1436 — CTA section:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1437 — CTA section:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1438 — CTA section:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1439 — CTA section:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1440 — CTA section:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1441 — CTA section:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1442 — CTA section:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1443 — CTA section:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1444 — CTA section:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1445 — CTA section:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1446 — CTA section:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1447 — CTA section:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1448 — CTA section:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1449 — CTA section:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1450 — CTA section:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1451 — newsletter block:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1452 — newsletter block:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1453 — newsletter block:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1454 — newsletter block:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1455 — newsletter block:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1456 — newsletter block:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1457 — newsletter block:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1458 — newsletter block:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1459 — newsletter block:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1460 — newsletter block:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1461 — newsletter block:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1462 — newsletter block:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1463 — newsletter block:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1464 — newsletter block:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1465 — newsletter block:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1466 — newsletter block:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1467 — newsletter block:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1468 — newsletter block:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1469 — newsletter block:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1470 — newsletter block:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1471 — newsletter block:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1472 — newsletter block:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1473 — newsletter block:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1474 — newsletter block:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1475 — newsletter block:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1476 — newsletter block:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1477 — newsletter block:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1478 — newsletter block:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1479 — newsletter block:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1480 — newsletter block:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1481 — newsletter block:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1482 — newsletter block:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1483 — newsletter block:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1484 — newsletter block:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1485 — newsletter block:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1486 — newsletter block:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1487 — newsletter block:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1488 — newsletter block:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1489 — newsletter block:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1490 — newsletter block:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1491 — newsletter block:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1492 — newsletter block:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1493 — newsletter block:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1494 — newsletter block:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1495 — newsletter block:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1496 — newsletter block:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1497 — newsletter block:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1498 — newsletter block:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1499 — newsletter block:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1500 — newsletter block:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1501 — contact section:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1502 — contact section:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1503 — contact section:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1504 — contact section:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1505 — contact section:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1506 — contact section:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1507 — contact section:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1508 — contact section:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1509 — contact section:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1510 — contact section:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1511 — contact section:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1512 — contact section:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1513 — contact section:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1514 — contact section:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1515 — contact section:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1516 — contact section:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1517 — contact section:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1518 — contact section:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1519 — contact section:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1520 — contact section:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1521 — contact section:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1522 — contact section:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1523 — contact section:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1524 — contact section:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1525 — contact section:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1526 — contact section:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1527 — contact section:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1528 — contact section:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1529 — contact section:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1530 — contact section:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1531 — contact section:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1532 — contact section:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1533 — contact section:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1534 — contact section:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1535 — contact section:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1536 — contact section:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1537 — contact section:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1538 — contact section:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1539 — contact section:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1540 — contact section:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1541 — contact section:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1542 — contact section:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1543 — contact section:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1544 — contact section:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1545 — contact section:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1546 — contact section:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1547 — contact section:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1548 — contact section:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1549 — contact section:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1550 — contact section:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1551 — contact form:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1552 — contact form:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1553 — contact form:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1554 — contact form:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1555 — contact form:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1556 — contact form:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1557 — contact form:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1558 — contact form:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1559 — contact form:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1560 — contact form:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1561 — contact form:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1562 — contact form:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1563 — contact form:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1564 — contact form:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1565 — contact form:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1566 — contact form:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1567 — contact form:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1568 — contact form:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1569 — contact form:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1570 — contact form:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1571 — contact form:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1572 — contact form:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1573 — contact form:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1574 — contact form:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1575 — contact form:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1576 — contact form:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1577 — contact form:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1578 — contact form:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1579 — contact form:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1580 — contact form:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1581 — contact form:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1582 — contact form:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1583 — contact form:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1584 — contact form:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1585 — contact form:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1586 — contact form:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1587 — contact form:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1588 — contact form:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1589 — contact form:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1590 — contact form:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1591 — contact form:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1592 — contact form:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1593 — contact form:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1594 — contact form:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1595 — contact form:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1596 — contact form:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1597 — contact form:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1598 — contact form:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1599 — contact form:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1600 — contact form:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1601 — lead form:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1602 — lead form:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1603 — lead form:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1604 — lead form:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1605 — lead form:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1606 — lead form:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1607 — lead form:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1608 — lead form:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1609 — lead form:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1610 — lead form:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1611 — lead form:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1612 — lead form:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1613 — lead form:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1614 — lead form:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1615 — lead form:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1616 — lead form:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1617 — lead form:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1618 — lead form:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1619 — lead form:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1620 — lead form:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1621 — lead form:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1622 — lead form:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1623 — lead form:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1624 — lead form:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1625 — lead form:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1626 — lead form:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1627 — lead form:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1628 — lead form:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1629 — lead form:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1630 — lead form:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1631 — lead form:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1632 — lead form:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1633 — lead form:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1634 — lead form:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1635 — lead form:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1636 — lead form:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1637 — lead form:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1638 — lead form:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1639 — lead form:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1640 — lead form:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1641 — lead form:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1642 — lead form:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1643 — lead form:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1644 — lead form:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1645 — lead form:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1646 — lead form:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1647 — lead form:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1648 — lead form:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1649 — lead form:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1650 — lead form:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1651 — search interface:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1652 — search interface:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1653 — search interface:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1654 — search interface:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1655 — search interface:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1656 — search interface:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1657 — search interface:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1658 — search interface:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1659 — search interface:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1660 — search interface:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1661 — search interface:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1662 — search interface:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1663 — search interface:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1664 — search interface:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1665 — search interface:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1666 — search interface:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1667 — search interface:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1668 — search interface:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1669 — search interface:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1670 — search interface:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1671 — search interface:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1672 — search interface:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1673 — search interface:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1674 — search interface:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1675 — search interface:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1676 — search interface:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1677 — search interface:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1678 — search interface:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1679 — search interface:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1680 — search interface:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1681 — search interface:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1682 — search interface:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1683 — search interface:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1684 — search interface:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1685 — search interface:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1686 — search interface:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1687 — search interface:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1688 — search interface:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1689 — search interface:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1690 — search interface:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1691 — search interface:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1692 — search interface:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1693 — search interface:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1694 — search interface:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1695 — search interface:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1696 — search interface:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1697 — search interface:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1698 — search interface:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1699 — search interface:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1700 — search interface:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1701 — dashboard shell:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1702 — dashboard shell:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1703 — dashboard shell:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1704 — dashboard shell:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1705 — dashboard shell:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1706 — dashboard shell:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1707 — dashboard shell:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1708 — dashboard shell:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1709 — dashboard shell:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1710 — dashboard shell:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1711 — dashboard shell:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1712 — dashboard shell:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1713 — dashboard shell:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1714 — dashboard shell:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1715 — dashboard shell:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1716 — dashboard shell:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1717 — dashboard shell:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1718 — dashboard shell:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1719 — dashboard shell:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1720 — dashboard shell:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1721 — dashboard shell:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1722 — dashboard shell:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1723 — dashboard shell:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1724 — dashboard shell:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1725 — dashboard shell:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1726 — dashboard shell:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1727 — dashboard shell:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1728 — dashboard shell:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1729 — dashboard shell:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1730 — dashboard shell:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1731 — dashboard shell:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1732 — dashboard shell:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1733 — dashboard shell:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1734 — dashboard shell:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1735 — dashboard shell:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1736 — dashboard shell:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1737 — dashboard shell:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1738 — dashboard shell:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1739 — dashboard shell:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1740 — dashboard shell:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1741 — dashboard shell:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1742 — dashboard shell:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1743 — dashboard shell:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1744 — dashboard shell:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1745 — dashboard shell:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1746 — dashboard shell:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1747 — dashboard shell:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1748 — dashboard shell:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1749 — dashboard shell:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1750 — dashboard shell:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1751 — dashboard card:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1752 — dashboard card:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1753 — dashboard card:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1754 — dashboard card:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1755 — dashboard card:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1756 — dashboard card:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1757 — dashboard card:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1758 — dashboard card:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1759 — dashboard card:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1760 — dashboard card:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1761 — dashboard card:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1762 — dashboard card:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1763 — dashboard card:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1764 — dashboard card:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1765 — dashboard card:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1766 — dashboard card:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1767 — dashboard card:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1768 — dashboard card:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1769 — dashboard card:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1770 — dashboard card:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1771 — dashboard card:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1772 — dashboard card:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1773 — dashboard card:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1774 — dashboard card:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1775 — dashboard card:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1776 — dashboard card:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1777 — dashboard card:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1778 — dashboard card:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1779 — dashboard card:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1780 — dashboard card:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1781 — dashboard card:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1782 — dashboard card:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1783 — dashboard card:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1784 — dashboard card:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1785 — dashboard card:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1786 — dashboard card:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1787 — dashboard card:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1788 — dashboard card:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1789 — dashboard card:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1790 — dashboard card:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1791 — dashboard card:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1792 — dashboard card:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1793 — dashboard card:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1794 — dashboard card:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1795 — dashboard card:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1796 — dashboard card:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1797 — dashboard card:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1798 — dashboard card:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1799 — dashboard card:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1800 — dashboard card:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1801 — data table:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1802 — data table:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1803 — data table:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1804 — data table:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1805 — data table:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1806 — data table:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1807 — data table:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1808 — data table:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1809 — data table:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1810 — data table:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1811 — data table:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1812 — data table:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1813 — data table:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1814 — data table:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1815 — data table:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1816 — data table:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1817 — data table:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1818 — data table:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1819 — data table:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1820 — data table:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1821 — data table:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1822 — data table:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1823 — data table:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1824 — data table:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1825 — data table:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1826 — data table:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1827 — data table:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1828 — data table:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1829 — data table:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1830 — data table:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1831 — data table:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1832 — data table:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1833 — data table:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1834 — data table:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1835 — data table:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1836 — data table:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1837 — data table:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1838 — data table:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1839 — data table:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1840 — data table:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1841 — data table:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1842 — data table:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1843 — data table:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1844 — data table:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1845 — data table:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1846 — data table:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1847 — data table:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1848 — data table:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1849 — data table:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1850 — data table:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1851 — chart panel:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1852 — chart panel:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1853 — chart panel:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1854 — chart panel:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1855 — chart panel:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1856 — chart panel:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1857 — chart panel:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1858 — chart panel:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1859 — chart panel:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1860 — chart panel:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1861 — chart panel:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1862 — chart panel:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1863 — chart panel:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1864 — chart panel:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1865 — chart panel:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1866 — chart panel:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1867 — chart panel:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1868 — chart panel:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1869 — chart panel:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1870 — chart panel:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1871 — chart panel:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1872 — chart panel:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1873 — chart panel:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1874 — chart panel:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1875 — chart panel:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1876 — chart panel:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1877 — chart panel:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1878 — chart panel:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1879 — chart panel:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1880 — chart panel:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1881 — chart panel:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1882 — chart panel:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1883 — chart panel:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1884 — chart panel:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1885 — chart panel:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1886 — chart panel:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1887 — chart panel:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1888 — chart panel:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1889 — chart panel:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1890 — chart panel:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1891 — chart panel:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1892 — chart panel:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1893 — chart panel:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1894 — chart panel:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1895 — chart panel:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1896 — chart panel:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1897 — chart panel:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1898 — chart panel:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1899 — chart panel:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1900 — chart panel:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1901 — settings panel:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1902 — settings panel:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1903 — settings panel:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1904 — settings panel:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1905 — settings panel:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1906 — settings panel:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1907 — settings panel:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1908 — settings panel:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1909 — settings panel:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1910 — settings panel:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1911 — settings panel:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1912 — settings panel:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1913 — settings panel:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1914 — settings panel:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1915 — settings panel:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1916 — settings panel:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1917 — settings panel:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1918 — settings panel:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1919 — settings panel:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1920 — settings panel:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1921 — settings panel:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1922 — settings panel:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1923 — settings panel:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1924 — settings panel:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1925 — settings panel:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1926 — settings panel:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1927 — settings panel:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1928 — settings panel:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1929 — settings panel:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1930 — settings panel:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1931 — settings panel:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1932 — settings panel:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1933 — settings panel:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1934 — settings panel:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1935 — settings panel:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1936 — settings panel:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1937 — settings panel:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1938 — settings panel:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1939 — settings panel:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1940 — settings panel:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1941 — settings panel:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1942 — settings panel:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1943 — settings panel:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1944 — settings panel:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1945 — settings panel:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1946 — settings panel:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1947 — settings panel:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1948 — settings panel:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1949 — settings panel:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-1950 — settings panel:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-1951 — auth screen:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-1952 — auth screen:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-1953 — auth screen:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-1954 — auth screen:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-1955 — auth screen:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-1956 — auth screen:** uses the same card treatment for unrelated content types.
- **AI-SLOP-1957 — auth screen:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-1958 — auth screen:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-1959 — auth screen:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-1960 — auth screen:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-1961 — auth screen:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-1962 — auth screen:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-1963 — auth screen:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-1964 — auth screen:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-1965 — auth screen:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-1966 — auth screen:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-1967 — auth screen:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-1968 — auth screen:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-1969 — auth screen:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-1970 — auth screen:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-1971 — auth screen:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-1972 — auth screen:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-1973 — auth screen:** uses identical soft shadows on every elevation level.
- **AI-SLOP-1974 — auth screen:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-1975 — auth screen:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-1976 — auth screen:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-1977 — auth screen:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-1978 — auth screen:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-1979 — auth screen:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-1980 — auth screen:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-1981 — auth screen:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-1982 — auth screen:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-1983 — auth screen:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-1984 — auth screen:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-1985 — auth screen:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-1986 — auth screen:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-1987 — auth screen:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-1988 — auth screen:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-1989 — auth screen:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-1990 — auth screen:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-1991 — auth screen:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-1992 — auth screen:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-1993 — auth screen:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-1994 — auth screen:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-1995 — auth screen:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-1996 — auth screen:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-1997 — auth screen:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-1998 — auth screen:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-1999 — auth screen:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2000 — auth screen:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2001 — onboarding flow:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2002 — onboarding flow:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2003 — onboarding flow:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2004 — onboarding flow:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2005 — onboarding flow:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2006 — onboarding flow:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2007 — onboarding flow:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2008 — onboarding flow:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2009 — onboarding flow:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2010 — onboarding flow:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2011 — onboarding flow:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2012 — onboarding flow:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2013 — onboarding flow:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2014 — onboarding flow:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2015 — onboarding flow:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2016 — onboarding flow:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2017 — onboarding flow:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2018 — onboarding flow:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2019 — onboarding flow:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2020 — onboarding flow:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2021 — onboarding flow:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2022 — onboarding flow:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2023 — onboarding flow:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2024 — onboarding flow:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2025 — onboarding flow:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2026 — onboarding flow:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2027 — onboarding flow:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2028 — onboarding flow:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2029 — onboarding flow:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2030 — onboarding flow:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2031 — onboarding flow:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2032 — onboarding flow:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2033 — onboarding flow:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2034 — onboarding flow:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2035 — onboarding flow:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2036 — onboarding flow:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2037 — onboarding flow:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2038 — onboarding flow:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2039 — onboarding flow:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2040 — onboarding flow:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2041 — onboarding flow:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2042 — onboarding flow:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2043 — onboarding flow:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2044 — onboarding flow:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2045 — onboarding flow:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2046 — onboarding flow:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2047 — onboarding flow:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2048 — onboarding flow:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2049 — onboarding flow:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2050 — onboarding flow:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2051 — empty state:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2052 — empty state:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2053 — empty state:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2054 — empty state:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2055 — empty state:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2056 — empty state:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2057 — empty state:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2058 — empty state:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2059 — empty state:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2060 — empty state:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2061 — empty state:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2062 — empty state:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2063 — empty state:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2064 — empty state:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2065 — empty state:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2066 — empty state:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2067 — empty state:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2068 — empty state:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2069 — empty state:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2070 — empty state:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2071 — empty state:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2072 — empty state:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2073 — empty state:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2074 — empty state:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2075 — empty state:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2076 — empty state:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2077 — empty state:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2078 — empty state:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2079 — empty state:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2080 — empty state:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2081 — empty state:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2082 — empty state:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2083 — empty state:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2084 — empty state:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2085 — empty state:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2086 — empty state:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2087 — empty state:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2088 — empty state:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2089 — empty state:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2090 — empty state:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2091 — empty state:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2092 — empty state:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2093 — empty state:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2094 — empty state:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2095 — empty state:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2096 — empty state:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2097 — empty state:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2098 — empty state:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2099 — empty state:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2100 — empty state:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2101 — error state:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2102 — error state:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2103 — error state:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2104 — error state:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2105 — error state:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2106 — error state:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2107 — error state:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2108 — error state:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2109 — error state:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2110 — error state:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2111 — error state:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2112 — error state:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2113 — error state:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2114 — error state:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2115 — error state:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2116 — error state:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2117 — error state:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2118 — error state:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2119 — error state:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2120 — error state:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2121 — error state:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2122 — error state:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2123 — error state:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2124 — error state:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2125 — error state:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2126 — error state:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2127 — error state:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2128 — error state:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2129 — error state:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2130 — error state:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2131 — error state:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2132 — error state:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2133 — error state:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2134 — error state:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2135 — error state:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2136 — error state:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2137 — error state:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2138 — error state:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2139 — error state:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2140 — error state:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2141 — error state:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2142 — error state:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2143 — error state:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2144 — error state:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2145 — error state:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2146 — error state:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2147 — error state:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2148 — error state:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2149 — error state:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2150 — error state:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2151 — success state:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2152 — success state:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2153 — success state:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2154 — success state:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2155 — success state:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2156 — success state:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2157 — success state:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2158 — success state:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2159 — success state:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2160 — success state:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2161 — success state:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2162 — success state:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2163 — success state:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2164 — success state:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2165 — success state:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2166 — success state:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2167 — success state:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2168 — success state:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2169 — success state:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2170 — success state:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2171 — success state:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2172 — success state:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2173 — success state:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2174 — success state:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2175 — success state:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2176 — success state:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2177 — success state:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2178 — success state:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2179 — success state:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2180 — success state:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2181 — success state:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2182 — success state:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2183 — success state:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2184 — success state:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2185 — success state:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2186 — success state:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2187 — success state:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2188 — success state:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2189 — success state:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2190 — success state:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2191 — success state:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2192 — success state:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2193 — success state:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2194 — success state:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2195 — success state:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2196 — success state:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2197 — success state:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2198 — success state:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2199 — success state:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2200 — success state:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2201 — modal:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2202 — modal:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2203 — modal:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2204 — modal:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2205 — modal:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2206 — modal:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2207 — modal:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2208 — modal:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2209 — modal:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2210 — modal:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2211 — modal:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2212 — modal:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2213 — modal:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2214 — modal:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2215 — modal:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2216 — modal:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2217 — modal:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2218 — modal:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2219 — modal:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2220 — modal:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2221 — modal:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2222 — modal:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2223 — modal:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2224 — modal:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2225 — modal:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2226 — modal:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2227 — modal:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2228 — modal:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2229 — modal:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2230 — modal:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2231 — modal:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2232 — modal:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2233 — modal:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2234 — modal:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2235 — modal:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2236 — modal:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2237 — modal:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2238 — modal:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2239 — modal:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2240 — modal:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2241 — modal:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2242 — modal:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2243 — modal:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2244 — modal:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2245 — modal:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2246 — modal:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2247 — modal:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2248 — modal:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2249 — modal:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2250 — modal:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2251 — drawer:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2252 — drawer:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2253 — drawer:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2254 — drawer:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2255 — drawer:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2256 — drawer:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2257 — drawer:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2258 — drawer:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2259 — drawer:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2260 — drawer:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2261 — drawer:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2262 — drawer:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2263 — drawer:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2264 — drawer:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2265 — drawer:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2266 — drawer:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2267 — drawer:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2268 — drawer:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2269 — drawer:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2270 — drawer:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2271 — drawer:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2272 — drawer:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2273 — drawer:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2274 — drawer:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2275 — drawer:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2276 — drawer:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2277 — drawer:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2278 — drawer:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2279 — drawer:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2280 — drawer:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2281 — drawer:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2282 — drawer:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2283 — drawer:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2284 — drawer:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2285 — drawer:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2286 — drawer:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2287 — drawer:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2288 — drawer:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2289 — drawer:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2290 — drawer:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2291 — drawer:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2292 — drawer:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2293 — drawer:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2294 — drawer:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2295 — drawer:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2296 — drawer:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2297 — drawer:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2298 — drawer:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2299 — drawer:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2300 — drawer:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2301 — popover:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2302 — popover:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2303 — popover:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2304 — popover:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2305 — popover:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2306 — popover:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2307 — popover:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2308 — popover:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2309 — popover:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2310 — popover:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2311 — popover:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2312 — popover:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2313 — popover:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2314 — popover:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2315 — popover:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2316 — popover:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2317 — popover:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2318 — popover:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2319 — popover:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2320 — popover:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2321 — popover:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2322 — popover:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2323 — popover:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2324 — popover:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2325 — popover:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2326 — popover:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2327 — popover:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2328 — popover:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2329 — popover:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2330 — popover:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2331 — popover:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2332 — popover:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2333 — popover:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2334 — popover:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2335 — popover:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2336 — popover:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2337 — popover:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2338 — popover:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2339 — popover:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2340 — popover:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2341 — popover:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2342 — popover:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2343 — popover:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2344 — popover:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2345 — popover:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2346 — popover:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2347 — popover:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2348 — popover:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2349 — popover:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2350 — popover:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2351 — dropdown:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2352 — dropdown:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2353 — dropdown:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2354 — dropdown:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2355 — dropdown:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2356 — dropdown:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2357 — dropdown:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2358 — dropdown:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2359 — dropdown:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2360 — dropdown:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2361 — dropdown:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2362 — dropdown:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2363 — dropdown:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2364 — dropdown:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2365 — dropdown:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2366 — dropdown:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2367 — dropdown:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2368 — dropdown:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2369 — dropdown:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2370 — dropdown:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2371 — dropdown:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2372 — dropdown:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2373 — dropdown:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2374 — dropdown:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2375 — dropdown:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2376 — dropdown:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2377 — dropdown:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2378 — dropdown:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2379 — dropdown:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2380 — dropdown:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2381 — dropdown:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2382 — dropdown:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2383 — dropdown:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2384 — dropdown:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2385 — dropdown:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2386 — dropdown:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2387 — dropdown:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2388 — dropdown:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2389 — dropdown:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2390 — dropdown:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2391 — dropdown:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2392 — dropdown:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2393 — dropdown:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2394 — dropdown:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2395 — dropdown:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2396 — dropdown:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2397 — dropdown:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2398 — dropdown:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2399 — dropdown:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2400 — dropdown:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2401 — command palette:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2402 — command palette:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2403 — command palette:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2404 — command palette:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2405 — command palette:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2406 — command palette:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2407 — command palette:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2408 — command palette:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2409 — command palette:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2410 — command palette:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2411 — command palette:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2412 — command palette:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2413 — command palette:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2414 — command palette:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2415 — command palette:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2416 — command palette:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2417 — command palette:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2418 — command palette:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2419 — command palette:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2420 — command palette:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2421 — command palette:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2422 — command palette:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2423 — command palette:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2424 — command palette:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2425 — command palette:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2426 — command palette:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2427 — command palette:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2428 — command palette:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2429 — command palette:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2430 — command palette:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2431 — command palette:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2432 — command palette:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2433 — command palette:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2434 — command palette:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2435 — command palette:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2436 — command palette:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2437 — command palette:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2438 — command palette:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2439 — command palette:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2440 — command palette:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2441 — command palette:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2442 — command palette:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2443 — command palette:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2444 — command palette:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2445 — command palette:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2446 — command palette:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2447 — command palette:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2448 — command palette:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2449 — command palette:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2450 — command palette:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2451 — tabs:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2452 — tabs:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2453 — tabs:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2454 — tabs:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2455 — tabs:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2456 — tabs:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2457 — tabs:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2458 — tabs:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2459 — tabs:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2460 — tabs:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2461 — tabs:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2462 — tabs:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2463 — tabs:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2464 — tabs:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2465 — tabs:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2466 — tabs:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2467 — tabs:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2468 — tabs:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2469 — tabs:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2470 — tabs:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2471 — tabs:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2472 — tabs:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2473 — tabs:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2474 — tabs:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2475 — tabs:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2476 — tabs:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2477 — tabs:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2478 — tabs:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2479 — tabs:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2480 — tabs:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2481 — tabs:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2482 — tabs:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2483 — tabs:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2484 — tabs:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2485 — tabs:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2486 — tabs:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2487 — tabs:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2488 — tabs:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2489 — tabs:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2490 — tabs:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2491 — tabs:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2492 — tabs:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2493 — tabs:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2494 — tabs:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2495 — tabs:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2496 — tabs:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2497 — tabs:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2498 — tabs:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2499 — tabs:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2500 — tabs:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2501 — carousel:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2502 — carousel:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2503 — carousel:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2504 — carousel:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2505 — carousel:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2506 — carousel:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2507 — carousel:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2508 — carousel:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2509 — carousel:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2510 — carousel:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2511 — carousel:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2512 — carousel:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2513 — carousel:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2514 — carousel:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2515 — carousel:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2516 — carousel:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2517 — carousel:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2518 — carousel:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2519 — carousel:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2520 — carousel:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2521 — carousel:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2522 — carousel:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2523 — carousel:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2524 — carousel:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2525 — carousel:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2526 — carousel:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2527 — carousel:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2528 — carousel:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2529 — carousel:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2530 — carousel:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2531 — carousel:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2532 — carousel:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2533 — carousel:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2534 — carousel:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2535 — carousel:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2536 — carousel:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2537 — carousel:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2538 — carousel:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2539 — carousel:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2540 — carousel:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2541 — carousel:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2542 — carousel:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2543 — carousel:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2544 — carousel:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2545 — carousel:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2546 — carousel:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2547 — carousel:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2548 — carousel:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2549 — carousel:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2550 — carousel:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2551 — gallery:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2552 — gallery:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2553 — gallery:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2554 — gallery:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2555 — gallery:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2556 — gallery:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2557 — gallery:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2558 — gallery:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2559 — gallery:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2560 — gallery:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2561 — gallery:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2562 — gallery:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2563 — gallery:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2564 — gallery:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2565 — gallery:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2566 — gallery:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2567 — gallery:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2568 — gallery:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2569 — gallery:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2570 — gallery:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2571 — gallery:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2572 — gallery:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2573 — gallery:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2574 — gallery:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2575 — gallery:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2576 — gallery:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2577 — gallery:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2578 — gallery:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2579 — gallery:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2580 — gallery:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2581 — gallery:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2582 — gallery:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2583 — gallery:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2584 — gallery:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2585 — gallery:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2586 — gallery:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2587 — gallery:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2588 — gallery:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2589 — gallery:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2590 — gallery:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2591 — gallery:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2592 — gallery:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2593 — gallery:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2594 — gallery:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2595 — gallery:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2596 — gallery:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2597 — gallery:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2598 — gallery:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2599 — gallery:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2600 — gallery:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2601 — blog index:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2602 — blog index:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2603 — blog index:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2604 — blog index:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2605 — blog index:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2606 — blog index:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2607 — blog index:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2608 — blog index:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2609 — blog index:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2610 — blog index:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2611 — blog index:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2612 — blog index:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2613 — blog index:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2614 — blog index:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2615 — blog index:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2616 — blog index:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2617 — blog index:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2618 — blog index:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2619 — blog index:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2620 — blog index:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2621 — blog index:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2622 — blog index:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2623 — blog index:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2624 — blog index:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2625 — blog index:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2626 — blog index:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2627 — blog index:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2628 — blog index:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2629 — blog index:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2630 — blog index:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2631 — blog index:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2632 — blog index:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2633 — blog index:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2634 — blog index:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2635 — blog index:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2636 — blog index:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2637 — blog index:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2638 — blog index:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2639 — blog index:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2640 — blog index:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2641 — blog index:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2642 — blog index:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2643 — blog index:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2644 — blog index:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2645 — blog index:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2646 — blog index:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2647 — blog index:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2648 — blog index:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2649 — blog index:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2650 — blog index:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2651 — article page:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2652 — article page:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2653 — article page:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2654 — article page:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2655 — article page:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2656 — article page:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2657 — article page:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2658 — article page:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2659 — article page:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2660 — article page:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2661 — article page:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2662 — article page:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2663 — article page:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2664 — article page:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2665 — article page:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2666 — article page:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2667 — article page:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2668 — article page:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2669 — article page:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2670 — article page:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2671 — article page:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2672 — article page:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2673 — article page:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2674 — article page:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2675 — article page:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2676 — article page:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2677 — article page:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2678 — article page:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2679 — article page:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2680 — article page:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2681 — article page:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2682 — article page:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2683 — article page:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2684 — article page:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2685 — article page:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2686 — article page:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2687 — article page:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2688 — article page:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2689 — article page:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2690 — article page:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2691 — article page:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2692 — article page:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2693 — article page:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2694 — article page:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2695 — article page:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2696 — article page:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2697 — article page:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2698 — article page:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2699 — article page:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2700 — article page:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2701 — docs page:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2702 — docs page:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2703 — docs page:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2704 — docs page:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2705 — docs page:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2706 — docs page:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2707 — docs page:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2708 — docs page:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2709 — docs page:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2710 — docs page:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2711 — docs page:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2712 — docs page:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2713 — docs page:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2714 — docs page:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2715 — docs page:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2716 — docs page:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2717 — docs page:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2718 — docs page:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2719 — docs page:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2720 — docs page:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2721 — docs page:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2722 — docs page:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2723 — docs page:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2724 — docs page:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2725 — docs page:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2726 — docs page:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2727 — docs page:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2728 — docs page:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2729 — docs page:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2730 — docs page:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2731 — docs page:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2732 — docs page:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2733 — docs page:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2734 — docs page:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2735 — docs page:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2736 — docs page:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2737 — docs page:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2738 — docs page:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2739 — docs page:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2740 — docs page:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2741 — docs page:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2742 — docs page:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2743 — docs page:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2744 — docs page:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2745 — docs page:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2746 — docs page:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2747 — docs page:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2748 — docs page:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2749 — docs page:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2750 — docs page:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2751 — footer:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2752 — footer:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2753 — footer:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2754 — footer:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2755 — footer:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2756 — footer:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2757 — footer:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2758 — footer:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2759 — footer:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2760 — footer:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2761 — footer:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2762 — footer:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2763 — footer:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2764 — footer:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2765 — footer:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2766 — footer:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2767 — footer:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2768 — footer:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2769 — footer:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2770 — footer:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2771 — footer:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2772 — footer:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2773 — footer:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2774 — footer:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2775 — footer:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2776 — footer:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2777 — footer:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2778 — footer:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2779 — footer:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2780 — footer:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2781 — footer:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2782 — footer:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2783 — footer:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2784 — footer:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2785 — footer:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2786 — footer:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2787 — footer:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2788 — footer:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2789 — footer:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2790 — footer:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2791 — footer:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2792 — footer:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2793 — footer:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2794 — footer:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2795 — footer:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2796 — footer:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2797 — footer:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2798 — footer:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2799 — footer:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2800 — footer:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2801 — 404 page:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2802 — 404 page:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2803 — 404 page:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2804 — 404 page:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2805 — 404 page:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2806 — 404 page:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2807 — 404 page:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2808 — 404 page:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2809 — 404 page:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2810 — 404 page:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2811 — 404 page:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2812 — 404 page:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2813 — 404 page:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2814 — 404 page:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2815 — 404 page:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2816 — 404 page:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2817 — 404 page:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2818 — 404 page:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2819 — 404 page:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2820 — 404 page:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2821 — 404 page:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2822 — 404 page:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2823 — 404 page:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2824 — 404 page:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2825 — 404 page:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2826 — 404 page:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2827 — 404 page:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2828 — 404 page:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2829 — 404 page:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2830 — 404 page:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2831 — 404 page:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2832 — 404 page:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2833 — 404 page:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2834 — 404 page:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2835 — 404 page:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2836 — 404 page:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2837 — 404 page:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2838 — 404 page:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2839 — 404 page:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2840 — 404 page:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2841 — 404 page:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2842 — 404 page:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2843 — 404 page:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2844 — 404 page:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2845 — 404 page:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2846 — 404 page:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2847 — 404 page:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2848 — 404 page:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2849 — 404 page:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2850 — 404 page:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2851 — legal page:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2852 — legal page:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2853 — legal page:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2854 — legal page:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2855 — legal page:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2856 — legal page:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2857 — legal page:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2858 — legal page:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2859 — legal page:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2860 — legal page:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2861 — legal page:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2862 — legal page:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2863 — legal page:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2864 — legal page:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2865 — legal page:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2866 — legal page:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2867 — legal page:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2868 — legal page:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2869 — legal page:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2870 — legal page:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2871 — legal page:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2872 — legal page:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2873 — legal page:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2874 — legal page:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2875 — legal page:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2876 — legal page:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2877 — legal page:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2878 — legal page:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2879 — legal page:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2880 — legal page:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2881 — legal page:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2882 — legal page:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2883 — legal page:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2884 — legal page:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2885 — legal page:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2886 — legal page:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2887 — legal page:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2888 — legal page:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2889 — legal page:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2890 — legal page:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2891 — legal page:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2892 — legal page:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2893 — legal page:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2894 — legal page:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2895 — legal page:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2896 — legal page:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2897 — legal page:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2898 — legal page:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2899 — legal page:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2900 — legal page:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2901 — cookie banner:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2902 — cookie banner:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2903 — cookie banner:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2904 — cookie banner:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2905 — cookie banner:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2906 — cookie banner:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2907 — cookie banner:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2908 — cookie banner:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2909 — cookie banner:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2910 — cookie banner:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2911 — cookie banner:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2912 — cookie banner:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2913 — cookie banner:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2914 — cookie banner:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2915 — cookie banner:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2916 — cookie banner:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2917 — cookie banner:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2918 — cookie banner:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2919 — cookie banner:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2920 — cookie banner:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2921 — cookie banner:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2922 — cookie banner:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2923 — cookie banner:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2924 — cookie banner:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2925 — cookie banner:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2926 — cookie banner:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2927 — cookie banner:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2928 — cookie banner:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2929 — cookie banner:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2930 — cookie banner:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2931 — cookie banner:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2932 — cookie banner:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2933 — cookie banner:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2934 — cookie banner:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2935 — cookie banner:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2936 — cookie banner:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2937 — cookie banner:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2938 — cookie banner:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2939 — cookie banner:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2940 — cookie banner:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2941 — cookie banner:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2942 — cookie banner:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2943 — cookie banner:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2944 — cookie banner:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2945 — cookie banner:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2946 — cookie banner:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2947 — cookie banner:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2948 — cookie banner:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2949 — cookie banner:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-2950 — cookie banner:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.
- **AI-SLOP-2951 — floating action button:** defaults to a purple/blue/cyan gradient without evidence in the brand.
- **AI-SLOP-2952 — floating action button:** adds blurred neon blobs or radial glows merely to make empty space feel designed.
- **AI-SLOP-2953 — floating action button:** uses glassmorphism or translucent cards without an interaction or depth rationale.
- **AI-SLOP-2954 — floating action button:** rounds nearly every container to xl/2xl/3xl, erasing hierarchy between objects.
- **AI-SLOP-2955 — floating action button:** wraps ordinary content in a bordered card when plain layout would communicate better.
- **AI-SLOP-2956 — floating action button:** uses the same card treatment for unrelated content types.
- **AI-SLOP-2957 — floating action button:** creates a Bento grid because it is trendy rather than because content has unequal importance.
- **AI-SLOP-2958 — floating action button:** centers everything even when scanning, comparison, or reading would benefit from alignment.
- **AI-SLOP-2959 — floating action button:** uses an oversized display headline that forces awkward wrapping at common viewport widths.
- **AI-SLOP-2960 — floating action button:** colors one or two headline words with a gradient as a default attention trick.
- **AI-SLOP-2961 — floating action button:** adds a tiny pill badge above a heading with generic text such as New, Introducing, or Next generation.
- **AI-SLOP-2962 — floating action button:** places two CTAs under every major heading regardless of decision priority.
- **AI-SLOP-2963 — floating action button:** uses a filled primary button plus ghost secondary button in every section.
- **AI-SLOP-2964 — floating action button:** adds an arrow icon to every text link even when direction/action is already obvious.
- **AI-SLOP-2965 — floating action button:** puts a Lucide-style icon beside every heading or feature regardless of semantic value.
- **AI-SLOP-2966 — floating action button:** puts each icon inside the same soft-tinted circular or rounded-square tile.
- **AI-SLOP-2967 — floating action button:** uses decorative sparkles, stars, zap, rocket, brain, wand, shield, or check icons as generic meaning.
- **AI-SLOP-2968 — floating action button:** uses generic stock-style 3D blobs, floating cubes, abstract meshes, or pseudo-product renders.
- **AI-SLOP-2969 — floating action button:** uses a dashboard-browser mockup even when the product/site is not a software dashboard.
- **AI-SLOP-2970 — floating action button:** uses fake charts, fake metrics, fake notifications, or fake activity to make a mockup look busy.
- **AI-SLOP-2971 — floating action button:** uses generic avatars or fabricated customer logos to simulate trust.
- **AI-SLOP-2972 — floating action button:** uses excessive shadows to separate every element instead of using spacing and grouping.
- **AI-SLOP-2973 — floating action button:** uses identical soft shadows on every elevation level.
- **AI-SLOP-2974 — floating action button:** uses border + shadow + tinted background simultaneously on ordinary cards.
- **AI-SLOP-2975 — floating action button:** uses low-contrast gray-on-gray text that looks polished but reduces readability.
- **AI-SLOP-2976 — floating action button:** uses uppercase micro-labels with wide tracking above nearly every heading.
- **AI-SLOP-2977 — floating action button:** uses the same max-width centered text block for sections with different information jobs.
- **AI-SLOP-2978 — floating action button:** uses repetitive three-column grids because three items are easy to generate.
- **AI-SLOP-2979 — floating action button:** forces content into exactly six feature cards to fill a template.
- **AI-SLOP-2980 — floating action button:** uses repeated icon-title-paragraph cards where a table, list, diagram, or narrative would be clearer.
- **AI-SLOP-2981 — floating action button:** uses excessive whitespace to mimic premium design while weakening information density.
- **AI-SLOP-2982 — floating action button:** uses cramped spacing inside components while leaving huge gaps between template sections.
- **AI-SLOP-2983 — floating action button:** alternates white and slightly tinted section backgrounds on autopilot.
- **AI-SLOP-2984 — floating action button:** uses decorative dots, grids, noise, beams, waves, or mesh patterns with no brand connection.
- **AI-SLOP-2985 — floating action button:** adds a glowing border or animated gradient border to make a normal control feel special.
- **AI-SLOP-2986 — floating action button:** animates every element on scroll with the same fade-up and stagger.
- **AI-SLOP-2987 — floating action button:** uses springy hover scale on all clickable cards and buttons.
- **AI-SLOP-2988 — floating action button:** adds parallax or smooth-scroll behavior without content or narrative justification.
- **AI-SLOP-2989 — floating action button:** uses looping marquee/ticker motion as decoration rather than for genuinely continuous content.
- **AI-SLOP-2990 — floating action button:** ignores prefers-reduced-motion or makes reduced motion visually broken.
- **AI-SLOP-2991 — floating action button:** uses generic copy such as seamless, effortless, powerful, elevate, transform, unlock, supercharge, revolutionize, or next-level.
- **AI-SLOP-2992 — floating action button:** writes headings as vague benefits that could belong to any company.
- **AI-SLOP-2993 — floating action button:** invents stats, testimonials, logos, awards, ratings, or social proof not provided by the user.
- **AI-SLOP-2994 — floating action button:** pads thin source material with invented sections instead of improving hierarchy.
- **AI-SLOP-2995 — floating action button:** repeats the same message in headline, subheadline, cards, and CTA.
- **AI-SLOP-2996 — floating action button:** uses title case inconsistently because generated component snippets came from different sources.
- **AI-SLOP-2997 — floating action button:** uses inconsistent border radii, icon weights, button heights, or shadow styles between sections.
- **AI-SLOP-2998 — floating action button:** introduces a second visual system instead of extending the existing site's tokens.
- **AI-SLOP-2999 — floating action button:** installs a UI library for one trivial component that could be built with existing primitives.
- **AI-SLOP-3000 — floating action button:** mixes multiple primitive/component libraries for visually adjacent controls without a technical reason.


### Generic AI Copy Slop — Additional hard warnings

These phrases are not banned in isolation, but they are warning signs when the source material did not use them and the copy could describe almost any company.



- **COPY-SLOP-001:** “Build faster. Ship smarter.”
- **COPY-SLOP-002:** “Transform your workflow.”
- **COPY-SLOP-003:** “Unlock your potential.”
- **COPY-SLOP-004:** “Elevate your experience.”
- **COPY-SLOP-005:** “Powerful. Simple. Seamless.”
- **COPY-SLOP-006:** “Everything you need in one place.”
- **COPY-SLOP-007:** “Built for the future.”
- **COPY-SLOP-008:** “Designed for modern teams.”
- **COPY-SLOP-009:** “Where innovation meets simplicity.”
- **COPY-SLOP-010:** “Take your business to the next level.”
- **COPY-SLOP-011:** “Supercharge your productivity.”
- **COPY-SLOP-012:** “Reimagine the way you work.”
- **COPY-SLOP-013:** “Experience the difference.”
- **COPY-SLOP-014:** “Your success, simplified.”
- **COPY-SLOP-015:** “The smarter way to work.”
- **COPY-SLOP-016:** “A better way to build.”
- **COPY-SLOP-017:** “Made for teams that move fast.”
- **COPY-SLOP-018:** “Scale without limits.”
- **COPY-SLOP-019:** “Effortless from day one.”
- **COPY-SLOP-020:** “Innovation at your fingertips.”
- **COPY-SLOP-021:** “Results that speak for themselves.”
- **COPY-SLOP-022:** “Trusted by thousands.”
- **COPY-SLOP-023:** “Join the revolution.”
- **COPY-SLOP-024:** “Start your journey today.”
- **COPY-SLOP-025:** “Ready to get started?”
- **COPY-SLOP-026:** “Built with you in mind.”
- **COPY-SLOP-027:** “Your all-in-one solution.”
- **COPY-SLOP-028:** “Simple, powerful, intuitive.”
- **COPY-SLOP-029:** “From idea to impact.”
- **COPY-SLOP-030:** “Turn ideas into reality.”
- **COPY-SLOP-031:** “Built to help you grow.”
- **COPY-SLOP-032:** “Create more. Do more.”
- **COPY-SLOP-033:** “Work smarter, not harder.”
- **COPY-SLOP-034:** “Seamless integration. Powerful results.”
- **COPY-SLOP-035:** “The future starts here.”
- **COPY-SLOP-036:** “Designed to make life easier.”
- **COPY-SLOP-037:** “Everything just works.”
- **COPY-SLOP-038:** “Built for what’s next.”
- **COPY-SLOP-039:** “Level up your business.”
- **COPY-SLOP-040:** “Grow with confidence.”
- **COPY-SLOP-041:** “Make every moment count.”
- **COPY-SLOP-042:** “Tools that work as hard as you do.”
- **COPY-SLOP-043:** “One platform. Endless possibilities.”
- **COPY-SLOP-044:** “Move faster with confidence.”
- **COPY-SLOP-045:** “Your vision, realized.”
- **COPY-SLOP-046:** “Less friction. More impact.”
- **COPY-SLOP-047:** “Get more done.”
- **COPY-SLOP-048:** “Built for ambitious teams.”
- **COPY-SLOP-049:** “Innovation without complexity.”
- **COPY-SLOP-050:** “Solutions that scale with you.”
- **COPY-SLOP-051:** “Your partner for growth.”
- **COPY-SLOP-052:** “Make complexity simple.”
- **COPY-SLOP-053:** “The ultimate solution for modern businesses.”
- **COPY-SLOP-054:** “Next-generation performance.”
- **COPY-SLOP-055:** “Future-proof your workflow.”
- **COPY-SLOP-056:** “Built to perform.”
- **COPY-SLOP-057:** “Crafted for excellence.”
- **COPY-SLOP-058:** “Unleash what's possible.”
- **COPY-SLOP-059:** “Empowering your success.”
- **COPY-SLOP-060:** “Smarter solutions for better outcomes.”
- **COPY-SLOP-061:** “Experience seamless productivity.”
- **COPY-SLOP-062:** “Modern solutions for modern challenges.”
- **COPY-SLOP-063:** “Driven by innovation.”
- **COPY-SLOP-064:** “Designed for impact.”
- **COPY-SLOP-065:** “Transform ideas into outcomes.”
- **COPY-SLOP-066:** “Accelerate your growth.”
- **COPY-SLOP-067:** “Simplify. Optimize. Scale.”
- **COPY-SLOP-068:** “Intelligent solutions, effortless results.”
- **COPY-SLOP-069:** “Elevate every interaction.”
- **COPY-SLOP-070:** “A new standard for excellence.”
- **COPY-SLOP-071:** “Powering the next generation.”
- **COPY-SLOP-072:** “Built around your needs.”
- **COPY-SLOP-073:** “Your goals, our mission.”
- **COPY-SLOP-074:** “More than a platform.”
- **COPY-SLOP-075:** “Redefining what’s possible.”
- **COPY-SLOP-076:** “Make the switch today.”
- **COPY-SLOP-077:** “Discover a better way.”
- **COPY-SLOP-078:** “Engineered for success.”
- **COPY-SLOP-079:** “Beautifully simple. Incredibly powerful.”
- **COPY-SLOP-080:** “Start building the future.”
- **COPY-SLOP-081:** “The possibilities are endless.”
- **COPY-SLOP-082:** “Built for creators, by creators.”
- **COPY-SLOP-083:** “Designed to inspire.”
- **COPY-SLOP-084:** “Make more happen.”
- **COPY-SLOP-085:** “Focus on what matters.”
- **COPY-SLOP-086:** “Technology that moves you forward.”
- **COPY-SLOP-087:** “Be ready for what’s next.”
- **COPY-SLOP-088:** “Performance you can trust.”
- **COPY-SLOP-089:** “Better experiences start here.”
- **COPY-SLOP-090:** “Everything you need to succeed.”
- **COPY-SLOP-091:** “Turn complexity into clarity.”
- **COPY-SLOP-092:** “Built for people who build.”
- **COPY-SLOP-093:** “Create without limits.”
- **COPY-SLOP-094:** “Grow smarter.”
- **COPY-SLOP-095:** “Results, redefined.”
- **COPY-SLOP-096:** “Your next chapter starts here.”
- **COPY-SLOP-097:** “The platform for possibility.”
- **COPY-SLOP-098:** “Simple by design. Powerful by nature.”
- **COPY-SLOP-099:** “Innovation made easy.”
- **COPY-SLOP-100:** “Built to change the game.”
- **COPY-SLOP-101:** “Unlock new possibilities.”
- **COPY-SLOP-102:** “Make your workflow effortless.”
- **COPY-SLOP-103:** “Get started in minutes.”
- **COPY-SLOP-104:** “No complexity. Just results.”
- **COPY-SLOP-105:** “One solution for every challenge.”
- **COPY-SLOP-106:** “The easiest way to succeed.”
- **COPY-SLOP-107:** “A smarter experience, end to end.”
- **COPY-SLOP-108:** “Designed to scale.”
- **COPY-SLOP-109:** “Built for speed.”
- **COPY-SLOP-110:** “From zero to launch, faster.”
- **COPY-SLOP-111:** “Create. Collaborate. Grow.”
- **COPY-SLOP-112:** “Make every click count.”
- **COPY-SLOP-113:** “Seamless from start to finish.”
- **COPY-SLOP-114:** “Your competitive edge.”
- **COPY-SLOP-115:** “Built for better.”
- **COPY-SLOP-116:** “Think bigger. Move faster.”
- **COPY-SLOP-117:** “Future-ready by design.”
- **COPY-SLOP-118:** “Get more from every day.”
- **COPY-SLOP-119:** “All the power, none of the complexity.”
- **COPY-SLOP-120:** “The modern way to succeed.”
- **COPY-SLOP-121:** “Better tools. Better outcomes.”
- **COPY-SLOP-122:** “Work without limits.”
- **COPY-SLOP-123:** “Modernize your experience.”
- **COPY-SLOP-124:** “Power your possibilities.”
- **COPY-SLOP-125:** “Experience what’s possible.”
- **COPY-SLOP-126:** “Fast. Flexible. Future-ready.”
- **COPY-SLOP-127:** “A platform that grows with you.”
- **COPY-SLOP-128:** “The tools you need, when you need them.”
- **COPY-SLOP-129:** “Make an impact from day one.”
- **COPY-SLOP-130:** “Innovation that works for you.”
- **COPY-SLOP-131:** “Simplify your digital journey.”
- **COPY-SLOP-132:** “Build better experiences.”
- **COPY-SLOP-133:** “Create with confidence.”
- **COPY-SLOP-134:** “Performance meets simplicity.”
- **COPY-SLOP-135:** “Designed for the way you work.”
- **COPY-SLOP-136:** “A solution that just works.”
- **COPY-SLOP-137:** “Your business, transformed.”
- **COPY-SLOP-138:** “Built to make a difference.”
- **COPY-SLOP-139:** “The future of [industry] is here.”
- **COPY-SLOP-140:** “Welcome to the future of [industry].”
- **COPY-SLOP-141:** “Changing the way the world [verb]s.”
- **COPY-SLOP-142:** “We make [hard thing] easy.”
- **COPY-SLOP-143:** “Everything your team needs to thrive.”
- **COPY-SLOP-144:** “Be more productive, every day.”
- **COPY-SLOP-145:** “Do more with less.”
- **COPY-SLOP-146:** “Get ahead and stay ahead.”
- **COPY-SLOP-147:** “Scale smarter, not harder.”
- **COPY-SLOP-148:** “Turn visitors into customers.”
- **COPY-SLOP-149:** “Convert more. Grow faster.”
- **COPY-SLOP-150:** “Delight your customers.”
- **COPY-SLOP-151:** “Create unforgettable experiences.”


---

## 23. Human-Specificity Signals

Prefer evidence of authorship:

- Layout changes because content importance changes.
- One section may be text-heavy and another visual; they do not need identical shells.
- Real product/service details influence interface structure.
- Brand logo geometry subtly influences lines, crops, corner treatment, or spacing.
- Photography is cropped intentionally, not dumped into equal cards.
- Numbers align typographically when comparison matters.
- Interactive states feel connected to the physical model of the component.
- Decorative devices are repeated with discipline, not sprayed across the page.
- Typography does more of the visual work than glow effects.
- The primary CTA is obvious because hierarchy is clear, not because five things pulse.
- Empty space has compositional purpose.
- Mobile layouts are recomposed.
- Content wording is specific enough that competitors could not reuse it unchanged.
- The site has fewer visual tricks, but the chosen ones are more memorable.

---

## 24. Component-Specific Guidance

### Header / Navigation
- Keep top-level choices limited by actual IA.
- Use sticky behavior only if it helps navigation.
- Preserve contrast over changing hero backgrounds.
- Do not animate navigation width/shape merely for spectacle.
- Mobile nav must support keyboard/focus correctly.
- Do not hide the primary business contact route.

### Hero
- The hero must answer: what is this, for whom, why care, what next?
- Do not automatically center it.
- Do not automatically use two buttons.
- Do not automatically use a badge.
- Do not automatically add a product screenshot.
- Do not automatically make it viewport height.
- Prefer one strong art-direction decision over six small effects.

### Feature/Service sections
Choose the representation from the data:
- comparison → table/matrix
- sequence → timeline/steps
- taxonomy → grouped list
- visual product behavior → annotated screenshot
- small set of distinct benefits → cards may be appropriate
- narrative → editorial split layout
- metric-heavy → data treatment
- geographic → map/coverage treatment
- gallery → image-led layout

### Cards
Use a card only when the content represents an object/group with a meaningful boundary.

Avoid:
- card inside card
- all cards same height when content differs meaningfully
- decorative hover lift for non-clickable cards
- icon bubble + title + muted paragraph repeated 6–12 times
- three independent border treatments on one card

### Forms
- Labels remain visible.
- Placeholder is not a label.
- Errors are specific.
- Required/optional behavior is clear.
- Preserve input values after recoverable errors.
- Disable/submit/loading behavior is explicit.
- Mobile keyboard/input modes are appropriate.
- Do not put tiny forms inside oversized decorative cards just to fill space.

### Tables
- Use semantic table patterns where appropriate.
- Prioritize scanning and comparison.
- Use sticky headers/columns only when useful.
- Do not convert dense tables into unreadable mobile card piles without a content strategy.
- Provide empty/loading/error states.
- Use TanStack/AG Grid/MUI X only at the complexity level required.

### Modals / Drawers
- Choose modal vs drawer based on task and viewport, not trend.
- Manage focus.
- Provide obvious dismissal.
- Avoid nesting.
- Avoid using a modal for content that deserves a page.
- Mobile drawers should not become accidental full applications unless intended.

### Footer
- Reflect real site architecture.
- Use real legal/company/contact links.
- Do not add fake social icons.
- Do not add a newsletter form if no newsletter exists.
- Do not repeat the entire hero pitch.

---

## 25. Visual QA Scorecard

Score each category 0–5.

| Category | 0 | 5 |
|---|---|---|
| Brand specificity | could be any startup | unmistakably belongs to this brand |
| Content specificity | generic filler | structure follows real content |
| Hierarchy | flat/noisy | obvious reading/action order |
| Layout authorship | template blocks | deliberate composition |
| Typography | default/random | coherent expressive system |
| Color | trend-driven | brand-driven and accessible |
| Geometry | everything same | purposeful component geometry |
| Imagery | generic/filler | art-directed and relevant |
| Motion | decorative/excessive | causal, restrained, memorable |
| Responsive | stacks mechanically | recomposed intentionally |
| Accessibility | blockers present | robust AA-minded behavior |
| Performance | effects over budget | appropriate to experience |
| State design | happy path only | complete interaction states |
| Library discipline | dependency soup | minimal coherent stack |
| Copy integrity | invented/generic | factual and specific |

**Ship target:** no category below 3; average >= 4 for important public-facing work.

---

## 26. Redesign Procedure for Existing Sites

When asked to “make this look better”:

1. Screenshot/inspect the current visual system if possible.
2. Identify 3–7 strongest existing brand cues.
3. Identify layout/hierarchy problems separately from style problems.
4. Fix structure first.
5. Normalize spacing/type/control geometry.
6. Improve image treatment.
7. Improve responsive composition.
8. Improve states and accessibility.
9. Add only one or two higher-expression moments.
10. Remove decorative noise.
11. Compare before/after for brand continuity.
12. Do not turn the site into the AI model’s favorite SaaS template.

Suggested output before implementation:

```md
KEEP:
- ...

CHANGE:
- ...

ADD:
- ...

REMOVE:
- ...

LIBRARIES:
- existing ...
- proposed ... because ...

ANTI-SLOP RISKS:
- ...
```

---

## 27. New-Build Procedure

1. Read all source material.
2. Extract real IA.
3. Extract real CTAs.
4. Identify missing content without inventing it.
5. Choose a direction.
6. Establish tokens.
7. Build header + hero + one representative content section + form/control family.
8. Validate visual language.
9. Continue remaining sections.
10. Add specialized interactions only after base composition is strong.
11. Run responsive + a11y + anti-slop checks.
12. Remove at least one unnecessary decorative device before finalizing.

---

## 28. Agent Self-Review Prompt

Before saying “done,” the AI must internally ask:

```text
Did I preserve user requirements?
Did I inspect existing dependencies before adding any?
Did I preserve brand cues?
Did I invent any facts?
Did I use a popular pattern only because it was easy?
Did I create too many cards?
Did I use too many rounded rectangles?
Did I use gradient/glow effects without a brand reason?
Did I repeat the same section composition?
Did I overuse icons?
Did I overuse muted gray copy?
Did I default to centered layout?
Did I make mobile merely stacked desktop?
Did I respect reduced motion?
Did I use semantic/accessibility-correct primitives?
Did I introduce library inconsistency?
Can I remove an effect and make the design stronger?
Does this look specific enough that an unrelated company could not reuse it unchanged?
```

If several answers are bad, continue refining before presenting the work.

---

## 29. Minimal Dependency Principle

A “top-tier” build does **not** mean using the most libraries.

A strong project often needs only:

- framework
- styling strategy
- one primitive family
- icon family
- optional motion engine
- form/validation stack
- specialized data/editor/map/3D tools only when needed
- test/a11y tooling

Every dependency creates maintenance, bundle, API, style, and upgrade cost.

---

## 30. Default Recommendations by Need

| Need | First choices |
|---|---|
| Accessible bespoke primitives | Radix / Base UI / React Aria / Ariakit |
| Source-owned Tailwind components | shadcn/ui, then heavily restyle |
| Product UI kit | Mantine / MUI / Chakra / HeroUI |
| Enterprise dense UI | Ant / PrimeReact / MUI / Fluent / Carbon |
| Animation | Motion |
| Advanced timelines/scroll choreography | GSAP |
| Smooth scroll | Lenis only after accessibility review |
| Carousel | Embla |
| Drag/drop | dnd kit / Pragmatic drag and drop |
| Forms | React Hook Form / TanStack Form / Conform |
| Schema validation | Zod / Valibot |
| Tables | TanStack Table; AG Grid for enterprise complexity |
| Server data | TanStack Query / SWR |
| Client state | Zustand / Jotai / XState by problem shape |
| Charts | Recharts for common; Visx/D3 for bespoke; ECharts for complex |
| Rich text | Tiptap / Lexical / Plate |
| Markdown | MDX / react-markdown / unified ecosystem |
| 3D | React Three Fiber + Drei |
| Maps | MapLibre / react-map-gl / Leaflet |
| Component QA | Storybook |
| E2E | Playwright |
| Accessibility automation | axe-core / Storybook a11y / jest-axe |
| Performance budgets | Lighthouse CI / Next Bundle Analyzer |

---

## 31. Anti-Slop Lint Heuristics

An AI agent should flag the page for re-review when several of these appear together:

- `rounded-2xl` or larger on most containers.
- many `bg-gradient-*` utilities.
- multiple absolute blurred circles.
- repeated `border border-white/10`.
- repeated `backdrop-blur`.
- repeated `shadow-xl`.
- every section using `py-24`/`py-32`.
- every inner wrapper using the same `max-w-*`.
- grids dominated by `md:grid-cols-3`.
- icons from unrelated families.
- multiple animation libraries.
- widespread `whileInView={{ opacity: 1, y: 0 }}`.
- widespread initial `opacity: 0`.
- generic badge + H2 + paragraph preambles in most sections.
- fake metrics/testimonials.
- lorem ipsum/generic AI copy in production UI.
- `min-h-screen` on normal content sections.
- text gradients in multiple headings.
- every CTA containing an arrow.
- every card having hover translate/scale.
- every section alternating near-identical neutral backgrounds.

These are **review signals**, not syntax bans.

---

## 32. Source & Compatibility Notes

This constitution intentionally avoids pinning library versions because AI agents may run in repositories with different React/Next.js versions and because package compatibility changes.

When internet access is available, verify official docs before installation.

Useful official references:

- Next.js docs — https://nextjs.org/docs
- Radix Primitives — https://www.radix-ui.com/primitives
- React Aria — https://react-spectrum.adobe.com/react-aria/
- Base UI — https://base-ui.com/
- shadcn/ui — https://ui.shadcn.com/
- Tailwind CSS — https://tailwindcss.com/docs
- Motion — https://motion.dev/docs/react
- GSAP — https://gsap.com/docs/
- TanStack — https://tanstack.com/
- Storybook — https://storybook.js.org/docs
- Playwright — https://playwright.dev/
- W3C WCAG — https://www.w3.org/TR/WCAG22/

---

## 33. Final Command to Any AI Coding Agent

> Build the interface as an experienced product designer and frontend engineer working from this specific brand and repository — not as a model recalling popular landing-page patterns.
>
> Reuse the existing system first. Choose libraries only after the design problem is understood. Prefer content-driven structure, brand-specific art direction, strong typography, disciplined geometry, complete states, responsive recomposition, accessibility, and performance.
>
> Treat every pattern in the AI Slop Catalog as a warning that requires justification. If a visual decision cannot be explained by the brand, content, interaction, or existing design language, simplify it or remove it.
>
> The result should feel authored by a human team with taste and context, not assembled from model defaults.


---

# PART II — SENIOR UI/UX DESIGN HANDBOOK

> This part completes the constitution by adding classical UI/UX laws, typography, color theory, layout systems, interaction design, information architecture, product patterns, usability heuristics, mobile ergonomics, design critique, and practical decision rules.
>
> **Important:** Rules such as 60–30–10, the 8pt grid, F/Z scanning, rule of thirds, golden ratio, and Miller's Law are **heuristics, not universal laws**. Use them when they improve the actual content and task. Never force them mechanically.

---

## 34. Core Design Principles

Every interface should optimize for:

1. **Clarity** — users understand what they see.
2. **Hierarchy** — users know what matters first.
3. **Consistency** — repeated things behave and look related.
4. **Feedback** — actions visibly produce responses.
5. **Affordance** — interactive things look interactive.
6. **Signifiers** — cues communicate how something is used.
7. **Mapping** — controls relate naturally to results.
8. **Constraints** — impossible/invalid actions are prevented where possible.
9. **Tolerance** — recoverable mistakes are easy to undo.
10. **Efficiency** — frequent actions become fast.
11. **Learnability** — new users can form a mental model.
12. **Accessibility** — the product works for diverse users and input modes.
13. **Specificity** — the visual language belongs to the product/brand.
14. **Restraint** — visual emphasis is scarce enough to remain meaningful.
15. **Purpose** — every visual or interaction decision has a job.

---

## 35. Color System — Including 60–30–10

### 60–30–10 heuristic

Use this as a **composition starting point**, not a literal pixel quota:

- **60% — Dominant/base:** page background, large surfaces, primary neutral.
- **30% — Secondary:** secondary surfaces, brand-supporting tones, cards, section contrast.
- **10% — Accent:** primary actions, key highlights, important states, small expressive moments.

For very minimal products, 80–15–5 may feel more appropriate.
For expressive/editorial brands, the ratio may vary greatly.

### Color roles

Define colors semantically:

```css
--color-bg
--color-surface
--color-surface-subtle
--color-surface-raised
--color-text
--color-text-muted
--color-border
--color-brand
--color-brand-hover
--color-brand-pressed
--color-accent
--color-success
--color-warning
--color-danger
--color-info
--color-focus
```

### Color rules

- Do not derive the whole palette from one arbitrary brand hex.
- Use brand colors where brand recognition matters.
- Use neutrals to manage information density.
- Keep destructive colors reserved for destructive semantics.
- Keep success colors reserved for success semantics.
- Avoid using the same hue for brand action and status meaning when it causes ambiguity.
- Accent color should remain scarce.
- Do not use opacity alone for disabled controls when contrast becomes unreadable.
- Dark themes need independently tuned surfaces and borders.
- Maintain sufficient contrast for text and interactive states.
- Hover state must remain distinguishable from default.
- Focus state must be visually obvious.
- Avoid decorative low-contrast pastel-on-pastel text.
- Avoid pure black/pure white everywhere if softer neutrals fit the brand, but do not reduce contrast for aesthetics.
- Avoid more than 1–2 strong accent hues unless the brand/system requires categorical colors.
- Data visualization palettes must remain distinguishable in color-vision deficiencies.
- Never encode meaning by color alone.

### Palette construction

A robust palette may include:

- neutral 0–1000 or 50–950 scale
- brand scale
- success scale
- warning scale
- danger scale
- info scale

But do not expose 50 colors to component authors unless the design system truly needs them.

### Color harmony heuristics

Use only when appropriate:

- monochromatic
- analogous
- complementary
- split complementary
- triadic
- tetradic

Brand identity takes precedence over textbook harmony.

---

## 36. Typography & Font System

Typography often carries more perceived quality than effects.

### Font categories

- **Humanist sans:** approachable, readable, warm.
- **Grotesk / neo-grotesk:** neutral, modern, editorial/product.
- **Geometric sans:** clean, structured, can feel generic if overused.
- **Serif:** editorial, premium, literary, heritage.
- **Slab serif:** sturdy, expressive, industrial/editorial.
- **Display:** personality for short headlines only.
- **Monospace:** technical/data/code utility.
- **Variable fonts:** preferred where they reduce files and provide useful axes.

### Font selection process

Choose based on:

1. brand personality
2. audience
3. language support
4. x-height/readability
5. available weights/styles
6. variable-font availability
7. performance
8. licensing
9. numerals/table needs
10. optical sizes if available

### Font pairing rules

Good combinations generally use **contrast + compatibility**:

- serif display + neutral sans body
- expressive grotesk display + restrained sans body
- one variable family with different widths/weights
- sans body + mono utility for technical data

Avoid:

- two similar sans fonts that add no meaningful distinction
- multiple display faces
- pairing fonts solely because a template used them
- random mix of Google Fonts
- three or more families without strong art direction

### Type scale

Use a constrained scale, for example:

```text
12  / 16  utility
14  / 20  small
16  / 24  body
18  / 28  body-lg
20  / 28  h6
24  / 32  h5
30  / 38  h4
36  / 44  h3
48  / 52  h2
60  / 64  h1
```

This is an example, not a mandatory scale.

### Responsive typography

Use `clamp()` where it improves interpolation:

```css
font-size: clamp(2.5rem, 5vw, 5rem);
```

But verify:

- small-screen minimum
- large-screen maximum
- line wrapping
- localization
- zoom
- reading comfort

### Line height

Typical starting heuristics:

- display headings: `0.95–1.15`
- normal headings: `1.1–1.3`
- body: `1.4–1.7`
- UI labels: `1.2–1.5`

Use visual judgment based on font metrics.

### Tracking

- Large display type often needs slight negative tracking.
- ALL CAPS usually needs positive tracking.
- Body copy usually stays near default.
- Do not apply `tracking-tight` to everything.
- Do not use wide tracking as a fake “premium” treatment everywhere.

### Reading width

For long-form body text, roughly **45–80 characters per line** is a useful range.
Target around **60–70 characters** for comfortable reading when possible.

### Font loading

- Prefer WOFF2.
- Minimize font files.
- Use variable fonts when practical.
- Preload only critical font files.
- Use `next/font` when appropriate.
- Define fallback fonts with similar metrics.
- Avoid layout shift caused by poorly matched fallbacks.
- Do not load six weights if the design only uses three.

### Font anti-slop

Do not default automatically to:

- Inter
- Poppins
- Montserrat
- Space Grotesk
- DM Sans

They can be excellent fonts, but they are not universal answers.

---

## 37. Spacing System

Use a consistent spacing scale.

### 4px base example

```text
4
8
12
16
20
24
32
40
48
64
80
96
128
```

### 8pt-grid heuristic

Use multiples of 8 for major layout spacing and 4 for fine adjustments.

This is a coordination system, not a religion.

### Spacing rules

- Related objects sit closer together.
- Unrelated groups have larger separation.
- Internal padding is usually smaller than separation between major sections.
- Do not use the same gap everywhere.
- Vertical rhythm should follow hierarchy.
- Optical alignment may justify small deviations from the mathematical grid.
- Icon/text alignment should be optically corrected, not blindly centered.

---

## 38. Grid & Layout Systems

### Common grids

- 4-column mobile
- 8-column tablet
- 12-column desktop

But choose grid complexity based on content.

### Grid rules

- Use consistent outer gutters.
- Keep key alignments stable across sections.
- Do not center every section independently with unrelated widths.
- Allow editorial content to break the grid intentionally.
- Use nested grids sparingly.
- Maintain readable text widths inside wide grids.
- Avoid arbitrary “bento” layouts without content hierarchy.

### Rule of thirds

Useful for image composition, hero art direction, and asymmetric emphasis.

Do not force every hero into a 1/3 + 2/3 split.

### Golden ratio

Can inspire proportions, but should never override usability, content, or responsive constraints.

---

## 39. Gestalt Principles

Use these consciously:

### Proximity
Items placed near each other are perceived as related.

### Similarity
Similar appearance implies similar function or category.

### Common region
Items inside the same boundary appear grouped.

### Continuity
The eye follows aligned paths and directional flow.

### Closure
People mentally complete incomplete shapes.

### Figure–ground
Foreground content must separate clearly from background.

### Common fate
Elements moving together appear related.

### Prägnanz / simplicity
People tend to perceive the simplest coherent structure.

**AI warning:** excessive card borders can overuse common-region grouping and make the whole page visually fragmented.

---

## 40. Visual Hierarchy

Hierarchy can be created with:

- size
- weight
- color
- contrast
- spacing
- position
- alignment
- density
- motion
- imagery
- depth
- repetition
- isolation

Use **2–4 hierarchy tools at once**, not every tool at maximum intensity.

A primary CTA does not need:
- the largest size
- brightest gradient
- strongest shadow
- glow
- animation
- icon
- all simultaneously

---

## 41. F-Pattern and Z-Pattern

### F-pattern
Useful heuristic for:
- articles
- search results
- dense text pages
- dashboards
- list-heavy screens

### Z-pattern
Useful heuristic for:
- simple landing pages
- minimal hero composition
- short promotional pages

Do not treat these as mandatory page templates.

---

## 42. UX Laws & Cognitive Heuristics

### Hick's Law
More choices generally increase decision time.

**Use:** reduce simultaneous primary choices, group options, progressive disclosure.

### Fitts's Law
Large, nearby targets are faster to acquire.

**Use:** important actions need adequate size and convenient placement.

### Jakob's Law
Users spend most of their time in other products, so familiar patterns reduce learning cost.

**Use:** do not reinvent standard controls without a compelling advantage.

### Miller's Law
Working memory is limited.

**Use:** chunk information; do **not** interpret “7±2” as a rigid navigation limit.

### Tesler's Law
Some complexity cannot be eliminated; it can only be moved.

**Use:** do not make the user manage complexity the system can manage.

### Doherty Threshold
Fast system feedback helps maintain flow.

**Use:** provide immediate response to interactions even when processing continues.

### Von Restorff Effect
Distinct items are more memorable.

**Use:** reserve visual uniqueness for important actions/information.

### Serial Position Effect
People tend to remember first and last items better.

**Use:** place important options strategically; avoid burying essential actions in the middle of long sequences.

### Peak-End Rule
Experiences are often remembered by their most intense moment and ending.

**Use:** pay attention to checkout completion, onboarding success, error recovery, final confirmation.

### Zeigarnik Effect
Incomplete tasks can remain cognitively salient.

**Use carefully:** progress indicators and resumable flows; avoid manipulative anxiety.

### Goal-Gradient Effect
Motivation can increase as users approach completion.

**Use:** clear progress in onboarding/checkout.

### Occam's Razor
Prefer the simplest sufficient solution.

### Parkinson's Law
Tasks can expand to fill available time.

**Design implication:** constrain tasks and forms to what is necessary.

### Law of Proximity
Related content should be spatially grouped.

### Law of Similarity
Related actions should look related.

### Aesthetic–Usability Effect
People often perceive attractive interfaces as easier to use.

**Warning:** aesthetics cannot compensate for broken usability.

---

## 43. Nielsen's 10 Usability Heuristics

### 1. Visibility of system status
Always show what is happening.

### 2. Match between system and real world
Use concepts/language familiar to the user.

### 3. User control and freedom
Support undo, cancel, back, and escape where appropriate.

### 4. Consistency and standards
Follow platform and product conventions.

### 5. Error prevention
Prevent mistakes before showing error messages.

### 6. Recognition rather than recall
Keep options and context visible.

### 7. Flexibility and efficiency of use
Support accelerators for experienced users.

### 8. Aesthetic and minimalist design
Remove irrelevant information, not useful information.

### 9. Help users recognize, diagnose, recover from errors
Use human, specific, actionable error messages.

### 10. Help and documentation
Provide help when the task genuinely requires it.

---

## 44. Don Norman Interaction Principles

Use:

- affordances
- signifiers
- mappings
- constraints
- feedback
- conceptual models

The interface should help users predict what will happen before they act.

---

## 45. Information Architecture

Before visual styling, define:

- primary navigation
- secondary navigation
- page hierarchy
- content groups
- task flows
- object relationships
- labels
- search/filter structure
- URL structure where relevant

### Label rules

Prefer:
- user language
- concrete nouns
- direct verbs

Avoid:
- clever internal terminology
- vague labels like “Solutions” when more specific labels fit
- overlapping categories
- inconsistent singular/plural naming

---

## 46. Navigation Patterns

### Top navigation
Use for a small set of important destinations.

### Sidebar
Use for deep product navigation or persistent tool areas.

### Tabs
Use for peer views within the same context.

### Breadcrumbs
Use for hierarchical navigation.

### Bottom navigation
Useful for 3–5 high-frequency mobile destinations.

### Mega menu
Use only when the information architecture genuinely requires many grouped destinations.

### Command palette
Useful for power users, not as a substitute for clear navigation.

### Navigation anti-patterns

- hidden navigation when space is available
- hamburger on desktop without reason
- duplicated navigation labels
- hover-only access to important destinations
- mega menu for five links
- breadcrumb used as primary navigation
- sticky nav that consumes excessive viewport height

---

## 47. Button System

Define:

- primary
- secondary
- tertiary/ghost
- destructive
- icon-only
- link button if needed

### Button rules

- One primary action per local decision context when possible.
- Use verbs that describe the result.
- Keep destructive styling clear.
- Loading state must not cause major layout shift.
- Disabled state should remain legible.
- Avoid pills unless geometry matches the brand/system.
- Do not use arrows/icons on every button.
- Do not make secondary actions visually compete with primary.

---

## 48. Forms

### Form layout

- Prefer one column for most forms.
- Use multiple columns only for naturally paired short fields.
- Put labels above controls unless a different pattern has a strong reason.
- Group related fields.
- Explain unusual requirements before submission.

### Errors

Good error message:
- identifies the problem
- appears near the field
- explains how to fix it
- preserves input

Bad:
- “Invalid input”
- “Something went wrong”
- red border only

### Validation

- Validate on submit and at useful moments.
- Avoid aggressive errors while the user is still typing.
- Show success where it reduces uncertainty.
- Use input types and autocomplete attributes correctly.

---

## 49. Search

Provide:

- clear search field
- useful empty state
- result count when helpful
- typo handling when feasible
- highlighted query terms only when readable
- recent searches only when useful and privacy-appropriate

Avoid:
- search icon with no obvious field on search-centric products
- replacing browse/navigation with search everywhere
- fake “AI search” animation

---

## 50. Filters & Sorting

- Separate filtering from sorting conceptually.
- Show active filters.
- Make reset easy.
- Preserve state when navigating back where appropriate.
- Avoid drawers on desktop when inline filters fit.
- Avoid 20 visible filters when progressive disclosure is better.
- Use chips only if they improve scanning.

---

## 51. Tables

Use tables when comparison across rows/columns matters.

Prefer:
- strong header contrast
- useful alignment
- right-aligned numeric values
- monospaced/tabular numerals where useful
- sticky headers for long tables
- clear row selection
- bulk actions only when selected items exist

Avoid:
- decorative card conversion of data on mobile if it destroys comparability

---

## 52. Cards

Use cards for:
- discrete objects
- selectable items
- previews
- grouped summary modules

Do not use cards as the default unit of all page content.

Card hierarchy can be expressed by:
- spacing
- typography
- surface
- border
- image
- action placement

Not every card needs all five.

---

## 53. Modals, Dialogs, Drawers

### Modal
Use for focused interruptions or short contained tasks.

### Drawer
Use when preserving context is important and lateral/edge entry makes sense.

### Page
Use for complex workflows, long forms, or deep navigation.

Avoid:
- modal inside modal
- drawer inside drawer
- giant scrollable modal for an entire application
- confirmation modal for every harmless action

---

## 54. Tooltips

Use tooltips for:
- unfamiliar icons
- short secondary explanation

Do not use tooltips for:
- essential instructions
- large bodies of content
- mobile-only critical information

---

## 55. Accordions

Good for:
- optional details
- FAQs
- repeated expandable groups

Bad for:
- hiding primary content
- avoiding proper information architecture
- forcing users to open every section to compare items

---

## 56. Tabs

Use when:
- views are peers
- switching is fast
- users benefit from maintaining context

Avoid:
- more tabs than fit naturally
- tabs for sequential steps
- nested tabs unless the product truly requires them

---

## 57. Carousels

Use only if horizontal sequence is meaningful.

Avoid:
- hiding core value propositions
- auto-rotating testimonials
- desktop carousels that could simply be a better grid
- tiny mobile cards requiring precision swiping

---

## 58. Pagination vs Infinite Scroll vs Load More

### Pagination
Best when users need orientation, revisiting, stable locations.

### Infinite scroll
Best for exploratory feeds.

### Load more
Good compromise when preserving page context matters.

Do not choose based on trend.

---

## 59. Empty States

An empty state should answer:

1. what is empty?
2. why might it be empty?
3. what can the user do next?

Avoid giant generic illustrations for every empty state.

---

## 60. Loading States

Use:
- instant optimistic feedback when safe
- skeletons when layout is predictable
- spinners for indeterminate localized actions
- progress indicators for measurable long tasks

Avoid:
- skeletons for content that appears nearly instantly
- full-screen loaders for small component updates
- fake progress percentages

---

## 61. Toasts & Notifications

Use toast for:
- transient confirmation
- non-blocking status

Do not use toast for:
- critical errors requiring action
- information users must remember
- long text

---

## 62. Error States

Error UI should provide:
- what happened
- impact
- recovery action
- retry where possible
- preserved work where possible

Do not blame the user.

---

## 63. Onboarding

Good onboarding:
- gets users to value quickly
- asks only necessary information
- allows skipping when appropriate
- teaches in context
- shows progress for multi-step flows

Avoid:
- five-slide generic product tours
- feature dumping before user intent is known
- modal tours pointing at every button

---

## 64. Authentication

Design for:
- sign in
- sign up
- password reset
- email verification
- SSO
- passkeys if supported
- MFA if required
- lockout/error states

Do not make auth screens visually extravagant at the expense of clarity.

---

## 65. Dashboard Design

Dashboards should answer:
- what changed?
- what needs attention?
- what action should happen next?

Do not fill the first screen with:
- four identical metric cards
- fake charts
- decorative graphs
- random activity feed

Use visualization only when the data relationship requires it.

---

## 66. Ecommerce Patterns

For ecommerce, prioritize:

- product clarity
- strong imagery
- price
- variants
- availability
- shipping/returns
- trust
- add-to-cart clarity
- cart state
- checkout progress

Avoid:
- hiding price
- misleading scarcity
- preselected upsells
- dark patterns
- overdecorated product cards

---

## 67. Pricing Pages

Pricing should clarify:

- who each tier is for
- price cadence
- included limits
- meaningful differentiators
- taxes/fees where relevant
- trial/cancellation facts

Avoid:
- highlighting a plan only because templates do
- “Most Popular” without a business reason
- giant checklists of identical features
- hidden restrictions

---

## 68. Content / Editorial Pages

Prioritize:

- readable measure
- line height
- heading rhythm
- anchors for long content
- meaningful captions
- quality image crops
- citation/source clarity where appropriate

Avoid:
- cardifying every paragraph
- huge full-width text blocks
- excessive sticky sidebars

---

## 69. Mobile Ergonomics

### Thumb reach
Primary mobile controls should consider natural thumb reach, especially for frequent actions.

### Touch targets
Aim for comfortable targets; WCAG 2.2 includes a minimum target-size criterion with exceptions. Do not create tiny icon-only controls.

### Mobile rules

- Keep primary action reachable.
- Avoid top-heavy forms with important buttons far away.
- Use sticky bottom actions only when they do not obscure content.
- Avoid hover-dependent behavior.
- Avoid oversized fixed headers.
- Avoid nested scrolling.
- Avoid horizontal swipe conflicts.
- Respect safe areas on modern devices.

---

## 70. Desktop Ergonomics

- Do not stretch content infinitely on ultrawide monitors.
- Keep reading widths constrained.
- Use wider space for data, image galleries, editors, and complex work surfaces.
- Avoid mobile-inspired giant controls in dense desktop productivity tools.
- Support keyboard shortcuts only where they provide meaningful efficiency.

---

## 71. Content Density

Choose density by product type:

### Spacious
Brand marketing, luxury, editorial.

### Moderate
General SaaS/product interfaces.

### Dense
Admin, analytics, trading, operations tools.

Do not apply luxury whitespace to an operational dashboard.
Do not apply dense enterprise tables to a premium marketing site.

---

## 72. Progressive Disclosure

Show:
- what is needed now

Reveal:
- advanced options
- rare controls
- secondary details

But do not hide information users need for the primary decision.

---

## 73. Recognition Over Recall

Prefer:
- visible options
- recent items
- contextual labels
- examples
- presets

Avoid requiring users to remember:
- IDs
- hidden rules
- previous page details
- obscure command names

---

## 74. Affordance & Signifiers

Clickable things should look clickable.

Do not:
- make static cards look interactive
- make buttons look like body text
- use underlines inconsistently
- rely on hover alone
- remove standard control cues purely for aesthetics

---

## 75. Consistency vs Uniformity

Consistency means:
- same concept → similar representation
- same action → similar behavior

Uniformity means:
- everything looks the same

A good system is consistent without becoming monotonous.

---

## 76. Error Prevention

Prefer:
- constrained choices
- appropriate defaults
- previews
- confirmation only for destructive/high-cost actions
- undo where possible

Avoid:
- asking “Are you sure?” for every action
- letting invalid states accumulate until final submit

---

## 77. Defaults

Good defaults:
- reflect common user intent
- are safe
- are reversible
- do not manipulate

Never preselect:
- paid upgrades
- marketing consent
- destructive options
- privacy-reducing choices without valid reason

---

## 78. UX Writing

Use:

- specific verbs
- concise labels
- human error messages
- concrete outcomes
- consistent terminology

Prefer:
- “Save changes”
- “Send invoice”
- “Delete project”

Over:
- “Continue”
- “Proceed”
- “Submit”
when a more specific verb exists.

---

## 79. Microcopy

Good microcopy reduces uncertainty.

Examples of useful microcopy:
- password requirements
- delivery estimate
- what happens after form submission
- why information is requested

Avoid:
- jokes during serious errors
- overfriendly filler
- generic motivational copy

---

## 80. Iconography System

Define:

- one icon family
- standard sizes
- stroke weight
- optical alignment
- filled vs outline policy
- semantic mappings

Avoid:
- mixing Lucide + Heroicons + Font Awesome styles
- decorative icons on every card
- icon-only controls when labels would be clearer

---

## 81. Illustration System

If using illustration, define:

- line weight
- perspective
- color palette
- shading
- character style
- background behavior
- crop behavior

Do not combine:
- 3D clay
- flat vector
- photorealistic AI art
- outline icons

unless intentionally art-directed.

---

## 82. Photography System

Define:

- subject matter
- lighting
- crop
- focal depth
- color treatment
- aspect ratios
- people/product balance
- authenticity level

Real brand photography generally beats generic stock imagery.

---

## 83. Radius System

Use a small set:

```text
0
4
8
12
16
24
9999 (only when truly pill/circular)
```

Do not use every radius.

Match radius to:
- brand personality
- component scale
- interaction type

---

## 84. Shadow / Elevation System

Use elevation sparingly.

Example:

```text
0 — flat
1 — subtle raised
2 — floating overlay
3 — modal/critical overlay
```

Avoid:
- `shadow-xl` on ordinary cards
- colored glows as default elevation
- shadows on dark surfaces without careful tuning

---

## 85. Border System

Borders should communicate:
- separation
- boundary
- focus
- state

Avoid:
- borders around everything
- double separation via border + shadow + tinted fill everywhere

---

## 86. Depth

Depth can come from:
- overlap
- scale
- blur
- shadow
- contrast
- perspective
- motion

Use one or two methods, not all simultaneously.

---

## 87. Design Tokens — Full Architecture

Token layers:

### Primitive
Raw values:
- blue-500
- gray-900
- 16px
- 12px radius

### Semantic
Meaning:
- bg-primary
- text-secondary
- border-subtle
- action-primary

### Component
Specific:
- button-primary-bg
- input-border-focus
- card-radius

Prefer semantic tokens for product code.

---

## 88. Component API Design

A good component API:

- expresses intent
- avoids enormous boolean prop sets
- supports composition
- has predictable variants
- does not leak styling internals unnecessarily
- preserves accessibility

Avoid:

```tsx
<Card
  blue
  rounded
  glow
  elevated
  compact
  hoverLift
  hasBorder
/>
```

Prefer meaningful variants.

---

## 89. Design Pattern Selection

Before using any pattern, ask:

1. What user problem does it solve?
2. What content shape does it fit?
3. Is it familiar to this audience?
4. Does it work on mobile?
5. Does it remain accessible?
6. Is there a simpler pattern?
7. Does the existing product already have a pattern for this?

---

## 90. Common UI Pattern Library

The AI should be familiar with and choose among:

### Navigation
- top nav
- sidebar
- breadcrumbs
- tabs
- segmented control
- bottom nav
- pagination
- stepper
- tree navigation

### Content
- list
- table
- cards
- description list
- timeline
- feed
- gallery
- masonry
- comparison matrix
- stats panel
- master/detail

### Input
- text field
- textarea
- checkbox
- radio
- switch
- select
- combobox
- autocomplete
- slider
- date picker
- time picker
- file upload
- rich text
- code editor
- OTP
- search
- filter builder

### Feedback
- inline validation
- status message
- toast
- banner
- alert
- progress bar
- spinner
- skeleton
- empty state
- success state

### Overlay
- tooltip
- popover
- dropdown
- context menu
- modal
- drawer
- command palette

### Commerce
- product grid
- product detail
- cart
- mini-cart
- checkout
- order summary
- subscription chooser
- pricing comparison

### Product
- onboarding
- settings
- profile
- activity feed
- notifications
- audit log
- dashboard
- data explorer
- kanban
- calendar
- command menu

---

## 91. Design Critique Framework

Critique in this order:

### 1. Function
Does it solve the correct problem?

### 2. Information architecture
Is information grouped and labeled correctly?

### 3. Hierarchy
Can users find the important thing quickly?

### 4. Interaction
Are controls predictable and complete?

### 5. Accessibility
Can diverse users operate it?

### 6. Responsive behavior
Does it recompose well?

### 7. Visual system
Are typography, color, shape, and spacing coherent?

### 8. Brand specificity
Does it feel specific?

### 9. Polish
Are micro-details aligned?

Do not begin critique with shadows and border radii.

---

## 92. UI Quality Checklist

Before completion, verify:

- [ ] Clear primary action
- [ ] Clear page title/purpose
- [ ] Logical heading hierarchy
- [ ] Consistent spacing scale
- [ ] Consistent type scale
- [ ] Consistent radius system
- [ ] Consistent icon family
- [ ] Consistent control heights
- [ ] Correct hover/focus/active/disabled states
- [ ] Mobile composition reviewed
- [ ] Long text reviewed
- [ ] Empty state reviewed
- [ ] Loading state reviewed
- [ ] Error state reviewed
- [ ] Color contrast reviewed
- [ ] Keyboard navigation reviewed
- [ ] Reduced motion reviewed
- [ ] No invented trust claims
- [ ] No unnecessary library
- [ ] No generic AI gradients/glows
- [ ] No repeated template sections
- [ ] No accidental cardification
- [ ] No unnecessary animation
- [ ] Brand assets are used intentionally

---

## 93. UX Quality Checklist

- [ ] User goal is known
- [ ] Primary task is obvious
- [ ] Navigation labels are understandable
- [ ] Choices are not unnecessarily numerous
- [ ] Required information is visible
- [ ] Advanced complexity is progressively disclosed
- [ ] Error prevention exists
- [ ] Recovery exists
- [ ] Feedback is timely
- [ ] Defaults are safe
- [ ] Destructive actions are clear
- [ ] Forms ask only necessary information
- [ ] Data is not lost on recoverable errors
- [ ] Important actions are reachable on mobile
- [ ] Familiar conventions are retained unless improvement is justified
- [ ] No dark patterns

---

## 94. Dark Pattern Ban

Never implement manipulative UX such as:

- disguised ads
- forced continuity
- hidden unsubscribe
- confirmshaming
- roach motel flows
- preselected paid upgrades
- misleading scarcity
- fake countdowns
- trick questions
- hidden fees
- obstruction
- privacy zuckering
- bait-and-switch
- accidental consent

---

## 95. Brand Extraction Framework

When the user supplies a logo/site/reference, extract:

### Shape
- sharp vs rounded
- geometric vs organic
- symmetric vs asymmetric

### Color
- dominant hue
- accent hue
- saturation
- contrast level

### Typography
- serif/sans/display
- formal/informal
- narrow/wide
- heavy/light

### Imagery
- photography
- illustration
- texture
- product imagery

### Voice
- technical
- playful
- premium
- direct
- local
- corporate

Use these cues to inform tokens and composition.

---

## 96. Design Direction Archetypes

Use as thinking aids, not templates.

### Editorial
Strong typography, asymmetry, restrained UI chrome.

### Swiss / International
Grid clarity, typography, high discipline.

### Minimal luxury
Space, material detail, restrained color, premium imagery.

### Technical / industrial
Dense information, structured grids, precise type, utilitarian details.

### Friendly consumer
Warm color, approachable type, softer geometry.

### Bold expressive
Large display type, strong color, intentional visual interruptions.

### Data/productivity
Dense hierarchy, functional controls, strong states.

### Local service
Trust, photos, contact clarity, readable service structure.

### Ecommerce
Product-first imagery, clear merchandising, predictable purchase flows.

---

## 97. Design Trend Firewall

A trend may be used only when it fits the brand.

High-risk trends:

- glassmorphism
- neumorphism
- neo-brutalism
- Bento grids
- mesh gradients
- aurora gradients
- giant typography
- kinetic typography
- infinite marquees
- 3D Spline scenes
- scroll-jacking
- floating dock navigation
- gradient borders
- glow cursors
- magnetic buttons
- text scramble
- noise overlays
- grain everywhere
- frosted navbars
- pseudo-editorial grids

Never add these simply to make the design feel “2026.”

---

## 98. AI Design Failure Modes

### Template convergence
Different brands receive the same structure.

### Effect compensation
Weak hierarchy is hidden behind glow, blur, motion, or 3D.

### Cardification
Every content group becomes a rounded rectangle.

### Library aesthetic leakage
The UI looks like the chosen component library's docs.

### Demo-copy contamination
Generated labels imitate generic SaaS demos.

### Decorative icon saturation
Every text block gets an icon.

### Uniform section rhythm
Every section has the same padding, heading structure, and grid.

### Fake complexity
Dashboards include meaningless charts/metrics.

### Fake social proof
Trust is invented to fill layout.

### Mobile collapse
Desktop is merely stacked.

### Over-modernization
Existing brand character is erased.

---

## 99. Font Decision Matrix

| Brand character | Good directions | Avoid by default |
|---|---|---|
| Corporate / enterprise | neutral grotesk, humanist sans | playful display |
| Editorial / premium | serif + restrained sans | generic startup sans-only |
| Technical / developer | grotesk + mono utility | decorative serif for core UI |
| Friendly consumer | humanist/geometric sans | severe condensed display |
| Luxury | refined serif, elegant grotesk | bubbly geometric UI font |
| Industrial | sturdy grotesk/slab/condensed accents | overly soft rounded fonts |
| Youthful | expressive sans/display accents | formal old-style serif-only |
| Healthcare/public service | highly readable humanist sans | low-legibility display faces |
| Finance | restrained serif/sans, tabular numerals | playful novelty fonts |

Always verify:
- language glyph coverage
- numeral quality
- punctuation
- variable axes
- licensing
- loading cost

---

## 100. Layout Density Matrix

| Context | Density | Typical behavior |
|---|---|---|
| Luxury marketing | low | large imagery, restrained actions |
| General marketing | medium-low | clear sections, moderate whitespace |
| SaaS app | medium | compact controls, clear groups |
| CRM/admin | medium-high | tables, filters, dense navigation |
| Trading/ops | high | data priority, tight spacing |
| Editorial article | medium-low | reading-first measure |
| Ecommerce category | medium | scan-heavy product grids |

---

## 101. Interaction Priority Rules

Use this hierarchy:

1. Primary action
2. Secondary action
3. Navigation
4. Supporting actions
5. Destructive/rare actions
6. Advanced options

The visual hierarchy should roughly match action importance.

---

## 102. Component Ownership Rule

When using shadcn or source registries:

- copy/source-own the component
- remove demo-specific styling
- map to project tokens
- simplify props
- remove unused variants
- normalize accessibility
- normalize motion
- normalize iconography

Do not treat registry output as finished design.

---

## 103. Existing Website Improvement Rules

When enhancing an existing website, prioritize changes in this order:

1. broken behavior
2. accessibility blockers
3. mobile layout
4. information hierarchy
5. content clarity
6. typography
7. spacing
8. component consistency
9. imagery
10. visual polish
11. motion/effects

This prevents AI from spending effort on gradients while major UX problems remain.

---

## 104. New Website Build Rules

Before coding:

1. define pages
2. define user goals
3. define CTAs
4. define content hierarchy
5. define brand direction
6. define tokens
7. define primitives
8. prototype key section
9. validate responsive behavior
10. expand

Do not begin by searching for a fancy hero component.

---

## 105. Design System Deliverables

A mature design system may contain:

- foundations
- color tokens
- typography
- spacing
- grid
- radii
- borders
- shadows
- motion
- iconography
- imagery
- accessibility
- components
- component variants
- states
- patterns
- content guidelines
- responsive behavior
- contribution rules
- changelog
- Storybook/docs
- visual regression tests

Not every small website needs every deliverable.

---

## 106. UI Pattern Decision Examples

### Need to show six services
Possible choices:
- editorial list
- two-column description grid
- icon list
- cards
- image-led tiles
- accordion

Do not automatically choose six equal cards.

### Need to show process
Possible:
- numbered steps
- timeline
- annotated diagram
- narrative scrollytelling
- checklist

### Need to show social proof
Possible:
- real logos
- real quotes
- case-study metrics
- review-source embed
- client list

Never fabricate.

### Need to show product features
Possible:
- annotated screenshot
- interactive demo
- comparison matrix
- feature list
- short cards

Use the content shape.

---

## 107. Accessibility Design Tokens

Consider tokens for:

```text
focus-ring-width
focus-ring-offset
focus-ring-color
disabled-opacity
min-hit-area
text-contrast
border-contrast
motion-duration-reduced
```

Accessibility should be systemic, not patched component-by-component.

---

## 108. Motion Tokens

Define:

```text
duration-instant
duration-fast
duration-normal
duration-slow

easing-standard
easing-enter
easing-exit
easing-emphasized
```

Do not assign a different arbitrary duration to every component.

---

## 109. Z-Index Scale

Define a small predictable scale:

```text
base
sticky
dropdown
popover
overlay
modal
toast
```

Avoid random values such as `z-[99999]`.

---

## 110. Breakpoint Strategy

Breakpoints should respond to layout failure, not device brands.

Common starting points may be:

```text
sm  640
md  768
lg  1024
xl  1280
2xl 1536
```

But add or change breakpoints only when content needs them.

---

## 111. Container Strategy

Define:

- page gutter
- max content width
- reading width
- wide/data width
- full-bleed behavior

Do not use one max-width for every content type.

---

## 112. Image Aspect-Ratio Strategy

Standardize only where consistency helps.

Examples:
- avatar 1:1
- landscape content 4:3
- editorial 3:2
- video 16:9
- portrait 4:5

Do not crop all assets into one aspect ratio if it harms content.

---

## 113. Localization & Internationalization Design

Test:

- 30–100% text expansion
- RTL where relevant
- long names
- currency formats
- dates
- pluralization
- decimal separators
- translated navigation

Avoid fixed-width buttons that break with translation.

---

## 114. Content Stress Testing

Test components with:

- 1 item
- 2 items
- 3 items
- 7+ items
- missing image
- extremely long title
- extremely short title
- long URL
- large number
- negative number
- empty description
- localization expansion

---

## 115. Design QA at Multiple Zoom Levels

Inspect at:

- 100%
- 125%
- 150%
- 200%

Verify:
- no clipped text
- no lost controls
- no overlapping sticky UI
- no horizontal scrolling for ordinary content

---

## 116. Performance vs Visual Quality

A visual effect must earn its cost.

For any large dependency/effect ask:

- Is it above the fold?
- Does it improve comprehension or brand?
- Can CSS do it?
- Can static media do it?
- Can it lazy-load?
- Does it hurt low-end mobile?
- Is it still useful with reduced motion?

---

## 117. Design Debt Rules

When modifying existing systems:

- do not add a new radius just for one component
- do not add a new font weight without reason
- do not add another icon family
- do not add arbitrary spacing values
- do not duplicate primitives
- deprecate old tokens deliberately
- document migrations

---

## 118. Pattern Consistency Audit

Search the repository for:

- button variants
- input variants
- card shells
- modal/dialog implementations
- toast systems
- icons
- spacing values
- colors
- font sizes
- radii
- shadows
- breakpoints
- z-index values

Normalize before introducing more.

---

## 119. Human Craft Signals

High-quality interfaces often contain subtle craft:

- optical alignment
- deliberate text wrapping
- meaningful asymmetric balance
- cropped imagery that respects the subject
- purposeful line lengths
- balanced headline rag
- careful numerals
- subtle state transitions
- context-aware spacing
- consistent icon optical sizes
- designed empty/error states
- clear microcopy

These are more valuable than trendy effects.

---

## 120. Final Senior Designer Gate

Before shipping, the AI must be able to explain:

### Brand
Why does this look like this brand?

### Content
Why is the information arranged this way?

### Interaction
Why were these controls/patterns chosen?

### Color
Why are these colors assigned these roles?

### Typography
Why do these font choices fit the brand and reading context?

### Spacing
Why is the page dense/spacious where it is?

### Motion
What does each animation communicate?

### Accessibility
How can keyboard, touch, zoom, reduced-motion, and assistive-tech users operate it?

### Performance
Which visual costs were accepted and why?

### Anti-slop
Which obvious AI clichés were intentionally removed?

If the AI cannot answer these questions, the design is not finished.

---

# PART III — MANDATORY AGENT WORKFLOW

## 121. When the user says “make it better”

The AI must NOT immediately:

- add gradients
- add Bento cards
- add animations
- add glassmorphism
- change fonts
- install shadcn
- rewrite all content

It must first identify:

```text
1. UX problem
2. hierarchy problem
3. responsive problem
4. accessibility problem
5. consistency problem
6. brand problem
7. visual polish opportunity
```

Then solve in that order.

---

## 122. When the user provides a logo

The AI should infer:

- geometry
- color
- weight
- personality
- potential motif
- contrast behavior
- whether sharp/rounded components fit
- whether the logo implies a restrained or expressive interface

But should not derive the whole website from the logo alone if other brand material exists.

---

## 123. When the user provides a reference website/image

Extract:

- hierarchy
- density
- grid
- typography style
- color behavior
- image treatment
- motion behavior
- interaction conventions
- signature motif

Do not copy:
- trademarked assets
- brand-specific illustrations
- exact unique compositions where inappropriate

Translate principles, not identity.

---

## 124. When choosing a library

The AI must return internally:

```text
Need:
Existing option:
Native option:
Candidate library:
Why candidate is better:
Bundle/maintenance cost:
Visual-system compatibility:
Accessibility implications:
Decision:
```

---

## 125. When designing a component

Define:

```text
Purpose
Content
Variants
Sizes
States
Keyboard behavior
Screen-reader behavior
Responsive behavior
Tokens used
Dependencies
Edge cases
```

Then code.

---

## 126. When designing a page

Define:

```text
Primary goal
Secondary goals
Audience
Entry context
Primary CTA
Information hierarchy
Sections required
Sections NOT required
Brand cues
Responsive strategy
Interaction strategy
Performance budget
Accessibility risks
AI-slop risks
```

---

## 127. Absolute Anti-Slop Rule

If an AI proposes a visual pattern because:

- “it looks modern”
- “it looks premium”
- “it adds visual interest”
- “it makes the section pop”
- “it feels dynamic”
- “it is popular”
- “it is trendy”

that is **not enough justification**.

The justification must connect to:

- brand
- content
- user task
- hierarchy
- interaction
- storytelling
- accessibility
- data
- product behavior

---

## 128. Final Instruction

**Use this file as a design constitution, not a template.**

A great human-designed interface may break many heuristics intentionally.

The AI's job is not to obey every heuristic mechanically.

The AI's job is to:
1. understand the problem,
2. understand the brand,
3. understand the user,
4. understand the existing system,
5. choose the right pattern,
6. avoid model-default aesthetics,
7. implement with high craft,
8. test the actual result.

**Specificity beats trendiness.  
Clarity beats decoration.  
Systems beat randomness.  
Craft beats effects.  
User goals beat component demos.  
Brand truth beats AI aesthetics.**
