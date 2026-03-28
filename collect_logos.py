#!/usr/bin/env python3
"""
LabelCheck — Automated Brand Logo Collector
Runs 100% autonomously. No user interaction needed at any point.
Multi-tier: Clearbit → Google Favicon → Selenium Headless → SVG fallback
"""

import os, sys, json, time, subprocess
from pathlib import Path
from urllib.parse import quote

# Auto-install dependencies
for pkg in ["requests", "Pillow", "selenium", "webdriver-manager"]:
    try:
        __import__(pkg.split("-")[0].lower().replace("pillow","PIL"))
    except ImportError:
        subprocess.check_call([sys.executable, "-m", "pip", "install", pkg, "-q"])

import requests
from PIL import Image
from io import BytesIO

LOGO_DIR = Path("assets/logos")
LOGO_DIR.mkdir(parents=True, exist_ok=True)

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/125.0.0.0 Safari/537.36",
    "Accept": "image/webp,image/apng,image/*,*/*;q=0.8",
    "Accept-Language": "ko-KR,ko;q=0.9,en;q=0.8",
    "Referer": "https://www.google.com/"
}

with open("js/data.js", "r", encoding="utf-8") as f:
    text = f.read()
brands = json.loads(text.replace("const BRANDS = ", "").strip().rstrip(";"))

def download_image(url, filepath, timeout=10):
    try:
        resp = requests.get(url, headers=HEADERS, timeout=timeout, stream=True)
        if resp.status_code == 200 and "image" in resp.headers.get("content-type", ""):
            img_data = resp.content
            if len(img_data) > 500:
                with open(filepath, "wb") as f:
                    f.write(img_data)
                return True
    except Exception:
        pass
    return False

def resize_logo(filepath, max_width=120):
    try:
        img = Image.open(filepath)
        if img.width > max_width:
            ratio = max_width / img.width
            img = img.resize((max_width, int(img.height * ratio)), Image.LANCZOS)
        if img.mode != "RGBA":
            img = img.convert("RGBA")
        img.save(filepath, "PNG")
    except Exception:
        pass

# Tier 1: Clearbit
def try_clearbit(domain, filepath):
    return download_image(f"https://logo.clearbit.com/{domain}?size=120", filepath)

# Tier 2: Google Favicon (128px)
def try_google_favicon(domain, filepath):
    return download_image(f"https://www.google.com/s2/favicons?domain={domain}&sz=128", filepath)

# Tier 3: Brand website og:image
def try_og_image(url, filepath):
    try:
        resp = requests.get(url, headers=HEADERS, timeout=10)
        if resp.status_code == 200:
            from html.parser import HTMLParser
            class OGParser(HTMLParser):
                og_image = None
                def handle_starttag(self, tag, attrs):
                    if tag == "meta":
                        d = dict(attrs)
                        if d.get("property") == "og:image" and d.get("content"):
                            self.og_image = d["content"]
            parser = OGParser()
            parser.feed(resp.text)
            if parser.og_image:
                return download_image(parser.og_image, filepath)
    except Exception:
        pass
    return False

# Tier 4: Selenium headless (for Korean malls)
_driver = None
def get_selenium_driver():
    global _driver
    if _driver is None:
        try:
            from selenium import webdriver
            from selenium.webdriver.chrome.options import Options
            from selenium.webdriver.chrome.service import Service
            from webdriver_manager.chrome import ChromeDriverManager
            opts = Options()
            opts.add_argument("--headless=new")
            opts.add_argument("--no-sandbox")
            opts.add_argument("--disable-dev-shm-usage")
            opts.add_argument("--window-size=1920,1080")
            opts.add_argument(f"user-agent={HEADERS['User-Agent']}")
            _driver = webdriver.Chrome(service=Service(ChromeDriverManager().install()), options=opts)
        except Exception as e:
            print(f"Selenium setup failed: {e}")
            _driver = False
    return _driver if _driver else None

