# tomglynnsmith.github.io

The developer website the App Store links to. Plain HTML and CSS, no build step.
Everything in this folder goes in the root of the GitHub repository named exactly
`tomglynnsmith.github.io`.

| File | What it is |
| --- | --- |
| `index.html` | Home: hero, the games, about |
| `site.js` | The scroll animations (fade-ups, headline slide, plane drift) |
| `gust/index.html` | Gust's page (tomglynnsmith.github.io/gust/) |
| `404.html` | "Missed the island" page; GitHub serves it for any missing page |
| `app-ads.txt` | AdMob's file. **Never delete or edit it** or ads verification breaks |
| `style.css` | All the styling; light and dark follow the visitor's phone |
| `assets/` | Jost font (with its OFL licence), Gust's icon, plane, banner, screenshots |

The privacy page stays where it is, in its own `gust-privacy` repository at
`/gust-privacy/`. Both pages link to it.

## Upload (first time)

1. github.com → the `tomglynnsmith.github.io` repository → **Add file → Upload files**.
2. Open this `website` folder in Finder, select everything inside it (not the folder
   itself) and drag it onto the page. Folders upload with their contents.
3. **Commit changes**. The site updates in about a minute.

`app-ads.txt` is already in the repository; uploading this copy replaces it with the same
file, which is fine.

## Preview on the Mac

`python3 -m http.server 8779 --directory website` from `GAME/`, or the `website` entry in
`GAME/.claude/launch.json`, then open http://localhost:8779. (Its 404 page only works on
GitHub.)

## Adding a game

Copy the Gust card in `index.html` and the `gust/` folder, then swap the words and images.
The "Next game" card is a teaser for Thrust; delete it if you'd rather not show it yet.
