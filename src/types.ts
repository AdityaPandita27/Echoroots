export type LanguageCode =
  | 'en'
  | 'hi'
  | 'fr'
  | 'ja'
  | 'es'
  | 'de'
  | 'it'
  | 'pt'
  | 'ko'
  | 'zh'
  | 'ru'
  | 'ar';

export type CurrencyCode =
  | 'INR'
  | 'USD'
  | 'EUR'
  | 'GBP'
  | 'JPY'
  | 'AUD'
  | 'CAD'
  | 'AED'
  | 'CHF'
  | 'SGD';

export interface CurrencyInfo {
  code: CurrencyCode;
  symbol: string;
  name: string;
  flag: string;
  rateToINR: number;
}

export type ViewMode =
  | 'home'
  | 'discover'
  | 'explore_india'
  | 'monuments'
  | 'scan'
  | 'echo_ai'
  | 'plan_journey'
  | 'live_map'
  | 'weather'
  | 'budget'
  | 'saved'
  | 'my_journey'
  | 'quiz'
  | 'living_voices'
  | 'offline_maps'
  | 'settings'
  | 'about';

export interface AppSettings {
  isDarkMode: boolean; // false = Light Glassmorphism Mode, true = Dark Emerald Glass Mode
  brightness: number; // 0.5 to 1.5 (default 1.0)
  tricolorCursorEnabled: boolean; // default true
  audioVolume: number; // 0 to 1 (default 0.8)
  language: LanguageCode;
  currency: CurrencyCode;
  autoPlayIntro: boolean;
}

export interface UserAuthProfile {
  isLoggedIn: boolean;
  name: string;
  email: string;
  avatarUrl?: string;
  badgesEarned: string[];
  travelLevel: string;
}

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface MonumentLocalizedContent {
  name: string;
  location: string;
  state: string;
  era: string;
  builder?: string;
  shortDescription: string;
  description?: string;
  fullHistory: string;
  architectureDetails: string;
  culturalSignificance: string;
  whyFamous: string;
  bestMonthsReason?: string;
  nearbyAttractions?: string[];
  historicalFacts?: string[];
  interestingFacts?: string[];
}

export interface Monument {
  id: string;
  name: string;
  hindiName?: string;
  location: string;
  state: string;
  coordinates: Coordinates;
  era: string;
  builder?: string;
  category: 'Fort' | 'Temple' | 'Tomb' | 'Pillar' | 'Palace' | 'Cave' | 'Monument' | 'Stepwell' | 'Religious' | 'Memorial';
  unesco: boolean;
  builtCentury: string;
  shortDescription: string;
  description?: string;
  fullHistory: string;
  architectureDetails: string;
  culturalSignificance: string;
  whyFamous: string;
  interestingFacts: string[];
  historicalFacts?: string[];
  bestMonthsToVisit: string[];
  bestMonthsReason: string;
  imageUrl: string;
  threeDModelKey: 'taj_mahal' | 'qutub_minar' | 'red_fort' | 'humayun_tomb' | 'lotus_temple' | 'hawa_mahal' | 'amer_fort' | 'statue_unity' | 'konark' | 'brihadisvara' | 'meenakshi' | 'ajanta' | 'sanchi' | 'charminar' | 'mysore_palace' | 'hampi' | 'golden_temple' | 'khatu_shyam' | 'badrinath' | 'kedarnath' | 'amarnath' | 'generic_fort' | 'generic_temple' | 'generic_monument';
  quiz: QuizQuestion[];
  audioStory?: {
    narrator: string;
    narratorRole: string;
    duration: string;
    transcript: string;
  };
  nearbyAttractions: string[];
  avgTicketPriceINR: number;
  translations?: Partial<Record<LanguageCode, MonumentLocalizedContent>>;
}

export interface StateLocalizedContent {
  name: string;
  capital: string;
  region: string;
  tagline: string;
  description: string;
  bestMonths?: string[];
  keyCulture?: string[];
  traditionalFood?: string[];
}

export interface IndianState {
  code: string;
  name: string;
  capital: string;
  region: 'North' | 'South' | 'East' | 'West' | 'Central' | 'Northeast';
  tagline: string;
  description: string;
  bestMonths: string[];
  keyCulture: string[];
  traditionalFood: string[];
  monumentIds: string[];
  bannerImage: string;
  coordinates: Coordinates;
  translations?: Partial<Record<LanguageCode, StateLocalizedContent>>;
}

