from PIL import Image
import numpy as np

img = Image.open('public/images/optimized/client_references_grid.png')
w, h = img.size
print(f'Image size: {w}x{h}')

# Let's inspect vertical projection (presence of non-white pixels)
arr = np.array(img.convert('L'))
# white background threshold
non_white = arr < 245
row_sums = non_white.sum(axis=1)

# Find row regions where content exists
in_block = False
blocks = []
start = 0
for y, val in enumerate(row_sums):
    if val > 50 and not in_block:
        in_block = True
        start = y
    elif val <= 50 and in_block:
        in_block = False
        if y - start > 15: # minimum height
            blocks.append((start, y))

if in_block:
    blocks.append((start, h))

print(f'Found {len(blocks)} vertical blocks:')
for idx, (s, e) in enumerate(blocks):
    print(f'Block {idx+1}: y={s} to {e} (height={e-s})')
