# NIWT-IMN — Egyptian Heritage Restaurant Website

A premium, dark, cinematic single-page restaurant website that fuses Ancient Egyptian heritage with European luxury dining. Built as **exactly three code files** (HTML / CSS / JS) plus an organized images folder.

> **Brand:** NIWT-IMN · Egyptian Heritage Restaurant · Luxor, Egypt
> **Style:** Matte black + antique gold · serif typography · cinematic photography · subtle hieroglyphic motifs

---

## 1. What's in the box

```
NIWT-IMN-WEBSITE/
├── index.html          ← All HTML / sections / bilingual content
├── style.css           ← All colors / typography / layout / animations / RTL
├── script.js           ← All JS: language switch, menu, lightbox, form
└── images/
    ├── logo/           ← Brand emblem + logo
    ├── backgrounds/    ← Hero + section backgrounds
    ├── restaurant/     ← Interior / exterior / entrance
    ├── food/           ← Menu item + featured dish photos
    ├── gallery/        ← Gallery images
    └── decorative/     ← Lotus dividers, hieroglyph borders
```

That is **3 code files + 36 images**. Nothing else.

---

## 2. How to run it

### Option A — Just open it (fastest)

1. Unzip the folder.
2. Double-click `index.html`. It opens in your default browser.

> Fonts load from Google Fonts, so the first run needs an internet connection. After that, the browser cache handles it.

### Option B — Run a local server (recommended for development)

Using VS Code:

1. Open the unzipped folder in VS Code.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**.

Or, from a terminal:

```bash
cd NIWT-IMN-WEBSITE
python3 -m http.server 8000
# then open http://localhost:8000 in your browser
```

---

## 3. How to edit things

Everything was designed to be easy to swap. Here is where to look:

### Brand logo
- File: `images/logo/niwt-imn-logo.png` and `images/logo/niwt-imn-emblem.png`
- Replace these two files with your own logo (keep the same names, or update the paths in `index.html`).

### Colors
- File: `style.css`, top of file, the `:root { --c-... }` block.
- Change any of: `--c-black`, `--c-charcoal`, `--c-gold`, `--c-gold-light`, `--c-beige`, `--c-ivory`, `--c-gray`, `--c-bronze`.
- All elements that use those variables will update automatically.

### Fonts
- File: `style.css`, the `:root { --font-... }` block.
- The Google Fonts `<link>` in `index.html` (`<head>`) loads the fonts. Change the URL there to load different families.

### Menu dishes & prices
- File: `script.js`, the `MENU_DATA` array near the top.
- Each item looks like:
  ```js
  {
    cat: 'appetizers',                 // must match a filter button's data-cat
    image: 'images/food/appetizer-mezze.jpg',
    name_en: 'Royal Mezze Platter',
    name_ar: 'طبق المزة الملكي',
    desc_en: 'Hummus, baba ganoush, ...',
    desc_ar: 'حمص، بابا غنوج، ...',
    price: '180 EGP'
  }
  ```
- Add, remove, or edit items. The menu grid re-renders automatically.
- Categories in use: `appetizers`, `soups`, `mains`, `sandwiches`, `desserts`, `beverages`.
  To add a new category, also add a matching `<button class="menu__filter" data-cat="...">` in `index.html`.

### Any text on the page
- File: `index.html`.
- Every bilingual text element carries both `data-en="..."` and `data-ar="..."` attributes.
  Change either side and the language switcher will pick it up.
- For form placeholders, use `data-en-ph` and `data-ar-ph`.

### Contact details
- File: `index.html`, in the `<section id="contact">` block and the `<footer>`.
- Replace the phone number, email, WhatsApp, and address with your real confirmed details.
- The Google Map iframe queries "Luxor Corniche, Luxor, Egypt" — change the `q=` parameter to your exact address.

### Images
- Just drop a new image into the matching `images/<folder>/` and either:
  - keep the same filename (easiest — nothing else to change), or
  - use a new filename and update the `src="..."` in `index.html` (or `image:` in `MENU_DATA` in `script.js`).

### Reservation form backend
- The form is a front-end demo: it validates input and shows a confirmation, but does not actually send data anywhere.
- To make it real, connect the form's `submit` handler in `script.js` (`initReservationForm`) to:
  - a booking service like **Resy**, **OpenTable**, or **Superb**, or
  - your own backend endpoint (e.g. POST to `/api/reservation`).

---

## 4. Features

- **Single-page site** with smooth-scroll navigation.
- **Dark Egyptian-luxury palette** (matte black + antique gold + beige/ivory).
- **Cinematic hero** with full-screen background, emblem, animated entrance.
- **Bilingual** English (default) + Arabic with one-click switcher. Persists across reloads via `localStorage`.
- **Automatic LTR ↔ RTL** layout flip when Arabic is active.
- **Six sections** as requested: Home (with intro, featured dishes, dining experience, architecture, about preview, gallery preview, reservation CTA), About, Menu, Gallery, Reservations, Contact.
- **Interactive menu** with category filters (Appetizers, Soups, Mains, Sandwiches, Desserts, Beverages) — 23 dishes.
- **Gallery lightbox** with prev/next, keyboard arrows, ESC to close.
- **Reservation form** with field-level validation and a confirmation message.
- **Reveal-on-scroll** animations, parallax bands, hover effects on cards.
- **Fully responsive** desktop / laptop / tablet / Android / iPhone. Mobile hamburger menu.
- **No frameworks** — pure HTML5, CSS3, vanilla JavaScript.

---

## 5. Browser support

Tested in current Chrome / Edge / Firefox / Safari. Uses only standard, widely-supported features (CSS variables, Grid, Flexbox, IntersectionObserver, backdrop-filter). Works on iOS Safari 14+ and Android Chrome.

---

## 6. Credits

- Brand name: **NIWT-IMN**
- Location: **Luxor Corniche, Luxor, Egypt**
- Photography: AI-generated, matched to the brand spec. Replace with your own original photography by dropping files into the `images/` folders (see §3).
- Fonts: Cormorant Garamond, Cinzel, Inter, Montserrat (English); Cairo, Tajawal (Arabic) — all via Google Fonts.

---

## 7. License

This deliverable is provided to the NIWT-IMN brand for unrestricted use, modification, and distribution.
