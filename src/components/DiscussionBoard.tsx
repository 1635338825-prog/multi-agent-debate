'use client';

import { DiscussionMessage, Character } from '@/lib/types';
import { MessageBubble } from './MessageBubble';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AVATAR_COLORS } from '@/lib/types';

interface DiscussionBoardProps {
  messages: DiscussionMessage[];
  characters: Character[];
  summary?: string;
}

export function DiscussionBoard({ messages, characters, summary }: DiscussionBoardProps) {
  // 获取角色的头像颜色
  const getCharacterColor = (characterId: string): string => {
    const character = characters.find((c) => c.id === characterId);
    return character?.avatar || AVATAR_COLORS[0];
  };

  // 按轮次分组显示
  const groupedMessages = messages.reduce((acc, msg) => {
    const round = msg.round;
    if (!acc[round]) acc[round] = [];
    acc[round].push(msg);
    return acc;
  }, {} as Record<number, DiscussionMessage[]>);

  return (
    <div className="space-y-6">
      {/* 讨论过程 */}
      {Object.entries(groupedMessages).map(([round, msgs]) => (
        <div key={round} className="space-y-3">
          <div className="text-sm font-medium text-muted-foreground flex items-center gap-2">
            <span className="h-px bg-border flex-1" />
            <span className="px-3 py-1 rounded-full bg-secondary">第 {round} 轮</span>
            <span className="h-px bg-border flex-1" />
          </div>
          {msgs.map((msg) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              avatarColor={getCharacterColor(msg.characterId)}
            />
          ))}
        </div>
      ))}

      {/* 讨论总结 */}
      {summary && (
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle className="text-primary">讨论总结</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-sm leading-relaxed whitespace-pre-wrap">{summary}</div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}