def try_selenium_logo(url, css_selectors, filepath):
    driver = get_selenium_driver()
    if not driver:
        return False
    try:
        driver.get(url)
        time.sleep(3)
        for selector in css_selectors:
            try:
                from selenium.webdriver.common.by import By
                el = driver.find_element(By.CSS_SELECTOR, selector)
                src = el.get_attribute("src") or el.get_attribute("data-src")
                if src:
                    if src.startswith("//"):
                        src = "https:" + src
                    elif src.startswith("/"):
                        from urllib.parse import urlparse
                        parsed = urlparse(url)
                        src = f"{parsed.scheme}://{parsed.netloc}{src}"
                    if download_image(src, filepath):
                        return True
            except Exception:
                continue
    except Exception:
        pass
    return False

# ===== BRAND → SOURCE MAPPING =====
CLEARBIT_DOMAINS = {
    "samsung_lemaire": "lemaire.fr",
    "samsung_commedesgarcons": "commedesgarcons.com",
    "samsung_isseymiyake": "isseymiyake.com",
    "samsung_jacquemus": "jacquemus.com",
    "samsung_ami": "ami-paris.com",
    "samsung_maisonkitsune": "maisonkitsune.com",
    "samsung_theory": "theory.com",
    "samsung_ganni": "ganni.com",
    "samsung_ragandbone": "rag-bone.com",
    "samsung_suitsupply": "suitsupply.com",
    "samsung_aliceolivia": "aliceandolivia.com",
    "samsung_alaia": "maison-alaia.com",
    "hanseom_lanvin": "lanvin.com",
    "hanseom_bally": "bally.com",
    "hanseom_canali": "canali.com",
    "hanseom_rochas": "rochas.com",
    "hanseom_philliplim": "31philliplim.com",
    "hanseom_calvinklein": "calvinklein.com",
    "hanseom_dkny": "dkny.com",
    "hanseom_clubmonaco": "clubmonaco.com",
    "hanseom_tommy": "tommy.com",
    "hanseom_americaneagle": "ae.com",
    "lf_isabelmarant": "isabelmarant.com",
    "lf_maxmara": "maxmara.com",
    "lf_joseph": "joseph-fashion.com",
    "lf_vince": "vince.com",
    "lf_vanessabruno": "vanessabruno.com",
    "lf_reebok": "reebok.com",
    "lf_barbour": "barbour.com",
    "shinsegae_armani": "armani.com",
    "shinsegae_brunellocucinelli": "brunellocucinelli.com",
    "shinsegae_rickowens": "rickowens.eu",
    "shinsegae_paulsmith": "paulsmith.com",
    "shinsegae_herno": "herno.com",
    "shinsegae_jlindeberg": "jlindeberg.com",
    "shinsegae_akris": "akris.com",
    "shinsegae_courreges": "courreges.com",
    "shinsegae_stjohn": "stjohnknits.com",
    "shinsegae_juicycouture": "juicycouture.com",
    "shinsegae_nautica": "nautica.com",
    "shinsegae_harleydavidson": "harley-davidson.com",
    "kolon_marcjacobs": "marcjacobs.com",
    "kolon_iro": "iroparis.com",
    "kolon_gfore": "gfore.com",
    "fnf_duvetica": "duvetica.com",
    "fnf_sergiotacchini": "sergiotacchini.com",
    "fnf_supra": "suprafootwear.com",
    "eland_newbalance": "newbalance.com",
}

