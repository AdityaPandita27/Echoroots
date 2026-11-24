import { LanguageCode, WeatherData } from '../types';

export const WEEKDAY_TRANSLATIONS: Record<LanguageCode, Record<string, string>> = {
  en: {
    Mon: 'Mon', Tue: 'Tue', Wed: 'Wed', Thu: 'Thu', Fri: 'Fri', Sat: 'Sat', Sun: 'Sun',
    Monday: 'Monday', Tuesday: 'Tuesday', Wednesday: 'Wednesday', Thursday: 'Thursday', Friday: 'Friday', Saturday: 'Saturday', Sunday: 'Sunday'
  },
  hi: {
    Mon: 'सोम', Tue: 'मंगल', Wed: 'बुध', Thu: 'गुरु', Fri: 'शुक्र', Sat: 'शनि', Sun: 'रवि',
    Monday: 'सोमवार', Tuesday: 'मंगलवार', Wednesday: 'बुधवार', Thursday: 'गुरुवार', Friday: 'शुक्रवार', Saturday: 'शनिवार', Sunday: 'रविवार'
  },
  fr: {
    Mon: 'Lun', Tue: 'Mar', Wed: 'Mer', Thu: 'Jeu', Fri: 'Ven', Sat: 'Sam', Sun: 'Dim',
    Monday: 'Lundi', Tuesday: 'Mardi', Wednesday: 'Mercredi', Thursday: 'Jeudi', Friday: 'Vendredi', Saturday: 'Samedi', Sunday: 'Dimanche'
  },
  ja: {
    Mon: '月', Tue: '火', Wed: '水', Thu: '木', Fri: '金', Sat: '土', Sun: '日',
    Monday: '月曜日', Tuesday: '火曜日', Wednesday: '水曜日', Thursday: '木曜日', Friday: '金曜日', Saturday: '土曜日', Sunday: '日曜日'
  },
  es: {
    Mon: 'Lun', Tue: 'Mar', Wed: 'Mié', Thu: 'Jue', Fri: 'Vie', Sat: 'Sáb', Sun: 'Dom',
    Monday: 'Lunes', Tuesday: 'Martes', Wednesday: 'Miércoles', Thursday: 'Jueves', Friday: 'Viernes', Saturday: 'Sábado', Sunday: 'Domingo'
  },
  de: {
    Mon: 'Mo', Tue: 'Di', Wed: 'Mi', Thu: 'Do', Fri: 'Fr', Sat: 'Sa', Sun: 'So',
    Monday: 'Montag', Tuesday: 'Dienstag', Wednesday: 'Mittwoch', Thursday: 'Donnerstag', Friday: 'Freitag', Saturday: 'Samstag', Sunday: 'Sonntag'
  },
  it: {
    Mon: 'Lun', Tue: 'Mar', Wed: 'Mer', Thu: 'Gio', Fri: 'Ven', Sat: 'Sab', Sun: 'Dom',
    Monday: 'Lunedì', Tuesday: 'Martedì', Wednesday: 'Mercoledì', Thursday: 'Giovedì', Friday: 'Venerdì', Saturday: 'Sabato', Sunday: 'Domenica'
  },
  pt: {
    Mon: 'Seg', Tue: 'Ter', Wed: 'Qua', Thu: 'Qui', Fri: 'Sex', Sat: 'Sáb', Sun: 'Dom',
    Monday: 'Segunda-feira', Tuesday: 'Terça-feira', Wednesday: 'Quarta-feira', Thursday: 'Quinta-feira', Friday: 'Sexta-feira', Saturday: 'Sábado', Sunday: 'Domingo'
  },
  ko: {
    Mon: '월', Tue: '화', Wed: '수', Thu: '목', Fri: '금', Sat: '토', Sun: '일',
    Monday: '월요일', Tuesday: '화요일', Wednesday: '수요일', Thursday: '목요일', Friday: '금요일', Saturday: '토요일', Sunday: '일요일'
  },
  zh: {
    Mon: '周一', Tue: '周二', Wed: '周三', Thu: '周四', Fri: '周五', Sat: '周六', Sun: '周日',
    Monday: '星期一', Tuesday: '星期二', Wednesday: '星期三', Thursday: '星期四', Friday: '星期五', Saturday: '星期六', Sunday: '星期日'
  },
  ru: {
    Mon: 'Пн', Tue: 'Вт', Wed: 'Ср', Thu: 'Чт', Fri: 'Пт', Sat: 'Сб', Sun: 'Вс',
    Monday: 'Понедельник', Tuesday: 'Вторник', Wednesday: 'Среда', Thursday: 'Четверг', Friday: 'Пятница', Saturday: 'Суббота', Sunday: 'Воскресенье'
  },
  ar: {
    Mon: 'الإثنين', Tue: 'الثلاثاء', Wed: 'الأربعاء', Thu: 'الخميس', Fri: 'الجمعة', Sat: 'السبت', Sun: 'الأحد',
    Monday: 'الإثنين', Tuesday: 'الثلاثاء', Wednesday: 'الأربعاء', Thursday: 'الخميس', Friday: 'الجمعة', Saturday: 'السبت', Sunday: 'الأحد'
  }
};

