from PIL import Image
import numpy as np
import os

img = Image.open('public/images/optimized/client_references_grid.png')
w, h = img.size
arr = np.array(img.convert('RGB'))
non_white = (arr[:, :, 0] < 240) | (arr[:, :, 1] < 240) | (arr[:, :, 2] < 240)

# Zero out the header at top (y < 80) and badge at bottom right
non_white[:80, :] = False
non_white[1850:, 1400:] = False

os.makedirs('public/images/logos', exist_ok=True)

# 1. Row projection with a smoothing window
row_density = non_white.sum(axis=1)

# Group rows into horizontal bands
bands = []
in_band = False
b_start = 0

for y in range(80, h):
    val = row_density[y]
    if val > 80 and not in_band:
        in_band = True
        b_start = max(0, y - 5)
    elif val <= 80 and in_band:
        # Check if the gap is small (< 25px), if so keep joining
        gap_ahead = False
        for peek in range(y, min(h, y + 25)):
            if row_density[peek] > 80:
                gap_ahead = True
                break
        if not gap_ahead:
            in_band = False
            b_end = min(h, y + 5)
            if b_end - b_start > 25:
                bands.append((b_start, b_end))

if in_band:
    bands.append((b_start, h))

print(f'Detected {len(bands)} horizontal bands:')
logo_count = 0
logo_metadata = []

for b_idx, (y1, y2) in enumerate(bands):
    band_mask = non_white[y1:y2, :]
    col_density = band_mask.sum(axis=0)
    
    # Segment columns in this band
    in_col = False
    c_start = 0
    cols = []
    for x in range(w):
        val = col_density[x]
        if val > 15 and not in_col:
            in_col = True
            c_start = max(0, x - 6)
        elif val <= 15 and in_col:
            # Check for tiny gap (< 18px)
            gap_ahead = False
            for peek in range(x, min(w, x + 18)):
                if col_density[peek] > 15:
                    gap_ahead = True
                    break
            if not gap_ahead:
                in_col = False
                c_end = min(w, x + 6)
                if c_end - c_start > 25:
                    cols.append((c_start, c_end))
    if in_col:
        cols.append((c_start, min(w, w)))
        
    print(f'Band {b_idx+1} (y={y1}..{y2}): {len(cols)} logos')
    for c_idx, (x1, x2) in enumerate(cols):
        # Tightly bound within this sub-region
        sub_mask = non_white[y1:y2, x1:x2]
        sub_rows = np.where(sub_mask.any(axis=1))[0]
        sub_cols = np.where(sub_mask.any(axis=0))[0]
        if len(sub_rows) > 0 and len(sub_cols) > 0:
            pad = 6
            actual_y1 = max(0, y1 + sub_rows[0] - pad)
            actual_y2 = min(h, y1 + sub_rows[-1] + pad + 1)
            actual_x1 = max(0, x1 + sub_cols[0] - pad)
            actual_x2 = min(w, x1 + sub_cols[-1] + pad + 1)
            
            logo_img = img.crop((actual_x1, actual_y1, actual_x2, actual_y2))
            logo_count += 1
            filename = f'logo_{logo_count:02d}_b{b_idx+1}_c{c_idx+1}.png'
            filepath = os.path.join('public/images/logos', filename)
            logo_img.save(filepath)
            
            logo_metadata.append({
                'id': logo_count,
                'file': f'images/logos/{filename}',
                'box': (actual_x1, actual_y1, actual_x2, actual_y2),
                'w': actual_x2 - actual_x1,
                'h': actual_y2 - actual_y1,
                'band': b_idx + 1
            })

print(f'\nExtracted {logo_count} individual logos into public/images/logos/')
