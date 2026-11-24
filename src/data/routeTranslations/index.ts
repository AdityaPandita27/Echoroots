// Unified Route translations mapping for all 12 supported languages
import { LanguageCode, RouteLocalizedContent, HeritageRoute } from '../../types';
import { ROUTE_TRANSLATIONS_EN } from './en';
import { ROUTE_TRANSLATIONS_HI } from './hi';
import { ROUTE_TRANSLATIONS_FR } from './fr';
import { ROUTE_TRANSLATIONS_JA } from './ja';
import { ROUTE_TRANSLATIONS_ES } from './es';
import { ROUTE_TRANSLATIONS_DE } from './de';
import { ROUTE_TRANSLATIONS_IT } from './it';
import { ROUTE_TRANSLATIONS_PT } from './pt';
import { ROUTE_TRANSLATIONS_KO } from './ko';
import { ROUTE_TRANSLATIONS_ZH } from './zh';
import { ROUTE_TRANSLATIONS_RU } from './ru';
import { ROUTE_TRANSLATIONS_AR } from './ar';

export const ROUTE_TRANSLATIONS: Record<LanguageCode, Record<string, RouteLocalizedContent>> = {
  en: ROUTE_TRANSLATIONS_EN,
  hi: ROUTE_TRANSLATIONS_HI,
  fr: ROUTE_TRANSLATIONS_FR,
  ja: ROUTE_TRANSLATIONS_JA,
  es: ROUTE_TRANSLATIONS_ES,
  de: ROUTE_TRANSLATIONS_DE,
  it: ROUTE_TRANSLATIONS_IT,
  pt: ROUTE_TRANSLATIONS_PT,
  ko: ROUTE_TRANSLATIONS_KO,
  zh: ROUTE_TRANSLATIONS_ZH,
  ru: ROUTE_TRANSLATIONS_RU,
  ar: ROUTE_TRANSLATIONS_AR,
};

export const REGION_NAMES: Record<LanguageCode, Record<string, string>> = {
  en: { ALL: 'ALL REGIONS', North: 'North', South: 'South', West: 'West', East: 'East', Central: 'Central' },
  hi: { ALL: 'सभी क्षेत्र', North: 'उत्तर', South: 'दक्षिण', West: 'पश्चिम', East: 'पूर्व', Central: 'मध्य' },
  fr: { ALL: 'TOUTES LES RÉGIONS', North: 'Nord', South: 'Sud', West: 'Ouest', East: 'Est', Central: 'Centre' },
  ja: { ALL: 'すべての地域', North: '北部', South: '南部', West: '西部', East: '東部', Central: '中部' },
  es: { ALL: 'TODAS LAS REGIONES', North: 'Norte', South: 'Sur', West: 'Oeste', East: 'Este', Central: 'Centro' },
  de: { ALL: 'ALLE REGIONEN', North: 'Norden', South: 'Süden', West: 'Westen', East: 'Osten', Central: 'Mitte' },
  it: { ALL: 'TUTTE LE REGIONI', North: 'Nord', South: 'Sud', West: 'Ovest', East: 'Est', Central: 'Centro' },
  pt: { ALL: 'TODAS AS REGIÕES', North: 'Norte', South: 'Sul', West: 'Oeste', East: 'Leste', Central: 'Centro' },
  ko: { ALL: '모든 지역', North: '북부', South: '남부', West: '서부', East: '동부', Central: '중부' },
  zh: { ALL: '所有区域', North: '北部', South: '南部', West: '西部', East: '东部', Central: '中部' },
  ru: { ALL: 'ВСЕ РЕГИОНЫ', North: 'Север', South: 'Юг', West: 'Запад', East: 'Восток', Central: 'Центр' },
  ar: { ALL: 'جميع المناطق', North: 'الشمال', South: 'الجنوب', West: 'الغرب', East: 'الشرق', Central: 'الوسط' },
};

