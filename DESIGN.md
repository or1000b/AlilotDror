# Design Direction: עלילות דרור (Biblical Israel Edition)

## 1. Creative Concept
**An illuminated Judean chronicle laid on sun-warmed Jerusalem stone.**

The visual world of **עלילות דרור** is rooted directly in the comic's own painterly language (`character.jpg` and `hero.jpg`): fine brown-black ink linework with delicate pen hatching over warm transparent watercolour washes, honey-coloured dressed Jerusalem stone, undyed linen and parchment, royal Tyrian purple, deep tekhelet lapis, madder red-brown drapes, hammered antique gold, and hand-woven geometric bands.

Rather than imitating a fantasy game interface or cheap souvenir graphics, the site is built with the quiet discipline of classical Hebrew bookmaking and masonry:
- **Real physical materials, used with restraint**: painted scenery in the comic's own watercolour-and-ink medium, warm parchment sheets with subtle scribe ruling (`שרטוט`), dressed ashlar limestone frames with hairline mortar edges, loom-woven textile bands as dividers, and hairline antique bronze and gold accents.
- **Authentic scribal hierarchy**: real Torah-scroll (`STaM`) calligraphy sets major Hebrew titles on parchment, paired with a crisp classical Hebrew book serif for effortless reading.
- **Harmony with the existing logo**: the supplied `עלילות דרור` emblem (`assets/img/logo.webp` at `1341×914`, `logo-700.webp` at `700×477`, and `logo-240.webp` at `240×164` for small placements, plus square `icon-256.png` for the browser tab favicon)—Hebrew letters built of Jerusalem stone blocks with a deep navy edge and a thin bright blue rim, set over a torn, curling parchment scroll—is left untouched (never redrawn, recoloured, or cropped) and anchored naturally in the calm golden sky of the painted hero terrace, while its warm stone, parchment, and deep navy edge echo the dressed limestone, parchment sheets, and lapis accents throughout the page.
- **Quiet, dignified craft**: no fake burnt parchment edges, no embossed fantasy-game chrome, no neon glow, no halftone print gimmicks, and no invented story facts.

---

## 2. Colour Palette & WCAG Contrast Ratios
Every colour is sampled directly from `character.jpg` and `hero.jpg`, balanced to harmonize with the logo's Jerusalem stone letters, parchment scroll, and deep blue edge.

### Light Surfaces (Parchment & Dressed Jerusalem Stone)
| Token | Name | Hex | Source & Role |
|---|---|---|---|
| `--color-parchment-light` | Bright Vellum | `#FAF4E6` | Sunlit linen highlights; elevated cards, secondary buttons, ink-on-dark highlights |
| `--color-parchment` | Scribe's Parchment | `#F3E9D2` | Undyed linen tunic & sky glow; primary reading surface for parchment columns and plaques |
| `--color-parchment-aged` | Aged Vellum | `#EBDDC0` | Soft inner margins, recessed parchment panels, subtle hover washes |
| `--color-stone-light` | Pale Jerusalem Stone | `#E8D8B9` | Sunlit dressed limestone blocks; primary page ground and structural canvas |
| `--color-stone-warm` | Honey Limestone | `#D5BC8E` | Midtone dressed ashlar stone; chiselled frame trims, inactive/soon badges |
| `--color-stone-mortar` | Dressed Mortar | `#A98F67` | Shadowed stone seams; hairline architectural borders, dry-point scribe ruling |

### Inks & Dark Warm Surfaces (Iron-Gall & Shadowed Umber)
| Token | Name | Hex | Source & Role |
|---|---|---|---|
| `--color-ink` | Iron-Gall Ink | `#231912` | Fine brown-black pen linework; primary headings (`STaM`) and body text on light |
| `--color-ink-muted` | Sepia Ink | `#544234` | Warm shadow hatching; secondary copy, summaries, captions, metadata |
| `--color-umber-deep` | Shadowed Umber | `#1B1410` | Deep architectural shadow; comic reader outer canvas so artwork stays the star |
| `--color-umber-surface` | Dark Limestone Umber | `#292019` | Shaded palace interior; reader toolbars, site footer, hero caption ledge |
| `--color-umber-raised` | Warm Cedar Umber | `#362A21` | Subtle hover/elevated state for controls on dark surfaces |
| `--color-ink-on-dark` | Parchment Light Text | `#F3E9D2` | Primary readable text and icons on dark umber surfaces |
| `--color-ink-on-dark-muted` | Warm Limestone Muted | `#CABAA0` | Secondary labels, page totals, and footer taglines on dark surfaces |

### Royal Textiles & Metals (Accents)
| Token | Name | Hex | Source & Role |
|---|---|---|---|
| `--color-lapis` | Tekhelet Lapis | `#243462` | Deep blue wool cloak & logo edge; primary button fill and focus ring on light |
| `--color-lapis-deep` | Midnight Lapis | `#1A264A` | Primary button hover/active state |
| `--color-purple` | Argaman Purple | `#5A244E` | Royal wool mantle; woven band thread and rich secondary accent |
| `--color-madder` | Madder Terracotta | `#82362B` | Palace drapes & kilim weft; editorial role kickers, woven band thread |
| `--color-bronze` | Antique Bronze | `#734F1E` | Side table & patinated metalwork; fine borders, text-safe bronze accents on light |
| `--color-gold` | Hammered Gold | `#C89436` | Royal crown, goblet & scepter; hairline gilded trims, woven band threads |
| `--color-gold-cta` | Gilded Honey Gold | `#D8A84B` | Primary CTA fill on `[data-surface="dark"]` (paired with Iron-Gall Ink) |
| `--color-gold-bright` | Burnished Gold | `#E2B85D` | Focus ring, active states, and progress indicator on dark umber surfaces |

