import requests
import re

base_url = 'https://raptort77.github.io/consultoria/'
print(f'Fetching: {base_url}...')

r = requests.get(base_url)
print(f'Status: {r.status_code}')
html = r.text

print(f'HTML Size: {len(html)} bytes')
print(f'Contains "Director Consulting Group": {"Director Consulting Group" in html}')

# Dynamically extract current JS and CSS assets from the live HTML
scripts = re.findall(r'src=["\']([^"\']+\.js[^"\']*)["\']', html)
css_links = re.findall(r'href=["\']([^"\']+\.css[^"\']*)["\']', html)

print('Current JS in live HTML:', scripts)
print('Current CSS in live HTML:', css_links)

image_assets = [
    'images/optimized/hero_robot_cell.png',
    'images/optimized/productivity_chart_weekly.png',
    'images/optimized/client_references_grid.png',
    'images/optimized/case_vw_linea7_antes_hoy.png',
    'images/optimized/case_dashboard_oee_realtime.png',
    'images/optimized/team_gildardo_torres.png',
    'images/optimized/team_jose_antonio_de_jesus.png',
    'images/optimized/service_consultoria_admin.png',
    'images/optimized/service_automatizacion_robotica.png',
    'images/optimized/service_diseno_mecanico_cad.png',
    'images/optimized/service_mantenimiento_industrial_tpm.png'
]

all_targets = scripts + css_links + image_assets

print('\nTesting all current live assets:')
all_ok = True
for asset in all_targets:
    clean = asset.lstrip('./')
    if clean.startswith('http'):
        target = clean
    else:
        target = f'{base_url}{clean}'
    res = requests.get(target)
    if res.status_code == 200:
        print(f'  [200 OK] {clean} ({len(res.content):,} bytes)')
    else:
        print(f'  [FAIL {res.status_code}] {clean}')
        all_ok = False

if all_ok:
    print('\nRESULT: 100% of HTML, dynamically generated JS/CSS bundles, and images are verified and loading with 200 OK!')
else:
    print('\nRESULT: Some assets failed.')
