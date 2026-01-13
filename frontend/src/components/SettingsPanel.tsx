import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { X, Save, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import { useGetSettings, useUpdateSettings } from '../hooks/useQueries';
import { ReasoningDepth, CreativityLevel, ConversationalStyle } from '../backend';
import type { AISettings } from '../backend';

interface SettingsPanelProps {
  sessionId: string;
  onClose: () => void;
}

export default function SettingsPanel({ sessionId, onClose }: SettingsPanelProps) {
  const { data: settings } = useGetSettings(sessionId);
  const updateSettings = useUpdateSettings();

  const [reasoningDepth, setReasoningDepth] = useState<ReasoningDepth>(ReasoningDepth.moderate);
  const [creativityLevel, setCreativityLevel] = useState<CreativityLevel>(CreativityLevel.balanced);
  const [conversationalStyle, setConversationalStyle] = useState<ConversationalStyle>(ConversationalStyle.friendly);

  useEffect(() => {
    if (settings) {
      setReasoningDepth(settings.reasoningDepth);
      setCreativityLevel(settings.creativityLevel);
      setConversationalStyle(settings.conversationalStyle);
    }
  }, [settings]);

  const handleSave = async () => {
    const newSettings: AISettings = {
      reasoningDepth,
      creativityLevel,
      conversationalStyle,
    };

    try {
      await updateSettings.mutateAsync({ sessionId, settings: newSettings });
      toast.success('Settings updated successfully');
      onClose();
    } catch (error) {
      toast.error('Failed to update settings');
      console.error('Error updating settings:', error);
    }
  };

  return (
    <Card className="border-primary/30 bg-gradient-to-br from-card/90 to-card/70 backdrop-blur-sm shadow-2xl shadow-primary/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-primary/20 to-primary/10 shadow-lg shadow-primary/20">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl">AI Configuration</CardTitle>
            <CardDescription>Customize how SMIR.AI responds to your messages</CardDescription>
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onClose}
          className="rounded-xl hover:bg-destructive/10 hover:text-destructive transition-all duration-300"
        >
          <X className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent className="space-y-6 relative z-10">
        <div className="space-y-3">
          <Label htmlFor="reasoning" className="text-base font-medium">Reasoning Depth</Label>
          <Select value={reasoningDepth} onValueChange={(value) => setReasoningDepth(value as ReasoningDepth)}>
            <SelectTrigger id="reasoning" className="rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ReasoningDepth.shallow}>🚀 Shallow - Quick, concise responses</SelectItem>
              <SelectItem value={ReasoningDepth.moderate}>⚖️ Moderate - Balanced depth and speed</SelectItem>
              <SelectItem value={ReasoningDepth.deep}>🧠 Deep - Thorough, detailed analysis</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <Label htmlFor="creativity" className="text-base font-medium">Creativity Level</Label>
          <Select value={creativityLevel} onValueChange={(value) => setCreativityLevel(value as CreativityLevel)}>
            <SelectTrigger id="creativity" className="rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={CreativityLevel.conservative}>📊 Conservative - Factual and precise</SelectItem>
              <SelectItem value={CreativityLevel.balanced}>🎯 Balanced - Mix of creativity and accuracy</SelectItem>
              <SelectItem value={CreativityLevel.creative}>🎨 Creative - Imaginative and exploratory</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-3">
          <Label htmlFor="style" className="text-base font-medium">Conversational Style</Label>
          <Select value={conversationalStyle} onValueChange={(value) => setConversationalStyle(value as ConversationalStyle)}>
            <SelectTrigger id="style" className="rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ConversationalStyle.formal}>🎩 Formal - Professional and structured</SelectItem>
              <SelectItem value={ConversationalStyle.casual}>😊 Casual - Relaxed and conversational</SelectItem>
              <SelectItem value={ConversationalStyle.friendly}>🤝 Friendly - Warm and approachable</SelectItem>
              <SelectItem value={ConversationalStyle.professional}>💼 Professional - Business-focused</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button 
          onClick={handleSave} 
          disabled={updateSettings.isPending} 
          className="w-full rounded-xl shadow-lg hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 hover:scale-105 bg-gradient-to-r from-primary to-primary/80"
        >
          {updateSettings.isPending ? (
            <>
              <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
              Saving...
            </>
          ) : (
            <>
              <Save className="mr-2 h-5 w-5" />
              Save Settings
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}