### Verified WCAG 2.1 Contrast Ratios
All foreground/background pairings exceed WCAG AA (≥ 4.5:1 normal text, ≥ 3.0:1 large text & UI indicators):

| Foreground | Background | Ratio | Compliance | Usage |
|---|---|---|---|---|
| `#231912` Iron-Gall Ink | `#FAF4E6` Bright Vellum | **15.7 : 1** | AAA | Elevated parchment text & buttons |
| `#231912` Iron-Gall Ink | `#F3E9D2` Scribe's Parchment | **14.3 : 1** | AAA | Main headings & body prose on parchment |
| `#231912` Iron-Gall Ink | `#E8D8B9` Pale Jerusalem Stone | **12.3 : 1** | AAA | Headings & labels on limestone ground |
| `#544234` Sepia Ink | `#FAF4E6` Bright Vellum | **8.7 : 1** | AAA | Secondary text on elevated parchment |
| `#544234` Sepia Ink | `#F3E9D2` Scribe's Parchment | **7.9 : 1** | AAA | Summaries & captions on parchment |
| `#544234` Sepia Ink | `#E8D8B9` Pale Jerusalem Stone | **6.8 : 1** | AA+ | Muted metadata on stone surfaces |
| `#FAF4E6` Bright Vellum | `#243462` Tekhelet Lapis | **11.0 : 1** | AAA | Primary button on light surfaces |
| `#243462` Tekhelet Lapis | `#F3E9D2` Scribe's Parchment | **10.0 : 1** | AAA | Text links & focus rings on light |
| `#FAF4E6` Bright Vellum | `#5A244E` Argaman Purple | **10.7 : 1** | AAA | Royal purple accents/badges |
| `#82362B` Madder Terracotta | `#F3E9D2` Scribe's Parchment | **6.9 : 1** | AA+ | Character roles & editorial kickers |
| `#734F1E` Antique Bronze | `#F3E9D2` Scribe's Parchment | **6.1 : 1** | AA | Bronze labels & metadata on parchment |
| `#734F1E` Antique Bronze | `#E8D8B9` Pale Jerusalem Stone | **5.2 : 1** | AA | Bronze labels on stone ground |
| `#F3E9D2` Parchment Text | `#1B1410` Shadowed Umber | **15.1 : 1** | AAA | Reader stage labels on deep dark |
| `#F3E9D2` Parchment Text | `#292019` Dark Limestone Umber | **13.2 : 1** | AAA | Reader bar, footer & hero ledge text |
| `#CABAA0` Warm Limestone Muted | `#292019` Dark Limestone Umber | **8.4 : 1** | AAA | Footer tagline & reader counter prefix |
| `#E2B85D` Burnished Gold | `#292019` Dark Limestone Umber | **8.6 : 1** | AAA | Focus rings, active icons & accents on dark |
| `#231912` Iron-Gall Ink | `#D8A84B` Gilded Honey Gold | **7.9 : 1** | AAA | Primary CTA button on dark surfaces |

---

## 3. Typography
All fonts are loaded locally via `css/fonts.css` (SIL Open Font License 1.1; zero external CDN requests).

| Role | CSS Custom Property | Family | Weight(s) | Where Used |
|---|---|---|---|---|
| **Display Headings** | `--font-display` | `'Shlomo Stam'` | `400` only | Large section titles (`h1`, `h2` ≥ `2rem`), major chapter markers. Includes authentic scribal *tagin* (crowns); always kept at `font-weight: 400` (no faux-bold) with generous `line-height: 1.32` so delicate *tagin* and Hebrew descenders never clip or crowd. |
| **Small Headings & Labels** | `--font-heading` | `'Shlomo semiStam'` | `400` only | Smaller headings (`h3`–`h6`), site header/footer brand wordmark, episode card titles, character names, reader episode title, sample-page headers. Uses the same scribal letterforms without *tagin* so glyphs remain crisp at `1.05rem–1.6rem`. |
| **Body & Interface** | `--font-body` | `'Frank Ruhl Libre'` (fallback `'David Libre', Georgia, serif`) | `400`, `500`, `600`, `700` (variable `300 900`) | Body paragraphs, episode summaries, character bios, navigation links, buttons, status labels, reader controls. Chosen over `David Libre` as primary body serif for its continuous variable weight axis (`300–900`), balanced open counters at small sizes, and classic Israeli book-printing heritage that sits naturally beside STaM calligraphy. |

