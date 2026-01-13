import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Settings, Plus, Loader2, Mic, MicOff, Download, BarChart3 } from 'lucide-react';
import { toast } from 'sonner';
import { useCreateSession, useGetMessages, useAddMessage, useGetAIResponse } from '../hooks/useQueries';
import { Sender } from '../backend';
import MessageBubble from './MessageBubble';
import SettingsPanel from './SettingsPanel';
import ExportDialog from './ExportDialog';
import AnalyticsDialog from './AnalyticsDialog';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';

interface ChatInterfaceProps {
  sessionId: string;
  onNewSession: (sessionId: string) => void;
}

export default function ChatInterface({ sessionId, onNewSession }: ChatInterfaceProps) {
  const [input, setInput] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [showExport, setShowExport] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const createSession = useCreateSession();
  const { data: messages = [], isLoading: messagesLoading } = useGetMessages(sessionId);
  const addMessage = useAddMessage();
  const getAIResponse = useGetAIResponse();

  const {
    isListening,
    transcript,
    startListening,
    stopListening,
    isSupported: voiceSupported,
  } = useVoiceRecognition();

  // Update input with voice transcript
  useEffect(() => {
    if (transcript) {
      setInput(transcript);
    }
  }, [transcript]);

  // Create session on mount
  useEffect(() => {
    if (sessionId && !createSession.isPending) {
      createSession.mutate(sessionId);
    }
  }, [sessionId]);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || addMessage.isPending || getAIResponse.isPending) return;

    const userMessage = input.trim();
    setInput('');

    try {
      await addMessage.mutateAsync({
        sessionId,
        content: userMessage,
        sender: Sender.user,
      });

      const aiResponse = await getAIResponse.mutateAsync({
        sessionId,
        prompt: userMessage,
      });

      // Speak AI response
      if ('speechSynthesis' in window && aiResponse) {
        const utterance = new SpeechSynthesisUtterance(aiResponse);
        utterance.rate = 0.9;
        utterance.pitch = 1;
        window.speechSynthesis.speak(utterance);
      }
    } catch (error: any) {
      if (error?.message?.includes('Guest trial limit exceeded')) {
        toast.error('Trial limit reached! Please login to continue chatting.');
      } else {
        toast.error('Failed to send message. Please try again.');
      }
      console.error('Error sending message:', error);
    }
  };

  const handleNewChat = () => {
    const newSessionId = `session-${Date.now()}`;
    onNewSession(newSessionId);
    toast.success('New chat session started');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleVoiceRecording = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const isProcessing = addMessage.isPending || getAIResponse.isPending;

  return (
    <div className="container max-w-6xl mx-auto h-[calc(100vh-8rem)] flex flex-col py-6 gap-4">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-primary animate-pulse shadow-lg shadow-primary/50" />
          Chat Session
        </h2>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setShowAnalytics(true)}
            className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            <BarChart3 className="h-4 w-4 mr-2" />
            Analytics
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setShowExport(true)}
            className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleNewChat}
            className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            <Plus className="h-4 w-4 mr-2" />
            New Chat
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setShowSettings(!showSettings)}
            className="shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
          >
            <Settings className="h-4 w-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="animate-in slide-in-from-top duration-300">
          <SettingsPanel sessionId={sessionId} onClose={() => setShowSettings(false)} />
        </div>
      )}

      {/* Messages Area */}
      <div className="flex-1 rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm overflow-hidden shadow-2xl shadow-primary/5 relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
        <ScrollArea className="h-full p-6 relative z-10" ref={scrollRef}>
          {messagesLoading ? (
            <div className="flex items-center justify-center h-full">
              <div className="relative">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <div className="absolute inset-0 h-12 w-12 animate-pulse rounded-full bg-primary/20 blur-xl" />
              </div>
            </div>
          ) : messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-6">
              <div className="relative">
                <img
                  src="/assets/generated/chat-bubble-icon-transparent.dim_64x64.png"
                  alt="Start chatting"
                  className="h-20 w-20 opacity-50 animate-pulse"
                />
                <div className="absolute inset-0 h-20 w-20 bg-primary/20 blur-2xl rounded-full animate-pulse" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-foreground">Start a conversation</h3>
                <p className="text-sm text-muted-foreground max-w-md">
                  Type a message below or use voice input to begin chatting with SMIR.AI
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {messages.map((message) => (
                <MessageBubble key={Number(message.id)} message={message} />
              ))}
              {isProcessing && (
                <div className="flex items-start gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 shadow-lg shadow-primary/20">
                    <Loader2 className="h-5 w-5 animate-spin text-primary" />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="rounded-2xl bg-gradient-to-br from-muted/80 to-muted/60 backdrop-blur-sm px-5 py-4 max-w-[80%] shadow-lg">
                      <div className="flex gap-2">
                        <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="h-2 w-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </ScrollArea>
      </div>

      {/* Input Area */}
      <div className="flex gap-3">
        <div className="flex-1 relative">
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isListening ? "Listening..." : "Type your message... (Press Enter to send, Shift+Enter for new line)"}
            className="min-h-[70px] max-h-[200px] resize-none rounded-2xl border-border/50 bg-card/50 backdrop-blur-sm shadow-lg focus:shadow-xl focus:shadow-primary/10 transition-all duration-300 pr-14"
            disabled={isProcessing}
          />
          {voiceSupported && (
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleVoiceRecording}
              disabled={isProcessing}
              className={`absolute right-2 top-2 rounded-xl transition-all duration-300 ${
                isListening 
                  ? 'bg-destructive/20 text-destructive hover:bg-destructive/30 animate-pulse' 
                  : 'hover:bg-primary/10 hover:text-primary'
              }`}
            >
              {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </Button>
          )}
        </div>
        <Button
          onClick={handleSend}
          disabled={!input.trim() || isProcessing}
          size="lg"
          className="px-8 rounded-2xl shadow-lg hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 hover:scale-105 bg-gradient-to-r from-primary to-primary/80"
        >
          {isProcessing ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Send className="h-5 w-5" />
          )}
        </Button>
      </div>

      {/* Dialogs */}
      <ExportDialog 
        open={showExport} 
        onOpenChange={setShowExport}
        sessionId={sessionId}
        messages={messages}
      />
      <AnalyticsDialog
        open={showAnalytics}
        onOpenChange={setShowAnalytics}
        sessionId={sessionId}
      />
    </div>
  );
}
