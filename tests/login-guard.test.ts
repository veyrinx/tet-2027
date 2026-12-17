import { describe, expect, it } from "vitest";
import {
  LOGIN_MAX_ATTEMPTS_PER_IP,
  LOGIN_MAX_ATTEMPTS_PER_USER,
  computeLockStatus,
} from "../src/lib/store/login-guard";

const now = Date.now();
const minutesAgo = (minutes: number) => now - minutes * 60 * 1000;

describe("computeLockStatus", () => {
  it("allows login under threshold", () => {
    const status = computeLockStatus({
      ipAttempts: Array.from({ length: LOGIN_MAX_ATTEMPTS_PER_USER - 1 }, () => minutesAgo(1)),
      userAttempts: Array.from({ length: LOGIN_MAX_ATTEMPTS_PER_USER - 1 }, () => minutesAgo(1)),
    });
    expect(status.locked).toBe(false);
  });

  it("locks account after too many failures for username", () => {
    const attempts = Array.from(
      { length: LOGIN_MAX_ATTEMPTS_PER_USER },
      (_, index) => minutesAgo(14 - index * 3),
    );
    const status = computeLockStatus({ ipAttempts: [], userAttempts: attempts });
    expect(status.locked).toBe(true);
    expect(status.scope).toBe("account");
    expect(status.retryAfterSeconds).toBeGreaterThan(0);
  });

  it("locks IP after too many failures from same IP", () => {
    const attempts = Array.from(
      { length: LOGIN_MAX_ATTEMPTS_PER_IP },
      () => minutesAgo(5),
    );
    const status = computeLockStatus({ ipAttempts: attempts, userAttempts: [] });
    expect(status.locked).toBe(true);
    expect(status.scope).toBe("ip");
  });

  it("ignores attempts outside the 15 minute window", () => {
    const attempts = Array.from(
      { length: LOGIN_MAX_ATTEMPTS_PER_USER },
      () => minutesAgo(20),
    );
    const status = computeLockStatus({ ipAttempts: attempts, userAttempts: attempts });
    expect(status.locked).toBe(false);
  });
});
