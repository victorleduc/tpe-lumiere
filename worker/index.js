const ROUTES = {
  "/conclusion": {
    "file": "/pages/conclusion.html",
    "title": "Conclusion - TPE - Vitesse de la lumière",
    "section": ""
  },
  "/experiences/conclusion": {
    "file": "/pages/experiences/conclusion.html",
    "title": "Conclusion II - TPE - Vitesse de la lumière",
    "section": "experiences"
  },
  "/experiences/fizeau": {
    "file": "/pages/experiences/fizeau.html",
    "title": "II.2 - TPE - Vitesse de la lumière",
    "section": "experiences"
  },
  "/experiences/foucault": {
    "file": "/pages/experiences/foucault.html",
    "title": "II.3 - TPE - Vitesse de la lumière",
    "section": "experiences"
  },
  "/experiences/introduction": {
    "file": "/pages/experiences/introduction.html",
    "title": "Introduction II - TPE - Vitesse de la lumière",
    "section": "experiences"
  },
  "/experiences/romer": {
    "file": "/pages/experiences/romer.html",
    "title": "II.1 - TPE - Vitesse de la lumière",
    "section": "experiences"
  },
  "/impressions_equipe": {
    "file": "/pages/impressions_equipe.html",
    "title": "L'équipe - TPE - Vitesse de la lumière",
    "section": ""
  },
  "/": {
    "file": "/pages/index.html",
    "title": "Accueil - TPE - Vitesse de la lumière",
    "section": ""
  },
  "/introduction": {
    "file": "/pages/introduction.html",
    "title": "Introduction - TPE - Vitesse de la lumière",
    "section": ""
  },
  "/la_nature_de_la_lumiere/conclusion": {
    "file": "/pages/la_nature_de_la_lumiere/conclusion.html",
    "title": "Conclusion I - TPE - Vitesse de la lumière",
    "section": "la_nature_de_la_lumiere"
  },
  "/la_nature_de_la_lumiere/idee_theorie_corpusculaire": {
    "file": "/pages/la_nature_de_la_lumiere/idee_theorie_corpusculaire.html",
    "title": "I.1 - TPE - Vitesse de la lumière",
    "section": "la_nature_de_la_lumiere"
  },
  "/la_nature_de_la_lumiere/idee_theorie_ondulatoire": {
    "file": "/pages/la_nature_de_la_lumiere/idee_theorie_ondulatoire.html",
    "title": "I.2 - TPE - Vitesse de la lumière",
    "section": "la_nature_de_la_lumiere"
  },
  "/la_nature_de_la_lumiere/introduction": {
    "file": "/pages/la_nature_de_la_lumiere/introduction.html",
    "title": "Introduction I - TPE - Vitesse de la lumière",
    "section": "la_nature_de_la_lumiere"
  },
  "/la_nature_de_la_lumiere/triomphe_theorie_ondulatoire": {
    "file": "/pages/la_nature_de_la_lumiere/triomphe_theorie_ondulatoire.html",
    "title": "I.3 - TPE - Vitesse de la lumière",
    "section": "la_nature_de_la_lumiere"
  },
  "/lexique": {
    "file": "/pages/lexique.html",
    "title": "Lexique - TPE - Vitesse de la lumière",
    "section": ""
  },
  "/lumiere_electromagnetique/conclusion": {
    "file": "/pages/lumiere_electromagnetique/conclusion.html",
    "title": "Conclusion III - TPE - Vitesse de la lumière",
    "section": "lumiere_electromagnetique"
  },
  "/lumiere_electromagnetique/debuts_electromagnetisme": {
    "file": "/pages/lumiere_electromagnetique/debuts_electromagnetisme.html",
    "title": "III.1 - TPE - Vitesse de la lumière",
    "section": "lumiere_electromagnetique"
  },
  "/lumiere_electromagnetique/introduction": {
    "file": "/pages/lumiere_electromagnetique/introduction.html",
    "title": "Introduction I - TPE - Vitesse de la lumière",
    "section": "lumiere_electromagnetique"
  },
  "/lumiere_electromagnetique/maxwell": {
    "file": "/pages/lumiere_electromagnetique/maxwell.html",
    "title": "III.2 - TPE - Vitesse de la lumière",
    "section": "lumiere_electromagnetique"
  },
  "/lumiere_electromagnetique/vitesse_onde_vitesse_lumiere": {
    "file": "/pages/lumiere_electromagnetique/vitesse_onde_vitesse_lumiere.html",
    "title": "III.3 - TPE - Vitesse de la lumière",
    "section": "lumiere_electromagnetique"
  },
  "/mathematiques": {
    "file": "/pages/mathematiques.html",
    "title": "Intermède mathématique - TPE - Vitesse de la lumière",
    "section": ""
  },
  "/notre_mesure/conclusion": {
    "file": "/pages/notre_mesure/conclusion.html",
    "title": "Conclusion IV - TPE - Vitesse de la lumière",
    "section": "notre_mesure"
  },
  "/notre_mesure/experience": {
    "file": "/pages/notre_mesure/experience.html",
    "title": "IV.3 - TPE - Vitesse de la lumière",
    "section": "notre_mesure"
  },
  "/notre_mesure/four_micro_ondes": {
    "file": "/pages/notre_mesure/four_micro_ondes.html",
    "title": "IV.1 - TPE - Vitesse de la lumière",
    "section": "notre_mesure"
  },
  "/notre_mesure/introduction": {
    "file": "/pages/notre_mesure/introduction.html",
    "title": "Introduction IV - TPE - Vitesse de la lumière",
    "section": "notre_mesure"
  },
  "/notre_mesure/ondes_stationnaires": {
    "file": "/pages/notre_mesure/ondes_stationnaires.html",
    "title": "IV.2 - TPE - Vitesse de la lumière",
    "section": "notre_mesure"
  },
  "/sommaire": {
    "file": "/pages/sommaire.html",
    "title": "Sommaire - TPE - Vitesse de la lumière",
    "section": ""
  },
  "/sources": {
    "file": "/pages/sources.html",
    "title": "Source - TPE - Vitesse de la lumière",
    "section": ""
  }
};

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

