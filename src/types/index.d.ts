// This file defines TypeScript types and interfaces used throughout the application, ensuring type safety.

export interface AnalyzeRequest {
    recording: Express.Multer.File; // The uploaded recording file
    transcript: string; // The transcribed text from the recording
    question: string; // The interview question asked
}

export interface AnalyzeResponse {
    score: number; // The score based on the analysis
    feedback: string; // Feedback based on the analysis
    mistakes: string[]; // List of mistakes identified in the response
    recommendations: string[]; // Recommendations for improvement
}