# SMIC360 — 200 UI-Only Improvement Suggestions

Detected brand: **SMIC360 Limited** — multi-sector (Strategic Marketing & Advertising, Real Estate Development / Phoenix Enclave, Precision Procurement). HQ Accra, Ghana. Tagline: "Building Foundations. Branding Futures. Connecting Markets." Stack: Next.js 15 + React 19 + Tailwind 3.4 + TypeScript. Default dark navy theme with gold/cyan accents; optional light theme.

Sources applied: `ui-ux-pro-max` (priority order: Accessibility → Touch/Interaction → Performance → Style → Layout/Responsive → Typography/Color → Animation → Forms/Feedback → Navigation → Charts) and `high-end-visual-design` (font bans, double-bezel cards, button-in-button CTAs, custom easing, z-index discipline, GPU-safe motion).

Legend — Priority: **P1** critical, **P2** high, **P3** medium, **P4** low.

---

## 1. Brand & Design Tokens (12)

1. **Consolidate duplicate gold tokens** — `--gold`, `--gold-d`, `--gold-l` overlap with `--blue`, `--blue-d`, `--blue-l` in `src/styles/tailwind.css`. Merge into one semantic gold token set. P2
2. **Add semantic color tokens** — introduce `--color-text`, `--color-surface`, `--color-border`, `--color-accent` so components never use raw hex. P2
3. **Define spacing scale tokens** — add `--space-1..--space-12` (4/8/12/16/24/32/48/64/96) and replace ad-hoc px. P3
4. **Define radius tokens consistently** — `--r`, `--r-lg`, `--r-xl` exist but many components hardcode 9/10/12/14/20; unify. P3
5. **Add shadow tokens for dark mode** — `--sh*` are light-tuned; add `--sh-dark*` for `[data-theme]` surfaces. P3
6. **Add z-index scale** — replace arbitrary `z-50`, `z-200`, `z-300`, `z-500`, `z-999999` with named layers (base/nav/modal/overlay/toast). P2
7. **Add motion tokens** — `--dur-fast 150ms`, `--dur-base 250ms`, `--dur-slow 400ms`, `--ease-standard`, `--ease-emphasized`. P3
8. **Document brand usage** — add a `BRAND.md` listing logo clearspace, min sizes, color do/don't. P4
9. **Replace Playfair Display usage** — skill bans generic serifs; keep only for hero accent word; document. P4
10. **Add focus-ring token** — `--focus-ring: 0 0 0 3px rgba(255,193,7,0.45)` and apply globally. P1
11. **Add reduced-motion token** — `@media (prefers-reduced-motion: reduce)` resets all animation durations to 0.01ms. P1
12. **Move inline `<style>` blocks** — page-level `<style>` tags in `src/app/page.tsx` into `tailwind.css` for caching. P3

## 2. Typography (17)

13. **Set body base to 16px** — already 16px; verify no component drops below 12px body text. P1
14. **Enforce line-height 1.5+** on body copy; many `line-height:1.02/1.06` on large headings is fine, but small text uses 1.4. P2
15. **Replace Oswald for long-form** — Oswald is condensed; use Outfit for paragraphs > 2 lines. P3
16. **Add `font-variant-numeric: tabular-nums`** on counters/stats (`AnimCounter`, stats ribbon). P3
17. **Use `text-wrap: balance`** on all H1/H2 headings to avoid orphans. P3
18. **Use `text-wrap: pretty`** on paragraph blocks. P4
19. **Clamp hero title** — `clamp(36px,5.5vw,70px)` may overflow on 320px; test and adjust min to 28px. P2
20. **Add `letter-spacing` scale** — replace scattered 0.2/0.3/0.4/0.5/1.2/1.5/1.8/2.2/2.5. P4
21. **Ensure minimum 12px** on topbar items, badges, captions (currently 10/10.5/11). P2
22. **Add `font-display: swap`** — already via Google Fonts URL; verify no FOIT. P4
23. **Preload critical fonts** — add `<link rel="preload">` for Oswald/Outfit woff2 in `layout.tsx`. P3
24. **Normalize heading hierarchy** — pages jump H1→H3 in places; audit `src/app/*`. P2
25. **Add `hyphens: auto`** for long words in narrow columns. P4
26. **Right-align numeric columns** in comparison table. P4
27. **Add `font-feature-settings: "kern","liga"`** globally. P4
28. **Reduce uppercase letter-spacing** on eyebrow tags from 2.5px to 1.5px for readability. P4
29. **Add `max-width: 65ch`** on long-form paragraphs (about, blog). P3

