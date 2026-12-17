import type { AdminRole } from "@/lib/store/types";

export const ADMIN_COOKIE_NAME = "vt_admin_session";
export const ADMIN_SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7;

const DEFAULT_DEV_PASSWORD = "vieture2027";
const encoder = new TextEncoder();

export type AdminSession = {
  username: string;
  role: AdminRole;
  expires: number;
};

export function getAdminPassword(): string | null {
  const configured = process.env.ADMIN_PASSWORD?.trim();
  if (configured) {
    return configured;
  }
  return process.env.NODE_ENV === "production" ? null : DEFAULT_DEV_PASSWORD;
}

export function getAdminUsername(): string {
  return process.env.ADMIN_USERNAME?.trim().toLowerCase() || "admin";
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

function encodePayload(payload: string): string {
  return toBase64Url(encoder.encode(payload));
}

function decodePayload(encoded: string): string | null {
  try {
    return new TextDecoder().decode(fromBase64Url(encoded));
  } catch {
    return null;
  }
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

export async function createSessionToken(
  now: number = Date.now(),
  session: { username?: string; role?: AdminRole } = {},
): Promise<string | null> {
  const secret = getSessionSecret();
  if (!secret) {
    return null;
  }
  const expires = String(now + ADMIN_SESSION_MAX_AGE_SECONDS * 1000);
  const username = (session.username ?? getAdminUsername()).toLowerCase();
  const role: AdminRole = session.role ?? "owner";
  const payload = encodePayload(`v2|${encodePayload(username)}|${role}|${expires}`);
  const key = await getHmacKey(secret);
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(payload),
  );
  return `${payload}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function readSessionToken(
  token: string,
  now: number = Date.now(),
): Promise<AdminSession | null> {
  const secret = getSessionSecret();
  if (!secret) {
    return null;
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return null;
  }
  const [first, signatureRaw] = parts;

  let signature: Uint8Array;
  try {
    signature = fromBase64Url(signatureRaw);
  } catch {
    return null;
  }

  const key = await getHmacKey(secret);

  const legacyExpires = Number(first);
  const decoded = Number.isFinite(legacyExpires)
    ? null
    : decodePayload(first);

  const payloadBytes = decoded
    ? encoder.encode(decoded)
    : encoder.encode(`admin:${first}`);

  const valid = await crypto.subtle.verify(
    "HMAC",
    key,
    signature as unknown as BufferSource,
    payloadBytes,
  );
  if (!valid) {
    return null;
  }

  if (!decoded) {
    if (!Number.isFinite(legacyExpires) || legacyExpires <= now) {
      return null;
    }
    return {
      username: "admin",
      role: "owner",
      expires: legacyExpires,
    };
  }

  const fields = decoded.split("|");
  if (fields.length !== 4 || fields[0] !== "v2") {
    return null;
  }
  const username = decodePayload(fields[1]);
  const role = fields[2];
  const expires = Number(fields[3]);
  if (
    !username ||
    (role !== "owner" && role !== "staff") ||
    !Number.isFinite(expires) ||
    expires <= now
  ) {
    return null;
  }

  return { username, role, expires };
}

export async function verifySessionToken(
  token: string,
  now: number = Date.now(),
): Promise<boolean> {
  return (await readSessionToken(token, now)) !== null;
}