export const OFFLINE_UI_STRINGS: Record<LanguageCode, {
  stops: string;
  packs: string;
  narrator: string;
  stopDuration: string;
  monumentSpecs: string;
  india: string;
  simulatedOfflineDesc: string;
  deleteConfirm: string;
}> = {
  en: {
    stops: 'Stops',
    packs: 'Packs',
    narrator: 'Narrator',
    stopDuration: 'Stop',
    monumentSpecs: 'Monument Specs',
    india: 'INDIA',
    simulatedOfflineDesc: 'Network connectivity is simulated as lost. Only locally downloaded map packs will render routes & audio.',
    deleteConfirm: 'Delete this offline map pack from device storage?'
  },
  hi: {
    stops: 'पड़ाव',
    packs: 'पैकेज',
    narrator: 'कथावाचक',
    stopDuration: 'ठहराव',
    monumentSpecs: 'स्मारक विवरण',
    india: 'भारत',
    simulatedOfflineDesc: 'नेटवर्क कनेक्टिविटी सिमुलेशन सक्रिय है। केवल स्थानीय रूप से डाउनलोड किए गए मैप पैक ही मार्ग और ऑडियो प्रदर्शित करेंगे।',
    deleteConfirm: 'क्या आप इस ऑफ़लाइन मानचित्र पैकेज को डिवाइस मेमोरी से हटाना चाहते हैं?'
  },
  fr: {
    stops: 'arrêts',
    packs: 'Packs',
    narrator: 'Narrateur',
    stopDuration: 'Arrêt',
    monumentSpecs: 'Détails du monument',
    india: 'INDE',
    simulatedOfflineDesc: 'La connectivité réseau est simulée comme coupée. Seuls les packs téléchargés afficheront les itinéraires et l\'audio.',
    deleteConfirm: 'Supprimer ce pack de cartes hors ligne de la mémoire de l\'appareil ?'
  },
  ja: {
    stops: '箇所の停留所',
    packs: 'パック',
    narrator: 'ナレーター',
    stopDuration: '滞在',
    monumentSpecs: '記念碑の詳細',
    india: 'インド',
    simulatedOfflineDesc: '模擬オフラインモードが有効です。ローカルにダウンロードされたマップパックのみがルートと音声を表示します。',
    deleteConfirm: 'このオフラインマップパックを端末ストレージから削除しますか？'
  },
  es: {
    stops: 'paradas',
    packs: 'Paquetes',
    narrator: 'Narrador',
    stopDuration: 'Parada',
    monumentSpecs: 'Detalles del monumento',
    india: 'INDIA',
    simulatedOfflineDesc: 'Conectividad de red simulada como desconectada. Solo los paquetes descargados mostrarán rutas y audio.',
    deleteConfirm: '¿Eliminar este paquete de mapas fuera de línea del almacenamiento del dispositivo?'
  },
  de: {
    stops: 'Haltestellen',
    packs: 'Pakete',
    narrator: 'Sprecher',
    stopDuration: 'Aufenthalt',
    monumentSpecs: 'Denkmaldetails',
    india: 'INDIEN',
    simulatedOfflineDesc: 'Netzwerkverbindung wird als getrennt simuliert. Nur lokal heruntergeladene Kartenpakete zeigen Routen und Audio an.',
    deleteConfirm: 'Dieses Offline-Kartenpaket aus dem Gerätespeicher löschen?'
  },
  it: {
    stops: 'fermate',
    packs: 'Pacchetti',
    narrator: 'Narratore',
    stopDuration: 'Fermata',
    monumentSpecs: 'Dettagli monumento',
    india: 'INDIA',
    simulatedOfflineDesc: 'Connettività simulata come assente. Solo i pacchetti scaricati mostreranno percorsi e audio.',
    deleteConfirm: 'Eliminare questo pacchetto di mappe offline dalla memoria del dispositivo?'
  },
  pt: {
    stops: 'paradas',
    packs: 'Pacotes',
    narrator: 'Narrador',
    stopDuration: 'Parada',
    monumentSpecs: 'Detalhes do monumento',
    india: 'ÍNDIA',
    simulatedOfflineDesc: 'Conectividade simulada como desconectada. Apenas pacotes baixados exibirão rotas e áudio.',
    deleteConfirm: 'Excluir este pacote de mapas offline do armazenamento do dispositivo?'
  },
  ko: {
    stops: '개 경유지',
    packs: '팩',
    narrator: '해설자',
    stopDuration: '체류',
    monumentSpecs: '유적 상세',
    india: '인도',
    simulatedOfflineDesc: '시뮬레이션 오프라인 모드 활성화됨. 로컬에 다운로드된 지도 팩만 경로와 오디오를 표시합니다.',
    deleteConfirm: '이 오프라인 지도 팩을 장치 저장소에서 삭제하시겠습니까?'
  },
  zh: {
    stops: '处经停点',
    packs: '包',
    narrator: '解说员',
    stopDuration: '停留',
    monumentSpecs: '古迹详情',
    india: '印度',
    simulatedOfflineDesc: '模拟离线模式已激活。仅本地下载的地图包将呈现路线与音频。',
    deleteConfirm: '是否从设备存储中删除此离线地图包？'
  },
  ru: {
    stops: 'остановок',
    packs: 'пакетов',
    narrator: 'Рассказчик',
    stopDuration: 'Остановка',
    monumentSpecs: 'Параметры памятника',
    india: 'ИНДИЯ',
    simulatedOfflineDesc: 'Имитация автономного режима активна. Только загруженные пакеты карт будут отображать маршруты и аудио.',
    deleteConfirm: 'Удалить этот оффлайн-пакет карт из памяти устройства?'
  },
  ar: {
    stops: 'محطات',
    packs: 'حزم',
    narrator: 'الراوي',
    stopDuration: 'مدة التوقف',
    monumentSpecs: 'مواصفات المعلم',
    india: 'الهند',
    simulatedOfflineDesc: 'وضع محاكاة عدم الاتصال نشط. ستعرض حزم الخرائط المحملة محلياً فقط المسارات والتسجيلات الصوتية.',
    deleteConfirm: 'هل تريد حذف حزمة الخرائط غير المتصلة هذه من سعة تخزين الجهاز؟'
  }
};

