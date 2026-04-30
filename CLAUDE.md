@AGENTS.md

# Wetzlar Tattoo Convention — Projektkontext für Claude

## Wer & Warum
Showcase-Projekt für **Optivize** (optivize.de, Wetzlar). Ziel: Die beste deutsche Tattoo-Convention-Website bauen, damit Tattoostudios Optivize als Agentur beauftragen wollen.

**Kunde:** MirisBodyPiercing — Inhaberin Miri, Instagram @mirisbodypiercing  
**Event:** 2. Wetzlar Tattoo Convention, 13. & 14. Februar 2027, Buderus Arena Wetzlar  
**Live-URL:** preview2.optivize.de (FTP-Deploy via FileZilla)

---

## Tech Stack
- **Next.js** App Router, `output: 'export'` (statisches HTML für FTP-Upload)
- **TypeScript** (strict)
- **Tailwind CSS v4** — `@import "tailwindcss"` Syntax, KEIN tailwind.config.js
- **Framer Motion** für React-Animationen
- **GSAP + ScrollTrigger** für Scroll-basierte Animationen (Parallax Hero-Poster)
- **Lenis** für smooth scroll
- **tsParticles** für RosePetals-Partikeleffekt (lazy-loaded, ssr: false)

### ⚠️ Kritischer Tailwind v4 Bug — WICHTIG
**Arbitrary responsive values funktionieren NICHT mit Media Queries in Tailwind v4.**

```
// KAPUTT — generiert KEIN @media, gilt für alle Breakpoints:
md:grid-cols-[1fr_auto]

// FUNKTIONIERT — standard named utilities:
md:flex-row
md:grid-cols-2
```

Deswegen wurde das Hero-Grid von `grid grid-cols-1 md:grid-cols-[1fr_auto]` auf
`flex flex-col md:flex-row` umgestellt. Immer `flex`-basierte Layouts bevorzugen
statt Grid mit arbitrary column values.

---

## Design System

### CSS Custom Properties (globals.css)
```css
--color-bg: #000000
--color-bg-raised: #0a0a0a
--color-bg-card: #111111
--color-border: #1a1a1a
--color-accent: #c41e3a        /* Rot — Haupt-Akzentfarbe */
--color-text: #f0ece4
--color-text-muted: #6b6560
--color-text-dim: #3d3a37
```

### Fonts (alle via next/font geladen)
```
--font-playfair   → Playfair Display (Headlines, italic Subtitles)
--font-cinzel     → Cinzel (Labels, Eyebrows, uppercase tracking)
--font-bebas      → Bebas Neue (Zahlen, Stats, große Displays)
--font-dm-sans    → DM Sans (Body, UI-Text)
```

### Design-Prinzip
Dark Luxury + Underground. KEIN generisches AI-Design. Alles auf Schwarzem Hintergrund.
Rot als einzige Farbe. Feine Linien, viel Whitespace, große Typografie.

---

## Seitenstruktur (`app/page.tsx`)

Reihenfolge der Sections:
1. `Navigation` — fixed, scrollabhängige Opacity
2. `Hero` — Fullscreen mit Poster, Countdown, CTAs, RosePetals
3. `VideoSection` — Aftermovie-Loop + Stats + Logo erste Convention
4. `WasErwartet` — 6 Feature-Cards mit SVG Icons
5. `Gallery` — Horizontaler Accordion (Desktop) + 2-col Masonry (Mobile) + Lightbox
6. `Aussteller` — 2 Pricing-Cards (Komplettstand €650, Box-Platz €325)
7. `Tickets` — Ticket-Cards + **Pretix Widget**
8. `Location` — Google Maps Embed + Infogrid
9. `Footer` — Social Links, Nav, Impressum

---

## Wichtige Dateien & Status

### `components/sections/Hero.tsx`
- Layout: `flex flex-col md:flex-row` (NICHT grid — siehe Tailwind v4 Bug oben)
- WETZLAR-Schrift: `clamp(2.4rem, 10vw, 9.5rem)` mit `overflow: hidden`
- Desktop-Poster (`convention-poster-nobg.png`): hat CSS mask-image um weißen Zierrahmen zu verstecken
- Mobile-Character (`convention-character.png`): `md:hidden`, absolute bottom-right, `mix-blend-mode: screen`, `clipPath: inset(0 0 0 8px)` für linken weißen Rand
- RosePetals: dynamisch importiert (`ssr: false`) für Performance

