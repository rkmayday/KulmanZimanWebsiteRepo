# HD Development: push the live site (develophd.com) to Netlify.
# Run:  python3 clients/hd/make.py && python3 clients/hd/make-handoff.py && python3 clients/hd/deploy-netlify.py
# Netlify site "develophd" (id below), on Ryder's Netlify account. The token is a Network secret for
# api.netlify.com (the proxy adds it), so no key is read here. Netlify wants the files at the zip's root.
import io, json, pathlib, subprocess, zipfile

SITE = "52c6f94e-5dff-4f2d-8a3e-bec8f7191699"
ROOT = pathlib.Path(__file__).resolve().parents[2]

buf = io.BytesIO()
with zipfile.ZipFile(ROOT / "develophd-site.zip") as src, zipfile.ZipFile(buf, "w", zipfile.ZIP_DEFLATED) as out:
    for n in src.namelist():
        name = n.split("/", 1)[1] if "/" in n else ""
        if name and not n.endswith("/"):
            out.writestr(name, src.read(n))
# curl goes through the proxy (it adds the token)
r = subprocess.run(["curl", "-s", "-X", "POST", f"https://api.netlify.com/api/v1/sites/{SITE}/deploys",
                    "-H", "Content-Type: application/zip", "--data-binary", "@-"],
                   input=buf.getvalue(), capture_output=True, check=True)
d = json.loads(r.stdout)
print(d.get("id"), d.get("state"), d.get("deploy_ssl_url"), d.get("message") or "")
