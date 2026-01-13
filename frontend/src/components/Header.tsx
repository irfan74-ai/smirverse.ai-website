import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { LogOut, User, Home } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';

interface HeaderProps {
  onNavigateHome?: () => void;
}

export default function Header({ onNavigateHome }: HeaderProps) {
  const { identity, clear, loginStatus } = useInternetIdentity();
  const queryClient = useQueryClient();

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
    if (onNavigateHome) {
      onNavigateHome();
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <button
          onClick={onNavigateHome}
          className="flex items-center gap-3 group transition-all duration-300 hover:scale-105"
        >
          <div className="relative">
            <img
              src="/assets/generated/chatbot-logo-transparent.dim_200x200.png"
              alt="SMIR.AI"
              className="h-10 w-10 transition-transform duration-300 group-hover:rotate-12"
            />
            <div className="absolute inset-0 h-10 w-10 bg-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
          <span className="text-2xl font-bold bg-gradient-to-r from-primary via-primary/80 to-accent bg-clip-text text-transparent animate-gradient">
            SMIR.AI
          </span>
        </button>

        <div className="flex items-center gap-3">
          {onNavigateHome && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onNavigateHome}
              className="rounded-xl hover:bg-primary/10 transition-all duration-300"
            >
              <Home className="h-4 w-4 mr-2" />
              Home
            </Button>
          )}
          {identity && (
            <>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-primary/10 border border-primary/20">
                <User className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-foreground">Logged In</span>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                disabled={loginStatus === 'logging-in'}
                className="rounded-xl border-primary/30 hover:bg-destructive/10 hover:border-destructive/30 hover:text-destructive transition-all duration-300"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
