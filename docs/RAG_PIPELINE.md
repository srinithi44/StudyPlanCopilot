# RAG Pipeline Documentation

## Overview

The Retrieval-Augmented Generation (RAG) pipeline enables StudyPlan Copilot to answer questions about course materials with accurate citations. This document explains the architecture, implementation, and citation mechanisms.

---

## Architecture

```
PDF Upload
    ↓
Text Extraction (pdfjs / PyMuPDF)
    ↓
Chunking (500 tokens, 100 overlap)
    ↓
Embedding Generation (OpenAI / SentenceTransformers)
    ↓
Vector Store (FAISS / Chroma)
    ↓
Query Processing
    ↓
Semantic Search (top-k retrieval)
    ↓
Citation Extraction
    ↓
LLM Synthesis (with context + citations)
    ↓
Response with Citations
```

---

## Components

### 1. Text Extraction

**Python Implementation (PyMuPDF)**
```python
import fitz  # PyMuPDF

def extract_text_from_pdf(pdf_path):
    doc = fitz.open(pdf_path)
    full_text = ""
    page_map = {}
    
    for page_num, page in enumerate(doc):
        text = page.get_text()
        full_text += text
        page_map[page_num] = text
    
    return full_text, page_map
```

**Node.js Implementation (pdf-parse)**
```javascript
const pdf = require('pdf-parse');

async function extractTextFromPDF(buffer) {
    const data = await pdf(buffer);
    return {
        text: data.text,
        pages: data.numpages,
        metadata: data.info
    };
}
```

### 2. Chunking Strategy

**Overlapping Chunks**
- Chunk size: 500 tokens (approximately 375 words)
- Overlap: 100 tokens (prevents context loss at boundaries)
- Method: Sliding window with sentence boundaries

```python
def chunk_text(text, chunk_size=500, overlap=100):
    words = text.split()
    chunks = []
    
    for i in range(0, len(words), chunk_size - overlap):
        chunk = ' '.join(words[i:i + chunk_size])
        chunks.append(chunk)
    
    return chunks
```

**Metadata Preservation**
Each chunk stores:
- Source document ID
- Page number
- Chunk index
- Excerpt (first 100 chars for preview)

### 3. Embedding Generation

**Option 1: OpenAI Embeddings**
```python
import openai

def generate_embeddings(texts):
    response = openai.Embedding.create(
        model="text-embedding-ada-002",
        input=texts
    )
    return [item.embedding for item in response.data]
```

**Option 2: SentenceTransformers (Open Source)**
```python
from sentence_transformers import SentenceTransformer

model = SentenceTransformer('all-MiniLM-L6-v2')
embeddings = model.encode(texts)
```

**Embedding Dimensions:**
- OpenAI: 1536 dimensions
- SentenceTransformers: 384 dimensions (faster, smaller)

### 4. Vector Store

**FAISS (Facebook AI Similarity Search)**
```python
import faiss
import numpy as np

class VectorStore:
    def __init__(self, dimension=384):
        self.index = faiss.IndexFlatL2(dimension)
        self.metadata = []
    
    def add(self, embeddings, metadata):
        embeddings = np.array(embeddings).astype('float32')
        self.index.add(embeddings)
        self.metadata.extend(metadata)
    
    def search(self, query_embedding, top_k=5):
        query = np.array([query_embedding]).astype('float32')
        distances, indices = self.index.search(query, top_k)
        
        results = []
        for idx in indices[0]:
            results.append({
                'text': self.chunks[idx],
                'metadata': self.metadata[idx],
                'distance': float(distances[0][idx])
            })
        return results
```

**Chroma (Alternative)**
```python
import chromadb

client = chromadb.Client()
collection = client.create_collection("course_materials")

collection.add(
    documents=chunks,
    metadatas=[{"page": p, "source": s} for p, s in zip(pages, sources)],
    ids=[f"chunk_{i}" for i in range(len(chunks))]
)

results = collection.query(
    query_texts=[query],
    n_results=5
)
```

