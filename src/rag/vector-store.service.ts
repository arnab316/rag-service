import { Injectable } from "@nestjs/common";
import { DocChunk } from "./types/types";

@Injectable()
export class VectorStoreService {
    private store: DocChunk[] = [];
    add(chunk: DocChunk) {
        this.store.push(chunk);
    }

    search(queryEmbedding: number[], topK = 5): DocChunk[] {
        return this.store
            .map(doc => ({ doc, score: this.cosineSimilarity(queryEmbedding, doc.embedding) }))
            .slice(0, topK)
            .map(r => r.doc);
    }

    private cosineSimilarity(a: number[], b: number[]): number {
        let dot = 0, normA = 0, normB = 0;
        for (let i = 0; i < a.length; i++) {
            dot += a[i] * b[i];
            normA += a[i] * a[i];
            normB += b[i] * b[i];
        }
        return dot / (Math.sqrt(normA) * Math.sqrt(normB) || 1);
    }

}

