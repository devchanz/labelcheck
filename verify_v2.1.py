import os
import json
import urllib.request
import urllib.error

directory = 'd:/MyApp/clothes'
total_size = 0
file_count = 0

print("=== File Size Summary ===")
for root, dirs, files in os.walk(directory):
    if '.git' in root: continue
    for file in files:
        path = os.path.join(root, file)
        size = os.path.getsize(path)
        # Exclude pngs to match user request "excluding logo images" for total weight
        if not file.endswith('.png'):
            total_size += size
        file_count += 1
        
print(f"Total Text/Code Files Size: {total_size / 1024:.2f} KB")
print(f"Total Files Checked: {file_count}")

print("\n=== Brand Count by Company ===")
data_path = os.path.join(directory, 'js/data.js')
if os.path.exists(data_path):
    with open(data_path, 'r', encoding='utf-8') as f:
        content = f.read()
        json_str = content.replace('const BRANDS = ', '').strip().rstrip(';')
        try:
            brands = json.loads(json_str)
            print(f"Total BRANDS Length: {len(brands)}")
            
            companies = {}
            clearbit_urls = []
            for b in brands:
                c = b.get('parent_company', 'Unknown')
                companies[c] = companies.get(c, 0) + 1
                if b.get('logo_fallback') == 'clearbit':
                    clearbit_urls.append((b['name_en'], b['logo_url']))
                    
            for k, v in companies.items():
                print(f"{k}: {v}")
                
            print("\n=== Checking Clearbit Logos ===")
            failed = []
            for name, url in clearbit_urls:
                try:
                    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
                    with urllib.request.urlopen(req) as response:
                        if response.status != 200:
                            failed.append(f"{name} ({url}) - HTTP {response.status}")
                except urllib.error.HTTPError as e:
                    failed.append(f"{name} ({url}) - HTTP {e.code}")
                except Exception as e:
                    failed.append(f"{name} ({url}) - ERROR: {e}")
            
            if failed:
                print("Failed Clearbit Logos:")
                for fail in failed:
                    print(" - " + fail)
            else:
                print("All Clearbit URLs responded with 200 OK.")
                
        except json.JSONDecodeError as e:
            print("Error parsing data.js:", e)
else:
    print("data.js not found.")
