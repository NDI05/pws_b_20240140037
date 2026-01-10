import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ModeToggle } from '@/components/ui/mode-toggle'
import {
  Brain,
  Zap,
  BarChart3,
  Key,
  Shield,
  TrendingUp,
  Check,
  ArrowRight,
  Terminal,
  Activity
} from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md z-50 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary text-primary-foreground rounded-lg">
                <Brain className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                SentimentAI
              </span>
            </div>
            <div className="flex items-center gap-6">
              <Link href="/docs" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Docs
              </Link>
              <Link href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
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

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-dot-pattern">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-muted-foreground mb-8 border border-border">
            <Terminal className="h-4 w-4" />
            <span className="text-sm font-mono">v1.0 is now live</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight text-foreground">
            Sentiment Analysis <br className="hidden md:block" />
            <span className="text-muted-foreground">for Modern Apps</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
            Process emotions from Mastodon, Product Hunt, and Bluesky with enterprise-grade accuracy.
            Simple API, powerful insights.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Link href="/register">
              <Button size="lg" className="h-12 px-8 text-lg rounded-full">
                Get API Key
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/docs">
              <Button size="lg" variant="outline" className="h-12 px-8 text-lg rounded-full">
                Read Documentation
              </Button>
            </Link>
          </div>

          {/* Logo Carousel */}
          <div className="w-full overflow-hidden border-y border-border bg-muted/30 py-10">
            <p className="text-sm font-mono text-muted-foreground mb-6 uppercase tracking-wider">Trusted Data Sources</p>
            <div className="relative flex overflow-x-hidden group">
              <div className="animate-marquee whitespace-nowrap flex items-center gap-16 px-8">
                <div className="flex items-center gap-3 grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100">
                  <img src="/logos/mastodon.png" alt="Mastodon" className="h-12 w-12 object-contain" />
                  <span className="text-xl font-bold">MASTODON</span>
                </div>
                <div className="flex items-center gap-3 grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100">
                  <img src="/logos/producthunt.png" alt="Product Hunt" className="h-12 w-12 object-contain" />
                  <span className="text-xl font-bold">PRODUCT HUNT</span>
                </div>
                <div className="flex items-center gap-3 grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100">
                  <img src="/logos/bluesky.png" alt="Bluesky" className="h-12 w-12 object-contain" />
                  <span className="text-xl font-bold">BLUESKY</span>
                </div>
                <div className="flex items-center gap-3 grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100">
                  <img src="/logos/mastodon.png" alt="Mastodon" className="h-12 w-12 object-contain" />
                  <span className="text-xl font-bold">MASTODON</span>
                </div>
                <div className="flex items-center gap-3 grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100">
                  <img src="/logos/producthunt.png" alt="Product Hunt" className="h-12 w-12 object-contain" />
                  <span className="text-xl font-bold">PRODUCT HUNT</span>
                </div>
                <div className="flex items-center gap-3 grayscale hover:grayscale-0 transition-all opacity-70 hover:opacity-100">
                  <img src="/logos/bluesky.png" alt="Bluesky" className="h-12 w-12 object-contain" />
                  <span className="text-xl font-bold">BLUESKY</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-muted/50 border-border hover:bg-muted transition-colors">
              <CardHeader>
                <Brain className="h-10 w-10 mb-4" />
                <CardTitle>AI Precision</CardTitle>
                <CardDescription>
                  Transformer-based models trained on millions of social interactions.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-muted/50 border-border hover:bg-muted transition-colors">
              <CardHeader>
                <Zap className="h-10 w-10 mb-4" />
                <CardTitle>Real-time</CardTitle>
                <CardDescription>
                  Sub-100ms latency for real-time application requirements.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-muted/50 border-border hover:bg-muted transition-colors">
              <CardHeader>
                <Key className="h-10 w-10 mb-4" />
                <CardTitle>Simple Auth</CardTitle>
                <CardDescription>
                  Easy-to-use API key authentication for instant integration.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Transparent Pricing</h2>
            <p className="text-muted-foreground">Start for free, upgrade when you need to.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Free Plan */}
            <Card className="border-border shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl">Developer</CardTitle>
                <CardDescription>For hobbies and experiments</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">$0</span>
                  <span className="text-muted-foreground">/mo</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4" /> 3 API keys
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4" /> 1,000 req/month
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4" /> Community support
                  </li>
                </ul>
                <Link href="/register">
                  <Button className="w-full" variant="outline">Start Free</Button>
                </Link>
              </CardContent>
            </Card>

            {/* Owner Plan */}
            <Card className="border-primary shadow-sm hover:shadow-md transition-shadow relative">
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs px-3 py-1 font-medium rounded-bl-lg">
                POPULAR
              </div>
              <CardHeader>
                <CardTitle className="text-xl">Enterprise</CardTitle>
                <CardDescription>For serious applications</CardDescription>
                <div className="mt-4">
                  <span className="text-4xl font-bold">Custom</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4" /> Unlimited keys
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4" /> Unlimited requests
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4" /> 24/7 Priority support
                  </li>
                </ul>
                <Button className="w-full">Contact Sales</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Brain className="h-5 w-5" />
            <span className="font-semibold text-foreground">SentimentAI</span>
            <span>&copy; 2026</span>
          </div>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link href="/docs" className="hover:text-foreground">Documentation</Link>
            <Link href="#" className="hover:text-foreground">Privacy</Link>
            <Link href="#" className="hover:text-foreground">Terms</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
