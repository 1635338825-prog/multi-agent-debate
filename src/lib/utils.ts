import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// 合并Tailwind类名
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// 生成唯一ID
export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

// 本地存储键名
const STORAGE_KEYS = {
  CHARACTERS: 'ai-discussion-arena-characters',
  SESSIONS: 'ai-discussion-arena-sessions',
} as const;

// 保存角色到本地存储
export function saveCharactersToStorage(characters: unknown[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.CHARACTERS, JSON.stringify(characters));
}

// 从本地存储加载角色
export function loadCharactersFromStorage<T>(): T[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.CHARACTERS);
  return data ? JSON.parse(data) : [];
}

// 保存会话到本地存储
export function saveSessionsToStorage(sessions: unknown[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions));
}

// 从本地存储加载会话
export function loadSessionsFromStorage<T>(): T[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(STORAGE_KEYS.SESSIONS);
  return data ? JSON.parse(data) : [];
}

// 格式化时间
export function formatTime(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).format(new Date(date));
}

// 格式化日期时间
export function formatDateTime(date: Date): string {
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}