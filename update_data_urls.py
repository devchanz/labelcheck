import json
import os
import urllib.parse

# 1. Load existing data
data_file = 'd:/MyApp/clothes/js/data.js'
with open(data_file, 'r', encoding='utf-8') as f:
    text = f.read()

data_str = text.split('const BRANDS = ')[1].strip()
if data_str.endswith(';'): data_str = data_str[:-1]
brands = json.loads(data_str)

# SVG Generation Folder
svg_dir = 'd:/MyApp/clothes/assets/logos/svg'
os.makedirs(svg_dir, exist_ok=True)

for b in brands:
    en_name = b['name_en']
    ko_name = b['name_ko']
    company = b['parent_company']
    b_id = b['id'].replace('/', '_')
    
    # 2. Add Shop URL
    shop_url = ""
    if company == '삼성물산 패션부문':
        shop_url = f"https://www.ssfshop.com/search?keyword={urllib.parse.quote(en_name)}"
    elif company == '한섬':
        shop_url = f"https://www.thehandsome.com/ko/s/searchResult?query={urllib.parse.quote(en_name)}"
    elif company == 'LF':
        shop_url = f"https://www.lfmall.co.kr/search.do?cmd=search&text={urllib.parse.quote(en_name)}"
    elif company == '신세계인터내셔날':
        shop_url = f"https://www.sivillage.com/search/all?query={urllib.parse.quote(en_name)}"
    elif company == '코오롱FnC':
        shop_url = f"https://www.kolonmall.com/Search?query={urllib.parse.quote(en_name)}"
    elif company == '이랜드':
        shop_url = f"https://www.elandmall.co.kr/search?q={urllib.parse.quote(en_name)}"
    elif company == '세정':
        shop_url = f"https://sejungmall.com/search?keyword={urllib.parse.quote(ko_name)}"
    elif company == '대현':
        shop_url = f"https://www.daehyuninside.com/search?keyword={urllib.parse.quote(en_name)}"
    elif company == 'F&F':
        if "MLB KIDS" in en_name:
            shop_url = "https://www.mlb-korea.com/kids"
        elif "MLB" in en_name:
            shop_url = "https://www.mlb-korea.com"
        elif "DISCOVERY" in en_name:
            shop_url = "https://www.discover-expedition.com"
        elif "DUVETICA" in en_name:
            shop_url = "https://www.duvetica.co.kr"
        elif "SERGIO TACCHINI" in en_name:
            shop_url = "https://www.sergiotacchini.co.kr"
        elif "SUPRA" in en_name:
            shop_url = "https://www.suprafootwear.co.kr"
        elif "STRETCH ANGELS" in en_name:
            shop_url = "https://www.stretchAngels.com"
        else:
            shop_url = f"https://search.naver.com/search.naver?query={urllib.parse.quote(en_name)}"
    else:
        shop_url = f"https://search.naver.com/search.naver?query={urllib.parse.quote(en_name)}"
        
    b['shop_url'] = shop_url

    # 3. Generate SVG
    svg_val = en_name
    # if name is too long, split or reduce size, but we'll adapt size via SVG viewBox
    # A standard 120x48 viewBox
    # We will compute a rough font size based on string length to fit within 120 width
    font_size = 18
    if len(svg_val) > 8:
        font_size = max(10, 18 - (len(svg_val) - 8))
        
    svg_content = f"""<svg width="100%" height="100%" viewBox="0 0 120 48" xmlns="http://www.w3.org/2000/svg">
  <text x="50%" y="54%" dominant-baseline="middle" text-anchor="middle" font-family="Inter, -apple-system, sans-serif" font-weight="800" font-size="{font_size}" fill="#212121">{svg_val}</text>
</svg>"""
    svg_path = f"d:/MyApp/clothes/assets/logos/svg/{b_id}.svg"
    with open(svg_path, "w", encoding='utf-8') as sf:
        sf.write(svg_content)
        
    # Set SVG as the primary logo if Clearbit or manual image missing
    # But since user wants clearbit to be used, we will configure frontend
    # to try `data.logo_url` (Clearbit/PNG), and if error -> fallback to SVG!
    b['logo_svg'] = f"./assets/logos/svg/{b_id}.svg"

# Write updated data back
output_js = f"const BRANDS = {json.dumps(brands, ensure_ascii=False, indent=2)};\n"
with open(data_file, 'w', encoding='utf-8') as f:
    f.write(output_js)
