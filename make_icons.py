from PIL import Image, ImageDraw, ImageFont
import os
os.makedirs('public', exist_ok=True)
for size in [192, 512]:
    img = Image.new('RGB', (size, size), '#000000')
    draw = ImageDraw.Draw(img)
    margin = size // 6
    draw.rounded_rectangle([margin, margin, size-margin, size-margin], radius=size//8, fill='#ec4899')
    try:
        font = ImageFont.truetype("arial.ttf", size//2)
    except:
        font = ImageFont.load_default()
    text = "S"
    bbox = draw.textbbox((0,0), text, font=font)
    w = bbox[2]-bbox[0]
    h = bbox[3]-bbox[1]
    draw.text(((size-w)/2, (size-h)/2 - size*0.05), text, fill='white', font=font)
    img.save(f'public/icon-{size}.png')
    print(f'Saved icon-{size}.png')