export const EMERGENCY_CONTACT_TRANSLATIONS: Record<LanguageCode, Record<string, string>> = {
  en: {},
  hi: {
    'Delhi Police Tourist Helpline': 'दिल्ली पुलिस पर्यटक हेल्पलाइन',
    'Agra Tourist Assistance Bureau': 'आगरा पर्यटक सहायता ब्यूरो',
    'Rajasthan Tourism Emergency Control': 'राजस्थान पर्यटन आपातकालीन नियंत्रण',
    'Tamil Nadu Tourism Police Helpdesk': 'तमिलनाडु पर्यटन पुलिस सहायता केंद्र',
    'Thanjavur District Emergency Operation': 'तंजावुर जिला आपातकालीन संचालन',
    'Madurai Temple Security Control Room': 'मदुरै मंदिर सुरक्षा नियंत्रण कक्ष',
    'Maharashtra Tourism Police Bureau': 'महाराष्ट्र पर्यटन पुलिस ब्यूरो',
    'Ajanta Caves Medical & Forest Post': 'अजंता गुफाएं चिकित्सा एवं वन चौकी',
    'Telangana Tourist Police Helpline': 'तेलंगाना पर्यटक पुलिस हेल्पलाइन',
    'Bihar Tourism Police Helpline (Bodh Gaya)': 'बिहार पर्यटन पुलिस हेल्पलाइन (बोधगया)',
    'Nalanda District Tourist Assistance Desk': 'नालंदा जिला पर्यटक सहायता डेस्क',
    'Madhya Pradesh State Tourism Helpline': 'मध्य प्रदेश राज्य पर्यटन हेल्पलाइन',
    'Rajasthan Police Desert Patrol Helpdesk': 'राजस्थान पुलिस मरुस्थल गश्ती सहायता केंद्र',
    'Jaisalmer Golden City Emergency Control': 'जैसलमेर स्वर्ण नगरी आपातकालीन नियंत्रण',
    'Bikaner District Tourist Bureau': 'बीकानेर जिला पर्यटक ब्यूरो',
    'Uttarakhand Disaster Management Control': 'उत्तराखंड आपदा प्रबंधन नियंत्रण',
    'Kedarnath Medical & Rescue Post': 'केदारनाथ चिकित्सा एवं बचाव चौकी',
    'Badrinath Dham Police Station': 'बद्रीनाथ धाम पुलिस स्टेशन'
  },
  fr: {
    'Delhi Police Tourist Helpline': 'Assistance touristique Police de Delhi',
    'Agra Tourist Assistance Bureau': 'Bureau d\'assistance touristique d\'Agra',
    'Rajasthan Tourism Emergency Control': 'Contrôle d\'urgence touristique du Rajasthan',
    'Tamil Nadu Tourism Police Helpdesk': 'Police touristique du Tamil Nadu',
    'Thanjavur District Emergency Operation': 'Opérations d\'urgence du district de Thanjavur',
    'Madurai Temple Security Control Room': 'Sécurité du temple de Madurai',
    'Maharashtra Tourism Police Bureau': 'Bureau de police touristique du Maharashtra',
    'Ajanta Caves Medical & Forest Post': 'Poste médical et forestier des grottes d\'Ajanta',
    'Telangana Tourist Police Helpline': 'Ligne d\'assistance touristique du Telangana',
    'Bihar Tourism Police Helpline (Bodh Gaya)': 'Ligne d\'urgence touristique du Bihar (Bodh Gaya)',
    'Nalanda District Tourist Assistance Desk': 'Bureau d\'assistance touristique de Nalanda',
    'Madhya Pradesh State Tourism Helpline': 'Ligne touristique du Madhya Pradesh',
    'Rajasthan Police Desert Patrol Helpdesk': 'Patrouille du désert de la police du Rajasthan',
    'Jaisalmer Golden City Emergency Control': 'Contrôle d\'urgence de Jaisalmer',
    'Bikaner District Tourist Bureau': 'Bureau touristique du district de Bikaner',
    'Uttarakhand Disaster Management Control': 'Gestion des catastrophes de l\'Uttarakhand',
    'Kedarnath Medical & Rescue Post': 'Poste médical et de secours de Kedarnath',
    'Badrinath Dham Police Station': 'Poste de police de Badrinath Dham'
  },
  ja: {
    'Delhi Police Tourist Helpline': 'デリー警察観光ヘルプライン',
    'Agra Tourist Assistance Bureau': 'アグラ観光案内局',
    'Rajasthan Tourism Emergency Control': 'ラジャスタン州観光緊急センター',
    'Tamil Nadu Tourism Police Helpdesk': 'タミル・ナードゥ州観光警察ヘルプデスク',
    'Thanjavur District Emergency Operation': 'タンジャーヴール地区緊急指令センター',
    'Madurai Temple Security Control Room': 'マドゥライ寺院警備管理室',
    'Maharashtra Tourism Police Bureau': 'マハーラーシュトラ州観光警察局',
    'Ajanta Caves Medical & Forest Post': 'アジャンター石窟群医療・森林管理所',
    'Telangana Tourist Police Helpline': 'テランガーナ観光警察ヘルプライン',
    'Bihar Tourism Police Helpline (Bodh Gaya)': 'ビハール州観光警察（ブッダガヤ）',
    'Nalanda District Tourist Assistance Desk': 'ナーランダー地区観光相談窓口',
    'Madhya Pradesh State Tourism Helpline': 'マディヤ・プラデーシュ州観光ヘルプライン',
    'Rajasthan Police Desert Patrol Helpdesk': 'ラジャスタン警察砂漠パトロール窓口',
    'Jaisalmer Golden City Emergency Control': 'ジャイサルメール緊急指令室',
    'Bikaner District Tourist Bureau': 'ビーカーネール地区観光局',
    'Uttarakhand Disaster Management Control': 'ウッタラーカンド州防災管制センター',
    'Kedarnath Medical & Rescue Post': 'ケーダルナート救護・医療詰所',
    'Badrinath Dham Police Station': 'バドリナート警察署'
  },
  es: {
    'Delhi Police Tourist Helpline': 'Línea de ayuda al turista - Policía de Delhi',
    'Agra Tourist Assistance Bureau': 'Oficina de asistencia al turista de Agra',
    'Rajasthan Tourism Emergency Control': 'Control de emergencias turísticas de Rajastán',
    'Tamil Nadu Tourism Police Helpdesk': 'Policía turística de Tamil Nadu',
    'Thanjavur District Emergency Operation': 'Operaciones de emergencia del distrito de Thanjavur',
    'Madurai Temple Security Control Room': 'Sala de seguridad del templo de Madurai',
    'Maharashtra Tourism Police Bureau': 'Oficina de policía turística de Maharashtra',
    'Ajanta Caves Medical & Forest Post': 'Puesto médico y forestal de las cuevas de Ajanta',
    'Telangana Tourist Police Helpline': 'Línea de policía turística de Telangana',
    'Bihar Tourism Police Helpline (Bodh Gaya)': 'Línea turística de Bihar (Bodh Gaya)',
    'Nalanda District Tourist Assistance Desk': 'Asistencia turística del distrito de Nalanda',
    'Madhya Pradesh State Tourism Helpline': 'Línea turística de Madhya Pradesh',
    'Rajasthan Police Desert Patrol Helpdesk': 'Patrulla del desierto - Policía de Rajastán',
    'Jaisalmer Golden City Emergency Control': 'Control de emergencia de la Ciudad Dorada de Jaisalmer',
    'Bikaner District Tourist Bureau': 'Oficina de turismo del distrito de Bikaner',
    'Uttarakhand Disaster Management Control': 'Control de desastres de Uttarakhand',
    'Kedarnath Medical & Rescue Post': 'Puesto de rescate y médico de Kedarnath',
    'Badrinath Dham Police Station': 'Estación de policía de Badrinath Dham'
  },
  de: {
    'Delhi Police Tourist Helpline': 'Touristen-Helpline der Polizei von Delhi',
    'Agra Tourist Assistance Bureau': 'Touristenhilfebüro Agra',
    'Rajasthan Tourism Emergency Control': 'Tourismus-Notfallzentrale Rajasthan',
    'Tamil Nadu Tourism Police Helpdesk': 'Touristenpolizei Tamil Nadu',
    'Thanjavur District Emergency Operation': 'Bezirksnotfalleinsatz Thanjavur',
    'Madurai Temple Security Control Room': 'Sicherheitsleitstelle des Madurai-Tempels',
    'Maharashtra Tourism Police Bureau': 'Touristenpolizeibüro Maharashtra',
    'Ajanta Caves Medical & Forest Post': 'Sanitäts- und Forstposten Ajanta-Höhlen',
    'Telangana Tourist Police Helpline': 'Touristenpolizei-Helpline Telangana',
    'Bihar Tourism Police Helpline (Bodh Gaya)': 'Touristenpolizei Bihar (Bodh Gaya)',
    'Nalanda District Tourist Assistance Desk': 'Touristenberatung Nalanda',
    'Madhya Pradesh State Tourism Helpline': 'Tourismus-Helpline Madhya Pradesh',
    'Rajasthan Police Desert Patrol Helpdesk': 'Wüstenpatrouille der Polizei von Rajasthan',
    'Jaisalmer Golden City Emergency Control': 'Notfallkontrolle Jaisalmer Goldene Stadt',
    'Bikaner District Tourist Bureau': 'Tourismusbüro Bezirk Bikaner',
    'Uttarakhand Disaster Management Control': 'Katastrophenschutzkontrolle Uttarakhand',
    'Kedarnath Medical & Rescue Post': 'Sanitäts- und Rettungsposten Kedarnath',
    'Badrinath Dham Police Station': 'Polizeistation Badrinath Dham'
  },
  it: {
    'Delhi Police Tourist Helpline': 'Assistenza turistica Polizia di Delhi',
    'Agra Tourist Assistance Bureau': 'Ufficio assistenza turistica di Agra',
    'Rajasthan Tourism Emergency Control': 'Centrale emergenze turistiche del Rajasthan',
    'Tamil Nadu Tourism Police Helpdesk': 'Polizia turistica del Tamil Nadu',
    'Thanjavur District Emergency Operation': 'Operazioni di emergenza distretto di Thanjavur',
    'Madurai Temple Security Control Room': 'Controllo sicurezza del tempio di Madurai',
    'Maharashtra Tourism Police Bureau': 'Ufficio polizia turistica del Maharashtra',
    'Ajanta Caves Medical & Forest Post': 'Posto medico e forestale grotte di Ajanta',
    'Telangana Tourist Police Helpline': 'Helpline polizia turistica del Telangana',
    'Bihar Tourism Police Helpline (Bodh Gaya)': 'Helpline turistica Bihar (Bodh Gaya)',
    'Nalanda District Tourist Assistance Desk': 'Assistenza turistica distretto di Nalanda',
    'Madhya Pradesh State Tourism Helpline': 'Helpline turistica del Madhya Pradesh',
    'Rajasthan Police Desert Patrol Helpdesk': 'Pattuglia del deserto Polizia del Rajasthan',
    'Jaisalmer Golden City Emergency Control': 'Controllo emergenze Jaisalmer Città d\'Oro',
    'Bikaner District Tourist Bureau': 'Ufficio turistico distretto di Bikaner',
    'Uttarakhand Disaster Management Control': 'Gestione disastri dell\'Uttarakhand',
    'Kedarnath Medical & Rescue Post': 'Posto medico e soccorso di Kedarnath',
    'Badrinath Dham Police Station': 'Stazione di polizia di Badrinath Dham'
  },
  pt: {
    'Delhi Police Tourist Helpline': 'Ajuda ao turista da Polícia de Déli',
    'Agra Tourist Assistance Bureau': 'Posto de atendimento turístico de Agra',
    'Rajasthan Tourism Emergency Control': 'Controle de emergência turística do Rajastão',
    'Tamil Nadu Tourism Police Helpdesk': 'Polícia turística de Tâmil Nadu',
    'Thanjavur District Emergency Operation': 'Operações de emergência do distrito de Thanjavur',
    'Madurai Temple Security Control Room': 'Sala de segurança do templo de Madurai',
    'Maharashtra Tourism Police Bureau': 'Posto policial turístico de Maharashtra',
    'Ajanta Caves Medical & Forest Post': 'Posto médico e florestal das cavernas de Ajanta',
    'Telangana Tourist Police Helpline': 'Linha direta de turismo de Telangana',
    'Bihar Tourism Police Helpline (Bodh Gaya)': 'Polícia de turismo de Bihar (Bodh Gaya)',
    'Nalanda District Tourist Assistance Desk': 'Atendimento ao turista de Nalanda',
    'Madhya Pradesh State Tourism Helpline': 'Linha turística de Madhya Pradesh',
    'Rajasthan Police Desert Patrol Helpdesk': 'Patrulha do deserto da Polícia do Rajastão',
    'Jaisalmer Golden City Emergency Control': 'Central de emergência da Cidade Dourada de Jaisalmer',
    'Bikaner District Tourist Bureau': 'Secretaria de turismo do distrito de Bikaner',
    'Uttarakhand Disaster Management Control': 'Controle de desastres de Uttarakhand',
    'Kedarnath Medical & Rescue Post': 'Posto médico e de resgate de Kedarnath',
    'Badrinath Dham Police Station': 'Delegacia de polícia de Badrinath Dham'
  },
  ko: {
    'Delhi Police Tourist Helpline': '델리 경찰 관광 헬프라인',
    'Agra Tourist Assistance Bureau': '아그라 관광 안내소',
    'Rajasthan Tourism Emergency Control': '라자스탄 관광 긴급 통제 센터',
    'Tamil Nadu Tourism Police Helpdesk': '타밀나두 관광 경찰 데스크',
    'Thanjavur District Emergency Operation': '탄자부르 지구 긴급 운영국',
    'Madurai Temple Security Control Room': '마두라이 사원 보안 상황실',
    'Maharashtra Tourism Police Bureau': '마하라슈트라 관광 경찰국',
    'Ajanta Caves Medical & Forest Post': '아잔타 석굴 의료 및 산림 경비소',
    'Telangana Tourist Police Helpline': '텔랑가나 관광 경찰 헬프라인',
    'Bihar Tourism Police Helpline (Bodh Gaya)': '비하르 관광 경찰 (보드가야)',
    'Nalanda District Tourist Assistance Desk': '날란다 지구 관광 지원 데스크',
    'Madhya Pradesh State Tourism Helpline': '마디아프라데시 관광 헬프라인',
    'Rajasthan Police Desert Patrol Helpdesk': '라자스탄 경찰 사막 순찰대',
    'Jaisalmer Golden City Emergency Control': '자이살메르 황금 도시 비상 통제실',
    'Bikaner District Tourist Bureau': '비카네르 지구 관광국',
    'Uttarakhand Disaster Management Control': '우타라칸드 재난 관리 통제소',
    'Kedarnath Medical & Rescue Post': '케다르나트 의료 및 구조소',
    'Badrinath Dham Police Station': '바드리나트 담 경찰서'
  },
  zh: {
    'Delhi Police Tourist Helpline': '德里警方旅游援助热线',
    'Agra Tourist Assistance Bureau': '阿格拉旅游协助局',
    'Rajasthan Tourism Emergency Control': '拉贾斯坦邦旅游应急指挥中心',
    'Tamil Nadu Tourism Police Helpdesk': '泰米尔纳德邦旅游警察服务台',
    'Thanjavur District Emergency Operation': '坦贾武尔县应急指挥中心',
    'Madurai Temple Security Control Room': '马杜赖神庙安防监控室',
    'Maharashtra Tourism Police Bureau': '马哈拉施特拉邦旅游警察局',
    'Ajanta Caves Medical & Forest Post': '阿旃陀石窟医疗与森林哨所',
    'Telangana Tourist Police Helpline': '特伦甘纳邦旅游警察热线',
    'Bihar Tourism Police Helpline (Bodh Gaya)': '比哈尔邦旅游警察热线（菩提伽耶）',
    'Nalanda District Tourist Assistance Desk': '那烂陀县旅游协助服务台',
    'Madhya Pradesh State Tourism Helpline': '中央邦旅游援助热线',
    'Rajasthan Police Desert Patrol Helpdesk': '拉贾斯坦警方沙漠巡逻服务台',
    'Jaisalmer Golden City Emergency Control': '斋沙默尔金城应急指挥中心',
    'Bikaner District Tourist Bureau': '比卡内尔县旅游管理局',
    'Uttarakhand Disaster Management Control': '北阿坎德邦灾害管理应急中心',
    'Kedarnath Medical & Rescue Post': '凯达尔纳特医疗急救哨所',
    'Badrinath Dham Police Station': '巴德里纳特达姆警察局'
  },
  ru: {
    'Delhi Police Tourist Helpline': 'Туристическая горячая линия полиции Дели',
    'Agra Tourist Assistance Bureau': 'Бюро помощи туристам в Агре',
    'Rajasthan Tourism Emergency Control': 'Диспетчерская служба туризма Раджастана',
    'Tamil Nadu Tourism Police Helpdesk': 'Туристическая полиция Тамилнада',
    'Thanjavur District Emergency Operation': 'Оперативный штаб ЧС округа Тханджавур',
    'Madurai Temple Security Control Room': 'Служба безопасности храма Мадурай',
    'Maharashtra Tourism Police Bureau': 'Бюро туристической полиции Махараштры',
    'Ajanta Caves Medical & Forest Post': 'Медико-лесной пост в пещерах Аджанта',
    'Telangana Tourist Police Helpline': 'Горячая линия туристической полиции Теланганы',
    'Bihar Tourism Police Helpline (Bodh Gaya)': 'Туристическая полиция Бихара (Бодх-Гая)',
    'Nalanda District Tourist Assistance Desk': 'Стойка помощи туристам округа Наланда',
    'Madhya Pradesh State Tourism Helpline': 'Туристическая линия Мадхья-Прадеш',
    'Rajasthan Police Desert Patrol Helpdesk': 'Пункт пустынного патруля полиции Раджастана',
    'Jaisalmer Golden City Emergency Control': 'Служба экстренной помощи Джайсалмера',
    'Bikaner District Tourist Bureau': 'Туристическое бюро округа Биканер',
    'Uttarakhand Disaster Management Control': 'Управление ликвидации ЧС Уттаракханда',
    'Kedarnath Medical & Rescue Post': 'Медицинско-спасательный пост Кедарнатха',
    'Badrinath Dham Police Station': 'Полицейский участок Бадринатх Дхам'
  },
  ar: {
    'Delhi Police Tourist Helpline': 'خط مساعدة شرطة دلهي السياحية',
    'Agra Tourist Assistance Bureau': 'مكتب المساعدة السياحية في أغرا',
    'Rajasthan Tourism Emergency Control': 'مركز طوارئ السياحة في راجستان',
    'Tamil Nadu Tourism Police Helpdesk': 'مكتب شرطة السياحة في تاميل نادو',
    'Thanjavur District Emergency Operation': 'عمليات الطوارئ في منطقة ثانجافور',
    'Madurai Temple Security Control Room': 'غرفة التحكم الأمني في معبد مادوراي',
    'Maharashtra Tourism Police Bureau': 'مكتب شرطة السياحة في ماهاراشترا',
    'Ajanta Caves Medical & Forest Post': 'المركز الطبي والغابي لكهوف أجانتا',
    'Telangana Tourist Police Helpline': 'خط مساعدة شرطة السياحة في تيلانجانا',
    'Bihar Tourism Police Helpline (Bodh Gaya)': 'خط مساعدة سياحة بيهار (بود غايا)',
    'Nalanda District Tourist Assistance Desk': 'مكتب المساعدة السياحية في نالاندا',
    'Madhya Pradesh State Tourism Helpline': 'خط مساعدة السياحة في ماديا براديش',
    'Rajasthan Police Desert Patrol Helpdesk': 'مكتب دورية الصحراء لشرطة راجستان',
    'Jaisalmer Golden City Emergency Control': 'غرفة طوارئ المدينة الذهبية جايسالمر',
    'Bikaner District Tourist Bureau': 'مكتب السياحة في منطقة بيكانير',
    'Uttarakhand Disaster Management Control': 'إدارة الكوارث في أوتاراخند',
    'Kedarnath Medical & Rescue Post': 'مركز كيدارناث الطبي والإنقاذ',
    'Badrinath Dham Police Station': 'مركز شرطة بدرينات دهام'
  }
};

