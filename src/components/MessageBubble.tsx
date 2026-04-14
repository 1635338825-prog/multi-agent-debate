'use client';

import { DiscussionMessage } from '@/lib/types';
import { AVATAR_COLORS } from '@/lib/types';
import { Card } from '@/components/ui/card';

interface MessageBubbleProps {
  message: DiscussionMessage;
  avatarColor?: string;
}

export function MessageBubble({ message, avatarColor }: MessageBubbleProps) {
  const color = avatarColor || AVATAR_COLORS[0];

  return (
    <Card className="p-4 mb-4">
      <div className="flex gap-3">
        {/* 角色头像 */}
        <div
          className={`w-8 h-8 rounded-full ${color} flex items-center justify-center text-white font-bold text-sm shrink-0`}
        >
          {message.characterName.charAt(0).toUpperCase()}
        </div>

        {/* 消息内容 */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="font-semibold">{message.characterName}</span>
            <span className="text-xs text-muted-foreground px-2 py-0.5 rounded-full bg-secondary">
              第 {message.round} 轮
            </span>
            {message.isStreaming && (
              <span className="text-xs text-primary animate-pulse">正在思考...</span>
            )}
          </div>
          <div className="text-sm leading-relaxed whitespace-pre-wrap">
            {message.content}
            {message.isStreaming && (
              <span className="inline-block w-1 h-4 bg-primary animate-pulse ml-1" />
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}