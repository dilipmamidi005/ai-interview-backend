import { AnalyzeResult } from '../types';
import { analyzeTranscript } from '../utils/analyzeUtils';

export function analyzeRecording(transcript: string): AnalyzeResult {
    const score = calculateScore(transcript);
    const feedback = generateFeedback(score);
    const mistakes = identifyMistakes(transcript);
    const recommendations = generateRecommendations(mistakes);

    return {
        score,
        feedback,
        mistakes,
        recommendations
    };
}

function calculateScore(transcript: string): number {
    const words = transcript.split(/\s+/).filter(Boolean).length;
    const fillerWords = (transcript.match(/\b(um|uh|like|you know)\b/gi) || []).length;

    let score = Math.min(100, Math.max(0, 70 + (words - 20) * 0.5 - fillerWords * 3));
    return Math.round(score);
}

function generateFeedback(score: number): string {
    if (score >= 85) {
        return "Excellent response — clear, structured, and confident.";
    } else if (score >= 70) {
        return "Good response overall. Reduce filler words for greater impact.";
    } else {
        return "Work on clarity and structure. Use the STAR method.";
    }
}

function identifyMistakes(transcript: string): string[] {
    const mistakes = [];
    const fillerMatches = (transcript.match(/\b(um|uh|like|you know)\b/gi) || []).length;

    if (fillerMatches > 5) {
        mistakes.push("Used many filler words (um, uh, like).");
    } else if (fillerMatches > 0) {
        mistakes.push(`Used ${fillerMatches} filler words.`);
    } else {
        mistakes.push("Minimal filler words detected.");
    }

    const words = transcript.split(/\s+/).filter(Boolean).length;
    if (words < 25) {
        mistakes.push("Answer was quite short; add a concrete example.");
    }

    return mistakes;
}

function generateRecommendations(mistakes: string[]): string[] {
    const recommendations = [];

    if (mistakes.includes("Used many filler words (um, uh, like).")) {
        recommendations.push("Practice pausing instead of filler words.");
    }

    if (mistakes.includes("Answer was quite short; add a concrete example.")) {
        recommendations.push("Use one short STAR story to support your answer.");
    }

    return recommendations;
}