function cleanPathOf(pathname) {
  if (pathname === "/index.html" || pathname === "/index-2.html") return "/";
  if (pathname.length > 1 && pathname.endsWith("/")) {
    pathname = pathname.slice(0, -1);
  }
  if (pathname.endsWith(".html") && !pathname.startsWith("/pages/")) {
    pathname = pathname.slice(0, -5);
  }
  return pathname || "/";
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    return withHeaders(await handle(request, env, url), url.pathname);
  },
};

async function handle(request, env, url) {
  const targetClean = cleanPathOf(url.pathname);

  if (
    url.hostname === "www.tpe-lumiere.fr" ||
    (url.hostname === "tpe-lumiere.fr" && url.protocol === "http:")
  ) {
    url.hostname = "tpe-lumiere.fr";
    url.protocol = "https:";
    url.port = "";
    url.pathname = targetClean;
    return Response.redirect(url.toString(), 301);
  }

  if (
    url.pathname !== targetClean &&
    !url.pathname.startsWith("/pages/") &&
    ROUTES[targetClean]
  ) {
    url.pathname = targetClean;
    return Response.redirect(url.toString(), 301);
  }

  const route = ROUTES[url.pathname];
  if (route) {
    const shellUrl = new URL("/index.html", request.url);
    if (url.pathname === "/") {
      return env.ASSETS.fetch(new Request(shellUrl.toString(), request));
    }
    const fragUrl = new URL(route.file, request.url);
    const [shellResp, fragResp] = await Promise.all([
      env.ASSETS.fetch(new Request(shellUrl.toString(), request)),
      env.ASSETS.fetch(new Request(fragUrl.toString(), request)),
    ]);
    if (!shellResp.ok || !fragResp.ok) {
      return shellResp;
    }
    let html = await shellResp.text();
    const frag = await fragResp.text();
    html = html.replace(
      /<title>[^<]*<\/title>/,
      "<title>" + route.title + "</title>"
    );
    html = html.replace(
      '<div id="right" data-section="">',
      '<div id="right" data-section="' + (route.section || "") + '">'
    );
    html = html.replace(
      /<!-- SSR_CONTENT_START -->[\s\S]*?<!-- SSR_CONTENT_END -->/,
      "<!-- SSR_CONTENT_START -->\n" + frag.trim() + "\n<!-- SSR_CONTENT_END -->"
    );
    return new Response(html, {
      status: 200,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "public, max-age=0, must-revalidate",
      },
    });
  }

  return env.ASSETS.fetch(request);
}
