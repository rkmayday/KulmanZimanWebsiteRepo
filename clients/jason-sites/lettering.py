# Jason's header lettering, redrawn to match the Tachyon font he uses (he owns it; Dec 1: 'replicate it'): any lowercase text -> SVG paths.
# Letters 244 units tall, 34-unit strokes, rounded corners (80-unit outer radius), square ends, 120 units between letters.
import importlib.util, pathlib
H, S = 244, 34
C = S / 2
R = 80 - C
YM = 120.5
GAP = 66    # Tachyon's own tight spacing (Jason's mockups), not the wide tracking used before
SPACE = 230

def f(v): return ('%.2f' % v).rstrip('0').rstrip('.')

# The real shapes: traced from the Tachyon sample Ryder sent (trace_tachyon.py -> tachyon-glyphs.json). Each letter is a
# closed outline (outer shape + holes), not a centre line, so the page draws it as a thin outline or fills it.
import json as _json
_TF = pathlib.Path(__file__).resolve().parent / 'tachyon-glyphs.json'
_T = _json.loads(_TF.read_text()) if _TF.exists() else None
# Ryder, Dec 1: the traced capitals were wrong; the drawn letters from before (thin lowercase lines) are the look.
# The trace stays on disk but is not used.
TRACED = False

def letter(ch):
    # Jason (Dec 1): lowercase words, with only T and R as capitals ("consTRucTion", "pRopeRTies", "cuTaiaR")
    if ch in 'TR':
        return _caps(ch)
    return _drawn(ch.lower())

def _caps(ch):
    if ch == 'T':     # a full bar across the top, the stem down the middle
        W = 260
        return [f"M0 {f(C)}H{W}", f"M{f(W/2)} {f(C)}V{H}"], W
    if ch == 'R':     # stem, a rounded bowl to the middle line, a straight leg out to the right foot
        W = 290; r2 = 50
        return [f"M{f(C)} {H}V{f(C)}H{f(W-C-r2)}A{f(r2)} {f(r2)} 0 0 1 {f(W-C)} {f(C+r2)}V{f(YM-r2)}A{f(r2)} {f(r2)} 0 0 1 {f(W-C-r2)} {f(YM)}H{f(C)}",
                f"M{f(W*0.5)} {f(YM)}L{f(W-C)} {H}"], W
    raise ValueError(ch)

def extent(text):
    """how far a line's letters reach above the capitals' top (y0 < 0) and below the line (y1 > H)"""
    gs = [_T['glyphs'].get(ch) or _T['glyphs'].get(ch.upper()) for ch in text if ch != ' '] if TRACED else []
    gs = [g for g in gs if g and 'y0' in g]
    return (min([0] + [g['y0'] for g in gs]), max([H] + [g['y1'] for g in gs]))

