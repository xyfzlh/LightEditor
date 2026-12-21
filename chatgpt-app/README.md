# LightEditor for ChatGPT (prototype)

This adds a ChatGPT Apps SDK / MCP Apps entry point for the existing LightEditor web editor.

## What it does

- Exposes `open_lighteditor` to open the full editor UI inside ChatGPT.
- Exposes `lighteditor_info` for a concise capability description.
- Serves the existing repository's `index.html`, `runtime11/`, `models/`, `app/`, and `sw.js` from the same Node service.
- Keeps the current GitHub Pages deployment and main branch unchanged.
- The editor performs image processing in the user's browser. This MCP server does not receive image bytes.

## Important deployment requirement

The MCP endpoint and embedded editor must be hosted on the same owned registrable domain. The iframe is intentional because this project is an existing full editor. ChatGPT blocks nested frames by default; this app declares its exact editor origin in `_meta.ui.csp.frameDomains` and emits a restrictive `frame-ancestors` policy for the generated ChatGPT widget origin.

Do not point the iframe at the GitHub Pages `xyfzlh.github.io` origin while hosting MCP on an unrelated domain. Deploy this service so both `/mcp` and `/` use the same public origin.

## Requirements

- Node.js 22.6+
- A public HTTPS deployment for directory submission
- The repository checkout, including `index.html`, `runtime11/`, `models/`, `app/`, and `sw.js`

## Run locally

From the repository root:

```powershell
cd chatgpt-app
npm install
$env:PUBLIC_APP_ORIGIN="http://localhost:8787"
$env:PUBLIC_MCP_URL="http://localhost:8787/mcp"
npm start
```

Open `http://localhost:8787/` to verify the existing editor is served. Health check: `http://localhost:8787/healthz`.

For ChatGPT local testing, expose port 8787 through an HTTPS tunnel and set both environment variables to the exact tunnel origin and its `/mcp` endpoint. Restart the server whenever the tunnel URL changes.

## Deploy

Deploy from the repository root (not from `chatgpt-app/`) so the service has access to the existing editor and model assets.

- Build command: `cd chatgpt-app && npm install`
- Start command: `cd chatgpt-app && npm start`
- Set `PUBLIC_APP_ORIGIN` to the deployed HTTPS origin.
- Set `PUBLIC_MCP_URL` to that origin plus `/mcp`.
- Set `PORT` if the host requires it.

The repository currently contains a large model/runtime payload. Confirm the hosting provider's repository-size, build-time, bandwidth, and storage limits before deployment. Do not assume a free plan can serve the full asset set reliably.

## Connect in ChatGPT for private testing

1. Enable Developer Mode in ChatGPT's app settings if available on the account.
2. Add a custom app using the deployed `https://YOUR-HOST/mcp` URL.
3. Call `open_lighteditor` or ask ChatGPT to open LightEditor.
4. Test photo import, model downloads, GPU/CPU fallback, editing, and export in both inline and fullscreen modes.

## Before public submission

This prototype is not yet a published or submission-approved ChatGPT app. Complete:
- Production hosting and HTTPS.
- Privacy policy and support contact.
- App icon, screenshots, concise listing description, and review notes.
- End-to-end tests of nested iframe behavior, browser file input/downloads, model mirrors, and WebGPU/CPU fallback.
- Review of third-party model/runtime redistribution terms in the main repository's `THIRD_PARTY.md`.
- App submission and review in the OpenAI developer platform.

The editor may load model/runtime assets from the pinned GitHub mirror URLs already configured in `index.html`. Review those external hosts and their availability before production.
