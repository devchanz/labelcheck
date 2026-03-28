#!/usr/bin/env python3
import os, json
from pathlib import Path

logo_dir = Path("assets/logos")
svg_dir = Path("assets/logos/svg")

available_png = {f.stem: f.name for f in logo_dir.glob("*.png") if os.path.getsize(f) > 500}
available_svg = {f.stem: f.name for f in svg_dir.glob("*.svg")} if svg_dir.exists() else {}

with open("js/data.js", "r", encoding="utf-8") as f:
    text = f.read()
data = json.loads(text.replace("const BRANDS = ", "").strip().rstrip(";"))

updated = 0
for brand in data:
    bid = brand["id"].replace("/", "_")
    if bid in available_png:
        brand["logo_url"] = f"./assets/logos/{available_png[bid]}"
        updated += 1
    elif bid in available_svg:
        brand["logo_url"] = f"./assets/logos/svg/{available_svg[bid]}"

with open("js/data.js", "w", encoding="utf-8") as f:
    f.write("const BRANDS = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n")

print(f"Updated {updated}/{len(data)} brands with real logos")
