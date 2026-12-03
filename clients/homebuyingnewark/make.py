# Home Buying Newark (Shalom Kimoni, LinkedIn lead, homebuyingnewark.com): free homepage preview at /preview/homebuyingnewark (Dec 3).
#   python3 clients/homebuyingnewark/make.py
# The page lives in clients/homebuyingnewark/page.html (one file: inline CSS and JS). Copy comes only from homebuyingnewark.com
# (their own wording, services, "over 2 years", phone, email) and the 4 real 5-star Google reviews shown on their site.
# Logo files: `python3 clients/homebuyingnewark/cut-logo.py` cuts logo-original.png into static/preview/homebuyingnewark-img/.
# build.py adds the "Built by Ryder Ziman, Ziman Sites" line to the footer, under the email.
import pathlib, shutil
HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parents[1] / "static/preview/homebuyingnewark.html"
shutil.copy(HERE / "page.html", OUT)
print("wrote", OUT)
