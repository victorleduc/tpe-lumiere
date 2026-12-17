async function withCharset(resp) {
  const ct = resp.headers.get("content-type") || "";
  if (/^text\/(html|css)|javascript/.test(ct) && !/charset/i.test(ct)) {
    const h = new Headers(resp.headers);
    h.set("content-type", ct + "; charset=utf-8");
    return new Response(resp.body, { status: resp.status, headers: h });
  }
  return resp;
}

export default {
  async fetch(request, env) {
    return withCharset(await handle(request, env));
  },
};

async function handle(request, env) {
  const url = new URL(request.url);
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
