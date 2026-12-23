import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type { Socket } from "node:net";
import app from "./app";
import { attachMarketStream } from "./market-stream";
import { initMarketControlPersistence, restoreMarketControls } from "./lib/market-control-persistence";

// Vercel rewrites every /api/* request to /api/index and captures the nested
// path in __tesla_api_path (see vercel.json), because a plain function file
// only matches one path segment and nested routes such as /api/nova/me
// would otherwise 404 before reaching Express. Rebuild the original URL
// here so Express, the Clerk proxy and the market-stream upgrade handler
// all see the real path. If Vercel already preserves the original URL, the
// reconstruction yields the same path, so this is safe either way. Direct
// hits without the parameter are left untouched.
const API_PATH_PARAM = "__tesla_api_path";

function normalizeApiUrl(req: IncomingMessage): boolean {
  let url: URL;
  try {
    url = new URL(req.url ?? "/", "http://localhost");
  } catch {
    return false;
  }
  const capturedValues = url.searchParams.getAll(API_PATH_PARAM);
  const captured = capturedValues.length > 0 ? capturedValues[capturedValues.length - 1] : null;
  if (captured === null) return true;
  url.searchParams.delete(API_PATH_PARAM);

  const rawSegments = captured.split("/").filter((segment) => segment.length > 0);
  const segments: string[] = [];
  for (const raw of rawSegments) {
    let segment: string;
    try {
      segment = decodeURIComponent(raw);
    } catch {
      return false;
    }
    if (
      segment === "." ||
      segment === ".." ||
      segment.includes("/") ||
      segment.includes("\\") ||
      segment.includes("\0")
    ) {
      return false;
    }
    segments.push(encodeURIComponent(segment));
  }

  const pathname = segments.length > 0 ? `/api/${segments.join("/")}` : "/api";
  const query = url.searchParams.toString();
  req.url = query ? `${pathname}?${query}` : pathname;
  return true;
}

function rejectInvalidApiPath(res: ServerResponse) {
  const body = JSON.stringify({ error: "Invalid API path.", code: "INVALID_API_PATH" });
  res.writeHead(400, { "content-type": "application/json", "content-length": Buffer.byteLength(body) });
  res.end(body);
}

// Vercel serverless entry: export an HTTP server (not listen()) so Vercel
// can invoke it per request. The market WebSocket upgrade handler is
// attached to the same server; note Vercel functions do not hold long-lived
// WebSocket connections the way a persistent server does, so the stream may
// drop/reconnect and the client falls back to polling prices.
const server = createServer((req, res) => {
  if (!normalizeApiUrl(req)) {
    rejectInvalidApiPath(res);
    return;
  }
  app(req, res);
});
// Registered before attachMarketStream so the upgrade handler below sees the
// normalized /api/market-stream pathname.
server.on("upgrade", (req: IncomingMessage, socket: Socket) => {
  if (!normalizeApiUrl(req)) {
    socket.write("HTTP/1.1 400 Bad Request\r\nContent-Type: application/json\r\n\r\n{\"error\":\"Invalid API path.\",\"code\":\"INVALID_API_PATH\"}");
    socket.destroy();
  }
});
initMarketControlPersistence();
attachMarketStream(server);
void restoreMarketControls();

export default server;
