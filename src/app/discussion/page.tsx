'use client';

import { useState, useRef, useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { DiscussionBoard } from '@/components/DiscussionBoard';
import { ResultSummary } from '@/components/ResultSummary';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useApp } from '@/context/AppContext';
import { Character, AVATAR_COLORS, MODEL_PROVIDERS, SUPPORTED_MODELS_BY_PROVIDER } from '@/lib/types';
import { ArrowLeft, Play, Square, Loader2, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function DiscussionPage() {
  const {
    characters,
    sessions,
    currentSession,
    isLoading,
    error,
    startDiscussion,
    stopDiscussion,
    clearCurrentSession,
  } = useApp();

  const [topic, setTopic] = useState('');
  const [rounds, setRounds] = useState(2);
  const [selectedCharacters, setSelectedCharacters] = useState<string[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 滚动到最新消息
  useEffect(() => {
    if ((currentSession?.messages?.length ?? 0) > 0) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [currentSession?.messages]);

  // 开始讨论
  const handleStart = async () => {
    if (!topic.trim()) {
      return;
    }
    await startDiscussion(topic.trim(), rounds, selectedCharacters);
  };

  // 停止讨论
  const handleStop = () => {
    stopDiscussion();
  };

  // 选择角色
  const toggleCharacter = (characterId: string) => {
    setSelectedCharacters((prev) =>
      prev.includes(characterId)
        ? prev.filter((id) => id !== characterId)
        : [...prev, characterId]
    );
  };

  // 是否可以开始讨论
  const canStart =
    topic.trim() &&
    selectedCharacters.length >= 2 &&
    selectedCharacters.every((id) => {
      const char = characters.find((c) => c.id === id);
      return char?.apiKey;
    });

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <h1 className="text-2xl font-bold">开始讨论</h1>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-4 p-4 rounded-lg bg-destructive/10 text-destructive">
            {error}
          </div>
        )}

        {/* Discussion Setup */}
        {(!currentSession || currentSession.status === 'idle' || currentSession.status === 'completed') && (
          <div className="grid lg:grid-cols-2 gap-6 mb-8">
            {/* Topic Input */}
            <Card>
              <CardHeader>
                <CardTitle>讨论话题</CardTitle>
              </CardHeader>
              <CardContent>
                <Textarea
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="输入你想讨论的话题，例如：AI是否会对人类工作产生威胁？"
                  rows={4}
                  disabled={isLoading}
                />
                <div className="mt-4">
                  <label className="text-sm font-medium">讨论轮数</label>
                  <div className="flex gap-2 mt-2">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        onClick={() => setRounds(n)}
                        disabled={isLoading}
                        className={`px-4 py-2 rounded-lg border transition-colors ${
                          rounds === n
                            ? 'border-primary bg-primary/10'
                            : 'border-input hover:bg-accent'
                        }`}
                      >
                        {n} 轮
                      </button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Character Selection */}
            <Card>
              <CardHeader>
                <CardTitle>选择参与角色</CardTitle>
              </CardHeader>
              <CardContent>
                {characters.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <p>还没有创建角色</p>
                    <Link href="/characters">
                      <Button variant="outline" className="mt-4">
                        前往创建角色
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {characters.map((character) => (
                      <button
                        key={character.id}
                        onClick={() => toggleCharacter(character.id)}
                        disabled={isLoading || !character.apiKey}
                        className={`w-full p-3 rounded-lg border text-left transition-colors ${
                          selectedCharacters.includes(character.id)
                            ? 'border-primary bg-primary/10'
                            : 'border-input hover:bg-accent'
                        } ${!character.apiKey ? 'opacity-50' : ''}`}
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-full ${character.avatar || AVATAR_COLORS[0]} flex items-center justify-center text-white font-bold`}
                          >
                            {character.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex-1">
                            <div className="font-medium">{character.name}</div>
                            <div className="text-sm text-muted-foreground">
                              {character.description.slice(0, 50)}...
                            </div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {MODEL_PROVIDERS.find(p => p.id === character.provider)?.name || character.provider} ·
                              {SUPPORTED_MODELS_BY_PROVIDER[character.provider as keyof typeof SUPPORTED_MODELS_BY_PROVIDER]?.find(m => m.id === character.model)?.name || character.model}
                            </div>
                          </div>
                          {selectedCharacters.includes(character.id) && (
                            <CheckCircle2 className="h-5 w-5 text-primary" />
                          )}
                        </div>
                        {!character.apiKey && (
                          <div className="text-xs text-destructive mt-1">
                            未配置 API Key
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                )}
                {selectedCharacters.length < 2 && characters.length > 0 && (
                  <p className="text-sm text-muted-foreground mt-4">
                    至少需要选择 2 个角色
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Start Button */}
        {(!currentSession || currentSession.status === 'idle' || currentSession.status === 'completed') && (
          <div className="flex gap-4 mb-8">
            <Button
              size="lg"
              onClick={handleStart}
              disabled={!canStart || isLoading}
            >
              {isLoading ? (
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
              ) : (
                <Play className="h-5 w-5 mr-2" />
              )}
              开始讨论
            </Button>
            {currentSession && (
              <Button variant="outline" onClick={clearCurrentSession}>
                清除当前讨论
              </Button>
            )}
          </div>
        )}

        {/* Running Discussion */}
        {currentSession && (currentSession.status === 'running' || currentSession.status === 'completed') && (
          <div className="space-y-6">
            {/* Topic Header */}
            <Card className="border-primary/20">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{currentSession.topic}</CardTitle>
                  {currentSession.status === 'running' && (
                    <Button variant="outline" size="sm" onClick={handleStop}>
                      <Square className="h-4 w-4 mr-2" />
                      停止
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{currentSession.rounds} 轮讨论</span>
                  <span>{currentSession.characterIds.length} 个角色</span>
                  <span>{currentSession.messages.length} 条消息</span>
                  {currentSession.status === 'running' && (
                    <span className="text-primary animate-pulse">进行中...</span>
                  )}
                  {currentSession.status === 'completed' && (
                    <span className="text-green-600">已完成</span>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Discussion Messages */}
            <div className="max-h-[600px] overflow-y-auto pr-2">
              <DiscussionBoard
                messages={currentSession.messages}
                characters={characters.filter((c) => currentSession.characterIds.includes(c.id))}
                summary={currentSession.summary}
              />
              <div ref={messagesEndRef} />
            </div>
          </div>
        )}

        {/* History */}
        {sessions.length > 0 && (!currentSession || currentSession.status !== 'running') && (
          <div className="mt-8">
            <h2 className="text-lg font-semibold mb-4">历史讨论</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sessions.slice(0, 6).map((session) => (
                <ResultSummary key={session.id} session={session} />
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}