### `components/sections/VideoSection.tsx`
- Video: `preload="none"` (Performance — war größter Lag-Faktor beim Laden)
- Rechte Spalte: Logo der 1. Convention (`/Logo erste convention.png`)
- Stats-Divider: `borderLeft` statt absolute-positioned Divs (Mobile-Fix)

### `components/sections/Tickets.tsx`
- Desktop: 3 Karten als Fächer (negative marginLeft, rotate-Effekt)
- Mobile: `fullWidth` prop auf TicketCard → `width: '100%'`, kein marginLeft
- Pretix Widget eingebunden unter den Karten

### `components/ui/PretixWidget.tsx` ⏳ AUSSTEHEND
```
const PRETIX_EVENT_URL = 'PLACEHOLDER'
```
**→ Diese URL durch echte Pretix-Event-URL ersetzen sobald Klientin den Account anlegt.**  
Format: `https://pretix.eu/<organiser-slug>/<event-slug>/`  
Pretix ist ein deutsches Ticketing-System (DSGVO-konform) mit echtem Embed-Widget —
kein Redirect auf externe Seite. CSS+JS wird per `useEffect` dynamisch geladen.

### `components/sections/Gallery.tsx`
- Desktop: Horizontaler Accordion mit 6 Featured-Bildern
- Mobile: 2-col Masonry
- "Mehr ansehen": Expandable Grid mit restlichen Bildern
- Lightbox mit Prev/Next Navigation

### `components/ui/CountdownTimer.tsx`
- Ziel: `new Date('2027-02-13T00:00:00')`
- Mobile-Fix: `width: clamp(54px, 18vw, 72px)`, kein horizontales Padding

### `components/ui/MagneticButton.tsx`
- Magnetischer Hover-Effekt (Mouse-Tracking)
- Varianten: `filled` (rot) und `ghost` (outline)

---

## Build & Deploy
```bash
npm run build    # generiert /out Ordner (statisches HTML/CSS/JS)
```
→ `/out` Ordner via **FileZilla** auf **preview2.optivize.de** hochladen (FTP).  
`next.config.ts`: `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`

---

## Bekannte Eigenheiten & Fixes

| Problem | Fix |
|---|---|
| Tailwind v4 `md:arbitrary-value` kein Media Query | Auf `flex flex-col md:flex-row` umgestellt |
| Weißer Zierrahmen am Poster-PNG | CSS `mask-image` Gradient-Fade an allen Kanten |
| Countdown overflow auf Mobile | `width: clamp()` statt `minWidth` + kein horizontales Padding |
| Video-Lag beim ersten Laden | `preload="none"` auf `<video>` |
| Custom Cursor entfernt | War störend — komplett rausgenommen |
| TypeScript Fehler `ease: number[]` | `as [number, number, number, number]` Cast |
| Pretix Custom Element TypeScript | `React.createElement('pretix-widget', {...})` statt JSX |

---

## Ausstehende TODOs
- [ ] **Pretix URL eintragen** in `components/ui/PretixWidget.tsx` (Klientin legt Sa Account an)
- [ ] Artists-Sektion (wartet auf Daten von Miri)
- [ ] Weißen Posterrahmen — Klientin kann PNG selbst in Photoshop beschneiden (~30px ringsum), dann `mask-image` in Hero.tsx entfernen
- [ ] Phase 6 Polish (falls gewünscht)

---

## Bilder-Assets (`/public`)
```
/convention-poster-nobg.png        → Haupt-Poster Desktop (PNG ohne Hintergrund)
/convention-character.png          → Character-Figur Mobile Hero
/Logo erste convention.png         → Logo der 1. Convention (VideoSection)
/Gallery/                          → ~23 Event-Fotos (JPEG)
/Loop von der letzten Convention... → Aftermovie Video (MP4, Handy-Format)
```

---

## Arbeitsweise
- Sprache: Deutsch (Code auf Englisch, Kommentare/Kommunikation auf Deutsch)
- Immer `npm run build` nach Änderungen — statischer Export muss fehlerfrei sein
- Mobile-first denken, aber Dark-Luxury-Ästhetik nicht für Mobile opfern
- Framer Motion für UI-Animationen, GSAP für Scroll-Timelines
