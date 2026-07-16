# Decorations Bali

Official website for **Decorations Bali** — an all-in-one event decoration studio in Bali offering balloon, backdrop, flower pool, proposal, gender reveal, and romantic setups across the island.

🌐 **Live:** [https://decorationsbali.com](https://decorationsbali.com)

---

## Overview

A fast, fully static marketing site (no build step) built with plain HTML, Tailwind CSS via CDN, and vanilla JavaScript. It showcases 10 decoration packages, a filterable portfolio gallery, testimonials, and a WhatsApp-based ordering flow.

## Tech Stack

| Area | Technology |
|------|-----------|
| Markup | HTML5 |
| Styling | [Tailwind CSS](https://tailwindcss.com) (CDN) + small inline `<style>` blocks |
| Scripting | Vanilla JavaScript (no framework, no bundler) |
| Carousels | [Swiper.js](https://swiperjs.com) |
| Animations | [AOS](https://michalsnik.github.io/aos/) (Animate On Scroll) |
| Icons | [Font Awesome](https://fontawesome.com) |
| Translation | [GTranslate](https://gtranslate.io) |
| SEO | JSON-LD structured data, canonical/OG/Twitter tags, `sitemap.xml`, `robots.txt` |
| Hosting | Static hosting behind Cloudflare (CDN + HTTPS) |

## Features

- 📱 **Responsive**, mobile-first layout
- 🗂️ **10 package pages** (backdrop, flower pool, gender reveal, letter/number lights, pool, proposal, room, standing number, table)
- 🖼️ **Portfolio gallery** with category filter — horizontal slider that **auto-centers the active filter** on mobile
- 💬 **Testimonials carousel** with autoplay + a **pause/play control**
- 💱 **Currency toggle** (IDR / USD)
- 🟢 **WhatsApp ordering & inquiry** flow (per-package and contact form)
- 🌍 **Multi-language** via GTranslate
- 🔎 **SEO-ready**: `LocalBusiness`, `Service`, `FAQPage`, `BreadcrumbList` schema, per-page canonical + Open Graph, sitemap, robots

## Project Structure

```
decorationsbali.com/
├── index.html                  # Homepage (hero, about, services, portfolio, testimonials, FAQ, contact)
├── robots.txt
├── sitemap.xml                 # 11 URLs (home + 10 packages)
├── google…​.html                # Google Search Console verification file
│
├── Backdrop-Decoration/        # Each package = its own folder with index.html
├── Flower-Pool-Decorations/
├── Gender-Reveal/
├── Letter-Lights/
├── Number-Lights/
├── Pool-Decoration/
├── Proposal-Decoration/
├── Room-decoration/
├── Standing-Number/
├── Table-Decoration/
│
└── assets/
    ├── css/                    # Custom styles
    ├── js/
    │   ├── main.js             # Swiper init, gallery render/filter, currency toggle, WhatsApp order, UI
    │   ├── gallery-data.js     # Portfolio image data (paths + categories)
    │   └── dropdown.js         # Nav dropdown helper
    └── img/                    # Logo, favicons, hero, and per-package image folders
```

## Local Development

There is **no build step** — edit the HTML/CSS/JS directly.

Because the site uses **root-relative links** (`/assets/…`, `/Pool-Decoration/`) and JavaScript that expects an HTTP origin, run a local static server rather than opening files via `file://`:

```bash
# from the project root
python -m http.server 8080
# then open http://localhost:8080
```

> Opening `index.html` directly with `file://` will break root-relative links and some scripts.

## Deployment

The site is deployed as static files behind Cloudflare.

### ⚠️ Cache busting (important)

CSS/JS files are cached aggressively (~30 days) by the CDN **and the browser**. Purging Cloudflare alone does **not** clear a returning visitor's browser cache.

**After editing any `.js` or `.css` file, bump its version query in the HTML** so browsers fetch the new file:

```html
<!-- before -->
<script src="assets/js/main.js?v=4"></script>
<!-- after editing main.js -->
<script src="assets/js/main.js?v=5"></script>
```

## Business / Contact

- **Decorations Bali** — event & party decoration studio
- 📍 Jl. Glogor Carik No.32, Pemogan, Denpasar Selatan, Bali 80361
- 💬 WhatsApp: +62 831-3499-1870
- 📷 Instagram: [@balloons_kita](https://www.instagram.com/balloons_kita/) · TikTok: [@balonkitabali](https://tiktok.com/@balonkitabali)

## License

© 2026 Decorations Bali. All rights reserved. This repository is proprietary and not licensed for reuse or redistribution.
