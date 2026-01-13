import { useState, useEffect } from 'react';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import ChatInterface from './components/ChatInterface';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './components/LandingPage';
import GuestTrialBanner from './components/GuestTrialBanner';
import { useGetGuestSessionInfo } from './hooks/useQueries';

function App() {
  const { identity, isInitializing } = useInternetIdentity();
  const [currentSessionId, setCurrentSessionId] = useState<string>('');
  const [showChat, setShowChat] = useState(false);
  const { data: guestInfo } = useGetGuestSessionInfo();

  const isGuest = !identity;

  useEffect(() => {
    if (!currentSessionId) {
      const sessionId = `session-${Date.now()}`;
      setCurrentSessionId(sessionId);
    }
  }, [currentSessionId]);

  if (isInitializing) {
    return (
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
        <div className="flex h-screen items-center justify-center bg-gradient-to-br from-background via-background to-primary/5">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="h-16 w-16 animate-spin rounded-full border-4 border-primary/20 border-t-primary shadow-lg shadow-primary/20" />
              <div className="absolute inset-0 h-16 w-16 animate-pulse rounded-full bg-primary/10 blur-xl" />
            </div>
            <p className="text-muted-foreground animate-pulse">Loading SMIR.AI...</p>
          </div>
        </div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <div className="flex min-h-screen flex-col bg-gradient-to-br from-background via-background to-primary/5">
        <Header onNavigateHome={() => setShowChat(false)} />
        {isGuest && guestInfo && showChat && (
          <GuestTrialBanner 
            messageCount={Number(guestInfo.messageCount)} 
            maxMessages={10}
          />
        )}
        <main className="flex-1">
          {showChat ? (
            <ChatInterface sessionId={currentSessionId} onNewSession={setCurrentSessionId} />
          ) : (
            <LandingPage onStartChat={() => setShowChat(true)} />
          )}
        </main>
        <Footer />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

export default App;
