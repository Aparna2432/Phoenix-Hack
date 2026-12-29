# Pheonix Hack website

## Put it online (GitHub Pages, free)
1. Unzip. At github.com create a new **public** repository, e.g. `pheonix-hack`.
2. Choose **uploading an existing file**, then drag in the *contents* of the folder (index.html, styles.css, script.js, README.md and the assets folder). index.html must be at the top level. Commit.
3. Settings → Pages → Source: **Deploy from a branch** → `main`, `/ (root)` → Save.
4. After a few minutes the site is at `https://YOUR-USERNAME.github.io/pheonix-hack/`.

To edit later: open a file on GitHub, click the pencil, change, commit.

## Where to edit
| What | Where |
|---|---|
| Schedule, start time, Google Form | top of `script.js` |
| Text and [placeholders] | `index.html` |
| Colors, fonts, spacing | top of `styles.css` and below |

## Google Forms
Create a form with matching questions and paste its link into `GOOGLE_FORM_URL`. With no IDs, visitors retype answers on Google, so you may want to delete the site's fields. To carry answers over: in Google Forms choose ⋮ → Get pre-filled link, fill each box, copy the link, and put each `entry.123456` ID into `FIELD_IDS`.

## Photos
Add your own (or openly licensed) photos to `assets/photos/`, then on a photo slot in index.html add:
`style="--photo:url('assets/photos/team.jpg')" data-note=""`
The path is relative to styles.css.

## Phoenix Tank artwork
Put it inside `<div id="tank-art">`, for example:
`<img src="assets/tank.webp" alt="">` or `<video src="assets/tank.mp4" autoplay muted loop playsinline></video>`
The "seen" class is added to `.tank` when it scrolls into view; use it to start your own animation.
