import { NextRequest, NextResponse } from 'next/server';

// 各提供商的API地址
const API_BASE_URLS = {
  openai: 'https://api.openai.com/v1',
  qwen: 'https://dashscope.aliyuncs.com/compatible-mode/v1',
  deepseek: 'https://api.deepseek.com',
  kimi: 'https://api.moonshot.cn/v1',
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { provider, apiKey, model, messages, stream, temperature, maxTokens } = body;

    // 验证必要参数
    if (!provider || !apiKey || !model || !messages) {
      return NextResponse.json(
        { error: '缺少必要参数' },
        { status: 400 }
      );
    }

    // 获取对应提供商的API地址
    const baseUrl = API_BASE_URLS[provider as keyof typeof API_BASE_URLS] || API_BASE_URLS.openai;

    // 构建请求体
    const requestBody = {
      model,
      messages,
      temperature: temperature || 0.8,
      max_tokens: maxTokens || 1000,
      stream: stream || false,
    };

    // 发送请求到对应的API
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
      return NextResponse.json(
        { error: errorData.error?.message || `API请求失败: ${response.status}` },
        { status: response.status }
      );
    }

    // 如果是流式请求，返回流式响应
    if (stream) {
      const encoder = new TextEncoder();
      const decoder = new TextDecoder();

      const streamResponse = new ReadableStream({
        async start(controller) {
          const reader = response.body?.getReader();
          if (!reader) {
            controller.close();
            return;
          }

          try {
            while (true) {
              const { done, value } = await reader.read();
              if (done) break;

              const chunk = decoder.decode(value, { stream: true });
              controller.enqueue(encoder.encode(chunk));
            }
          } catch (error) {
            controller.error(error);
          } finally {
            controller.close();
          }
        },
      });

      return new NextResponse(streamResponse, {
        headers: {
          'Content-Type': 'text/event-stream',
          'Cache-Control': 'no-cache',
          'Connection': 'keep-alive',
        },
      });
    }

    // 非流式请求，返回JSON响应
    const data = await response.json();
    return NextResponse.json(data);

  } catch (error) {
    console.error('API代理错误:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '服务器内部错误' },
      { status: 500 }
    );
  }
}