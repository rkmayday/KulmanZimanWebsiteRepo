// Whop hosting (Cloudflare Workers runtime): serve the static site at clean addresses.
//   kulmanziman.com/about        -> about.html
//   kulmanziman.com/ryderziman   -> ryderziman.html
//   kulmanziman.com/samples/...  -> samples/....html
// and forward the old live-site links to the new Ironpath sample.
//
// Clean addresses ask for the exact .html file FIRST: the host may answer any unknown address with the
// home page (200), so "try the plain path, then .html on a 404" would show the home page for every link.
const REDIRECTS = { '/get-started': '/products', '/bppress/ryder-ziman': '/bp/ryder-ziman', '/bmedia/ryder-ziman': '/bp/ryder-ziman', '/jlpress/ryder-ziman-4': '/jlmedia/ryder-ziman-bm', '/jlpress/ryder-ziman-1': '/jlmedia/ryder-ziman-1', '/jlpress/ryder-ziman-2': '/jlmedia/ryder-ziman-2', '/jlpress/ryder-ziman-bm': '/jlmedia/ryder-ziman-bm', '/gettyimage-ryder-ziman-1': '/jlmedia/ryder-ziman-1', '/gettyimage-ryder-ziman-2': '/jlmedia/ryder-ziman-2', '/gettyimage-ryder-ziman-4': '/jlmedia/ryder-ziman-bm', '/bmedia-ryder-ziman': '/bp/ryder-ziman', '/ryder-ziman-1': '/jlmedia/ryder-ziman-1', '/ryder-ziman-2': '/jlmedia/ryder-ziman-2', '/ryder-ziman-3': '/bp/ryder-ziman', '/gettyimage-ryder-ziman-3': '/bp/ryder-ziman', '/ryder-ziman-5': '/jlmedia/ryder-ziman-bm', '/fitness-sample': '/samples/ironpath', '/ironpath-app': '/samples/ironpath', '/rexkulman': '/about', '/samples/ashgrove': '/portfolio', '/concept3': '/', '/concept': '/', '/concept-pricing': '/products', '/concept-about': '/about', '/concept-portfolio': '/portfolio', '/concept-affiliates': '/affiliates', '/concept-help': '/help', '/concept-legal': '/legal', '/concept-ryder': '/ryderziman', '/concept-posts': '/posts' };

const GONE = new Set(['/bgcoverage/ryder-ziman', '/jlpress/ryder-ziman-5', '/gettyimage-ryder-ziman-5', '/ryder-ziman-7', '/gettyimage-ryder-ziman-6', '/images/ryder-ziman/ryder-ziman-7.jpg', '/images/ryder-ziman/ryder-ziman-6.jpg', '/ryder-ziman-2019', '/ryder-ziman-2019.html', '/images/ryder-ziman/ryder-ziman-5.jpg',
  '/ryder-ziman-4', '/ryder-ziman-4.html', '/gettyimage-ryder-ziman-5-feat-maxim-zhukovski', '/gettyimage-ryder-ziman-5-feat-maxim-zhukovski.html',
  '/ryder-ziman-6-feat-maxim-zhukovski', '/images/ryder-ziman/ryder-ziman-5-feat-maxim-zhukovski.jpg', '/images/ryder-ziman/ryder-ziman-6-feat-maxim-zhukovski.jpg']);

