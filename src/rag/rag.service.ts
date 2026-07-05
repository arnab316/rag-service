// rag/rag.service.ts
import { Injectable } from '@nestjs/common';
import { EmbeddingService } from './embedding.service';
import { VectorStoreService } from './vector-store.service';
import { LlmService } from './llm.service';
import { chunkText } from './chunker';
import { randomUUID } from 'crypto';

@Injectable()
export class RagService {
  constructor(
    private embeddingService: EmbeddingService,
    private vectorStore: VectorStoreService,
    private llmService: LlmService,
  ) {}

  async ingest(rawText: string) {
    const chunks = chunkText(rawText);
    for (const chunk of chunks) {
      const embedding = await this.embeddingService.generateEmbedding(chunk);
      this.vectorStore.add({ id: randomUUID(), content: chunk, embedding });
    }
    return { chunksAdded: chunks.length };
  }

  async ask(query: string) {
    const queryEmbedding = await this.embeddingService.generateEmbedding(query);
    const docs = this.vectorStore.search(queryEmbedding, 5);
    const context = docs.map(d => d.content).join('\n---\n');

    const prompt = `Answer the question using only the context below. If the answer isn't in the context, say you don't know.

Context:
${context}

Question:
${query}`;

    const answer = await this.llmService.generate(prompt);
    return { answer, sourcesUsed: docs.length };
  }
}