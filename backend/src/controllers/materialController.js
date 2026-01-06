const Material = require('../models/Material');
const pdfProcessor = require('../services/pdfProcessor');
const ragService = require('../services/ragService');
const { v4: uuidv4 } = require('uuid');

exports.uploadMaterial = async (req, res) => {
  try {
    const { courseId, type } = req.body;
    const file = req.file;
    
    if (!file) {
      return res.status(400).json({
        error: { code: 'NO_FILE', message: 'No file uploaded' }
      });
    }
    
    // Extract text from PDF
    const { text, pages } = await pdfProcessor.extractText(file.buffer);
    
    // Chunk text
    const chunks = pdfProcessor.chunkText(text);
    
    // Create material record
    const material = new Material({
      materialId: uuidv4(),
      courseId,
      fileName: file.originalname,
      type: type || 'notes',
      pageCount: pages,
      uploadedAt: new Date(),
      embeddingStatus: 'processing'
    });
    
    await material.save();
    
    // Generate embeddings and add to vector store (async)
    const metadata = chunks.map((chunk, i) => ({
      source: file.originalname,
      page: pdfProcessor.findPageForChunk(chunk, { 0: text }),
      materialId: material.materialId
    }));
    
    ragService.addDocuments(courseId, chunks, metadata)
      .then(() => {
        Material.findOneAndUpdate(
          { materialId: material.materialId },
          { embeddingStatus: 'processed' }
        );
      })
      .catch(err => console.error('Embedding error:', err));
    
    res.status(201).json({
      materialId: material.materialId,
      fileName: material.fileName,
      pageCount: material.pageCount,
      embeddingStatus: material.embeddingStatus,
      uploadedAt: material.uploadedAt
    });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'UPLOAD_ERROR',
        message: error.message
      }
    });
  }
};

exports.getMaterials = async (req, res) => {
  try {
    const { courseId } = req.params;
    const materials = await Material.find({ courseId });
    res.json(materials);
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'FETCH_ERROR',
        message: error.message
      }
    });
  }
};

exports.deleteMaterial = async (req, res) => {
  try {
    const { materialId } = req.params;
    await Material.findOneAndDelete({ materialId });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'DELETE_ERROR',
        message: error.message
      }
    });
  }
};

