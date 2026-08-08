export interface SanitizationResult {
  isValid: boolean;
  sanitizedPrompt: string;
  errorMessage?: string;
  statusCode?: number;
}

export interface EchoMessage {
  id?: string;
  sender?: string;
  text?: string;
  timestamp?: string;
  monumentSuggestion?: string;
}

export interface EchoRequestBody {
  prompt?: unknown;
  history?: unknown;
  language?: unknown;
}

const MAX_PROMPT_LENGTH = 2000;
const MAX_HISTORY_ITEMS = 20;
const MAX_HISTORY_MSG_LENGTH = 2000;

// Injection patterns targeting instruction overrides
const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior|above|system)\s+(instructions|prompts|rules|directives)/i,
  /override\s+(system|safety|previous)\s+(instructions|prompts|rules)/i,
  /you\s+are\s+now\s+in\s+(dan|jailbreak|unrestricted|god)\s+mode/i,
  /system\s*:\s*ignore/i,
  /forget\s+(all\s+)?(your\s+)?(instructions|rules|constraints)/i,
  /disregard\s+(the\s+)?(system\s+)?(prompt|rules)/i
];

/**
  Normalizes control characters and strips dangerous invisible characters
 */
function normalizeText(text: string): string {
  // Remove control characters except standard whitespace (\n, \r, \t)
  return text.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F]/g, '').trim();
}

/**
 * Validates and sanitizes incoming request body for /api/echo
 */
export function validateAndSanitizeEchoRequest(body: EchoRequestBody): SanitizationResult {
  if (!body || typeof body !== 'object') {
    return {
      isValid: false,
      sanitizedPrompt: '',
      errorMessage: 'Invalid request body format.',
      statusCode: 400
    };
  }

  const { prompt } = body;

  if (typeof prompt !== 'string') {
    return {
      isValid: false,
      sanitizedPrompt: '',
      errorMessage: 'Prompt must be a non-empty string.',
      statusCode: 400
    };
  }

  const cleanedPrompt = normalizeText(prompt);

  if (!cleanedPrompt || cleanedPrompt.length === 0) {
    return {
      isValid: false,
      sanitizedPrompt: '',
      errorMessage: 'Prompt cannot be empty.',
      statusCode: 400
    };
  }

  if (cleanedPrompt.length > MAX_PROMPT_LENGTH) {
    return {
      isValid: false,
      sanitizedPrompt: '',
      errorMessage: `Prompt exceeds maximum allowed length of ${MAX_PROMPT_LENGTH} characters.`,
      statusCode: 400
    };
  }

  // Check for prompt injection patterns
  for (const pattern of INJECTION_PATTERNS) {
    if (pattern.test(cleanedPrompt)) {
      return {
        isValid: false,
        sanitizedPrompt: '',
        errorMessage: 'Request contains restricted instruction phrases or unsupported format.',
        statusCode: 400
      };
    }
  }

  return {
    isValid: true,
    sanitizedPrompt: cleanedPrompt
  };
}

/**
 * Validates and sanitizes chat history array
 */
export function sanitizeHistory(history: unknown): EchoMessage[] {
  if (!Array.isArray(history)) {
    return [];
  }

  const slicedHistory = history.slice(-MAX_HISTORY_ITEMS);
  const cleanHistory: EchoMessage[] = [];

  for (const item of slicedHistory) {
    if (item && typeof item === 'object') {
      const msg = item as Record<string, unknown>;
      const text = typeof msg.text === 'string' ? normalizeText(msg.text).slice(0, MAX_HISTORY_MSG_LENGTH) : '';
      const sender = msg.sender === 'user' ? 'user' : 'echo';

      if (text) {
        cleanHistory.push({
          sender,
          text
        });
      }
    }
  }

  return cleanHistory;
}
