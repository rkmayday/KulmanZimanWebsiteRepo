"""Leaves files nobody can see out of the upload (Ryder, Dec 22: "get rid of unused files"). Only touches the copy being shipped;
every source stays in the repo. python3 whop-site/trim.py <site dir>. Nothing is ever compressed here.
How each line was checked: no live page, script or style names it, and opening every page (computer + phone, scrolled to the end) never asks for it.
Names can be built from pieces in scripts (synthra's pictures are): after adding a line, open the page and look for 404s."""
import pathlib, sys
S = pathlib.Path(sys.argv[1])
CUT = [
    'samples/zs-*.html', 'concept.html', 'concept-*.html',          # drafts of our own pages (/concept* already forwards to the real ones)
    'assets/gloss/**/*',                                            # old glossy icon pictures, replaced in the Dec redesign
    'assets/og-zs2.jpg', 'assets/og-update.jpg', 'assets/og-kz.jpg',  # old share cards (the live one is /og-zs2.jpg)
    'assets/ryder-signature.svg', 'assets/sample3d.js', 'assets/founder-field.js', 'assets/synthra-orbit.js', 'assets/zs-ryder.css', 'assets/films-reencode.py',
    'assets/shots/aurel*.jpg', 'assets/shots/grain*.jpg', 'assets/shots/joule*.jpg',   # only the drafts showed these
    'assets/joule/blood-orange-tilt.webp', 'assets/joule/pineapple-ginger-tilt.webp', 'assets/joule/honeydew-mint-tilt.webp',
    'assets/clients/hd.jpg', 'assets/clients/hd.webp', 'assets/clients/hd-logo.webp', 'assets/clients/lamenee.webp', 'assets/clients/sports-culture.webp',
    'assets/clients/jason-cutaiar.webp', 'assets/clients/made-properties.webp', 'assets/clients/made-construction.webp',
    'preview/madeconstruction-img/m20-04.webp',                     # the very same photo as m20-01 (byte for byte); server/index.js forwards it
    # handed over: their preview links forward to the same site under /work (server/index.js)
    'preview/hd.html', 'preview/hd-*.html', 'preview/hd-img/**/*', 'preview/lamenee.html', 'preview/lamenee-*.html', 'preview/lamenee-img/**/*',
]
n = size = 0
for pat in CUT:
    hit = [f for f in S.glob(pat) if f.is_file()]
    if not hit: print('  trim: nothing matches', pat)
    for f in hit: size += f.stat().st_size; f.unlink(); n += 1
print(f'trimmed {n} unused files ({size / 1048576:.2f} MB)')
