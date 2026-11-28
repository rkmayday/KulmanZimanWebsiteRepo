"""Builds assets/joule-stage.js (the 3D can for Joule's inner pages) from stage-template.js plus the can-building code in
assets/joule.js, so the home page and the inner pages always draw the very same can. Run after changing either file."""
from pathlib import Path
ROOT = Path(__file__).resolve().parents[2]
src = (ROOT / "assets/joule.js").read_text()
a = src.index("  // ---------- studio reflections ----------"); b = src.index("  // ---------- glows ----------")
tpl = (Path(__file__).parent / "stage-template.js").read_text()
(ROOT / "assets/joule-stage.js").write_text(tpl.replace("/*BLOCK*/", src[a:b].rstrip()))
print("wrote assets/joule-stage.js")