export const WEATHER_METRIC_LABELS: Record<LanguageCode, {
  relativeMoisture: string;
  surfaceWind: string;
  morningLight: string;
  duskTwilight: string;
  region: string;
  lastUpdated: string;
  offlineCachedData: string;
  weatherErrorMessage: string;
  feelsLike: string;
}> = {
  en: {
    relativeMoisture: 'Relative Moisture',
    surfaceWind: 'Surface Wind',
    morningLight: 'Morning Light',
    duskTwilight: 'Dusk Twilight',
    region: 'Region',
    lastUpdated: 'Last Updated',
    offlineCachedData: 'Offline Cached Data',
    weatherErrorMessage: 'Unable to connect to weather satellites. Displaying verified regional climate data.',
    feelsLike: 'Feels Like'
  },
  hi: {
    relativeMoisture: 'सापेक्ष आर्द्रता',
    surfaceWind: 'सतही वायु',
    morningLight: 'प्रातःकालीन प्रकाश',
    duskTwilight: 'सांध्य प्रकाश',
    region: 'क्षेत्र',
    lastUpdated: 'अंतिम अपडेट',
    offlineCachedData: 'ऑफ़लाइन कैश्ड डेटा',
    weatherErrorMessage: 'मौसम उपग्रहों से संपर्क नहीं हो सका। सत्यापित क्षेत्रीय जलवायु डेटा प्रदर्शित किया जा रहा है।',
    feelsLike: 'अनुभूत तापमान'
  },
  fr: {
    relativeMoisture: 'Humidité relative',
    surfaceWind: 'Vent de surface',
    morningLight: 'Lumière matinale',
    duskTwilight: 'Crépuscule',
    region: 'Région',
    lastUpdated: 'Dernière mise à jour',
    offlineCachedData: 'Données en cache hors ligne',
    weatherErrorMessage: 'Impossible de joindre les satellites météo. Données climatiques régionales affichées.',
    feelsLike: 'Ressenti'
  },
  ja: {
    relativeMoisture: '相対湿度',
    surfaceWind: '地表風',
    morningLight: '朝の光',
    duskTwilight: '夕暮れの薄明',
    region: '地域',
    lastUpdated: '最終更新',
    offlineCachedData: 'オフラインキャッシュデータ',
    weatherErrorMessage: '気象衛星に接続できません。検証済みの地域気候データを表示しています。',
    feelsLike: '体感温度'
  },
  es: {
    relativeMoisture: 'Humedad relativa',
    surfaceWind: 'Viento en superficie',
    morningLight: 'Luz matutina',
    duskTwilight: 'Crepúsculo vespertino',
    region: 'Región',
    lastUpdated: 'Última actualización',
    offlineCachedData: 'Datos en caché sin conexión',
    weatherErrorMessage: 'No se pudo conectar a satélites meteorológicos. Mostrando datos climáticos regionales.',
    feelsLike: 'Sensación térmica'
  },
  de: {
    relativeMoisture: 'Relative Feuchtigkeit',
    surfaceWind: 'Bodenwind',
    morningLight: 'Morgenlicht',
    duskTwilight: 'Abenddämmerung',
    region: 'Region',
    lastUpdated: 'Zuletzt aktualisiert',
    offlineCachedData: 'Offline zwischengespeicherte Daten',
    weatherErrorMessage: 'Verbindung zu Wettersatelliten nicht möglich. Verifizierte regionale Klimadaten werden angezeigt.',
    feelsLike: 'Gefühlt'
  },
  it: {
    relativeMoisture: 'Umidità relativa',
    surfaceWind: 'Vento al suolo',
    morningLight: 'Luce del mattino',
    duskTwilight: 'Crepuscolo serale',
    region: 'Regione',
    lastUpdated: 'Ultimo aggiornamento',
    offlineCachedData: 'Dati memorizzati nella cache offline',
    weatherErrorMessage: 'Impossibile connettersi ai satelliti meteo. Visualizzazione dei dati climatici regionali.',
    feelsLike: 'Percepito'
  },
  pt: {
    relativeMoisture: 'Umidade relativa',
    surfaceWind: 'Vento de superfície',
    morningLight: 'Luz da manhã',
    duskTwilight: 'Crepúsculo da tarde',
    region: 'Região',
    lastUpdated: 'Última atualização',
    offlineCachedData: 'Dados em cache offline',
    weatherErrorMessage: 'Não foi possível conectar aos satélites meteorológicos. Exibindo dados climáticos regionais.',
    feelsLike: 'Sensação térmica'
  },
  ko: {
    relativeMoisture: '상대 습도',
    surfaceWind: '지표면 바람',
    morningLight: '아침 햇살',
    duskTwilight: '황혼의 노을',
    region: '지역',
    lastUpdated: '최종 업데이트',
    offlineCachedData: '오프라인 캐시 데이터',
    weatherErrorMessage: '기상 위성에 연결할 수 없습니다. 검증된 지역 기후 데이터를 표시합니다.',
    feelsLike: '체감 온도'
  },
  zh: {
    relativeMoisture: '相对湿度',
    surfaceWind: '地面风速',
    morningLight: '清晨日光',
    duskTwilight: '黄昏暮光',
    region: '地区',
    lastUpdated: '最后更新',
    offlineCachedData: '离线缓存数据',
    weatherErrorMessage: '无法连接气象卫星。正在显示经核实的区域气候数据。',
    feelsLike: '体感温度'
  },
  ru: {
    relativeMoisture: 'Относительная влажность',
    surfaceWind: 'Приземный ветер',
    morningLight: 'Утренний свет',
    duskTwilight: 'Вечерние сумерки',
    region: 'Регион',
    lastUpdated: 'Последнее обновление',
    offlineCachedData: 'Оффлайн-кэшированные данные',
    weatherErrorMessage: 'Не удалось подключиться к метеоспутникам. Отображаются проверенные климатические данные региона.',
    feelsLike: 'Ощущается как'
  },
  ar: {
    relativeMoisture: 'الرطوبة النسبية',
    surfaceWind: 'رياح سطحية',
    morningLight: 'ضوء الصباح',
    duskTwilight: 'شفق الغروب',
    region: 'المنطقة',
    lastUpdated: 'آخر تحديث',
    offlineCachedData: 'بيانات مخزنة مؤقتاً دون اتصال',
    weatherErrorMessage: 'تعذر الاتصال بأقمار الطقس الصناعية. يتم عرض بيانات المناخ الإقليمية المعتمدة.',
    feelsLike: 'الحرارة المحسوسة'
  }
};

