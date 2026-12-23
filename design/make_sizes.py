"""Shrinks the PhotoCraft masters to the sizes the page uses. Needs Pillow."""
from pathlib import Path
from PIL import Image
D = Path(__file__).resolve().parent; S = D.parent / "site"
full, small = Image.open(D / "icon.png").convert("RGBA"), Image.open(D / "icon-small.png").convert("RGBA")
full.resize((192, 192), Image.LANCZOS).save(S / "icon.png", optimize=True)
small.resize((64, 64), Image.LANCZOS).save(S / "favicon.png", optimize=True)
