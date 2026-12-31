/**
 * PIDANZZ Multi-Site Edge Router (Cloudflare Workers)
 * Maps incoming Host headers (e.g. game.pidanzz.com) to pre-rendered Next.js site routes (/sites/<slug>/)
 * with Early Hints Link preload headers, Vary: Accept-Encoding, and PoP caching when accessed directly.
 */
const HOST_TO_SITE = {
  'game.pidanzz.com': '/sites/game',
};

const GAME_SUBPAGE_PREFIXES = ['/abyss-chronicle', '/bamboo-guardians', '/last-beacon', '/guides'];
const BYPASS_PREFIXES = ['/_next/', '/sites/', '/favicon', '/icon', '/robots.txt', '/sitemap.xml'];
const COMPRESSIBLE_RE = /^(text\/|application\/(?:javascript|json)|image\/svg\+xml)/i;

const EARLY_HINTS_LINKS = {
  '/': '</sites/game/shadow-realm-cover-card.webp>; rel=preload; as=image; fetchpriority=high, </sites/game/panda-bg-card.webp>; rel=preload; as=image; fetchpriority=high, </sites/game/beacon-shot-cinema-card.webp>; rel=preload; as=image; fetchpriority=high',
  '/abyss-chronicle': '</sites/game/shadow-realm-cover.webp>; rel=preload; as=image; fetchpriority=high',
  '/abyss-chronicle/': '</sites/game/shadow-realm-cover.webp>; rel=preload; as=image; fetchpriority=high',
  '/bamboo-guardians': '</sites/game/panda-bg.webp>; rel=preload; as=image; fetchpriority=high, </sites/game/panda-shot-boss.webp>; rel=preload; as=image; fetchpriority=high',
  '/bamboo-guardians/': '</sites/game/panda-bg.webp>; rel=preload; as=image; fetchpriority=high, </sites/game/panda-shot-boss.webp>; rel=preload; as=image; fetchpriority=high',
  '/last-beacon': '</sites/game/beacon-shot-cinema.webp>; rel=preload; as=image; fetchpriority=high, </sites/game/beacon-shot-superlaser.webp>; rel=preload; as=image; fetchpriority=high',
  '/last-beacon/': '</sites/game/beacon-shot-cinema.webp>; rel=preload; as=image; fetchpriority=high, </sites/game/beacon-shot-superlaser.webp>; rel=preload; as=image; fetchpriority=high',
};

function getCacheControl(pathname) {
  if (pathname.startsWith('/_next/static/')) {
    return 'public, max-age=31536000, immutable';
  }
  if (/\.(webp|png|jpg|jpeg|svg|ico|woff2|mp4)$/i.test(pathname)) {
    return 'public, max-age=604800, s-maxage=604800, stale-while-revalidate=2592000';
  }
  if (pathname.endsWith('.json')) {
    return 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800';
  }
  if (pathname === '/robots.txt' || pathname === '/sitemap.xml') {
    return 'public, max-age=3600, s-maxage=3600';
  }
  return 'public, max-age=180, s-maxage=3600, stale-while-revalidate=86400';
}

function appendVary(headers, token) {
  const existing = headers.get('Vary');
  if (!existing) {
    headers.set('Vary', token);
    return;
  }
  const parts = existing.split(',').map((s) => s.trim().toLowerCase());
  if (parts.includes('*') || parts.includes(token.toLowerCase())) return;
  headers.set('Vary', `${existing}, ${token}`);
}

function makeCacheKey(url) {
  const keyUrl = new URL(url.toString());
  for (const key of [...keyUrl.searchParams.keys()]) {
    if (/^(utm_|fbclid$|gclid$)/i.test(key)) {
      keyUrl.searchParams.delete(key);
    }
  }
  return new Request(keyUrl.toString(), { method: 'GET' });
}

function decorateResponse(response, pathname) {
  if (!response || response.status !== 200) return response;
  const headers = new Headers(response.headers);
  headers.set('Cache-Control', getCacheControl(pathname));
  const contentType = headers.get('Content-Type') || '';
  if (COMPRESSIBLE_RE.test(contentType)) {
    appendVary(headers, 'Accept-Encoding');
  }
  const linkHeader = EARLY_HINTS_LINKS[pathname];
  if (linkHeader && !headers.has('Link')) {
    headers.set('Link', linkHeader);
  }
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
    // Skip redundant caches.default lookup/put when called behind i-upgrade gateway Worker
    const viaGateway = request.headers.get('X-Internal-Gateway') === '1';
    const isCacheableGet = !viaGateway && request.method === 'GET' && !request.headers.has('Range');

    const cache = isCacheableGet && typeof caches !== 'undefined' ? caches.default : null;
    const cacheKey = cache ? makeCacheKey(url) : null;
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
    const finalResp = decorateResponse(raw, pathname);

    if (cache && cacheKey && finalResp.status === 200) {
      ctx.waitUntil(cache.put(cacheKey, finalResp.clone()));
    }
    return finalResp;
  },
};
