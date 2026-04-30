# CLAUDE.md — Wetzlar 2. Tattoo Convention Website
## Projektbriefing für Claude Code

---

## Kontext & Strategie

Wir bauen die offizielle Website für die **2. Wetzlar Tattoo Convention**, veranstaltet von **MirisBodyPiercing** am **13.–14. Februar 2027** in der **Buderus Arena Wetzlar**.

Diese Website ist gleichzeitig ein **Showcase für Optivize** (optivize.de) — jedes Tattoo-Studio das über die Site ein Aussteller-Ticket kauft, sieht unsere Arbeit und wird zu einem potenziellen Neukunden. Die Qualität dieser Site muss Optivize's eigene Website übertreffen.

**Der Qualitätsanspruch ist eindeutig:** Wenn ein Tattoo-Studio die Site öffnet, soll der erste Gedanke sein: *"Was war das gerade?"* — echter WOW-Effekt, nicht polished-but-predictable.

Alles was generisch, KI-typisch oder template-haft aussieht ist ein Fehler. Jede Design-Entscheidung muss Absicht und Handwerk ausstrahlen.

---

## Tech Stack

```
Next.js 14 (App Router)
TypeScript
Tailwind CSS v4
Framer Motion — alle Page-Animationen, Scroll-Trigger, Hover-States
GSAP + ScrollTrigger — komplexere Timeline-Animationen
Lenis — smooth scroll
tsParticles — Partikeleffekte im Hero
Three.js — optional für spezielle 3D-Akzente
Radix UI — accessible Komponenten wo nötig
```

---

## Design-DNA

Das Poster für die 2. Convention ist die absolute visuelle Referenz — **baue die Website so, als wäre das Poster die Mutter aller Design-Entscheidungen.**

### Was das Poster kommuniziert:
- **Schwarzer Hintergrund** dominiert alles — kein Grau, kein Navy, reines Schwarz
- **Gothic/Ornamental** — geschwungene Ornamente, Rahmen, Filigran-Details
- **Tattooed Pin-Up** als Maskottchen-Charakter mit `mix-blend-mode: screen` floating
- **Rot als einziger Farbakzent** — Rosenblätter, Herzformen, nicht mehr
- **Kontrast** zwischen dunkler Dramatik und der Lebendigkeit der Figur
- **Handwerk** — alles sieht gemacht aus, nicht generiert

### Farbpalette (CSS Variables):
```css
--color-bg: #000000;
--color-bg-raised: #0a0a0a;
--color-bg-card: #111111;
--color-border: #1a1a1a;
--color-border-muted: #141414;
--color-accent: #c41e3a;          /* Konventions-Rot */
--color-accent-light: #e8274d;    /* Hover-Zustand */
--color-accent-dark: #8b1528;     /* Schatten/Tiefe */
--color-gold: #b8960c;            /* Akzent für Preise/Premium */
--color-text: #f0ece4;            /* Leicht warmes Weiß */
--color-text-muted: #6b6560;
--color-text-dim: #3d3a37;
```

### Typografie:
```
Display/Headlines: "Playfair Display" (serif, dramatisch, zeitlos)
  — ODER — "Cormorant Garamond" für extra Eleganz
Sub-Headlines: "Cinzel" (römisch, graviert, passend zur Gothic-Ästhetik)
Body: "DM Sans" (modern, lesbar, kontrastiert gut gegen die serife Display-Fonts)
Akzente/Labels: "Bebas Neue" (condensed, Impact-nah, für Zahlen/Daten)
```

Google Fonts einbinden. NIEMALS Inter, Roboto, oder System-Fonts.

### Animationssprache:
- **Eintreten:** Elemente kommen von unten, mit leichtem Y-Offset (40px) und Opacity 0→1
- **Stagger:** Kinder-Elemente mit 0.08s Delay versetzt
- **Easing:** `[0.16, 1, 0.3, 1]` — schnell rein, sanft auslaufen (nicht linear)
- **Dauer:** 0.6–0.9s für Haupt-Animationen, nie länger
- **Hover:** Magnetische Buttons, subtile Scale-Transforms (1.02–1.05)
- **Scroll:** GSAP ScrollTrigger für parallax und reveal-Effekte

---

## Site-Struktur & Sektions-Specs

