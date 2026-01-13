import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Message, AISettings, SharedChatSession, AnalyticsData, GuestSession } from '../backend';
import { Sender, ReasoningDepth, CreativityLevel, ConversationalStyle } from '../backend';
import type { Principal } from '@icp-sdk/core/principal';

export function useCreateSession() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (sessionId: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.createChatSession(sessionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
    },
  });
}

export function useGetSessions() {
  const { actor, isFetching } = useActor();

  return useQuery<SharedChatSession[]>({
    queryKey: ['sessions'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSessionsForUser();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetMessages(sessionId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Message[]>({
    queryKey: ['messages', sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return [];
      return actor.getMessages(sessionId);
    },
    enabled: !!actor && !isFetching && !!sessionId,
    refetchInterval: 2000,
  });
}

export function useAddMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ sessionId, content, sender }: { sessionId: string; content: string; sender: Sender }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.addMessage(sessionId, content, sender);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['messages', variables.sessionId] });
      queryClient.invalidateQueries({ queryKey: ['analytics'] });
      queryClient.invalidateQueries({ queryKey: ['guestSession'] });
    },
  });
}

export function useGetSettings(sessionId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<AISettings>({
    queryKey: ['settings', sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) {
        return {
          reasoningDepth: ReasoningDepth.moderate,
          creativityLevel: CreativityLevel.balanced,
          conversationalStyle: ConversationalStyle.friendly,
        };
      }
      return actor.getSettings(sessionId);
    },
    enabled: !!actor && !isFetching && !!sessionId,
  });
}

export function useUpdateSettings() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ sessionId, settings }: { sessionId: string; settings: AISettings }) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.updateSettings(sessionId, settings);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['settings', variables.sessionId] });
    },
  });
}

export function useGetAIResponse() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ sessionId, prompt }: { sessionId: string; prompt: string }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.getAIResponse(sessionId, prompt);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['messages', variables.sessionId] });
      queryClient.invalidateQueries({ queryKey: ['analytics'] });
    },
  });
}

export function useGetAnalyticsForUser(userId: Principal | null) {
  const { actor, isFetching } = useActor();

  return useQuery<Array<[string, AnalyticsData]>>({
    queryKey: ['analytics', userId?.toString()],
    queryFn: async () => {
      if (!actor || !userId) return [];
      return actor.getAnalyticsForUser(userId);
    },
    enabled: !!actor && !isFetching && !!userId,
  });
}

export function useGetGuestSessionInfo() {
  const { actor, isFetching } = useActor();

  return useQuery<GuestSession | null>({
    queryKey: ['guestSession'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getGuestSessionInfo();
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 3000,
  });
}