def _drawn(ch):
    W = 300
    if ch == 'm':
        return [f"M{f(C)} {H}V{f(C)}H{f(W-C-R)}A{f(R)} {f(R)} 0 0 1 {f(W-C)} {f(C+R)}V{H}", f"M{f(W/2)} {f(C)}V{H}"], W
    if ch == 'n':
        return [f"M{f(C)} {H}V{f(C)}H{f(W-C-R)}A{f(R)} {f(R)} 0 0 1 {f(W-C)} {f(C+R)}V{H}"], W
    if ch == 'a':
        r2 = 50
        return [f"M0 {f(C)}H{f(W-C-R)}A{f(R)} {f(R)} 0 0 1 {f(W-C)} {f(C+R)}V{H}",
                f"M{f(W-C)} {f(YM)}H{f(C+r2)}A{f(r2)} {f(r2)} 0 0 0 {f(C)} {f(YM+r2)}V{f(H-C-r2)}A{f(r2)} {f(r2)} 0 0 0 {f(C+r2)} {f(H-C)}H{f(W-C)}"], W
    if ch == 'd':
        return [f"M{f(C)} 0V{H}", f"M{f(C)} {f(C)}H{f(W-C-R)}A{f(R)} {f(R)} 0 0 1 {f(W-C)} {f(C+R)}V{f(H-C-R)}A{f(R)} {f(R)} 0 0 1 {f(W-C-R)} {f(H-C)}H{f(C)}"], W
    if ch == 'p':     # Ryder, Dec 1: same height as every other letter (no drop below the line): stem, bowl over the top
        yb = 170
        return [f"M{f(C)} {H}V0", f"M{f(C)} {f(C)}H{f(W-C-R)}A{f(R)} {f(R)} 0 0 1 {f(W-C)} {f(C+R)}V{f(yb-C-R)}A{f(R)} {f(R)} 0 0 1 {f(W-C-R)} {f(yb-C)}H{f(C)}"], W
    if ch in 'ec':
        d = [f"M{W} {f(C)}H{f(C+R)}A{f(R)} {f(R)} 0 0 0 {f(C)} {f(C+R)}V{f(H-C-R)}A{f(R)} {f(R)} 0 0 0 {f(C+R)} {f(H-C)}H{W}"]
        if ch == 'e':
            d.append(f"M{f(C)} {f(YM)}H{W}")
        return d, W
    if ch == 'o':
        return [f"M{f(C+R)} {f(C)}H{f(W-C-R)}A{f(R)} {f(R)} 0 0 1 {f(W-C)} {f(C+R)}V{f(H-C-R)}A{f(R)} {f(R)} 0 0 1 {f(W-C-R)} {f(H-C)}"
                f"H{f(C+R)}A{f(R)} {f(R)} 0 0 1 {f(C)} {f(H-C-R)}V{f(C+R)}A{f(R)} {f(R)} 0 0 1 {f(C+R)} {f(C)}Z"], W
    if ch == 's':
        rr = min(R, (H - C - YM) / 2)
        return [f"M{W} {f(C)}H{f(C+R)}A{f(R)} {f(R)} 0 0 0 {f(C)} {f(C+R)}V{f(YM)}H{f(W-C-rr)}A{f(rr)} {f(rr)} 0 0 1 {f(W-C)} {f(YM+rr)}"
                f"V{f(H-C-rr)}A{f(rr)} {f(rr)} 0 0 1 {f(W-C-rr)} {f(H-C)}H0"], W
    if ch == 't':
        W = 240; x = 96
        return [f"M{f(x)} 0V{f(H-C-R)}A{f(R)} {f(R)} 0 0 0 {f(x+R)} {f(H-C)}H{W}", f"M0 {f(C)}H{f(2*x)}"], W
    if ch == 'r':     # Tachyon's r: stem, rounded top-left corner, a flat arm to the right
        W = 230
        return [f"M{f(C)} {H}V{f(C+R)}A{f(R)} {f(R)} 0 0 1 {f(C+R)} {f(C)}H{W}"], W
    if ch == 'u':
        return [f"M{f(C)} 0V{f(H-C-R)}A{f(R)} {f(R)} 0 0 0 {f(C+R)} {f(H-C)}H{f(W-C)}", f"M{f(W-C)} 0V{H}"], W
    if ch == 'j':     # a stem on the right with a hook to the left at the foot
        W = 240
        return [f"M{f(W-C)} 0V{f(H-C-R)}A{f(R)} {f(R)} 0 0 1 {f(W-C-R)} {f(H-C)}H0"], W
    if ch == 'i':
        return [f"M{f(C)} 0V{H}"], S
    raise ValueError(ch)

def line(text):
    """[(x, [paths])] for one line of lowercase text, and its width"""
    x, out, prev = 0.0, [], None
    for ch in text:
        if ch == ' ':
            x += SPACE; prev = None; continue
        if prev is not None:
            x += GAP
        d, w = letter(ch)
        out.append((x, d)); x += w; prev = ch
    return out, x

def group(letters, cls, transform=''):
    parts = ''.join(f'<g transform="translate({f(x)} 0)">' + ''.join(f'<path pathLength="1" d="{d}"/>' for d in ds) + '</g>' for x, ds in letters)
    return f'<g class="{cls}"{transform}>{parts}</g>'

def single(text, cls='w1'):
    letters, w = line(text)
    return group(letters, cls), w, H

def stacked(top, bottom, gap=46):
    """big top line, bottom line scaled down to the same width (his made/con lockup)"""
    a, wa = line(top); b, wb = line(bottom)
    k = wa / wb
    inner = group(a, 'w1') + group(b, 'w2', f' transform="translate(0 {f(H + gap)}) scale({k:.5f})"')
    return inner, wa, H + gap + H * k

if __name__ == '__main__':
    out = pathlib.Path(__file__).resolve().parent
    for name, (inner, w, h) in {'mc': stacked('made', 'construction'), 'jc': single('jason cutaiar'), 'mp': single('made properties')}.items():
        (out / f'lt-{name}.txt').write_text(f'{f(w)} {f(h)}\n{inner}')
        print(name, f(w), f(h))
    rows = ''.join(f'<svg viewBox="-20 -20 {f(w+40)} {f(h+40)}" width="900" style="display:block;margin:18px auto" fill="none" stroke="#c9c1b6" stroke-width="{S}">{inner}</svg>'
                   for inner, w, h in (stacked('made', 'construction'), single('jason cutaiar'), single('made properties')))
    (out / 'lettering-test.html').write_text(f'<!doctype html><meta charset="utf-8"><body style="margin:0;background:#16171a;padding:20px">{rows}')
