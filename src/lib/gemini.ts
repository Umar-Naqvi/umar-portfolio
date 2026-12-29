'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';
import { AI_MODEL_CONFIG } from '@/lib/data';

const apiKey = process.env.GEMINI_API_KEY || process.env.NEXT_PUBLIC_GEMINI_API_KEY || '';
const modelId = (process.env.GEMINI_MODEL?.trim() || AI_MODEL_CONFIG.id).replace(/^models\//, '');

export function getGeminiModel() {
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not set');
  }
  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI.getGenerativeModel({ model: modelId });
}
