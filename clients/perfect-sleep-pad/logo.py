# Henry (Dec 22): "more of a white border around" the logo where it hangs over the video.
# logo.webp (his file, untouched) -> logo-halo.webp: the same art at the same size on a wider, smooth white cloud.
import pathlib, numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt as edt, binary_fill_holes as fill
D = pathlib.Path(__file__).resolve().parents[2] / "static/preview/perfectsleeppad-img"
PAD, R, CLOSE, S = 26, 24, 30, 3            # canvas margin, white border, notch filling (source px), supersampling
im = Image.open(D / "logo.webp").convert("RGBA")
w, h = im.width + 2 * PAD, im.height + 2 * PAD
art = Image.new("RGBA", (w, h)); art.paste(im, (PAD, PAD))
big = Image.new("L", ((w + 2 * CLOSE) * S, (h + 2 * CLOSE) * S))
big.paste(art.split()[3].resize((w * S, h * S), Image.LANCZOS), (CLOSE * S, CLOSE * S))
m = fill(np.array(big) > 127)
m = edt(~m) <= (R + CLOSE) * S              # grow past the border ...
m = edt(m) > CLOSE * S                      # ... and come back: the corners between cloud and tagline end up rounded
a = Image.fromarray((m * 255).astype("uint8")).crop((CLOSE * S, CLOSE * S, (CLOSE + w) * S, (CLOSE + h) * S)).resize((w, h), Image.LANCZOS)
out = Image.new("RGBA", (w, h), (255, 255, 255, 0)); out.putalpha(a); out.alpha_composite(art)
out.save(D / "logo-halo.webp", quality=95, method=6, exact=True); print(out.size, (D / "logo-halo.webp").stat().st_size)
