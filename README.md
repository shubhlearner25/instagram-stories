# Instagram Stories — React Assignment

A mobile-first Instagram Stories implementation built with React + Vite.

## Features

- Stories loaded from `public/stories.json`
- Horizontally scrollable story tray
- Tap any story to open the full-screen viewer
- Tap left side → previous story
- Tap right side → next story
- Automatically advances every 5 seconds
- Progress bars for each story
- Loading and error states for both the story list and story image
- Retry actions
- Keyboard support on desktop for development: ← / → / Esc
- Swipe left/right support on touch devices
- No external UI/core-functionality library
- Responsive mobile-only presentation
- Simple image transition

## Requirements

- Node.js 20+ recommended
- npm 10+ recommended

## Run locally

```bash
npm install
npm run dev
```

Open the local Vite URL shown in the terminal, usually:

`http://localhost:5173`

### Test mobile UI

In Chrome:
1. Open DevTools.
2. Toggle Device Toolbar (`Ctrl + Shift + M`).
3. Select an iPhone-sized device.
4. Refresh the page.

The assignment is intentionally designed for mobile widths.

## Build for production

```bash
npm run build
npm run preview
```

## Deploy

### Vercel

```bash
npm install -g vercel
vercel
```

Or import the repository from GitHub into Vercel.

Build command:

```bash
npm run build
```

Output directory:

```text
dist
```

### Netlify

Build command:

```bash
npm run build
```

Publish directory:

```text
dist
```

## Change story data

Edit:

```text
public/stories.json
```

Each story uses:

```json
{
  "id": 1,
  "username": "travel.vibes",
  "avatar": "https://...",
  "image": "https://...",
  "alt": "Mountain landscape"
}
```

## Project structure

```text
instagram-stories/
├── public/
│   └── stories.json
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```

## Demo recording checklist

For the requested 2–5 minute demo:

1. Open the deployed URL in Chrome.
2. Turn on mobile device emulation.
3. Show the horizontal story list.
4. Open a story.
5. Explain the progress bar and 5-second auto-advance.
6. Tap right to move forward.
7. Tap left to go backward.
8. Show the loading/error handling if possible.
9. Demonstrate swipe navigation on mobile emulation.
10. Close the viewer and return to the story tray.
11. Keep your camera/face visible and explain the implementation in English.

## Notes

The story images use remote Unsplash URLs and avatars use `pravatar.cc`. The assignment only requires the story list to be fetched from an external file; no backend or persistence is needed.


## Troubleshooting

If the browser shows `React is not defined`, make sure you are running the current project files and then restart Vite:

```bash
npm install
npm run dev
```

The project includes both an explicit React import and the Vite React plugin configuration.
# instagram-stories
