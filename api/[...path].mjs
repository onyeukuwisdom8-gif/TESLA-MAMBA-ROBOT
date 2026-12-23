// Vercel catch-all function for /api/*. The real handler is the esbuild
// bundle produced by `pnpm --filter @workspace/api-server build` during
// the Vercel build (see vercel.json buildCommand).
import server from "../artifacts/api-server/dist/serverless.mjs";

export default server;