export const NARRATOR_TRANSLATIONS: Record<LanguageCode, Record<string, string>> = {
  en: {},
  hi: {
    'Amina Khan (Mughal Heritage Historian)': 'अमीना खान (मुगल विरासत इतिहासकार)',
    'Dr. S. Sundararajan (Archaeological Survey of India)': 'डॉ. एस. सुंदरराजन (भारतीय पुरातत्व सर्वेक्षण)',
    'Zeenat Jahan (Deccan Heritage Archivist)': 'ज़ीनत जहाँ (दक्कन विरासत पुरालेखपाल)',
    'Venerable Dhammapala (Pali Text Scholar)': 'भदंत धम्मपाल (पालि ग्रंथ विद्वान)',
    'Rawat Singh (Marwar Ballad Bard)': 'रावत सिंह (मारवाड़ गाथा गायक)',
    'Swami Vedananda': 'स्वामी वेदानंद'
  },
  fr: {
    'Amina Khan (Mughal Heritage Historian)': 'Amina Khan (Historienne du patrimoine moghol)',
    'Dr. S. Sundararajan (Archaeological Survey of India)': 'Dr. S. Sundararajan (Service archéologique de l\'Inde)',
    'Zeenat Jahan (Deccan Heritage Archivist)': 'Zeenat Jahan (Archiviste du patrimoine du Deccan)',
    'Venerable Dhammapala (Pali Text Scholar)': 'Vénérable Dhammapala (Spécialiste des textes pali)',
    'Rawat Singh (Marwar Ballad Bard)': 'Rawat Singh (Barde des ballades du Marwar)',
    'Swami Vedananda': 'Swami Vedananda'
  },
  ja: {
    'Amina Khan (Mughal Heritage Historian)': 'アミナ・カーン（ムガル遺産歴史学者）',
    'Dr. S. Sundararajan (Archaeological Survey of India)': 'S. スンダララジャン博士（インド考古調査局）',
    'Zeenat Jahan (Deccan Heritage Archivist)': 'ジーナット・ジャハン（デカン遺産アーキビスト）',
    'Venerable Dhammapala (Pali Text Scholar)': 'ダンマパーラ尊者（パーリ語文献学者）',
    'Rawat Singh (Marwar Ballad Bard)': 'ラワット・シン（マルワール民謡吟遊詩人）',
    'Swami Vedananda': 'スワミ・ヴェダナンダ'
  },
  es: {
    'Amina Khan (Mughal Heritage Historian)': 'Amina Khan (Historiadora del patrimonio mogol)',
    'Dr. S. Sundararajan (Archaeological Survey of India)': 'Dr. S. Sundararajan (Servicio Arqueológico de la India)',
    'Zeenat Jahan (Deccan Heritage Archivist)': 'Zeenat Jahan (Archivera del patrimonio de Deccan)',
    'Venerable Dhammapala (Pali Text Scholar)': 'Venerable Dhammapala (Erudito en textos pali)',
    'Rawat Singh (Marwar Ballad Bard)': 'Rawat Singh (Bardo de baladas de Marwar)',
    'Swami Vedananda': 'Swami Vedananda'
  },
  de: {
    'Amina Khan (Mughal Heritage Historian)': 'Amina Khan (Mogul-Historikerin)',
    'Dr. S. Sundararajan (Archaeological Survey of India)': 'Dr. S. Sundararajan (Archäologischer Dienst Indiens)',
    'Zeenat Jahan (Deccan Heritage Archivist)': 'Zeenat Jahan (Dekkan-Kulturerbe-Archivarin)',
    'Venerable Dhammapala (Pali Text Scholar)': 'Ehrwürdiger Dhammapala (Pali-Gelehrter)',
    'Rawat Singh (Marwar Ballad Bard)': 'Rawat Singh (Marwar-Barde)',
    'Swami Vedananda': 'Swami Vedananda'
  },
  it: {
    'Amina Khan (Mughal Heritage Historian)': 'Amina Khan (Storica del patrimonio Moghul)',
    'Dr. S. Sundararajan (Archaeological Survey of India)': 'Dott. S. Sundararajan (Soprintendenza Archeologica dell\'India)',
    'Zeenat Jahan (Deccan Heritage Archivist)': 'Zeenat Jahan (Archivista del patrimonio del Deccan)',
    'Venerable Dhammapala (Pali Text Scholar)': 'Venerabile Dhammapala (Studioso di testi pali)',
    'Rawat Singh (Marwar Ballad Bard)': 'Rawat Singh (Bardo di ballate del Marwar)',
    'Swami Vedananda': 'Swami Vedananda'
  },
  pt: {
    'Amina Khan (Mughal Heritage Historian)': 'Amina Khan (Historiadora do patrimônio mogol)',
    'Dr. S. Sundararajan (Archaeological Survey of India)': 'Dr. S. Sundararajan (Serviço Arqueológico da Índia)',
    'Zeenat Jahan (Deccan Heritage Archivist)': 'Zeenat Jahan (Arquivista do patrimônio de Deccan)',
    'Venerable Dhammapala (Pali Text Scholar)': 'Venerável Dhammapala (Estudioso de textos páli)',
    'Rawat Singh (Marwar Ballad Bard)': 'Rawat Singh (Bardo de baladas de Marwar)',
    'Swami Vedananda': 'Swami Vedananda'
  },
  ko: {
    'Amina Khan (Mughal Heritage Historian)': '아미나 칸 (무굴 제국 문화유산 역사가)',
    'Dr. S. Sundararajan (Archaeological Survey of India)': 'S. 순다라라잔 박사 (인도 고고학 연구소)',
    'Zeenat Jahan (Deccan Heritage Archivist)': '지나트 자한 (데칸 문화유산 기록보관사)',
    'Venerable Dhammapala (Pali Text Scholar)': '담마팔라 스님 (팔리어 문헌 학자)',
    'Rawat Singh (Marwar Ballad Bard)': '라와트 싱 (마르와르 서사시인)',
    'Swami Vedananda': '스와미 베다난다'
  },
  zh: {
    'Amina Khan (Mughal Heritage Historian)': '阿米娜·汗（莫卧儿遗产历史学家）',
    'Dr. S. Sundararajan (Archaeological Survey of India)': 'S·桑德拉拉詹博士（印度考古研究所）',
    'Zeenat Jahan (Deccan Heritage Archivist)': '泽纳特·贾汉（德干文化遗产档案员）',
    'Venerable Dhammapala (Pali Text Scholar)': '达摩波罗尊者（巴利语文献学者）',
    'Rawat Singh (Marwar Ballad Bard)': '拉瓦特·辛格（马尔瓦尔吟游诗人）',
    'Swami Vedananda': '斯瓦米·吠陀南达'
  },
  ru: {
    'Amina Khan (Mughal Heritage Historian)': 'Амина Хан (Историк могольского наследия)',
    'Dr. S. Sundararajan (Archaeological Survey of India)': 'Д-р С. Сундарараджан (Археологическое управление Индии)',
    'Zeenat Jahan (Deccan Heritage Archivist)': 'Зинат Джахан (Архивист наследия Декана)',
    'Venerable Dhammapala (Pali Text Scholar)': 'Достопочтенный Дхаммапала (Исследователь палийских текстов)',
    'Rawat Singh (Marwar Ballad Bard)': 'Рават Сингх (Бард баллад Марвара)',
    'Swami Vedananda': 'Свами Ведананда'
  },
  ar: {
    'Amina Khan (Mughal Heritage Historian)': 'أمينة خان (مؤرخة التراث المغولي)',
    'Dr. S. Sundararajan (Archaeological Survey of India)': 'د. س. سونداراراجان (هيئة المسح الأثري الهندية)',
    'Zeenat Jahan (Deccan Heritage Archivist)': 'زينات جهان (أمينة أرشيف تراث الدكن)',
    'Venerable Dhammapala (Pali Text Scholar)': 'الراهب الجليل دهامابالا (عالم النصوص البالية)',
    'Rawat Singh (Marwar Ballad Bard)': 'راوات سينغ (منشد ملحمي من ماروار)',
    'Swami Vedananda': 'سوامي فيداناندا'
  }
};

