class AspectExtractor:
    def __init__(self):
        self.aspect_map = {
            "price": ["price", "cost", "expensive", "cheap", "affordable", "value", "money"],
            "quality": ["quality", "build", "performance", "camera", "battery", "fast", "durable"],
            "service": ["service", "support", "shipping", "delivery", "response", "seller"]
        }

    def extract_aspects(self, text: str) -> list:
        text = text.lower()
        found = [aspect for aspect, keys in self.aspect_map.items() if any(k in text for k in keys)]
        return found if found else ["general"]