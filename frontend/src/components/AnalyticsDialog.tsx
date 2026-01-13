import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, MessageSquare, Clock, TrendingUp } from 'lucide-react';
import { useGetAnalyticsForUser } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Skeleton } from '@/components/ui/skeleton';

interface AnalyticsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sessionId: string;
}

export default function AnalyticsDialog({ open, onOpenChange, sessionId }: AnalyticsDialogProps) {
  const { identity } = useInternetIdentity();
  const { data: analyticsData, isLoading } = useGetAnalyticsForUser(
    identity?.getPrincipal() || null
  );

  const currentSessionAnalytics = analyticsData?.find(([id]) => id === sessionId)?.[1];
  
  const totalMessages = analyticsData?.reduce((sum, [, data]) => sum + Number(data.messageCount), 0) || 0;
  const totalDuration = analyticsData?.reduce((sum, [, data]) => sum + Number(data.sessionDuration), 0) || 0;
  const sessionCount = analyticsData?.length || 0;

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl rounded-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" />
            Analytics Dashboard
          </DialogTitle>
          <DialogDescription>
            Track your conversation metrics and engagement
          </DialogDescription>
        </DialogHeader>
        
        {isLoading ? (
          <div className="grid gap-4 py-4">
            <Skeleton className="h-24 w-full rounded-xl" />
            <Skeleton className="h-24 w-full rounded-xl" />
            <Skeleton className="h-24 w-full rounded-xl" />
          </div>
        ) : (
          <div className="grid gap-4 py-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-lg">
                <CardHeader className="pb-3">
                  <CardDescription className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4 text-primary" />
                    Total Messages
                  </CardDescription>
                  <CardTitle className="text-3xl font-bold text-primary">
                    {totalMessages}
                  </CardTitle>
                </CardHeader>
              </Card>

              <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-lg">
                <CardHeader className="pb-3">
                  <CardDescription className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-primary" />
                    Total Duration
                  </CardDescription>
                  <CardTitle className="text-3xl font-bold text-primary">
                    {formatDuration(totalDuration)}
                  </CardTitle>
                </CardHeader>
              </Card>
            </div>

            <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-lg">
              <CardHeader className="pb-3">
                <CardDescription className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  Session Statistics
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Total Sessions</span>
                  <span className="font-semibold">{sessionCount}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Avg Messages/Session</span>
                  <span className="font-semibold">
                    {sessionCount > 0 ? Math.round(totalMessages / sessionCount) : 0}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Avg Duration/Session</span>
                  <span className="font-semibold">
                    {sessionCount > 0 ? formatDuration(Math.round(totalDuration / sessionCount)) : '0m 0s'}
                  </span>
                </div>
              </CardContent>
            </Card>

            {currentSessionAnalytics && (
              <Card className="border-primary/40 bg-gradient-to-br from-primary/10 to-accent/10 backdrop-blur-sm shadow-lg">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Current Session</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Messages</span>
                    <span className="font-semibold">{Number(currentSessionAnalytics.messageCount)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Duration</span>
                    <span className="font-semibold">
                      {formatDuration(Number(currentSessionAnalytics.sessionDuration))}
                    </span>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
