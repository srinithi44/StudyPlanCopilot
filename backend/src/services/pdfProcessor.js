const pdf = require('pdf-parse');

class PDFProcessor {
  async extractText(buffer) {
    try {
      const data = await pdf(buffer);
      return {
        text: data.text,
        pages: data.numpages,
        metadata: data.info
      };
    } catch (error) {
      throw new Error(`PDF extraction failed: ${error.message}`);
    }
  }

  chunkText(text, chunkSize = 500, overlap = 100) {
    const words = text.split(/\s+/);
    const chunks = [];
    
    for (let i = 0; i < words.length; i += chunkSize - overlap) {
      const chunk = words.slice(i, i + chunkSize).join(' ');
      if (chunk.trim()) {
        chunks.push({
          text: chunk,
          startIndex: i,
          endIndex: Math.min(i + chunkSize, words.length)
        });
      }
    }
    
    return chunks;
  }

  findPageForChunk(chunk, pageMap) {
    // Simple heuristic: estimate page based on text position
    // In production, use more sophisticated page mapping
    const totalChars = Object.values(pageMap).join('').length;
    const chunkPosition = chunk.startIndex / totalChars;
    return Math.floor(chunkPosition * Object.keys(pageMap).length) + 1;
  }
}

module.exports = new PDFProcessor();

