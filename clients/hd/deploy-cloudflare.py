# HD Development: push the live site (develophd.com) to Cloudflare Pages, project "develophd".
# Run:  python3 clients/hd/make.py && python3 clients/hd/make-handoff.py && python3 clients/hd/deploy-cloudflare.py
# The Cloudflare token is a Network secret for api.cloudflare.com (the proxy adds it), so no key is read here.
# Why the files ride inside _worker.js: Pages' normal file upload (/pages/assets/*) uses a short-lived upload key
# in the Authorization header, and the proxy replaces it with the account token, so it is refused. The deployment
# call itself takes the account token, and _worker.js goes up with it. The site is small (~0.8 MB), well under the limit.
import base64, json, mimetypes, pathlib, subprocess, tempfile, zipfile

ACCOUNT = "0ab103a7877ef9fa8b4e0e910171764b"
PROJECT = "develophd"
ROOT = pathlib.Path(__file__).resolve().parents[2]
CLEAN = {"index.html": "/", "company.html": "/company", "projects.html": "/projects", "contact.html": "/contact"}

files = {}
with zipfile.ZipFile(ROOT / "develophd-site.zip") as z:
    for n in z.namelist():
        name = n.split("/", 1)[1] if "/" in n else ""
        if not name or n.endswith("/"):
            continue
        typ = mimetypes.guess_type(name)[0] or "application/octet-stream"
        if typ == "text/html":
            typ += "; charset=utf-8"
        entry = {"t": typ, "b": base64.b64encode(z.read(n)).decode()}
        files[CLEAN.get(name, "/" + name)] = entry
assert set(CLEAN.values()) <= files.keys()

worker = """const F = %s;
const bin = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const CACHE = {};
export default {
  async fetch(req) {
    const url = new URL(req.url);
    if (url.protocol === "http:") { url.protocol = "https:"; return Response.redirect(url.href, 301); }
    let p = url.pathname.replace(/\\/+$/, "") || "/";
    if (/^\\/(index|company|projects|contact)\\.html$/.test(p)) {
      const to = p === "/index.html" ? "/" : p.slice(0, -5);
      return Response.redirect(url.origin + to + url.search, 301);
    }
    if (p !== url.pathname && F[p]) return Response.redirect(url.origin + p + url.search, 301);
    const f = F[p];
    if (!f) return new Response("Page not found", {status: 404, headers: {"content-type": "text/plain; charset=utf-8"}});
    const body = CACHE[p] || (CACHE[p] = bin(f.b));
    const html = f.t.startsWith("text/html");
    return new Response(req.method === "HEAD" ? null : body, {headers: {
      "content-type": f.t,
      "cache-control": html ? "public, max-age=0, must-revalidate" : "public, max-age=604800",
      "x-content-type-options": "nosniff"
    }});
  }
};
""" % json.dumps(files)

tmp = pathlib.Path(tempfile.mkdtemp())
(tmp / "_worker.js").write_text(worker)
print("_worker.js", round(len(worker) / 1e6, 2), "MB")
r = subprocess.run(["curl", "-s", "-X", "POST",
                    f"https://api.cloudflare.com/client/v4/accounts/{ACCOUNT}/pages/projects/{PROJECT}/deployments",
                    "-F", "manifest={}", "-F", "branch=main",
                    "-F", f"_worker.js=@{tmp / '_worker.js'};filename=_worker.js;type=application/javascript+module"],
                   capture_output=True, check=True)
d = json.loads(r.stdout)
res = d.get("result") or {}
print(d.get("success"), d.get("errors"), res.get("url"), (res.get("latest_stage") or {}).get("status"))
