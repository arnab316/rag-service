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