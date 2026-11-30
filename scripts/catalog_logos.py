import json
import os

with open('public/images/logos/manifest.json', 'r', encoding='utf-8') as f:
    manifest = json.load(f)

html = [
    '<!DOCTYPE html>',
    '<html><head><meta charset="utf-8"><title>Catálogo de Logotipos Desagrupados</title>',
    '<style>',
    'body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #f8fafc; padding: 32px; color: #0f172a; }',
    'h1 { font-size: 24px; font-weight: 800; margin-bottom: 8px; color: #000; }',
    'p.sub { font-size: 14px; color: #64748b; margin-bottom: 24px; }',
    '.category-title { font-size: 16px; font-weight: 700; color: #FE3800; text-transform: uppercase; letter-spacing: 0.05em; margin: 32px 0 16px 0; border-bottom: 2px solid #FE3800; padding-bottom: 6px; }',
    '.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }',
    '.card { background: #fff; border: 1px solid #e2e8f0; padding: 20px 16px; text-align: center; border-radius: 4px; box-shadow: 0 1px 3px rgba(0,0,0,0.04); display: flex; flex-direction: column; align-items: center; justify-content: space-between; min-height: 140px; transition: all 0.2s; }',
    '.card:hover { border-color: #FE3800; transform: translateY(-2px); box-shadow: 0 4px 12px rgba(254,56,0,0.08); }',
    'img { max-height: 65px; max-width: 180px; object-fit: contain; margin-bottom: 12px; }',
    'h4 { margin: 0 0 4px 0; font-size: 12px; font-weight: 700; color: #1e293b; }',
    'span.meta { font-size: 10px; color: #94a3b8; font-family: monospace; }',
    '</style></head><body>',
    '<h1>Catálogo de Logotipos Industriales Desagrupados</h1>',
    f'<p class="sub">Total de logotipos extraídos: <strong>{len(manifest)}</strong>. Desagrupados con fidelidad cromática 100% íntegra desde PDF Pág. 2 (IMG-003).</p>'
]

categories = {}
for item in manifest:
    cat = item['category']
    categories.setdefault(cat, []).append(item)

for cat_name, items in categories.items():
    html.append(f'<div class="category-title">{cat_name} ({len(items)})</div>')
    html.append('<div class="grid">')
    for item in items:
        html.append(
            f'<div class="card">'
            f'<img src="{item["filename"]}" alt="{item["name"]}" />'
            f'<h4>{item["name"]}</h4>'
            f'<span class="meta">{item["width"]}x{item["height"]}px</span>'
            f'</div>'
        )
    html.append('</div>')

html.append('</body></html>')

with open('public/logos_catalog.html', 'w', encoding='utf-8') as f:
    f.write('\n'.join(html))

print(f"Updated public/logos_catalog.html with {len(manifest)} categorized logos")
