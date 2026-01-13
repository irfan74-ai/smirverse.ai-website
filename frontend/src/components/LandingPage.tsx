import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { MessageSquare, Sparkles, Mic, Download, BarChart3, Zap, ArrowRight, Play } from 'lucide-react';
import { useState } from 'react';

interface LandingPageProps {
  onStartChat: () => void;
}

export default function LandingPage({ onStartChat }: LandingPageProps) {
  const { login, isLoggingIn } = useInternetIdentity();
  const [videoPlaying, setVideoPlaying] = useState(false);

  const handleGetStarted = () => {
    onStartChat();
  };

  const handleLogin = async () => {
    await login();
    onStartChat();
  };

  return (
    <div className="w-full">
      {/* Hero Section with Demo Video */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-accent/5 to-background py-20 md:py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,oklch(var(--primary)/0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,oklch(var(--accent)/0.15),transparent_50%)]" />
        
        <div className="container relative z-10 mx-auto px-4">
          <div className="mx-auto max-w-6xl space-y-12">
            {/* Hero Text */}
            <div className="text-center space-y-6 animate-in fade-in slide-in-from-top">
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <img
                    src="/assets/generated/ai-brain-hero.dim_800x600.png"
                    alt="SMIR.AI Brain"
                    className="h-24 w-24 md:h-32 md:w-32 animate-pulse"
                  />
                  <div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full animate-pulse" />
                </div>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight bg-gradient-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent animate-gradient">
                SMIR.AI
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Experience the future of conversational AI with advanced reasoning, voice interaction, and powerful analytics
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <Button
                  size="lg"
                  onClick={handleGetStarted}
                  className="rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105 bg-gradient-to-r from-primary to-primary/80 px-8 text-lg"
                >
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Try Guest Mode
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={handleLogin}
                  disabled={isLoggingIn}
                  className="rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-primary/30 px-8 text-lg"
                >
                  {isLoggingIn ? (
                    <>
                      <div className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <Sparkles className="mr-2 h-5 w-5" />
                      Login for Full Access
                    </>
                  )}
                </Button>
              </div>
            </div>

            {/* Demo Video Section */}
            <div className="relative mx-auto max-w-4xl animate-in fade-in slide-in-from-bottom-4">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/20 border border-primary/20 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm">
                <div className="aspect-video relative group">
                  <img
                    src="/assets/generated/demo-video-placeholder.dim_1024x576.png"
                    alt="SMIR.AI Demo"
                    className="w-full h-full object-cover"
                  />
                  {!videoPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm group-hover:bg-black/50 transition-all duration-300">
                      <button
                        onClick={() => setVideoPlaying(true)}
                        className="flex items-center justify-center w-20 h-20 rounded-full bg-primary/90 hover:bg-primary shadow-2xl shadow-primary/50 transition-all duration-300 hover:scale-110"
                      >
                        <Play className="h-10 w-10 text-primary-foreground ml-1" fill="currentColor" />
                      </button>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent">
                  <p className="text-white text-lg font-semibold">See SMIR.AI in Action</p>
                  <p className="text-white/80 text-sm">Watch how our AI handles complex conversations with ease</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-background to-primary/5">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Powerful Features
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need for intelligent conversations
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:scale-105 group">
              <CardHeader>
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 w-fit shadow-lg shadow-primary/20 mb-4 group-hover:shadow-primary/40 transition-all duration-300">
                  <img
                    src="/assets/generated/voice-feature-icon-transparent.dim_128x128.png"
                    alt="Voice Chat"
                    className="h-16 w-16"
                  />
                </div>
                <CardTitle className="text-2xl">Voice Interaction</CardTitle>
                <CardDescription className="text-base">
                  Send voice messages and receive spoken AI responses in real-time. Natural conversation at your fingertips.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:scale-105 group">
              <CardHeader>
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 w-fit shadow-lg shadow-primary/20 mb-4 group-hover:shadow-primary/40 transition-all duration-300">
                  <img
                    src="/assets/generated/analytics-feature-icon-transparent.dim_128x128.png"
                    alt="Analytics"
                    className="h-16 w-16"
                  />
                </div>
                <CardTitle className="text-2xl">Analytics Dashboard</CardTitle>
                <CardDescription className="text-base">
                  Track your conversations with detailed analytics, message counts, and engagement metrics.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:scale-105 group">
              <CardHeader>
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 w-fit shadow-lg shadow-primary/20 mb-4 group-hover:shadow-primary/40 transition-all duration-300">
                  <img
                    src="/assets/generated/export-feature-icon-transparent.dim_128x128.png"
                    alt="Export"
                    className="h-16 w-16"
                  />
                </div>
                <CardTitle className="text-2xl">Data Export</CardTitle>
                <CardDescription className="text-base">
                  Download your conversations as PDF or JSON files. Keep your data wherever you need it.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:scale-105 group">
              <CardHeader>
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 w-fit shadow-lg shadow-primary/20 mb-4 group-hover:shadow-primary/40 transition-all duration-300">
                  <Sparkles className="h-16 w-16 text-primary" />
                </div>
                <CardTitle className="text-2xl">Advanced Reasoning</CardTitle>
                <CardDescription className="text-base">
                  Adjust reasoning depth from shallow to deep. Get responses tailored to your needs.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:scale-105 group">
              <CardHeader>
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 w-fit shadow-lg shadow-primary/20 mb-4 group-hover:shadow-primary/40 transition-all duration-300">
                  <Zap className="h-16 w-16 text-primary" />
                </div>
                <CardTitle className="text-2xl">Creative Control</CardTitle>
                <CardDescription className="text-base">
                  Fine-tune creativity levels from conservative to highly creative for perfect responses.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:scale-105 group">
              <CardHeader>
                <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 w-fit shadow-lg shadow-primary/20 mb-4 group-hover:shadow-primary/40 transition-all duration-300">
                  <img
                    src="/assets/generated/guest-trial-icon-transparent.dim_128x128.png"
                    alt="Guest Trial"
                    className="h-16 w-16"
                  />
                </div>
                <CardTitle className="text-2xl">Guest Trial Mode</CardTitle>
                <CardDescription className="text-base">
                  Try SMIR.AI instantly without login. Experience the power before committing.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Chat Examples / Testimonials */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Real Conversations
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              See how SMIR.AI handles diverse topics with intelligence and nuance
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 max-w-5xl mx-auto">
            <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  Technical Discussion
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-2xl bg-primary/10 p-4 border border-primary/20">
                  <p className="text-sm text-muted-foreground mb-1">User</p>
                  <p className="text-foreground">"Explain quantum computing in simple terms"</p>
                </div>
                <div className="rounded-2xl bg-accent/10 p-4 border border-accent/20">
                  <p className="text-sm text-muted-foreground mb-1">SMIR.AI</p>
                  <p className="text-foreground">"Quantum computing uses quantum bits that can be both 0 and 1 simultaneously, allowing parallel processing of information..."</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-primary" />
                  Creative Writing
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-2xl bg-primary/10 p-4 border border-primary/20">
                  <p className="text-sm text-muted-foreground mb-1">User</p>
                  <p className="text-foreground">"Write a haiku about artificial intelligence"</p>
                </div>
                <div className="rounded-2xl bg-accent/10 p-4 border border-accent/20">
                  <p className="text-sm text-muted-foreground mb-1">SMIR.AI</p>
                  <p className="text-foreground italic">Silicon minds think<br />Patterns emerge from the void<br />Future speaks to us</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <BarChart3 className="h-5 w-5 text-primary" />
                  Data Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-2xl bg-primary/10 p-4 border border-primary/20">
                  <p className="text-sm text-muted-foreground mb-1">User</p>
                  <p className="text-foreground">"What trends should I watch in 2026?"</p>
                </div>
                <div className="rounded-2xl bg-accent/10 p-4 border border-accent/20">
                  <p className="text-sm text-muted-foreground mb-1">SMIR.AI</p>
                  <p className="text-foreground">"Key trends include AI integration in daily life, sustainable technology, decentralized systems, and personalized digital experiences..."</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl">
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Mic className="h-5 w-5 text-primary" />
                  Voice Interaction
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="rounded-2xl bg-primary/10 p-4 border border-primary/20">
                  <p className="text-sm text-muted-foreground mb-1">User (Voice)</p>
                  <p className="text-foreground flex items-center gap-2">
                    <Mic className="h-4 w-4" />
                    "Tell me a joke about robots"
                  </p>
                </div>
                <div className="rounded-2xl bg-accent/10 p-4 border border-accent/20">
                  <p className="text-sm text-muted-foreground mb-1">SMIR.AI (Spoken)</p>
                  <p className="text-foreground">"Why did the robot go to therapy? It had too many unresolved issues with its motherboard! 🤖"</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary/10 via-accent/5 to-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,oklch(var(--primary)/0.15),transparent_70%)]" />
        <div className="container relative z-10 mx-auto px-4">
          <Card className="border-primary/40 bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-sm shadow-2xl shadow-primary/30 max-w-4xl mx-auto">
            <CardHeader className="text-center space-y-6 py-12">
              <CardTitle className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent">
                Ready to Experience the Future?
              </CardTitle>
              <CardDescription className="text-lg md:text-xl max-w-2xl mx-auto">
                Start chatting with SMIR.AI today. Try guest mode instantly or login for the complete experience with saved conversations and analytics.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col sm:flex-row justify-center gap-4 pb-12">
              <Button
                size="lg"
                onClick={handleGetStarted}
                className="rounded-2xl shadow-xl hover:shadow-2xl hover:shadow-primary/30 transition-all duration-300 hover:scale-105 bg-gradient-to-r from-primary to-primary/80 px-10 text-lg"
              >
                <MessageSquare className="mr-2 h-6 w-6" />
                Start Chatting Now
                <ArrowRight className="ml-2 h-6 w-6" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleLogin}
                disabled={isLoggingIn}
                className="rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border-primary/30 px-10 text-lg"
              >
                {isLoggingIn ? (
                  <>
                    <div className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-6 w-6" />
                    Login for Full Access
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
