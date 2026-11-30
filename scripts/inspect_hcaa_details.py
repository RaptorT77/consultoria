with open('scripts/hcaa_style.css', 'r', encoding='utf-8') as f:
    css = f.read()

import re

# Look for :root or variable definitions
root_match = re.search(r':root\s*\{([^}]+)\}', css, re.DOTALL)
if root_match:
    print('--- :root VARIABLES ---')
    print(root_match.group(1).strip())
else:
    print('No :root in style.css')

# Look for @font-face or font imports
font_imports = re.findall(r'@import\s+url\([^)]+\);', css)
print('\n--- FONT IMPORTS IN CSS ---')
print(font_imports)

# Also check @font-face
font_faces = re.findall(r'@font-face\s*\{([^}]+)\}', css, re.DOTALL)
print('\n--- @font-face IN CSS ---')
for ff in font_faces:
    print(ff.strip())

# Check first 50 lines of style.css
print('\n--- FIRST 40 LINES OF style.css ---')
for line in css.splitlines()[:40]:
    print(line)
