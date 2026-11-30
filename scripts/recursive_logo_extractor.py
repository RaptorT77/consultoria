from PIL import Image
import numpy as np
import os
import shutil

# Recursive 2D bounding-box splitter
def get_nonwhite_mask(arr, threshold=242):
    # true if pixel is significantly not white
    return (arr[:, :, 0] < threshold) | (arr[:, :, 1] < threshold) | (arr[:, :, 2] < threshold)

def find_intervals(density, min_val=5, min_gap=8, min_size=12):
    intervals = []
    in_interval = False
    start = 0
    length = len(density)
    
    for i in range(length):
        val = density[i]
        if val > min_val and not in_interval:
            in_interval = True
            start = max(0, i - 2)
        elif val <= min_val and in_interval:
            # Check gap
            has_gap = True
            for peek in range(i, min(length, i + min_gap)):
                if density[peek] > min_val:
                    has_gap = False
                    break
            if has_gap:
                in_interval = False
                end = min(length, i + 2)
                if end - start >= min_size:
                    intervals.append((start, end))
                    
    if in_interval:
        end = min(length, length)
        if end - start >= min_size:
            intervals.append((start, end))
            
    return intervals

def split_region(image_arr, x1, y1, x2, y2, depth=0):
    sub = image_arr[y1:y2, x1:x2]
    mask = get_nonwhite_mask(sub)
    
    # Tight crop
    rows = np.where(mask.any(axis=1))[0]
    cols = np.where(mask.any(axis=0))[0]
    if len(rows) == 0 or len(cols) == 0:
        return []
        
    y1_tight = y1 + rows[0]
    y2_tight = y1 + rows[-1] + 1
    x1_tight = x1 + cols[0]
    x2_tight = x1 + cols[-1] + 1
    
    w = x2_tight - x1_tight
    h = y2_tight - y1_tight
    
    if w < 20 or h < 12:
        return []
        
    sub_tight = image_arr[y1_tight:y2_tight, x1_tight:x2_tight]
    mask_tight = get_nonwhite_mask(sub_tight)
    
    # Try horizontal split (rows) if height is big enough
    row_density = mask_tight.sum(axis=1)
    row_intervals = find_intervals(row_density, min_val=8, min_gap=10, min_size=16)
    
    if len(row_intervals) > 1 and depth < 5:
        results = []
        for (ry1, ry2) in row_intervals:
            results.extend(split_region(image_arr, x1_tight, y1_tight + ry1, x2_tight, y1_tight + ry2, depth + 1))
        if results:
            return results
            
    # Try vertical split (cols) if width is big enough
    col_density = mask_tight.sum(axis=0)
    col_intervals = find_intervals(col_density, min_val=8, min_gap=14, min_size=20)
    
    if len(col_intervals) > 1 and depth < 5:
        results = []
        for (cx1, cx2) in col_intervals:
            results.extend(split_region(image_arr, x1_tight + cx1, y1_tight, x1_tight + cx2, y2_tight, depth + 1))
        if results:
            return results
            
    # Leaf node: exactly one logo
    return [(x1_tight, y1_tight, x2_tight, y2_tight)]

# Run on the full image
full_img = Image.open('public/images/optimized/client_references_grid.png')
full_arr = np.array(full_img.convert('RGB'))

# Crop out top title ("Referencias de nuestros clientes") and bottom badge
top_cutoff = 80
bottom_cutoff = 1918
right_badge_cutoff = 1400

full_arr[:top_cutoff, :] = 255 # make white
full_arr[1860:, right_badge_cutoff:] = 255

boxes = split_region(full_arr, 0, top_cutoff, full_img.width, bottom_cutoff)
print(f'Total isolated logo candidates found: {len(boxes)}')

# Filter out tiny noise (dust, small dots < 20x15)
clean_boxes = [b for b in boxes if (b[2] - b[0]) >= 28 and (b[3] - b[1]) >= 16]
print(f'Valid logos after noise filtering: {len(clean_boxes)}')

# Sort topologically: by vertical reading order (roughly row by row)
clean_boxes = sorted(clean_boxes, key=lambda b: (round(b[1] / 60) * 60, b[0]))

shutil.rmtree('public/images/logos', ignore_errors=True)
os.makedirs('public/images/logos', exist_ok=True)

for idx, (x1, y1, x2, y2) in enumerate(clean_boxes):
    pad = 4
    px1 = max(0, x1 - pad)
    py1 = max(0, y1 - pad)
    px2 = min(full_img.width, x2 + pad)
    py2 = min(full_img.height, y2 + pad)
    
    logo_crop = full_img.crop((px1, py1, px2, py2))
    filename = f'client_logo_{idx+1:02d}.png'
    logo_crop.save(os.path.join('public/images/logos', filename))
    print(f'Saved {filename}: {px2-px1}x{py2-py1} at pos ({px1},{py1})')
