// 角色定义
export interface Character {
  id: string;
  name: string;
  description: string; // 人设描述
  stance: 'support' | 'oppose' | 'neutral' | 'custom';
  stanceDetail?: string; // 自定义立场描述
  provider: string; // 模型提供商：openai, qwen, deepseek, kimi
  model: string; // 模型名称
  apiKey: string; // API Key
  avatar?: string; // 头像emoji或颜色
}

// 讨论消息
export interface DiscussionMessage {
  id: string;
  characterId: string;
  characterName: string;
  content: string;
  round: number;
  timestamp: Date;
  isStreaming?: boolean;
}

// 讨论会话
export interface DiscussionSession {
  id: string;
  topic: string;
  rounds: number;
  characterIds: string[];
  messages: DiscussionMessage[];
  summary?: string;
  status: 'idle' | 'running' | 'completed' | 'error';
  createdAt: Date;
}

// 模型提供商
export const MODEL_PROVIDERS = [
  { id: 'openai', name: 'OpenAI', baseUrl: '' },
  { id: 'qwen', name: '阿里云千问', baseUrl: 'https://dashscope.aliyuncs.com/compatible-mode/v1' },
  { id: 'deepseek', name: 'DeepSeek', baseUrl: 'https://api.deepseek.com' },
  { id: 'kimi', name: 'Moonshot Kimi', baseUrl: 'https://api.moonshot.cn/v1' },
] as const;

// 各提供商支持的模型
export const SUPPORTED_MODELS_BY_PROVIDER = {
  openai: [
    { id: 'gpt-4o', name: 'GPT-4o', description: '最新最强模型' },
    { id: 'gpt-4o-mini', name: 'GPT-4o Mini', description: '快速轻量模型' },
    { id: 'gpt-4-turbo', name: 'GPT-4 Turbo', description: 'GPT-4增强版' },
    { id: 'gpt-4', name: 'GPT-4', description: '经典GPT-4' },
    { id: 'gpt-3.5-turbo', name: 'GPT-3.5 Turbo', description: '经济快速模型' },
  ],
  qwen: [
    { id: 'qwen-max', name: '千问Max', description: '最强智能模型' },
    { id: 'qwen-plus', name: '千问Plus', description: '能力均衡模型' },
    { id: 'qwen-turbo', name: '千问Turbo', description: '快速响应模型' },
    { id: 'qwen-long', name: '千问Long', description: '长文本模型' },
    { id: 'qwen2.5-72b-instruct', name: 'Qwen2.5-72B', description: '开源增强版' },
  ],
  deepseek: [
    { id: 'deepseek-chat', name: 'DeepSeek Chat', description: '通用对话模型' },
    { id: 'deepseek-reasoner', name: 'DeepSeek Reasoner', description: '深度推理模型' },
    { id: 'deepseek-coder', name: 'DeepSeek Coder', description: '代码专家模型' },
  ],
  kimi: [
    { id: 'moonshot-v1-8k', name: 'Kimi 8K', description: '标准对话模型' },
    { id: 'moonshot-v1-32k', name: 'Kimi 32K', description: '长文本对话' },
    { id: 'moonshot-v1-128k', name: 'Kimi 128K', description: '超长文本对话' },
  ],
} as const;

// 所有模型列表（用于兼容旧代码）
export const SUPPORTED_MODELS = SUPPORTED_MODELS_BY_PROVIDER.openai;

// 立场类型
export const STANCE_OPTIONS = [
  { value: 'support', label: '支持方', description: '支持话题观点' },
  { value: 'oppose', label: '反对方', description: '反对话题观点' },
  { value: 'neutral', label: '中立方', description: '客观中立分析' },
  { value: 'custom', label: '自定义', description: '自定义立场' },
] as const;

// 头像颜色选项
export const AVATAR_COLORS = [
  'bg-blue-500',
  'bg-green-500',
  'bg-purple-500',
  'bg-orange-500',
  'bg-pink-500',
  'bg-cyan-500',
  'bg-red-500',
  'bg-yellow-500',
] as const;