"""
RAAS image prep (requires Python 3 + Pillow:  pip install pillow)

Drop raw images in _raw/ named by role, then run:
    python _tools/prep.py

    _raw/dish-<id>.png    -> assets/img/dish-<id>.webp     1100x1100, q86  (transparent cut-out)
    _raw/board.png        -> assets/img/board.webp         1400x1400, trimmed to the circle
    _raw/room.png|jpg     -> assets/img/room.webp          2400 px wide, q80
    anything else         -> assets/img/<name>.webp        ingredient: trimmed, max 440 px

Afterwards set  assetExt: "webp"  in the window.RAAS config in index.html.
"""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "_raw"
OUT = ROOT / "assets" / "img"
OUT.mkdir(parents=True, exist_ok=True)


def trim(img: Image.Image) -> Image.Image:
    """Crop to the bounding box of non-transparent pixels."""
    if img.mode != "RGBA":
        return img
    box = img.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
    return img.crop(box) if box else img


def fit(img: Image.Image, max_side: int) -> Image.Image:
    img = img.copy()
    img.thumbnail((max_side, max_side), Image.LANCZOS)
    return img


def square(img: Image.Image, size: int) -> Image.Image:
    """Centre a trimmed image on a transparent square canvas with a small margin."""
    img = fit(trim(img), int(size * 0.96))
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.paste(img, ((size - img.width) // 2, (size - img.height) // 2), img)
    return canvas


def circle_crop(img: Image.Image, size: int) -> Image.Image:
    img = trim(img).resize((size, size), Image.LANCZOS).convert("RGBA")
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size - 1, size - 1), fill=255)
    img.putalpha(Image.composite(img.getchannel("A"), mask, mask))
    return img


def save(img: Image.Image, name: str, quality: int) -> None:
    dest = OUT / f"{name}.webp"
    img.save(dest, "WEBP", quality=quality, method=6)
    print(f"  {dest.relative_to(ROOT)}  {img.width}x{img.height}  {dest.stat().st_size // 1024} KB")


def main() -> None:
    files = sorted(p for p in RAW.glob("*") if p.suffix.lower() in {".png", ".jpg", ".jpeg", ".webp"})
    if not files:
        print(f"No images found in {RAW}")
        return
    for path in files:
        name = path.stem.lower()
        img = Image.open(path)
        if name.startswith("dish-"):
            save(square(img.convert("RGBA"), 1100), name, 86)
        elif name == "board":
            save(circle_crop(img.convert("RGBA"), 1400), name, 86)
        elif name == "room":
            img = img.convert("RGB")
            h = round(img.height * 2400 / img.width)
            save(img.resize((2400, h), Image.LANCZOS), name, 80)
        else:
            save(fit(trim(img.convert("RGBA")), 440), name, 86)

    total = sum(p.stat().st_size for p in OUT.glob("*.webp"))
    print(f"Total webp: {total / 1024 / 1024:.2f} MB (budget 4 MB)")


if __name__ == "__main__":
    main()