### Typographic Rhythm
- **RTL first**: `<html lang="he" dir="rtl">`, CSS logical properties throughout, `text-align: start`.
- **Fluid scale** (`360px` to `1920px`):
  - `--text-2xl` (`h2` section display): `clamp(2rem, 1.5rem + 1.8vw, 3rem)` (`32px–48px`)
  - `--text-xl` (`h3` card/folio title): `clamp(1.3rem, 1.15rem + 0.6vw, 1.625rem)` (`21px–26px`)
  - `--text-lead`: `clamp(1.0625rem, 1rem + 0.35vw, 1.25rem)` (`17px–20px`)
  - `--text-base`: `clamp(1.03rem, 0.99rem + 0.2vw, 1.125rem)` (`16.5px–18px`) with `line-height: 1.72`
  - `--text-sm`: `0.9375rem` (`15px`), `--text-xs`: `0.84rem` (`13.5px`)
- **Zero decorative dashes** in UI prose and labels; plain, natural Hebrew.

---

## 4. Material System: Building the Page from Real Craft
The interface is composed from five recurring physical materials drawn directly from the reference art:

1. **Painted Hero Terrace with the Logo in its Sky**
   - Uses the already-painted, approved `assets/img/hero.webp` (`1344×756`, 16:9).
   - Two carved limestone columns, round arches, and tied-back madder-plum drapes frame an ancient walled hill city beneath a luminous pale-gold sky.
   - The transparent series logo (`logo.webp` / `logo-700.webp`) floats centered in the calm upper sky well above the city skyline—giving the stone-lettered parchment scroll emblem generous air without obscuring the architecture or applying heavy dark backdrops behind it.

2. **Parchment Columns with a Scribe's Ruled Lines (`שרטוט`)**
   - Content cards and the "על הסדרה" editorial folio sit on `.parchment-frame` and `.parchment-column`: warm `#F3E9D2` parchment tinted softly over `assets/img/parchment-tex.webp` with subtle double-hairline bronze/mortar borders.
   - `.parchment-column` adds delicate vertical margin rules at `inline-start` and `inline-end` plus ultra-faint horizontal baseline scoring (`rgba(115, 79, 30, 0.08)` aligned to the line-height rhythm), evoking the dry-point ruled lines (`שרטוט`) from which a scribe hangs STaM letters—subtle enough to preserve > 13:1 ink contrast.

3. **Dressed Jerusalem Stone (`אבן ירושלמית`)**
   - The site's structural canvas and framed architectural sections (`.stone-band`, `.stone-frame`) use warm pale limestone (`#E8D8B9`) subtly veiled over `assets/img/jerusalem-stone.webp` so large dressed ashlar blocks and mortar seams whisper beneath the layout without competing with foreground typography.
   - Borders mimic chiselled drafted margins: a 1px outer mortar seam (`#A98F67`) paired with a delicate 1px inset sunlit highlight (`rgba(250, 244, 230, 0.65)`)—refined architectural trim, never heavy 3D bevels.

4. **Woven Geometric Bands (`אריג`)**
   - Section dividers, header hairlines, and footer caps use `.woven-band` (16px) and `.woven-band--thin` (8px), implemented as crisp repeating inline-SVG data-URI patterns in `css/style.css` (works natively over `file://`).
   - Woven in lapis blue (`#243462`), madder terracotta (`#82362B`), royal purple (`#5A244E`), hammered gold (`#C89436`), and parchment (`#F3E9D2`)—directly echoing the sash, cloak trim, and kilim rug in `character.jpg`.

5. **Antique Bronze & Hammered Gold Details**
   - Used sparingly as punctuation: 1px–2px rules (`.bronze-rule` with a single tiny 4-sided diamond center mark), episode number seals (`.seal-badge`), subtle gilded borders on primary buttons, and active/focus highlights on dark surfaces. No glossy metallic gradients, no bevelled RPG frames, no glowing drop shadows.

---

## 5. Home Page Structure (Section by Section)
The approved page order, HTML hooks (`js/site.js`), and content schema (`js/content.js`) remain identical:

1. **Header (`.site-header`)**
   - Sticky translucent parchment-limestone lintel (`rgba(243, 233, 210, 0.94)` + subtle blur) underscored by a bronze hairline and thin woven ribbon.
   - Start side: `logo-240.webp` (`240×164`, preserving its `1.467:1` proportion at readable header height) beside `עלילות דרור` in `'Shlomo semiStam'` (visually hidden on narrow phones where the stone letters in the logo stand on their own, while remaining accessible to screen readers). `icon-256.png` is used for the browser tab favicon.
   - End side: quiet `Frank Ruhl Libre` navigation links (`פרקים`, `על הסדרה`, `דמויות`) and a compact Tekhelet Lapis primary button (`התחילו לקרוא`, `data-read-first`). All touch targets ≥ 44px.

2. **Hero (`.hero`)**
   - Architectural stone-framed stage displaying `assets/img/hero.webp` (16:9 on desktop, gracefully cropped with `object-position: center 45%` on narrow mobile screens so the sky and city stay balanced).
   - `h1` wraps `logo.webp` / `logo-700.webp` centered in the sunlit golden sky between the columns.
   - Beneath the balustrade rests a dark-umber dressed stone ledge (`data-surface="dark"`, `#292019`) holding `data-f="tagline"` on the start side and the two CTAs (`התחילו לקרוא` gilded gold primary + `לרשימת הפרקים` quiet bordered stone button) on the end side.

