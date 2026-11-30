from PIL import Image
import numpy as np
import os
import json

img = Image.open('public/images/optimized/client_references_grid.png')
arr = np.array(img.convert('RGB'))

def get_tight_bbox(x1, y1, x2, y2, threshold=242):
    sub = arr[y1:y2, x1:x2]
    mask = (sub[:, :, 0] < threshold) | (sub[:, :, 1] < threshold) | (sub[:, :, 2] < threshold)
    rows = np.where(mask.any(axis=1))[0]
    cols = np.where(mask.any(axis=0))[0]
    if len(rows) == 0 or len(cols) == 0:
        return x1, y1, x2, y2
    return x1 + cols[0], y1 + rows[0], x1 + cols[-1] + 1, y1 + rows[-1] + 1

# Let's define the comprehensive list of genuine logos present on the page
logos_spec = [
    # Top Row - Industrial / Photos / Logistics
    {'id': 'bimbo', 'name': 'Grupo Bimbo', 'category': 'Industrial y Alimentos', 'box': (360, 100, 890, 280)},
    {'id': 'ascendum_volvo', 'name': 'Ascendum / Volvo', 'category': 'Automotriz y Equipo Pesado', 'box': (20, 100, 320, 280)},
    {'id': 'planta_industrial', 'name': 'Instalación de Manufactura Continua', 'category': 'Industrial y Alimentos', 'box': (915, 100, 1205, 280)},
    {'id': 'vidrio_industrial', 'name': 'Procesamiento Térmico y Vidrio', 'category': 'Industrial y Alimentos', 'box': (1210, 100, 1475, 280)},

    # Row 2 - Industrial / Consumo / Energía
    {'id': 'sacmex', 'name': 'SACMEX', 'category': 'Sector Público e Infraestructura', 'box': (10, 310, 180, 480)},
    {'id': 'forza_steel', 'name': 'Forza Steel', 'category': 'Tier 1 / Proveedores', 'box': (180, 290, 400, 375)},
    {'id': 'schneider_electric', 'name': 'Schneider Electric', 'category': 'Industrial y Alimentos', 'box': (405, 285, 690, 385)},
    {'id': 'thermo_fisher', 'name': 'Thermo Fisher Scientific', 'category': 'Industrial y Alimentos', 'box': (680, 290, 1010, 385)},
    {'id': 'eurochem', 'name': 'Eurochem', 'category': 'Industrial y Alimentos', 'box': (1020, 310, 1260, 385)},
    {'id': 'grupo_modelo', 'name': 'Grupo Modelo México', 'category': 'Industrial y Alimentos', 'box': (1280, 310, 1500, 485)},

    # Row 3 - Gobierno / Electrónica / Agro
    {'id': 'cdmx', 'name': 'Gobierno de la Ciudad de México', 'category': 'Sector Público e Infraestructura', 'box': (195, 390, 600, 475)},
    {'id': 'panasonic', 'name': 'Panasonic', 'category': 'Industrial y Alimentos', 'box': (675, 400, 985, 475)},
    {'id': 'agrichem', 'name': 'Agrichem', 'category': 'Industrial y Alimentos', 'box': (1030, 375, 1275, 485)},

    # Row 4 - Envases / Vidrio / Salud
    {'id': 'fago', 'name': 'Fago', 'category': 'Industrial y Alimentos', 'box': (0, 490, 235, 645)},
    {'id': 'owens_illinois', 'name': 'Owens-Illinois (O-I)', 'category': 'Industrial y Alimentos', 'box': (250, 485, 485, 645)},
    {'id': 'imss', 'name': 'IMSS', 'category': 'Sector Público e Infraestructura', 'box': (490, 495, 690, 645)},
    {'id': 'planta_envases', 'name': 'Línea de Envasado e Inspección', 'category': 'Industrial y Alimentos', 'box': (695, 485, 1005, 645)},
    {'id': 'crown_packaging', 'name': 'Crown Brand-Building Packaging', 'category': 'Industrial y Alimentos', 'box': (1035, 500, 1450, 645)},

    # Row 5 - Plásticos / Juguetería
    {'id': 'mattel', 'name': 'Mattel', 'category': 'Industrial y Alimentos', 'box': (15, 655, 180, 815)},
    {'id': 'moresa', 'name': 'Moresa / Motores', 'category': 'Tier 1 / Proveedores', 'box': (255, 655, 505, 820)},

    # Acreditaciones Soldadura e Internacionales (Pilar Izquierdo)
    {'id': 'acreditaciones_soldadura', 'name': 'Acreditaciones de Soldadura (EWF / AWS / IIW)', 'category': 'Certificaciones Técnicas', 'box': (0, 920, 380, 1140)},

    # OEMs Automotrices y Tier 1 (Bloque Central e Inferior)
    {'id': 'magna', 'name': 'Magna', 'category': 'Tier 1 / Proveedores', 'box': (525, 840, 825, 915)},
    {'id': 'ford', 'name': 'Ford', 'category': 'Automotriz OEM', 'box': (835, 825, 1145, 935)},
    {'id': 'nissan', 'name': 'Nissan', 'category': 'Automotriz OEM', 'box': (1280, 860, 1510, 980)},

    {'id': 'gestamp', 'name': 'Gestamp', 'category': 'Tier 1 / Proveedores', 'box': (535, 930, 860, 1005)},
    {'id': 'peugeot', 'name': 'Peugeot', 'category': 'Automotriz OEM', 'box': (905, 950, 1075, 1085)},
    {'id': 'navistar', 'name': 'Navistar', 'category': 'Automotriz OEM', 'box': (1250, 1015, 1545, 1070)},

    {'id': 'benteler', 'name': 'Benteler', 'category': 'Tier 1 / Proveedores', 'box': (530, 1015, 860, 1095)},
    {'id': 'freightliner', 'name': 'Freightliner', 'category': 'Automotriz OEM', 'box': (835, 1110, 1135, 1175)},
    {'id': 'julian_electric', 'name': 'Julian Electric', 'category': 'Tier 1 / Proveedores', 'box': (1250, 1100, 1525, 1160)},

    {'id': 'kirchhoff', 'name': 'Kirchhoff Automotive', 'category': 'Tier 1 / Proveedores', 'box': (530, 1160, 850, 1230)},
    {'id': 'sl_corporation', 'name': 'SL Corporation', 'category': 'Tier 1 / Proveedores', 'box': (1290, 1205, 1500, 1275)},
    {'id': 'stellantis', 'name': 'Stellantis', 'category': 'Automotriz OEM', 'box': (870, 1230, 1130, 1290)},

    {'id': 'cie_pemsa', 'name': 'CIE Pemsa Celaya', 'category': 'Tier 1 / Proveedores', 'box': (535, 1290, 870, 1405)},
    {'id': 'volkswagen', 'name': 'Volkswagen', 'category': 'Automotriz OEM', 'box': (890, 1310, 1100, 1470)},
    {'id': 'kolbenschmidt_mark', 'name': 'Kolbenschmidt', 'category': 'Tier 1 / Proveedores', 'box': (1250, 1320, 1530, 1390)},

    {'id': 'volkswagen_emblem', 'name': 'Volkswagen Emblem', 'category': 'Automotriz OEM', 'box': (70, 1420, 340, 1575)},
    {'id': 'gestamp_wordmark', 'name': 'Gestamp Automoción', 'category': 'Tier 1 / Proveedores', 'box': (565, 1455, 1005, 1535)},

    {'id': 'actemium', 'name': 'Actemium', 'category': 'Tier 1 / Proveedores', 'box': (0, 1565, 435, 1640)},
    {'id': 'foxconn', 'name': 'Foxconn Baja California', 'category': 'Tier 1 / Proveedores', 'box': (530, 1555, 1080, 1650)},
    {'id': 'fft', 'name': 'FFT Produktionssysteme', 'category': 'Tier 1 / Proveedores', 'box': (1150, 1525, 1515, 1640)},

    {'id': 'smp', 'name': 'SMP (Samvardhana Motherson Peguform)', 'category': 'Tier 1 / Proveedores', 'box': (30, 1670, 340, 1750)},
    {'id': 'grupo_antolin', 'name': 'Grupo Antolin', 'category': 'Tier 1 / Proveedores', 'box': (620, 1655, 890, 1775)},
    {'id': 'kolbenschmidt_pistons', 'name': 'Kolbenschmidt Pistons', 'category': 'Tier 1 / Proveedores', 'box': (1215, 1640, 1460, 1775)},

    {'id': 'amazon', 'name': 'Amazon', 'category': 'Industrial y Alimentos', 'box': (65, 1810, 480, 1915)},
    {'id': 'king_automation', 'name': 'King Automation', 'category': 'Tier 1 / Proveedores', 'box': (595, 1800, 1005, 1915)},
    {'id': 'dominion', 'name': 'Dominion Global', 'category': 'Tier 1 / Proveedores', 'box': (1170, 1775, 1435, 1905)}
]

output_dir = 'public/images/logos'
os.makedirs(output_dir, exist_ok=True)

manifest = []

for spec in logos_spec:
    x1, y1, x2, y2 = spec['box']
    tx1, ty1, tx2, ty2 = get_tight_bbox(x1, y1, x2, y2)
    # Add minimal padding (3px)
    pad = 3
    fx1 = max(0, tx1 - pad)
    fy1 = max(0, ty1 - pad)
    fx2 = min(img.width, tx2 + pad)
    fy2 = min(img.height, ty2 + pad)

    crop = img.crop((fx1, fy1, fx2, fy2))
    filename = f"logo_{spec['id']}.png"
    crop.save(os.path.join(output_dir, filename))
    w, h = crop.size
    print(f"Extracted {filename} ({spec['name']}): {w}x{h}px")

    manifest.append({
        'id': spec['id'],
        'name': spec['name'],
        'category': spec['category'],
        'filename': f"images/logos/{filename}",
        'width': w,
        'height': h
    })

with open('public/images/logos/manifest.json', 'w', encoding='utf-8') as f:
    json.dump(manifest, f, indent=2, ensure_ascii=False)

print(f"\nDone! Extracted {len(manifest)} pristine, intact logos and created manifest.json")
