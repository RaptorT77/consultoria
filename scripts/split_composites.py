from PIL import Image
import numpy as np

# Check logo_05_b2_c1
img5 = Image.open('public/images/logos/logo_05_b2_c1.png')
print('Img 5 size:', img5.size)

# Analyze rows inside img5
arr5 = np.array(img5.convert('RGB'))
mask5 = (arr5[:, :, 0] < 240) | (arr5[:, :, 1] < 240) | (arr5[:, :, 2] < 240)
row_sums = mask5.sum(axis=1)

in_row = False
r_start = 0
sub_rows = []
for y, val in enumerate(row_sums):
    if val > 20 and not in_row:
        in_row = True
        r_start = max(0, y - 4)
    elif val <= 20 and in_row:
        # Check gap
        gap = False
        for peek in range(y, min(len(row_sums), y + 10)):
            if row_sums[peek] > 20:
                gap = True
                break
        if not gap:
            in_row = False
            r_end = min(len(row_sums), y + 4)
            if r_end - r_start > 15:
                sub_rows.append((r_start, r_end))

if in_row:
    sub_rows.append((r_start, len(row_sums)))

print('Sub rows in logo 05:', len(sub_rows))
for r_idx, (y1, y2) in enumerate(sub_rows):
    row_mask = mask5[y1:y2, :]
    col_sums = row_mask.sum(axis=0)
    # find cols
    in_col = False
    c_start = 0
    cols = []
    for x, val in enumerate(col_sums):
        if val > 10 and not in_col:
            in_col = True
            c_start = max(0, x - 4)
        elif val <= 10 and in_col:
            gap = False
            for peek in range(x, min(len(col_sums), x + 15)):
                if col_sums[peek] > 10:
                    gap = True
                    break
            if not gap:
                in_col = False
                c_end = min(len(col_sums), x + 4)
                if c_end - c_start > 15:
                    cols.append((c_start, c_end))
    if in_col:
        cols.append((c_start, len(col_sums)))
    print(f'  Row {r_idx+1}: {len(cols)} logos')
    for c_idx, (x1, x2) in enumerate(cols):
        print(f'    Col {c_idx+1}: x={x1}..{x2} w={x2-x1} h={y2-y1}')
