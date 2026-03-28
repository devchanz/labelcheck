import os
import sys
import json
import time
from pathlib import Path

for pkg in ["requests", "Pillow", "duckduckgo-search"]:
    try:
        if pkg == "duckduckgo-search":
            __import__("duckduckgo_search")
        else:
            __import__(pkg.split("-")[0].lower().replace("pillow","PIL"))
    except ImportError:
        import subprocess
        subprocess.check_call([sys.executable, "-m", "pip", "install", pkg, "-q"])

import requests
from PIL import Image
from duckduckgo_search import DDGS

LOGO_DIR = Path("assets/logos")
SVG_DIR = LOGO_DIR / "svg"
DATA_FILE = Path("js/data.js")

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36"
}

def download_image(url, filepath):
    try:
        resp = requests.get(url, headers=HEADERS, timeout=10, stream=True)
        if resp.status_code == 200 and len(resp.content) > 500:
            with open(filepath, "wb") as f:
                f.write(resp.content)
            return True
    except Exception:
        pass
    return False

def check_and_format_hires(filepath):
    try:
        img = Image.open(filepath)
        if img.width < 200 or img.height < 200:
            # Revert if it's too small
            return False
        ratio = 120 / img.width
        img = img.resize((120, int(img.height * ratio)), Image.LANCZOS)
        if img.mode != "RGBA":
            img = img.convert("RGBA")
        img.save(filepath, "PNG")
        return True
    except Exception:
        return False

def scrape_hires(brand_name, filepath):
    try:
        query = f"{brand_name} logo high resolution transparent PNG 512"
        results = DDGS().images(query, max_results=3)
        for r in results:
            if download_image(r['image'], filepath):
                if check_and_format_hires(filepath):
                    return True
    except Exception:
        pass
    return False

def create_svg(b, filepath):
    colors = {"S": "#1a1a2e", "A": "#16213e", "B": "#0f3460", "C": "#533483", "D": "#e94560"}
    bg = colors.get(b["grade"], "#000000")
    text = b["name_en"].upper()
    if len(text) > 12:
        text = text[:10] + ".."
    svg = f"""<svg width="120" height="120" viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="100%" fill="{bg}" />
  <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="Helvetica Neue, sans-serif" font-weight="bold" font-size="16" letter-spacing="2" fill="#ffffff">{text}</text>
</svg>"""
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(svg)

# Load database
with open(DATA_FILE, "r", encoding="utf-8") as f:
    text = f.read()
brands = json.loads(text.replace("const BRANDS = ", "").strip().rstrip(";"))

low_res_found = 0
replaced = 0
svg_fallen_back = 0

for b in brands:
    bid = b["id"].replace("/", "_")
    png_path = LOGO_DIR / f"{bid}.png"
    svg_path = SVG_DIR / f"{bid}.svg"
    
    if not png_path.exists():
        continue
    
    try:
        with Image.open(png_path) as img:
            w, h = img.size
    except Exception:
        w, h = 0, 0
    
    if w < 100 or h < 100:
        low_res_found += 1
        print(f"Low-res detected: {bid} ({w}x{h})")
        
        # Try DDGS replaced
        tmp_path = LOGO_DIR / f"{bid}_tmp.png"
        success = scrape_hires(b["name_en"], tmp_path)
        
        if success:
            tmp_path.replace(png_path)
            replaced += 1
            print(f"  -> Replaced with hi-res PNG")
        else:
            if tmp_path.exists():
                tmp_path.unlink()
            png_path.unlink()
            create_svg(b, svg_path)
            svg_fallen_back += 1
            print(f"  -> Scrape failed. Deleted bad PNG and fell back to SVG.")

        time.sleep(1)

# Update data.js
updated_data = []
for b in brands:
    bid = b["id"].replace("/", "_")
    png_file = LOGO_DIR / f"{bid}.png"
    svg_file = SVG_DIR / f"{bid}.svg"
    
    if png_file.exists() and os.path.getsize(png_file) > 100:
        b["logo_url"] = f"./assets/logos/{bid}.png"
    elif svg_file.exists():
        b["logo_url"] = f"./assets/logos/svg/{bid}.svg"
        
    updated_data.append(b)

with open(DATA_FILE, "w", encoding="utf-8") as f:
    f.write("const BRANDS = " + json.dumps(updated_data, ensure_ascii=False, indent=2) + ";\n")

print(f"\nDone. Found {low_res_found} low-res logos, replaced {replaced} with hi-res, {svg_fallen_back} dropped to SVG.")