export interface WeatherData {
  city: string;
  state: string;
  tempC: number;
  feelsLikeC: number;
  condition: string;
  humidityPct: number;
  windSpeedKmh: number;
  sunrise: string;
  sunset: string;
  lastUpdated: string;
  isLive: boolean;
  forecast: {
    day: string;
    tempMaxC: number;
    tempMinC: number;
    condition: string;
    rainChancePct: number;
  }[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'echo';
  text: string;
  timestamp: string;
  monumentSuggestion?: string;
  itinerarySuggestion?: Partial<TripItinerary>;
}

export interface ItineraryDay {
  dayNumber: number;
  title: string;
  activities: {
    time: string;
    location: string;
    monumentId?: string;
    activity: string;
    travelTime: string;
    estimatedCostINR: number;
    tips: string;
  }[];
  dayWeatherSummary: string;
  dayTotalCostINR: number;
}

export interface TripItinerary {
  id: string;
  title: string;
  startingLocation: string;
  destination: string;
  numDays: number;
  numTravelers: number;
  totalBudgetINR: number;
  interests: string[];
  travelStyle: 'RELAXED' | 'BALANCED' | 'FAST-PACED' | 'LUXURY' | 'BUDGET';
  days: ItineraryDay[];
  calculatedCosts: {
    accommodationINR: number;
    foodINR: number;
    transportINR: number;
    entryFeesINR: number;
    shoppingINR: number;
    totalINR: number;
  };
  createdAt: string;
}

export interface BudgetBreakdown {
  transportINR: number;
  accommodationINR: number;
  foodINR: number;
  entryFeesINR: number;
  localTransportINR: number;
  shoppingINR: number;
  miscellaneousINR: number;
  numTravelers: number;
  numDays: number;
}

export interface CulturalStory {
  id: string;
  title: Record<LanguageCode, string>;
  speaker: string;
  role: Record<LanguageCode, string>;
  region: string;
  monumentName?: string;
  monumentId?: string;
  category: 'Local Elder' | 'Artisan' | 'Storyteller' | 'Cultural Practitioner';
  audioDuration: string;
  thumbnailUrl: string;
  transcriptText: Record<LanguageCode, string>;
  keyWisdom: Record<LanguageCode, string>;
  mockUpiId?: string;
}

export interface MockSupportTransaction {
  id: string;
  artisanId: string;
  artisanName: string;
  craft: string;
  amount: number;
  timestamp: string;
  status: 'mock-success';
  transactionId: string;
}

export interface UserTravelProfile {
  visitedMonumentIds: string[];
  savedMonumentIds: string[];
  scannedHistory: {
    monumentId: string;
    monumentName: string;
    timestamp: string;
    confidencePct: number;
    imagePreviewUrl?: string;
  }[];
  quizScores: {
    monumentId: string;
    monumentName: string;
    score: number;
    maxScore: number;
    completedAt: string;
  }[];
  savedItineraries: TripItinerary[];
  homeCity: string;
}

export interface ApiServiceStatus {
  weatherApi: { connected: boolean; provider: string; message: string };
  mapsApi: { connected: boolean; provider: string; message: string };
  echoAiApi: { connected: boolean; provider: string; message: string };
  visionApi: { connected: boolean; provider: string; message: string };
  exchangeRateApi: { connected: boolean; provider: string; message: string };
}

export interface WaypointLocalizedContent {
  name: string;
  description: string;
  tips: string;
  recommendedStopDuration?: string;
}

export interface RouteLocalizedContent {
  name: string;
  subtitle: string;
  region: string;
  estimatedDuration: string;
  description: string;
  waypoints?: Record<string, WaypointLocalizedContent>;
  offlineAudioGuideSnippet?: {
    title: string;
    narrator?: string;
    transcript: string;
  };
  offlineHighlights?: string[];
  offlineEmergencyContacts?: { title: string; number: string }[];
}

export interface RouteWaypoint {
  id: string;
  name: string;
  coordinates: Coordinates;
  monumentId?: string;
  type: 'start' | 'monument' | 'scenic_stop' | 'end';
  description: string;
  tips: string;
  recommendedStopDuration: string;
}

export interface HeritageRoute {
  id: string;
  name: string;
  subtitle: string;
  region: 'North' | 'South' | 'East' | 'West' | 'Central' | 'Northeast';
  totalDistanceKm: number;
  estimatedDuration: string;
  description: string;
  downloadSizeMB: number;
  coverImage: string;
  waypoints: RouteWaypoint[];
  routePathCoordinates: [number, number][];
  offlineAudioGuideSnippet: {
    title: string;
    narrator: string;
    duration: string;
    transcript: string;
  };
  offlineEmergencyContacts: { title: string; number: string }[];
  offlineHighlights: string[];
  offlineTileBounds: {
    minLat: number;
    maxLat: number;
    minLng: number;
    maxLng: number;
  };
  translations?: Partial<Record<LanguageCode, RouteLocalizedContent>>;
}

export interface DownloadedMapPack {
  routeId: string;
  routeName: string;
  downloadedAt: string;
  sizeMB: number;
  version: string;
  waypointCount: number;
  tileCount: number;
  routeData: HeritageRoute;
}
