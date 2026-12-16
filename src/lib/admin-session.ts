export const ADMIN_COOKIE_NAME = "vt_admin_session";
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

const DEFAULT_DEV_PASSWORD = "vieture2027";
const encoder = new TextEncoder();

export function getAdminPassword(): string | null {
  const configured = process.env.ADMIN_PASSWORD?.trim();
  if (configured) {
    return configured;
  }
  return process.env.NODE_ENV === "production" ? null : DEFAULT_DEV_PASSWORD;
}

export function isDefaultDevPassword(): boolean {
  return (
    !process.env.ADMIN_PASSWORD?.trim() &&
    process.env.NODE_ENV !== "production"
  );
}

export function getSessionSecret(): string | null {
  return process.env.ADMIN_SESSION_SECRET?.trim() || getAdminPassword();
}

async function sha256(value: string): Promise<Uint8Array> {
  const digest = await crypto.subtle.digest("SHA-256", encoder.encode(value));
  return new Uint8Array(digest);
}

function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) {
    return false;
  }
  let diff = 0;
  for (let index = 0; index < a.length; index += 1) {
    diff |= a[index] ^ b[index];
  }
  return diff === 0;
}

export async function verifyAdminPassword(
  input: string,
): Promise<{ ok: boolean; reason?: "unconfigured" | "invalid" }> {
  const expected = getAdminPassword();
  if (!expected) {
    return { ok: false, reason: "unconfigured" };
  }
  const [inputHash, expectedHash] = await Promise.all([
    sha256(input),
    sha256(expected),
  ]);
  return constantTimeEqual(inputHash, expectedHash)
    ? { ok: true }
    : { ok: false, reason: "invalid" };
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) {
    binary += String.fromCharCode(byte);
  }
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

function fromBase64Url(value: string): Uint8Array {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes;
}

async function getHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"],
  );
}

function sessionPayload(expires: string): string {
  return `admin:${expires}`;
}

export async function createSessionToken(
  now: number = Date.now(),
): Promise<string | null> {
  const secret = getSessionSecret();
  if (!secret) {
    return null;
  }
  const expires = String(now + ADMIN_SESSION_MAX_AGE_SECONDS * 1000);
  const key = await getHmacKey(secret);
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(sessionPayload(expires)),
  );
  return `${expires}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function verifySessionToken(
  token: string,
  now: number = Date.now(),
): Promise<boolean> {
  const secret = getSessionSecret();
  if (!secret) {
    return false;
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return false;
  }

  const [expiresRaw, signatureRaw] = parts;
  const expires = Number(expiresRaw);
  if (!Number.isFinite(expires) || expires <= now) {
    return false;
  }

  let signature: Uint8Array;
  try {
    signature = fromBase64Url(signatureRaw);
  } catch {
    return false;
  }

  const key = await getHmacKey(secret);
  return crypto.subtle.verify(
    "HMAC",
    key,
    signature as unknown as BufferSource,
    encoder.encode(sessionPayload(expiresRaw)),
  );
}
