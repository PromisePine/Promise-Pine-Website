// The sharing URL is stored only in the Cloudflare runtime secret.
export function onRequestGet({ env }) {
  const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer" };
  let target;
  try {
    target = new URL(env.SELENA_JEREMIAH_DOWNLOAD);
    if (target.protocol !== "https:" || target.hostname !== "1drv.ms" || target.username || target.password) throw new Error("Invalid configuration");
  } catch {
    return new Response("Downloads are temporarily unavailable. Please contact Promise Pine.", { status: 503, headers: { ...headers, "Content-Type": "text/plain; charset=utf-8" } });
  }
  return new Response(null, { status: 302, headers: { ...headers, Location: target.href } });
}
