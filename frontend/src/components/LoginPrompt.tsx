import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { MessageSquare, Sparkles, Settings, Zap, Mic, Download, BarChart3 } from 'lucide-react';

export default function LoginPrompt() {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <div className="container flex min-h-[calc(100vh-12rem)] items-center justify-center py-12">
      <div className="mx-auto max-w-5xl space-y-12">
        <div className="text-center space-y-6">
          <div className="flex justify-center">
            <div className="relative">
              <img
                src="/assets/generated/chatbot-logo-transparent.dim_200x200.png"
                alt="SMIR.AI"
                className="h-32 w-32 animate-pulse"
              />
              <div className="absolute inset-0 h-32 w-32 bg-primary/30 blur-3xl rounded-full animate-pulse" />
            </div>
          </div>
          <h1 className="text-5xl font-bold tracking-tight sm:text-6xl bg-gradient-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent animate-gradient">
            Welcome to SMIR.AI
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Experience advanced conversational AI with 3D-inspired design, voice interaction, and powerful analytics
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:scale-105">
            <CardHeader>
              <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 w-fit shadow-lg shadow-primary/20 mb-3">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Advanced Reasoning</CardTitle>
              <CardDescription>
                Adjust reasoning depth from shallow to deep for tailored responses
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:scale-105">
            <CardHeader>
              <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 w-fit shadow-lg shadow-primary/20 mb-3">
                <Mic className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Voice Interaction</CardTitle>
              <CardDescription>
                Send voice messages and receive spoken AI responses in real-time
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:scale-105">
            <CardHeader>
              <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 w-fit shadow-lg shadow-primary/20 mb-3">
                <BarChart3 className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Analytics Dashboard</CardTitle>
              <CardDescription>
                Track your conversations with detailed analytics and insights
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <div className="grid gap-6 sm:grid-cols-3">
          <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:scale-105">
            <CardHeader>
              <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 w-fit shadow-lg shadow-primary/20 mb-3">
                <Zap className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Creative Control</CardTitle>
              <CardDescription>
                Fine-tune creativity levels from conservative to highly creative
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:scale-105">
            <CardHeader>
              <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 w-fit shadow-lg shadow-primary/20 mb-3">
                <Download className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Export Options</CardTitle>
              <CardDescription>
                Download your conversations as PDF or JSON files anytime
              </CardDescription>
            </CardHeader>
          </Card>

          <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-xl hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 hover:scale-105">
            <CardHeader>
              <div className="p-3 rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 w-fit shadow-lg shadow-primary/20 mb-3">
                <Settings className="h-8 w-8 text-primary" />
              </div>
              <CardTitle>Style Options</CardTitle>
              <CardDescription>
                Choose conversational styles: formal, casual, friendly, or professional
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        <Card className="border-primary/40 bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-sm shadow-2xl shadow-primary/20">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl">Get Started</CardTitle>
            <CardDescription className="text-base">
              Try SMIR.AI now with guest mode or login for full access
            </CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center gap-4 pb-8">
            <Button
              size="lg"
              onClick={login}
              disabled={isLoggingIn}
              className="rounded-xl shadow-lg hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 hover:scale-105 bg-gradient-to-r from-primary to-primary/80 px-8"
            >
              {isLoggingIn ? (
                <>
                  <div className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-background border-t-transparent" />
                  Connecting...
                </>
              ) : (
                <>
                  <MessageSquare className="mr-2 h-5 w-5" />
                  Login to Chat
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
