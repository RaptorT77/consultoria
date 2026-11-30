import os
from PIL import Image
import numpy as np

src_path = r'C:/Users/TONY/.gemini/antigravity/brain/af3eba12-32e4-4706-bc2b-a69104f633e6/.user_uploaded/media_1796074667054_936c7e0e.jpg'
out_dir = 'public/images/brand'
os.makedirs(out_dir, exist_ok=True)

# Load original
im_rgb = Image.open(src_path).convert('RGB')
arr = np.array(im_rgb, dtype=np.float32)

# Alpha calculation (smooth anti-aliased edges)
diff = 255.0 - arr
max_diff = np.max(diff, axis=2)
alpha = np.clip((max_diff - 8.0) / 30.0 * 255.0, 0, 255).astype(np.uint8)

rgba_arr = np.dstack([arr.astype(np.uint8), alpha])
im_rgba = Image.fromarray(rgba_arr, 'RGBA')

# 1. TIGHT EMBLEM CROP
e_crop = im_rgba.crop((0, 0, 1024, 400))
e_alpha = np.array(e_crop)[:, :, 3]
e_pos = np.where(e_alpha > 10)
e_cmin, e_cmax = e_pos[1].min(), e_pos[1].max()
e_rmin, e_rmax = e_pos[0].min(), e_pos[0].max()

pad = 6
emblem_trans = e_crop.crop((max(0, e_cmin - pad), max(0, e_rmin - pad), min(1024, e_cmax + 1 + pad), min(400, e_rmax + 1 + pad)))
emblem_white = im_rgb.crop((max(0, e_cmin - pad), max(0, e_rmin - pad), min(1024, e_cmax + 1 + pad), min(400, e_rmax + 1 + pad)))

emblem_trans.save(os.path.join(out_dir, 'logo_emblem.png'))
emblem_white.save(os.path.join(out_dir, 'logo_emblem_white_bg.png'))
print(f"1. Emblem saved: {emblem_trans.size}")

# 2. TIGHT TEXT CROP ("DIRECTOR CONSULTING GROUP")
t_crop = im_rgba.crop((0, 430, 1024, 690))
t_alpha = np.array(t_crop)[:, :, 3]
t_pos = np.where(t_alpha > 10)
t_cmin, t_cmax = t_pos[1].min(), t_pos[1].max()
t_rmin, t_rmax = t_pos[0].min(), t_pos[0].max()

text_trans = t_crop.crop((max(0, t_cmin - pad), max(0, t_rmin - pad), min(1024, t_cmax + 1 + pad), min(690, t_rmax + 1 + pad)))
text_white = im_rgb.crop((max(0, t_cmin - pad), 430 + max(0, t_rmin - pad), min(1024, t_cmax + 1 + pad), 430 + min(690, t_rmax + 1 + pad)))
print(f"2. Text cropped: {text_trans.size}")

# 3. FULL STACKED LOGO (Tight crop)
f_pos = np.where(alpha > 10)
f_cmin, f_cmax = f_pos[1].min(), f_pos[1].max()
f_rmin, f_rmax = f_pos[0].min(), f_pos[0].max()
f_pad = 12

stacked_trans = im_rgba.crop((max(0, f_cmin - f_pad), max(0, f_rmin - f_pad), min(1024, f_cmax + 1 + f_pad), min(691, f_rmax + 1 + f_pad)))
stacked_white = im_rgb.crop((max(0, f_cmin - f_pad), max(0, f_rmin - f_pad), min(1024, f_cmax + 1 + f_pad), min(691, f_rmax + 1 + f_pad)))

stacked_trans.save(os.path.join(out_dir, 'logo_stacked_transparent.png'))
stacked_white.save(os.path.join(out_dir, 'logo_stacked.png'))
print(f"3. Stacked logo saved: {stacked_trans.size}")

# 4. HORIZONTAL LOCKUP (Emblem on left + Text on right)
# Scale: Emblem height ~240px, Text height ~160px for elegant visual balance
target_emblem_h = 240
target_emblem_w = int(emblem_trans.width * (target_emblem_h / float(emblem_trans.height)))
scaled_emblem_trans = emblem_trans.resize((target_emblem_w, target_emblem_h), Image.Resampling.LANCZOS)
scaled_emblem_white = emblem_white.resize((target_emblem_w, target_emblem_h), Image.Resampling.LANCZOS)