export const WEATHER_CONDITIONS: Record<string, Record<LanguageCode, string>> = {
  'Clear Sky': {
    en: 'Clear Sky', hi: 'साफ़ आसमान', fr: 'Ciel dégagé', ja: '快晴', es: 'Cielo despejado',
    de: 'Klarer Himmel', it: 'Cielo sereno', pt: 'Céu limpo', ko: '맑은 하늘', zh: '晴空万里', ru: 'Ясное небо', ar: 'سماء صافية'
  },
  'Mainly Clear': {
    en: 'Mainly Clear', hi: 'मुख्यतः साफ़', fr: 'Plutôt dégagé', ja: '概ね晴れ', es: 'Mayormente despejado',
    de: 'Überwiegend klar', it: 'Prevalentemente sereno', pt: 'Predominantemente limpo', ko: '대체로 맑음', zh: '大部晴朗', ru: 'Преимущественно ясно', ar: 'صافٍ غالباً'
  },
  'Partly Cloudy': {
    en: 'Partly Cloudy', hi: 'आंशिक बादल', fr: 'Partiellement nuageux', ja: '時々曇り', es: 'Parcialmente nublado',
    de: 'Teilweise bewölkt', it: 'Parzialmente nuvoloso', pt: 'Parcialmente nublado', ko: '구름 조금', zh: '多云', ru: 'Переменная облачность', ar: 'غائم جزئياً'
  },
  'Overcast': {
    en: 'Overcast', hi: 'घने बादल', fr: 'Couvert', ja: 'どんより曇り', es: 'Nublado',
    de: 'Bedeckt', it: 'Coperto', pt: 'Encoberto', ko: '흐림', zh: '阴天', ru: 'Пасмурно', ar: 'غائم كلياً'
  },
  'Foggy': {
    en: 'Foggy', hi: 'कोहरा', fr: 'Brumeux', ja: '霧', es: 'Niebla',
    de: 'Nebelig', it: 'Nebbia', pt: 'Nevoeiro', ko: '안개', zh: '有雾', ru: 'Туманно', ar: 'ضبابي'
  },
  'Depositing Rime Fog': {
    en: 'Dense Mist & Fog', hi: 'घना कोहरा एवं धुंध', fr: 'Brouillard givrant dense', ja: '濃霧・樹氷', es: 'Niebla densa',
    de: 'Dichter Nebel', it: 'Nebbia fitta', pt: 'Nevoeiro denso', ko: '짙은 안개', zh: '浓雾', ru: 'Густой туман', ar: 'ضباب كثيف'
  },
  'Light Drizzle': {
    en: 'Light Drizzle', hi: 'हल्की बूंदाबांदी', fr: 'Bruine légère', ja: '小雨・霧雨', es: 'Llovizna ligera',
    de: 'Leichter Nieselregen', it: 'Pioviggine leggera', pt: 'Garoa leve', ko: '가벼운 이슬비', zh: '微量细雨', ru: 'Легкая морось', ar: 'رذاذ خفيف'
  },
  'Slight Rain': {
    en: 'Slight Rain', hi: 'हल्की बारिश', fr: 'Pluie faible', ja: '小雨', es: 'Lluvia ligera',
    de: 'Leichter Regen', it: 'Pioggia debole', pt: 'Chuva fraca', ko: '가벼운 비', zh: '小雨', ru: 'Небольшой дождь', ar: 'مطر خفيف'
  },
  'Moderate Rain': {
    en: 'Moderate Rain', hi: 'मध्यम बारिश', fr: 'Pluie modérée', ja: '並みの雨', es: 'Lluvia moderada',
    de: 'Mäßiger Regen', it: 'Pioggia moderata', pt: 'Chuva moderada', ko: '보통 비', zh: '中雨', ru: 'Умеренный дождь', ar: 'مطر معتدل'
  },
  'Heavy Rain': {
    en: 'Heavy Rain', hi: 'मूसलाधार बारिश', fr: 'Forte pluie', ja: '大雨', es: 'Lluvia fuerte',
    de: 'Starker Regen', it: 'Pioggia battente', pt: 'Chuva forte', ko: '폭우', zh: '大雨', ru: 'Сильный дождь', ar: 'أمطار غزيرة'
  },
  'Slight Rain Showers': {
    en: 'Passing Showers', hi: 'रुक-रुक कर बौछारें', fr: 'Averses passagères', ja: '通り雨・にわか雨', es: 'Chubascos dispersos',
    de: 'Regenschauer', it: 'Rovesci sparsi', pt: 'Pancadas de chuva', ko: '지나가는 소나기', zh: '阵雨', ru: 'Кратковременные дожди', ar: 'زخات مطر خفيفة'
  },
  'Thunderstorm': {
    en: 'Thunderstorm', hi: 'गरज के साथ तूफ़ान', fr: 'Orage', ja: '雷雨', es: 'Tormenta eléctrica',
    de: 'Gewitter', it: 'Temporale', pt: 'Tempestade com trovões', ko: '뇌우', zh: '雷阵雨', ru: 'Гроза', ar: 'عاصفة رعدية'
  },
  'Sunny': {
    en: 'Sunny & Pleasant', hi: 'धूप एवं सुखद', fr: 'Ensoleillé et agréable', ja: '快晴で快適', es: 'Soleado y agradable',
    de: 'Sonnig & angenehm', it: 'Soleggiato e piacevole', pt: 'Ensolarado e agradável', ko: '화창하고 쾌적함', zh: '阳光明媚宜人', ru: 'Солнечно и приятно', ar: 'مشمس ولطيف'
  },
  'Pleasant': {
    en: 'Pleasant & Mild', hi: 'सुहावना मौसम', fr: 'Agréable et doux', ja: '穏やかで快適', es: 'Agradable y templado',
    de: 'Angenehm & mild', it: 'Piacevole e temperato', pt: 'Agradável e ameno', ko: '온화하고 쾌적함', zh: '气候温和宜人', ru: 'Приятная мягкая погода', ar: 'طقس معتدل ولطيف'
  }
};

