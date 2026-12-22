# ALTITUDE — aerial photography & film

A cinematic, responsive portfolio for an aerial photography and videography business. ALTITUDE is a temporary studio name: change the name, copy, projects, and media to make it yours.

The website uses plain HTML, CSS, and JavaScript. No framework, dependency installation, build command, database, or hosting subscription is required. Serve the public files with Nginx, Caddy, Apache, or another static web server.

## Start here

1. Edit `site.config.js`: business name, email, location, copy, and project list.
2. Put your photos in `assets/images/` and videos in `assets/videos/`.
3. Update the corresponding media paths in `site.config.js`.
4. Preview the site, then upload the public files to your own server.

The source includes comments around the areas you are most likely to edit. Keep a backup and store camera originals outside the public website folder.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, sections, navigation, contact form, and media dialog. |
| `styles.css` | Colors, typography, layout, responsive styles, and motion. |
| `site.config.js` | Your business details, content, portfolio, and media paths. Start here. |
| `main.js` | Filters, galleries, video playback, navigation, and contact behavior. |
| `assets/images/` | Local demonstration photos; replace these with your own work. |
| `assets/videos/` | Your web-ready MP4 files. |
| `assets/fonts/` | Self-hosted Manrope font and its open font license. |
| `assets/favicon.svg` | Editable browser tab icon. |
| `preview.mjs` | Optional local preview server; not needed on your hosting server. |
| `server-examples/` | Commented Nginx and Caddy examples; keep outside the public web root. |

## Preview locally

If Node.js is installed, run this from the project folder:

```sh
node preview.mjs
```

Open the local URL printed by the server. Alternatively, with Python installed:

```sh
python -m http.server 8080 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8080`. Stop either server with `Ctrl+C`. An editor's static preview also works. Node.js and Python are optional development tools; neither is needed to host the finished website.

## Change the business details

Edit the existing `brand` object in `site.config.js`:

```js
brand: {
  name: "YOUR STUDIO",
  descriptor: "Aerial stories",
  email: "hello@your-real-domain.com",
  location: "Based in your city. Available for your next story.",
  instagramUrl: "https://www.instagram.com/your-account/",
},
```

Keep optional links empty until you have real destinations. The original blank email is intentional: inquiries are not sent to a made-up address. Also review the browser title and search/social metadata in `index.html` when you finish branding the site.

The config file is JavaScript. Keep quotation marks around text and commas between properties. If a change makes content disappear, check your browser developer console for a syntax error. An editor with JavaScript syntax highlighting makes this easier.

Everything in `site.config.js` is public to visitors. Use it for public content only. Keep mail passwords, private API keys, and other secrets on your server.

## Add photographs

Replace the supplied image files using the same filenames, or add files and update their paths:

```js
image: "assets/images/my-coastal-project.jpg",
```

Paths are case sensitive on most Linux servers: `Coast.jpg` and `coast.jpg` are different files. Lowercase filenames with hyphens are easy to maintain.

For sharp images without unnecessarily heavy downloads:

- Export a wide hero around 2000–2400 pixels wide.
- Export portfolio covers around 1200–1600 pixels wide.
- Use compressed JPG, WebP, or AVIF with the appropriate file extension.
- Keep important subjects near the center, because cards crop images to fit.
- Update image descriptions/alt text where provided by the content.

The supplied photos and project descriptions are **demonstration placeholders**, not claims about your previous work. Replace them before presenting this as your business portfolio. See the source information supplied with the assets for the placeholder photography.

## Add or edit projects

Each object in `projects` defines one card. Duplicate an existing object to add a project, give it a unique `id`, and edit its content:

```js
{
  id: "my-coastal-project",
  title: "Along the coastline",
  category: "photography",
  categoryLabel: "Aerial photography",
  location: "Your location",
  image: "assets/images/coast-cover.jpg",
  images: [
    "assets/images/coast-cover.jpg",
    "assets/images/coast-detail.jpg",
  ],
  video: "",
  captions: "",
  description: "A short description of the project and its story.",
},
```

Use `category: "film"` for the film filter and `category: "photography"` for the photo filter. `categoryLabel` is the readable label for visitors. `image` is the card cover, and `images` supplies the still-photo gallery. Leave `video` empty for photo-only projects.

## Add videos

