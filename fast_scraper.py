#!/usr/bin/env python3
import os, sys, json, time
from pathlib import Path
import urllib.request
import urllib.error

LOGO_DIR = Path("assets/logos")
LOGO_DIR.mkdir(parents=True, exist_ok=True)
SVG_DIR = LOGO_DIR / "svg"
SVG_DIR.mkdir(parents=True, exist_ok=True)

with open("js/data.js", "r", encoding="utf-8") as f:
    text = f.read()
brands = json.loads(text.replace("const BRANDS = ", "").strip().rstrip(";"))

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
}

def download_image(url, filepath):
    try:
        req = urllib.request.Request(url, headers=HEADERS)
        with urllib.request.urlopen(req, timeout=5) as response:
            if response.status == 200:
                data = response.read()
                if len(data) > 500:
                    with open(filepath, "wb") as f:
                        f.write(data)
                    return True
    except Exception:
        pass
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

    if png_path.exists() and os.path.getsize(png_path) > 500:
        got = True
        success_png += 1
        continue

    # Attempt Clearbit mapped
    if bid in CLEARBIT:
        got = download_image(f"https://logo.clearbit.com/{CLEARBIT[bid]}?size=120", png_path)
    
    # Attempt Clearbit unmapped using strict name deduction
    if not got:
        clean = b["name_en"].lower().replace(" ", "").replace("'", "").replace("&", "and").replace(".", "")
        for tld in [".com", ".co.kr"]:
            if download_image(f"https://logo.clearbit.com/{clean}{tld}?size=120", png_path):
                got = True
                break
    
    # Attempt Google Favicon
    if not got and bid in CLEARBIT:
        got = download_image(f"https://www.google.com/s2/favicons?domain={CLEARBIT[bid]}&sz=128", png_path)

    if got:
        success_png += 1
    else:
        tier5_svg(b, svg_path)
        success_svg.append(bid)

# Update data.js natively to skip another python shell requirement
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

print("----------------------------------------")
print("SUCCESS!")
print(f"Total PNGs Downloaded: {success_png}")
print(f"Total SVG Fallbacks: {len(success_svg)}")
print(f"SVG fallback items: {', '.join(success_svg[:20])} ... and {max(0, len(success_svg)-20)} more")
print("----------------------------------------")
