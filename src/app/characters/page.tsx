'use client';

import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { CharacterCard } from '@/components/CharacterCard';
import { CharacterForm } from '@/components/CharacterForm';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { Character } from '@/lib/types';
import { Plus, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function CharactersPage() {
  const { characters, addCharacter, updateCharacter, deleteCharacter } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [editingCharacter, setEditingCharacter] = useState<Character | null>(null);

  const handleCreate = (characterData: Omit<Character, 'id'>) => {
    addCharacter(characterData);
    setShowForm(false);
  };

  const handleEdit = (character: Character) => {
    setEditingCharacter(character);
    setShowForm(true);
  };

  const handleUpdate = (characterData: Omit<Character, 'id'>) => {
    if (editingCharacter) {
      updateCharacter(editingCharacter.id, characterData);
      setEditingCharacter(null);
      setShowForm(false);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这个角色吗？')) {
      deleteCharacter(id);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingCharacter(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <h1 className="text-2xl font-bold">角色管理</h1>
          </div>
          <Button onClick={() => setShowForm(true)} disabled={showForm}>
            <Plus className="h-4 w-4 mr-2" />
            创建角色
          </Button>
        </div>

        {/* Form */}
        {showForm && (
          <div className="mb-8">
            <CharacterForm
              character={editingCharacter ?? undefined}
              onSubmit={editingCharacter ? handleUpdate : handleCreate}
              onCancel={handleCancel}
            />
          </div>
        )}

        {/* Character List */}
        {characters.length === 0 && !showForm ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">还没有创建任何角色</p>
            <Button onClick={() => setShowForm(true)}>
              <Plus className="h-4 w-4 mr-2" />
              创建第一个角色
            </Button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {characters.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                onEdit={() => handleEdit(character)}
                onDelete={() => handleDelete(character.id)}
              />
            ))}
          </div>
        )}

        {/* Tips */}
        <div className="mt-8 p-4 rounded-lg bg-muted text-sm text-muted-foreground">
          <p className="font-medium mb-2">提示：</p>
          <ul className="list-disc list-inside space-y-1">
            <li>建议创建至少2个不同立场的角色进行讨论</li>
            <li>不同角色可以使用不同的模型，获得不同的思考方式</li>
            <li>API Key 仅存储在本地浏览器，请放心使用</li>
          </ul>
        </div>
      </main>
    </div>
  );
}