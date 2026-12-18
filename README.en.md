# TPE La Lumière

[Français](README.md) | **English**

[tpe-lumiere.fr](https://tpe-lumiere.fr/)

My very first website, built in high school (*Première S*, 2009-2010) with Raphaël and Maxime for our French *TPE* science project on light and measuring its speed.

[![Preview of the TPE - Speed of Light website](.github/screenshot.png)](https://tpe-lumiere.fr/)

## A bit of history

- **Work put in:** about 100 hours of work, for a final grade of **20/20**.
- **Original build:** hand-coded in XHTML 1.0 Strict, CSS, and PHP, originally hosted on `tpe-lumiere.e4y.fr`.
- **Original audio player:** a Flash **Dewplayer Playlist** on the homepage, with its period note (*"To keep listening to the music during your visit, prefer opening links in tabs."*) and this playlist:
  1. *Star wars*
  2. *Bolero*
  3. *Also sprach Zarathustra*
  4. *Generique The big bang theory*
- **Original video player:** the video of our microwave experiment (`experience3.flv`) played inside a Flash player (`player_flv_maxi.swf`), along with the vintage banner *"Please open this site only with Firefox"* at the top of the homepage.

## Archive timeline (2010)

The timestamps preserved in the original archive trace how the site came together:

- **February 6, 2010:** date stored in the internal metadata of `experience3.flv`.
- **February 12, 2010 (from 01:10 AM):** earliest dated files in the archive (`dewplayer-playlist.swf`, menu scripts, `player_flv_maxi.swf`, `style_index.css`, and images). These are most likely the original server last-modified timestamps preserved during mirroring (inferred).
- **February 13, 2010 (12:52 to 12:54):** stylesheets for the site's different sections.
- **July 7, 2010 (23:39 to 23:40 local time):** mirroring of the dynamic PHP site into static HTML pages using HTTrack, before publishing to [tpe-lumiere.fr](https://tpe-lumiere.fr).
- **July 24, 2010 (17:05 to 17:09):** manual addition of `playlist.xml`, the 4 MP3 tracks, and `experience3.flv`. This is the newest file timestamp in the archive and was used as the date of the repository's first commit to freeze the complete 2010 snapshot.

The site deliberately keeps its original 2010 look out of nostalgia. In 2026, both Flash players were rebuilt pixel-for-pixel in HTML5 so everything works on modern browsers.

## Technical modernization (2026)

The goal of the 2026 refresh was simple: keep the 2010 design untouched while making the site clean, HTTPS-secure, and fully functional in modern browsers.

- **Cleanup of legacy leftovers:** removed the old **ABCompteur** hit counter (loaded over plain HTTP and later serving ad pop-ups) as well as HTTrack HTML comments. Broken external links in `sources.html` were intentionally kept as part of the 2010 archive.
- **Web hygiene and hosting:** added `robots.txt`, `sitemap.xml` (listing the 28 real pages), a retro favicon (a peach Garamond "c" on an indigo background, a nod to the speed of light), and migrated to **Cloudflare Workers** with automatic GitHub Actions deploys and cookie-free **Cloudflare Web Analytics**.
- **Pixel-accurate HTML5 rebuild of both Flash players:** since Flash has been unsupported since 2020, the two original SWF files (`dewplayer-playlist.swf` and `player_flv_maxi.swf`, kept in the repo) were run in the **Ruffle** Flash emulator and decompiled to extract their exact dimensions, gradients, icons, hover colors, and behavior, then rebuilt in HTML5/CSS/JS:
  - **Audio player (Dewplayer Playlist):** reads `playlist.xml` and the 4 original MP3s directly in the exact order, with auto-loop and time display. Because modern browsers block unmuted autoplay before user interaction, the player tries on load and then starts automatically on the very first click or keypress on the page.
  - **Video player (`player_flv_maxi`):** `experience3.flv` was converted to `experience3.mp4` (H.264 with `faststart`, while keeping the original `.flv` in the repo), and the HTML5 player reproduces the 5 px purple gradient border, centered 50%-opacity play icon, lavender control bar, separators, scrubber, and orange hover highlights. One deliberate exception to the strict 2010 replica: the original fullscreen button built into `player_flv_maxi.swf` (which existed in the player but was not enabled in 2010) was enabled at the bottom right of the control bar, alongside double-clicking the video.
- **Clean homepage URL:** the "Accueil" link on every page now points to `/` instead of `index-2.html` (the HTTrack copy of `index.php`, identical to `index.html`, kept in the repo for the archive), and the Cloudflare Worker 301-redirects `/index-2.html` and `/index.html` to `/`.
- **Self-hosted Garamond font:** the `Garamond` font used in 2010 shipped with Microsoft Office on Windows but is missing on modern Macs, causing fallback to `Verdana` (wider, creating awkward gaps in justified text). **EB Garamond** (SIL OFL license, `.woff2` files in `public/fonts/`) is now self-hosted directly in the repo with no external requests.
- **Flicker-free accordion menu:** in 2010, submenus (`.subMenu`) were only hidden on `$(document).ready()` by `menu2.js`, causing them to flash open briefly on every page load. Adding `display: none;` to `#navigation .subMenu` removes the flash on first paint while preserving the original jQuery behavior.
- **Menu "+" buttons without black flash:** the original stylesheets pointed to `images/menu/%2b.png` (lowercase), triggering an uncached HTTP 307 redirect to `%2B.png` on Cloudflare and exposing the `#000` background during the round trip. Switching to `%2B.png` eliminates the flash.
- **Long-lived font and media caching:** the Cloudflare Worker sets an immutable `Cache-Control` header on `/fonts/` (1 year) and long caching on `/images/` and media (7 days), and `@font-face` rules use `font-display: block` to prevent any Verdana flash during navigation.
- **Deduplication and Single Page Application (SPA):** in 2010, the site was not copy-pasted across 28 files by hand: it was written in PHP with shared `include` files for the header, menu, and footer. Mirroring it into static HTML with HTTrack (likely after losing access to the PHP source, or to burn a standalone offline CD copy for teachers without a local PHP server) duplicated the layout across 28 HTML files and 5 CSS files. In 2026, while keeping the 2010 markup, styling, and look intact, the 5 stylesheets were merged into a single `style.css`, the shared shell was consolidated into `index.html`, and the 28 page bodies were extracted into fragments under `public/pages/`. A tiny dependency-free JavaScript router (`router.js`) loads each page on the fly, keeps the left accordion menu synced with the active section, and lets the Dewplayer keep playing music uninterrupted across page changes. Obsolete notices (the Firefox banner and the tab-opening tip for music) were removed. Finally, the Cloudflare Worker serves clean extensionless URLs, 301-redirects old `.html` addresses, supports HTTP `Range` (`206 Partial Content`) for video/audio seeking, and injects each page fragment server-side (lightweight SSR) for direct loads and SEO.
- **Fixed paragraph indents:** in 2010, first-line indents used a `<div id="al">L</div>a lumière...` trick with `float: left; margin-left: 30px;`, which split the first letter off the word when selecting text. All 244 instances were replaced by a 30 px `<span class="al"></span>` spacer before the full word, keeping the exact visual indent while making text selection smooth.

## Repository structure

```
.
├── .github/          # Cloudflare deploy workflow + README screenshot
├── public/           # All static site files (HTML, CSS, JS, images, fonts, media)
│   ├── index.html    # Shared shell (header, menu, Dewplayer)
│   ├── pages/        # Content fragments for the 28 pages
│   ├── routes.json   # Clean URL -> fragment map (used by router.js)
│   ├── style.css
│   ├── fonts/
│   └── images/
├── worker/index.js   # Cloudflare Worker: clean URLs, 301 redirects, lightweight SSR, Range (206) support
├── wrangler.jsonc    # Wrangler config (assets served from ./public)
├── README.md
├── README.en.md
└── .gitignore        # Ignores local Wrangler state (.wrangler/)
```
