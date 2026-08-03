# Pesafy — landing page

Marketing site for Pesafy. A standalone Vite + React 19 + Tailwind v4 project —
separate from the `pesafi/` app repo on purpose, so it deploys to Vercel on
its own domain/project without dragging the app's serverless functions along.

Built from the Figma export in `~/Downloads` (`LP PesaFi.svg` / `Landing page
PesaFi.png` / `PesaFi LP Code.txt`): the hero is pixel-matched to that file;
everything below it (features, showcase, how-it-works, CTA, footer) is new,
using the same design tokens as the app (`pesafi/src/index.css`) so it reads
as the same product.

## Stack

- Vite + React 19, Tailwind v4 (`@tailwindcss/vite`, no config file needed)
- **Lenis** for smooth scroll — see `src/lib/useLenis.js`
- No animation library beyond that: the letter-reveal (`src/components/
  SplitText.jsx`), scroll-reveal (`src/lib/useReveal.js`), magnetic buttons
  (`src/lib/useMagnetic.js`) and 3D tilt (`src/lib/useTilt.js`) are all small
  hand-rolled hooks — a few hundred lines total, easy to change or delete.
- Self-hosted Switzer (`public/fonts/`), same four cuts as the app.
- Waitlist form is front-end only for now (`src/components/WaitlistForm.jsx`):
  validates the email and shows a success state. No backend wired up yet —
  swap the `onSubmit` for a real endpoint when there is one.

## Run it

```bash
npm install
npm run dev
```

Prints a `localhost` URL (**web, local**) and LAN URLs. To test on a **phone**
on the same Wi-Fi, use one of the LAN URLs Vite prints — if it doesn't load,
NordVPN blocking inbound LAN traffic or a "Public" Wi-Fi firewall profile is
almost always why (same issue as the main app; disable both).

To test from **off the home network** (or if the LAN URL is blocked), tunnel:

```bash
npx -y cloudflared tunnel --url http://localhost:5173 --protocol http2
```

`--protocol http2` is required — the default QUIC transport fails in this
environment. The tunnel prints a public `https://*.trycloudflare.com` URL
(already whitelisted in `vite.config.js`'s `allowedHosts`); it changes on every
restart and only lives while the dev server + tunnel are both running.

## Verify a layout change

Headless Chrome's `--window-size` does not control the CSS viewport used for
media queries on this machine — a plain `--headless --screenshot` call renders
the page at some other width and crops it, which looks exactly like a broken
mobile layout even when the CSS is fine. `scripts/cdp.mjs` + `scripts/
verify.mjs` drive headless Chrome over the DevTools Protocol instead, using
`Emulation.setDeviceMetricsOverride` for a real mobile viewport:

```bash
npm run dev   # in one terminal

# in another, with headless Chrome already running on :9333:
"$LOCALAPPDATA/Google/Chrome/Application/chrome.exe" --headless=new \
  --disable-gpu --hide-scrollbars --remote-debugging-port=9333 \
  --user-data-dir=/tmp/chrome-cdp-profile about:blank &

node scripts/verify.mjs mobile   # -> mobile-0.png, mobile-1.png, ...
node scripts/verify.mjs desktop  # -> desktop-0.png, ...
```

Each call screenshots the page in `height`-tall scroll steps rather than one
huge stitched image — a single `Page.captureScreenshot` with a tall `clip`
tiles/repeats content on this machine instead of erroring, which is a worse
failure mode because it looks plausible at a glance.

## Deploy

Push to a Git remote, then import into Vercel with the default settings —
`framework: vite`, `outputDirectory: dist` (already in `vercel.json`). No
environment variables needed; there's no backend yet.

```bash
git init   # already done for you if you're reading this after setup
gh repo create pesafi-landing --private --source=. --push
```