### 1. NAVIGATION
- Transparent über dem Hero, wird bei Scroll zu `rgba(0,0,0,0.9)` + backdrop-blur
- Links: Erwartet dich / Galerie / Aussteller / Tickets / Anfahrt
- Rechts: CTA-Button "Tickets kaufen" in Rot
- Logo: Text-basiert "WETZLAR TATTOO CONVENTION" in Cinzel
- Mobile: Hamburger-Menü mit Fullscreen-Overlay

### 2. HERO
**Das ist die wichtigste Section. Hier entscheidet sich alles.**

Layout:
- Fullscreen (100vh)
- Das Convention-Poster (`/public/poster.jpg`) als floating Charakter mit `mix-blend-mode: screen` — der schwarze Hintergrund des Posters verschmilzt mit dem Site-Hintergrund, nur die Figur und der Rahmen bleiben sichtbar
- Links neben/unter der Figur: Headline-Stack

Headline-Hierarchie:
```
MIRISBODYPIERCING PRESENTS          ← klein, Cinzel, --color-text-muted, letter-spacing: 0.3em
WETZLAR                              ← riesig, Playfair Display, 120px+, --color-text
2. Tattoo Convention                 ← groß, Playfair Display italic, --color-accent
13. & 14. Februar 2027              ← mittel, Bebas Neue, --color-text-muted
Buderus Arena Wetzlar               ← klein, DM Sans, --color-text-dim
```

Countdown:
- Unter den Infos: Live-Countdown bis 13. Feb 2027
- Format: `[ 293 ] Tage  [ 14 ] Std  [ 22 ] Min  [ 08 ] Sek`
- Styling: Jede Zahl in einer dunklen Card mit Rand, Bebas Neue, groß
- Framer Motion number animation beim Tick

Partikel (tsParticles):
- Rote Rosenblätter die langsam von oben fallen
- Sehr subtil, 15–20 Partikel max, niedrige Opacity
- Passend zur Valentinstag/Rosen-Ästhetik des Posters

CTA:
- Zwei Buttons: "Tickets kaufen" (Rot, filled) | "Aussteller werden" (Ghost, Border)
- Magnetic button effect

Hintergrund:
- Reines Schwarz mit sehr feinem Grain-Overlay (noise texture, 3–5% Opacity)
- Subtiler radialer Glow in `--color-accent-dark` hinter dem Poster-Charakter

### 3. VIDEO SECTION
- Zentriert auf schwarzem Grund, volle Breite
- Das vertikale Video (`/public/convention-reel.mp4`) läuft als **autoplay, muted, loop, playsInline**
- Präsentation: Video zentriert in seiner natürlichen vertikalen Proportion, max 450px breit auf Desktop
- Rechts daneben: Das Poster als statisches Bild in verkleinerter Form (oder die Figur freistellt)
- Über dem Video: Label "AFTERMOVIE 2026" in Cinzel, klein, mit roter Linie davor
- Section-Headline: "Die Energie spricht für sich."
- Framer Motion: Video-Container mit leichtem scale-in beim Scroll-Eintritt

### 4. WAS DICH ERWARTET
Feature-Blöcke in einem asymmetrischen Grid:
```
[ Live-Tattoos        ] [ Tattoo-Wettbewerb  ]
      [ Musik & DJ           ]
[ Piercing-Artists    ] [ Shopping & Merch   ]
```

Jeder Block:
- Großes Icon (SVG, handgezeichnet-stil wenn möglich)
- Kurze Headline
- 1–2 Satz Beschreibung
- Hover: Border leuchtet in Rot auf, leichter Glow

### 5. GALERIE
Masonry-Grid, 3-spaltig auf Desktop, 2-spaltig auf Tablet, 1-spaltig Mobile.

Bilder (alle aus `/public/gallery/`):
- Tattoo-Artists bei der Arbeit (close-up Shots)
- Crowd und Atmosphäre
- Buderus Arena von außen (die Schlange als Social Proof!)
- Charaktere und Portraits (der Skelett-Thron, der Bearded Man, etc.)

Interaktion:
- 3D-Tilt auf Hover (mouse tracking, max 8° Rotation, Framer Motion)
- Lightbox bei Click
- Bilder laden mit staggered reveal beim Scroll
- Über der Section: `"292 Artists · 2 Tage · 1 Stadt"` als Stat-Banner

### 6. AUSSTELLER WERDEN
Zwei Pricing-Cards, prominent und klar:

**Card 1 — Komplettstand**
```
KOMPLETTSTAND
────────────────
€ 650
────────────────
3,5m × 3,5m exklusiv
Platz für 2 Artists
Eigene Fläche, komplett für dich
[Jetzt buchen →]
```

