// The media site: holds the big photo folders of zimansites.com (Whop caps each upload at 50 MB).
// zimansites.com fetches these files and serves them at its own addresses; this site itself stays out of search.
export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    const r = new Response(res.body, res);
    r.headers.set('x-robots-tag', 'noindex');
    return r;
  }
};
