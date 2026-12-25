# Yashwantha B U — Portfolio Website

Creative developer & visual creator portfolio built with React + Vite.

## Run Locally

```bash
npm install
npm run dev
```

Then open `http://127.0.0.1:5173/` in your browser.

## Build for Production

```bash
npm run build
```

## Owner-Only Edit Mode

Only the owner email (`yashushankar79987@gmail.com`) can unlock editing:
- Click the discreet **Owner** lock in the footer (or press `Ctrl+Shift+E`, or type `owner` in the `Ctrl+K` terminal).
- Sign in with:
  - **Email:** `yashushankar79987@gmail.com`
  - **Default Passcode:** `Yashu@2026`
- Any other email ID is blocked from accessing edit controls.
- To change your passcode permanently, compute a new SHA-256 hash and update `owner.passcodeHash` in `src/data/portfolio.js`.
- To make edits permanent across all devices/visitors before deploying to Vercel, update `src/data/portfolio.js` (you can click **Copy JSON** or **Export** inside Owner Studio).
