// myscanist.com and www.myscanist.com serve the scanist/ folder at the domain root.
// vercel.json declares the same host rewrites. Those rewrites run only after the
// filesystem is checked, and this deployment also has pages at the real root
// (the Odin's Eye studio site). Without this middleware, myscanist.com/ would
// serve that studio homepage. Middleware runs first and rewrites only these hosts.
// Every other host, including odinseyeapps.com, continues unchanged.

import { next, rewrite } from "@vercel/functions";
import { SCANIST_HOSTS, normalizeHost, scanistDestination } from "./scanist/host-rewrite.mjs";

export default function middleware(request) {
  const host = normalizeHost(request.headers.get("host"));
  if (!SCANIST_HOSTS.has(host)) return next();

  const url = new URL(request.url);
  const destination = scanistDestination(url.pathname);
  if (!destination) return next();

  url.pathname = destination;
  return rewrite(url);
}
