import { ChatMessage } from '../types';
import { MONUMENTS_DATABASE } from '../data/monumentsData';

export async function sendQueryToEcho(
  userText: string,
  history: ChatMessage[],
  language: string = 'en'
): Promise<ChatMessage> {
  try {
    const res = await fetch('/api/echo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: userText, history, language })
    });

    const data = await res.json().catch(() => null);

    if (data && typeof data.text === 'string' && data.text) {
      return {
        id: 'echo-' + Date.now(),
        sender: 'echo',
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        monumentSuggestion: data.monumentSuggestion
      };
    }
  } catch (err) {
    console.warn('Echo AI server call fallback:', err);
  }

  // Smart local heritage AI fallback
  const lower = userText.toLowerCase();
  let responseText = "Welcome to EchoGuide! As your heritage guide, I am connected with India's monuments, weather, maps, and itinerary planners. ";
  let matchedMonumentId: string | undefined = undefined;

  const matched = MONUMENTS_DATABASE.find(
    (m) =>
      lower.includes(m.name.toLowerCase()) ||
      lower.includes(m.location.toLowerCase()) ||
      lower.includes(m.state.toLowerCase())
  );

  if (matched) {
    matchedMonumentId = matched.id;
    responseText = `${matched.name} in ${matched.location} is a ${matched.era} masterwork built by ${matched.builder || 'royal patrons'}. ${matched.shortDescription} \n\nKey Highlights:\n• Architecture: ${matched.architectureDetails.slice(0, 150)}...\n• Best Months: ${matched.bestMonthsToVisit.join(', ')}\n• Why Famous: ${matched.whyFamous}`;
  } else if (lower.includes('weather')) {
    responseText = 'I can fetch live weather for any monument or Indian state! Try selecting a state or viewing a monument card to see live temperature and 7-day forecast.';
  } else if (lower.includes('plan') || lower.includes('itinerary') || lower.includes('budget') || lower.includes('days')) {
    responseText = 'I can generate a complete 7-day customized itinerary with daily timetables, weather forecasts, and currency-converted budget breakdowns. Use the "Plan My Journey" button in the sidebar to get started!';
  } else if (lower.includes('rajasthan')) {
    responseText = 'Rajasthan is the land of kings! Famous monuments include Hawa Mahal and Amer Fort in Jaipur, Jaisalmer Golden Fort in the Thar Desert, and Chittorgarh Fort. Best months to visit are October through March.';
  } else {
    responseText += `Ask me about specific monuments like Taj Mahal, Qutub Minar, Hawa Mahal, Sanchi Stupa, or Konark. Or ask me to plan a 7-day trip to Delhi, Agra, and Jaipur!`;
  }

  return {
    id: 'echo-' + Date.now(),
    sender: 'echo',
    text: responseText,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    monumentSuggestion: matchedMonumentId
  };
}
