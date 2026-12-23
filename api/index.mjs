// Vercel function for /api/* (nested paths arrive via the vercel.json
// rewrite, which captures the full path for serverless URL normalization).
// The real handler is the esbuild
// bundle produced by `pnpm --filter @workspace/api-server build` during
// the Vercel build (see vercel.json buildCommand).
import server from "../artifacts/api-server/dist/serverless.mjs";

export default server;
