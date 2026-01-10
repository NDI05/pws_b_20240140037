import json
import os
from datetime import datetime

def save_result_to_json(data: list, keyword: str):
    """
    Menyimpan list data ke dalam folder 'results' dalam format JSON yang rapi.
    """
    # 1. Tentukan nama folder
    folder_path = "results"
    
    # 2. Buat folder jika belum ada
    if not os.path.exists(folder_path):
        os.makedirs(folder_path)
        print(f"DEBUG: Folder '{folder_path}' berhasil dibuat.")

    # 3. Buat nama file unik berdasarkan keyword dan timestamp
    # Contoh: gadget_20260103_213000.json
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    filename = f"{keyword.replace(' ', '_')}_{timestamp}.json"
    file_path = os.path.join(folder_path, filename)

    # 4. Simpan data dengan format rapi (indent=4)
    with open(file_path, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=4)
    
    return file_path