target_text_h = 154
target_text_w = int(text_trans.width * (target_text_h / float(text_trans.height)))
scaled_text_trans = text_trans.resize((target_text_w, target_text_h), Image.Resampling.LANCZOS)
scaled_text_white = text_white.resize((target_text_w, target_text_h), Image.Resampling.LANCZOS)

gap = 36
h_canvas_w = target_emblem_w + gap + target_text_w + 32
h_canvas_h = max(target_emblem_h, target_text_h) + 24

# Transparent horizontal
h_trans = Image.new('RGBA', (h_canvas_w, h_canvas_h), (255, 255, 255, 0))
h_trans.paste(scaled_emblem_trans, (16, (h_canvas_h - target_emblem_h) // 2), scaled_emblem_trans)
h_trans.paste(scaled_text_trans, (16 + target_emblem_w + gap, (h_canvas_h - target_text_h) // 2), scaled_text_trans)
h_trans.save(os.path.join(out_dir, 'logo_horizontal_transparent.png'))

# White background horizontal
h_white = Image.new('RGB', (h_canvas_w, h_canvas_h), (255, 255, 255))
h_white.paste(scaled_emblem_white, (16, (h_canvas_h - target_emblem_h) // 2))
h_white.paste(scaled_text_white, (16 + target_emblem_w + gap, (h_canvas_h - target_text_h) // 2))
h_white.save(os.path.join(out_dir, 'logo_horizontal.png'))
print(f"4. Horizontal lockup saved: {h_trans.size}")

# 5. DARK MODE VARIANTS (Navy -> Pure White text, retaining warm gold and steel gradients)
def make_dark_mode_image(rgba_img):
    img_arr = np.array(rgba_img).copy()
    r = img_arr[:, :, 0]
    g = img_arr[:, :, 1]
    b = img_arr[:, :, 2]
    a = img_arr[:, :, 3]
    
    # Identify dark navy pixels (R < 60, G < 70, B < 85, A > 30)
    navy_mask = (r < 65) & (g < 75) & (b < 95) & (a > 30)
    # Turn navy pixels into crisp white/off-white #F8FAFC
    img_arr[navy_mask, 0] = 250
    img_arr[navy_mask, 1] = 250
    img_arr[navy_mask, 2] = 252
    
    return Image.fromarray(img_arr, 'RGBA')

h_dark_trans = make_dark_mode_image(h_trans)
h_dark_trans.save(os.path.join(out_dir, 'logo_horizontal_dark_mode.png'))

stacked_dark_trans = make_dark_mode_image(stacked_trans)
stacked_dark_trans.save(os.path.join(out_dir, 'logo_stacked_dark_mode.png'))

emblem_dark_trans = make_dark_mode_image(emblem_trans)
emblem_dark_trans.save(os.path.join(out_dir, 'logo_emblem_dark_mode.png'))
print("5. Dark mode variants saved successfully")

# 6. FAVICONS & APPLE TOUCH ICONS
# 64x64 and 32x32 Favicon
for size in [32, 48, 64]:
    fav = Image.new('RGBA', (size, size), (255, 255, 255, 0))
    pad_px = max(2, int(size * 0.08))
    usable = size - (pad_px * 2)
    ratio = min(usable / float(emblem_trans.width), usable / float(emblem_trans.height))
    ew = int(emblem_trans.width * ratio)
    eh = int(emblem_trans.height * ratio)
    re_emblem = emblem_trans.resize((ew, eh), Image.Resampling.LANCZOS)
    fav.paste(re_emblem, ((size - ew) // 2, (size - eh) // 2), re_emblem)
    fav.save(f'public/favicon-{size}x{size}.png')
    if size == 64:
        fav.save('public/favicon.png')

# 180x180 Apple Touch Icon (White rounded background)
apple_icon = Image.new('RGBA', (180, 180), (255, 255, 255, 255))
usable_a = 150
ratio_a = min(usable_a / float(emblem_trans.width), usable_a / float(emblem_trans.height))
a_w = int(emblem_trans.width * ratio_a)
a_h = int(emblem_trans.height * ratio_a)
re_apple = emblem_trans.resize((a_w, a_h), Image.Resampling.LANCZOS)
apple_icon.paste(re_apple, ((180 - a_w) // 2, (180 - a_h) // 2), re_apple)
apple_icon.save('public/apple-touch-icon.png')
print("6. Favicons and Apple Touch Icons generated in public/")
