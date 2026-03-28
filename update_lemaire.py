import json
with open('d:/MyApp/clothes/js/data.js', 'r', encoding='utf-8') as f:
    text = f.read()
data = json.loads(text.replace('const BRANDS = ', '').strip().rstrip(';'))
for d in data:
    if d['name_en'] == 'LEMAIRE':
        d['logo_url'] = './assets/logos/samsung_lemaire.png'
with open('d:/MyApp/clothes/js/data.js', 'w', encoding='utf-8') as f:
    f.write('const BRANDS = ' + json.dumps(data, ensure_ascii=False, indent=2) + ';\n')
print('Updated LEMAIRE logo_url')