SELENIUM_TARGETS = {
    # SSF Shop — Samsung brands
    "samsung_galaxy": ("https://www.ssfshop.com/GALAXY/main", [".brand-logo img", ".logo img", "header img[alt*='Galaxy']", "img[alt*='GALAXY']"]),
    "samsung_beanpole": ("https://www.ssfshop.com/BEANPOLE/main", [".brand-logo img", ".logo img", "img[alt*='BEANPOLE']"]),
    "samsung_kuho": ("https://www.ssfshop.com/KUHO/main", [".brand-logo img", "img[alt*='KUHO']"]),
    "samsung_kuhoplus": ("https://www.ssfshop.com/KUHO-PLUS/main", [".brand-logo img", "img[alt*='kuho']"]),
    "samsung_lansmere": ("https://www.ssfshop.com/LANSMERE/main", [".brand-logo img", "img[alt*='LANSMERE']"]),
    "samsung_lebeige": ("https://www.ssfshop.com/LE-BEIGE/main", [".brand-logo img", "img[alt*='LE BEIGE']"]),
    "samsung_rogatis": ("https://www.ssfshop.com/ROGATIS/main", [".brand-logo img", "img[alt*='ROGATIS']"]),
    "samsung_beaker": ("https://www.ssfshop.com/BEAKER/main", [".brand-logo img", "img[alt*='BEAKER']"]),
    "samsung_8seconds": ("https://www.ssfshop.com/8SECONDS/main", [".brand-logo img", "img[alt*='8seconds']"]),
    "samsung_theaperture": ("https://www.ssfshop.com/THE-APERTURE/main", [".brand-logo img"]),
    "samsung_10corsocomo": ("https://www.ssfshop.com/10-CORSO-COMO/main", [".brand-logo img"]),
    "samsung_studionicholson": ("https://www.ssfshop.com/STUDIO-NICHOLSON/main", [".brand-logo img"]),
    "samsung_slowear": ("https://www.ssfshop.com/SLOWEAR/main", [".brand-logo img"]),
    "samsung_aspesi": ("https://www.ssfshop.com/ASPESI/main", [".brand-logo img"]),
    "samsung_planc": ("https://www.ssfshop.com/PLAN-C/main", [".brand-logo img"]),
    "samsung_heartist": ("https://www.ssfshop.com/HEARTIST/main", [".brand-logo img"]),
    "samsung_rapido": ("https://www.ssfshop.com/RAPIDO/main", [".brand-logo img"]),
    "samsung_labelc": ("https://www.ssfshop.com/LABEL-C/main", [".brand-logo img"]),
    "samsung_juunj": ("https://www.ssfshop.com/JUUN-J/main", [".brand-logo img"]),
    # Handsome
    "hanseom_time": ("https://www.thehandsome.com/ko/b/TM", [".brand-logo img", ".logo-area img", "img[alt*='TIME']"]),
    "hanseom_mine": ("https://www.thehandsome.com/ko/b/MN", [".brand-logo img", "img[alt*='MINE']"]),
    "hanseom_thecashmere": ("https://www.thehandsome.com/ko/b/CS", [".brand-logo img", "img[alt*='CASHMERE']"]),
    "hanseom_system": ("https://www.thehandsome.com/ko/b/SY", [".brand-logo img", "img[alt*='SYSTEM']"]),
    "hanseom_systemhomme": ("https://www.thehandsome.com/ko/b/SH", [".brand-logo img"]),
    "hanseom_sjsj": ("https://www.thehandsome.com/ko/b/SJ", [".brand-logo img"]),
    "hanseom_sjyp": ("https://www.thehandsome.com/ko/b/SP", [".brand-logo img"]),
    "hanseom_decke": ("https://www.thehandsome.com/ko/b/DK", [".brand-logo img"]),
    "hanseom_lattbyt": ("https://www.thehandsome.com/ko/b/LT", [".brand-logo img"]),
    "hanseom_obzee": ("https://www.thehandsome.com/ko/b/OB", [".brand-logo img"]),
    "hanseom_o2nd": ("https://www.thehandsome.com/ko/b/ON", [".brand-logo img"]),
    "hanseom_2ndfloor": ("https://www.thehandsome.com/ko/b/SF", [".brand-logo img"]),
    "hanseom_rougelounge": ("https://www.thehandsome.com/ko/b/RL", [".brand-logo img"]),
    "hanseom_timehomme": ("https://www.thehandsome.com/ko/b/TH", [".brand-logo img"]),
    "hanseom_mue": ("https://www.thehandsome.com/ko/b/MU", [".brand-logo img"]),
    "hanseom_tomgreyhound": ("https://www.thehandsome.com/ko/b/TG", [".brand-logo img"]),
    "hanseom_fourm": ("https://www.thehandsome.com/ko/b/FM", [".brand-logo img"]),
    "hanseom_lanvincollection": ("https://www.thehandsome.com/ko/b/LC", [".brand-logo img"]),
    # LF Mall
    "lf_maestro": ("https://www.lfmall.co.kr/brand/maestro.do", [".brand-logo img", "img[alt*='MAESTRO']"]),
    "lf_daks": ("https://www.lfmall.co.kr/brand/daks.do", [".brand-logo img", "img[alt*='DAKS']"]),
    "lf_hazzys": ("https://www.lfmall.co.kr/brand/hazzys.do", [".brand-logo img", "img[alt*='HAZZYS']"]),
    "lf_jillstuart": ("https://www.lfmall.co.kr/brand/jillstuart.do", [".brand-logo img"]),
    "lf_atcorner": ("https://www.lfmall.co.kr/brand/atcorner.do", [".brand-logo img"]),
    "lf_athevanessabruno": ("https://www.lfmall.co.kr/brand/athevanessabruno.do", [".brand-logo img"]),
    "lf_leonard": ("https://www.lfmall.co.kr/brand/leonard.do", [".brand-logo img"]),
    "lf_allegri": ("https://www.lfmall.co.kr/brand/allegri.do", [".brand-logo img"]),
    "lf_barbarabui": ("https://www.lfmall.co.kr/brand/barbarabui.do", [".brand-logo img"]),
    "lf_dunst": ("https://www.lfmall.co.kr/brand/dunst.do", [".brand-logo img"]),
    "lf_tngt": ("https://www.lfmall.co.kr/brand/tngt.do", [".brand-logo img"]),
    "lf_ilcorso": ("https://www.lfmall.co.kr/brand/ilcorso.do", [".brand-logo img"]),
    "lf_raum": ("https://www.lfmall.co.kr/brand/raum.do", [".brand-logo img"]),
    # Kolon Mall
    "kolon_cambridgemembers": ("https://www.kolonmall.com/CAMBRIDGE-MEMBERS", [".brand-logo img", "img[alt*='CAMBRIDGE']"]),
    "kolon_kolonsport": ("https://www.kolonmall.com/KOLON-SPORT", [".brand-logo img"]),
    "kolon_series": ("https://www.kolonmall.com/SERIES", [".brand-logo img"]),
    "kolon_recode": ("https://www.kolonmall.com/RECODE", [".brand-logo img"]),
    "kolon_customellow": ("https://www.kolonmall.com/CUSTOMELLOW", [".brand-logo img"]),
    "kolon_henrycottons": ("https://www.kolonmall.com/HENRY-COTTONS", [".brand-logo img"]),
    "kolon_luckychouette": ("https://www.kolonmall.com/LUCKY-CHOUETTE", [".brand-logo img"]),
    "kolon_couronne": ("https://www.kolonmall.com/COURONNE", [".brand-logo img"]),
    "kolon_suecommabonnie": ("https://www.kolonmall.com/SUECOMMA-BONNIE", [".brand-logo img"]),
    "kolon_waac": ("https://www.kolonmall.com/WAAC", [".brand-logo img"]),
    "kolon_elord": ("https://www.kolonmall.com/ELORD", [".brand-logo img"]),
    "kolon_neilbarrett": ("https://www.kolonmall.com/NEIL-BARRETT", [".brand-logo img"]),
    "kolon_commonground": ("https://www.kolonmall.com/COMMON-GROUND", [".brand-logo img"]),
    "kolon_goldenbear": ("https://www.kolonmall.com/GOLDEN-BEAR", [".brand-logo img"]),
    "kolon_honmaclub": ("https://www.kolonmall.com/HONMA", [".brand-logo img"]),
    # F&F individual sites
    "fnf_mlb": ("https://www.mlb-korea.com", ["header img", ".logo img", "img[alt*='MLB']"]),
    "fnf_mlbkids": ("https://www.mlb-korea.com", ["header img", ".logo img"]),
    "fnf_discovery": ("https://www.discover-expedition.com", ["header img", ".logo img"]),
    "fnf_stretchangels": ("https://www.stretchAngels.com", ["header img", ".logo img"]),
    # Eland brand sites
    "eland_spao": ("https://www.spao.com", ["header img", ".logo img"]),
    "eland_whoau": ("https://www.whoau.com", ["header img", ".logo img"]),
    "eland_mixxo": ("https://www.mixxo.com", ["header img", ".logo img"]),
    "eland_roem": ("https://www.roem.com", ["header img", ".logo img"]),
    "eland_newbalancekids": ("https://www.nbkorea.com", ["header img", ".logo img"]),
    "eland_enc": ("https://www.elandmall.co.kr", ["img[alt*='EnC']"]),
    "eland_clovis": ("https://www.elandmall.co.kr", ["img[alt*='CLOVIS']"]),
    "eland_eblin": ("https://www.elandmall.co.kr", ["img[alt*='EBLIN']"]),
    "eland_folder": ("https://www.elandmall.co.kr", ["img[alt*='FOLDER']"]),
    # Sejung
    "sejung_indian": ("https://sejungmall.com", ["img[alt*='INDIAN']", ".brand-logo img"]),
    "sejung_brunobaffi": ("https://sejungmall.com", ["img[alt*='BRUNO']", ".brand-logo img"]),
    "sejung_wellmade": ("https://sejungmall.com", ["img[alt*='WELLMADE']"]),
    "sejung_thereable": ("https://sejungmall.com", ["img[alt*='REABLE']"]),
    "sejung_tremolo": ("https://sejungmall.com", ["img[alt*='TREMOLO']"]),
    "sejung_wmc": ("https://sejungmall.com", ["img[alt*='WMC']"]),
    "sejung_olivialauren": ("https://sejungmall.com", ["img[alt*='OLIVIA']"]),
    "sejung_anthem": ("https://sejungmall.com", ["img[alt*='ANTHEM']"]),
    "sejung_didierdubot": ("https://sejungmall.com", ["img[alt*='DIDIER']"]),
    # Daehyun
    "daehyun_mojo": ("https://www.daehyuninside.com", ["img[alt*='MOJO']", ".brand-logo img"]),
    "daehyun_dewl": ("https://www.daehyuninside.com", ["img[alt*='DEWL']"]),
    "daehyun_zooc": ("https://www.daehyuninside.com", ["img[alt*='ZOOC']"]),
    "daehyun_cccollect": ("https://www.daehyuninside.com", ["img[alt*='CC']"]),
    "daehyun_archive2253": ("https://www.daehyuninside.com", ["img[alt*='ARCHIVE']"]),
    "daehyun_decave": ("https://www.daehyuninside.com", ["img[alt*='DECAVE']"]),
}

