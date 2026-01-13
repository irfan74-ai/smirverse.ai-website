import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

interface GuestTrialBannerProps {
  messageCount: number;
  maxMessages: number;
}

export default function GuestTrialBanner({ messageCount, maxMessages }: GuestTrialBannerProps) {
  const { login, isLoggingIn } = useInternetIdentity();
  const remaining = maxMessages - messageCount;

  if (remaining <= 0) {
    return (
      <div className="border-b border-destructive/40 bg-gradient-to-r from-destructive/10 to-destructive/5 backdrop-blur-sm">
        <div className="container py-3">
          <Alert className="border-destructive/40 bg-transparent">
            <AlertCircle className="h-4 w-4 text-destructive" />
            <AlertDescription className="flex items-center justify-between">
              <span className="text-sm">
                <strong>Trial limit reached!</strong> Login to continue chatting with SMIR.AI
              </span>
              <Button
                size="sm"
                onClick={login}
                disabled={isLoggingIn}
                className="ml-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                {isLoggingIn ? 'Connecting...' : 'Login Now'}
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  if (remaining <= 3) {
    return (
      <div className="border-b border-primary/40 bg-gradient-to-r from-primary/10 to-accent/5 backdrop-blur-sm">
        <div className="container py-3">
          <Alert className="border-primary/40 bg-transparent">
            <AlertCircle className="h-4 w-4 text-primary" />
            <AlertDescription className="flex items-center justify-between">
              <span className="text-sm">
                <strong>Guest Trial:</strong> {remaining} message{remaining !== 1 ? 's' : ''} remaining. Login for unlimited access!
              </span>
              <Button
                size="sm"
                variant="outline"
                onClick={login}
                disabled={isLoggingIn}
                className="ml-4 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
              >
                {isLoggingIn ? 'Connecting...' : 'Login'}
              </Button>
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  return null;
}
