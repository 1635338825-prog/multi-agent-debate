// 通过后端API代理调用AI模型（解决跨域问题）

interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

// 非流式调用
export async function generateMessage(
  apiKey: string,
  provider: string,
  model: string,
  systemPrompt: string,
  userPrompt: string
): Promise<string> {
  const messages: ChatMessage[] = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt },
  ];

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      provider,
      apiKey,
      model,
      messages,
      stream: false,
      temperature: 0.8,
      maxTokens: 1000,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'API调用失败');
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || '';
}

// 流式调用
export async function* generateMessageStream(
  apiKey: string,
  provider: string,
  model: string,
  systemPrompt: string,
  userPrompt: string
): AsyncGenerator<string, void, unknown> {
  const messages: ChatMessage[] = [
    { role: 'system', content: systemPrompt },
    { role: 'user', content: userPrompt },
  ];

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      provider,
      apiKey,
      model,
      messages,
      stream: true,
      temperature: 0.8,
      maxTokens: 1000,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(error.error || 'API调用失败');
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error('无法读取响应流');
  }

  const decoder = new TextDecoder();
  let buffer = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });

      // 解析SSE格式的数据
      const lines = buffer.split('\n');
      buffer = lines.pop() || ''; // 保留未完成的行

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6).trim();

          if (data === '[DONE]') {
            return;
          }

          try {
            const parsed = JSON.parse(data);
            const content = parsed.choices?.[0]?.delta?.content || '';
            if (content) {
              yield content;
            }
          } catch {
            // 忽略解析错误，继续处理下一行
          }
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
}

// 生成总结
export async function generateSummary(
  apiKey: string,
  provider: string,
  model: string,
  topic: string,
  discussionHistory: string
): Promise<string> {
  const messages: ChatMessage[] = [
    {
      role: 'system',
      content: '你是一个专业的讨论主持人，擅长总结和归纳多方观点，给出客观、全面的分析结论。',
    },
    {
      role: 'user',
      content: `话题：${topic}\n\n以下是关于这个话题的讨论记录：\n\n${discussionHistory}\n\n请总结各方观点，并给出一个综合性的结论。要求：\n1. 简明扼要地概括各方主要观点\n2. 找出各方的共识和分歧\n3. 给出一个平衡的结论建议`,
    },
  ];

  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      provider,
      apiKey,
      model,
      messages,
      stream: false,
      temperature: 0.7,
      maxTokens: 1500,
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'API调用失败');
  }

  const data = await response.json();
  return data.choices?.[0]?.message?.content || '';
}