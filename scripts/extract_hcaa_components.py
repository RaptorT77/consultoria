with open('scripts/hcaa_style.css', 'r', encoding='utf-8') as f:
    css = f.read()

import re

# Find all selectors and their rules
sections = [
    'header', 'nav', 'hero', 'btn', 'button', 'card', 'footer',
    'form', 'input', 'h1', 'h2', 'h3', 'badge', 'modal', 'service', 'team'
]

for sec in sections:
    print(f'================ {sec.upper()} RULES ================')
    matches = re.findall(rf'([^{{}}]*{sec}[^{{}}]*)\{{([^}}]+)\}}', css, re.I)
    for sel, body in matches[:5]:
        print(f'{sel.strip()} {{')
        for line in body.strip().splitlines()[:10]:
            print(f'   {line.strip()}')
        print('}')
    print('\n')
