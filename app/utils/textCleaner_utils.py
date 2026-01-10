import re

def clean_social_text(text: str) -> str:
    if not text: return ""
    text = text.lower()
    text = re.sub(r'http\S+|www\S+|https\S+', '', text, flags=re.MULTILINE) # Hapus URL
    text = re.sub(r'@\w+|#\w+', '', text) # Hapus Mentions/Hashtags
    text = re.sub(r'[^a-z\s]', '', text) # Hapus Karakter Spesial
    return re.sub(r'\s+', ' ', text).strip()