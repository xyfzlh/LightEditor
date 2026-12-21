import { createHash } from "node:crypto";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import {
  registerAppResource,
  registerAppTool,
  RESOURCE_MIME_TYPE,
} from "@modelcontextprotocol/ext-apps/server";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(HERE, "..");
const PORT = Number(process.env.PORT || 8787);
const PUBLIC_APP_ORIGIN = (process.env.PUBLIC_APP_ORIGIN || "").replace(/\/$/, "");
const PUBLIC_MCP_URL = process.env.PUBLIC_MCP_URL || (PUBLIC_APP_ORIGIN ? `${PUBLIC_APP_ORIGIN}/mcp` : "");

if (!PUBLIC_APP_ORIGIN || !PUBLIC_MCP_URL) {
  console.warn("Set PUBLIC_APP_ORIGIN and PUBLIC_MCP_URL before connecting this server to ChatGPT.");
}

const widgetOrigin = PUBLIC_MCP_URL
  ? `https://mcp-endpoint-${createHash("sha256").update(PUBLIC_MCP_URL).digest("hex").slice(0, 32)}.web-sandbox.oaiusercontent.com`
  : "";

const editorUrl = PUBLIC_APP_ORIGIN ? `${PUBLIC_APP_ORIGIN}/` : "/";
const widgetHtml = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>LightEditor</title>
  <style>
    *{box-sizing:border-box}html,body{margin:0;width:100%;height:100%;min-height:620px;background:#101315;color:#edf0f2;font:14px system-ui,sans-serif}
    .shell{height:100%;min-height:620px;display:flex;flex-direction:column}
    .bar{height:42px;flex:none;display:flex;align-items:center;justify-content:space-between;padding:0 14px;border-bottom:1px solid #30383d;background:#171c20}
    .bar strong{font-size:13px;font-weight:650}.bar span{font-size:12px;color:#a9b4bc}
    iframe{border:0;width:100%;height:calc(100% - 42px);min-height:578px;background:#101315}
    @media(max-height:700px){html,body,.shell{min-height:520px}iframe{min-height:478px}}
  </style>
</head>
<body>
  <main class="shell">
    <div class="bar"><strong>LightEditor · AI Photographic Relighting</strong><span>Photo processing runs in this browser</span></div>
    <iframe
      src="${editorUrl}"
      title="LightEditor full photo relighting editor"
      allow="fullscreen"
      referrerpolicy="no-referrer"
      loading="eager"></iframe>
  </main>
</body>
</html>`;

function createMcpServer() {
  const server = new McpServer({ name: "lighteditor", version: "0.1.0" });

  registerAppResource(
    server,
    "lighteditor-full-editor",
    "ui://lighteditor/editor.html",
    {},
    async () => ({
      contents: [{
        uri: "ui://lighteditor/editor.html",
        mimeType: RESOURCE_MIME_TYPE,
        text: widgetHtml,
        _meta: {
          ui: {
            domain: PUBLIC_APP_ORIGIN || undefined,
            prefersBorder: false,
            csp: {
              frameDomains: PUBLIC_APP_ORIGIN ? [PUBLIC_APP_ORIGIN] : [],
            },
          },
          "openai/ui": { availableDisplayModes: ["inline", "fullscreen"] },
          "openai/widgetDescription": "The complete LightEditor portrait relighting workspace. The editor runs in an embedded browser frame; photo processing is performed client-side.",
        },
      }],
    })
  );

  registerAppTool(
    server,
    "open_lighteditor",
    {
      title: "Open LightEditor",
      description: "Open the complete interactive LightEditor photo relighting workspace inside ChatGPT. Use this when the user wants to edit a photograph, adjust virtual lights, inspect depth/normal-assisted analysis, or export a relit image. The editor UI is interactive; the user's photo is processed in their browser and is not uploaded to this MCP server.",
      inputSchema: {},
      _meta: {
        ui: { resourceUri: "ui://lighteditor/editor.html" },
        "openai/toolInvocation/invoking": "Opening LightEditor…",
        "openai/toolInvocation/invoked": "LightEditor is ready.",
      },
    },
    async () => ({
      content: [{
        type: "text",
        text: "LightEditor is open. Import a photo in the embedded editor. Photo processing stays in the browser; model/runtime assets may be downloaded from the LightEditor host or its configured mirrors.",
      }],
    })
  );

  registerAppTool(
    server,
    "lighteditor_info",
    {
      title: "LightEditor capabilities",
      description: "Return a concise description of LightEditor and its current browser-based workflow without opening the editor.",
      inputSchema: {},
    },
    async () => ({
      content: [{
        type: "text",
        text: "LightEditor is a browser-based portrait relighting editor with a 3D lighting workspace, multiple virtual lights, depth/geometry-assisted subject analysis, WebGPU rendering with CPU fallback, and image export. Actual capabilities and hardware support depend on the user's browser, GPU, and the deployed build.",
      }],
    })
  );

  return server;
}

const app = express();
app.disable("x-powered-by");

// Serve the existing editor and its model/runtime assets from this same origin.
// The original GitHub Pages app remains untouched.
app.use((req, res, next) => {
  if (req.path === "/chatgpt-app" || req.path.startsWith("/chatgpt-app/") ||
      req.path === "/.git" || req.path.startsWith("/.git/")) {
    return res.sendStatus(404);
  }
  next();
});
app.use(express.static(REPO_ROOT, {
  dotfiles: "deny",
  index: false,
  setHeaders(res, filePath) {
    if (filePath.endsWith(".bin") || filePath.endsWith(".wasm")) {
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    }
  },
}));

app.get("/", async (_req, res, next) => {
  try {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("X-Content-Type-Options", "nosniff");
    if (widgetOrigin) {
      res.setHeader("Content-Security-Policy", `frame-ancestors 'self' https://chatgpt.com https://chat.openai.com ${widgetOrigin}`);
    }
    res.send(await readFile(path.join(REPO_ROOT, "index.html"), "utf8"));
  } catch (error) { next(error); }
});

app.get("/healthz", (_req, res) => res.json({ ok: true, app: "LightEditor", version: "0.1.0" }));

const httpServer = createServer(app);
httpServer.on("request", async (req, res) => {
  if (!req.url || new URL(req.url, "http://localhost").pathname !== "/mcp") return;
  if (!["GET", "POST", "DELETE", "OPTIONS"].includes(req.method || "")) return;
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "content-type, mcp-session-id, mcp-protocol-version");
  res.setHeader("Access-Control-Expose-Headers", "Mcp-Session-Id");
  if (req.method === "OPTIONS") { res.writeHead(204).end(); return; }

  const mcp = createMcpServer();
  const transport = new StreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    enableJsonResponse: true,
  });
  res.on("close", () => { void transport.close(); void mcp.close(); });
  try {
    await mcp.connect(transport);
    await transport.handleRequest(req, res);
  } catch (error) {
    console.error("MCP request failed:", error);
    if (!res.headersSent) res.writeHead(500).end("MCP server error");
  }
});

httpServer.listen(PORT, "0.0.0.0", () => {
  console.log(`LightEditor ChatGPT app listening on port ${PORT}`);
  console.log(`MCP endpoint: ${PUBLIC_MCP_URL || `http://localhost:${PORT}/mcp`}`);
});
