import { Monument } from '../types';
import { MONUMENTS_DATABASE } from '../data/monumentsData';

export interface ScanResult {
  identified: boolean;
  monument?: Monument;
  confidencePct: number;
  aiNotes: string;
}

export const CONFIDENCE_THRESHOLD = 0.75; // 75% minimum threshold for acceptance

export async function scanMonumentImage(base64Image: string): Promise<ScanResult> {
  console.log('[SCAN DEBUG] Calling /api/scan with base64 length:', base64Image ? base64Image.length : 0);
  try {
    const res = await fetch('/api/scan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageBase64: base64Image })
    });

    if (res.ok) {
      const data = await res.json();
      console.log('[SCAN DEBUG] Gemini raw response:', JSON.stringify(data));

      if (data) {
        let confidence = 0.0;
        if (typeof data.confidence === 'number') {
          confidence = data.confidence;
        } else if (typeof data.confidencePct === 'number') {
          confidence = data.confidencePct > 1 ? data.confidencePct / 100 : data.confidencePct;
        }

        const confPct = Math.round(confidence * 100);
        const candidateId = typeof data.monumentId === 'string' ? data.monumentId.trim() : 'UNKNOWN';

        console.log('[SCAN DEBUG] Parsed Gemini monumentId:', candidateId);
        console.log('[SCAN DEBUG] Parsed Gemini confidence:', confidence.toFixed(2), `(${confPct}%)`);

        // Check if candidate ID exists in MONUMENTS_DATABASE
        const found = (candidateId !== 'UNKNOWN' && candidateId !== '')
          ? MONUMENTS_DATABASE.find((m) => m.id === candidateId)
          : undefined;

        console.log('[SCAN DEBUG] Database validation:', found ? `MATCH (${found.name})` : 'NO MATCH IN DATABASE');

        // Check acceptance criteria: MUST have valid database entry AND confidence >= 0.75
        const isAccepted = Boolean(found && confidence >= CONFIDENCE_THRESHOLD);
        console.log('[SCAN DEBUG] Final scan result:', isAccepted ? `ACCEPTED (${found?.name})` : 'REJECTED → UNKNOWN');

        if (isAccepted && found) {
          return {
            identified: true,
            monument: found,
            confidencePct: confPct,
            aiNotes: data.aiNotes || `Echo Vision recognized ${found.name} based on architectural features.`
          };
        } else {
          return {
            identified: false,
            confidencePct: confPct,
            aiNotes: data.aiNotes || 'Visual features could not be matched to a known monument with high confidence.'
          };
        }
      }
    }
  } catch (err) {
    console.warn('[SCAN DEBUG] API scan fetch error:', err);
  }

  console.log('[SCAN DEBUG] Gemini raw response: ERROR/OFFLINE');
  console.log('[SCAN DEBUG] Parsed Gemini monumentId: UNKNOWN');
  console.log('[SCAN DEBUG] Parsed Gemini confidence: 0.00 (0%)');
  console.log('[SCAN DEBUG] Database validation: NONE');
  console.log('[SCAN DEBUG] Final scan result: REJECTED → UNKNOWN');

  return {
    identified: false,
    confidencePct: 0,
    aiNotes: 'Recognition service could not be reached or provided invalid output.'
  };
}
