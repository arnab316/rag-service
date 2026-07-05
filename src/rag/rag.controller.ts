// rag/rag.controller.ts
import { Body, Controller, Post } from '@nestjs/common';
import { RagService } from './rag.service';

@Controller()
export class RagController {
  constructor(private ragService: RagService) {}

  @Post('ingest')
  ingest(@Body('text') text: string) {
    return this.ragService.ingest(text);
  }

  @Post('ask')
  ask(@Body('query') query: string) {
    return this.ragService.ask(query);
  }
}