export const QUICK_LOCATION_LABELS: Record<string, Record<LanguageCode, string>> = {
  'Khatu Shyam Ji': {
    en: 'Khatu Shyam Ji', hi: 'खाटू श्याम जी', fr: 'Khatu Shyam Ji', ja: 'カトゥ・シャーム・ジー',
    es: 'Khatu Shyam Ji', de: 'Khatu Shyam Ji', it: 'Khatu Shyam Ji', pt: 'Khatu Shyam Ji',
    ko: '카투 샤암 지', zh: '卡图沙姆吉', ru: 'Кхату Шьям Джи', ar: 'خاتو شيام جي'
  },
  'Kedarnath': {
    en: 'Kedarnath', hi: 'केदारनाथ', fr: 'Kedarnath', ja: 'ケーダルナート',
    es: 'Kedarnath', de: 'Kedarnath', it: 'Kedarnath', pt: 'Kedarnath',
    ko: '케다르나트', zh: '凯达尔纳特', ru: 'Кедарнатх', ar: 'كيدارناث'
  },
  'Badrinath': {
    en: 'Badrinath', hi: 'बद्रीनाथ', fr: 'Badrinath', ja: 'バドリナート',
    es: 'Badrinath', de: 'Badrinath', it: 'Badrinath', pt: 'Badrinath',
    ko: '바드리나트', zh: '巴德里纳特', ru: 'Бадринатх', ar: 'بدرينات'
  },
  'Taj Mahal Agra': {
    en: 'Taj Mahal Agra', hi: 'ताज महल आगरा', fr: 'Taj Mahal Âgrâ', ja: 'タージ・マハル（アグラ）',
    es: 'Taj Mahal Agra', de: 'Taj Mahal Agra', it: 'Taj Mahal Agra', pt: 'Taj Mahal Agra',
    ko: '아그라 타지마할', zh: '阿格拉泰姬陵', ru: 'Тадж-Махал Агра', ar: 'تاج محل أغرا'
  },
  'Jaipur': {
    en: 'Jaipur', hi: 'जयपुर', fr: 'Jaipur', ja: 'ジャイプール',
    es: 'Jaipur', de: 'Jaipur', it: 'Jaipur', pt: 'Jaipur',
    ko: '자이푸르', zh: '斋浦尔', ru: 'Джайпур', ar: 'جايبور'
  },
  'Varanasi': {
    en: 'Varanasi', hi: 'वाराणसी', fr: 'Varanasi', ja: 'バラナシ',
    es: 'Varanasi', de: 'Varanasi', it: 'Varanasi', pt: 'Varanasi',
    ko: '바라나시', zh: '瓦拉纳西', ru: 'Варанаси', ar: 'فاراناسي'
  },
  'Hyderabad': {
    en: 'Hyderabad', hi: 'हैदराबाद', fr: 'Hyderabad', ja: 'ハイデラバード',
    es: 'Hyderabad', de: 'Hyderabad', it: 'Hyderabad', pt: 'Hyderabad',
    ko: '하이데라바드', zh: '海得拉巴', ru: 'Хайдарабад', ar: 'حيدر أباد'
  },
  'Golden Temple Amritsar': {
    en: 'Golden Temple Amritsar', hi: 'स्वर्ण मंदिर अमृतसर', fr: 'Temple d’Or d’Amritsar', ja: '黄金寺院（アムリトサル）',
    es: 'Templo Dorado de Amritsar', de: 'Goldener Tempel Amritsar', it: 'Tempio d’Oro di Amritsar', pt: 'Templo Dourado Amritsar',
    ko: '암리차르 황금 사원', zh: '阿姆利则金庙', ru: 'Золотой Храм Амритсар', ar: 'المعبد الذهبي أمريتسار'
  },
  'New Delhi': {
    en: 'New Delhi', hi: 'नई दिल्ली', fr: 'New Delhi', ja: 'ニューデリー',
    es: 'Nueva Delhi', de: 'Neu-Delhi', it: 'Nuova Delhi', pt: 'Nova Déli',
    ko: '뉴델리', zh: '新德里', ru: 'Нью-Дели', ar: 'نيودلهي'
  },
  'Mumbai': {
    en: 'Mumbai', hi: 'मुंबई', fr: 'Bombay (Mumbai)', ja: 'ムンバイ',
    es: 'Bombay (Mumbai)', de: 'Mumbai', it: 'Mumbai', pt: 'Mumbai',
    ko: '뭄바이', zh: '孟买', ru: 'Мумбаи', ar: 'مومباي'
  }
};

