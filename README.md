# RAAS — Indian Kitchen landing page

A cinematic one-page restaurant site: a brass thali you can turn by hand,
six signature dishes that re-colour the whole page, and scroll-driven
sections below.

**One self-contained `index.html`**: all markup, all CSS in a `<style>` tag and
all JavaScript in `<script>` tags, with the libraries inlined. No framework, no
build step, no server and no internet needed: double-click `index.html` and it runs.

**Stack:** HTML5, CSS3, vanilla JavaScript (ES6+), GSAP 3.15.1 with ScrollTrigger
and SplitText, and Lenis 1.3.30 smooth scrolling. No Three.js (the thali is
projected in 2D and needs no real 3D rendering) and no Swiper (the page has no
conventional slider).

---

## Folder map

```
index.html            THE SITE: markup, <style>, then the scripts in this order:
                        1. CONTENT  the window.RAAS config object (edit this)
                        2. LIBRARIES GSAP, ScrollTrigger, SplitText, Lenis
                        3. THE HERO  thali, word, copy, spices, rangoli bloom
                        4. BELOW     Lenis, menu panels, hall, table, visit
assets/img/           images: dish photos (WebP), spices & hall (SVG placeholders)
assets/favicon.svg    browser-tab icon
_raw/                 source photos (PNG); IMAGE-PROMPTS.md explains each one
_raw/source/          original photos kept for reference (e.g. WoodenBoard.png)
_tools/               image helpers (not needed by the live site)
_backup/              the older multi-file version (css/, js/), kept for reference
```

Upload only `index.html` and `assets/`. `_raw/`, `_tools/`, `_backup/` and
`Prompt/` are working folders.

---

## Editing content: the `window.RAAS` config

Everything a restaurant owner would change lives in one object near the end
of `index.html`. Search for `window.RAAS = {`. **Save the file as UTF-8**,
because it contains ₹, · and Devanagari.

| What | Where in the config |
|---|---|
| Name, tagline, address, phone, email, currency | `brand` |
| Dish word, name, headline, description, price | each entry in `dishes` |
| The four ingredients beside a dish | `ingredients: [[image, label], …]` |
| The spices floating around a dish | `floats: [[image, rotation], …]` (7 of them) |
| A dish's colours | `theme` (see below) |
| The round table under the hero plates | `boardImage`: a square, top-down texture; the page rounds, tilts and spins it |
| Seconds between automatic turns | `autoplayMs` (6000 = 6 s) |
| The four numbers in The Table | `stats` |
| Opening hours | `hours` |

### Theme colours

| Key | Used for |
|---|---|
| `bg`, `bg2` | page background gradient (light → dark) |
| `word` | the giant dish word |
| `ink` | all text and buttons |
| `accent` | small highlights |
| `medal` | the mandala behind the thali |

**Keep `ink` readable on `bg` and `bg2`:** aim for a contrast ratio of at least 4.5:1.
Every theme shipped here passes the WCAG AA standard.

### Six dishes is the design

The thali is laid out for six plates, 60° apart. You can change any dish,
but keep the count at six.

---

## Images

**The six dish plates are real photos** (`assets/img/dish-<id>.webp`, made from
`_raw/dish-<id>.png`; `dishExt: "webp"` in the config). The spices, ingredients and the
hall picture are still illustrated SVG placeholders. To replace those with real photos:

1. Generate each image using the prompts in `_raw/IMAGE-PROMPTS.md`.
   Use exactly the file names listed there. Dishes and spices need
   **transparent backgrounds**.
2. Save the PNGs into `_raw/`.
3. Convert them to WebP at the right sizes, using `_tools/prep.py` (needs Python + Pillow)
   or any converter. The target sizes are listed in that script.
4. Put the WebP files in `assets/img/`.
5. In the config in `index.html`, change `assetExt: "svg"` to `assetExt: "webp"`.

Keep all the dish photos shot from the same angle (about 40° above the table) and
on the same plate, so the thali looks like one set.

---

## Handy links

| Link | Opens… |
|---|---|
| `index.html?dish=3` | on dish 3 |
| `index.html?dish=tandoori` | on the dish with that `id` |
| `index.html?autoplay=0` | with automatic turning switched off |

You can combine them: `index.html?dish=jamun&autoplay=0`.

---

## Before going live

- **Booking form:** the form is a demo and books nothing. Connect it to your
  booking service, or replace it with that service's embed code
  (search for `bookForm` in `index.html`).
- **Share image:** `assets/img/og-image.png` is the picture WhatsApp,
  Instagram and other apps show when someone shares the link. Once the
  site has a domain, make the `og:image` tag in `index.html` a full URL
  (for example `https://yourdomain.com/assets/img/og-image.png`).
  Re-take it once you have real photos.
- **Fonts** load from Google Fonts, so they need an internet connection.
  Without one the page still works, with fallback fonts.

---

## Accessibility & motion

- Keyboard: Tab reaches every control. On the hero, ← and → turn the
  thali.
- "Reduce motion" in the operating system turns off animation: the thali
  snaps between dishes, nothing floats and the scroll effects are static.
- The hero's animation pauses when it is off screen or the tab is
  hidden.

## Browser support

Current Chrome, Edge, Firefox and Safari. Very old browsers lack some
newer CSS features; there, colours switch instantly instead of fading.
Everything else still works.

## Licences

- **GSAP 3.15.1, ScrollTrigger and SplitText:** free under GreenSock's standard
  no-charge licence, including commercial use.
- **Lenis 1.3.30:** MIT licence (darkroom.engineering).
- **Fonts:** Big Shoulders Display, DM Mono, Fraunces and Tiro Devanagari
  Hindi, all under the SIL Open Font License via Google Fonts.
- **Placeholder art:** drawn for this project by `_tools/make-placeholders.js`.