## 3. Color & Contrast (17)

30. **Audit gold-on-navy contrast** — `#FFC107` on `#071628` passes; but `#D4A017` on white may fail for small text. Verify 4.5:1. P1
31. **Fix muted text contrast** — `--muted #5a7186` on white = ~4.6:1, borderline; darken to `#4a6075`. P1
32. **Fix light-theme text** — `[data-theme="light"]` sets `--text-primary` but components use `--text`/`--muted`; align. P1
33. **Add dark-mode contrast pass** — `--muted #7a99b8` on `#060e1c` ≈ 4.4:1; darken slightly. P2
34. **Replace gray-on-gray** — `rgba(255,255,255,0.35/0.38/0.52)` text on dark bg often < 4.5:1. P1
35. **Add semantic status colors** — success/warning/error/info tokens instead of hardcoded `#16a34a`, `#dc2626`, `#ea580c`. P2
36. **Standardize badge colors** — `prop-status` uses rgba; convert to tokens. P3
37. **Add `color-scheme: dark light`** meta for native form controls. P3
38. **Fix selection color** — `::selection` gold 22% opacity may be low contrast on dark; verify. P4
39. **Ensure link distinguishability** — links rely on color only; add underline on hover/focus. P2
40. **Add high-contrast focus** — focus ring must be visible on both gold and navy backgrounds. P1
41. **Avoid color-only meaning** in charts (real estate stats) — add patterns/icons. P2
42. **Add `prefers-color-scheme`** default instead of only localStorage. P3
43. **Fix hero overlay gradient** — text over image relies on gradient; ensure 4.5:1 at all breakpoints. P2
44. **Add color-blind safe palette** — cyan vs gold distinguishable; verify deuteranopia. P4
45. **Document contrast pairs** in design tokens file. P4
46. **Fix disabled button contrast** — ensure disabled states still ≥ 3:1. P3

## 4. Accessibility (24)

47. **Add skip-to-content link** at top of `layout.tsx`. P1
48. **Add `lang="en"`** already present; add `dir` if RTL ever needed. P4
49. **All icon-only buttons need `aria-label`** — hamburger, close, social icons, chat toggle. P1
50. **Add `aria-expanded`** to dropdown/hamburger/mobile menu triggers. P1
51. **Add `aria-haspopup`** on nav items with dropdowns. P2
52. **Keyboard navigation for dropdowns** — currently hover-only; add focus-within. P1
53. **Trap focus in modals** — `BookingModal`, `TeamModal`, `ChatPanel`. P1
54. **Return focus on modal close** to triggering element. P2
55. **ESC closes modals** — verify BookingModal/TeamModal/ChatPanel handle Escape. P1
56. **Add `role="dialog"` + `aria-modal="true"` + `aria-labelledby`** to modals. P1
57. **Form labels must be visible** — check placeholder-only fields in contact/booking. P1
58. **Associate errors with fields** via `aria-describedby` + `aria-invalid`. P1
59. **Add `aria-live="polite"`** on form success/error messages. P2
60. **Add `aria-current="page"`** on active nav link. P2
61. **Marquee must pause** — clients/cases marquee pauses on hover; also pause on focus and respect reduced-motion. P2
62. **Add alt text** to all images; some use generic alt ("SMIC360 team meeting"). P1
63. **Decorative images use `alt=""`** and `aria-hidden`. P2
64. **Add `aria-hidden`** to emoji icons. P1
65. **Ensure focus not obscured** by sticky navbar (scroll-padding-top 80px already). P2
66. **Add visible focus ring** on all interactive elements (currently many `outline:none` implied). P1
67. **Keyboard support for process-step accordion** — currently click-only; add Enter/Space. P2
68. **Add `aria-selected`** on active process step. P3
69. **Screen-reader text for icon-only social links** in footer/topbar. P2
70. **Add `role="status"`** on loader/spinner. P3

