const { ChromaClient } = require('chromadb');
const OpenAI = require('openai');

class RAGService {
  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
    this.client = new ChromaClient({
      path: process.env.CHROMA_URL || 'http://localhost:8000'
    });
    this.collections = {};
  }

  async initializeCollection(courseId) {
    const collectionName = `course_${courseId}`;
    
    try {
      this.collections[courseId] = await this.client.getOrCreateCollection({
        name: collectionName,
        metadata: { courseId }
      });
    } catch (error) {
      console.error('Chroma collection error:', error);
      // Fallback to in-memory storage for hackathon
      this.collections[courseId] = {
        chunks: [],
        metadata: []
      };
    }
  }

  async addDocuments(courseId, chunks, metadata) {
    if (!this.collections[courseId]) {
      await this.initializeCollection(courseId);
    }

    try {
      const collection = this.collections[courseId];
      
      if (collection.add) {
        // Chroma collection
        const embeddings = await this.generateEmbeddings(
          chunks.map(c => c.text)
        );
        
        await collection.add({
          ids: chunks.map((_, i) => `chunk_${Date.now()}_${i}`),
          embeddings: embeddings,
          documents: chunks.map(c => c.text),
          metadatas: metadata
        });
      } else {
        // Fallback: in-memory storage
        collection.chunks.push(...chunks);
        collection.metadata.push(...metadata);
      }
    } catch (error) {
      console.error('Error adding documents:', error);
      // Fallback storage
      if (!this.collections[courseId].chunks) {
        this.collections[courseId].chunks = [];
        this.collections[courseId].metadata = [];
      }
      this.collections[courseId].chunks.push(...chunks);
      this.collections[courseId].metadata.push(...metadata);
    }
  }

  async generateEmbeddings(texts) {
    try {
      const response = await this.openai.embeddings.create({
        model: 'text-embedding-ada-002',
        input: texts
      });
      return response.data.map(item => item.embedding);
    } catch (error) {
      console.error('Embedding generation error:', error);
      throw error;
    }
  }

  async retrieve(courseId, query, topK = 5) {
    if (!this.collections[courseId]) {
      await this.initializeCollection(courseId);
    }

    const collection = this.collections[courseId];

    try {
      if (collection.query) {
        // Chroma collection
        const queryEmbedding = await this.generateEmbeddings([query]);
        const results = await collection.query({
          queryEmbeddings: queryEmbedding,
          nResults: topK
        });

        return results.metadatas[0].map((meta, i) => ({
          text: results.documents[0][i],
          citation: {
            source: meta.source || 'Unknown',
            page: meta.page || 1,
            excerpt: results.documents[0][i].substring(0, 100)
          }
        }));
      } else {
        // Fallback: simple keyword matching
        const queryLower = query.toLowerCase();
        const matches = collection.chunks
          .map((chunk, i) => ({
            chunk,
            metadata: collection.metadata[i],
            score: (chunk.text.toLowerCase().match(new RegExp(queryLower, 'g')) || []).length
          }))
          .filter(item => item.score > 0)
          .sort((a, b) => b.score - a.score)
          .slice(0, topK);

        return matches.map(match => ({
          text: match.chunk.text,
          citation: {
            source: match.metadata.source || 'Unknown',
            page: match.metadata.page || 1,
            excerpt: match.chunk.text.substring(0, 100)
          }
        }));
      }
    } catch (error) {
      console.error('Retrieval error:', error);
      return [];
    }
  }

  async answerQuestion(courseId, question) {
    const retrieved = await this.retrieve(courseId, question, 5);
    
    if (retrieved.length === 0) {
      return {
        answer: "I don't have information about this in the course materials.",
        citations: [],
        confidence: 'none'
      };
    }

    const context = retrieved.map(r => r.text).join('\n\n');
    const citations = retrieved.map(r => r.citation);

    try {
      const response = await this.openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a helpful study assistant. Answer questions based ONLY on the provided context. Always cite sources. Paraphrase, do not copy verbatim.'
          },
          {
            role: 'user',
            content: `Context from course materials:\n${context}\n\nQuestion: ${question}\n\nAnswer based ONLY on the context above. If the answer is not in the materials, say so. Cite specific pages and sections.`
          }
        ],
        temperature: 0.7,
        max_tokens: 500
      });

      const answer = response.choices[0].message.content;
      const confidence = retrieved.length >= 3 ? 'high' : 'medium';

      return {
        answer,
        citations,
        confidence
      };
    } catch (error) {
      console.error('LLM error:', error);
      return {
        answer: "I encountered an error generating an answer. Please try again.",
        citations: [],
        confidence: 'low'
      };
    }
  }
}

module.exports = new RAGService();