export function translateWeekday(day: string, language: LanguageCode | string = 'en'): string {
  if (!day) return day;
  const lang = (language || 'en') as LanguageCode;
  const cleanDay = day.trim();
  const dict = WEEKDAY_TRANSLATIONS[lang] || WEEKDAY_TRANSLATIONS.en;
  return dict[cleanDay] || cleanDay;
}

export function translateWeatherCondition(
  condition: string,
  language: LanguageCode | string = 'en',
  t?: Record<string, string>
): string {
  if (!condition) return condition;
  const lang = (language || 'en') as LanguageCode;
  const lower = condition.toLowerCase();

  // 1. Direct match in dictionary
  for (const [key, trans] of Object.entries(WEATHER_CONDITIONS)) {
    if (lower === key.toLowerCase()) {
      return trans[lang] || trans.en;
    }
  }

  // 2. Substring matching
  if (lower.includes('clear sky')) return WEATHER_CONDITIONS['Clear Sky'][lang] || 'Clear Sky';
  if (lower.includes('mainly clear')) return WEATHER_CONDITIONS['Mainly Clear'][lang] || 'Mainly Clear';
  if (lower.includes('partly cloudy')) return WEATHER_CONDITIONS['Partly Cloudy'][lang] || 'Partly Cloudy';
  if (lower.includes('overcast') || lower.includes('cloudy')) return WEATHER_CONDITIONS['Overcast'][lang] || 'Overcast';
  if (lower.includes('rime fog') || lower.includes('dense fog')) return WEATHER_CONDITIONS['Depositing Rime Fog'][lang] || 'Dense Mist & Fog';
  if (lower.includes('fog')) return WEATHER_CONDITIONS['Foggy'][lang] || 'Foggy';
  if (lower.includes('drizzle')) return WEATHER_CONDITIONS['Light Drizzle'][lang] || 'Light Drizzle';
  if (lower.includes('thunderstorm')) return WEATHER_CONDITIONS['Thunderstorm'][lang] || 'Thunderstorm';
  if (lower.includes('heavy rain')) return WEATHER_CONDITIONS['Heavy Rain'][lang] || 'Heavy Rain';
  if (lower.includes('moderate rain')) return WEATHER_CONDITIONS['Moderate Rain'][lang] || 'Moderate Rain';
  if (lower.includes('shower') || lower.includes('showers')) return WEATHER_CONDITIONS['Slight Rain Showers'][lang] || 'Passing Showers';
  if (lower.includes('rain')) return WEATHER_CONDITIONS['Slight Rain'][lang] || 'Slight Rain';
  if (lower.includes('sunny')) return WEATHER_CONDITIONS['Sunny'][lang] || 'Sunny & Pleasant';
  if (lower.includes('clear')) return WEATHER_CONDITIONS['Clear Sky'][lang] || 'Clear Sky';
  if (lower.includes('pleasant')) return WEATHER_CONDITIONS['Pleasant'][lang] || 'Pleasant & Mild';

  if (t) {
    if (lower.includes('rain')) return t['weatherConditionRain'] || condition;
    if (lower.includes('cloud')) return t['weatherConditionPartlyCloudy'] || condition;
  }

  return condition;
}

