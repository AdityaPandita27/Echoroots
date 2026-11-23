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
 * Helper to execute Groq chat completions
 */
async function callGroqChatCompletions(
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>,
  temperature: number = 0.7
): Promise<string> {
  const apiKey = process.env.GROQ_API_KEY ? process.env.GROQ_API_KEY.trim() : '';
  const model = 'openai/gpt-oss-20b';
  const endpoint = 'https://api.groq.com/openai/v1/chat/completions';

  if (!apiKey) {
    console.warn('[AI ROUTER] Groq API key not configured.');
    return `Echo's AI heritage service is currently offline (API key not configured). Please check back soon or explore our 34+ heritage site guides!`;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000); // 30-second timeout

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        messages,
        temperature
      }),
      signal: controller.signal
    });

    const responseText = await res.text();

    if (!res.ok) {
      const truncatedBody = responseText.slice(0, 1500);
      console.error(
        `[AI ROUTER] Groq request failed: status=${res.status}, statusText="${res.statusText}", model="${model}", body="${truncatedBody}"`
      );

      if (res.status === 401) {
        return `Echo's AI service encountered an authentication issue (invalid API key). Please verify the server configuration.`;
      }
      if (res.status === 429) {
        return `Echo's AI service is experiencing exceptionally high demand right now. Please wait a moment before trying again!`;
      }
      if (res.status >= 500) {
        return `Echo's AI service provider is currently unavailable. Please try asking again in a few moments!`;
      }
      return `Echo encountered an issue communicating with the AI service (HTTP ${res.status}). Please try again shortly!`;
    }

    let data: any;
    try {
      data = JSON.parse(responseText);
    } catch (parseErr: any) {
      console.error(
        `[AI ROUTER] Groq invalid JSON response for model "${model}":`,
        parseErr?.message || parseErr,
        `Body snippet: "${responseText.slice(0, 1500)}"`
      );
      return `Echo received an unreadable response from the AI service. Please try asking again!`;
    }

    const content = data?.choices?.[0]?.message?.content;
    if (typeof content === 'string' && content.trim()) {
      return content.trim();
    }

    console.warn(`[AI ROUTER] Groq returned empty or unexpected response for model "${model}":`, data);
    return `Echo received an empty response from the AI service. Please try rephrasing your question!`;
  } catch (err: any) {
    if (err?.name === 'AbortError' || controller.signal.aborted) {
      console.error(`[AI ROUTER] Groq request timed out after 30s for model "${model}"`);
      return `Echo took a bit too long to respond. Please try asking again!`;
    }
    console.error(`[AI ROUTER] Groq network failure for model "${model}":`, err?.message || err);
    return `Echo encountered a network connection error while reaching the AI service. Please check your internet connection and try again!`;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Handles General Chat queries via Groq OpenAI-compatible API
 */
async function handleGroqGeneralChat(
  prompt: string,
  history: ReturnType<typeof sanitizeHistory>,
  language: string
): Promise<string> {
  const systemInstruction = `You are Echo, the intelligent AI heritage guide for EchoRoots ("Travel Deeper. Discover Roots."). You specialize in Indian history, monuments, architecture, culture, weather, local foods, and heritage stories. Keep your responses engaging, culturally rich, helpful, and concise. Respond in language code: ${language || 'en'}.`;

  const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
    { role: 'system', content: systemInstruction }
  ];

  if (Array.isArray(history) && history.length > 0) {
    for (const item of history) {
      messages.push({
        role: item.sender === 'user' ? 'user' : 'assistant',
        content: item.text
      });
    }
  }

  messages.push({
    role: 'user',
    content: prompt
  });

  return await callGroqChatCompletions(messages, 0.7);
}

/**
 * Handles Travel Planning queries via Groq OpenAI-compatible API
 */
async function handleGroqTravelPlanning(
  prompt: string,
  history: ReturnType<typeof sanitizeHistory>,
  language: string
): Promise<string> {
  const systemInstruction = `You are Echo, the expert AI travel planner for EchoRoots ("Travel Deeper. Discover Roots."). You specialize in crafting detailed, personalized travel itineraries across India. Include daily timetables, recommended monuments, local travel tips, cultural highlights, and budget estimates. Keep responses engaging and structured. Respond in language code: ${language || 'en'}.`;

  const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
    { role: 'system', content: systemInstruction }
  ];

  if (Array.isArray(history) && history.length > 0) {
    for (const item of history) {
      messages.push({
        role: item.sender === 'user' ? 'user' : 'assistant',
        content: item.text
      });
    }
  }

  messages.push({
    role: 'user',
    content: prompt
  });

  return await callGroqChatCompletions(messages, 0.7);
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
  const provider = 'groq';

  if (intent === 'TRAVEL_PLANNING') {
    replyText = await handleGroqTravelPlanning(prompt, history, language);
  } else {
    replyText = await handleGroqGeneralChat(prompt, history, language);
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
