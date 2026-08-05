# The Arc

A dependency-free progressive web app for **The Arc**, an active personal manifesto organized around exile, restraint, and stewardship.

## Live site

After the first GitHub Pages deployment completes:

**https://benwassa.github.io/arc/**

## Files

- `index.html` — complete application
- `manifest.webmanifest` — PWA installation metadata
- `sw.js` — offline cache and update handling
- `offline.html` — network fallback
- `icon.svg` — application icon
- `.github/workflows/pages.yml` — automatic GitHub Pages deployment

## Local preview

Service workers require HTTP rather than opening the file directly:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.
