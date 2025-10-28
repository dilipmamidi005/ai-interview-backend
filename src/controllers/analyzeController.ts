import { Request, Response } from 'express';
import { analyzeRecording } from '../services/analyzer';
import { uploadFile } from '../middleware/upload';

export class AnalyzeController {
  public async analyze(req: Request, res: Response): Promise<Response> {
    try {
      const { transcript, question } = req.body;
      const recording = req.file;

      if (!transcript || !recording) {
        return res.status(400).json({ message: 'Transcript and recording are required.' });
      }

      const analysisResult = await analyzeRecording(transcript, recording);
      return res.status(200).json(analysisResult);
    } catch (error) {
      console.error('Error analyzing recording:', error);
      return res.status(500).json({ message: 'Internal server error.' });
    }
  }
}