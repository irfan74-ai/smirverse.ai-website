import { Bot, User } from 'lucide-react';
import { Sender } from '../backend';
import type { Message } from '../backend';

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.sender === Sender.user;

  return (
    <div className={`flex items-start gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl shadow-lg transition-all duration-300 hover:scale-110 ${
          isUser 
            ? 'bg-gradient-to-br from-primary to-primary/80 shadow-primary/30' 
            : 'bg-gradient-to-br from-primary/20 to-primary/10 shadow-primary/20'
        }`}
      >
        {isUser ? (
          <User className="h-5 w-5 text-primary-foreground" />
        ) : (
          <Bot className="h-5 w-5 text-primary" />
        )}
      </div>

      <div className="flex-1 space-y-2">
        <div
          className={`rounded-2xl px-5 py-4 max-w-[85%] shadow-lg backdrop-blur-sm transition-all duration-300 hover:shadow-xl ${
            isUser
              ? 'ml-auto bg-gradient-to-br from-primary to-primary/90 text-primary-foreground shadow-primary/30 hover:shadow-primary/40'
              : 'bg-gradient-to-br from-muted/80 to-muted/60 text-foreground shadow-muted/50 hover:shadow-muted/60'
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap break-words">{message.content}</p>
        </div>
      </div>
    </div>
  );
}