## 5. Icons & Imagery (12)

71. **Replace all emoji icons with SVG** (heroicons/lucide already installed) per skill ban. P1
72. **Use consistent icon stroke width** (1.5px) across UI. P3
73. **Add `width`/`height`** to all `<img>` to prevent CLS. P1
74. **Use `next/image`** instead of raw `<img>` for optimization (currently many raw img). P2
75. **Add `loading="lazy"`** to below-fold images. P2
76. **Add `decoding="async"`** to images. P3
77. **Provide WebP/AVIF** — Cloudinary supports `f_auto`; use `f_auto,q_auto`. P2
78. **Add responsive `srcset`/`sizes`** for hero/property images. P3
79. **Fix client logo sizing** — 90px height inconsistent; normalize to 40px height. P3
80. **Add `object-fit: cover`** consistently; some images stretch. P3
81. **Add image fallback** (onError placeholder) for broken Cloudinary URLs. P3
82. **Add `alt` to logo images** in navbar/footer. P2

## 6. Layout & Responsive (20)

83. **Mobile-first breakpoints** — many styles desktop-first; convert `@media(max-width:768px)` to min-width. P2
84. **Fix horizontal scroll** — `overflow-x: hidden` on body masks issues; audit for overflow. P2
85. **Use `min-h-[100dvh]`** instead of `min-height: 580px`/`100vh` for hero (iOS Safari). P2
86. **Add container queries** for card components instead of viewport breakpoints. P4
87. **Fix grid collapse** — `ribbon-grid`, `prop-grid`, `cap-grid`, `proj-grid`, `team-grid` collapse at 768px; add intermediate 1024px 2-col. P2
88. **Fix about-grid** — 1fr 1fr → stack at 900px with image on top. P2
89. **Fix feat-grid** — same as above. P2
90. **Fix hero content grid** — `1fr 360px` collapses awkwardly; stack below 900px. P2
91. **Fix process-grid** — already collapses; verify gap. P3
92. **Add safe-area insets** for mobile (notch) on topbar/navbar. P3
93. **Fix topbar wrapping** — `flex-wrap: wrap` causes jump; hide less-critical items on mobile. P3
94. **Fix footer columns** — verify 4→2→1 collapse. P3
95. **Fix comparison table** — horizontal scroll on mobile; convert to stacked cards below 640px. P2
96. **Fix property specs row** — `gap:16px` may overflow on 320px; wrap. P3
97. **Fix modal padding** — `20px 16px` too tight on small screens; use 16px. P3
98. **Fix chat panel width** — ensure not wider than viewport on mobile. P2
99. **Fix booking modal** — maxWidth 620 may exceed 320 viewport minus padding. P3
100. **Add `viewport-fit=cover`** for full-bleed mobile. P4
101. **Fix stats ribbon** — 4 cols → 2 cols → 1 col; verify. P3
102. **Add `max-width: 100%`** to all flex children to prevent overflow. P3

## 7. Navigation (12)

