const express = require('express');
const router = express.Router();
const multer = require('multer');
const materialController = require('../controllers/materialController');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB
  }
});

// Upload material
router.post('/upload', upload.single('file'), materialController.uploadMaterial);

// Get course materials
router.get('/:courseId', materialController.getMaterials);

// Delete material
router.delete('/:materialId', materialController.deleteMaterial);

module.exports = router;