export const DOWNLOAD_STEP_MESSAGES: Record<LanguageCode, {
  starting: string;
  tileCaching: string;
  waypoints: string;
  audioGuide: string;
  emergency: string;
  finalizing: string;
}> = {
  en: {
    starting: 'Starting offline map pack download...',
    tileCaching: 'Initializing offline tile caching & bounds...',
    waypoints: 'Downloading vector polyline & route waypoints...',
    audioGuide: 'Caching offline audio guide & narrations...',
    emergency: 'Indexing emergency contacts & monument historical summaries...',
    finalizing: 'Finalizing compressed offline map package...'
  },
  hi: {
    starting: 'ऑफ़लाइन मानचित्र पैकेज डाउनलोड शुरू हो रहा है...',
    tileCaching: 'ऑफ़लाइन टाइल कैशिंग एवं सीमाएं प्रारंभ की जा रही हैं...',
    waypoints: 'वेक्टर पॉलीलाइन एवं मार्ग वेपॉइंट डाउनलोड हो रहे हैं...',
    audioGuide: 'ऑफ़लाइन ऑडियो गाइड एवं आख्यान कैश किए जा रहे हैं...',
    emergency: 'आपातकालीन संपर्क एवं स्मारक ऐतिहासिक सारांश अनुक्रमित हो रहे हैं...',
    finalizing: 'संपीड़ित ऑफ़लाइन मानचित्र पैकेज को अंतिम रूप दिया जा रहा है...'
  },
  fr: {
    starting: 'Démarrage du téléchargement du pack hors ligne...',
    tileCaching: 'Initialisation de la mise en cache des tuiles et délimitations...',
    waypoints: 'Téléchargement de la polyligne vectorielle et des points de passage...',
    audioGuide: 'Mise en cache du guide audio hors ligne et des récits...',
    emergency: 'Indexation des contacts d\'urgence et résumés historiques...',
    finalizing: 'Finalisation du pack cartographique hors ligne compressé...'
  },
  ja: {
    starting: 'オフラインマップパックのダウンロードを開始しています...',
    tileCaching: 'オフラインタイルのキャッシュと範囲を初期化中...',
    waypoints: 'ベクターポリラインとルートウェイポイントをダウンロード中...',
    audioGuide: 'オフライン音声ガイドとナレーションをキャッシュ中...',
    emergency: '緊急連絡先と記念碑の歴史的概要のインデックスを作成中...',
    finalizing: '圧縮されたオフラインマップパッケージを最終処理中...'
  },
  es: {
    starting: 'Iniciando descarga del paquete de mapas fuera de línea...',
    tileCaching: 'Inicializando almacenamiento en caché de mosaicos y límites...',
    waypoints: 'Descargando polilínea vectorial y puntos de ruta...',
    audioGuide: 'Almacenando en caché audioguía y narraciones sin conexión...',
    emergency: 'Indexando contactos de emergencia y resúmenes históricos...',
    finalizing: 'Finalizando el paquete de mapas sin conexión comprimido...'
  },
  de: {
    starting: 'Download des Offline-Kartenpakets wird gestartet...',
    tileCaching: 'Offline-Kachel-Caching und Grenzen werden initialisiert...',
    waypoints: 'Vektor-Polylinie und Routen-Wegpunkte werden heruntergeladen...',
    audioGuide: 'Offline-Audioguide und Erzählungen werden zwischengespeichert...',
    emergency: 'Notfallkontakte und historische Zusammenfassungen werden indiziert...',
    finalizing: 'Komprimiertes Offline-Kartenpaket wird fertiggestellt...'
  },
  it: {
    starting: 'Avvio download del pacchetto mappe offline...',
    tileCaching: 'Inizializzazione della memorizzazione nella cache delle tessere...',
    waypoints: 'Download della polilinea vettoriale e dei waypoint del percorso...',
    audioGuide: 'Memorizzazione nella cache di audioguida e narrazioni offline...',
    emergency: 'Indicizzazione dei contatti di emergenza e dei riepiloghi storici...',
    finalizing: 'Finalizzazione del pacchetto mappa offline compresso...'
  },
  pt: {
    starting: 'Iniciando download do pacote de mapas offline...',
    tileCaching: 'Inicializando cache de blocos offline e limites...',
    waypoints: 'Baixando polilinha vetorial e waypoints da rota...',
    audioGuide: 'Armazenando em cache guia de áudio e narrações offline...',
    emergency: 'Indexando contatos de emergência e resumos históricos...',
    finalizing: 'Finalizando pacote de mapas compactado offline...'
  },
  ko: {
    starting: '오프라인 지도 팩 다운로드 시작 중...',
    tileCaching: '오프라인 타일 캐싱 및 범위 초기화 중...',
    waypoints: '벡터 폴리라인 및 경로 경유지 다운로드 중...',
    audioGuide: '오프라인 음성 가이드 및 해설 캐싱 중...',
    emergency: '비상 연락망 및 유적 역사 요약본 색인 중...',
    finalizing: '압축된 오프라인 지도 팩 마무리 중...'
  },
  zh: {
    starting: '正在开始下载离线地图包...',
    tileCaching: '正在初始化离线瓦片缓存与地理边界...',
    waypoints: '正在下载矢量折线及路线航路点...',
    audioGuide: '正在缓存离线语音导览与解说...',
    emergency: '正在建立紧急联络方式与古迹历史摘要索引...',
    finalizing: '正在完成压缩离线地图包生成...'
  },
  ru: {
    starting: 'Запуск загрузки пакета оффлайн-карт...',
    tileCaching: 'Инициализация кэширования тайлов и границ оффлайн...',
    waypoints: 'Загрузка векторной полилинии и путевых точек маршрута...',
    audioGuide: 'Кэширование оффлайн-аудиогида и повествований...',
    emergency: 'Индексация экстренных контактов и исторических справок...',
    finalizing: 'Завершение создания сжатого пакета оффлайн-карт...'
  },
  ar: {
    starting: 'بدء تنزيل حزمة الخريطة دون اتصال...',
    tileCaching: 'تهيئة التخزين المؤقت للبلاطات والحدود دون اتصال...',
    waypoints: 'تنزيل الخط المتعدد المتجهي ونقاط مسار الرحلة...',
    audioGuide: 'التخزين المؤقت للدليل الصوتي والروايات دون اتصال...',
    emergency: 'فهرسة جهات اتصال الطوارئ والملخصات التاريخية للمعالم...',
    finalizing: 'وضع اللمسات النهائية على حزمة الخريطة المضغوطة دون اتصال...'
  }
};