**Card 2 — Box-Platz** *(mit Badge: "Noch verfügbar")*
```
BOX-PLATZ
────────────────
€ 325
────────────────
1 Artist-Platz
Geteilte Box
Shared Space mit anderem Artist
[Jetzt buchen →]
```

Design:
- Cards auf dunklem Hintergrund, dünner Rand
- Preis in `--color-accent`, groß in Bebas Neue
- Hover: Card hebt sich leicht an (translateY: -4px), Schatten in Rot
- CTA führt zur Kontakt-Email an Miri

Unter den Cards: Vertrauens-Elemente
- "Bereits X Studios dabei" (Platzhalter)
- Logos/Namen bekannter Studios aus der 1. Convention wenn verfügbar

### 7. TICKETS
Drei Ticket-Optionen als "physische" Ticket-Karten (perforierter Rand-Effekt):

```
TAGESKARTE           TAGESKARTE           WOCHENENDTICKET
Samstag              Sonntag              Sa + So
13. Feb              14. Feb              13. + 14. Feb

€ 15                 € ​15                 € 20
[Kaufen]             [Kaufen]             [Kaufen]
```

Ticket-Karten-Styling:
- Weißer/heller Rand mit Perforation (CSS border-style: dashed oder custom SVG)
- Dunkler Hintergrund der Karte
- Ticket-Nummer als Wasserzeichen im Hintergrund (dekorativ)
- Die Karten sind leicht rotiert und überlappen sich minimal (3D-Stack-Effekt)

Tickets verlinken auf externen Ticketanbieter (Platzhalter-URL zunächst).

### 8. LOCATION
- Google Maps Embed (Buderus Arena Wetzlar)
- Daneben: Adresse, Öffnungszeiten während der Convention
- Anfahrt-Infos: PKW (Parkplätze), ÖPNV
- Photo der Arena von außen aus der Galerie

### 9. FOOTER
```
WETZLAR TATTOO CONVENTION
13.–14. Februar 2027 · Buderus Arena

[Instagram]  [Facebook]  [TikTok]        Website by Optivize ↗

© 2027 MirisBodyPiercing · Impressum · Datenschutz
```

- "Website by Optivize" ist ein Link zu optivize.de, leicht hervorgehoben — das ist unser stiller Verkäufer
- Footer-Hintergrund: leicht von Schwarz zu `#050505` abgehoben

---

## Spezial-Effekte (Must-Have)

### Custom Cursor
- Kleiner roter Kreis der der Maus folgt (Framer Motion, Spring-physik)
- Auf Hover über klickbaren Elementen: Cursor expandiert, Text "klicken" erscheint

### Grain Overlay
```css
/* Pseudo-element auf body */
body::after {
  content: '';
  position: fixed;
  inset: 0;
  background-image: url('/noise.svg'); /* oder generiertes SVG Noise */
  opacity: 0.04;
  pointer-events: none;
  z-index: 9999;
}
```

### SplitText Letter Animation
- Hero-Headline "WETZLAR" kommt Buchstabe für Buchstabe mit Stagger rein
- GSAP SplitText oder manuelle Span-Aufteilung

### ScrambleText
- Für das "MIRISBODYPIERCING PRESENTS" Label — Buchstaben scramble sich in die richtige Position
- GSAP ScrambleText Plugin oder CSS/JS custom implementation

### Smooth Scroll (Lenis)
```js
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
})
```

### Parallax
- Das Poster-Bild im Hero bewegt sich leicht auf Scroll (GSAP ScrollTrigger)
- Galerie-Bilder haben unterschiedliche Scroll-Speeds für Tiefe

---

## Asset-Struktur

