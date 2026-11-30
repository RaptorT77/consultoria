from PIL import Image
import numpy as np

img = Image.open('public/images/optimized/client_references_grid.png')
w, h = img.size
arr = np.array(img.convert('RGB'))

# Binary mask of non-white content
# White is (255, 255, 255); let's consider non-white if any channel is < 240
mask = (arr[:, :, 0] < 240) | (arr[:, :, 1] < 240) | (arr[:, :, 2] < 240)

# Ignore top header (y < 70) and bottom right tag if any
mask[:70, :] = False
mask[1890:, :] = False

print(f'Total non-white pixels: {mask.sum()}')

# Try importing scipy or cv2
try:
    from scipy.ndimage import label, find_objects
    print('scipy available')
    # Dilate mask slightly to join letters belonging to the same logo
    from scipy.ndimage import binary_dilation
    # Dilate horizontally and vertically
    structure = np.ones((15, 25), dtype=bool) # horizontal bias to join words
    dilated = binary_dilation(mask, structure=structure)
    labeled, num_features = label(dilated)
    print(f'Found {num_features} components')
    
    slices = find_objects(labeled)
    boxes = []
    for idx, s in enumerate(slices):
        ymin, ymax = s[0].start, s[0].stop
        xmin, xmax = s[1].start, s[1].stop
        area = (ymax - ymin) * (xmax - xmin)
        if area > 1200 and (ymax - ymin) > 15 and (xmax - xmin) > 25:
            boxes.append((xmin, ymin, xmax, ymax))
            
    print(f'Filtered {len(boxes)} candidate logo boxes')
    # Sort boxes by ymin, then xmin
    boxes = sorted(boxes, key=lambda b: (b[1] // 50, b[0]))
    for i, (xmin, ymin, xmax, ymax) in enumerate(boxes):
        print(f'Logo {i+1}: ({xmin}, {ymin}, {xmax}, {ymax}) w={xmax-xmin}, h={ymax-ymin}')

except Exception as e:
    print('Error with scipy:', e)
