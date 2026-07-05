// rag/llm.service.ts
import { Injectable } from '@nestjs/common';

@Injectable()
export class LlmService {
  async generate(prompt: string): Promise<string> {
    // Real version:
    // const res = await anthropic.messages.create({ model: 'claude-sonnet-4-6', max_tokens: 500, messages: [{ role: 'user', content: prompt }] });
    // return res.content[0].text;

    return `Mock answer based on prompt of length ${prompt.length}`;
  }
}