success = 0
failed = []

for brand in brands:
    bid = brand["id"].replace("/", "_")
    filepath = LOGO_DIR / f"{bid}.png"

    if filepath.exists() and os.path.getsize(filepath) > 500:
        success += 1
        continue

    got = False

    if not got and bid in CLEARBIT_DOMAINS:
        got = try_clearbit(CLEARBIT_DOMAINS[bid], filepath)
        if got: print(f"SUCCESS {bid}: Clearbit")

    if not got and bid in CLEARBIT_DOMAINS:
        got = try_google_favicon(CLEARBIT_DOMAINS[bid], filepath)
        if got: print(f"SUCCESS {bid}: Google Favicon")

    if not got and bid in CLEARBIT_DOMAINS:
        got = try_og_image(f"https://{CLEARBIT_DOMAINS[bid]}", filepath)
        if got: print(f"SUCCESS {bid}: og:image")

    if not got and bid in SELENIUM_TARGETS:
        url, selectors = SELENIUM_TARGETS[bid]
        got = try_selenium_logo(url, selectors, filepath)
        if got: print(f"SUCCESS {bid}: Selenium")

    if not got:
        clean = brand["name_en"].lower().replace(" ", "").replace("'", "").replace("&", "and").replace(".", "")
        for domain in [f"{clean}.com", f"{clean}.co.kr", f"www.{clean}.com"]:
            if try_clearbit(domain, filepath) or try_google_favicon(domain, filepath):
                got = True
                print(f"SUCCESS {bid}: domain guess ({domain})")
                break

    if got:
        resize_logo(filepath)
        success += 1
    else:
        failed.append(bid)
        print(f"FAILED {bid}: all tiers failed - keeping SVG fallback")
    time.sleep(0.3)

if _driver:
    try: _driver.quit()
    except: pass

print(f"\n{'='*50}")
print(f"RESULTS: {success}/{len(brands)} logos collected")
print(f"Failed ({len(failed)}): {', '.join(failed)}")
