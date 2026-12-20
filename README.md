# Facial Acupuncture Study Notes

A small static study site: acupoint cards by facial region, facial zones, safety notes, and flashcards plus a quiz.
No build step. Plain HTML, CSS and JavaScript.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000

## Files

- `index.html` – page layout and navigation
- `styles.css` – design
- `data.js` – all acupoint data (edit this to add or change points)
- `app.js` – face map, cards, zones, safety and study mode

## Free hosting

- **GitHub Pages:** push this folder to a repository, then Settings → Pages → deploy from the main branch, root folder.
- **Cloudflare Pages:** create a project, connect the repository (or upload the folder), leave the build command empty and set the output directory to `/`.
