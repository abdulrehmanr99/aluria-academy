# Aurelia International Academy (Grades 1–6 · UK & Africa)

A complete, responsive, multi-page frontend website built with semantic **HTML5**, **CSS3**, and **Vanilla JavaScript** for an international primary academy serving Grades 1–6 families across London (UK), Nairobi (Kenya), Lagos (Nigeria), and Accra (Ghana).

## Included Files

```text
.
├── index.html                  # Semantic HTML5 markup for all 9 academy pages
├── style.css                   # Coral, Orange, Amber, Warm Cream & Espresso CSS3 design system
├── script.js                   # Routing, dropdowns, mobile menu, filters, article modal & forms
├── reviews.js                  # Dedicated interactive review & star-rating module
├── README.md                   # Setup, customization & deployment guide
└── src/
    └── assets/
        └── images/             # Realistic educational campus, lab, studio & sports photography
```

## Quick Start (Local Viewing)

1. Extract the downloaded ZIP folder (`aurelia-academy-website.zip`) anywhere on your computer.
2. Double-click `index.html` to open it directly in Chrome, Safari, Edge, or Firefox — no build step or server is required.
3. Alternatively, serve the extracted directory with any static server:
   - `npx serve .`
   - or `python3 -m http.server 8080`

## Pages Included

1. **Home** (`#home`) — Hero courtyard photography, philosophy, featured curriculum, dark espresso facilities showcase, extracurricular highlights, live parent testimonials, blog previews, newsletter signup, and admissions CTA.
2. **About** (`#about`) — UK–Africa founding story, four teaching pillars, and leadership faculty profiles.
3. **Services** (`#services`) — Lower/Middle/Upper primary progression (Grades 1–6), teaching methods, EAL support, and extended care.
4. **Subjects** (`#subjects`) — Filterable directory of all 10 core subjects: Mathematics, English, Science, Fine Arts, Painting, Music, Robotics, Computer Science, Drama, and Physical Education.
5. **Extracurricular Activities** (`#activities`) — Filterable clubs across painting & crafts, outdoor sports & playground, robotics, music, indoor clubs, and weekend creative workshops.
6. **Facilities** (`#facilities`) — Playground, 240-seat Auditorium, Science Lab, Computer Lab, Art Studio, Library, Indoor Sports Room, Classrooms, and Student/Specialist Storage.
7. **Blogs** (`#blogs`) — Filterable articles with an accessible modal article reader.
8. **Contact & Admission** (`#contact`) — Three-step admissions guide, validated inquiry form, and direct campus desk details across London, Nairobi, Lagos, and Accra.
9. **Reviews** (`#reviews`) — Managed by `reviews.js` with live rating statistics, campus filtering, sorting, interactive 1–5 star picker, and `localStorage` persistence.

## Replacing Photography

All campus and classroom images reside in `src/assets/images/` and are referenced with relative `./src/assets/images/...` paths inside `index.html`. Swap any `.jpg` file or update its `src` attribute and `alt` description to customize campus photography.
