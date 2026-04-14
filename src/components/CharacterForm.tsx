'use client';

import { useState, useEffect } from 'react';
import { Character, STANCE_OPTIONS, MODEL_PROVIDERS, SUPPORTED_MODELS_BY_PROVIDER, AVATAR_COLORS } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface CharacterFormProps {
  character?: Character;
  onSubmit: (character: Omit<Character, 'id'>) => void;
  onCancel: () => void;
}

export function CharacterForm({ character, onSubmit, onCancel }: CharacterFormProps) {
  const [name, setName] = useState(character?.name || '');
  const [description, setDescription] = useState(character?.description || '');
  const [stance, setStance] = useState<Character['stance']>(character?.stance || 'neutral');
  const [stanceDetail, setStanceDetail] = useState(character?.stanceDetail || '');
  const [provider, setProvider] = useState(character?.provider || 'openai');
  const [model, setModel] = useState(character?.model || 'gpt-4o-mini');
  const [apiKey, setApiKey] = useState(character?.apiKey || '');
  const [avatar, setAvatar] = useState(character?.avatar || AVATAR_COLORS[0]);

  // 当provider改变时，自动选择该provider的第一个模型
  useEffect(() => {
    const models = SUPPORTED_MODELS_BY_PROVIDER[provider as keyof typeof SUPPORTED_MODELS_BY_PROVIDER];
    if (models && models.length > 0) {
      setModel(models[0].id);
    }
  }, [provider]);

  useEffect(() => {
    if (character) {
      setName(character.name);
      setDescription(character.description);
      setStance(character.stance);
      setStanceDetail(character.stanceDetail || '');
      setProvider(character.provider || 'openai');
      setModel(character.model);
      setApiKey(character.apiKey);
      setAvatar(character.avatar || AVATAR_COLORS[0]);
    }
  }, [character]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || !apiKey.trim()) {
      return;
    }
    onSubmit({
      name: name.trim(),
      description: description.trim(),
      stance,
      stanceDetail: stance === 'custom' ? stanceDetail.trim() : undefined,
      provider,
      model,
      apiKey: apiKey.trim(),
      avatar,
    });
  };

  // 获取当前provider的模型列表
  const currentModels = SUPPORTED_MODELS_BY_PROVIDER[provider as keyof typeof SUPPORTED_MODELS_BY_PROVIDER] || [];

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{character ? '编辑角色' : '创建新角色'}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 角色头像颜色 */}
          <div className="space-y-2">
            <Label>头像颜色</Label>
            <div className="flex gap-2">
              {AVATAR_COLORS.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setAvatar(color)}
                  className={`w-8 h-8 rounded-full ${color} ${avatar === color ? 'ring-2 ring-offset-2 ring-primary' : ''}`}
                />
              ))}
            </div>
          </div>

          {/* 角色名称 */}
          <div className="space-y-2">
            <Label htmlFor="name">角色名称 *</Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例如：乐观分析师、批判思维者..."
              required
            />
          </div>

          {/* 人设描述 */}
          <div className="space-y-2">
            <Label htmlFor="description">人设描述 *</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="描述这个角色的性格特点、思维方式、专业背景等..."
              rows={3}
              required
            />
          </div>

          {/* 立场倾向 */}
          <div className="space-y-2">
            <Label htmlFor="stance">立场倾向</Label>
            <div className="grid grid-cols-2 gap-2">
              {STANCE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setStance(option.value as Character['stance'])}
                  className={`p-3 rounded-lg border text-left transition-colors ${
                    stance === option.value
                      ? 'border-primary bg-primary/10'
                      : 'border-input hover:bg-accent'
                  }`}
                >
                  <div className="font-medium">{option.label}</div>
                  <div className="text-sm text-muted-foreground">{option.description}</div>
                </button>
              ))}
            </div>
            {stance === 'custom' && (
              <Textarea
                value={stanceDetail}
                onChange={(e) => setStanceDetail(e.target.value)}
                placeholder="描述你的自定义立场..."
                rows={2}
              />
            )}
          </div>

          {/* 模型提供商选择 */}
          <div className="space-y-2">
            <Label>模型提供商</Label>
            <div className="grid grid-cols-2 gap-2">
              {MODEL_PROVIDERS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setProvider(p.id)}
                  className={`p-3 rounded-lg border text-left transition-colors ${
                    provider === p.id
                      ? 'border-primary bg-primary/10'
                      : 'border-input hover:bg-accent'
                  }`}
                >
                  <div className="font-medium">{p.name}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 模型选择 */}
          <div className="space-y-2">
            <Label htmlFor="model">AI模型</Label>
            <div className="grid grid-cols-2 gap-2">
              {currentModels.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setModel(m.id)}
                  className={`p-3 rounded-lg border text-left transition-colors ${
                    model === m.id
                      ? 'border-primary bg-primary/10'
                      : 'border-input hover:bg-accent'
                  }`}
                >
                  <div className="font-medium">{m.name}</div>
                  <div className="text-sm text-muted-foreground">{m.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* API Key */}
          <div className="space-y-2">
            <Label htmlFor="apiKey">API Key *</Label>
            <Input
              id="apiKey"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder={
                provider === 'openai' ? 'sk-...' :
                provider === 'qwen' ? '阿里云DashScope API Key' :
                provider === 'deepseek' ? 'DeepSeek API Key' :
                provider === 'kimi' ? 'Moonshot API Key' : 'API Key'
              }
              required
            />
            <p className="text-sm text-muted-foreground">
              API Key 仅存储在本地浏览器，不会上传到服务器。
              {provider === 'qwen' && ' 可在阿里云DashScope控制台获取。'}
              {provider === 'deepseek' && ' 可在DeepSeek官网获取。'}
              {provider === 'kimi' && ' 可在Moonshot开放平台获取。'}
            </p>
          </div>

          {/* 操作按钮 */}
          <div className="flex gap-3 justify-end">
            <Button type="button" variant="outline" onClick={onCancel}>
              取消
            </Button>
            <Button type="submit">
              {character ? '保存修改' : '创建角色'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}