Export a browser-compatible MP4 (H.264 video is a practical choice) into `assets/videos/`. Do not just rename an editing-project file or another format to `.mp4`.

The hero distinguishes its silent background loop from the full reel. Edit these properties inside the existing `hero` object, preserving its other fields:

```js
image: "assets/images/my-hero-poster.jpg",
video: "assets/videos/hero-loop.mp4",
showreelVideo: "assets/videos/studio-showreel.mp4",
```

Use a short, compressed background loop with no important audio. The poster remains useful while video loads and for reduced-motion visitors. For a film project, set its `video` field to the project MP4. The viewer provides browser playback controls.

With no reel configured, the reel button opens a photographic preview. Add your actual reel to replace it. The demo does not pretend to contain your finished footage.

For spoken dialogue, add accurate captions in WebVTT (`.vtt`) format alongside your video. Set the project’s optional `captions` field to a path such as `assets/videos/coast-film.en.vtt`. The player adds the caption track when configured.

Camera originals are rarely suitable for the web. Keep originals offline, export a web version, and test playback and seeking on a phone over a normal mobile connection.

## Contact behavior

There is no email server or inbox included. The contact form behaves according to your configuration:

| Configuration | Behavior |
| --- | --- |
| Blank business email, no endpoint | Visitors can prepare and copy a project brief. Nothing is sent. |
| Real `brand.email`, no endpoint | Prepares a draft in the visitor's email app. They choose whether to send it. |
| Configured `contact.endpoint` | Submits JSON to your own server endpoint. |

The email-draft option needs no backend. For direct submission, implement your own endpoint and put its URL in the existing contact settings:

```js
// Change this field inside the existing contact object:
endpoint: "/api/contact",
```

The request body contains `name`, `email`, `service`, `timeline`, `message`, and `website`. The `website` field is a honeypot and should be empty for a normal submission. The frontend treats a successful HTTP response as a successful submission, so return a 2xx status only after your server has accepted it.

Your server handles validation, mail delivery/storage, request limits, and spam protection. Keep its credentials private. A same-origin endpoint is simplest; a separate origin also needs appropriate CORS handling. Inspect the submit handler in `main.js` for the exact request behavior before connecting your backend.

Test your actual contact setup before launch. Opening an email draft or copying a brief is not a delivered inquiry.

## Customize the visual design

Start with the color variables near the top of `styles.css`. Commented sections group the hero, navigation, portfolio, services, contact, dialog, and responsive layouts. Change one area at a time and check both desktop and phone widths.

Preserve readable contrast, visible keyboard focus, button labels, and form labels. The site respects reduced-motion preferences. The media viewer can be dismissed with its close control or Escape.

## Upload to your own server

Copy **only these public files** into your web root:

```text
/var/www/altitude/
  index.html
  styles.css
  site.config.js
  main.js
  assets/
    images/
    videos/
    fonts/
    favicon.svg
```

Keep this README, `preview.mjs`, `server-examples/`, private originals, repository metadata, and credentials outside the public root. There is no installation or build after copying the files.

Asset URLs are relative, so the public files can also live under a subdirectory such as `https://example.com/portfolio/`. Keep their folder structure together. If adapting the included server examples for a subdirectory, update their matching paths and root/alias rules to suit your server.

### Nginx

Use `server-examples/nginx.conf` as a starting point. Replace the domain and root, install it using your distribution's Nginx site convention, then validate and reload. It serves real static files, sets media MIME types, disables directory listings, and caches media for a week. Configure HTTPS with your server's certificate tooling.

### Caddy

Use `server-examples/Caddyfile` as a starting point. Replace the domain and root, then validate and reload. Caddy manages HTTPS with working DNS and reachable ports. If you already host other sites, add this website block to your existing Caddyfile instead of replacing unrelated configuration.

## Before launch

- Replace the temporary brand, demo project descriptions, and placeholder media.
- Set a real email address or test your own contact endpoint.
- Review browser/search/social metadata.
- Test every portfolio filter, gallery, film, and contact action.
- Check a phone and a large screen.
- Confirm HTTPS and that all images and videos load from your own server.
- If an overwritten asset remains cached, hard-refresh or use a new filename.

Add business-specific pages or analytics later if your setup needs them. The website does not need an account or an external application service to run.
