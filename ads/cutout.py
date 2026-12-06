"""Remove the background from a shop's real product photo with rembg.

Usage: python3 -I ads/cutout.py <photo> <out.png> [model]
Default model is isnet-general-use (downloads ~180 MB once to ~/.rembg).
Check the edge by eye before using it: glass, hair and leaves can leave halos.
"""
import sys
from rembg import new_session, remove
from PIL import Image

src, out = sys.argv[1], sys.argv[2]
model = sys.argv[3] if len(sys.argv) > 3 else "isnet-general-use"
im = Image.open(src)
cut = remove(im, session=new_session(model), alpha_matting=True)
cut.crop(cut.getbbox()).save(out)
print(out, cut.size)
