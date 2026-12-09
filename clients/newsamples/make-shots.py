"""Portfolio pictures of the demos: assets/shots/<slug>.jpg (1200x750) plus -960 and -480 versions,
cut from the top-of-page screenshot that shoot.js takes (1440x900).

    python3 clients/newsamples/make-shots.py [slug ...]      (no slugs = all in SRC)
"""
import sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
NS = Path('/tmp/claude-0/s/041127703743/scratchpad/ns')
# slug -> the screenshot that best shows the top of the page
SRC = {
    'meridian': 'meridian/1440-00.png', 'ostra': 'ostra/1440-00.png', 'halden': 'halden/1440-00.png',
    'northgate': 'northgate/1440-00.png', 'ledgerline': 'ledgerline/1440-00.png', 'sentinel': 'sentinel/1440-00.png',
    'dew-theory': 'dew-theory/1440-00.png', 'still': 'still/1440-00.png',
    'solstice': 'solstice/1440-00.png', 'grain': 'grain/1440-00.png', 'casa-lumen': 'casa-lumen/1440-00.png',
    'wildtrail': 'wildtrail/1440-01.png', 'hush': 'hush/1440-01.png', 'sete': 'sete/1440-00.png', 'aurel': 'aurel/1440-00.png', 'synthra': 'synthra/1440-00.png', 'ember-roast': 'ember-roast/1440-01.png',
    'afterglow': 'afterglow/1440-00.png', 'ironpath': 'ironpath/1440-00.png', 'deduction': 'deduction/1440-02.png',
}

def make(slug, src):
    im = Image.open(src).convert('RGB')
    w = im.width
    im = im.crop((0, 0, w, round(w * 750 / 1200)))
    out = ROOT / 'assets' / 'shots'
    for name, size, q in ((f'{slug}.jpg', 1200, 78), (f'{slug}-960.jpg', 960, 76), (f'{slug}-480.jpg', 480, 74)):
        im.resize((size, round(size * 750 / 1200)), Image.LANCZOS).save(out / name, quality=q, optimize=True, progressive=True)
    print('shot', slug)

if __name__ == '__main__':
    for slug in sys.argv[1:] or SRC:
        make(slug, NS / SRC[slug])
