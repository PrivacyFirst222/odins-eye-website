// Host routing for myscanist.com. Pure logic, no I/O, so it can be tested
// without the Vercel runtime. middleware.js applies the result.

export const SCANIST_HOSTS = new Set(["myscanist.com", "www.myscanist.com"]);

export function normalizeHost(hostHeader) {
  if (hostHeader == null) return "";
  const first = String(hostHeader).split(",")[0].trim().toLowerCase();
  const noDot = first.endsWith(".") ? first.slice(0, -1) : first;
  if (!noDot) return "";
  if (noDot.startsWith("[")) {
    const end = noDot.indexOf("]");
    return end === -1 ? noDot : noDot.slice(0, end + 1);
  }
  const colon = noDot.lastIndexOf(":");
  if (colon > -1 && /^\d+$/.test(noDot.slice(colon + 1))) {
    return noDot.slice(0, colon);
  }
  return noDot;
}

// Map a public pathname on myscanist.com to a file under /scanist.
// Returns null when the path is already inside that folder, or is unsafe.
export function scanistDestination(pathname) {
  if (typeof pathname !== "string" || !pathname.startsWith("/")) return null;
  if (pathname.includes("\\") || pathname.includes("\0")) return null;
  if (pathname === "/scanist" || pathname.startsWith("/scanist/")) return null;
  if (pathname === "/" || pathname === "/index.html") return "/scanist/index.html";
  return "/scanist" + pathname;
}
