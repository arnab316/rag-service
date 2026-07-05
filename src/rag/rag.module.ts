import { Module } from '@nestjs/common';
import { RagService } from './rag.service';
import { RagController } from './rag.controller';
import { EmbeddingService } from './embedding.service';
import { LlmService } from './llm.service';
import { VectorStoreService } from './vector-store.service';

@Module({
  controllers: [RagController],
  providers: [RagService, EmbeddingService, VectorStoreService, LlmService],
})
export class RagModule {}
