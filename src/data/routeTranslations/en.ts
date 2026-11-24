// Localized Heritage Route records for EN
import { RouteLocalizedContent } from '../../types';

export const ROUTE_TRANSLATIONS_EN: Record<string, RouteLocalizedContent> = {
  'golden-triangle': {
    name: "Golden Triangle Heritage Circuit",
    subtitle: "Delhi • Agra • Jaipur • Amer",
    region: "North",
    estimatedDuration: "4 - 5 Days",
    description: "India’s most famous historic corridor spanning Mughal imperial capitals, Rajput hill forts, and marble mausoleums. Complete offline vector tiles, turn-by-turn waypoint coordinates, and voice briefings included.",
    offlineAudioGuideSnippet: {
      title: "Golden Triangle Offline Voice Briefing",
      transcript: "Welcome to the Golden Triangle offline journey. As you leave Delhi along the Yamuna Expressway towards Agra, observe how the landscape transforms from modern suburban architecture to rich agricultural plains that supplied imperial Mughal kitchens for three centuries. Prepare for your arrival at Agra by keeping your downloaded offline ticket pass ready."
    },
    waypoints: {
      'gt-w1': {
        name: "New Delhi (Red Fort & Qutub Minar)",
        description: "Begin at Shah Jahan’s sandstone citadel in Old Delhi, then move south to the 73m Qutub Minar complex.",
        tips: "Start by 07:30 AM to beat Delhi ring road traffic.",
        recommendedStopDuration: "4 Hours"
      },
      'gt-w2': {
        name: "Vrindavan Heritage Corridor",
        description: "Ancient temple town along the Yamuna riverbank with 16th-century red sandstone shrines.",
        tips: "Try traditional Yamuna riverbank pedas and tea.",
        recommendedStopDuration: "1.5 Hours"
      },
      'gt-w3': {
        name: "Agra Fort & Taj Mahal",
        description: "Pristine white marble Mughal masterpiece on the banks of the Yamuna.",
        tips: "Carry offline digital ticket QR code. No large backpacks allowed.",
        recommendedStopDuration: "3.5 Hours"
      },
      'gt-w4': {
        name: "Fatehpur Sikri Ghost City",
        description: "Akbar’s abandoned red sandstone imperial capital featuring the towering Buland Darwaza.",
        tips: "Use the official electric shuttle from the parking base.",
        recommendedStopDuration: "2 Hours"
      },
      'gt-w5': {
        name: "Jaipur Pink City & Amer Fort",
        description: "Crown of Rajasthan featuring honeycomb Hawa Mahal, Jal Mahal lake palace, and hilltop Amer Fort.",
        tips: "Light show at Amer Fort starts at 07:00 PM.",
        recommendedStopDuration: "Full Day"
      },
    }
  },
  'chola-dynasty': {
    name: "Chola Dynastic Temple Trail",
    subtitle: "Kanchipuram • Thanjavur • Madurai",
    region: "South",
    estimatedDuration: "3 - 4 Days",
    description: "Traverse Tamil Nadu’s sacred temple belt exploring Dravidian stone engineering, soaring gopurams, and 1,000-year-old Chola bronzes.",
    offlineAudioGuideSnippet: {
      title: "Sacred Chola Temple Hymns & Legends",
      transcript: "Listen to the deep acoustic resonance of the Brihadisvara inner sanctum. Designed without binding mortar, the 80-ton granite capstone has withstood seismic tremors for a millennium."
    },
    waypoints: {
      'cd-w1': {
        name: "Kanchipuram City of 1,000 Temples",
        description: "Ancient Silk town renowned for Pallava and Chola stone temples like Kailasanathar.",
        tips: "Dress conservatively; footwear must be removed at temple outer gates.",
        recommendedStopDuration: "3 Hours"
      },
      'cd-w2': {
        name: "Gangaikonda Cholapuram",
        description: "Rajendra Chola’s victory temple built to commemorate bringing sacred Ganges water to the south.",
        tips: "Serene, peaceful garden setting ideal for mid-day walk.",
        recommendedStopDuration: "2 Hours"
      },
      'cd-w3': {
        name: "Brihadisvara Temple, Thanjavur",
        description: "Great Living Chola Temple featuring an 80-ton granite capstone on a 66m vimana tower.",
        tips: "Visit around 05:00 PM to watch the granite tower glow deep golden in sunset light.",
        recommendedStopDuration: "3.5 Hours"
      },
      'cd-w4': {
        name: "Meenakshi Amman Temple, Madurai",
        description: "Vibrant city temple complex with 14 towering gopurams adorned with thousands of painted sculptures.",
        tips: "Attend the night procession ceremony at 09:00 PM inside inner corridors.",
        recommendedStopDuration: "4 Hours"
      },
    }
  },
  'deccan-sultans': {
    name: "Deccan Sultans & Cave Art Trail",
    subtitle: "Aurangabad • Ajanta • Hyderabad • Golconda",
    region: "Central",
    estimatedDuration: "4 - 5 Days",
    description: "Journey through the Deccan plateau connecting world-renowned rock-cut Buddhist caves with massive Qutb Shahi fortresses and diamond trade hubs.",
    offlineAudioGuideSnippet: {
      title: "Echoes of Golconda Acoustic Fort & Deccan Bards",
      transcript: "Stand directly beneath the entrance vault of Golconda Fort and clap your hands. The acoustic design carries sound across 1,000 meters up to the royal pavilion on the hilltop."
    },
    waypoints: {
      'ds-w1': {
        name: "Ajanta Caves Monastic Sanctuary",
        description: "Masterpiece of Buddhist rock-cut architecture and 2,000-year-old fresco murals.",
        tips: "Carry a torch/flashlight as cave interiors have subdued lighting.",
        recommendedStopDuration: "4 Hours"
      },
      'ds-w2': {
        name: "Ellora Caves Multi-Faith Complex",
        description: "Monumental Kailasa temple carved top-down from a single volcanic basalt cliff.",
        tips: "Spend extra time at Cave 16 to admire monolithic Dravidian pillars.",
        recommendedStopDuration: "3.5 Hours"
      },
      'ds-w3': {
        name: "Golconda Fortress & Acoustic Vault",
        description: "Sprawling fortress citadel renowned for diamond vaults and early warning acoustic systems.",
        tips: "Wear sturdy walking shoes for climbing 380 stone steps to the summit pavilion.",
        recommendedStopDuration: "3 Hours"
      },
      'ds-w4': {
        name: "Charminar & Laad Bazaar, Hyderabad",
        description: "Iconic 1591 monument with four triumphal arches surrounded by traditional lac bangle markets.",
        tips: "Try Irani chai with Osmania biscuits at Nimrah cafe right beside Charminar.",
        recommendedStopDuration: "2.5 Hours"
      },
    }
  },
  'buddhist-circuit': {
    name: "Sacred Buddhist & Ancient Learning Trail",
    subtitle: "Bodh Gaya • Nalanda • Sanchi",
    region: "East",
    estimatedDuration: "5 Days",
    description: "A deeply spiritual and educational pilgrimage tracing the life of Lord Buddha and the ruins of the world’s earliest international residential university.",
    offlineAudioGuideSnippet: {
      title: "Bodh Gaya Chants & Ancient Nalanda University Tales",
      transcript: "Sit quietly beneath the descendant of the sacred Bodhi Tree where Prince Siddhartha found Enlightenment. The stone railing encircling the tree was commissioned by Emperor Ashoka in the 3rd century BC."
    },
    waypoints: {
      'bc-w1': {
        name: "Mahabodhi Temple & Bodhi Tree, Bodh Gaya",
        description: "The sacred site where Prince Siddhartha achieved enlightenment under the sacred Bodhi Tree.",
        tips: "Join morning butter-lamp offerings at 06:00 AM inside temple grounds.",
        recommendedStopDuration: "4 Hours"
      },
      'bc-w2': {
        name: "Nalanda Mahavihara Ancient University",
        description: "Excavated red-brick monastic ruins where 10,000 monks and scholars once studied mathematics and philosophy.",
        tips: "Visit the nearby Nalanda Archaeological Museum for bronze Buddha relics.",
        recommendedStopDuration: "3 Hours"
      },
      'bc-w3': {
        name: "Rajgir Gridhakuta (Vulture Peak)",
        description: "Sacred hill where the Buddha delivered the Lotus Sutra sermons, reached via aerial ropeway.",
        tips: "Aerial ropeway chairlift operates between 09:00 AM and 05:00 PM.",
        recommendedStopDuration: "2.5 Hours"
      },
      'bc-w4': {
        name: "Great Stupa of Sanchi",
        description: "Oldest stone structure in India commissioned by Emperor Ashoka with four carved torana gateway portals.",
        tips: "Inspect the south gateway torana for Ashoka’s lion capital carvings.",
        recommendedStopDuration: "3 Hours"
      },
    }
  },
  'desert-forts': {
    name: "Thar Desert Royal Forts Trail",
    subtitle: "Jaipur • Jodhpur • Jaisalmer • Bikaner",
    region: "West",
    estimatedDuration: "6 - 7 Days",
    description: "An unforgettable road expedition across Rajasthan’s golden dunes linking massive UNESCO hill fortresses and yellow sandstone castles.",
    offlineAudioGuideSnippet: {
      title: "Songs of the Thar Desert & Sonar Qila Legends",
      transcript: "Listen closely to the desert wind passing through Patwon Ki Haveli jali windows. The intricate stone carvings were designed not just for shade, but to cool hot desert air before it enters courtyard rooms."
    },
    waypoints: {
      'df-w1': {
        name: "Jaipur City Palace & Amer Fort",
        description: "Gateway to Rajasthan featuring Sheesh Mahal (Palace of Mirrors) and Maota Lake.",
        tips: "Carry sunhat and water bottle for climbing fort ramparts.",
        recommendedStopDuration: "4 Hours"
      },
      'df-w2': {
        name: "Chittorgarh Fort & Vijay Stambha",
        description: "Largest fort complex in Asia spanning 700 acres atop a 180m hill.",
        tips: "Hire an auto-rickshaw inside the fort grounds as distances are large.",
        recommendedStopDuration: "3.5 Hours"
      },
      'df-w3': {
        name: "Jodhpur Mehrangarh Citadel",
        description: "Imposing cliffside fortress looming 125m above the famous Blue City houses.",
        tips: "Zipline tour over fort ramparts gives breathtaking views.",
        recommendedStopDuration: "3 Hours"
      },
      'df-w4': {
        name: "Jaisalmer Fort (Sonar Qila)",
        description: "Living desert fort constructed from yellow sandstone with 3,000 residents living inside rampart walls.",
        tips: "Sunset at Cannon Point gives views across the Thar desert dunes.",
        recommendedStopDuration: "Full Day"
      },
    }
  },
  'himalayan-shrines': {
    name: "Himalayan Sacred Shrines Pilgrimage Route",
    subtitle: "Haridwar • Kedarnath • Badrinath",
    region: "North",
    estimatedDuration: "6 Days",
    description: "High-altitude mountain road journey along Garhwal Himalayas visiting ancient alpine temples and holy river confluences.",
    offlineAudioGuideSnippet: {
      title: "Himalayan Pilgrim Altitude Guide & Legends",
      transcript: "You are travelling through the Land of the Gods (Devbhoomi). Due to mountain terrain, cellular coverage drops in deep river valleys. Rely on your downloaded offline map routes and keep emergency contacts handy."
    },
    waypoints: {
      'hs-w1': {
        name: "Haridwar & Rishikesh Ganges Ghats",
        description: "Sacred gateway town where the Ganges river enters the North Indian plains.",
        tips: "Attend the evening Ganga Aarti at Har Ki Pauri at 06:30 PM.",
        recommendedStopDuration: "3 Hours"
      },
      'hs-w2': {
        name: "Devprayag River Confluence",
        description: "Mesmerizing natural spot where turquoise Bhagirathi meets muddy Alaknanda to form the Ganga.",
        tips: "Great photo spot right from the highway suspension bridge.",
        recommendedStopDuration: "1 Hour"
      },
      'hs-w3': {
        name: "Kedarnath Temple Alpine Shrine",
        description: "Majestic 8th-century stone temple standing at 3,583m altitude framed by snowy Himalayan peaks.",
        tips: "Requires offline registration pass & warm thermal layers even in summer.",
        recommendedStopDuration: "Full Day"
      },
      'hs-w4': {
        name: "Badrinath Temple Sacred Dham",
        description: "Brightly painted wooden facade temple dedicated to Lord Vishnu on the banks of Alaknanda.",
        tips: "Dip feet in Tapt Kund natural thermal sulfur spring before temple entry.",
        recommendedStopDuration: "4 Hours"
      },
    }
  },
};
