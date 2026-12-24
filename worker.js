/**
 * PIDANZZ Multi-Site Edge Router (Cloudflare Workers)
 * Maps incoming Host headers (e.g. game.pidanzz.com) to pre-rendered Next.js site routes (/sites/<slug>/).
 */
const HOST_TO_SITE = {
  'game.pidanzz.com': '/sites/game',
};

const GAME_SUBPAGE_PREFIXES = ['/bamboo-guardians', '/last-beacon', '/guides'];
const BYPASS_PREFIXES = ['/_next/', '/sites/', '/favicon', '/icon', '/robots.txt', '/sitemap.xml'];

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    const { pathname } = url;

    // Pass static assets & direct site preview URLs straight to static bundle
    if (BYPASS_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
      return env.ASSETS.fetch(request);
    }

    // Rewrite clean game special page URLs & their Next.js RSC payloads (/bamboo-guardians/, /bamboo-guardians/index.txt, etc.)
    const matchedSubpage = GAME_SUBPAGE_PREFIXES.find(
      (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
    );
    if (matchedSubpage) {
      const target = new URL(url.toString());
      const hasExt = /\.[a-z0-9]+$/i.test(pathname);
      target.pathname = `/sites/game${hasExt || pathname.endsWith('/') ? pathname : `${pathname}/`}`;
      return env.ASSETS.fetch(new Request(target, request));
    }

    const hostHeader = request.headers.get('x-forwarded-host') || request.headers.get('host') || url.hostname;
    const host = hostHeader.split(':')[0].toLowerCase().trim();
    const siteBase = HOST_TO_SITE[host];

    if (siteBase) {
      const target = new URL(url.toString());
      const hasExt = /\.[a-z0-9]+$/i.test(pathname);
      if (pathname === '/' || pathname === '/index.html') {
        target.pathname = `${siteBase}/`;
      } else if (hasExt) {
        target.pathname = `${siteBase}${pathname}`;
      } else {
        target.pathname = `${siteBase}${pathname.endsWith('/') ? pathname : `${pathname}/`}`;
      }
      return env.ASSETS.fetch(new Request(target, request));
    }

    return env.ASSETS.fetch(request);
  },
};
