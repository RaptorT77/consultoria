import requests
import re
from collections import Counter

# 1. Fetch style.css
css_url = 'https://www.hcaa.com.mx/style.css'
headers = {'User-Agent': 'Mozilla/5.0'}
r = requests.get(css_url, headers=headers)
css_content = r.text
print(f'style.css length: {len(css_content)}')

with open('scripts/hcaa_style.css', 'w', encoding='utf-8') as f:
    f.write(css_content)

# 2. Read hcaa_raw.html for inline styles
with open('scripts/hcaa_raw.html', 'r', encoding='utf-8') as f:
    html = f.read()

inline_styles = re.findall(r'<style[^>]*>(.*?)</style>', html, re.DOTALL | re.I)
all_css = css_content + '\n' + '\n'.join(inline_styles)

# 3. Extract Font Families
font_families = re.findall(r'font-family\s*:\s*([^;!}]+)', all_css, re.I)
font_families = [f.strip().strip('"\'') for f in font_families]
print('\n--- TOP FONT FAMILIES ---')
for font, count in Counter(font_families).most_common(15):
    print(f'{count:3d}x: {font}')

# 4. Extract Colors (#hex, rgb, rgba)
hex_colors = re.findall(r'#([0-9a-fA-F]{3,8})\b', all_css)
normalized_hex = []
for h in hex_colors:
    if len(h) in [3, 4, 6, 8]:
        if len(h) == 3:
            h = ''.join([c*2 for c in h])
        normalized_hex.append(f'#{h.upper()[:6]}')

print('\n--- TOP HEX COLORS ---')
for col, count in Counter(normalized_hex).most_common(25):
    print(f'{count:3d}x: {col}')

# 5. Extract RGB/RGBA colors
rgb_colors = re.findall(r'rgba?\s*\([^)]+\)', all_css, re.I)
print('\n--- TOP RGB/RGBA COLORS ---')
for col, count in Counter(rgb_colors).most_common(10):
    print(f'{count:3d}x: {col}')

# 6. Extract Font Sizes
font_sizes = re.findall(r'font-size\s*:\s*([^;!}]+)', all_css, re.I)
print('\n--- TOP FONT SIZES ---')
for sz, count in Counter([s.strip() for s in font_sizes]).most_common(15):
    print(f'{count:3d}x: {sz}')

# 7. Extract Font Weights
font_weights = re.findall(r'font-weight\s*:\s*([^;!}]+)', all_css, re.I)
print('\n--- TOP FONT WEIGHTS ---')
for fw, count in Counter([w.strip() for w in font_weights]).most_common(10):
    print(f'{count:3d}x: {fw}')
