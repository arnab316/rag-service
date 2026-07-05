import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { RagModule } from './rag/rag.module';
import { LlmService } from './rag/llm.service';
import { VectorStoreService } from './rag/vector-store.service';
import { EmbeddingService } from './rag/embedding.service';
import { RagService } from './rag/rag.service';

@Module({
  imports: [RagModule],
  controllers: [AppController],
  providers: [AppService, RagService, EmbeddingService, VectorStoreService, LlmService],
})
export class AppModule {}