3. **Episodes (`#episodes`, `data-section`, `data-list="episode"`)**
   - Section heading `פרקים` in `'Shlomo Stam'` paired with a `.woven-band` divider.
   - Responsive auto-fill grid (3 columns on wide screens, 2 on tablets, 1 on phones; scales cleanly whether there are 3 episodes or 30).
   - Each episode card (`.parchment-frame` with stone border) holds:
     - **2:3 Cover stage**: displays `<img data-f="cover">` when `has-image` is set; otherwise displays one of the three painted biblical-land episode covers (`cover-ep01.webp`, `cover-ep02.webp`, `cover-ep03.webp` keyed by `--i`, with a calm ruled-parchment & stone-arch fallback for further episodes). The calm open sky at the top third of each painted cover provides clean breathing room for the antique-bronze episode seal (`פרק` + `data-f="number"`) and status plaque (`data-f="status"`).
     - **Parchment footer plaque**: title (`data-f="title"`) in `'Shlomo semiStam'`, summary (`data-f="summary"`) in `'Frank Ruhl Libre'`, and full-width action (`data-read`: Tekhelet Lapis `קריאת הפרק` with leftward RTL arrow when `.is-available`, quiet muted stone `בקרוב` with `aria-disabled="true"` when `.is-soon`).

4. **About the Series (`#about`, `data-section`, `data-list="about"`)**
   - Full-width `.stone-band` backdrop showcasing dressed Jerusalem stone blocks softly framing a centered `.parchment-column` manuscript folio (`max-inline-size: 48rem`).
   - Heading `על הסדרה` in `'Shlomo Stam'` aligned cleanly inside the ruled vertical column margins, separated by a `.bronze-rule`, followed by `Frank Ruhl Libre` paragraphs (`data-tpl="about"`) resting over subtle dry-point horizontal ruling.

5. **Characters (`#characters`, `data-section`, `data-list="character"`)**
   - Section heading `דמויות` in `'Shlomo Stam'` with a `.woven-band` divider.
   - Responsive card grid where each character plaque combines:
     - **1:1 Portrait niche**: displays `<img data-f="image">` when `has-image` is set; otherwise shows the painted empty Jerusalem-stone arched niche (`assets/img/portrait-empty.webp`) with a quiet, unmistakable parchment tag (`עדיין אין איור`)—clearly an unoccupied frame, never a generic silhouette or invented figure.
     - **Ruled parchment plaque**: `data-f="name"` in `'Shlomo semiStam'`, `data-f="role"` in madder-terracotta small editorial type, and `data-f="text"` in `'Frank Ruhl Libre'`.

6. **Optional Links (`#links`, `data-section`, `data-list="link"`)**
   - Compact `.parchment-frame` strip (`קישורים` in `'Shlomo semiStam'`) with restrained secondary buttons for any active external links.
   - Hidden automatically by `js/site.js` when no links have URLs; the `#characters` section flows seamlessly into the woven footer cap so the page looks completely finished with or without `#links`.

7. **Footer (`.site-footer`)**
   - Crowned along its full top edge by `.woven-band`, over a deep Dark Limestone Umber (`#221A14`, `data-surface="dark"`) ground.
   - Displays `logo-240.webp` (`240×164`), `עלילות דרור` in `'Shlomo semiStam'`, `data-f="tagline"`, and quiet navigation links (`פרקים`, `על הסדרה`, `דמויות`, `חזרה לראש העמוד`).

---

## 6. The Comic Reader (`read.html`)
The comic page is the undisputed star. The reader shifts from daylight limestone into a calm, warm-dark study room so bright comic artwork glows without harsh black-and-white glare:

- **Surroundings**: Deep Shadowed Umber (`#1B1410`) stage; top header (`.reader-bar`) and bottom scrubber bar (`.reader-controls`) in matte Dark Limestone Umber (`#292019`) with hairline bronze borders (`rgba(200, 148, 54, 0.22)`).
- **Quiet controls**: Icons and labels in warm parchment (`#F3E9D2`), active mode (`aria-pressed="true"`) marked by a subtle warm-umber fill and burnished-gold border (`#E2B85D`), episode number in a quiet bronze badge, episode title in `'Shlomo semiStam'`.
- **RTL reading ergonomics**:
  - `data-prev` (`הקודם`) sits on the **right** (`inline-start`) with a right-pointing arrow.
  - `data-next` (`הבא`) sits on the **left** (`inline-end`) with a left-pointing arrow.
  - The range scrubber (`data-range`) tracks progress from **right to left** using `--progress` (`0` to `1`), filling in warm hammered gold (`#C89436`) over muted umber.
- **Display modes**:
  - `data-mode="page"`: shows only `.is-current`, centered and fitted cleanly within the viewport height and width (supporting both standard 2:3 portrait and wider double-spread pages) with a soft warm shadow around the sheet.
  - `data-mode="scroll"`: stacks all `<figure>` pages vertically in a calm centered column with quiet spacing.
- **Demo Pages (`data-tpl="demo-page"`, `data-variant="1"|"2"|"3"`)**:
  - Warm parchment 2:3 sheet bordered in sepia iron-gall ink (`#231912`) with three distinct empty comic panel grids (4-panel opener, 5-panel asymmetric rhythm, 6-panel grid).
  - Panels contain understated architectural ink-and-wash framing motifs (stone arches, terrace balustrades, calm hills—no people, no Tel Aviv buildings, no forbidden symbols) and clear Hebrew labels (`עמוד לדוגמה`, `עמוד N`) so visitors immediately recognize them as sample layouts.
