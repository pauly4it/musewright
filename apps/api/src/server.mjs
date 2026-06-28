import http from "node:http";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { MusewrightStore } from "../../../packages/db/src/store.mjs";
import { textMetrics } from "../../../packages/text/src/metrics.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, "../../..");
const webPublicRoot = path.join(repoRoot, "apps/web/public");
const webSrcRoot = path.join(repoRoot, "apps/web/src");

const host = process.env.MUSEWRIGHT_HOST || "127.0.0.1";
const port = Number(process.env.MUSEWRIGHT_PORT || 5177);
const dataDir = process.env.MUSEWRIGHT_DATA_DIR || path.join(repoRoot, "MusewrightData");
const store = new MusewrightStore(dataDir);

function sendJson(res, status, body) {
  const payload = JSON.stringify(body, null, 2);
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "content-length": Buffer.byteLength(payload)
  });
  res.end(payload);
}

function sendError(res, status, message, details) {
  sendJson(res, status, { error: message, details });
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 2_000_000) {
        reject(new Error("Request body too large"));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!body.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch (error) {
        reject(new Error(`Invalid JSON: ${error.message}`));
      }
    });
    req.on("error", reject);
  });
}

function routeParams(pathname, pattern) {
  const pathParts = pathname.split("/").filter(Boolean);
  const patternParts = pattern.split("/").filter(Boolean);
  if (pathParts.length !== patternParts.length) return null;
  const params = {};
  for (let i = 0; i < patternParts.length; i += 1) {
    const expected = patternParts[i];
    const actual = pathParts[i];
    if (expected.startsWith(":")) {
      params[expected.slice(1)] = decodeURIComponent(actual);
    } else if (expected !== actual) {
      return null;
    }
  }
  return params;
}

function safeStaticPath(root, requestPath) {
  const decoded = decodeURIComponent(requestPath);
  const relative = decoded.replace(/^\/+/, "") || "index.html";
  const resolved = path.resolve(root, relative);
  if (!resolved.startsWith(root)) return null;
  return resolved;
}

function contentTypeFor(filePath) {
  if (filePath.endsWith(".html")) return "text/html; charset=utf-8";
  if (filePath.endsWith(".js")) return "text/javascript; charset=utf-8";
  if (filePath.endsWith(".css")) return "text/css; charset=utf-8";
  if (filePath.endsWith(".json")) return "application/json; charset=utf-8";
  if (filePath.endsWith(".svg")) return "image/svg+xml";
  return "application/octet-stream";
}