const FORWARD_OLD_DOMAIN = true;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    // the business is now Ziman Sites: the old kulmanziman.com address forwards every page to zimansites.com
    // (switch FORWARD_OLD_DOMAIN on only once zimansites.com is connected and loading, or the old address would lead nowhere)
    if (FORWARD_OLD_DOMAIN && /(^|\.)kulmanziman\.com$/.test(url.hostname)) return Response.redirect('https://zimansites.com' + path + url.search, 301);
    if (url.hostname === 'www.zimansites.com') return Response.redirect('https://zimansites.com' + path + url.search, 301);
    // photo 4 was taken down (Nov 28): its old page and image answer 410 Gone so Google drops them
    if (GONE.has(path)) return new Response('Gone', { status: 410, headers: { 'content-type': 'text/plain; charset=utf-8', 'x-robots-tag': 'noindex' } });
    // finished clients (Dec 22): their old preview links open the same site in our portfolio copies
    if (/^\/preview\/(hd|lamenee)(-[a-z]+)?(\.html|\/)?$/.test(path)) return Response.redirect(new URL(path.replace('/preview/', '/work/').replace(/(\.html|\/)$/, '') + url.search, url), 301);
    if (path === '/preview/madeconstruction-img/m20-04.webp') return Response.redirect(new URL('/preview/madeconstruction-img/m20-01.webp', url), 301);   // the same photo, stored once
    if (path === '/assets/og-zs2.jpg') return Response.redirect(new URL('/og-zs2.jpg', url), 301);
    // every demo is at /samples/ now (Dec 22); links to the old /newsamples/ addresses keep working
    if (path.startsWith('/newsamples/')) return Response.redirect(new URL(path.replace('/newsamples/', '/samples/').replace(/(\.html|\/)$/, '') + url.search, url), 301);
    if (REDIRECTS[path]) return Response.redirect(new URL(REDIRECTS[path] + url.search, url), 301);
    if (path.length > 1 && path.endsWith('/')) return Response.redirect(new URL(path.slice(0, -1) + url.search, url), 301);
    // Google Search Console ownership check (HTML-file method): answer /google<id>.html with the content Google expects
    const g = path.match(/^\/(google[0-9a-f]{8,32}\.html)$/);
    if (g) return new Response('google-site-verification: ' + g[1], { headers: { 'content-type': 'text/html; charset=utf-8' } });
    if (path === '/api/reviews') return reviews(request);
    if (path.endsWith('.html')) {                                   // /about.html -> /about
      const clean = path === '/index.html' ? '/' : path.slice(0, -5);
      return Response.redirect(new URL(clean + url.search, url), 301);
    }
    if (path !== '/' && !path.split('/').pop().includes('.')) {
      const page = await env.ASSETS.fetch(new Request(new URL(path + '.html', url), request));
      if (page.status === 200) return page;
    }
    const res = await env.ASSETS.fetch(request);
    // videos (the phone DNA, Dec 15): iPhones only play a video from a server that answers byte ranges (206). The host
    // answers every request with the whole file, so the worker cuts the asked-for range out of it (the files are ~2 MB)
    if (res.status === 200 && /\.(mp4|webm)$/.test(path)) {
      const range = request.headers.get('range');
      if (!range) { const r = new Response(res.body, res); r.headers.set('accept-ranges', 'bytes'); return r; }
      const buf = await res.arrayBuffer(), n = buf.byteLength, m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
      let a = -1, b = -1;
      if (m && m[1] === '' && m[2] !== '') { a = Math.max(0, n - +m[2]); b = n - 1; }   // the last N bytes
      else if (m && m[1] !== '') { a = +m[1]; b = m[2] !== '' ? Math.min(+m[2], n - 1) : n - 1; }
      if (a < 0 || a > b || a >= n) return new Response(null, { status: 416, headers: { 'content-range': 'bytes */' + n } });
      const h = new Headers(res.headers);
      h.set('content-range', 'bytes ' + a + '-' + b + '/' + n); h.set('content-length', String(b - a + 1)); h.set('accept-ranges', 'bytes');
      return new Response(buf.slice(a, b + 1), { status: 206, headers: h });
    }
    // the contact card: send it as a vCard so phones open it straight in Contacts
    if (res.status === 200 && path.endsWith('.vcf')) {
      const r = new Response(res.body, res);
      r.headers.set('content-type', 'text/vcard; charset=utf-8');
      r.headers.set('content-disposition', 'attachment; filename="Ryder Ziman.vcf"');
      return r;
    }
    // files under /assets/ linked with ?v=<hash> change their address whenever they change, so browsers can keep them for a year
    if (res.status === 200 && path.startsWith('/assets/') && url.searchParams.has('v')) {
      const r = new Response(res.body, res);
      r.headers.set('cache-control', 'public, max-age=31536000, immutable');
      return r;
    }
    return res;
  }
};

// Reviews: the site shows Ziman Sites' public Whop reviews live. They come from the same public query Whop's own store
// page uses (no login); the answer is cached for 15 minutes. If Whop does not answer, the page keeps the copy built into it.
const WHOP_COMPANY = 'biz_jn6NIJFck0n2cB';
const REVIEWS_Q = 'query fetchCompanyReviews($id: ID!) { publicCompany(id: $id) { reviews(first: 20) { nodes { id description stars createdAt userAccount { name username } } totalCount } } }';
async function reviews(request) {
  // Whop's dynamically-loaded workers throw on the Cache API (seen in Whop's logs, Dec 9): use it only if it works
  let cache = null; try { cache = typeof caches !== 'undefined' && caches.default; if (cache) await cache.match('https://x/'); } catch (e) { cache = null; }
  const key = new Request(new URL('/api/reviews', request.url).toString());
  if (cache) { try { const hit = await cache.match(key); if (hit) return hit; } catch (e) { cache = null; } }
  let body = { reviews: [], count: 0, rating: 0 }, status = 200;
  try {
    const r = await fetch('https://whop.com/api/graphql/fetchCompanyReviews', { method: 'POST', headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ operationName: 'fetchCompanyReviews', query: REVIEWS_Q, variables: { id: WHOP_COMPANY } }) });
    const rv = (await r.json()).data.publicCompany.reviews;
    const list = rv.nodes.filter(n => n.description).map(n => ({ id: n.id, text: n.description, stars: n.stars, date: n.createdAt,
      name: (n.userAccount && (n.userAccount.name || n.userAccount.username)) || '' }));
    body = { reviews: list, count: rv.totalCount, rating: rv.nodes.length ? rv.nodes.reduce((t, n) => t + n.stars, 0) / rv.nodes.length : 0 };
  } catch (e) { status = 502; }
  const res = new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=900' } });
  if (cache && status === 200) { try { await cache.put(key, res.clone()); } catch (e) {} }
  return res;
}
