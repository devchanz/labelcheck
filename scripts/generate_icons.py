import os
from PIL import Image, ImageDraw, ImageFont

def create_gradient_mask(size, color1, color2):
    """Creates a vertical gradient image."""
    base = Image.new('RGB', (size, size), color1)
    top = Image.new('RGB', (size, size), color2)
    mask = Image.new('L', (size, size))
    draw = ImageDraw.Draw(mask)
    for i in range(size):
        draw.line((0, i, size, i), fill=int(255 * (i / size)))
    base.paste(top, (0, 0), mask)
    return base

def hex_to_rgb(hex_str):
    hex_str = hex_str.lstrip('#')
    return tuple(int(hex_str[i:i+2], 16) for i in (0, 2, 4))

def draw_centered_text(draw, size, text, font, y_offset=0):
    bbox = draw.textbbox((0, 0), text, font=font)
    w, h = bbox[2] - bbox[0], bbox[3] - bbox[1]
    draw.text(((size - w) / 2, (size - h) / 2 + y_offset), text, font=font, fill=(255, 255, 255))

def generate_icons():
    output_dir = r"d:\MyApp\clothes\assets\icons"
    os.makedirs(output_dir, exist_ok=True)
    
    size = 512
    # Colors: #1a1a2e to #16213e
    color1 = hex_to_rgb("#1a1a2e")
    color2 = hex_to_rgb("#16213e")
    
    # Create master image
    img = create_gradient_mask(size, color1, color2)
    draw = ImageDraw.Draw(img)
    
    # Try to load a clean sans-serif font
    fonts_to_try = [
        "arial.ttf", "arialbd.ttf", "segoeui.ttf", "segoeuib.ttf",
        "Pretendard-Bold.otf", "Pretendard-Bold.ttf", "Inter-Bold.ttf"
    ]
    
    main_font = None
    sub_font = None
    
    for f in fonts_to_try:
        try:
            main_font = ImageFont.truetype(f, 220)
            sub_font = ImageFont.truetype(f, 40)
            break
        except:
            continue
    
    if main_font is None:
        main_font = ImageFont.load_default()
        sub_font = ImageFont.load_default()
    
    # Draw LC
    draw_centered_text(draw, size, "LC", main_font, y_offset=-20)
    
    # Draw thin line and LabelCheck
    line_y = size // 2 + 100
    draw.line((size // 2 - 100, line_y, size // 2 + 100, line_y), fill=(255, 255, 255), width=2)
    draw_centered_text(draw, size, "LabelCheck", sub_font, y_offset=130)
    
    # Target sizes
    sizes = [72, 96, 128, 144, 152, 192, 384, 512]
    
    for s in sizes:
        resized = img.resize((s, s), Image.LANCZOS)
        resized.save(os.path.join(output_dir, f"icon-{s}.png"), "PNG")
        print(f"Generated icon-{s}.png")

if __name__ == "__main__":
    generate_icons()
