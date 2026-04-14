'use client';

import { Character, STANCE_OPTIONS, AVATAR_COLORS, MODEL_PROVIDERS, SUPPORTED_MODELS_BY_PROVIDER } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2, User } from 'lucide-react';

interface CharacterCardProps {
  character: Character;
  onEdit: () => void;
  onDelete: () => void;
}

export function CharacterCard({ character, onEdit, onDelete }: CharacterCardProps) {
  const stanceLabel = STANCE_OPTIONS.find((s) => s.value === character.stance)?.label || character.stance;
  const avatarColor = character.avatar || AVATAR_COLORS[0];
  const providerName = MODEL_PROVIDERS.find((p) => p.id === character.provider)?.name || character.provider;

  // 获取模型名称
  const getModelName = () => {
    const models = SUPPORTED_MODELS_BY_PROVIDER[character.provider as keyof typeof SUPPORTED_MODELS_BY_PROVIDER];
    const modelInfo = models?.find((m) => m.id === character.model);
    return modelInfo?.name || character.model;
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-full ${avatarColor} flex items-center justify-center text-white font-bold`}
            >
              {character.name.charAt(0).toUpperCase()}
            </div>
            <CardTitle className="text-lg">{character.name}</CardTitle>
          </div>
          <div className="flex gap-1">
            <Button variant="ghost" size="icon" onClick={onEdit}>
              <Edit2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" onClick={onDelete} className="text-destructive hover:text-destructive">
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="text-sm text-muted-foreground line-clamp-2">
            {character.description}
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1.5">
              <span className="text-muted-foreground">立场:</span>
              <span className="font-medium">{stanceLabel}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-muted-foreground">模型:</span>
              <span className="font-medium">{providerName} / {getModelName()}</span>
            </div>
          </div>
          {character.stance === 'custom' && character.stanceDetail && (
            <div className="text-sm text-muted-foreground line-clamp-1">
              自定义立场: {character.stanceDetail}
            </div>
          )}
          {character.apiKey ? (
            <div className="flex items-center gap-1.5 text-sm text-green-600">
              <User className="h-3.5 w-3.5" />
              <span>API Key 已配置</span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-sm text-destructive">
              <User className="h-3.5 w-3.5" />
              <span>未配置 API Key</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}