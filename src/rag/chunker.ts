export function chunkText(text: string, chunkSize = 500, overlap = 50): string[] {
    const chunks: string[] = [];
    let startIndex = 0;

    while (startIndex < text.length) {
       const endIndex = startIndex + chunkSize;
       chunks.push(text.slice(startIndex, endIndex));
       startIndex = endIndex - overlap;   // <-- was overLapSize
    }
    return chunks;
}

export function chunkText2(text: string, maxChunkSize = 500, overlapSize = 50): string[] {
    const chunk :string[] =[];
     let startIndex:number=0;
     while(startIndex < text.length){
        const endIndex = startIndex + maxChunkSize;
        chunk.push(text.slice(startIndex, endIndex))
        startIndex = endIndex - overlapSize; 
     }
     
    return chunk;

}