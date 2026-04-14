'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Character,
  DiscussionSession,
  DiscussionMessage,
} from '@/lib/types';
import {
  generateId,
  saveCharactersToStorage,
  loadCharactersFromStorage,
  saveSessionsToStorage,
  loadSessionsFromStorage,
} from '@/lib/utils';
import { generateMessageStream, generateSummary } from '@/lib/openai';
import { buildCharacterSystemPrompt, buildDiscussionPrompt } from '@/lib/prompt-builder';

// 应用状态
interface AppState {
  characters: Character[];
  sessions: DiscussionSession[];
  currentSession: DiscussionSession | null;
  isLoading: boolean;
  error: string | null;
}

// 应用操作
interface AppActions {
  // 角色管理
  addCharacter: (character: Omit<Character, 'id'>) => void;
  updateCharacter: (id: string, character: Partial<Character>) => void;
  deleteCharacter: (id: string) => void;

  // 讨论管理
  startDiscussion: (topic: string, rounds: number, characterIds: string[]) => Promise<void>;
  stopDiscussion: () => void;
  clearCurrentSession: () => void;

  // 状态
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

type AppContextType = AppState & AppActions;

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [sessions, setSessions] = useState<DiscussionSession[]>([]);
  const [currentSession, setCurrentSession] = useState<DiscussionSession | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [abortController, setAbortController] = useState<AbortController | null>(null);

  // 从本地存储加载数据
  useEffect(() => {
    const loadedCharacters = loadCharactersFromStorage<Character>();
    const loadedSessions = loadSessionsFromStorage<DiscussionSession>();
    setCharacters(loadedCharacters);
    setSessions(loadedSessions);
  }, []);

  // 保存角色到本地存储
  useEffect(() => {
    if (characters.length > 0 || typeof window !== 'undefined') {
      saveCharactersToStorage(characters);
    }
  }, [characters]);

  // 保存会话到本地存储
  useEffect(() => {
    if (sessions.length > 0 || typeof window !== 'undefined') {
      saveSessionsToStorage(sessions);
    }
  }, [sessions]);

  // 添加角色
  const addCharacter = useCallback((character: Omit<Character, 'id'>) => {
    const newCharacter: Character = {
      ...character,
      id: generateId(),
    };
    setCharacters((prev) => [...prev, newCharacter]);
  }, []);

  // 更新角色
  const updateCharacter = useCallback((id: string, updates: Partial<Character>) => {
    setCharacters((prev) =>
      prev.map((char) => (char.id === id ? { ...char, ...updates } : char))
    );
  }, []);

  // 删除角色
  const deleteCharacter = useCallback((id: string) => {
    setCharacters((prev) => prev.filter((char) => char.id !== id));
  }, []);

  // 开始讨论
  const startDiscussion = useCallback(
    async (topic: string, rounds: number, characterIds: string[]) => {
      if (characterIds.length < 2) {
        setError('至少需要选择2个角色参与讨论');
        return;
      }

      const selectedCharacters = characters.filter((c) => characterIds.includes(c.id));
      if (selectedCharacters.some((c) => !c.apiKey)) {
        setError('所有参与角色都需要配置API Key');
        return;
      }

      const controller = new AbortController();
      setAbortController(controller);
      setIsLoading(true);
      setError(null);

      const session: DiscussionSession = {
        id: generateId(),
        topic,
        rounds,
        characterIds,
        messages: [],
        status: 'running',
        createdAt: new Date(),
      };
      setCurrentSession(session);

      try {
        // 多轮讨论
        for (let round = 1; round <= rounds; round++) {
          if (controller.signal.aborted) break;

          // 每个角色轮流发言
          for (const character of selectedCharacters) {
            if (controller.signal.aborted) break;

            const systemPrompt = buildCharacterSystemPrompt(character, topic);
            const userPrompt = buildDiscussionPrompt(topic, round, rounds, session.messages);

            // 创建消息占位
            const messageId = generateId();
            const newMessage: DiscussionMessage = {
              id: messageId,
              characterId: character.id,
              characterName: character.name,
              content: '',
              round,
              timestamp: new Date(),
              isStreaming: true,
            };

            session.messages = [...session.messages, newMessage];
            setCurrentSession({ ...session });

            // 流式生成内容
            let fullContent = '';
            try {
              for await (const chunk of generateMessageStream(
                character.apiKey,
                character.provider,
                character.model,
                systemPrompt,
                userPrompt
              )) {
                if (controller.signal.aborted) break;
                fullContent += chunk;
                // 更新消息内容
                session.messages = session.messages.map((m) =>
                  m.id === messageId ? { ...m, content: fullContent } : m
                );
                setCurrentSession({ ...session });
              }
            } catch (streamError) {
              // 如果流式失败，使用非流式作为备用
              const { generateMessage } = await import('@/lib/openai');
              fullContent = await generateMessage(
                character.apiKey,
                character.provider,
                character.model,
                systemPrompt,
                userPrompt
              );
              session.messages = session.messages.map((m) =>
                m.id === messageId ? { ...m, content: fullContent } : m
              );
              setCurrentSession({ ...session });
            }

            // 标记流式结束
            session.messages = session.messages.map((m) =>
              m.id === messageId ? { ...m, isStreaming: false } : m
            );
            setCurrentSession({ ...session });
          }
        }

        // 生成总结
        if (!controller.signal.aborted && session.messages.length > 0) {
          const historyText = session.messages
            .map((m) => `${m.characterName}: ${m.content}`)
            .join('\n\n');

          // 使用第一个角色的API来生成总结
          const summaryCharacter = selectedCharacters[0];
          const summary = await generateSummary(
            summaryCharacter.apiKey,
            summaryCharacter.provider,
            summaryCharacter.model,
            topic,
            historyText
          );

          session.summary = summary;
        }

        session.status = controller.signal.aborted ? 'idle' : 'completed';
        setCurrentSession({ ...session });
        setSessions((prev) => [{ ...session }, ...prev]);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : '讨论过程发生错误';
        setError(errorMessage);
        session.status = 'error';
        setCurrentSession({ ...session });
      } finally {
        setIsLoading(false);
        setAbortController(null);
      }
    },
    [characters]
  );

  // 停止讨论
  const stopDiscussion = useCallback(() => {
    if (abortController) {
      abortController.abort();
    }
    setIsLoading(false);
  }, [abortController]);

  // 清除当前会话
  const clearCurrentSession = useCallback(() => {
    setCurrentSession(null);
    setError(null);
  }, []);

  const value: AppContextType = {
    characters,
    sessions,
    currentSession,
    isLoading,
    error,
    addCharacter,
    updateCharacter,
    deleteCharacter,
    startDiscussion,
    stopDiscussion,
    clearCurrentSession,
    setLoading: setIsLoading,
    setError,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}