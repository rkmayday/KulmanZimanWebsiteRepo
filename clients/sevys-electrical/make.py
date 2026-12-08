# Sevy's Electrical LLC (Arik Sevy, Monmouth County NJ): free homepage preview at /preview/sevyselectrical (Ryder, Dec 8).
#   python3 clients/sevys-electrical/make.py
# The page lives in clients/sevys-electrical/page.html (one file: inline CSS and JS, no images).
# He has no website, logo or reviews online. Facts used: NJ electrical business permit 34EB01702200 (state record),
# founded 2010 (D&B / BuzzFile), phone (732) 272-1111 (directory listing, Ryder to confirm), services from his Manta
# listing and LinkedIn posts, and his own line "we do it right THE FIRST TIME". No reviews or stats were made up.
# build.py adds the "Built by Ryder Ziman, Ziman Sites" line to the footer, under the phone link.
import pathlib, shutil
HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parents[1] / "static/preview/sevyselectrical.html"
shutil.copy(HERE / "page.html", OUT)
print("wrote", OUT)
