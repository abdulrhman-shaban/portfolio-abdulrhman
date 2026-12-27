# Abdulrhman — Portfolio

**Live site:** https://abdulrhman-shaban.github.io/portfolio-abdulrhman/

Static portfolio website (plain HTML/CSS/JS, no build step) for Abdulrhman, front-end developer.

**Positioning:** fast landing pages that turn visitors into WhatsApp enquiries, for clinics, restaurants, training centres and local services.

## Run locally
Open `index.html` in a browser, or serve the folder:
`python3 -m http.server 8000` then visit http://localhost:8000

## Structure
- `index.html` — all sections: hero, services, projects (Clinic Plus first), about, process, packages, Arabic RTL section, contact
- `style.css` — dark, mobile-first responsive design
- `main.js` — mobile nav, reveal animations, copy-email, WhatsApp enquiry form
- `images/clinic-plus.png` — Clinic Plus dashboard screenshot

## Notes
- Older project images (Quiz Time, Currency Converter, Recipe Finder) and the portrait photo are referenced by absolute URL from the current GitHub Pages site, so keep the existing `images/` folder in the repo when replacing files.
- To swap in a newer portrait: save it as `images/profile.png` and change the portrait `src` value in `index.html` to `images/profile.png`.
- WhatsApp contact: wa.me/201023604423 with prefilled messages.
- LinkedIn: https://www.linkedin.com/in/abdulrhman-elmeniar-407229323/
