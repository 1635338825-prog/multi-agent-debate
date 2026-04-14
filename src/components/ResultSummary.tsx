'use client';

import { DiscussionSession } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatDateTime } from '@/lib/utils';
import { MessageSquare, Calendar } from 'lucide-react';

interface ResultSummaryProps {
  session: DiscussionSession;
  onViewDetails?: () => void;
}

export function ResultSummary({ session, onViewDetails }: ResultSummaryProps) {
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={onViewDetails}>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg line-clamp-2">{session.topic}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <MessageSquare className="h-4 w-4" />
              <span>{session.rounds} 轮讨论</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MessageSquare className="h-4 w-4" />
              <span>{session.messages.length} 条消息</span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{formatDateTime(session.createdAt)}</span>
          </div>
          {session.summary && (
            <div className="text-sm text-muted-foreground line-clamp-3 pt-2 border-t">
              {session.summary}
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <span
              className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                session.status === 'completed'
                  ? 'bg-green-100 text-green-700'
                  : session.status === 'running'
                  ? 'bg-blue-100 text-blue-700'
                  : session.status === 'error'
                  ? 'bg-red-100 text-red-700'
                  : 'bg-gray-100 text-gray-700'
              }`}
            >
              {session.status === 'completed' ? '已完成' : session.status === 'running' ? '进行中' : session.status === 'error' ? '出错' : '空闲'}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}