async function withHeaders(resp, pathname) {
  const h = new Headers(resp.headers);
  const ct = h.get("content-type") || "";
  if (/^text\/(html|css)|javascript/.test(ct) && !/charset/i.test(ct)) {
    h.set("content-type", ct + "; charset=utf-8");
  }
  if (resp.status === 200) {
    if (pathname.startsWith("/fonts/")) {
      h.set("cache-control", "public, max-age=31536000, immutable");
    } else if (
      pathname.startsWith("/images/") ||
      /\.(mp3|mp4|flv|swf|ico)$/i.test(pathname)
    ) {
      h.set("cache-control", "public, max-age=604800");
    }
  }
  return new Response(resp.body, { status: resp.status, headers: h });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    return withHeaders(await handle(request, env, url), url.pathname);
  },
};

async function handle(request, env, url) {
  if (
    url.hostname === "www.tpe-lumiere.fr" ||
    (url.hostname === "tpe-lumiere.fr" && url.protocol === "http:")
  ) {
    url.hostname = "tpe-lumiere.fr";
    url.protocol = "https:";
    url.port = "";
    if (url.pathname === "/index-2.html" || url.pathname === "/index.html") {
      url.pathname = "/";
    }
    return Response.redirect(url.toString(), 301);
  }
  if (url.pathname === "/index-2.html" || url.pathname === "/index.html") {
    url.pathname = "/";
    return Response.redirect(url.toString(), 301);
  }
  if (url.pathname.endsWith("/")) {
    const u = new URL(request.url);
    u.pathname += "index.html";
    return env.ASSETS.fetch(new Request(u.toString(), request));
  }
  return env.ASSETS.fetch(request);
}