```
/public
  /convention-poster.jpg        ← Poster mit schwarzem Hintergrund (Fallback)
  /convention-poster-nobg.png   ← ⭐ WICHTIG: Poster-Figur OHNE Hintergrund
                                    → direkt im Hero verwenden, kein mix-blend-mode nötig
                                    → Figur schwebt frei über dem schwarzen Site-Hintergrund
  /convention-character.jpg     ← Charakter-Illustration (alternativ)
  /convention-reel.mp4          ← "Loop von der letzten Convention" — vertikales Video
                                    → in Video-Section zentriert einbetten
  /noise.svg                    ← Grain-Overlay Texture (selbst generieren, SVG feTurbulence)

  /gallery
    /artist-neon-sign.jpg       ← Atelier Steiner Neon-Schild + Artist
    /artist-woman-tattoo.jpg    ← Female artist tattooing (close, pink lighting)
    /dj-banner.jpg              ← DJ auf der Bühne, Buderus Arena Banner sichtbar
    /entrance-banner.jpg        ← Eingang Buderus Arena mit Convention-Banner
    /extreme-modification.jpg   ← Heavily modified face (extremes Portrait, eyecatcher)
    /flash-sheets.jpg           ← Flash-Sheets auf Tisch (Tiger-Motiv vorne)
    /hall-overview-1.jpg        ← Convention-Halle von oben (zeigt die Größe)
    /hero-tattooing-1.jpg       ← Artist tattooing, warmes Licht, Mandala-Backdrop
    /miri-organizer.jpg         ← Miri (Veranstalterin) mit Tablet — für About/Hero
    /queue-outside.jpg          ← ⭐ Schlange vor der Arena — stärkster Social Proof!
    /skeleton-booth.jpg         ← ⭐ Skelett auf Thron — ikonischstes Bild der Gallery
    /tattooist-arm.jpg          ← Geometric tattoo in progress, close
    /tattooist-back-piece.jpg   ← Back piece in progress, Gießen-Stand
    /tattooist-chest.jpg        ← Artist mit roter Cap, Emir-Stand
    /tattooist-close-1.jpg      ← Artist close-up #1
    /tattooist-close-2.jpg      ← Artist close-up #2 (pink gloves)
    /tattooist-close-3.jpg      ← Artist close-up #3 (Brown Ardie)
    /tattooist-close-4.jpg      ← Artist close-up #4 (Atelier Suner, weiblich)
    /tattooist-duo.jpg          ← Zwei Artists arbeiten zusammen am Japanese leg piece
    /tattooist-tattoo-detail.jpg← ⭐ Nahaufnahme fertiges Tattoo + Artist (thumbs up)
    /tattooist-working-1.jpg    ← Artist working, black background
    /tattooist-working-2.jpg    ← Artist working, zweites Setup
    /visitor-tattooed-beard.jpg ← ⭐ Bärtiger Mann mit vollem Sleeve, lachend
```

### Asset-Verwendung nach Section:

| Section | Assets |
|---------|--------|
| Hero | `convention-poster-nobg.png` (floating), `miri-organizer.jpg` optional |
| Video | `convention-reel.mp4` |
| Galerie | Alle `/gallery/` Bilder — Reihenfolge: Eyecatcher zuerst (skeleton, queue, beard, extreme-mod) |
| Aussteller | `hall-overview-1.jpg` als Section-Background (darkened) |
| Location | `entrance-banner.jpg` oder `queue-outside.jpg` |

---

## Komponenten-Struktur

```
/components
  /ui
    MagneticButton.tsx
    TicketCard.tsx
    PricingCard.tsx
    CountdownTimer.tsx
    CustomCursor.tsx
    GrainOverlay.tsx
  /sections
    Navigation.tsx
    Hero.tsx
    VideoSection.tsx
    WasErwartet.tsx
    Gallery.tsx
    Aussteller.tsx
    Tickets.tsx
    Location.tsx
    Footer.tsx
  /providers
    LenisProvider.tsx
```

---

## Qualitäts-Checkliste

Bevor ein Component als fertig gilt:
- [ ] Funktioniert auf Mobile (375px) und Desktop (1440px)
- [ ] Framer Motion Animationen laufen smooth (keine Ruckler)
- [ ] Hover-States auf allen interaktiven Elementen
- [ ] Kein einziges generisches Design-Element (kein Boxshadow `0 4px 6px rgba(0,0,0,0.1)`, kein `rounded-lg` überall, keine blauen Links)
- [ ] Typography-Hierarchie klar lesbar
- [ ] Grain Overlay aktiv
- [ ] Custom Cursor aktiv
- [ ] Smooth Scroll aktiv

---

## Was noch fehlt (Platzhalter)

- Ticketing-URL (externer Anbieter wird noch eingerichtet)
- Kontakt-Email für Aussteller-Buchungen
- Finale Texte für "Was dich erwartet" und About-Section
- Impressum / Datenschutz (rechtliche Texte)

Für alle fehlenden Inhalte: saubere Platzhalter setzen, nie Lorem Ipsum sondern thematisch passenden Placeholder-Text.

---

## Build-Workflow — PFLICHT

**Baue niemals die gesamte Website in einem Durchgang.**

