import requests
import re
import json

url = 'https://xosol.com/leadership/'
css_url = 'https://xosol.com/wp-content/themes/crossover/dist/styles/main.css'

print('Fetching page and CSS...')
r_page = requests.get(url, headers={'User-Agent': 'Mozilla/5.0'})
r_css = requests.get(css_url, headers={'User-Agent': 'Mozilla/5.0'})

html = r_page.text
css = r_css.text

# 1. Colors
hex_colors = set(re.findall(r'#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b', css))
rgb_colors = set(re.findall(r'rgba?\([^)]+\)', css))

# Key specific color occurrences in main classes
color_rules = {}
for match in re.finditer(r'([^{]+)\{([^}]+)\}', css):
    selector = match.group(1).strip()
    body = match.group(2)
    if any(k in selector.lower() for k in ['orange', 'leader', 'card', 'header', 'nav', 'title', 'footer', 'btn', 'modal', 'container']):
        # extract color, background, font-size, padding, border-radius
        props = {}
        for prop_line in body.split(';'):
            if ':' in prop_line:
                k, v = prop_line.split(':', 1)
                k = k.strip()
                v = v.strip()
                if any(p in k for p in ['color', 'background', 'font', 'padding', 'margin', 'border', 'radius', 'width', 'max-width', 'letter-spacing']):
                    props[k] = v
        if props:
            color_rules[selector[:60]] = props

print('Total matching rules:', len(color_rules))
with open('scripts/extracted_rules.json', 'w', encoding='utf-8') as f:
    json.dump(color_rules, f, indent=2)

# Specific tokens from CSS:
print('\nKey specific selectors:')
for sel in ['.orange-block', '.team-grid-block', '.card.team-card', '.card-title', '.card-position', '.card-link', 'h1', 'h2', 'h3', '.page-header']:
    for k, v in color_rules.items():
        if sel in k:
            print(f'{k} -> {v}')
            break