### 5. Retrieval Process

**Query Processing**
```python
def retrieve_relevant_chunks(query, top_k=5):
    # 1. Generate query embedding
    query_embedding = model.encode([query])[0]
    
    # 2. Search vector store
    results = vector_store.search(query_embedding, top_k)
    
    # 3. Extract citations
    citations = []
    context_chunks = []
    
    for result in results:
        citations.append({
            'source': result['metadata']['source'],
            'page': result['metadata']['page'],
            'excerpt': result['metadata']['excerpt']
        })
        context_chunks.append(result['text'])
    
    return context_chunks, citations
```

### 6. LLM Synthesis

**Prompt Template**
```
Context from course materials:
{context_chunks}

Question: {question}

Instructions:
1. Answer based ONLY on the provided context
2. If the answer is not in the materials, say "I don't have information about this in the course materials."
3. Paraphrase the answer (do not copy verbatim)
4. Reference specific sources when possible

Answer:
```

**Citation Format**
```python
def format_response(answer, citations):
    response = {
        'answer': answer,
        'citations': [
            {
                'source': cit['source'],
                'page': cit['page'],
                'excerpt': cit['excerpt']
            }
            for cit in citations
        ],
        'confidence': calculate_confidence(citations)
    }
    return response
```

---

## Citation Mechanisms

### Citation Extraction

1. **Source Identification**: Each chunk stores the original document name
2. **Page Mapping**: Page numbers are preserved during chunking
3. **Excerpt Selection**: First 100 characters of chunk used as preview

### Citation Display Format

**Frontend Display:**
```
Answer: [Generated response]

Sources:
1. Lecture Notes (Page 5): "Binary search trees are hierarchical..."
2. Textbook Chapter 3 (Page 42): "BSTs enable efficient search..."
```

### Confidence Scoring

```python
def calculate_confidence(citations, distances):
    if len(citations) == 0:
        return 'none'
    
    avg_distance = sum(distances) / len(distances)
    
    if avg_distance < 0.3 and len(citations) >= 3:
        return 'high'
    elif avg_distance < 0.5 and len(citations) >= 2:
        return 'medium'
    else:
        return 'low'
```

---

## Implementation Files

### Backend Service (Node.js)

**`backend/src/services/ragService.js`**
- PDF text extraction
- Chunking logic
- Embedding generation (OpenAI API)
- Vector search (Chroma or FAISS via Python microservice)
- Citation extraction

### Python Microservice (Optional)

**`backend/rag-service/main.py`**
- FAISS-based vector store
- SentenceTransformer embeddings
- FastAPI endpoint for retrieval

---

## Performance Considerations

1. **Chunking**: Balance between context size and retrieval precision
2. **Top-K Selection**: Start with k=5, adjust based on query complexity
3. **Embedding Caching**: Cache embeddings for frequently accessed documents
4. **Index Updates**: Incremental updates when new materials are added

---

## Safety Constraints

✅ **No Verbatim Copying**: LLM prompts enforce paraphrasing  
✅ **Citation Required**: All answers must include at least one citation  
✅ **Source Verification**: Only retrieve from uploaded course materials  
✅ **Confidence Indicators**: Display confidence level to users

---

## Testing

```python
def test_rag_pipeline():
    # Upload test PDF
    pdf_path = "test_syllabus.pdf"
    process_pdf(pdf_path, material_id="test_001")
    
    # Query
    query = "What is a binary search tree?"
    response = answer_question(query, course_id="test_course")
    
    # Assertions
    assert response['answer'] is not None
    assert len(response['citations']) > 0
    assert response['confidence'] in ['high', 'medium', 'low']
```

---

## Future Enhancements

- **Hybrid Search**: Combine semantic + keyword search
- **Re-ranking**: Use cross-encoder for better relevance
- **Multi-modal**: Support images/diagrams in PDFs
- **Citation Verification**: Validate citations against source documents