- **End-of-episode (`is-end`) & Missing-episode (`is-missing`)**:
  - `is-end`: quiet dark-umber parchment-bordered bar offering gilded-gold `לפרק הבא` (when available), `מההתחלה`, and `לעמוד הבית`.
  - `is-missing`: centered `.parchment-frame` notice (`הפרק לא נמצא`) with a bronze-framed empty-scroll icon and a primary link home.

---

## 7. Motion & Interaction
- **Temperament**: Unhurried, tactile, and quiet—like turning a heavy vellum leaf rather than snapping a plastic card.
- **Timings**: `--dur-fast: 160ms` (colour/border hover), `--dur-base: 260ms` (card elevation, control transitions), `--dur-slow: 380ms` (reader page fade/shift), using `--ease-calm: cubic-bezier(0.22, 1, 0.36, 1)`.
- **Micro-interactions**:
  - Interactive episode cards lift gently (`translateY(-3px)`) with a subtle deepening of their warm shadow and bronze border.
  - Buttons deepen softly on hover and settle `1px` on press—no elastic bounce, no shimmer sweeps.
  - Reader page turns in `data-mode="page"` use a subtle directional opacity-and-shift transition driven by `data-dir="next"|"prev"` (12px horizontal glide matching RTL direction).
- **Accessibility**:
  - Content is **always visible by default**—never hidden behind scroll-reveal JavaScript.
  - `@media (prefers-reduced-motion: reduce)` collapses all transitions, animations, and smooth scrolling cleanly.

---

## 8. Avoiding Forbidden Symbols (Structural Safeguards)
Forbidden anywhere in artwork, icons, CSS patterns, or negative space: Star of David or any six-pointed star / hexagram, menorah, hamsa, tablets of the law, shofar, kippah, tallit, dreidel, "chai", Torah crown or mantle, ark, the Temple, national flag, state emblem, divine names, biblical verses, modern objects, Greek key, Egyptian motifs, fake burnt parchment, or fantasy-game chrome.

How the design enforces this structurally:
1. **Woven Pattern Geometry**: Every `.woven-band` SVG tile uses strictly **2-fold / 4-fold loom geometry**: single horizontally spaced 4-sided diamonds (lozenges) separated by vertical woven stitch bars between parallel horizontal warp stripes, or a single continuous horizontal chevron line. Triangles are never overlaid or paired in opposition, and 6-fold / hexagonal symmetry is strictly excluded—making it mathematically impossible for a hexagram to appear in either foreground threads or negative space.
2. **Ornaments & Icons**: `.bronze-rule` uses a single 4-sided diamond center point; UI icons are minimal geometric line strokes (arrows, home, page, scroll, fullscreen, restart).
3. **Architecture & Scenery**: All ancient settlements show generic Iron-Age Judean terraced flat-roofed stone houses, rounded arches, dressed ashlar walls, and square watchtowers—never a Temple complex, sacred facade, or modern skyline.
4. **Lettering & Copy**: `Shlomo Stam` and `Shlomo semiStam` display only the site's own Hebrew titles and headings; zero biblical quotations and zero sacred names appear anywhere.
5. **Painted Asset Prompts**: Every image prompt below explicitly prohibits people, text, letters, menorah, six-pointed stars, temples, and modern elements.

---

## 9. Painted Assets
The hero scene (`assets/img/hero.webp`, 1344×756, 16:9) is already painted and approved. Below are the **6 further images** to paint in the exact hand-drawn medium of `character.jpg` and `hero.jpg`: fine brown-black ink linework with delicate parallel pen hatching over warm transparent watercolour washes.

### 1. Episode 1 Cover — Ancient Judean Hill City Gate
- **File name**: `assets/img/cover-ep01.webp`
- **Size ratio**: `2:3` (portrait, e.g. `896×1344`)
- **Where used**: Default painted cover art for Episode 1 card (`index.html`, `#episodes`) when no custom episode cover is supplied.
- **Image prompt**:
  > Hand-drawn biblical Israel illustration in fine brown-black ink linework with delicate parallel pen hatching over warm transparent watercolour washes, matching classic storybook watercolour ink style. A sunlit ancient Judean hilltop city gate built of large dressed honey-coloured Jerusalem limestone blocks with chiselled margins, a sturdy rounded stone archway opening onto a stepped cobbled alley lined with terraced flat-roofed limestone houses, weathered wooden shutters, terracotta clay amphorae resting beside a low stone bench, and dusty green olive branches arching over a courtyard wall in late afternoon golden light. Calm, uncluttered pale golden-cream sky occupying the entire upper third of the vertical composition to leave open breathing space at the top. Warm palette of limestone cream, honey ochre, muted terracotta, olive green, and soft lavender-taupe shadows. Painterly and organic, not flat vector, not thick comic outlines, not halftone, not photorealistic. No people, no text or letters, no menorah, no six-pointed star, no temple, nothing modern.

