// rag/types.ts
export interface DocChunk {
  id: string;
  content: string;
  embedding: number[];
}