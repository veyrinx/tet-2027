const ADMIN_PATH_PATTERN = /^[A-Za-z0-9_-]+$/;

export function getAdminPath(): string {
  const raw = (process.env.NEXT_PUBLIC_ADMIN_PATH ?? "")
    .trim()
    .replace(/^\/+|\/+$/g, "");
  if (raw && raw !== "admin" && ADMIN_PATH_PATTERN.test(raw)) {
    return raw;
  }
  return "admin";
}

export function adminHref(path = ""): string {
  const base = `/${getAdminPath()}`;
  if (!path || path === "/") {
    return base;
  }
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
