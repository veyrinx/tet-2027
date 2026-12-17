import { afterEach, describe, expect, it } from "vitest";
import {
  createSessionToken,
  getSessionSecret,
  readSessionToken,
  verifySessionToken,
} from "../src/lib/admin-session";

const originalSecret = process.env.ADMIN_SESSION_SECRET;
const originalPassword = process.env.ADMIN_PASSWORD;

afterEach(() => {
  if (originalSecret === undefined) {
    delete process.env.ADMIN_SESSION_SECRET;
  } else {
    process.env.ADMIN_SESSION_SECRET = originalSecret;
  }
  if (originalPassword === undefined) {
    delete process.env.ADMIN_PASSWORD;
  } else {
    process.env.ADMIN_PASSWORD = originalPassword;
  }
});

describe("admin session tokens", () => {
  it("creates and verifies a v2 token", async () => {
    process.env.ADMIN_SESSION_SECRET = "test-secret";
    process.env.ADMIN_PASSWORD = "test-password";
    const now = Date.now();
    const token = await createSessionToken(now, {
      username: "Admin",
      role: "staff",
    });
    expect(token).toBeTruthy();
    const session = await readSessionToken(token!, now);
    expect(session).toMatchObject({ username: "admin", role: "staff" });
    expect(await verifySessionToken(token!, now)).toBe(true);
  });

  it("rejects tampered and expired tokens", async () => {
    process.env.ADMIN_SESSION_SECRET = "test-secret";
    const now = Date.now();
    const token = await createSessionToken(now, {
      username: "admin",
      role: "owner",
    });
    expect(token).toBeTruthy();
    expect(await readSessionToken(`${token}x`, now)).toBeNull();
    expect(await readSessionToken(token!, now + 8 * 24 * 60 * 60 * 1000)).toBeNull();
  });

  it("still accepts legacy expires.sig tokens as owner", async () => {
    process.env.ADMIN_SESSION_SECRET = "legacy-secret";
    const expires = String(Date.now() + 60_000);
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(getSessionSecret()!),
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["sign"],
    );
    const signature = new Uint8Array(
      await crypto.subtle.sign("HMAC", key, encoder.encode(`admin:${expires}`)),
    );
    let binary = "";
    for (const byte of signature) binary += String.fromCharCode(byte);
    const sig = btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    const session = await readSessionToken(`${expires}.${sig}`, Date.now());
    expect(session).toMatchObject({ username: "admin", role: "owner" });
  });
});