103. **Make navbar a floating glass pill** per high-end skill (detached, rounded-full) instead of full-width sticky bar. P3
104. **Add hamburger morph to X** — currently spans don't animate to X. P2
105. **Add staggered link reveal** in mobile menu (translate-y + opacity with delays). P3
106. **Add backdrop-blur** to mobile menu overlay. P3
107. **Add active state** styling on current route link. P2
108. **Add breadcrumbs** on deep pages (solutions/*). P3
109. **Add deep links** for modal states (query params). P4
110. **Fix back behavior** — modals should close on browser back. P3
111. **Add bottom nav** for mobile (≤5 items) as alternative to hamburger. P4
112. **Add search** in navbar (optional). P4
113. **Fix dropdown hover gap** — `top: calc(100%+6px)` creates dead zone; reduce to 2px or add padding. P2
114. **Add keyboard focus-within** to show dropdown. P1

## 8. Buttons & CTAs (12)

115. **Add button-in-button trailing icon** pattern (nested circular icon) on primary CTAs. P3
116. **Add magnetic hover** (scale + icon translate) on primary buttons. P3
117. **Ensure min 44×44 touch target** on all buttons/links (topbar socials 23px too small). P1
118. **Add `:focus-visible`** styles distinct from `:hover`. P1
119. **Add loading state** with spinner to all submit buttons (consult form has; booking verify). P2
120. **Add disabled state** styling (opacity + cursor + aria-disabled). P2
121. **Add ripple/press feedback** (`active:scale(0.98)`). P3
122. **Fix CTA banner buttons** — "Book A Call" and "Download" need clearer hierarchy. P3
123. **Add icon + text alignment** consistently (gap 8px). P4
124. **Replace gradient shimmer** on btn-primary with subtler effect (accessibility). P4
125. **Add `type="button"`** to non-submit buttons (some missing). P2
126. **Fix nav-book button** contrast on scrolled (navy text on gold ok). P3

## 9. Forms & Inputs (12)

127. **Visible labels above inputs** in BookingModal and contact (check). P1
128. **Inline validation** — show errors next to field, not only top. P2
129. **Add helper text** under inputs (format hints). P3
130. **Add `autocomplete`** attributes (name, email, tel). P2
131. **Add `inputmode`** for numeric/phone fields. P3
132. **Add `aria-required`** and required indicator (*). P2
133. **Fix error color** — use semantic error token, not red only. P3
134. **Add success state** checkmark on valid input. P4
135. **Add character counter** for textarea. P4
136. **Fix form spacing** — consistent 16px vertical gap. P3
137. **Add progressive disclosure** — collapse optional fields. P4
138. **Fix consult email form** — has no validation feedback; add. P2

## 10. Cards & Surfaces (12)

139. **Apply double-bezel (Doppelrand)** nested architecture to premium cards. P3
140. **Replace harsh shadows** (`rgba(0,0,0,0.3)`) with soft diffused shadows. P3
141. **Replace 1px gray borders** with hairline `rgba(0,0,0,0.06)` or remove. P3
142. **Add hover lift** consistently (translateY -4 to -8px) with ease. P3
143. **Add focus state** on cards (outline) for keyboard users. P2
144. **Fix card radius** — mix of 12/14/16/20/24/28; standardize to 16/24. P3
145. **Add image aspect-ratio** to prevent layout shift in cards. P2
146. **Add skeleton loaders** for image-heavy cards. P3
147. **Add empty states** (ProjectSpotlight has one with 🔍; replace with SVG). P3
148. **Add `cursor: pointer`** on clickable cards. P4
149. **Fix card content padding** consistency (20/22/24/28). P3
150. **Add `will-change`** only on animating cards, removed after. P4

## 11. Animation & Motion (12)

151. **Respect `prefers-reduced-motion`** — marquee/grid-drift/glow-breathe should stop. P1
152. **Replace `ease-in-out`/`linear`** transitions with custom cubic-bezier (`0.16,1,0.3,1`). P2
153. **Use transform/opacity only** — audit for width/height/top/left animations. P2
154. **Add IntersectionObserver** for scroll reveals instead of scroll listeners (ScrollReveal). P2
155. **Add staggered entry** (delay 0.1/0.2/0.3) for list items. P3
156. **Add exit animations** faster than enter (exit 150ms, enter 300ms). P3
157. **Fix hero slide transition** — 1.2s opacity may feel slow; reduce to 0.8s. P3
158. **Add `will-change: transform`** only during animation. P4
159. **Pause animations off-screen** using IntersectionObserver. P3
160. **Add spring physics** to modal open (scale 0.95→1). P3
161. **Fix marquee speed** — 32s/62s; verify not too fast for a11y. P3
162. **Add motion-safe variant** for all animated components. P2

## 12. Performance & Loading (12)

163. **Add `loading="lazy"`** to below-fold images (many eager). P2
164. **Add `fetchpriority="high"`** to LCP hero image. P2
165. **Reserve space for images** (aspect-ratio) to avoid CLS < 0.1. P1
166. **Lazy-load below-fold sections** with dynamic import. P3
167. **Code-split heavy components** (ChatPanel, BookingModal). P3
168. **Add `next/font`** instead of Google Fonts link for self-hosting. P3
169. **Optimize Cloudinary URLs** with `f_auto,q_auto,w_`. P2
170. **Add skeleton screens** for data-fetching. P3
171. **Reduce JS bundle** — remove unused rocket.new scripts if not needed. P4
172. **Add `rel="preconnect"`** already; add `dns-prefetch` for Cloudinary. P3
173. **Defer non-critical scripts** (analytics, chat). P3
174. **Add image dimensions** in `clImg` helper. P2

## 13. Dark Mode & Theming (8)

175. **Fix dark-mode contrast** — verify all tokens pass 4.5:1 in midnight theme. P1
176. **Add system preference detection** (`prefers-color-scheme`) as default. P2
177. **Persist theme** already via localStorage; also sync across tabs. P3
178. **Add theme toggle in topbar** (DarkModeToggle exists) — ensure visible. P2
179. **Fix flash of unstyled theme** — inline script in head handles light only; handle dark default. P2
180. **Add `color-scheme` CSS property** on `:root`/`[data-theme]`. P3
181. **Ensure images adapt** (logos) in dark mode (invert if needed). P3
182. **Test all components** in both themes before release. P3

## 14. Modals & Overlays (8)

183. **Add focus trap** in BookingModal, TeamModal, ChatPanel. P1
184. **Add ESC close** to all modals. P1
185. **Add `role="dialog"` + `aria-modal`**. P1
186. **Lock body scroll** without layout shift (padding-right compensation already in TeamModal; apply elsewhere). P2
187. **Add backdrop click-to-close** (already TeamModal; verify BookingModal/ChatPanel). P2
188. **Add animation** (fade + scale) to modal open/close. P3
189. **Fix z-index stacking** — TeamModal 999999 excessive; use scale. P3
190. **Add `aria-labelledby`** pointing to modal title. P2

## 15. Charts & Data Viz (5)

191. **Add legends and tooltips** to any recharts usage. P2
192. **Use accessible color palette** (not color alone). P2
193. **Add `aria-label`** on chart containers. P3
194. **Add keyboard navigation** for interactive charts. P4
195. **Add empty/loading states** for charts. P3

## 16. Footer & Global (5)

196. **Add `aria-label`** to footer social icons. P2
197. **Fix footer link contrast** on dark bg. P2
198. **Add back-to-top button** (with reduced-motion respect). P3
199. **Add skip link target** (`#main`). P1
200. **Add `main` landmark** wrapping page content in `layout.tsx`. P1

---

### Quick wins (do first)
Items: 10, 11, 30, 31, 32, 34, 40, 47, 49, 50, 52, 55, 56, 58, 62, 64, 66, 71, 73, 85, 95, 114, 117, 118, 120, 125, 127, 138, 143, 151, 165, 175, 179, 183, 184, 185, 199, 200.

### Notes
- All suggestions are UI-only (visual, accessibility, interaction, performance of UI). No backend/data changes.
- Apply high-end skill rules: no Inter/Roboto/Arial, no thick-stroke icons, no generic 1px borders/harsh shadows, no edge-to-edge sticky nav, no symmetrical 3-col grids without whitespace, no linear/ease-in-out, no instant state changes.
- Verify each change with `npm run type-check` and `npm run lint`.