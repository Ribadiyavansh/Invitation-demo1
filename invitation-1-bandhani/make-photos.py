# python make-photos.py  -> photos/1.jpg (or .png, .jpeg, .webp) becomes images/photos/1.webp, cropped upright 3:4 and made small
import glob, os
from PIL import Image, ImageOps
here = os.path.dirname(os.path.abspath(__file__))
os.makedirs(os.path.join(here, "images", "photos"), exist_ok=True)
for i in range(1, 13):
    found = [p for p in glob.glob(os.path.join(here, "photos", f"{i}.*")) if p.lower().endswith((".jpg", ".jpeg", ".png", ".webp"))]
    if not found: continue
    im = ImageOps.exif_transpose(Image.open(found[0])).convert("RGB")
    im = ImageOps.fit(im, (840, 1120), Image.LANCZOS, centering=(.5, .4))
    out = os.path.join(here, "images", "photos", f"{i}.webp"); im.save(out, quality=72, method=6)
    print(os.path.basename(found[0]), "->", f"{i}.webp", os.path.getsize(out) // 1024, "KB")
