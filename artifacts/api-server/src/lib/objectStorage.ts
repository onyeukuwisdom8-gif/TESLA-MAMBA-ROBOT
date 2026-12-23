import { randomUUID } from "node:crypto";

// NOTE: uploads rely on the Replit object-storage sidecar, which does not
// exist on Vercel. Until PRIVATE_OBJECT_DIR + a real storage provider are
// configured, createPrivateUploadUrl throws and proof upload is unavailable.
const REPLIT_SIDECAR_ENDPOINT = "http://127.0.0.1:1106";

function parseObjectPath(path: string) {
  const parts = `/${path}`.replace(/^\/+/, "/").split("/");
  if (parts.length < 3) throw new Error("Invalid object storage path.");
  return { bucketName: parts[1], objectName: parts.slice(2).join("/") };
}

export async function createPrivateUploadUrl() {
  const privateDir = process.env.PRIVATE_OBJECT_DIR;
  if (!privateDir) throw new Error("Private object storage is not configured.");

  const { bucketName, objectName } = parseObjectPath(
    `${privateDir.replace(/\/$/, "")}/uploads/${randomUUID()}`,
  );
  const request = {
    bucket_name: bucketName,
    object_name: objectName,
    method: "PUT",
    expires_at: new Date(Date.now() + 15 * 60_000).toISOString(),
  };
  const response = await fetch(`${REPLIT_SIDECAR_ENDPOINT}/object-storage/signed-object-url`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(request),
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) throw new Error("Could not create an upload URL.");
  const { signed_url: uploadUrl } = await response.json() as { signed_url?: string };
  if (!uploadUrl) throw new Error("Object storage returned an invalid upload URL.");

  return { uploadUrl, objectPath: `/objects/uploads/${objectName.split("/").pop()}` };
}