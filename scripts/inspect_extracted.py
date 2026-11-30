from PIL import Image
import os

files = sorted(os.listdir('public/images/logos'))
print(f'Total logo files: {len(files)}')
for f in files:
    img = Image.open(os.path.join('public/images/logos', f))
    print(f'{f}: {img.size[0]}x{img.size[1]}')
