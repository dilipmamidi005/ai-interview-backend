import dotenv from 'dotenv';

dotenv.config();

const config = {
  port: process.env.PORT || 3000,
  uploadPath: process.env.UPLOAD_PATH || 'uploads/',
  aiAnalyzeEndpoint: process.env.AI_ANALYZE_ENDPOINT || '',
};

export default config;