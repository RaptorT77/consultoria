import requests
import re

url = 'https://raptort77.github.io/consultoria/'
html = requests.get(url).text
print('Live HTML length:', len(html))

js_matches = re.findall(r'src=["\']([^"\']+index[^"\']+\.js)["\']', html)
if js_matches:
    js_src = js_matches[0].lstrip('./')
    full_js_url = f'{url}{js_src}'
    print('Fetching live JS bundle:', full_js_url)
    res = requests.get(full_js_url)
    print('Live JS status:', res.status_code)
    js_content = res.text
    print('Live JS size:', len(js_content), 'bytes')

    checks = [
        'logo_bimbo.png',
        'logo_volkswagen.png',
        'logo_ford.png',
        'logo_nissan.png',
        'logo_magna.png',
        'Automotriz OEM',
        'Tier 1 / Proveedores',
        'Sector Público e Infraestructura',
        'Ver Mosaico Documental Original'
    ]

    for c in checks:
        print(f'Checking "{c}": {c in js_content}')
else:
    print('No JS bundle match found')
