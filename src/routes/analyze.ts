import express from 'express';
import { AnalyzeController } from '../controllers/analyzeController';
import upload from '../middleware/upload';

const router = express.Router();
const analyzeController = new AnalyzeController();

router.post('/analyze', upload.single('recording'), analyzeController.analyzeRecording);

export default router;