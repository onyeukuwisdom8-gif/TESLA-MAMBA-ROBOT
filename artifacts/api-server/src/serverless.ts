import { createServer } from "node:http";
import app from "./app";
import { attachMarketStream } from "./market-stream";
import { initMarketControlPersistence, restoreMarketControls } from "./lib/market-control-persistence";

// Vercel serverless entry: export an HTTP server (not listen()) so Vercel
// can invoke it per request. The market WebSocket upgrade handler is
// attached to the same server; note Vercel functions do not hold long-lived
// WebSocket connections the way a persistent server does, so the stream may
// drop/reconnect and the client falls back to polling prices.
const server = createServer(app);
initMarketControlPersistence();
attachMarketStream(server);
void restoreMarketControls();

export default server;
