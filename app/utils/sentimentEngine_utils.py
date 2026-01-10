from vaderSentiment.vaderSentiment import SentimentIntensityAnalyzer

analyzer = SentimentIntensityAnalyzer()

def get_sentiment_score(text: str) -> dict:
    vs = analyzer.polarity_scores(text)
    compound = vs['compound']
    if compound >= 0.05: label = "positive"
    elif compound <= -0.05: label = "negative"
    else: label = "neutral"
    return {"score": compound, "label": label}