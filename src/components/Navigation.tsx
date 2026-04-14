'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageSquare, Users, Sparkles } from 'lucide-react';

export function Navigation() {
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <Sparkles className="h-5 w-5 text-primary" />
          <span>AI Discussion Arena</span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/characters">
            <Button variant="ghost" size="sm">
              <Users className="h-4 w-4 mr-2" />
              角色
            </Button>
          </Link>
          <Link href="/discussion">
            <Button variant="ghost" size="sm">
              <MessageSquare className="h-4 w-4 mr-2" />
              讨论
            </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}