export function getWeatherMetricLabel(
  key: keyof typeof WEATHER_METRIC_LABELS['en'],
  language: LanguageCode | string = 'en'
): string {
  const lang = (language || 'en') as LanguageCode;
  const dict = WEATHER_METRIC_LABELS[lang] || WEATHER_METRIC_LABELS.en;
  return dict[key] || WEATHER_METRIC_LABELS.en[key] || '';
}

export function getQuickLocationName(location: string, language: LanguageCode | string = 'en'): string {
  const lang = (language || 'en') as LanguageCode;
  return QUICK_LOCATION_LABELS[location]?.[lang] || location;
}

export function getWeatherRecommendation(weather: WeatherData, language: LanguageCode | string = 'en'): string {
  if (!weather) return '';
  const lang = (language || 'en') as LanguageCode;
  const temp = weather.tempC;
  const cond = weather.condition.toLowerCase();

  if (cond.includes('thunderstorm') || cond.includes('heavy rain')) {
    const recs: Record<LanguageCode, string> = {
      en: 'Rain showers & thunder expected. Carry an umbrella and prioritize indoor museum corridors or temple sanctums.',
      hi: 'बारिश और गरज की संभावना है। छाता साथ रखें और इनडोर संग्रहालयों अथवा भीतरी मंदिर परिसरों का भ्रमण प्राथमिकता से करें।',
      fr: 'Averses et orages prévus. Prévoyez un parapluie et privilégiez les galeries intérieures et sanctuaires.',
      ja: '雷雨の予報です。傘を携帯し、屋内博物館や寺院本堂の見学を優先することをお勧めします。',
      es: 'Se esperan tormentas y lluvias. Lleve paraguas y priorice visitar galerías interiores o santuarios.',
      de: 'Regenschauer & Gewitter erwartet. Regenschirm mitführen und überdachte Tempelbereiche bevorzugen.',
      it: 'Previsti rovesci e temporali. Porta un ombrello e dai priorità alle gallerie coperte e ai santuari.',
      pt: 'Pancadas de chuva e trovões previstos. Leve guarda-chuva e priorize galerias e santuários cobertos.',
      ko: '뇌우 및 소나기가 예상됩니다. 우산을 챙기시고 실내 박물관이나 사원 내부 관람을 추천합니다.',
      zh: '预计有阵雨或雷阵雨。出行请携带雨伞，建议优先游览室内博物馆或寺庙殿堂。',
      ru: 'Ожидаются грозовые дожди. Возьмите зонт и отдайте предпочтение крытым музейным галереям и святилищам.',
      ar: 'يُتوقع هطول أمطار رعدية. احمل مظلة وفضّل زيارة المتاحف الداخلية والأروقة المغطاة.'
    };
    return recs[lang] || recs.en;
  }

  if (temp >= 35) {
    const recs: Record<LanguageCode, string> = {
      en: 'High afternoon temperature. Early morning (06:30–09:30 AM) or sunset monument visits recommended with plenty of water.',
      hi: 'दोपहर में तेज गर्मी की संभावना। पर्याप्त पेयजल साथ रखें और सुबह (06:30–09:30) अथवा सूर्यास्त के समय भ्रमण करें।',
      fr: 'Fortes chaleurs l’après-midi. Visites recommandées tôt le matin (06h30–09h30) ou au coucher du soleil avec une bonne hydratation.',
      ja: '午後は気温が上昇します。早朝（午前6:30〜9:30）または日没時の見学が快適でお勧めです。こまめな水分補給を。',
      es: 'Altas temperaturas por la tarde. Se recomienda visitar temprano (06:30–09:30 AM) o al atardecer y mantenerse hidratado.',
      de: 'Hohe Nachmittagstemperaturen. Besuch am frühen Morgen (06:30–09:30) oder bei Sonnenuntergang empfohlen. Viel trinken.',
      it: 'Caldo intenso nel pomeriggio. Consigliata la visita al mattino presto (06:30–09:30) o al tramonto con idratazione abbondante.',
      pt: 'Calor elevado à tarde. Recomenda-se visitas no início da manhã (06:30–09:30) ou no pôr do sol com boa hidratação.',
      ko: '오후 기온이 높습니다. 이른 아침(06:30~09:30)이나 일몰 무렵 방문을 추천하며 수분을 충분히 섭취하세요.',
      zh: '午后气温偏高。建议清晨（06:30-09:30）或日落时分探访古迹，并注意充分补充水分。',
      ru: 'Дневная жара. Рекомендуются утренние экскурсии (06:30–09:30) или посещение на закате с достаточным запасом воды.',
      ar: 'درجات حرارة مرتفعة بعد الظهر. يُنصح بزيارة المعالم في الصباح الباكر (06:30–09:30) أو عند الغروب مع شرب الماء بانتظام.'
    };
    return recs[lang] || recs.en;
  }

  if (temp <= 15) {
    const recs: Record<LanguageCode, string> = {
      en: 'Crisp, cool alpine air. Carry light woolen layers for early morning temple darshan and outdoor hill fort exploration.',
      hi: 'शीतल और सुहावना पर्वतीय वातावरण। प्रातःकालीन मंदिर दर्शन और पहाड़ी दुर्ग भ्रमण के लिए हल्के ऊनी वस्त्र साथ रखें।',
      fr: 'Air frais et revigorant. Prévoyez des vêtements chauds pour les visites matinales des temples et des forts.',
      ja: '清々しく涼しい気候です。早朝の寺院参拝や山城散策には、薄手の防寒着を携行してください。',
      es: 'Clima fresco y agradable. Lleve prendas de abrigo para las visitas a templos a primera hora y fortalezas.',
      de: 'Frisches, kühles Klima. Leichte warme Kleidung für frühmorgendliche Tempelbesuche und Festungsrundgänge empfohlen.',
      it: 'Aria fresca e frizzante. Porta uno strato caldo per le visite mattutine ai templi e alle fortezze collinari.',
      pt: 'Clima fresco e agradável. Leve roupas de frio leves para visitas matinais a templos e fortes históricos.',
      ko: '상쾌하고 서늘한 날씨입니다. 이른 아침 사원 참배와 언덕 요새 탐방을 위해 얇은 겉옷을 준비하세요.',
      zh: '气候清爽凉爽。建议携带轻便保暖外套，以便清晨前往寺庙朝拜和游览山地堡垒。',
      ru: 'Свежая прохладная погода. Рекомендуется теплая одежда для утреннего посещения храмов и фортов.',
      ar: 'طقس منعش وبارد نسبياً. احرص على ارتداء طبقات دافئة لزيارات المعابد الصباحية واستكشاف الحصون.'
    };
    return recs[lang] || recs.en;
  }

  const recs: Record<LanguageCode, string> = {
    en: 'Ideal pleasant weather for outdoor heritage photography, walking monument courtyards, and architectural study.',
    hi: 'खुले स्मारक प्रांगणों के भ्रमण, स्थापत्य अध्ययन और हेरिटेज फोटोग्राफी के लिए अत्यंत सुखद और अनुकूल मौसम।',
    fr: 'Conditions idéales pour la photographie patrimoniale, la visite des cours de monuments et la découverte architecturale.',
    ja: '屋外の歴史的建造物の写真撮影や中庭散策、建築鑑賞に最適な心地よい気候です。',
    es: 'Clima ideal para fotografía patrimonial al aire libre, paseos por patios de monumentos y contemplación arquitectónica.',
    de: 'Ideales Wetter für historische Außenaufnahmen, Spaziergänge in Tempelhöfen und Architekturstudien.',
    it: 'Tempo ideale per la fotografia dei monumenti all’aperto, passeggiate nei cortili storici e itinerari culturali.',
    pt: 'Clima agradável ideal para fotografia de monumentos, passeios pelos pátios e exploração arquitetônica.',
    ko: '야외 유적 사진 촬영, 유적지 뜰 산책 및 건축 감상에 아주 이상적이고 쾌적한 날씨입니다.',
    zh: '适宜开展户外古迹摄影、漫步寺庙庭院和鉴赏古代建筑的绝佳天气。',
    ru: 'Идеальная приятная погода для прогулок по дворам памятников, архитектурных экскурсий и фотосъемки.',
    ar: 'طقس معتدل ومثالي للتصوير التراثي في الهواء الطلق والتجول في أروقة المعالم ودراسة العمارة.'
  };
  return recs[lang] || recs.en;
}