### 2. Episode 2 Cover — Judean Desert Canyon & Oasis Spring
- **File name**: `assets/img/cover-ep02.webp`
- **Size ratio**: `2:3` (portrait, e.g. `896×1344`)
- **Where used**: Default painted cover art for Episode 2 card (`index.html`, `#episodes`) when no custom episode cover is supplied.
- **Image prompt**:
  > Hand-drawn biblical Israel landscape illustration in fine brown-black ink linework with delicate parallel pen hatching over warm transparent watercolour washes, matching classic storybook watercolour ink style. A quiet desert canyon oasis in the Judean wilderness framed by towering striated cliffs of honey-gold, sand, and pale rose-ochre limestone. At the bottom of the rocky wadi, a clear deep lapis-blue spring pool reflects the sunlit rock walls, fed by a slender silver-cream trickle over mossy boulders, bordered by date palms, green reeds, wild desert shrubs, and an ancient hand-cut stone footpath winding along a sunlit ledge. Calm, uncluttered luminous pale cream and soft golden desert sky occupying the entire upper third of the vertical composition to leave open space at the top. Warm watercolour palette of sandstone ochre, parchment cream, deep lapis water, olive reeds, and warm umber shadows. Painterly and organic, not flat vector, not thick comic outlines, not halftone, not photorealistic. No people, no text or letters, no menorah, no six-pointed star, no temple, nothing modern.

### 3. Episode 3 Cover — Terraced Olive Hills & Ancient Mediterranean Harbour
- **File name**: `assets/img/cover-ep03.webp`
- **Size ratio**: `2:3` (portrait, e.g. `896×1344`)
- **Where used**: Default painted cover art for Episode 3 card (`index.html`, `#episodes`) when no custom episode cover is supplied.
- **Image prompt**:
  > Hand-drawn biblical Israel landscape illustration in fine brown-black ink linework with delicate parallel pen hatching over warm transparent watercolour washes, matching classic storybook watercolour ink style. Foreground of sunlit ancient dry-stone agricultural terraces with gnarled olive trees, trailing grapevines, and a small stone watch-booth on a hillside overlooking a calm ancient Mediterranean bay at sunset. Below along the curved coast, a small weathered limestone harbour wall, stone breakwater pier, and quiet deep indigo-blue water catching golden evening reflections, with low hazy hills along the distant shoreline. Calm, uncluttered pale apricot-gold and warm cream sunset sky occupying the entire upper third of the vertical composition to leave open space at the top. Palette of warm honey limestone, dusty olive, deep indigo-blue sea, madder-umber earth, and soft gold light. Painterly and organic, not flat vector, not thick comic outlines, not halftone, not photorealistic. No people, no text or letters, no menorah, no six-pointed star, no temple, nothing modern.

### 4. Scribe's Parchment Texture
- **File name**: `assets/img/parchment-tex.webp`
- **Size ratio**: `1:1` (square, e.g. `1024×1024`)
- **Where used**: Subtle tiled background texture inside `.parchment-frame`, `.parchment-column`, the "על הסדרה" folio, card plaques, and reader demo sheets.
- **Image prompt**:
  > Seamless-looking top-down flat watercolour texture of clean, unlined antique calfskin parchment and fine handmade cream paper. Soft transparent watercolour washes of warm ivory, pale parchment cream, and very faint honey-sand tonal variation with delicate natural organic paper grain and subtle mottled fibres. Completely even, gentle illumination from edge to edge with low contrast so dark ink typography reads effortlessly on top; no borders, no creases, no heavy stains, no burnt or torn edges, no curled corners, no vignette. Painterly handmade wash quality, not flat digital noise, not grunge. No people, no text or letters, no menorah, no six-pointed star, no temple, nothing modern.

### 5. Dressed Jerusalem Stone Wall Texture
- **File name**: `assets/img/jerusalem-stone.webp`
- **Size ratio**: `4:3` (landscape, e.g. `1200×900`)
- **Where used**: Subtle architectural masonry background for `.stone-band`, `.stone-frame`, and structural sections behind parchment panels.
- **Image prompt**:
  > Seamless-looking straight-on flat architectural elevation of an ancient Jerusalem limestone wall built from large horizontal courses of dressed ashlar stone blocks with chiselled drafted margins and thin recessed mortar joints, painted in fine brown-black ink linework with light pen hatching over warm transparent watercolour washes. Soft natural colour variation across blocks in pale cream limestone, warm honey sand, muted ochre, and gentle warm taupe-grey shadows, evenly lit across the entire surface with calm low-to-medium contrast so it works cleanly as a subtle wall texture without harsh dark spots or perspective distortion. Hand-drawn painterly quality matching classic watercolour ink illustration, not photorealistic, not flat vector, not 3D embossed. No people, no text or letters, no menorah, no six-pointed star, no temple, nothing modern.

### 6. Empty Character Portrait Placeholder (Stone Niche)
- **File name**: `assets/img/portrait-empty.webp`
- **Size ratio**: `1:1` (square, e.g. `960×960`)
- **Where used**: Empty portrait frame in character cards (`index.html`, `#characters`) when a character has no portrait image yet (`not .has-image`).
- **Image prompt**:
  > Hand-drawn biblical Israel architectural vignette in fine brown-black ink linework with delicate parallel pen hatching over warm transparent watercolour washes, matching classic storybook watercolour ink style. A straight-on view of a completely empty rounded arched wall niche carved into large dressed blocks of warm honey-coloured Jerusalem limestone with chiselled margins. Softly folded heavy woven wool drapery in madder terracotta and royal muted purple is gathered and tied back to the right side of the arch with a simple braided gold cord, revealing an empty sunlit limestone sill and a quiet, vacant softly shadowed stone alcove inside—unmistakably waiting and unoccupied, with no figure, no bust, no silhouette, and no shadow of a person. Warm palette of honey limestone, cream light, madder red-brown, royal purple, and subtle bronze-gold cord. Painterly and organic, not flat vector, not thick comic outlines, not halftone, not photorealistic. No people, no text or letters, no menorah, no six-pointed star, no temple, nothing modern.