function sendStatic(res, pathname) {
  let root = webPublicRoot;
  let requestPath = pathname;
  if (pathname.startsWith("/src/")) {
    root = webSrcRoot;
    requestPath = pathname.replace(/^\/src\//, "/");
  }

  let filePath = safeStaticPath(root, requestPath);
  if (!filePath || !existsSync(filePath)) {
    filePath = path.join(webPublicRoot, "index.html");
  }
  const body = readFileSync(filePath);
  res.writeHead(200, {
    "content-type": contentTypeFor(filePath),
    "content-length": body.length
  });
  res.end(body);
}

async function handleApi(req, res, url) {
  const { pathname } = url;
  const method = req.method || "GET";

  if (method === "GET" && pathname === "/api/health") {
    sendJson(res, 200, {
      ok: true,
      app: "musewright",
      dataDir: store.dataDir,
      dbPath: store.dbPath
    });
    return;
  }

  if (method === "GET" && pathname === "/api/projects") {
    sendJson(res, 200, { projects: store.listProjects() });
    return;
  }

  if (method === "POST" && pathname === "/api/projects") {
    const input = await readJson(req);
    sendJson(res, 201, { project: store.createProject(input) });
    return;
  }

  let params = routeParams(pathname, "/api/projects/:projectId");
  if (params && method === "GET") {
    const project = store.getProject(params.projectId);
    if (!project) {
      sendError(res, 404, "Project not found");
      return;
    }
    sendJson(res, 200, { project });
    return;
  }

  params = routeParams(pathname, "/api/projects/:projectId/manuscript-nodes");
  if (params && method === "GET") {
    const project = store.getProject(params.projectId);
    if (!project) {
      sendError(res, 404, "Project not found");
      return;
    }
    sendJson(res, 200, { nodes: store.listManuscriptNodes(params.projectId) });
    return;
  }

  if (params && method === "POST") {
    const input = await readJson(req);
    const project = store.getProject(params.projectId);
    if (!project) {
      sendError(res, 404, "Project not found");
      return;
    }
    const node = store.createManuscriptNode(params.projectId, input);
    sendJson(res, 201, { node });
    return;
  }

  params = routeParams(pathname, "/api/manuscript-nodes/:nodeId");
  if (params && method === "GET") {
    const node = store.getManuscriptNode(params.nodeId);
    if (!node) {
      sendError(res, 404, "Manuscript node not found");
      return;
    }
    const metadata = node.type === "scene" ? store.getSceneMetadata(node.id) : null;
    sendJson(res, 200, { node, metadata, metrics: textMetrics(node.content_markdown) });
    return;
  }

  if (params && method === "PATCH") {
    const input = await readJson(req);
    const node = store.updateManuscriptNode(params.nodeId, input);
    if (!node) {
      sendError(res, 404, "Manuscript node not found");
      return;
    }
    sendJson(res, 200, { node, metrics: textMetrics(node.content_markdown) });
    return;
  }

  params = routeParams(pathname, "/api/manuscript-nodes/:nodeId/scene-metadata");
  if (params && method === "GET") {
    const metadata = store.getSceneMetadata(params.nodeId);
    if (!metadata) {
      sendError(res, 404, "Scene metadata not found");
      return;
    }
    sendJson(res, 200, { metadata });
    return;
  }

  if (params && method === "PATCH") {
    const input = await readJson(req);
    const metadata = store.updateSceneMetadata(params.nodeId, input);
    if (!metadata) {
      sendError(res, 404, "Scene metadata not found");
      return;
    }
    sendJson(res, 200, { metadata });
    return;
  }

  params = routeParams(pathname, "/api/projects/:projectId/canon-entities");
  if (params && method === "GET") {
    sendJson(res, 200, { entities: store.listCanonEntities(params.projectId) });
    return;
  }

  if (params && method === "POST") {
    const input = await readJson(req);
    sendJson(res, 201, { entity: store.createCanonEntity(params.projectId, input) });
    return;
  }

  params = routeParams(pathname, "/api/projects/:projectId/research-notes");
  if (params && method === "GET") {
    sendJson(res, 200, { notes: store.listResearchNotes(params.projectId) });
    return;
  }

  if (params && method === "POST") {
    const input = await readJson(req);
    sendJson(res, 201, { note: store.createResearchNote(params.projectId, input) });
    return;
  }

  params = routeParams(pathname, "/api/projects/:projectId/arc-records");
  if (params && method === "GET") {
    sendJson(res, 200, { arcs: store.listArcRecords(params.projectId) });
    return;
  }

  if (params && method === "POST") {
    const input = await readJson(req);
    sendJson(res, 201, { arc: store.createArcRecord(params.projectId, input) });
    return;
  }

  sendError(res, 404, "API route not found");
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://${host}:${port}`);
  try {
    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url);
      return;
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      sendError(res, 405, "Method not allowed");
      return;
    }
    sendStatic(res, url.pathname);
  } catch (error) {
    sendError(res, 500, "Internal server error", error.message);
  }
});

process.on("SIGINT", () => {
  store.close();
  process.exit(0);
});

server.listen(port, host, () => {
  console.log(`Musewright dev server: http://${host}:${port}`);
  console.log(`Data directory: ${store.dataDir}`);
});
