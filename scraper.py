#!/usr/bin/env python3
import os, sys, json, time, subprocess
from pathlib import Path

# Auto-install dependencies
for pkg in ["requests", "Pillow", "duckduckgo-search"]:
    try:
        if pkg == "duckduckgo-search":
            __import__("duckduckgo_search")
        else:
            __import__(pkg.split("-")[0].lower().replace("pillow","PIL"))
    except ImportError:
        subprocess.check_call([sys.executable, "-m", "pip", "install", pkg, "-q"])

import requests
from PIL import Image
from duckduckgo_search import DDGS

LOGO_DIR = Path("assets/logos")
LOGO_DIR.mkdir(parents=True, exist_ok=True)
SVG_DIR = LOGO_DIR / "svg"
SVG_DIR.mkdir(parents=True, exist_ok=True)

with open("js/data.js", "r", encoding="utf-8") as f:
    text = f.read()
brands = json.loads(text.replace("const BRANDS = ", "").strip().rstrip(";"))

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

def format_image(filepath):
    try:
        img = Image.open(filepath)
        if img.width > 120:
            ratio = 120 / img.width
            img = img.resize((120, int(img.height * ratio)), Image.LANCZOS)
        if img.mode != "RGBA":
            img = img.convert("RGBA")
        img.save(filepath, "PNG")
        return True
    except Exception:
        if os.path.exists(filepath):
            os.remove(filepath)
        return False

CLEARBIT = {
    "shinsegae_armani": "armani.com",
    "shinsegae_brunellocucinelli": "brunellocucinelli.com",
    "shinsegae_rickowens": "rickowens.eu",
    "hanseom_bally": "bally.com",
    "hanseom_lanvin": "lanvin.com",
    "hanseom_calvinklein": "calvinklein.com",
    "hanseom_dkny": "dkny.com",
    "kolon_marcjacobs": "marcjacobs.com",
    "hanseom_tommy": "tommyhilfiger.com",
    "hanseom_clubmonaco": "clubmonaco.com",
    "lf_maxmara": "maxmara.com",
    "lf_isabelmarant": "isabelmarant.com",
    "samsung_maisonkitsune": "maisonkitsune.com",
    "samsung_theory": "theory.com",
    "lf_reebok": "reebok.com",
    "shinsegae_paulsmith": "paulsmith.com",
    "samsung_ami": "amiparis.com",
    "samsung_ganni": "ganni.com",
    "samsung_jacquemus": "jacquemus.com",
    "shinsegae_akris": "akris.com",
    "shinsegae_courreges": "courreges.com",
    "shinsegae_nautica": "nautica.com",
    "shinsegae_juicycouture": "juicycouture.com",
    "hanseom_rochas": "rochas.com",
    "hanseom_canali": "canali.com",
    "hanseom_americaneagle": "ae.com",
    "fnf_supra": "supra.com",
    "fnf_duvetica": "duvetica.com",
    "kolon_iro": "iroparis.com",
    "kolon_neilbarrett": "neilbarrett.com",
    "samsung_isseymiyake": "isseymiyake.com",
    "samsung_commedesgarcons": "commedesgarcons.com",
    "samsung_ragandbone": "rag-bone.com",
    "samsung_aliceolivia": "aliceandolivia.com",
    "samsung_aspesi": "aspesi.com",
    "samsung_suitsupply": "suitsupply.com",
    "hanseom_philliplim": "31philliplim.com",
    "eland_newbalance": "newbalance.com",
    "fnf_sergiotacchini": "sergiotacchini.com",
    "fnf_discovery": "discoveryexpedition.com"
}

def tier2_clearbit(bid, filepath):
    if bid in CLEARBIT:
        url = f"https://logo.clearbit.com/{CLEARBIT[bid]}?size=120"
        if download_image(url, filepath):
            return format_image(filepath)
    return False

def tier3_ddgs(query, filepath):
    try:
        results = DDGS().images(f"{query} brand logo transparent", max_results=2)
        for r in results:
            if download_image(r['image'], filepath):
                if format_image(filepath):
                    return True
    except Exception:
        pass
    return False

def tier5_svg(b, filepath):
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
    return True

success_png = 0
success_svg = []

for b in brands:
    bid = b["id"].replace("/", "_")
    png_path = LOGO_DIR / f"{bid}.png"
    svg_path = SVG_DIR / f"{bid}.svg"

    got = False
    
    # Use cache if already downloaded successfully
    if png_path.exists() and os.path.getsize(png_path) > 500:
        got = True
        success_png += 1
        continue

    # Tier 2
    if not got:
        got = tier2_clearbit(bid, png_path)

    # Tier 3 (DDGS for all others)
    if not got:
        got = tier3_ddgs(f"{b['name_ko']} {b['name_en']}", png_path)

    if got:
        success_png += 1
    else:
        tier5_svg(b, svg_path)
        success_svg.append(bid)
    
    time.sleep(0.5)

print(f"Total PNGs: {success_png}")
print(f"Total SVGs: {len(success_svg)}")
print(f"SVG Brands: {', '.join(success_svg)}")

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

with open("js/data.js", "w", encoding="utf-8") as f:
    f.write("const BRANDS = " + json.dumps(updated_data, ensure_ascii=False, indent=2) + ";\n")