---

## 10. Forms and account components

All shared Part 2 components live in `css/style.css` and are ready to reuse on `my-episodes.html`, `buy.html`, `receipt.html`, `terms.html`, and `privacy.html`.

### Class reference
- **Header account link**: `.site-header__actions`, `.site-account`, `.site-account__icon` (add `aria-current="page"` on the active account/library page; omit `.site-nav__cta` on all pages except `index.html`).
- **Footer second group**: `.site-footer__navs`, `.site-footer__nav--legal` (wraps both `<nav>` groups inside `.site-footer__inner`).
- **Demo strip**: `.demo-strip` (paired with `data-demo-note hidden`).
- **Form layout & fields**: `.form`, `.field`, `.field__label`, `.field__input` (≥ 48px tall, ≥ 16px text; styles `[aria-invalid="true"]` and `[dir="ltr"]` automatically), `.field__input--ltr`, `.field__hint`, `.field__error`, `.form-actions`, `.form-note`, `.ltr-value`.
- **Password toggle**: `.password-field`, `.password-field__toggle`, `.password-field__icon`, `.password-field__icon--show`, `.password-field__icon--hide`.
- **Form status message**: `.form-message` (must be placed **inside** `<form data-form="...">`; styles `data-kind="error"` and `data-kind="ok"`).
- **Checkbox with linked label**: `.check`, `.check__input`, `.check__label` (sibling `<input>` + `<label>` so links inside the label do not toggle the box).
- **Disabled submit buttons**: handled automatically by `.btn--primary:disabled`, `.btn--secondary:disabled`, and `.btn--ghost:disabled`.

### Markup examples

**Header account link (inner pages)**
```html
<div class="site-header__actions">
  <a class="site-account" data-account-link href="account.html">
    <svg class="site-account__icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="4"/>
      <path d="M5 20a7 7 0 0 1 14 0"/>
    </svg>
    <span data-account-label>כניסה</span>
  </a>
</div>
```

**Footer navigation groups (inner pages)**
```html
<div class="site-footer__navs">
  <nav class="site-footer__nav" aria-label="ניווט תחתון">
    <a class="site-footer__link" href="index.html#episodes">פרקים</a>
    <a class="site-footer__link" href="index.html#about">על הסדרה</a>
    <a class="site-footer__link" href="index.html#characters">דמויות</a>
    <a class="site-footer__link" href="#top">חזרה לראש העמוד</a>
  </nav>

  <nav class="site-footer__nav site-footer__nav--legal" aria-label="מידע משפטי">
    <a class="site-footer__link" href="terms.html">תנאי רכישה</a>
    <a class="site-footer__link" href="terms.html#cancel">ביטול עסקה</a>
    <a class="site-footer__link" href="privacy.html">מדיניות פרטיות</a>
  </nav>
</div>
```

**Demo strip**
```html
<p class="demo-strip" data-demo-note hidden>הדגמה: האתר עוד לא מחובר להרשמה או לתשלום. לא נגבה כסף, ואין להזין סיסמה אמיתית.</p>
```

**Form message (placed inside `<form class="form" data-form="...">`)**
```html
<p class="form-message" data-form-message role="status" hidden></p>
```

**Text / email field (use `dir="ltr"` on email & password inputs)**
```html
<div class="field">
  <label class="field__label" for="profile-name">שם תצוגה</label>
  <input class="field__input" id="profile-name" name="displayName" type="text" maxlength="60" required>
  <p class="field__error" data-error-for="displayName" hidden></p>
</div>
```

**Password field with visibility toggle**
```html
<div class="field">
  <label class="field__label" for="signup-password">סיסמה</label>
  <div class="password-field" data-password>
    <input class="field__input" id="signup-password" name="password" type="password" autocomplete="new-password" minlength="8" dir="ltr" required>
    <button class="password-field__toggle" type="button" data-toggle-password aria-pressed="false" aria-label="הצגת הסיסמה">
      <svg class="password-field__icon password-field__icon--show" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12z"/>
        <circle cx="12" cy="12" r="3"/>
      </svg>
      <svg class="password-field__icon password-field__icon--hide" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M17.9 17.9A10.7 10.7 0 0 1 12 18.5C5.8 18.5 2 12 2 12a18.5 18.5 0 0 1 4.1-4.9"/>
        <path d="M9.9 5.8A10.2 10.2 0 0 1 12 5.5c6.2 0 10 6.5 10 6.5a18.5 18.5 0 0 1-2.2 3"/>
        <path d="M14.1 14.1a3 3 0 0 1-4.2-4.2"/>
        <path d="M3 3l18 18"/>
      </svg>
    </button>
  </div>
  <p class="field__hint">8 תווים לפחות</p>
  <p class="field__error" data-error-for="password" hidden></p>
</div>
```

