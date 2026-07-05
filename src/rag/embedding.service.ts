import { Injectable } from "@nestjs/common";

@Injectable()
export class EmbeddingService {


    async generateEmbedding(text: string): Promise<number[]> {
        return this.mockEmbedding(text);
    }

    async mockEmbedding(text:string):Promise<number[]>{

        const vec = new Array(64).fill(0);

        for(let i=0; i < text.length ; i++){
            // utf 16 code point 
            vec[i % 64] += text.charCodeAt(i); 

        }
        const norm = Math.sqrt(vec.reduce((acc,curr)=>{
           return acc+ curr * curr
        }, 0))
        return vec.map(val => val / norm)
    }
}