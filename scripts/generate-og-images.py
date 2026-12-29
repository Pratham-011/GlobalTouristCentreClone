"""Makes the 1200x630 share images in public/assets/og/.

Run it after adding a page or changing a page's main image:
    python scripts/generate-og-images.py
Needs Pillow. The file names must match lib/seo/og-image.ts.
"""
import glob
import re
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public/assets/og"
IMAGE = r"/assets/[^\"'`$]+?\.(?:webp|png|jpe?g)"


def read(path):
    return Path(path).read_text(encoding="utf8")


def find_sources():
    sources = set()
    for path in glob.glob(str(ROOT / "app/**/page.tsx"), recursive=True):
        sources.update(re.findall(rf'ogImage\("({IMAGE})"\)', read(path)))
    for path in glob.glob(str(ROOT / "lib/i18n/translations/*/*.json")):
        sources.update(
            re.findall(rf'"(?:backgroundImage|background_image)": "({IMAGE})"', read(path))
        )
    for path in ("lib/data/cruises.ts", "lib/data/landing-pages.ts", "lib/legalPages.ts"):
        sources.update(re.findall(rf'heroImage:\s*"({IMAGE})"', read(ROOT / path)))
    sources.update(
        re.findall(rf'image:\s*"({IMAGE})"', read(ROOT / "lib/data/luxury-page-content.ts"))
    )
    names = re.findall(r'heroImage: "([\w-]+)"', read(ROOT / "lib/data/cruise-pages.ts"))
    names += re.findall(
        r'heroImageQuery: "([^"]+)"', read(ROOT / "app/(default)/destinations/get-destination.ts")
    )
    sources.update(f"/assets/hero/{name}.webp" for name in names)
    return sorted(sources)


def output_name(source):
    name = re.sub(r"\.[a-z]+$", "", source.removeprefix("/assets/"), flags=re.I)
    return re.sub(r"[^a-z0-9]+", "-", name, flags=re.I).lower() + ".jpg"


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    wanted = set()
    for source in find_sources():
        wanted.add(output_name(source))
        with Image.open(ROOT / "public" / source.lstrip("/")) as image:
            card = ImageOps.fit(image.convert("RGB"), (1200, 630), Image.LANCZOS)
            card.save(OUT / output_name(source), quality=78, optimize=True, progressive=True)
    for old in OUT.glob("*.jpg"):
        if old.name not in wanted:
            old.unlink()
    print(f"{len(wanted)} share images in {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
