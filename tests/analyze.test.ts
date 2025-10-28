import express from 'express';
import { analyzeRecording } from './services/analyzer'; // Or remove and use local declared function below

const app = express();
app.use(express.json());

app.post('/analyze', async (req, res) => {
  const { transcript, question } = req.body || {};
  if (!transcript) {
    return res.status(400).json({ error: 'Transcript is required.' });
  }

  try {
    const result = await analyzeRecording({ transcript, question });
    return res.json(result);
  } catch (err) {
    console.error('analyze error', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
});

// Uncomment below to start the server directly
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

export default app;

// If you aren't using a separate file for the analyzer, declare it here:
export async function analyzeRecording(opts: { transcript: string; question?: string }) {
  const { transcript = '' } = opts;
  const fillerMatches = (transcript.match(/\b(um|uh|like|you know)\b/gi) || []).length;
  const words = transcript.trim().split(/\s+/).filter(Boolean).length;
  const score = Math.min(
    95, 
    Math.max(55, Math.round(70 + (words - 20) * 0.6 - fillerMatches * 3))
  );

  const feedback =
    score >= 85
      ? 'Excellent response — clear, structured, and confident.'
      : score >= 70
        ? 'Good response overall. Reduce filler words and tighten examples.'
        : 'Work on clarity and structure. Use the STAR method and pause instead of fillers.';

  const mistakes: string[] = [];
  const recommendations: string[] = [];

  if (fillerMatches > 5) {
    mistakes.push('Used many filler words (um, uh, like).');
    recommendations.push('Practice pausing instead of filler words.');
  } else if (fillerMatches > 0) {
    mistakes.push(`Used ${fillerMatches} filler words.`);
    recommendations.push('Record and count fillers; aim to reduce them by half next session.');
  } else {
    mistakes.push('Minimal filler words detected.');
  }

  if (words < 25) {
    mistakes.push('Answer was quite short; add a concrete example.');
    recommendations.push('Use one short STAR story to support your answer.');
  } else {
    recommendations.push('Good length — keep stories concise but complete.');
  }

  return { score, feedback, mistakes, recommendations };
}
