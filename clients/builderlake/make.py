# Builder Lake (MJ, CEO, builderlake.com): free landing page preview at /preview/builderlake (Ryder promised it, Dec 2).
#   python3 clients/builderlake/make.py
# The page lives in clients/builderlake/page.html (one file: inline CSS and JS). Copy comes only from builderlake.com
# (their own wording, services, process, industries, the Keith Sellers case study and his quote, the 100+ projects claim).
# Their three generic testimonials and the partner badges were NOT used (we could not check them).
# Logos: static/preview/builderlake-img/ (logo.png, logo-white.png, mark.png), cut from their own logo file (logo-original.png).
# build.py adds the "Built by Ryder Ziman, Ziman Sites" line to the footer, under the email.
import pathlib, shutil
HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parents[1] / "static/preview/builderlake.html"
shutil.copy(HERE / "page.html", OUT)
print("wrote", OUT)
