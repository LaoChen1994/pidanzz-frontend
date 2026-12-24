/**
 * PIDANZZ Multi-Site Edge Router (Cloudflare Workers)
 * Maps incoming Host headers (e.g. game.pidanzz.com) to pre-rendered Next.js site routes (/sites/<slug>/)
 * with aggressive Edge Cache + immutable static Cache-Control headers for instant global loads!
 */
const HOST_TO_SITE = {
  'game.pidanzz.com': '/sites/game',
};

const GAME_SUBPAGE_PREFIXES = ['/bamboo-guardians', '/last-beacon', '/guides'];
const BYPASS_PREFIXES = ['/_next/', '/sites/', '/favicon', '/icon', '/robots.txt', '/sitemap.xml'];

function getCacheControl(pathname) {
  if (pathname.startsWith('/_next/static/')) {
    return 'public, max-age=31536000, immutable';
  }
  if (/\.(webp|png|jpg|jpeg|svg|ico|woff2|mp4)$/i.test(pathname)) {
    return 'public, max-age=604800, s-maxage=604800, stale-while-revalidate=2592000';
  }
  if (pathname === '/robots.txt' || pathname === '/sitemap.xml') {
    return 'public, max-age=3600, s-maxage=3600';
  }
  return 'public, max-age=180, s-maxage=3600, stale-while-revalidate=86400';
}

function withCacheHeaders(response, pathname) {
  if (!response || response.status !== 200) return response;
  const headers = new Headers(response.headers);
  headers.set('Cache-Control', getCacheControl(pathname));
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;
    const isCacheableGet = request.method === 'GET' && !request.headers.has('Range');

    // Fast path: serve straight from Cloudflare Edge PoP Cache!
    const cache = typeof caches !== 'undefined' ? caches.default : null;
    const cacheKey = isCacheableGet ? new Request(url.toString(), { method: 'GET' }) : null;
    if (cache && cacheKey) {
      const cached = await cache.match(cacheKey);
      if (cached) return cached;
    }

    let assetRequest = request;

    if (!BYPASS_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
      const matchedSubpage = GAME_SUBPAGE_PREFIXES.find(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
      );
      if (matchedSubpage) {
        const target = new URL(url.toString());
        const hasExt = /\.[a-z0-9]+$/i.test(pathname);
        target.pathname = `/sites/game${hasExt || pathname.endsWith('/') ? pathname : `${pathname}/`}`;
        assetRequest = new Request(target, request);
      } else {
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
          assetRequest = new Request(target, request);
        }
      }
    }

    const raw = await env.ASSETS.fetch(assetRequest);
    const finalResp = withCacheHeaders(raw, pathname);

    if (cache && cacheKey && finalResp.status === 200) {
      ctx.waitUntil(cache.put(cacheKey, finalResp.clone()));
    }
    return finalResp;
  },
};
