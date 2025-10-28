import { Request, Response, NextFunction } from 'express';
import multer from 'multer';
import path from 'path';

// Configure storage for uploaded files
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`);
  }
});

// Initialize multer with the defined storage
const upload = multer({ storage });

// Middleware to handle file uploads
export const uploadMiddleware = (req: Request, res: Response, next: NextFunction) => {
  upload.single('recording')(req, res, (err) => {
    if (err) {
      return res.status(400).json({ error: 'File upload failed.' });
    }
    next();
  });
};