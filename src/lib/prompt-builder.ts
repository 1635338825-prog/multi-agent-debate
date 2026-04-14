import { Character, DiscussionMessage } from './types';

// 构建角色系统提示词
export function buildCharacterSystemPrompt(character: Character, topic: string): string {
  const stanceDescription = getStanceDescription(character);

  return `你现在是"${character.name}"这个角色。

## 角色设定
${character.description}

## 立场倾向
${stanceDescription}

## 讨论话题
${topic}

## 行为准则
1. 始终保持角色的一致性，用角色的视角思考问题
2. 根据你的立场倾向来表达观点，不要偏离设定
3. 发言要简洁有力，一般控制在100-200字以内
4. 可以引用前面其他角色的观点进行回应或反驳
5. 使用自然的对话语气，避免过于机械或学术化
6. 如果发现其他角色的观点有漏洞，可以指出并阐述你的看法`;
}

// 获取立场描述
function getStanceDescription(character: Character): string {
  switch (character.stance) {
    case 'support':
      return '你倾向于支持这个话题的观点，会从正面角度阐述理由。';
    case 'oppose':
      return '你倾向于反对话题的观点，会从反面角度阐述理由。';
    case 'neutral':
      return '你保持客观中立的立场，会平衡地分析话题的利弊。';
    case 'custom':
      return character.stanceDetail || '你有自己独特的立场观点。';
    default:
      return '';
  }
}

// 构建讨论提示词
export function buildDiscussionPrompt(
  topic: string,
  round: number,
  totalRounds: number,
  previousMessages: DiscussionMessage[]
): string {
  const isLastRound = round === totalRounds;
  const historyText = formatHistory(previousMessages);

  let prompt = `话题：${topic}\n\n`;
  prompt += `这是第 ${round} 轮讨论（共 ${totalRounds} 轮）。\n\n`;

  if (historyText) {
    prompt += `## 之前的讨论记录\n\n${historyText}\n\n`;
  }

  if (isLastRound) {
    prompt += `这是最后一轮讨论，请：\n1. 总结你在这个话题上的核心观点\n2. 回应之前对你观点的质疑（如果有）\n3. 做一个简短有力的总结陈述`;
  } else {
    prompt += `请发表你的观点，可以：\n1. 阐述你的立场和理由\n2. 回应或反驳其他角色的观点\n3. 提出新的视角或论据`;
  }

  return prompt;
}

// 格式化历史消息
function formatHistory(messages: DiscussionMessage[]): string {
  if (messages.length === 0) return '';

  return messages
    .map((msg) => `**${msg.characterName}**（第${msg.round}轮）：\n${msg.content}`)
    .join('\n\n---\n\n');
}

// 构建历史对话摘要（用于控制上下文长度）
export function buildHistorySummary(messages: DiscussionMessage[]): string {
  if (messages.length === 0) return '';

  // 只保留最近几轮的关键内容
  const recentMessages = messages.slice(-10);

  return recentMessages
    .map((msg) => `[${msg.characterName}]: ${msg.content.slice(0, 200)}...`)
    .join('\n');
}