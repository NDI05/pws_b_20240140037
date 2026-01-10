import os
from mastodon import Mastodon
from app.core.config import settings

class MastodonService:
    def __init__(self):
        self.mastodon = Mastodon(
            client_id=settings.MASTODON_CLIENT_ID,
            client_secret=settings.MASTODON_CLIENT_SECRET,
            access_token=settings.MASTODON_ACCESS_TOKEN,
            api_base_url=settings.MASTODON_BASE_URL
        )

    def search_toots(self, keyword: str):
        results = self.mastodon.search_v2(q=keyword)
        toots = results.get("statuses", [])
        return [{
            "content": t["content"],
            "author": t["account"]["username"],
            "url": t["url"]
        } for t in toots]