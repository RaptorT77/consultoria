import os
from PIL import Image
import numpy as np

src_path = r'C:/Users/TONY/.gemini/antigravity/brain/af3eba12-32e4-4706-bc2b-a69104f633e6/.user_uploaded/media_1796074667054_936c7e0e.jpg'
out_dir = 'public/images/brand'
os.makedirs(out_dir, exist_ok=True)

# 1. Load original image
im = Image.open(src_path).convert('RGB')
arr = np.array(im, dtype=np.float32)

# Compute smooth transparency mask against white background
diff = 255.0 - arr
max_diff = np.max(diff, axis=2)
alpha = np.clip((max_diff - 8.0) / 32.0 * 255.0, 0, 255).astype(np.uint8)

# Darken pure white edges slightly to avoid halo
rgb_arr = arr.astype(np.uint8)
rgba_arr = np.dstack([rgb_arr, alpha])
im_rgba = Image.fromarray(rgba_arr, 'RGBA')

# 2. Extract bounding boxes
# Emblem
emblem_crop_transparent = im_rgba.crop((345, 0, 678, 372))
emblem_crop_white = im.crop((345, 0, 678, 372))

# Text ("DIRECTOR CONSULTING GROUP")
text_crop_transparent = im_rgba.crop((0, 445, 1024, 672))
text_crop_white = im.crop((0, 445, 1024, 672))

# Tight crop of the text
text_alpha = np.array(text_crop_transparent)[:, :, 3]
t_rows = np.where(text_alpha > 10)[0]
t_cols = np.where(text_alpha > 10)[0]
text_tight_transparent = text_crop_transparent.crop((t_cols[0], t_rows[0], t_cols[-1]+1, t_rows[-1]+1))
text_tight_white = text_crop_white.crop((t_cols[0], t_rows[0], t_cols[-1]+1, t_rows[-1]+1))

# Full Stacked Logo (tight crop)
full_alpha = alpha
f_rows = np.where(full_alpha > 10)[0]
f_cols = np.where(full_alpha > 10)[0]
pad = 12
f_x1 = max(0, f_cols[0] - pad)
f_y1 = max(0, f_rows[0] - pad)
f_x2 = min(im.width, f_cols[-1] + 1 + pad)
f_y2 = min(im.height, f_rows[-1] + 1 + pad)

stacked_white = im.crop((f_x1, f_y1, f_x2, f_y2))
stacked_transparent = im_rgba.crop((f_x1, f_y1, f_x2, f_y2))

stacked_white.save(os.path.join(out_dir, 'logo_director_consulting_group.png'), quality=95)
stacked_transparent.save(os.path.join(out_dir, 'logo_director_consulting_group_transparent.png'))
print(f"Saved stacked logo: {stacked_white.size}")

# Save Emblem
emblem_tight_alpha = np.array(emblem_crop_transparent)[:, :, 3]
e_rows = np.where(emblem_tight_alpha > 10)[0]
e_cols = np.where(emblem_tight_alpha > 10)[0]
e_pad = 8
e_x1 = max(0, e_cols[0] - e_pad)
e_y1 = max(0, e_rows[0] - e_pad)
e_x2 = min(emblem_crop_transparent.width, e_cols[-1] + 1 + e_pad)
e_y2 = min(emblem_crop_transparent.height, e_rows[-1] + 1 + e_pad)

emblem_transparent = emblem_crop_transparent.crop((e_x1, e_y1, e_x2, e_y2))
emblem_white = emblem_crop_white.crop((e_x1, e_y1, e_x2, e_y2))

emblem_transparent.save(os.path.join(out_dir, 'logo_emblem.png'))
emblem_white.save(os.path.join(out_dir, 'logo_emblem_white_bg.png'))
print(f"Saved emblem logo: {emblem_transparent.size}")

# 3. Create Horizontal Lockup (Emblem on left + Text on right)
# Scale text to match emblem height harmoniously
target_h = emblem_transparent.height # ~370px
text_h = text_tight_transparent.height # ~220px
scale = target_h / float(text_h) * 0.78 # Slightly smaller than emblem for visual balance
scaled_text_w = int(text_tight_transparent.width * scale)
scaled_text_h = int(text_tight_transparent.height * scale)

scaled_text_trans = text_tight_transparent.resize((scaled_text_w, scaled_text_h), Image.Resampling.LANCZOS)
scaled_text_white = text_tight_white.resize((scaled_text_w, scaled_text_h), Image.Resampling.LANCZOS)

spacing = 40
canvas_w = emblem_transparent.width + spacing + scaled_text_w + 30
canvas_h = target_h + 20

# Horizontal Transparent
canvas_trans = Image.new('RGBA', (canvas_w, canvas_h), (255, 255, 255, 0))
canvas_trans.paste(emblem_transparent, (15, int((canvas_h - emblem_transparent.height) / 2)), emblem_transparent)
canvas_trans.paste(scaled_text_trans, (15 + emblem_transparent.width + spacing, int((canvas_h - scaled_text_h) / 2)), scaled_text_trans)

# Horizontal White
canvas_white = Image.new('RGB', (canvas_w, canvas_h), (255, 255, 255))
canvas_white.paste(emblem_white, (15, int((canvas_h - emblem_transparent.height) / 2)))
canvas_white.paste(scaled_text_white, (15 + emblem_transparent.width + spacing, int((canvas_h - scaled_text_h) / 2)))

canvas_trans.save(os.path.join(out_dir, 'logo_horizontal_transparent.png'))
canvas_white.save(os.path.join(out_dir, 'logo_horizontal.png'))
print(f"Saved horizontal logo: {canvas_trans.size}")

# 4. Favicon and App Icons
# 64x64 favicon
fav_canvas = Image.new('RGBA', (64, 64), (255, 255, 255, 0))
# Fit emblem inside 56x56
ratio = min(56.0 / emblem_transparent.width, 56.0 / emblem_transparent.height)
fw = int(emblem_transparent.width * ratio)
fh = int(emblem_transparent.height * ratio)
fav_emblem = emblem_transparent.resize((fw, fh), Image.Resampling.LANCZOS)
fav_canvas.paste(fav_emblem, ((64 - fw) // 2, (64 - fh) // 2), fav_emblem)
fav_canvas.save('public/favicon.png')

# 180x180 Apple Touch Icon (emblem centered on white background)
apple_canvas = Image.new('RGBA', (180, 180), (255, 255, 255, 255))
a_ratio = min(148.0 / emblem_transparent.width, 148.0 / emblem_transparent.height)
aw = int(emblem_transparent.width * a_ratio)
ah = int(emblem_transparent.height * a_ratio)
apple_emblem = emblem_transparent.resize((aw, ah), Image.Resampling.LANCZOS)
apple_canvas.paste(apple_emblem, ((180 - aw) // 2, (180 - ah) // 2), apple_emblem)
apple_canvas.save('public/apple-touch-icon.png')

print("Favicon and Apple Touch Icon generated in public/")