export function getDownloadStepText(progress: number, lang: LanguageCode | string = 'en'): string {
  const code = (lang || 'en') as LanguageCode;
  const dict = DOWNLOAD_STEP_MESSAGES[code] || DOWNLOAD_STEP_MESSAGES.en;
  if (progress <= 15) return dict.starting;
  if (progress <= 35) return dict.tileCaching;
  if (progress <= 60) return dict.waypoints;
  if (progress <= 85) return dict.audioGuide;
  if (progress < 100) return dict.emergency;
  return dict.finalizing;
}

export function getRegionLabel(region: string, lang: LanguageCode | string = 'en'): string {
  const code = (lang || 'en') as LanguageCode;
  return REGION_NAMES[code]?.[region] || REGION_NAMES.en[region] || region;
}

export function getOfflineUIString(
  key: keyof typeof OFFLINE_UI_STRINGS['en'],
  lang: LanguageCode | string = 'en'
): string {
  const code = (lang || 'en') as LanguageCode;
  return OFFLINE_UI_STRINGS[code]?.[key] || OFFLINE_UI_STRINGS.en[key] || '';
}

export function getLocalizedRoute(route: HeritageRoute, language: LanguageCode | string = 'en'): HeritageRoute {
  if (!route) return route;
  const lang = (language || 'en') as LanguageCode;
  const t = route.translations?.[lang] || ROUTE_TRANSLATIONS[lang]?.[route.id];

  const emergencyContacts = (route.offlineEmergencyContacts || []).map((c) => ({
    title: EMERGENCY_CONTACT_TRANSLATIONS[lang]?.[c.title] || c.title,
    number: c.number
  }));

  const narrator = route.offlineAudioGuideSnippet?.narrator
    ? (NARRATOR_TRANSLATIONS[lang]?.[route.offlineAudioGuideSnippet.narrator] || route.offlineAudioGuideSnippet.narrator)
    : undefined;

  if (!t) {
    return {
      ...route,
      offlineEmergencyContacts: emergencyContacts,
      offlineAudioGuideSnippet: {
        ...route.offlineAudioGuideSnippet,
        narrator: narrator || route.offlineAudioGuideSnippet.narrator
      }
    };
  }

  return {
    ...route,
    name: t.name || route.name,
    subtitle: t.subtitle || route.subtitle,
    region: (t.region as any) || route.region,
    estimatedDuration: t.estimatedDuration || route.estimatedDuration,
    description: t.description || route.description,
    waypoints: route.waypoints.map((wp) => {
      const wpT = t.waypoints?.[wp.id];
      if (!wpT) return wp;
      return {
        ...wp,
        name: wpT.name || wp.name,
        description: wpT.description || wp.description,
        tips: wpT.tips || wp.tips,
        recommendedStopDuration: wpT.recommendedStopDuration || wp.recommendedStopDuration
      };
    }),
    offlineAudioGuideSnippet: {
      ...route.offlineAudioGuideSnippet,
      title: t.offlineAudioGuideSnippet?.title || route.offlineAudioGuideSnippet.title,
      transcript: t.offlineAudioGuideSnippet?.transcript || route.offlineAudioGuideSnippet.transcript,
      narrator: t.offlineAudioGuideSnippet?.narrator || narrator || route.offlineAudioGuideSnippet.narrator
    },
    offlineEmergencyContacts: t.offlineEmergencyContacts || emergencyContacts,
    offlineHighlights: t.offlineHighlights || route.offlineHighlights
  };
}
