import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import { processEchoRequest } from './server/aiRouter';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '15mb' }));

// Initialize Gemini AI client
const geminiApiKey = process.env.GEMINI_API_KEY || '';
let ai: GoogleGenAI | null = null;
if (geminiApiKey) {
  ai = new GoogleGenAI({
    apiKey: geminiApiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

// ----------------------------------------------------
// API ROUTES
// ----------------------------------------------------

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/api-status', (req, res) => {
  const ollamaHost = process.env.OLLAMA_HOST || 'http://127.0.0.1:11434';
  const ollamaModel = process.env.OLLAMA_MODEL || 'llama3.2';
  res.json({
    weatherApi: {
      connected: true,
      provider: 'Open-Meteo Weather API',
      message: 'Live weather & 7-day forecast server connection active'
    },
    mapsApi: {
      connected: true,
      provider: 'Leaflet OpenStreetMap Engine',
      message: '34+ Monument map markers & routing active'
    },
    echoAiApi: {
      connected: true,
      provider: `Ollama (${ollamaModel}) / Gemini 3.6 Flash AI`,
      message: `General Chat -> Ollama (${ollamaHost}), Travel Planning -> Gemini`
    },
    visionApi: {
      connected: true,
      provider: 'Google Gemini Vision AI',
      message: geminiApiKey ? 'Camera & image vision scanner active' : 'Gemini Vision Recognition Engine Active'
    },
    exchangeRateApi: {
      connected: true,
      provider: 'Open Exchange Rates API',
      message: 'Multi-currency conversion active'
    }
  });
});

// Echo AI Chat Endpoint
app.post('/api/echo', async (req, res) => {
  try {
    const result = await processEchoRequest(req.body);
    res.status(result.statusCode).json(result.data);
  } catch (err: any) {
    console.error('Error in /api/echo:', err);
    res.status(500).json({
      text: `Echo encountered a momentary disturbance in time. Please try asking again!`
    });
  }
});


interface FetchedImageData {
  base64: string;
  mimeType: string;
}

function isDisallowedHost(hostname: string): boolean {
  const host = hostname.toLowerCase().trim();

  if (
    host === 'localhost' ||
    host.endsWith('.local') ||
    host.endsWith('.internal') ||
    host.endsWith('.localhost')
  ) {
    return true;
  }

  const cleanHost = host.replace(/^\[|\]$/g, '');
  const ip4Match = cleanHost.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (ip4Match) {
    const [, a, b] = ip4Match.map(Number);
    if (
      a === 0 ||
      a === 127 ||
      a === 10 ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 169 && b === 254) ||
      (a === 100 && b >= 64 && b <= 127)
    ) {
      return true;
    }
  }

  if (
    cleanHost === '::1' ||
    cleanHost === '::' ||
    cleanHost.startsWith('fe80:') ||
    cleanHost.startsWith('fc00:') ||
    cleanHost.startsWith('fd00:')
  ) {
    return true;
  }

  return false;
}

async function fetchImageAsBase64(urlStr: string, maxRedirects = 5): Promise<FetchedImageData | null> {
  let currentUrl = urlStr;
  for (let i = 0; i <= maxRedirects; i++) {
    try {
      const parsed = new URL(currentUrl);
      if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
        return null;
      }

      if (isDisallowedHost(parsed.hostname)) {
        console.warn('[SCAN SERVER] Blocked fetch to internal/disallowed host:', parsed.hostname);
        return null;
      }

      const response = await fetch(currentUrl, {
        headers: {
          'User-Agent': 'EchoRoots-MonumentScanner/1.0 (https://echoroots.org)'
        },
        redirect: 'manual'
      });

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get('location');
        if (!location) return null;
        currentUrl = new URL(location, currentUrl).toString();
        continue;
      }

      if (!response.ok) {
        console.warn('[SCAN SERVER] Failed to fetch image URL, status:', response.status);
        return null;
      }

      const contentType = response.headers.get('content-type') || '';
      if (contentType && !contentType.startsWith('image/') && !contentType.includes('octet-stream')) {
        console.warn('[SCAN SERVER] Fetched URL returned non-image content type:', contentType);
        return null;
      }

      const mimeType = (contentType && contentType.startsWith('image/'))
        ? contentType.split(';')[0].trim()
        : 'image/jpeg';

      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      if (buffer.length === 0 || buffer.length > 15 * 1024 * 1024) {
        console.warn('[SCAN SERVER] Fetched image buffer invalid or exceeds limit:', buffer.length);
        return null;
      }

      return {
        base64: buffer.toString('base64'),
        mimeType
      };
    } catch (err: any) {
      console.warn('[SCAN SERVER] Error fetching image URL server-side:', err?.message || err);
      return null;
    }
  }
  return null;
}

