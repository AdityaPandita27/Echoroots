import { HeritageRoute } from '../types';

export const HERITAGE_ROUTES_DATABASE: HeritageRoute[] = [
  {
    id: 'golden-triangle',
    name: 'Golden Triangle Heritage Circuit',
    subtitle: 'Delhi • Agra • Jaipur • Amer',
    region: 'North',
    totalDistanceKm: 720,
    estimatedDuration: '4 - 5 Days',
    description: 'India’s most famous historic corridor spanning Mughal imperial capitals, Rajput hill forts, and marble mausoleums. Complete offline vector tiles, turn-by-turn waypoint coordinates, and voice briefings included.',
    downloadSizeMB: 18.4,
    coverImage: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
    waypoints: [
      {
        id: 'gt-w1',
        name: 'New Delhi (Red Fort & Qutub Minar)',
        coordinates: { lat: 28.6562, lng: 77.2410 },
        monumentId: 'red-fort',
        type: 'start',
        description: 'Begin at Shah Jahan’s sandstone citadel in Old Delhi, then move south to the 73m Qutub Minar complex.',
        tips: 'Start by 07:30 AM to beat Delhi ring road traffic.',
        recommendedStopDuration: '4 Hours'
      },
      {
        id: 'gt-w2',
        name: 'Vrindavan Heritage Corridor',
        coordinates: { lat: 27.5706, lng: 77.6975 },
        type: 'scenic_stop',
        description: 'Ancient temple town along the Yamuna riverbank with 16th-century red sandstone shrines.',
        tips: 'Try traditional Yamuna riverbank pedas and tea.',
        recommendedStopDuration: '1.5 Hours'
      },
      {
        id: 'gt-w3',
        name: 'Agra Fort & Taj Mahal',
        coordinates: { lat: 27.1751, lng: 78.0421 },
        monumentId: 'taj-mahal',
        type: 'monument',
        description: 'Pristine white marble Mughal masterpiece on the banks of the Yamuna.',
        tips: 'Carry offline digital ticket QR code. No large backpacks allowed.',
        recommendedStopDuration: '3.5 Hours'
      },
      {
        id: 'gt-w4',
        name: 'Fatehpur Sikri Ghost City',
        coordinates: { lat: 27.0945, lng: 77.6713 },
        monumentId: 'fatehpur-sikri',
        type: 'monument',
        description: 'Akbar’s abandoned red sandstone imperial capital featuring the towering Buland Darwaza.',
        tips: 'Use the official electric shuttle from the parking base.',
        recommendedStopDuration: '2 Hours'
      },
      {
        id: 'gt-w5',
        name: 'Jaipur Pink City & Amer Fort',
        coordinates: { lat: 26.9855, lng: 75.8513 },
        monumentId: 'amer-fort',
        type: 'end',
        description: 'Crown of Rajasthan featuring honeycomb Hawa Mahal, Jal Mahal lake palace, and hilltop Amer Fort.',
        tips: 'Light show at Amer Fort starts at 07:00 PM.',
        recommendedStopDuration: 'full_day'
      }
    ],
    routePathCoordinates: [
      [28.6562, 77.2410],
      [28.5244, 77.1855],
      [27.5706, 77.6975],
      [27.1751, 78.0421],
      [27.0945, 77.6713],
      [27.0069, 76.6064],
      [26.9855, 75.8513],
      [26.9124, 75.7873]
    ],
    offlineAudioGuideSnippet: {
      title: 'Golden Triangle Offline Voice Briefing',
      narrator: 'Pandit Rajesh Sharma',
      duration: '4m 12s',
      transcript: 'Welcome to the Golden Triangle offline journey. As you leave Delhi along the Yamuna Expressway towards Agra, observe how the landscape transforms from modern suburban architecture to rich agricultural plains that supplied imperial Mughal kitchens for three centuries. Prepare for your arrival at Agra by keeping your downloaded offline ticket pass ready.'
    },
    offlineEmergencyContacts: [
      { title: 'Tourist Helpline Delhi-Agra-Jaipur', number: '1363' },
      { title: 'Highway Emergency Response (NH44/NH21)', number: '1033' },
      { title: 'Rajasthan Tourism Police', number: '0141-2820556' }
    ],
    offlineHighlights: [
      '3 UNESCO World Heritage Monuments mapped',
      'Step-by-step Yamuna Expressway & NH21 offline navigation',
      'Offline audio narration for Taj Mahal sunset spots',
      'Fuel stations & heritage dhabas index'
    ],
    offlineTileBounds: {
      minLat: 26.5,
      maxLat: 29.0,
      minLng: 75.5,
      maxLng: 78.5
    }
  },
  {
    id: 'chola-dynasty',
    name: 'Chola Dynastic Temple Trail',
    subtitle: 'Kanchipuram • Thanjavur • Madurai',
    region: 'South',
    totalDistanceKm: 460,
    estimatedDuration: '3 - 4 Days',
    description: 'Traverse Tamil Nadu’s sacred temple belt exploring Dravidian stone engineering, soaring gopurams, and 1,000-year-old Chola bronzes.',
    downloadSizeMB: 15.8,
    coverImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Madurai_Meenakshi_Amman_Temple_Gopuram.jpg?width=1200',
    waypoints: [
      {
        id: 'cd-w1',
        name: 'Kanchipuram City of 1,000 Temples',
        coordinates: { lat: 12.8342, lng: 79.7036 },
        type: 'start',
        description: 'Ancient Silk town renowned for Pallava and Chola stone temples like Kailasanathar.',
        tips: 'Dress conservatively; footwear must be removed at temple outer gates.',
        recommendedStopDuration: '3 Hours'
      },
      {
        id: 'cd-w2',
        name: 'Gangaikonda Cholapuram',
        coordinates: { lat: 11.2062, lng: 79.4497 },
        type: 'monument',
        description: 'Rajendra Chola’s victory temple built to commemorate bringing sacred Ganges water to the south.',
        tips: 'Serene, peaceful garden setting ideal for mid-day walk.',
        recommendedStopDuration: '2 Hours'
      },
      {
        id: 'cd-w3',
        name: 'Brihadisvara Temple, Thanjavur',
        coordinates: { lat: 10.7870, lng: 79.1378 },
        monumentId: 'brihadisvara-temple',
        type: 'monument',
        description: 'Great Living Chola Temple featuring an 80-ton granite capstone on a 66m vimana tower.',
        tips: 'Visit around 05:00 PM to watch the granite tower glow deep golden in sunset light.',
        recommendedStopDuration: '3.5 Hours'
      },
      {
        id: 'cd-w4',
        name: 'Meenakshi Amman Temple, Madurai',
        coordinates: { lat: 9.9195, lng: 78.1193 },
        monumentId: 'meenakshi-temple',
        type: 'end',
        description: 'Vibrant city temple complex with 14 towering gopurams adorned with thousands of painted sculptures.',
        tips: 'Mobile phones are restricted inside inner corridors; use designated lockers.',
        recommendedStopDuration: '4 Hours'
      }
    ],
    routePathCoordinates: [
      [12.8342, 79.7036],
      [11.3992, 79.6936],
      [11.2062, 79.4497],
      [10.7870, 79.1378],
      [9.9195, 78.1193]
    ],
    offlineAudioGuideSnippet: {
      title: 'Chola Architecture & Bronze Casting Masterclass',
      narrator: 'Dr. Meenakshi Sundaram',
      duration: '3m 45s',
      transcript: 'The Chola emperors conquered ocean trade routes extending across Sri Lanka and Southeast Asia. Their architectural hallmark was pure granite masonry joined without mortar, designed to withstand centuries of monsoonal rains.'
    },
    offlineEmergencyContacts: [
      { title: 'Tamil Nadu Tourism Helpline', number: '1800-425-31111' },
      { title: 'Madurai Heritage Police Assistance', number: '0452-2346300' }
    ],
    offlineHighlights: [
      'Map of 4 Great Living Chola UNESCO shrines',
      'Granite stone acoustic acoustics audio recordings',
      'Temple dress code guidelines & timing charts'
    ],
    offlineTileBounds: {
      minLat: 9.5,
      maxLat: 13.2,
      minLng: 77.8,
      maxLng: 80.0
    }
  },
  {
    id: 'deccan-sultans',
    name: 'Deccan Sultans & Cave Art Trail',
    subtitle: 'Ajanta • Ellora • Golconda • Charminar',
    region: 'Central',
    totalDistanceKm: 610,
    estimatedDuration: '4 Days',
    description: 'Explore world-renowned rock-cut Buddhist/Hindu cave sanctuaries, colossal monoliths, and medieval Deccani fortress engineering.',
    downloadSizeMB: 21.2,
    coverImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cave%2026%2C%20Ajanta.jpg?width=1200',
    waypoints: [
      {
        id: 'ds-w1',
        name: 'Ajanta Caves Sanctuary',
        coordinates: { lat: 20.5519, lng: 75.7033 },
        monumentId: 'ajanta-caves',
        type: 'start',
        description: '30 horseshoe-shaped rock-cut caves adorned with 2nd-century BC Buddhist murals.',
        tips: 'No flash photography allowed inside caves to protect mineral pigments.',
        recommendedStopDuration: '4 Hours'
      },
      {
        id: 'ds-w2',
        name: 'Ellora Caves & Kailasa Temple',
        coordinates: { lat: 20.0268, lng: 75.1774 },
        type: 'monument',
        description: 'Monolithic Kailasa temple carved top-down out of a single volcanic basalt cliff.',
        tips: 'Climb the side cliff trail for an incredible bird’s-eye panorama of Cave 16.',
        recommendedStopDuration: '4.5 Hours'
      },
      {
        id: 'ds-w3',
        name: 'Daulatabad Fort Citadel',
        coordinates: { lat: 19.9419, lng: 75.2128 },
        type: 'scenic_stop',
        description: 'Impenetrable hilltop fortress with a dark labyrinthine tunnel designed to disorient attackers.',
        tips: 'Carry a small flashlight for the dark subterranean passageway.',
        recommendedStopDuration: '2.5 Hours'
      },
      {
        id: 'ds-w4',
        name: 'Golconda Fort & Charminar, Hyderabad',
        coordinates: { lat: 17.3616, lng: 78.4747 },
        monumentId: 'charminar',
        type: 'end',
        description: 'Sultanate acoustic fortress and iconic 1591 AD four-minaret monument in Hyderabad Old City.',
        tips: 'Test the acoustic clap under Golconda dome that rings 1km away at the hilltop summit.',
        recommendedStopDuration: 'Full Day'
      }
    ],
    routePathCoordinates: [
      [20.5519, 75.7033],
      [20.0268, 75.1774],
      [19.9419, 75.2128],
      [17.9135, 77.5255],
      [17.3833, 78.4011],
      [17.3616, 78.4747]
    ],
    offlineAudioGuideSnippet: {
      title: 'Acoustic Secrets of Golconda & Deccani Frescoes',
      narrator: 'Ustad Farooq Qureshi',
      duration: '5m 02s',
      transcript: 'At Golconda Fort, notice how sound travels through hollow earthen pipes built directly into the stone walls. This served as an early warning system against enemy siege engines.'
    },
    offlineEmergencyContacts: [
      { title: 'Maharashtra Tourism Helpline', number: '1800-229-930' },
      { title: 'Telangana Tourism Police Hyderabad', number: '040-23450411' }
    ],
    offlineHighlights: [
      'High-resolution offline map of all 34 Ajanta-Ellora caves',
      'Daulatabad subterranean maze walkthrough map',
      'Hyderabadi Biryani & Pearl Market offline walking map'
    ],
    offlineTileBounds: {
      minLat: 17.0,
      maxLat: 20.8,
      minLng: 74.8,
      maxLng: 78.8
    }
  },
  {
    id: 'buddhist-circuit',
    name: 'Sacred Buddhist & Ancient Learning Trail',
    subtitle: 'Bodh Gaya • Nalanda • Sanchi',
    region: 'East',
    totalDistanceKm: 920,
    estimatedDuration: '5 Days',
    description: 'A deeply spiritual and educational pilgrimage tracing the life of Lord Buddha and the ruins of the world’s earliest international residential university.',
    downloadSizeMB: 17.1,
    coverImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mahabodhi_Temple%2C_Bodhgaya.jpg?width=1200',
    waypoints: [
      {
        id: 'bc-w1',
        name: 'Mahabodhi Temple & Bodhi Tree, Bodh Gaya',
        coordinates: { lat: 24.6960, lng: 84.9914 },
        monumentId: 'bodh-gaya',
        type: 'start',
        description: 'The sacred site where Prince Siddhartha achieved enlightenment under the sacred Bodhi Tree.',
        tips: 'Laptops and cellphones are turned off inside the meditation garden.',
        recommendedStopDuration: '4 Hours'
      },
      {
        id: 'bc-w2',
        name: 'Nalanda Mahavihara University Ruins',
        coordinates: { lat: 25.1357, lng: 85.4446 },
        monumentId: 'nalanda-mahavihara',
        type: 'monument',
        description: 'Red brick monasteries and stupas of the 5th-century AD center of learning that housed 10,000 scholars.',
        tips: 'Walk to Monastic Cell #1 to see original scholar dormitory rooms.',
        recommendedStopDuration: '3 Hours'
      },
      {
        id: 'bc-w3',
        name: 'Sarnath Deer Park & Pillar of Ashoka',
        coordinates: { lat: 25.3762, lng: 83.0227 },
        type: 'scenic_stop',
        description: 'Where Buddha delivered his first sermon; home to the polished sandstone Lion Capital of Ashoka.',
        tips: 'Sarnath Museum houses the original Lion Capital seen on Indian currency.',
        recommendedStopDuration: '2.5 Hours'
      },
      {
        id: 'bc-w4',
        name: 'Great Stupa of Sanchi',
        coordinates: { lat: 23.4793, lng: 77.7397 },
        monumentId: 'sanchi-stupa',
        type: 'end',
        description: 'Oldest stone structure in India commissioned by Emperor Ashoka with intricately carved Torana gateways.',
        tips: 'Circumambulate the Stupa in a clockwise direction as per Buddhist tradition.',
        recommendedStopDuration: '3 Hours'
      }
    ],
    routePathCoordinates: [
      [24.6960, 84.9914],
      [25.0305, 85.4206],
      [25.1357, 85.4446],
      [25.3762, 83.0227],
      [24.8318, 79.9199],
      [23.4793, 77.7397]
    ],
    offlineAudioGuideSnippet: {
      title: 'Echoes of Ancient Nalanda & Ashokan Edicts',
      narrator: 'Bhikkhu Ananda',
      duration: '4m 30s',
      transcript: 'Nalanda was not merely a monastery; it was a grand sanctuary of astronomy, mathematics, logic, and medicine. Scholars travelled from China, Tibet, Korea, and Central Asia across dangerous Silk Road passes to study here.'
    },
    offlineEmergencyContacts: [
      { title: 'Bihar Tourism Buddhist Circuit Desk', number: '0612-2225411' },
      { title: 'MP Tourism Helpline Bhopal', number: '1800-233-7777' }
    ],
    offlineHighlights: [
      'Complete map of Nalanda Monastery Courtyards 1-11',
      'Ashoka Pillar Edicts translation key',
      'Meditation bell audio & chants offline file'
    ],
    offlineTileBounds: {
      minLat: 23.0,
      maxLat: 25.8,
      minLng: 77.2,
      maxLng: 85.8
    }
  },
  {
    id: 'desert-forts',
    name: 'Thar Desert Royal Forts Trail',
    subtitle: 'Jaipur • Chittorgarh • Jodhpur • Jaisalmer',
    region: 'West',
    totalDistanceKm: 810,
    estimatedDuration: '5 Days',
    description: 'Journey across Rajasthan’s golden sand dunes connecting massive UNESCO hill fortresses and yellow sandstone castles.',
    downloadSizeMB: 19.8,
    coverImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jaisalmer_Fort_Rajasthan.jpg?width=1200',
    waypoints: [
      {
        id: 'df-w1',
        name: 'Jaipur City Palace & Amer Fort',
        coordinates: { lat: 26.9855, lng: 75.8513 },
        monumentId: 'amer-fort',
        type: 'start',
        description: 'Gateway to Rajasthan featuring Sheesh Mahal (Palace of Mirrors) and Maota Lake.',
        tips: 'Carry sunhat and water bottle for climbing fort ramparts.',
        recommendedStopDuration: '4 Hours'
      },
      {
        id: 'df-w2',
        name: 'Chittorgarh Fort & Vijay Stambha',
        coordinates: { lat: 24.8879, lng: 74.6455 },
        monumentId: 'chittorgarh-fort',
        type: 'monument',
        description: 'Largest fort complex in Asia spanning 700 acres atop a 180m hill.',
        tips: 'Hire an auto-rickshaw inside the fort grounds as distances between palaces are large.',
        recommendedStopDuration: '3.5 Hours'
      },
      {
        id: 'df-w3',
        name: 'Jodhpur Mehrangarh Citadel',
        coordinates: { lat: 26.2980, lng: 73.0188 },
        type: 'scenic_stop',
        description: 'Imposing cliffside fortress looming 125m above the famous Blue City houses.',
        tips: 'Zipline tour over fort ramparts gives breathtaking views.',
        recommendedStopDuration: '3 Hours'
      },
      {
        id: 'df-w4',
        name: 'Jaisalmer Fort (Sonar Qila)',
        coordinates: { lat: 26.9157, lng: 70.9160 },
        monumentId: 'jaisalmer-fort',
        type: 'end',
        description: 'Living desert fort constructed from yellow sandstone with 3,000 residents living inside rampart walls.',
        tips: 'Sunset at Cannon Point gives views across the Thar desert dunes.',
        recommendedStopDuration: 'Full Day'
      }
    ],
    routePathCoordinates: [
      [26.9855, 75.8513],
      [26.4499, 74.6399],
      [24.8879, 74.6455],
      [26.2980, 73.0188],
      [26.9157, 70.9160]
    ],
    offlineAudioGuideSnippet: {
      title: 'Songs of the Thar Desert & Sonar Qila Legends',
      narrator: 'Manganiyar Ustad Chote Khan',
      duration: '3m 50s',
      transcript: 'Listen closely to the desert wind passing through Patwon Ki Haveli jali windows. The intricate stone carvings were designed not just for shade, but to cool hot desert air before it enters courtyard rooms.'
    },
    offlineEmergencyContacts: [
      { title: 'Thar Desert Highway Patrol', number: '108' },
      { title: 'Jaisalmer Tourist Police Post', number: '02992-252444' }
    ],
    offlineHighlights: [
      'Offline road map for Jodhpur-Jaisalmer NH125 highway',
      'Sonar Qila living fort walking map',
      'Desert camel safari offline coordination points'
    ],
    offlineTileBounds: {
      minLat: 24.5,
      maxLat: 27.5,
      minLng: 70.5,
      maxLng: 76.2
    }
  },
  {
    id: 'himalayan-shrines',
    name: 'Himalayan Sacred Shrines Pilgrimage Route',
    subtitle: 'Haridwar • Kedarnath • Badrinath',
    region: 'North',
    totalDistanceKm: 680,
    estimatedDuration: '6 Days',
    description: 'High-altitude mountain road journey along Garhwal Himalayas visiting ancient alpine temples and holy river confluences.',
    downloadSizeMB: 24.5,
    coverImage: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath_Temple.jpg?width=1200',
    waypoints: [
      {
        id: 'hs-w1',
        name: 'Haridwar & Rishikesh Ganges Ghats',
        coordinates: { lat: 29.9457, lng: 78.1642 },
        type: 'start',
        description: 'Sacred gateway town where the Ganges river enters the North Indian plains.',
        tips: 'Attend the evening Ganga Aarti at Har Ki Pauri at 06:30 PM.',
        recommendedStopDuration: '3 Hours'
      },
      {
        id: 'hs-w2',
        name: 'Devprayag River Confluence',
        coordinates: { lat: 30.1458, lng: 78.5989 },
        type: 'scenic_stop',
        description: 'Mesmerizing natural spot where turquoise Bhagirathi meets muddy Alaknanda to form the Ganga.',
        tips: 'Great photo spot right from the highway suspension bridge.',
        recommendedStopDuration: '1 Hour'
      },
      {
        id: 'hs-w3',
        name: 'Kedarnath Temple Alpine Shrine',
        coordinates: { lat: 30.7352, lng: 79.0669 },
        monumentId: 'kedarnath',
        type: 'monument',
        description: 'Majestic 8th-century stone temple standing at 3,583m altitude framed by snowy Himalayan peaks.',
        tips: 'Requires offline registration pass & warm thermal layers even in summer.',
        recommendedStopDuration: 'Full Day'
      },
      {
        id: 'hs-w4',
        name: 'Badrinath Temple Sacred Dham',
        coordinates: { lat: 30.7433, lng: 79.4938 },
        monumentId: 'badrinath',
        type: 'end',
        description: 'Brightly painted wooden facade temple dedicated to Lord Vishnu on the banks of Alaknanda.',
        tips: 'Dip feet in Tapt Kund natural thermal sulfur spring before temple entry.',
        recommendedStopDuration: '4 Hours'
      }
    ],
    routePathCoordinates: [
      [29.9457, 78.1642],
      [30.0869, 78.2676],
      [30.1458, 78.5989],
      [30.2844, 78.9811],
      [30.7352, 79.0669],
      [30.5566, 79.5661],
      [30.7433, 79.4938]
    ],
    offlineAudioGuideSnippet: {
      title: 'Himalayan Pilgrim Altitude Guide & Legends',
      narrator: 'Swami Vedananda',
      duration: '4m 18s',
      transcript: 'You are travelling through the Land of the Gods (Devbhoomi). Due to mountain terrain, cellular coverage drops in deep river valleys. Rely on your downloaded offline map routes and keep emergency contacts handy.'
    },
    offlineEmergencyContacts: [
      { title: 'Uttarakhand Disaster Management Control', number: '1070' },
      { title: 'Kedarnath Medical & Rescue Post', number: '01364-233107' },
      { title: 'Badrinath Dham Police Station', number: '01389-222204' }
    ],
    offlineHighlights: [
      'High-altitude trek path offline GPS map for Gaurikund-Kedarnath',
      'Weather warning points & emergency shelter map',
      'Altitude sickness (AMS) safety guide & medical locations'
    ],
    offlineTileBounds: {
      minLat: 29.8,
      maxLat: 31.0,
      minLng: 78.0,
      maxLng: 79.8
    }
  }
];

export {
  getLocalizedRoute,
  ROUTE_TRANSLATIONS,
  getRegionLabel,
  getOfflineUIString,
  getDownloadStepText
} from './routeTranslations';
