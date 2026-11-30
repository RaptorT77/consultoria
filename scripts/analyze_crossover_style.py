import requests
import re

r = requests.get('https://use.typekit.net/tdp1dsz.css')
typekit_fonts = set(re.findall(r'font-family:\s*"([^"]+)"', r.text))
print('Typekit font families:', typekit_fonts)

r2 = requests.get('https://xosol.com/leadership/')
html = r2.text

# Look at leadership layout in HTML
# Look for card structures, images, titles, subtitles
cards = re.findall(r'<div[^>]*class="[^"]*leader[^"]*"[^>]*>.*?</div>', html, re.S)
print('Leader divs found:', len(cards))

# Sample of leader card
sample = re.findall(r'<article[^>]*>.*?</article>', html, re.S)
if not sample:
    sample = re.findall(r'<div class="[^"]*col[^"]*">.*?</div>', html, re.S)
print('Articles/Cols found:', len(sample))

# Let's inspect CSS for font sizes, line heights, card styling
r_css = requests.get('https://xosol.com/wp-content/themes/crossover/dist/styles/main.css')
css = r_css.text

# Search for h1, h2, leadership, card, team styles
for rule in re.findall(r'(\.leader[^{]*\{[^}]+\})', css)[:5]:
    print('Rule:', rule[:150])

# Search for font-family in main CSS
ff = set(re.findall(r'font-family:\s*([^;}]+);', css))
print('Main CSS font families:', list(ff)[:6])

# Search for background colors, nav styles
nav_styles = re.findall(r'(header[^{]*\{[^}]+\})', css)
print('Header styles:', nav_styles[:3])