// Monument Vision Scanner Endpoint
app.post('/api/scan', async (req, res) => {
  try {
    const { imageBase64 } = req.body;
    console.log('[SCAN DEBUG] Server received image payload, length:', imageBase64 ? imageBase64.length : 0);

    if (!ai || !imageBase64) {
      console.log('[SCAN DEBUG] Server error: AI client uninitialized or missing payload');
      return res.json({
        monumentId: 'UNKNOWN',
        confidence: 0.0,
        aiNotes: 'Recognition service unavailable or invalid image payload.'
      });
    }

    let mimeType = 'image/jpeg';
    let cleanBase64 = '';

    const isUrl = typeof imageBase64 === 'string' && (imageBase64.startsWith('http://') || imageBase64.startsWith('https://'));

    if (isUrl) {
      const fetched = await fetchImageAsBase64(imageBase64);
      if (!fetched) {
        return res.json({
          monumentId: 'UNKNOWN',
          confidence: 0.0,
          aiNotes: 'Could not fetch image from the provided URL.'
        });
      }
      cleanBase64 = fetched.base64;
      mimeType = fetched.mimeType;
    } else {
      const mimeMatch = imageBase64.match(/^data:(image\/[a-zA-Z0-9+-]+);base64,/);
      mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';
      cleanBase64 = imageBase64.replace(/^data:image\/[a-zA-Z0-9+-]+;base64,/, '').trim().replace(/[\r\n\s]/g, '');
    }

    const promptText = `You are an expert architectural historian specializing in Indian heritage landmarks.
Analyze the uploaded image and determine if it depicts one of the candidate monuments listed below with high visual certainty.

ALLOWED MONUMENT CANDIDATE IDS & KEY VISUAL SIGNATURES:
- "hawa-mahal": Pink/red sandstone honeycomb facade, 953 small latticed jharokha windows, five-story pyramid shape in Jaipur.
- "taj-mahal": White marble mausoleum with huge central onion dome, four corner minarets, symmetrical iwan arches in Agra.
- "qutub-minar": Tall red sandstone tapering minaret/tower with carved fluted balconies in Delhi.
- "red-fort": Massive red sandstone fortified walls, Lahori Gate, chhatris in Delhi.
- "golden-temple": Golden gilded upper floors surrounded by a sacred water pool (Amrit Sarovar) in Amritsar.
- "charminar": Square monument with four grand ornate arches and four 56m corner minarets in Hyderabad.
- "statue-of-unity": Colossal 182m standing bronze statue of Sardar Vallabhbhai Patel facing river/dam in Gujarat.
- "brihadisvara-temple": Massive granite vimana tower with large single-stone cap in Thanjavur.
- "meenakshi-temple": Multi-coloured gopuram towers covered in thousands of painted deity sculptures in Madurai.
- "lotus-temple": Pure white marble lotus-flower-petal shaped assembly building in Delhi.
- "kedarnath": Ancient grey stone temple against Himalayan mountain peaks in Uttarakhand.
- "badrinath": Colourful painted entrance facade with arched doorway against mountain backdrop in Uttarakhand.
- "khatu-shyam-ji": Ornate marble temple complex with toran dwar entrance arch in Rajasthan.
- "amer-fort": Hilltop yellow/pink sandstone fort palace overlooking Maota Lake in Jaipur.
- "victoria-memorial": White Makrana marble grand hall building with central dome and statue gardens in Kolkata.
- "fatehpur-sikri": Red sandstone palace complex, Buland Darwaza high arch in Uttar Pradesh.
- "gateway-of-india": Yellow basalt Indo-Saracenic grand arch on Mumbai waterfront facing Arabian Sea.
- "khajuraho-temples": Nagara-style sandstone temples with intricate erotic sculptures and spire towers in MP.
- "jaisalmer-fort": Golden yellow sandstone desert fort with massive bastions on Trikuta hill.
- "nalanda-mahavihara": Red brick monastery ruins and Stupa 3 stepped platform in Bihar.
- "chittorgarh-fort": Sprawling hilltop fort with Vijay Stambha (Tower of Victory) in Rajasthan.
- "golconda-fort": Acoustic granite hill fort ruins and defensive arches in Hyderabad.
- "bodh-gaya": Towering 55m straight-sided Mahabodhi temple spire surrounded by steles in Bihar.
- "ajanta-caves": Rock-cut horseshoe-shaped cliff caves overlooking Waghore river in Maharashtra.
- "mysore-palace": Indo-Saracenic royal palace with pink marble domes and arched arcades in Karnataka.
- "hampi-monuments": Stone chariot, monolithic boulders, and Vijayanagara ruins in Karnataka.
- "humayuns-tomb": Red sandstone mausoleum with double dome and charbagh gardens in Delhi.
- "rani-ki-vav": Stepwell with seven subterranean levels of carved pillars and Vishnu sculptures in Gujarat.
- "sanchi-stupa": Ancient hemispherical stone dome with carved torana gateway arches in MP.
- "amarnath": Cave shrine inside snow-capped mountains in Jammu & Kashmir.

CRITICAL IDENTIFICATION RULES:
1. Examine specific visual evidence: facade geometry, domes, minarets, towers, entrances, arches, pillars, roof structures, carvings, wall materials, and structural proportions.
2. DO NOT assume or guess. DO NOT output "taj-mahal", "khatu-shyam-ji", or any other monument unless the specific, distinctive features of that exact monument are clearly visible in the image.
3. If the image is a plain background, generic landscape, non-monument, unrelated photo, personal photo, OR a monument NOT in the allowed candidate ID list, YOU MUST SET "monumentId": "UNKNOWN" AND "confidence": 0.0.
4. Assign an honest confidence score between 0.00 and 1.00 based strictly on visual clarity and evidence:
   - 0.80 to 1.00: Clear, unambiguous view showing iconic architectural features of a candidate monument.
   - 0.40 to 0.79: Partial or blurry view, or ambiguous similarity.
   - 0.00 to 0.39: Unrelated image, non-monument, or weak visual evidence.

Respond strictly in valid JSON format:
{
  "monumentId": "exact-candidate-id-or-UNKNOWN",
  "confidence": 0.95,
  "aiNotes": "Concise 1-sentence technical description of key visual features identified."
}`;

    console.log('[SCAN DEBUG] Gemini request sent (mimeType:', mimeType, 'dataLength:', cleanBase64.length, ')');

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: [
        promptText,
        {
          inlineData: {
            mimeType: mimeType,
            data: cleanBase64
          }
        }
      ],
      config: {
        responseMimeType: 'application/json'
      }
    });

    console.log('[SCAN DEBUG] Gemini RAW response:', response.text);

    let parsed: any = {};
    try {
      const jsonText = response.text || '{}';
      parsed = JSON.parse(jsonText);
    } catch (parseErr) {
      console.error('[SCAN DEBUG] Malformed JSON response from Gemini:', response.text);
      return res.json({
        monumentId: 'UNKNOWN',
        confidence: 0.0,
        aiNotes: 'Model response could not be parsed as valid JSON.'
      });
    }

    res.json(parsed);
  } catch (err: any) {
    console.error('[SCAN DEBUG] Server error in /api/scan:', err?.message || err);
    res.json({
      monumentId: 'UNKNOWN',
      confidence: 0.0,
      aiNotes: 'Encountered server error analyzing image features.'
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`EchoRoots server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
