import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Download, FileJson, FileText, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Message } from '../backend';

interface ExportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sessionId: string;
  messages: Message[];
}

export default function ExportDialog({ open, onOpenChange, sessionId, messages }: ExportDialogProps) {
  const [exporting, setExporting] = useState(false);

  const exportAsJSON = () => {
    try {
      setExporting(true);
      const data = {
        sessionId,
        exportDate: new Date().toISOString(),
        messageCount: messages.length,
        messages: messages.map(msg => ({
          id: Number(msg.id),
          sender: msg.sender,
          content: msg.content,
          timestamp: Number(msg.timestamp),
        })),
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `smir-ai-chat-${sessionId}-${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast.success('Chat exported as JSON successfully');
      onOpenChange(false);
    } catch (error) {
      toast.error('Failed to export as JSON');
      console.error('Export error:', error);
    } finally {
      setExporting(false);
    }
  };

  const exportAsText = () => {
    try {
      setExporting(true);
      
      // Create formatted text content
      let textContent = '='.repeat(60) + '\n';
      textContent += 'SMIR.AI Chat Export\n';
      textContent += '='.repeat(60) + '\n\n';
      textContent += `Session ID: ${sessionId}\n`;
      textContent += `Export Date: ${new Date().toLocaleString()}\n`;
      textContent += `Total Messages: ${messages.length}\n`;
      textContent += '='.repeat(60) + '\n\n';

      messages.forEach((message, index) => {
        const sender = message.sender === 'user' ? 'You' : 'SMIR.AI';
        textContent += `[${sender}]\n`;
        textContent += `${message.content}\n`;
        textContent += '\n' + '-'.repeat(60) + '\n\n';
      });

      const blob = new Blob([textContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `smir-ai-chat-${sessionId}-${Date.now()}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast.success('Chat exported as text file successfully');
      onOpenChange(false);
    } catch (error) {
      toast.error('Failed to export as text file');
      console.error('Export error:', error);
    } finally {
      setExporting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md rounded-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Download className="h-5 w-5 text-primary" />
            Export Chat
          </DialogTitle>
          <DialogDescription>
            Download your conversation in your preferred format
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Button
            onClick={exportAsText}
            disabled={exporting || messages.length === 0}
            className="w-full rounded-xl shadow-lg hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 hover:scale-105"
          >
            {exporting ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <FileText className="mr-2 h-5 w-5" />
            )}
            Export as Text File
          </Button>
          <Button
            onClick={exportAsJSON}
            disabled={exporting || messages.length === 0}
            variant="outline"
            className="w-full rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            {exporting ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <FileJson className="mr-2 h-5 w-5" />
            )}
            Export as JSON
          </Button>
        </div>
        {messages.length === 0 && (
          <p className="text-sm text-muted-foreground text-center">
            No messages to export yet. Start a conversation first!
          </p>
        )}
      </DialogContent>
    </Dialog>
  );
}