Arbeite strikt Phase für Phase. Nach jeder Phase STOPPST du, zeigst was gebaut wurde, und wartest auf explizite Freigabe bevor du weitermachst.

---

### Phase 1 — Fundament
**Was:** Projekt-Setup, keine sichtbare UI
- Next.js App Router Struktur aufsetzen
- Tailwind CSS v4 konfigurieren
- Alle Dependencies installieren (Framer Motion, GSAP, Lenis, tsParticles)
- CSS-Variablen (Farben, Fonts) in `globals.css`
- Google Fonts einbinden (Playfair Display, Cinzel, DM Sans, Bebas Neue)
- Lenis Smooth Scroll Provider
- Grain Overlay Component
- Custom Cursor Component
- Grundlegendes Layout (RootLayout mit Providers)

**Stopp:** "Phase 1 abgeschlossen — Fundament steht. Bitte kurz prüfen ob alles startet und Fonts/Farben korrekt geladen werden. Freigabe für Phase 2?"

---

### Phase 2 — Navigation + Hero
**Was:** Die wichtigste Section — hier entscheidet sich alles
- Navigation Component (transparent → blur on scroll)
- Hero Component komplett:
  - Poster-Figur (convention-poster-nobg.png) floating
  - Headline-Stack mit SplitText Animation
  - Countdown Timer
  - Rose Petal Particles (tsParticles)
  - CTA Buttons (Magnetic Effect)
  - Grain + Glow Hintergrund

**Stopp:** "Phase 2 abgeschlossen — Navigation und Hero sind fertig. Bitte im Browser prüfen: Animationen, Countdown, Mobile-Ansicht. Freigabe für Phase 3?"

---

### Phase 3 — Video Section + Galerie
**Was:** Die zwei Asset-schweren Sections
- Video Section: convention-reel.mp4 zentriert, Poster daneben
- Galerie: Masonry Grid, 3D-Tilt Hover, Lightbox, staggered reveal

**Stopp:** "Phase 3 abgeschlossen — Video und Galerie stehen. Bitte prüfen ob Video läuft, Galerie-Hover funktioniert, Lightbox öffnet. Freigabe für Phase 4?"

---

### Phase 4 — Aussteller + Tickets
**Was:** Die Conversion-Sections
- Aussteller Section: zwei Pricing Cards mit Hover-Effekten
- Tickets Section: drei Ticket-Karten mit Perforations-Styling

**Stopp:** "Phase 4 abgeschlossen — Aussteller und Tickets fertig. Bitte Preise, CTAs und Mobile prüfen. Freigabe für Phase 5?"

---

### Phase 5 — Was dich erwartet + Location + Footer
**Was:** Verbleibende Sections
- Was dich erwartet: Feature Grid
- Location: Maps Embed + Infos
- Footer: Links, Optivize Credit

**Stopp:** "Phase 5 abgeschlossen — alle Sections stehen. Bitte Gesamtseite durchscrollen und Feedback geben. Freigabe für Phase 6?"

---

### Phase 6 — Polish & Mobile
**Was:** Kein neuer Content, nur Verfeinerung
- Alle Animationen nochmal reviewen und ggf. tunen
- Section-Übergänge glätten
- Mobile (375px) auf allen Sections prüfen und fixen
- Performance Check (Bilder optimiert, keine unnötigen Re-renders)
- Finale Qualitäts-Checkliste durchgehen

**Stopp:** "Phase 6 abgeschlossen — Website fertig. Bitte finale Durchsicht."

---

### Regeln für alle Phasen:
- **Niemals** in die nächste Phase ohne explizites "ok" / "freigabe" / "weiter"
- Wenn du innerhalb einer Phase auf ein Problem stößt das andere Sections betrifft: stopp und frag
- Kein goldplating — baue was in der Phase steht, nicht mehr
- Bei Unklarheiten: frag bevor du anfängst, nicht nachdem du gebaut hast

---

## Wichtig für Claude Code

Dieses Projekt ist ein **Agentur-Showcase**. Jede Entscheidung die du triffst wird von Profi-Augen aus der Kreativbranche bewertet. Zeig echtes Handwerk:

- Lieber eine Section außergewöhnlich gut als alle mittelmäßig
- Animationen müssen sich physikalisch richtig anfühlen (Spring, nicht Linear)
- Spacing, Typgröße und Farbe sind genauso wichtig wie Funktionalität
- Wenn du dir bei einer Design-Entscheidung nicht sicher bist: geh Richtung dramatischer, nicht Richtung sicherer
