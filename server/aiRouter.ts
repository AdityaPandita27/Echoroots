import { GoogleGenAI } from '@google/genai';
import { validateAndSanitizeEchoRequest, sanitizeHistory, EchoRequestBody } from './sanitizer';
import dotenv from 'dotenv';

dotenv.config();

export type RequestIntent = 'TRAVEL_PLANNING' | 'GENERAL';

export interface EchoRouterResponse {
  statusCode: number;
  data: {
    text: string;
    monumentSuggestion?: string;
    intent?: RequestIntent;
    provider?: string;
  };
}

/**
 * Determines whether a prompt requires Travel Planning capability or General Chat
 */
export function determineIntent(prompt: string): RequestIntent {
  const lower = prompt.toLowerCase().trim();

  // Exclude general heritage/history question formats even if they mention travel terms
  const generalPatterns = [
    /^(what|when|who|why|where|how)\s+is\s+the\s+best\s+time\s+to\s+visit/i,
    /^(what|when)\s+is\s+the\s+best\s+(season|month|time)\b/i,
    /^(who|when|why|what|where)\s+(built|constructed|designed|created|founded|was|is|are|were)\b/i,
    /^tell\s+me\s+about\b/i,
    /^what\s+is\s+the\s+history\b/i,
    /^why\s+is\b/i,
    /^how\s+to\s+reach\b/i
  ];

  for (const pattern of generalPatterns) {
    if (pattern.test(lower)) {
      return 'GENERAL';
    }
  }

  // Travel planning trigger patterns
  const travelPlanningPatterns = [
    /\b(plan|planning)\b.*\b(trip|itinerary|tour|vacation|travel|budget)\b/i,
    /\b(make|create|generate|build)\b.*\b(itinerary|travel plan|day.*trip|daily timetable)\b/i,
    /\b\d+[- ]?day\b.*\b(trip|itinerary|tour|plan|visit|budget)\b/i,
    /\b(itinerary|travel plan)\s+(for|to)\b/i,
    /\b(budget trip|family trip|solo trip|road trip)\b/i
  ];

  for (const pattern of travelPlanningPatterns) {
    if (pattern.test(lower)) {
      return 'TRAVEL_PLANNING';
    }
  }

  return 'GENERAL';
}

/**
 * Handles General Chat queries via local or remote Ollama endpoint
 */
async function handleOllamaChat(
  prompt: string,
  history: ReturnType<typeof sanitizeHistory>,
  language: string
): Promise<string> {
  const rawHost = process.env.OLLAMA_HOST || 'http://127.0.0.1:11434';
  const ollamaHost = rawHost.replace(/\/+$/, '');
  const ollamaModel = process.env.OLLAMA_MODEL || 'llama3.2';
  const apiKey = process.env.OLLAMA_API_KEY ? process.env.OLLAMA_API_KEY.trim() : '';

  const systemInstruction = `You are Echo, the intelligent AI heritage guide for EchoRoots ("Travel Deeper. Discover Roots."). You specialize in Indian history, monuments, architecture, culture, weather, local foods, and heritage stories. Keep your responses engaging, culturally rich, helpful, and concise. Respond in language code: ${language || 'en'}.`;

  let historyTranscript = '';
  if (Array.isArray(history) && history.length > 0) {
    historyTranscript = history.map((item) => `${item.sender === 'user' ? 'User' : 'Echo'}: ${item.text}`).join('\n') + '\n\n';
  }

  const formattedPrompt = `${systemInstruction}\n\n${historyTranscript}User Question: ${prompt}`;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000); // 12-second timeout

  const headers: Record<string, string> = {
    'Content-Type': 'application/json'
  };

  if (apiKey) {
    headers['Authorization'] = `Bearer ${apiKey}`;
  }

  try {
    const res = await fetch(`${ollamaHost}/api/generate`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        model: ollamaModel,
        prompt: formattedPrompt,
        stream: false
      }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      if (data && typeof data.response === 'string' && data.response.trim()) {
        return data.response.trim();
      }
    }
  } catch (err: any) {
    clearTimeout(timeoutId);
    console.warn('[AI ROUTER] Ollama provider call offline/unreachable:', err?.message || err);
  }

  // Graceful fallback response when Ollama is unavailable
  return `Namaste! I am Echo, your Indian heritage companion. You asked: "${prompt}". I am here to share stories of India's 34+ iconic monuments, royal dynasties, architecture, and cultural traditions!`;
}

/**
 * Handles Travel Planning queries via Google Gemini API
 */
async function handleGeminiTravelPlanning(
  prompt: string,
  history: ReturnType<typeof sanitizeHistory>,
  language: string
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY || '';

  if (!apiKey) {
    return `Echo's Gemini travel planner is currently offline (API key not configured). Please check back soon or explore our 34+ heritage site guides!`;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });

    const systemInstruction = `You are Echo, the expert AI travel planner for EchoRoots ("Travel Deeper. Discover Roots."). You specialize in crafting detailed, personalized travel itineraries across India. Include daily timetables, recommended monuments, local travel tips, cultural highlights, and budget estimates. Keep responses engaging and structured. Respond in language code: ${language || 'en'}.`;

    const contents = [
      ...history.map((item) => ({
        role: item.sender === 'user' ? 'user' : 'model',
        parts: [{ text: item.text }]
      })),
      {
        role: 'user',
        parts: [{ text: prompt }]
      }
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents,
      config: {
        systemInstruction,
        temperature: 0.7
      }
    });

    return response.text || 'I have crafted a heritage travel route for your journey. How else can I refine your itinerary?';
  } catch (err: any) {
    const errMsg = err?.message || String(err);
    const isRateLimit = err?.status === 429 || errMsg.includes('429') || errMsg.includes('RESOURCE_EXHAUSTED');

    if (isRateLimit) {
      console.warn('[AI ROUTER] Gemini 429 Rate Limit encountered during travel planning request.');
      return `Echo's travel planning service is experiencing exceptionally high demand right now. Please wait a moment before requesting another detailed itinerary!`;
    }

    console.error('[AI ROUTER] Gemini travel planning error:', errMsg);
    return `Echo encountered a momentary disturbance in time while planning your trip. Please try requesting your itinerary again!`;
  }
}

/**
 * Main AI Router Handler for /api/echo
 */
export async function processEchoRequest(body: EchoRequestBody): Promise<EchoRouterResponse> {
  // Step 1: Validate and sanitize prompt
  const sanitization = validateAndSanitizeEchoRequest(body);
  if (!sanitization.isValid) {
    return {
      statusCode: sanitization.statusCode || 400,
      data: {
        text: sanitization.errorMessage || 'Invalid request format.'
      }
    };
  }

  const prompt = sanitization.sanitizedPrompt;
  const history = sanitizeHistory(body.history);
  const language = typeof body.language === 'string' ? body.language : 'en';

  // Step 2: Determine Intent
  const intent = determineIntent(prompt);

  // Step 3: Route to appropriate AI provider
  let replyText = '';
  let provider = '';

  if (intent === 'TRAVEL_PLANNING') {
    provider = 'gemini';
    replyText = await handleGeminiTravelPlanning(prompt, history, language);
  } else {
    provider = 'ollama';
    replyText = await handleOllamaChat(prompt, history, language);
  }

  return {
    statusCode: 200,
    data: {
      text: replyText,
      intent,
      provider
    }
  };
}
