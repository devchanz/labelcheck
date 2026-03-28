from PIL import Image, ImageDraw, ImageFont
import os

os.makedirs('d:/MyApp/clothes/assets/icons', exist_ok=True)
os.makedirs('d:/MyApp/clothes/assets/logos', exist_ok=True)

def create_icon(size, filename, text="LC", bg_color="#E53935", text_color="#FFFFFF"):
    img = Image.new('RGB', (size, size), color=bg_color)
    d = ImageDraw.Draw(img)
    try:
        font = ImageFont.truetype("arial.ttf", int(size * 0.5))
    except (IOError, OSError):
        font = ImageFont.load_default()
    
    # get text size
    text_bbox = d.textbbox((0, 0), text, font=font)
    text_w = text_bbox[2] - text_bbox[0]
    text_h = text_bbox[3] - text_bbox[1]
    
    x = (size - text_w) / 2
    y = (size - text_h) / 2 - (size * 0.05)
    
    d.text((x, y), text, font=font, fill=text_color)
    img.save(filename)

create_icon(192, 'd:/MyApp/clothes/assets/icons/icon-192.png')
create_icon(512, 'd:/MyApp/clothes/assets/icons/icon-512.png')

# Create LEMAIRE logo (120x60 transparent)
img_lemaire = Image.new('RGBA', (120, 60), color=(255, 255, 255, 0))
d_lemaire = ImageDraw.Draw(img_lemaire)
try:
    font_lemaire = ImageFont.truetype("arial.ttf", 20)
except (IOError, OSError):
    font_lemaire = ImageFont.load_default()
d_lemaire.text((10, 20), "LEMAIRE", font=font_lemaire, fill=(50, 50, 50, 255))
img_lemaire.save('d:/MyApp/clothes/assets/logos/samsung_lemaire.png')
