'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Navigation } from '@/components/Navigation';
import { useApp } from '@/context/AppContext';
import { Sparkles, Users, MessageSquare, ArrowRight } from 'lucide-react';

export default function Home() {
  const { characters, sessions } = useApp();

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Hero Section */}
        <section className="text-center space-y-6 mb-12">
          <div className="flex justify-center">
            <div className="p-3 rounded-full bg-primary/10">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight">
            AI Discussion Arena
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            创建多个AI角色，让他们针对话题进行讨论和对抗，
            激发灵感和创意思维，帮助你从多角度思考问题
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/characters">
              <Button size="lg" variant="outline">
                <Users className="h-5 w-5 mr-2" />
                创建角色
              </Button>
            </Link>
            <Link href="/discussion">
              <Button size="lg">
                <MessageSquare className="h-5 w-5 mr-2" />
                开始讨论
              </Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="grid md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                多角色设定
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              创建多个不同性格和立场AI角色，
              每个角色可以使用不同的模型
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                多轮讨论
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              角色们进行多轮对话，相互回应和反驳，
              展示完整的讨论过程
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5" />
                智能总结
              </CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              自动生成讨论总结，
              帮助你快速把握各方观点和结论
            </CardContent>
          </Card>
        </section>

        {/* Stats Section */}
        <section className="grid md:grid-cols-2 gap-6">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground">已创建角色</p>
                  <p className="text-3xl font-bold">{characters.length}</p>
                </div>
                <Link href="/characters">
                  <Button variant="ghost" size="icon">
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground">讨论记录</p>
                  <p className="text-3xl font-bold">{sessions.length}</p>
                </div>
                <Link href="/discussion">
                  <Button variant="ghost" size="icon">
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}