import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ModeToggle } from "@/components/ui/mode-toggle"
import {
    Brain,
    Key,
    ChevronRight,
    Terminal,
    Copy,
    Check
} from "lucide-react"

export default function DocsPage() {
    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
            {/* Navigation - Same as Landing Page */}
            <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md z-50 border-b border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <Link href="/" className="flex items-center gap-2">
                                <div className="p-2 bg-primary text-primary-foreground rounded-lg">
                                    <Brain className="h-6 w-6" />
                                </div>
                                <span className="text-xl font-bold tracking-tight">
                                    SentimentAI
                                </span>
                            </Link>
                        </div>
                        <div className="flex items-center gap-6">
                            <Link href="/docs" className="text-sm font-medium text-foreground transition-colors">
                                Docs
                            </Link>
                            <Link href="/#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                                Pricing
                            </Link>
                            <div className="flex items-center gap-2 pl-2 border-l border-border">
                                <ModeToggle />
                                <Link href="/login">
                                    <Button variant="ghost" size="sm">Login</Button>
                                </Link>
                                <Link href="/register">
                                    <Button size="sm">Get Started</Button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="flex pt-16">
                {/* Sidebar */}
                <aside className="hidden lg:block w-64 fixed left-0 top-16 bottom-0 border-r border-border bg-muted/30 overflow-y-auto">
                    <div className="p-6 space-y-6">
                        <div>
                            <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Getting Started</h4>
                            <nav className="space-y-1">
                                <Link href="#introduction" className="block py-2 px-3 text-sm rounded-md hover:bg-muted transition-colors">
                                    Introduction
                                </Link>
                                <Link href="#authentication" className="block py-2 px-3 text-sm rounded-md hover:bg-muted transition-colors">
                                    Authentication
                                </Link>
                                <Link href="#base-url" className="block py-2 px-3 text-sm rounded-md hover:bg-muted transition-colors">
                                    Base URL
                                </Link>
                            </nav>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Endpoints</h4>
                            <nav className="space-y-1">
                                <Link href="#analyze-sentiment" className="block py-2 px-3 text-sm rounded-md hover:bg-muted transition-colors">
                                    Analyze Sentiment (POST)
                                </Link>
                                <Link href="#market-analysis" className="block py-2 px-3 text-sm rounded-md hover:bg-muted transition-colors">
                                    Market Analysis (GET)
                                </Link>
                            </nav>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Reference</h4>
                            <nav className="space-y-1">
                                <Link href="#status-codes" className="block py-2 px-3 text-sm rounded-md hover:bg-muted transition-colors">
                                    Status Codes
                                </Link>
                                <Link href="#rate-limits" className="block py-2 px-3 text-sm rounded-md hover:bg-muted transition-colors">
                                    Rate Limits
                                </Link>
                            </nav>
                        </div>
                    </div>
                </aside>

                {/* Main Content */}
                <main className="flex-1 lg:ml-64 min-h-screen">
                    <div className="max-w-4xl mx-auto px-6 py-12">
                        {/* Breadcrumb */}
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
                            <Link href="/" className="hover:text-foreground">Home</Link>
                            <ChevronRight className="h-4 w-4" />
                            <span className="text-foreground">Documentation</span>
                        </div>

                        {/* Header */}
                        <div className="mb-12">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-muted text-muted-foreground mb-4 text-sm">
                                <Terminal className="h-4 w-4" />
                                <span className="font-mono">API v1.0</span>
                            </div>
                            <h1 className="text-4xl font-bold mb-4">API Documentation</h1>
                            <p className="text-lg text-muted-foreground">
                                Everything you need to integrate SentimentAI into your applications.
                            </p>
                        </div>

                        {/* Content Sections */}
                        <div className="space-y-16">
                            {/* Introduction */}
                            <section id="introduction">
                                <h2 className="text-2xl font-bold mb-4 pb-2 border-b border-border">Introduction</h2>
                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    The SentimentAI API provides powerful sentiment and emotion analysis capabilities.
                                    Our transformer-based models can detect 7 distinct emotions with high accuracy:
                                    joy, sadness, anger, fear, surprise, disgust, and neutral.
                                </p>
                                <p className="text-muted-foreground leading-relaxed">
                                    The API is RESTful and returns JSON responses. All endpoints require authentication
                                    via API key.
                                </p>
                            </section>

                            {/* Authentication */}
                            <section id="authentication">
                                <h2 className="text-2xl font-bold mb-4 pb-2 border-b border-border">Authentication</h2>
                                <p className="text-muted-foreground leading-relaxed mb-6">
                                    Authenticate your requests by including your API key in the <code className="px-2 py-1 bg-muted rounded text-sm font-mono">X-API-Key</code> header.
                                </p>
                                <div className="bg-muted/50 border border-border rounded-lg p-4">
                                    <div className="flex items-center gap-3 font-mono text-sm">
                                        <Key className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-muted-foreground">X-API-Key:</span>
                                        <span>your_api_key_here</span>
                                    </div>
                                </div>
                            </section>

                            {/* Base URL */}
                            <section id="base-url">
                                <h2 className="text-2xl font-bold mb-4 pb-2 border-b border-border">Base URL</h2>
                                <p className="text-muted-foreground leading-relaxed mb-6">
                                    All API requests should be made to the following base URL:
                                </p>
                                <div className="bg-muted/50 border border-border rounded-lg p-4 font-mono text-sm">
                                    http://localhost:8000/api/v1
                                </div>
                            </section>

                            {/* Analyze Sentiment - POST */}
                            <section id="analyze-sentiment">
                                <h2 className="text-2xl font-bold mb-4 pb-2 border-b border-border">Analyze Sentiment (POST)</h2>
                                <p className="text-muted-foreground leading-relaxed mb-6">
                                    Analyze text directly for sentiment and emotional content. Send any text and get back sentiment analysis with 7 emotion scores.
                                </p>

                                <div className="flex items-center gap-3 mb-6">
                                    <Badge className="bg-primary text-primary-foreground">POST</Badge>
                                    <code className="font-mono text-sm">/sentiment/analyze</code>
                                </div>

                                {/* Request */}
                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold mb-3">Request Body</h3>
                                    <div className="bg-[#1e1e1e] rounded-lg overflow-hidden border border-border">
                                        <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-border">
                                            <span className="text-xs text-gray-400 font-mono">JSON</span>
                                        </div>
                                        <pre className="p-4 overflow-x-auto">
                                            <code className="text-sm text-gray-300">{`{
  "text": "I absolutely love this product!",
  "source": "review"
}`}</code>
                                        </pre>
                                    </div>
                                </div>

                                {/* Response */}
                                <div>
                                    <h3 className="text-lg font-semibold mb-3">Response</h3>
                                    <div className="bg-[#1e1e1e] rounded-lg overflow-hidden border border-border">
                                        <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-border">
                                            <span className="text-xs text-gray-400 font-mono">JSON</span>
                                        </div>
                                        <pre className="p-4 overflow-x-auto">
                                            <code className="text-sm text-gray-300">{`{
  "text": "I absolutely love this product!",
  "sentiment": "positive",
  "confidence": 0.98,
  "emotions": {
    "joy": 0.95,
    "surprise": 0.03,
    "neutral": 0.01,
    "anger": 0.0,
    "disgust": 0.0,
    "fear": 0.0,
    "sadness": 0.01
  },
  "dominant_emotion": "joy",
  "source": "review"
}`}</code>
                                        </pre>
                                    </div>
                                </div>
                            </section>

                            {/* Market Analysis - GET */}
                            <section id="market-analysis">
                                <h2 className="text-2xl font-bold mb-4 pb-2 border-b border-border">Market Analysis (GET)</h2>
                                <p className="text-muted-foreground leading-relaxed mb-6">
                                    Fetch and analyze market sentiment from social media sources (Mastodon, Product Hunt, Bluesky) based on a keyword. Returns aggregated sentiment analysis from multiple posts.
                                </p>

                                <div className="flex items-center gap-3 mb-6">
                                    <Badge variant="outline" className="border-green-500 text-green-600">GET</Badge>
                                    <code className="font-mono text-sm">/analyze?keyword=your_keyword</code>
                                </div>

                                {/* Query Parameters */}
                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold mb-3">Query Parameters</h3>
                                    <div className="border border-border rounded-lg overflow-hidden">
                                        <table className="w-full">
                                            <thead className="bg-muted/50">
                                                <tr>
                                                    <th className="text-left px-4 py-3 text-sm font-semibold">Parameter</th>
                                                    <th className="text-left px-4 py-3 text-sm font-semibold">Type</th>
                                                    <th className="text-left px-4 py-3 text-sm font-semibold">Description</th>
                                                </tr>
                                            </thead>
                                            <tbody className="divide-y divide-border">
                                                <tr>
                                                    <td className="px-4 py-3 font-mono text-sm">keyword</td>
                                                    <td className="px-4 py-3 text-sm text-muted-foreground">string</td>
                                                    <td className="px-4 py-3 text-sm text-muted-foreground">Search term (min 3 chars). Example: "bitcoin", "AI"</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>

                                {/* Example Request */}
                                <div className="mb-6">
                                    <h3 className="text-lg font-semibold mb-3">Example Request</h3>
                                    <div className="bg-[#1e1e1e] rounded-lg overflow-hidden border border-border">
                                        <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-border">
                                            <span className="text-xs text-gray-400 font-mono">cURL</span>
                                        </div>
                                        <pre className="p-4 overflow-x-auto">
                                            <code className="text-sm text-gray-300">{`curl -X GET "http://localhost:8000/api/v1/analyze?keyword=bitcoin" \\
  -H "X-API-Key: your_api_key_here"`}</code>
                                        </pre>
                                    </div>
                                </div>

                                {/* Response */}
                                <div>
                                    <h3 className="text-lg font-semibold mb-3">Response</h3>
                                    <div className="bg-[#1e1e1e] rounded-lg overflow-hidden border border-border">
                                        <div className="flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-border">
                                            <span className="text-xs text-gray-400 font-mono">JSON</span>
                                        </div>
                                        <pre className="p-4 overflow-x-auto">
                                            <code className="text-sm text-gray-300">{`{
  "status": "success",
  "message": "Analysis completed for 'bitcoin'",
  "data": {
    "keyword": "bitcoin",
    "total_posts": 50,
    "sentiment_summary": {
      "positive": 0.45,
      "negative": 0.25,
      "neutral": 0.30
    },
    "emotion_breakdown": {
      "joy": 0.35,
      "fear": 0.15,
      "surprise": 0.20,
      "anger": 0.10,
      "sadness": 0.05,
      "disgust": 0.05,
      "neutral": 0.10
    },
    "top_keywords": ["crypto", "price", "market"],
    "results": [
      {
        "text": "Bitcoin is looking bullish!",
        "sentiment": "positive",
        "source": "mastodon"
      }
    ]
  }
}`}</code>
                                        </pre>
                                    </div>
                                </div>
                            </section>

                            {/* Status Codes */}
                            <section id="status-codes">
                                <h2 className="text-2xl font-bold mb-4 pb-2 border-b border-border">Status Codes</h2>
                                <p className="text-muted-foreground leading-relaxed mb-6">
                                    The API uses standard HTTP status codes to indicate success or failure.
                                </p>
                                <div className="border border-border rounded-lg overflow-hidden">
                                    <table className="w-full">
                                        <thead className="bg-muted/50">
                                            <tr>
                                                <th className="text-left px-4 py-3 text-sm font-semibold">Code</th>
                                                <th className="text-left px-4 py-3 text-sm font-semibold">Description</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-border">
                                            <tr>
                                                <td className="px-4 py-3 font-mono text-sm">200</td>
                                                <td className="px-4 py-3 text-sm text-muted-foreground">Success</td>
                                            </tr>
                                            <tr>
                                                <td className="px-4 py-3 font-mono text-sm">400</td>
                                                <td className="px-4 py-3 text-sm text-muted-foreground">Bad Request</td>
                                            </tr>
                                            <tr>
                                                <td className="px-4 py-3 font-mono text-sm">401</td>
                                                <td className="px-4 py-3 text-sm text-muted-foreground">Unauthorized (Invalid API Key)</td>
                                            </tr>
                                            <tr>
                                                <td className="px-4 py-3 font-mono text-sm">429</td>
                                                <td className="px-4 py-3 text-sm text-muted-foreground">Rate Limit Exceeded</td>
                                            </tr>
                                            <tr>
                                                <td className="px-4 py-3 font-mono text-sm">500</td>
                                                <td className="px-4 py-3 text-sm text-muted-foreground">Internal Server Error</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </section>

                            {/* Rate Limits */}
                            <section id="rate-limits">
                                <h2 className="text-2xl font-bold mb-4 pb-2 border-b border-border">Rate Limits</h2>
                                <p className="text-muted-foreground leading-relaxed mb-6">
                                    API rate limits depend on your plan:
                                </p>
                                <div className="grid md:grid-cols-2 gap-4">
                                    <div className="border border-border rounded-lg p-4">
                                        <h3 className="font-semibold mb-2">Developer (Free)</h3>
                                        <ul className="text-sm text-muted-foreground space-y-1">
                                            <li>• 3 API keys maximum</li>
                                            <li>• 1,000 requests per key</li>
                                        </ul>
                                    </div>
                                    <div className="border border-primary rounded-lg p-4">
                                        <h3 className="font-semibold mb-2">Enterprise</h3>
                                        <ul className="text-sm text-muted-foreground space-y-1">
                                            <li>• Unlimited API keys</li>
                                            <li>• Unlimited requests</li>
                                        </ul>
                                    </div>
                                </div>
                            </section>
                        </div>

                        {/* Footer CTA */}
                        <div className="mt-16 pt-8 border-t border-border text-center">
                            <h3 className="text-xl font-semibold mb-2">Ready to get started?</h3>
                            <p className="text-muted-foreground mb-4">Create your free account and get your API key.</p>
                            <Link href="/register">
                                <Button size="lg">Get API Key</Button>
                            </Link>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}