**Checkbox with linked label**
```html
<div class="field">
  <div class="check">
    <input class="check__input" id="buy-terms" name="terms" type="checkbox" required>
    <label class="check__label" for="buy-terms">קראתי את <a href="terms.html">תנאי הרכישה והביטול</a> ואני מסכים/ה להם.</label>
  </div>
  <p class="field__error" data-error-for="terms" hidden></p>
</div>
```

**Submit actions & form note**
```html
<div class="form-actions">
  <button class="btn btn--primary btn--block" type="submit">הרשמה</button>
</div>
<p class="form-note">בהרשמה אתם מסכימים ל<a href="terms.html">תנאי הרכישה</a> ול<a href="privacy.html">מדיניות הפרטיות</a>.</p>
```

**Inline LTR email / order code readout**
```html
<span class="ltr-value" dir="ltr" data-f="email"></span>
```

---

## 11. Loading States & Management Page (`admin.html`)

### Loading & Load-Error Behaviour (All Pages)
Because every page now loads live content from Supabase (`js/data.js`), `<html>` transitions from its initial loading state to either `.is-ready` or `.is-error`:
- **Calm loading (`html:not(.is-ready):not(.is-error)`)**:
  - On standard pages, `<main>` reserves `min-block-size: calc(100dvh - var(--header-height))` while hiding data-dependent children so the footer never jumps into view and empty frames never flash.
  - A subtle horizontal antique-bronze rule (`main::before`) uses a **350ms `animation-delay`** (`page-load-reveal` + slow `page-load-breathe`), so fast loads under ~300ms show zero blink. Under `@media (prefers-reduced-motion: reduce)`, the 350ms delay is preserved and the indicator appears statically with no pulse.
  - In `read.html` (`css/reader.css`), `.reader-home` stays visible while `.reader-episode`, `.reader-tools`, and `.reader-controls` hold their exact layout box via `visibility: hidden`, accompanied by the same 350ms-delayed burnished-gold loading bar on the dark stage.
- **Load failure (`html.is-error`)**:
  - Every page places `<p class="load-error" data-load-error role="alert" hidden>` as the first element inside `<main>` (inside `[data-reader]` directly above `[data-stage]` in `read.html`).
  - Empty sections are suppressed while `.load-error` presents a high-contrast madder-bordered parchment alert (or dark-umber card in the reader).
- **Header manager link**: Every page with `[data-account-link]` includes `<a class="site-admin-link" data-admin-link href="admin.html" hidden>ניהול</a>` inside `.site-header__actions`, wrapping cleanly without clipping from 360px to 1440px.

### Shared Form Additions (`css/style.css`)
Extended alongside the Part 2 form components:
- `textarea.field__input` / `.field__textarea`: vertical-resizable multiline text areas matching the 48px/16px+ input baseline.
- `select.field__input` / `.field__select`: custom antique-bronze downward chevron aligned to `inline-end` (physical left in RTL).
- `input[type="file"].field__input` / `.field__file`: styled `::file-selector-button` matching secondary parchment buttons with ≥ 44px touch target.
- `.form-fieldset` & `.form-fieldset__legend`: recessed vellum grouping for related fields (e.g. business details).
- `.btn--danger` (solid madder terracotta for modal confirmation) and `.btn--danger-ghost` (quiet, subdued destructive button for list rows so delete is never the most prominent action).

### Management Page (`admin.html`, `css/admin.css`)
Built as a quiet, practical working desk for a single non-technical author—same Jerusalem stone wall, brighter high-legibility parchment cards, zero space-wasting ornament, and full usability at 360px, 820px, and 1440px:
- **Views & navigation**: `[data-view="denied"]` for non-admins and `[data-view="panel"]` with four hash-driven tabs (`פרקים`, `דמויות`, `טקסטים וקישורים`, `משתמשים`, collapsing cleanly into a 2×2 grid on phones) and a sticky `[data-admin-message]` status bar that stays visible below the site header even when acting far down a long list.
- **Multi-cue episode statuses**: `is-draft` (dashed mortar border + pencil icon), `is-soon` (dotted bronze border + clock icon), and `is-published` (solid olive-green border + checkmark icon) are distinguishable by shape, border style, icon, and text—never colour alone.
- **Episode views counter**: Each episode row displays `[data-f="views"]` in `.admin-ep-row__meta` as an unbroken pale-stone chip (`.admin-ep-row__views`) with a decorative bronze eye SVG and tabular iron-gall numerals, scannable yet quieter than the title.
- **Whole-page RTL comic page manager**: `[data-pages]` features a large accessible file-drop label (`העלאת עמודים`) and an RTL grid where page 1 starts on the right (`data-move="-1"` points right, `data-move="1"` points left). Every thumbnail uses `object-fit: contain` over dark umber so full portrait and wide pages stay completely visible; on 360px screens, cards switch to a compact horizontal layout so every 44px control remains effortless to tap.
- **Destructive confirmation**: Native `<dialog data-confirm>` centered over a dimmed warm-umber backdrop, with `ביטול` (`autofocus`) secondary and the destructive confirmation action clearly styled in `.btn--danger`.
