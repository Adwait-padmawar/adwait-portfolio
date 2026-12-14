# ADWAIT. portfolio

## Deploy
Upload `dist/index.html` to any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages).
It loads Three.js from jsDelivr and fonts from Google Fonts.

## Update content after deploying
1. Open the live site, press [ Edit Archive ], make changes, press Save.
   Saved changes are visible only in your browser.
2. Press Export JSON and upload `portfolio.json` beside `index.html`.
   Everyone now sees the new content.
3. If you previously saved a draft in this browser, press "Discard local draft" to see the published version.

To hide the Edit button from visitors, untick Identity > show Edit Button. Open `yoursite/#edit` to get it back.
The editor changes only what a visitor sees in their own browser; it cannot alter your published files.

## Contact form
Set Contact > form Endpoint to a form service URL (for example a Formspree endpoint).
Without it, the form copies the message and offers your mail app.

## Edit the source
Content is in `src/data.js`. Run `python3 build.py` to rebuild `dist/`.

## Theme images
`src/scenes.js` holds the seven monochrome renders made from your references. Swap any data URI for your own image.
