import { Monument, LanguageCode } from '../types';
import { MONUMENT_TRANSLATIONS } from './monumentTranslations';

export const MONUMENTS_DATABASE: Monument[] = [
  {
    id: 'taj-mahal',
    name: 'Taj Mahal',
    hindiName: 'ताज महल',
    location: 'Agra, Uttar Pradesh',
    state: 'Uttar Pradesh',
    coordinates: { lat: 27.1751, lng: 78.0421 },
    era: 'Mughal Empire (1631–1653 AD)',
    builder: 'Emperor Shah Jahan',
    category: 'Tomb',
    unesco: true,
    builtCentury: '17th Century AD',
    shortDescription: 'A monumental white marble mausoleum built by Shah Jahan in memory of his beloved wife Mumtaz Mahal on the banks of the Yamuna River.',
    fullHistory: 'Commissioned in 1631 by Mughal Emperor Shah Jahan to honor Mumtaz Mahal, the Taj Mahal stands as one of the finest architectural masterworks in human history. Over 20,000 artisans from across Persia, Central Asia, and India worked for two decades under chief architect Ustad Ahmad Lahori. The marble was quarried in Makrana, Rajasthan, and inlaid with 28 types of precious and semi-precious stones including lapis lazuli, jade, crystal, and turquoise using the intricate Pietra Dura technique. In 1983, it was designated a UNESCO World Heritage Site.',
    architectureDetails: 'Symmetrical Indo-Islamic architecture with a central white marble dome measuring 35 meters, flanked by four octagonal minarets slightly tilted outward to prevent damage to the main tomb during earthquakes. Features exquisite calligraphy in Arabic script quoting verses from the Quran, intricate floral marble relief carvings, and geometric tile layouts.',
    culturalSignificance: 'An enduring global symbol of romantic devotion, imperial Mughal elegance, and classical Indian stonemason craft.',
    whyFamous: 'Recognized worldwide as one of the New Seven Wonders of the World and the pinnacle of Mughal artistic expression.',
    interestingFacts: [
      'Changes color throughout the day: pinkish at dawn, milky white at noon, and golden under moonlight.',
      'The central tomb is perfectly symmetrical except for Shah Jahan’s cenotaph, which was placed beside Mumtaz Mahal later.',
      'Over 1,000 elephants were used to transport construction materials from all over India and Asia.',
      'Inlaid pietre dure stonework glows when illuminated by light.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Cooler pleasant winter temperatures ideal for walking around the marble courtyards and Mehtab Bagh gardens.',
    imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=80',
    threeDModelKey: 'taj_mahal',
    quiz: [
      {
        id: 'tm-q1',
        question: 'Which Mughal Emperor built the Taj Mahal?',
        options: ['Akbar', 'Shah Jahan', 'Jahangir', 'Aurangzeb'],
        correctIndex: 1,
        explanation: 'Shah Jahan commissioned the Taj Mahal in 1631 in memory of his favourite wife Mumtaz Mahal.'
      },
      {
        id: 'tm-q2',
        question: 'Where was the white marble for the Taj Mahal sourced from?',
        options: ['Makrana, Rajasthan', 'Kolkata, West Bengal', 'Gwalior, Madhya Pradesh', 'Mysuru, Karnataka'],
        correctIndex: 0,
        explanation: 'The high-quality white marble was quarried in Makrana, Rajasthan.'
      },
      {
        id: 'tm-q3',
        question: 'What is the decorative stone inlay technique used in the Taj Mahal called?',
        options: ['Chhatri', 'Pietra Dura (Parchin Kari)', 'Jali', 'Minaret'],
        correctIndex: 1,
        explanation: 'Pietra Dura (or Parchin Kari in Persian) is the art of inlaying cut, polished semi-precious stones into marble.'
      },
      {
        id: 'tm-q4',
        question: 'Which river flows directly adjacent to the Taj Mahal?',
        options: ['Ganga', 'Yamuna', 'Narmada', 'Godavari'],
        correctIndex: 1,
        explanation: 'The Yamuna River flows along the northern rear side of the Taj Mahal complex.'
      },
      {
        id: 'tm-q5',
        question: 'In which year was the Taj Mahal designated a UNESCO World Heritage Site?',
        options: ['1975', '1983', '1992', '2001'],
        correctIndex: 1,
        explanation: 'The Taj Mahal was declared a UNESCO World Heritage Site in 1983.'
      }
    ],
    audioStory: {
      narrator: 'Master Artisan Imran Khan',
      narratorRole: '7th Generation Marble Inlay Craftsman',
      duration: '3 min 20 sec',
      transcript: 'My grandfather taught me that marble isn’t cold stone — it breathes. When you touch the floral vines on the cenotaph, you feel the hands of artisans who shaped lapis and agate nearly four hundred years ago. Every vine leaf takes hours of hand-filing...'
    },
    nearbyAttractions: ['Agra Fort', 'Mehtab Bagh', 'Itimad-ud-Daulah (Baby Taj)', 'Fatehpur Sikri'],
    avgTicketPriceINR: 1100
  },
  {
    id: 'qutub-minar',
    name: 'Qutub Minar',
    hindiName: 'कुतुब मीनार',
    location: 'Mehrauli, New Delhi',
    state: 'Delhi',
    coordinates: { lat: 28.5245, lng: 77.1855 },
    era: 'Delhi Sultanate (1192–1220 AD)',
    builder: 'Qutb-ud-din Aibak & Iltutmish',
    category: 'Pillar',
    unesco: true,
    builtCentury: '12th Century AD',
    shortDescription: 'The tallest brick minaret in the world at 72.5 meters, surrounded by ancient ruins including the famous rust-resistant Iron Pillar.',
    fullHistory: 'Initiated in 1192 by Qutb-ud-din Aibak, founder of the Delhi Sultanate, Qutub Minar was constructed to mark Muslim dominance in Delhi after defeating Prithviraj Chauhan. The tower was carried forward by his successor Shams-ud-din Iltutmish who added three storeys, and later repaired by Firoz Shah Tughlaq in 1368 after lightning struck the top. The complex houses the Quwwat-ul-Islam Mosque and the mysterious 4th-century Iron Pillar of Chandragupta II which has resisted corrosion for over 1600 years.',
    architectureDetails: 'Five distinct tapering storeys built using red sandstone and marble, decorated with band inscriptions in Kufic calligraphy and elaborate honeycomb stalactite corbels under its balconies.',
    culturalSignificance: 'A landmark transition point representing the advent of Indo-Islamic architectural style in Northern India.',
    whyFamous: 'World’s tallest brick minaret and home to the ancient corrosion-resistant 1600-year-old Iron Pillar of Delhi.',
    interestingFacts: [
      'The minaret tilts slightly by about 65 centimeters from vertical.',
      'The Iron Pillar in the complex contains 98% wrought iron but has not rusted since the 4th century Gupta era.',
      'The base diameter of the minaret is 14.3 meters, tapering to 2.7 meters at the summit.',
      'Contains spiral stairs with 379 steps to the top.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Delhi winter sunshine renders exploring the outdoor stone park pleasant.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Qutb_Minar_2011.jpg?width=1200',
    threeDModelKey: 'qutub_minar',
    quiz: [
      {
        id: 'qm-q1',
        question: 'Who laid the foundation of Qutub Minar in 1192 AD?',
        options: ['Qutb-ud-din Aibak', 'Iltutmish', 'Alauddin Khalji', 'Akbar'],
        correctIndex: 0,
        explanation: 'Qutb-ud-din Aibak started construction in 1192, though he completed only the first storey.'
      },
      {
        id: 'qm-q2',
        question: 'What material is Qutub Minar primarily constructed from?',
        options: ['White Granite', 'Red and Buff Sandstone', 'Black Basalt', 'Limestone'],
        correctIndex: 1,
        explanation: 'It is built primarily from fluted red and buff sandstone.'
      },
      {
        id: 'qm-q3',
        question: 'What is unique about the ancient Iron Pillar located inside the Qutub complex?',
        options: ['It is made of pure gold inside', 'It has not rusted despite 1600 years of exposure', 'It moves with wind', 'It hums at sunset'],
        correctIndex: 1,
        explanation: 'The 4th-century Gupta Iron Pillar has high phosphorus content preventing rust formation.'
      },
      {
        id: 'qm-q4',
        question: 'How tall is Qutub Minar?',
        options: ['52.4 meters', '72.5 meters', '95.1 meters', '110 meters'],
        correctIndex: 1,
        explanation: 'Qutub Minar reaches a height of 72.5 meters (238 feet).'
      },
      {
        id: 'qm-q5',
        question: 'Which Delhi Sultan added marble to the topmost storeys after a lightning strike in 1368?',
        options: ['Balban', 'Firoz Shah Tughlaq', 'Ibrahim Lodi', 'Sher Shah Suri'],
        correctIndex: 1,
        explanation: 'Firoz Shah Tughlaq repaired the tower and added two storeys featuring white marble.'
      }
    ],
    nearbyAttractions: ['Mehrauli Archaeological Park', 'Garden of Five Senses', 'Hauz Khas Village'],
    avgTicketPriceINR: 600
  },
  {
    id: 'red-fort',
    name: 'Red Fort (Lal Qila)',
    hindiName: 'लाल किला',
    location: 'Old Delhi',
    state: 'Delhi',
    coordinates: { lat: 28.6562, lng: 77.241 },
    era: 'Mughal Empire (1638–1648 AD)',
    builder: 'Emperor Shah Jahan',
    category: 'Fort',
    unesco: true,
    builtCentury: '17th Century AD',
    shortDescription: 'The grand red sandstone fortress that served as the seat of Mughal power and modern India’s Independence Day flag hoisting site.',
    fullHistory: 'Constructed between 1638 and 1648 when Shah Jahan transferred his capital from Agra to Shahjahanabad (Old Delhi). Designed by architect Ustad Ahmad Lahori, the fort housed the imperial palace complex including the Diwan-i-Aam (Hall of Public Audience) and Diwan-i-Khas (Hall of Private Audience), where the famous Peacock Throne originally rested. In 1947, Prime Minister Jawaharlal Nehru raised the Indian tricolor above the Lahori Gate, establishing an annual Independence Day tradition.',
    architectureDetails: 'Massive octagonal layout enclosed by 2.41 km of red sandstone ramparts rising up to 33 meters. Features a blend of Persian, Timurid, and Hindu architecture connected by the Stream of Paradise (Nahr-i-Bihisht) water channels.',
    culturalSignificance: 'The symbolic heart of sovereign India and Mughal governance history.',
    whyFamous: 'Venue for India’s national Independence Day address by the Prime Minister every August 15th.',
    interestingFacts: [
      'The original fort was partially white as it had lime plaster detailing over the sandstone.',
      'The Peacock Throne containing the Koh-i-Noor diamond was kept here before Nadir Shah looted it in 1739.',
      'The fort covers an area of 254 acres enclosed by 2.41 kilometers of walls.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Mild Delhi winter weather makes exploring the sprawling fort grounds comfortable.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Red_Fort_in_Delhi_03-2016_img3.jpg?width=1200',
    threeDModelKey: 'red_fort',
    quiz: [
      {
        id: 'rf-q1',
        question: 'Who commissioned the Red Fort when shifting the capital to Shahjahanabad?',
        options: ['Babur', 'Akbar', 'Shah Jahan', 'Bahadur Shah Zafar'],
        correctIndex: 2,
        explanation: 'Shah Jahan commissioned the fort when moving his capital from Agra to Delhi.'
      },
      {
        id: 'rf-q2',
        question: 'Which gate of the Red Fort serves as the ceremonial entrance for Independence Day celebrations?',
        options: ['Delhi Gate', 'Lahori Gate', 'Kashmiri Gate', 'Ajmeri Gate'],
        correctIndex: 1,
        explanation: 'The Prime Minister hoists the national tricolor at the Lahori Gate.'
      },
      {
        id: 'rf-q3',
        question: 'What was the famous water channel running through the imperial royal pavilions called?',
        options: ['Nahr-i-Bihisht (Stream of Paradise)', 'Yamuna Canal', 'Sagar Nadi', 'Bagh Stream'],
        correctIndex: 0,
        explanation: 'Nahr-i-Bihisht fed water into private royal apartments and gardens.'
      },
      {
        id: 'rf-q4',
        question: 'Which invader looted the Peacock Throne from the Red Fort in 1739?',
        options: ['Ahmad Shah Abdali', 'Nadir Shah', 'Genghis Khan', 'Robert Clive'],
        correctIndex: 1,
        explanation: 'Persian ruler Nadir Shah invaded Delhi in 1739 and seized the Peacock Throne.'
      },
      {
        id: 'rf-q5',
        question: 'What is the name of the hall for public audience within the fort?',
        options: ['Diwan-i-Khas', 'Diwan-i-Aam', 'Rang Mahal', 'Moti Masjid'],
        correctIndex: 1,
        explanation: 'Diwan-i-Aam was the hall where the Emperor met members of the general public.'
      }
    ],
    nearbyAttractions: ['Chandni Chowk', 'Jama Masjid', 'Raj Ghat'],
    avgTicketPriceINR: 600
  },
  {
    id: 'hawa-mahal',
    name: 'Hawa Mahal (Palace of Winds)',
    hindiName: 'हवा महल',
    location: 'Jaipur, Rajasthan',
    state: 'Rajasthan',
    coordinates: { lat: 26.9239, lng: 75.8267 },
    era: 'Kachwaha Rajput (1799 AD)',
    builder: 'Maharaja Sawai Pratap Singh',
    category: 'Palace',
    unesco: true,
    builtCentury: '18th Century AD',
    shortDescription: 'A five-storey pink sandstone honeycomb facade with 953 jharokhas (windows) designed to catch cool breeze for royal women.',
    fullHistory: 'Built in 1799 by Maharaja Sawai Pratap Singh, grandson of Jaipur founder Sawai Jai Singh, Hawa Mahal was designed by Lal Chand Ustad. The palace allowed royal ladies (purdah system) to observe everyday street life and festival processions along Jaipur’s markets without being seen from outside. The unique air flow through small latticework windows created a natural Venturi air-conditioning effect inside during scorching Rajasthani summers.',
    architectureDetails: 'Five-storey pyramid facade rising 15 meters constructed from red and pink sandstone with delicate white quicklime decoration. Features 953 carved jharokha bay windows with domed roofs and filigree jali grilles.',
    culturalSignificance: 'An architectural emblem of Jaipur, the Pink City, blending Hindu Rajput archways with Islamic brass and filigree work.',
    whyFamous: 'Famous for its unique honeycomb facade containing 953 jharokhas that create natural air ventilation.',
    interestingFacts: [
      'The building has no direct foundation on the ground — it sits on a thin curved base structure.',
      'There are no staircases inside; access to upper floors is via inclined ramps.',
      'It is actually the rear facade of the City Palace complex.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Sunny yet pleasant winter days in Rajasthan allow comfortable market strolls.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hawa_Mahal_2011.jpg?width=1200',
    threeDModelKey: 'hawa_mahal',
    quiz: [
      {
        id: 'hm-q1',
        question: 'How many small windows (jharokhas) are present on Hawa Mahal’s facade?',
        options: ['365', '500', '953', '1200'],
        correctIndex: 2,
        explanation: 'Hawa Mahal features 953 intricate carved jharokha windows.'
      },
      {
        id: 'hm-q2',
        question: 'Who was the chief architect behind Hawa Mahal?',
        options: ['Lal Chand Ustad', 'Ustad Ahmad Lahori', 'Mirak Mirza Ghiyas', 'Vidhyadhar Bhattacharya'],
        correctIndex: 0,
        explanation: 'Lal Chand Ustad designed Hawa Mahal in the shape of Lord Krishna’s crown.'
      },
      {
        id: 'hm-q3',
        question: 'Why were the jharokhas primarily built for royal ladies?',
        options: ['To store grains', 'To observe street festivals unseen under purdah custom', 'For archers during wars', 'For sunbathing'],
        correctIndex: 1,
        explanation: 'It allowed royal women to watch street life without violating purdah rules.'
      },
      {
        id: 'hm-q4',
        question: 'How do visitors navigate to the upper floors inside Hawa Mahal?',
        options: ['Elevators', 'Spiral staircases', 'Inclined ramps', 'Rope ladders'],
        correctIndex: 2,
        explanation: 'Ramps were built instead of stairs to allow palanquins (palkis) to be carried.'
      },
      {
        id: 'hm-q5',
        question: 'Which deity’s crown was the overall shape of Hawa Mahal inspired by?',
        options: ['Lord Shiva', 'Lord Krishna', 'Lord Ganesha', 'Lord Vishnu'],
        correctIndex: 1,
        explanation: 'Maharaja Pratap Singh, a devotee of Lord Krishna, designed it to resemble Krishna’s mukut.'
      }
    ],
    nearbyAttractions: ['City Palace Jaipur', 'Jantar Mantar', 'Albert Hall Museum', 'Amer Fort'],
    avgTicketPriceINR: 500
  },
  {
    id: 'konark-sun-temple',
    name: 'Konark Sun Temple',
    hindiName: 'कोणार्क सूर्य मंदिर',
    location: 'Konark, Puri District, Odisha',
    state: 'Odisha',
    coordinates: { lat: 19.8876, lng: 86.0945 },
    era: 'Eastern Ganga Dynasty (1250 AD)',
    builder: 'King Narasimhadeva I',
    category: 'Temple',
    unesco: true,
    builtCentury: '13th Century AD',
    shortDescription: 'A monumental stone chariot dedicated to Sun God Surya, complete with 24 carved stone wheels and 7 galloping horses.',
    fullHistory: 'Built around 1250 AD by King Narasimhadeva I of the Eastern Ganga Dynasty to commemorate military victories, the Konark temple was conceptualized as a giant 100-foot-high stone chariot pulling the Sun God Surya across the sky. European sailors called it the Black Pagoda due to its dark stone color contrasting with Puri’s White Pagoda (Jagannath Temple). In 1984, it was declared a UNESCO World Heritage Site.',
    architectureDetails: 'Kalinga architectural style featuring 24 intricately carved stone sundial wheels measuring 12 feet in diameter and 7 stone horses representing the days of the week. The wheels function as precise sundials accurate to minutes.',
    culturalSignificance: 'A triumph of medieval Odishan temple art and advanced astronomical stonemasonry.',
    whyFamous: 'Famous for its 24 carved sundial wheels that can accurately calculate time based on shadows cast by the sun.',
    interestingFacts: [
      'The 24 wheels represent the 12 months of the Hindu calendar in pairs or 24 hours of the day.',
      'Legend says the main tower once contained a heavy lodestone magnet that kept the idol suspended in mid-air.',
      'Depicted on the reverse side of the Indian ₹10 currency note.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Mild coastal weather and the annual Konark Dance Festival in December.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/13th%20Century%20sculptures%20at%20Konark%20Sun%20Temple%20Puri%20district%2C%20Odisha%2C%20India.jpg?width=1200',
    threeDModelKey: 'konark',
    quiz: [
      {
        id: 'ks-q1',
        question: 'Which deity is the Konark Temple dedicated to?',
        options: ['Lord Shiva', 'Surya (Sun God)', 'Lord Vishnu', 'Goddess Durga'],
        correctIndex: 1,
        explanation: 'It was built as a celestial stone chariot for Surya, the Sun God.'
      },
      {
        id: 'ks-q2',
        question: 'How many carved stone wheels frame the base of the Konark chariot temple?',
        options: ['12', '16', '24', '36'],
        correctIndex: 2,
        explanation: 'There are 24 carved stone wheels representing hours or fortnights of the year.'
      },
      {
        id: 'ks-q3',
        question: 'Which Indian banknote features the Konark Sun Temple wheel on its back?',
        options: ['₹10', '₹50', '₹100', '₹500'],
        correctIndex: 0,
        explanation: 'The ₹10 note depicts the famous Konark sundial wheel.'
      },
      {
        id: 'ks-q4',
        question: 'What nickname did European mariners give to the Konark Sun Temple?',
        options: ['White Pagoda', 'Black Pagoda', 'Golden Spire', 'Red Citadel'],
        correctIndex: 1,
        explanation: 'Sailing ships called it the Black Pagoda as an ocean landmark.'
      },
      {
        id: 'ks-q5',
        question: 'Who was the Eastern Ganga king who commissioned the temple in 1250 AD?',
        options: ['Anantavarman Chodaganga', 'Narasimhadeva I', 'Kharavela', 'Kapilendra Deva'],
        correctIndex: 1,
        explanation: 'King Narasimhadeva I built the temple to celebrate victory over invading forces.'
      }
    ],
    nearbyAttractions: ['Chandrabhaga Beach', 'Puri Jagannath Temple', 'Chilika Lake'],
    avgTicketPriceINR: 600
  },
  {
    id: 'sanchi-stupa',
    name: 'Sanchi Stupa',
    hindiName: 'साँची का स्तूप',
    location: 'Sanchi, Raisen District, Madhya Pradesh',
    state: 'Madhya Pradesh',
    coordinates: { lat: 23.4818, lng: 77.7398 },
    era: 'Mauryan Empire (3rd Century BC)',
    builder: 'Emperor Ashoka the Great',
    category: 'Monument',
    unesco: true,
    builtCentury: '3rd Century BC',
    shortDescription: 'The oldest stone structure in India commissioned by Emperor Ashoka, featuring exquisite carved stone torana gateways depicting Buddha’s life.',
    fullHistory: 'Commissioned by Emperor Ashoka in the 3rd century BC after his conversion to Buddhism, the Great Stupa at Sanchi was built over Buddha’s sacred relics. Expanded during the Shunga and Satavahana periods, four intricately carved toranas (gateways) were added in the 1st century BC. Rediscovered by British officer General Taylor in 1818, it remains the best-preserved early Buddhist monument complex in existence.',
    architectureDetails: 'A massive hemispherical brick and stone dome (anda) measuring 36.5 meters in diameter and 16.4 meters high, surmounted by a square railing (harmika) and a three-tiered stone umbrella (chhatra) symbolizing the Three Jewels of Buddhism.',
    culturalSignificance: 'The premier surviving treasure of ancient Indian Buddhist art, architecture, and sculpture.',
    whyFamous: 'Featured on the back of the Indian ₹200 currency note and famous for its intact stone torana gateways.',
    interestingFacts: [
      'Buddha is never represented in human form on Sanchi gateway reliefs; he is symbolized by lotus flowers, footprints, or a wheel.',
      'Emperor Ashoka’s wife Devi was born in nearby Vidisha and oversaw early construction.',
      'The National Emblem of India (Ashoka Lion Capital) was found at Sanchi and Sarnath.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Cooler central Indian winter weather provides optimal conditions for walking around the hilltop ruins.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sanchi_Stupa_from_Eastern_gate%2C_Madhya_Pradesh.jpg?width=1200',
    threeDModelKey: 'sanchi',
    quiz: [
      {
        id: 'ss-q1',
        question: 'Who originally commissioned the Great Stupa at Sanchi in the 3rd century BC?',
        options: ['Chandragupta Maurya', 'Emperor Ashoka', 'Kanishka', 'Harsha'],
        correctIndex: 1,
        explanation: 'Emperor Ashoka commissioned the stupa after adopting Buddhism.'
      },
      {
        id: 'ss-q2',
        question: 'Which Indian currency note features the Sanchi Stupa on its reverse side?',
        options: ['₹50', '₹100', '₹200', '₹500'],
        correctIndex: 2,
        explanation: 'The bright yellow ₹200 banknote showcases Sanchi Stupa.'
      },
      {
        id: 'ss-q3',
        question: 'How is Lord Buddha depicted in the early relief carvings at Sanchi?',
        options: ['As a human prince', 'Through symbols like footprints, lotus, and the Bodhi tree', 'As a giant statue', 'As a golden dragon'],
        correctIndex: 1,
        explanation: 'Early Buddhist art was aniconic; Buddha was shown via symbols.'
      },
      {
        id: 'ss-q4',
        question: 'What are the elaborate ornamental stone entry gateways around Sanchi Stupa called?',
        options: ['Gopurams', 'Toranas', 'Jharokhas', 'Chhatris'],
        correctIndex: 1,
        explanation: 'The four stone gateways surrounding the stupa are known as toranas.'
      },
      {
        id: 'ss-q5',
        question: 'In which year was Sanchi Stupa declared a UNESCO World Heritage Site?',
        options: ['1989', '1995', '2000', '2005'],
        correctIndex: 0,
        explanation: 'It became a UNESCO World Heritage Site in 1989.'
      }
    ],
    nearbyAttractions: ['Udayagiri Caves', 'Vidisha Ruins', 'Bhopal Lakes'],
    avgTicketPriceINR: 600
  },
  {
    id: 'charminar',
    name: 'Charminar',
    hindiName: 'चारमीनार',
    location: 'Hyderabad, Telangana',
    state: 'Telangana',
    coordinates: { lat: 17.3616, lng: 78.4747 },
    era: 'Qutb Shahi Dynasty (1591 AD)',
    builder: 'Sultan Muhammad Quli Qutb Shah',
    category: 'Monument',
    unesco: false,
    builtCentury: '16th Century AD',
    shortDescription: 'A 56-meter square monument with four grand arches and four soaring minarets, built to celebrate the eradication of a deadly plague.',
    fullHistory: 'Built in 1591 by Muhammad Quli Qutb Shah, fifth ruler of the Qutb Shahi Dynasty, Charminar marks the founding of Hyderabad city. Legend states the Sultan prayed for the end of a devastating plague sweeping his kingdom and vowed to erect a mosque on the spot where he prayed once the disease abated. Positioned at the intersection of historical trade routes connecting Golconda Fort to coastal ports, it remains the icon of Hyderabad.',
    architectureDetails: 'Indo-Islamic structure incorporating Persian architectural elements built of granite, limestone, mortar, and pulverized marble. Features four 48.7-meter minarets, a mosque on the top floor, and 45 prayer spaces.',
    culturalSignificance: 'The defining historic centerpiece and cultural identity of Hyderabad city.',
    whyFamous: 'Famous for its four monumental minarets and bustling surrounding Laad Bazaar pearl markets.',
    interestingFacts: [
      'An underground secret tunnel allegedly connects Charminar to Golconda Fort 8 km away as an escape route.',
      'The top floor houses the oldest surviving mosque in Hyderabad.',
      'The four grand arches face the four cardinal directions (North, South, East, West).'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Pleasant winter weather in Hyderabad avoids intense summer heat.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Charminar_Hyderabad_1.jpg?width=1200',
    threeDModelKey: 'charminar',
    quiz: [
      {
        id: 'cm-q1',
        question: 'In which year was Charminar constructed by Muhammad Quli Qutb Shah?',
        options: ['1498', '1591', '1650', '1707'],
        correctIndex: 1,
        explanation: 'Charminar was constructed in 1591 to mark the establishment of Hyderabad.'
      },
      {
        id: 'cm-q2',
        question: 'What historical event prompted the building of Charminar according to tradition?',
        options: ['Eradication of a deadly plague epidemic', 'A grand wedding', 'Victory in the Battle of Talikota', 'Discovery of diamonds'],
        correctIndex: 0,
        explanation: 'It was built in gratitude after a plague epidemic ended in the region.'
      },
      {
        id: 'cm-q3',
        question: 'What famous market surrounds Charminar, known for lacquer bangles and pearls?',
        options: ['Laad Bazaar', 'Chandni Chowk', 'Johari Bazaar', 'Sarafa Bazaar'],
        correctIndex: 0,
        explanation: 'Laad Bazaar is world-renowned for traditional bangles and Hyderabad pearls.'
      },
      {
        id: 'cm-q4',
        question: 'Which historic fort is Charminar rumored to be connected to via a secret underground tunnel?',
        options: ['Golconda Fort', 'Chittorgarh Fort', 'Gwalior Fort', 'Aguada Fort'],
        correctIndex: 0,
        explanation: 'Legends state an emergency tunnel leads to Golconda Fort.'
      },
      {
        id: 'cm-q5',
        question: 'What does the name "Charminar" literally translate to?',
        options: ['Four Gates', 'Four Minarets', 'Four Towers', 'Four Pillars'],
        correctIndex: 1,
        explanation: '"Char" means four and "Minar" means minarets or towers.'
      }
    ],
    nearbyAttractions: ['Mecca Masjid', 'Chowmahalla Palace', 'Salarchung Museum', 'Golconda Fort'],
    avgTicketPriceINR: 300
  },
  {
    id: 'statue-of-unity',
    name: 'Statue of Unity',
    hindiName: 'स्टैच्यू ऑफ यूनिटी',
    location: 'Kevadia, Narmada District, Gujarat',
    state: 'Gujarat',
    coordinates: { lat: 21.838, lng: 73.7191 },
    era: 'Modern India (2018 AD)',
    builder: 'Government of India (Sculptor Ram V. Sutar)',
    category: 'Memorial',
    unesco: false,
    builtCentury: '21st Century AD',
    shortDescription: 'The world’s tallest statue standing at 182 meters, honoring Sardar Vallabhbhai Patel, the Iron Man of India.',
    fullHistory: 'Inaugurated on October 31, 2018, marking the 143rd birth anniversary of Sardar Vallabhbhai Patel, the statue stands facing the Narmada River and Sardar Sarovar Dam. Designed by Padma Bhushan sculptor Ram V. Sutar and constructed by Larsen & Toubro in 33 months, the monument pays tribute to Patel’s vital role in integrating 565 princely states into the Republic of India post-1947.',
    architectureDetails: 'Engineered to withstand earthquake tremors up to 6.5 Richter scale and wind speeds of 220 km/h. Constructed with 1,700 tonnes of bronze cladding over 180,000 cubic meters of concrete and 18,500 tonnes of reinforced steel. Features a high-speed viewing gallery at a height of 153 meters inside Patel’s chest.',
    culturalSignificance: 'A national monument symbolizing unity, engineering ambition, and patriot leadership.',
    whyFamous: 'Holding the official Guinness World Record as the world’s tallest statue at 182 meters.',
    interestingFacts: [
      'It is almost twice the height of the Statue of Liberty in New York (93 meters).',
      'The height of 182 meters was specifically chosen to match the 182 assembly constituencies of Gujarat.',
      'Farmers from across 169,000 villages in India donated iron tools to collect steel used in the base structure.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Pleasant winter breeze and full water level in the Narmada dam reservoir.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Statue_of_Unity.jpg?width=1200',
    threeDModelKey: 'statue_unity',
    quiz: [
      {
        id: 'sou-q1',
        question: 'Who is depicted in the Statue of Unity?',
        options: ['Mahatma Gandhi', 'Sardar Vallabhbhai Patel', 'Jawaharlal Nehru', 'Subhas Chandra Bose'],
        correctIndex: 1,
        explanation: 'It honors India’s first Deputy Prime Minister and Home Minister Sardar Patel.'
      },
      {
        id: 'sou-q2',
        question: 'What is the exact height of the Statue of Unity in meters?',
        options: ['120 m', '153 m', '182 m', '210 m'],
        correctIndex: 2,
        explanation: 'At 182 meters, it is the tallest statue in the world.'
      },
      {
        id: 'sou-q3',
        question: 'Which legendary Indian sculptor designed the Statue of Unity?',
        options: ['Anish Kapoor', 'Ram V. Sutar', 'M. F. Husain', 'Satish Gujral'],
        correctIndex: 1,
        explanation: 'Celebrated sculptor Ram V. Sutar designed the statue portrait.'
      },
      {
        id: 'sou-q4',
        question: 'Which river faces the front of the Statue of Unity complex?',
        options: ['Sabarmati', 'Narmada', 'Tapi', 'Mahi'],
        correctIndex: 1,
        explanation: 'It stands on Sadhu Bet island facing the Narmada River and Sardar Sarovar Dam.'
      },
      {
        id: 'sou-q5',
        question: 'Why was the height 182 meters chosen for the statue?',
        options: ['To match the 182 legislative assembly seats of Gujarat', 'Random number', 'Height of Patel in inches', 'Number of freedom fighters'],
        correctIndex: 0,
        explanation: 'The height represents Gujarat’s 182 legislative assembly seats.'
      }
    ],
    nearbyAttractions: ['Sardar Sarovar Dam', 'Valley of Flowers', 'Glow Garden Kevadia', 'Cactus Garden'],
    avgTicketPriceINR: 1000
  },
  {
    id: 'brihadisvara-temple',
    name: 'Brihadisvara Temple',
    hindiName: 'बृहदेश्वर मंदिर',
    location: 'Thanjavur, Tamil Nadu',
    state: 'Tamil Nadu',
    coordinates: { lat: 10.7828, lng: 79.1318 },
    era: 'Chola Empire (1010 AD)',
    builder: 'Emperor Raja Raja Chola I',
    category: 'Temple',
    unesco: true,
    builtCentury: '11th Century AD',
    shortDescription: 'A Chola architectural triumph featuring a 66-meter granite vimana tower topped by an 80-tonne single granite capstone.',
    fullHistory: 'Completed in 1010 AD by Raja Raja Chola I, Brihadisvara Temple (also known as Peruvudaiyar Kovil) is a masterpiece of Dravidian architecture. Constructed entirely of granite in a region with no natural granite quarries nearby, the temple demonstrated Chola naval dominance and wealth. It forms part of the UNESCO World Heritage Site "Great Living Chola Temples".',
    architectureDetails: 'Features a 13-tier vimana tower rising 66 meters. The crowning capstone (Kumbam) carved from a single 80-tonne block of granite was hauled to the top using a 6 km long inclined earth ramp. A monolithic Nandi bull statue carved from a single stone guards the entrance.',
    culturalSignificance: 'The peak of classical Tamil Dravidian temple architecture, Chola bronze casting, and temple dance traditions.',
    whyFamous: 'Famous for its 80-tonne monolithic granite capstone placed atop a 66-meter high tower without cranes 1000 years ago.',
    interestingFacts: [
      'The temple vimana tower shadow reportedly falls within its own base around noon.',
      'Over 130,000 tonnes of granite were used in construction.',
      'Intricate Chola frescoes discovered in inner circumambulatory passages date back to 1010 AD.'
    ],
    bestMonthsToVisit: ['November', 'December', 'January', 'February'],
    bestMonthsReason: 'Cooler winter monsoon aftermath climate in Tamil Nadu plains.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Brihadeeswarar_Temple_Thanjavur.jpg?width=1200',
    threeDModelKey: 'brihadisvara',
    quiz: [
      {
        id: 'bt-q1',
        question: 'Which Chola Emperor built the Brihadisvara Temple in 1010 AD?',
        options: ['Rajendra Chola I', 'Raja Raja Chola I', 'Karikala Chola', 'Kulothunga Chola I'],
        correctIndex: 1,
        explanation: 'Raja Raja Chola I built the grand temple at Thanjavur.'
      },
      {
        id: 'bt-q2',
        question: 'How much does the monolithic granite top capstone (Kumbam) weigh?',
        options: ['20 tonnes', '50 tonnes', '80 tonnes', '150 tonnes'],
        correctIndex: 2,
        explanation: 'The top dome stone was carved from a single 80-tonne granite block.'
      },
      {
        id: 'bt-q3',
        question: 'Which architectural style does Brihadisvara Temple represent?',
        options: ['Nagara style', 'Dravidian architecture', 'Vesara style', 'Kalinga style'],
        correctIndex: 1,
        explanation: 'It is the quintessential example of Dravidian Tamil temple architecture.'
      },
      {
        id: 'bt-q4',
        question: 'How did Chola engineers move the 80-tonne capstone to the top of the 66-meter tower?',
        options: ['Wood cranes', 'A 6 km long inclined earth ramp', 'Elephants with ropes', 'Helicopters'],
        correctIndex: 1,
        explanation: 'A 6 km inclined dirt ramp allowed rollers and bullocks to drag the stone to the top.'
      },
      {
        id: 'bt-q5',
        question: 'Which primary stone material was used for the entire temple structure?',
        options: ['Sandstone', 'Marble', 'Granite', 'Basalt'],
        correctIndex: 2,
        explanation: 'The entire temple was constructed using hard granite brought from afar.'
      }
    ],
    nearbyAttractions: ['Thanjavur Maratha Palace', 'Saraswathi Mahal Library', 'Gangaikonda Cholapuram'],
    avgTicketPriceINR: 500
  },
  {
    id: 'ajanta-caves',
    name: 'Ajanta Caves',
    hindiName: 'अजंता की गुफाएं',
    location: 'Sambhaji Nagar (Aurangabad), Maharashtra',
    state: 'Maharashtra',
    coordinates: { lat: 20.552, lng: 75.7004 },
    era: 'Satavahana & Vakataka Dynasties (2nd Century BC – 5th Century AD)',
    builder: 'Buddhist Monks & Royal Patrons',
    category: 'Cave',
    unesco: true,
    builtCentury: '2nd Century BC',
    shortDescription: '30 rock-cut Buddhist cave monuments carved into a horseshoe gorge, renowned for ancient tempera mural paintings.',
    fullHistory: 'Carved into the basalt rock cliff of a horseshoe-shaped ravine along the Waghur River between the 2nd century BC and 5th century AD. Cared for by Buddhist monks who used the caves as prayer halls (Chaityas) and monasteries (Viharas). Forgotten for centuries after Buddhism declined in India, the caves were accidentally rediscovered in 1819 by British hunting officer John Smith while tracking a tiger.',
    architectureDetails: '30 rock-cut caves carved out of flood basalt volcanic rock. Features masterpieces of ancient Indian mural paintings created using the tempera technique on mud-plastered rock walls, depicting Jataka tales and Bodhisattvas Padmapani and Vajrapani.',
    culturalSignificance: 'The highest masterpiece of ancient Indian painting and rock-cut Buddhist architecture.',
    whyFamous: 'Famous worldwide for intact 1,500-year-old Buddhist tempera mural paintings and rock sculpture.',
    interestingFacts: [
      'Rediscovered in 1819 by John Smith who scratched his name on Cave 10.',
      'Natural mineral pigments like lapis lazuli, red ochre, and kaolin were used to paint the murals.',
      'The cave mirrors reflect sunlight inside illuminating inner sanctum statues without artificial torches.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Monsoon streams flow over the gorge in October, followed by pleasant dry winter weather.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cave%2026%2C%20Ajanta.jpg?width=1200',
    threeDModelKey: 'ajanta',
    quiz: [
      {
        id: 'ac-q1',
        question: 'Who accidentally rediscovered the hidden Ajanta Caves in 1819 while hunting?',
        options: ['John Smith', 'Alexander Cunningham', 'Robert Clive', 'Lord Curzon'],
        correctIndex: 0,
        explanation: 'British cavalry officer John Smith rediscovered Cave 10 while hunting tigers.'
      },
      {
        id: 'ac-q2',
        question: 'What art technique was used for the ancient paintings inside Ajanta Caves?',
        options: ['Oil painting', 'Tempera / Fresco secco on mud plaster', 'Acrylic painting', 'Watercolors'],
        correctIndex: 1,
        explanation: 'Murals were painted on wet/dry plaster prepared with clay, cow dung, and rice husk.'
      },
      {
        id: 'ac-q3',
        question: 'Which Buddhist figures are depicted in the famous murals of Cave 1?',
        options: ['Bodhisattva Padmapani & Vajrapani', 'Ashoka & Harsha', 'Mahavira & Parshvanatha', 'Nagarjuna & Vasubandhu'],
        correctIndex: 0,
        explanation: 'The iconic Bodhisattva Padmapani holding a lotus flower adorns Cave 1.'
      },
      {
        id: 'ac-q4',
        question: 'Which river flows along the horseshoe-shaped gorge below Ajanta Caves?',
        options: ['Godavari River', 'Waghur River', 'Krishna River', 'Narmada River'],
        correctIndex: 1,
        explanation: 'The Waghur River loops around the cliff gorge.'
      },
      {
        id: 'ac-q5',
        question: 'How many rock-cut caves make up the Ajanta complex?',
        options: ['12', '24', '30', '48'],
        correctIndex: 2,
        explanation: 'There are 30 numbered rock-cut caves.'
      }
    ],
    nearbyAttractions: ['Ellora Caves', 'Bibi Ka Maqbara', 'Daulatabad Fort'],
    avgTicketPriceINR: 600
  },
  {
    id: 'mysore-palace',
    name: 'Mysore Palace (Amba Vilas)',
    hindiName: 'मैसूर पैलेस',
    location: 'Mysuru, Karnataka',
    state: 'Karnataka',
    coordinates: { lat: 12.3052, lng: 76.6552 },
    era: 'Wodeyar Dynasty (1897–1912 AD)',
    builder: 'Maharaja Krishnaraja Wadiyar IV',
    category: 'Palace',
    unesco: false,
    builtCentury: '20th Century AD',
    shortDescription: 'An opulent Indo-Saracenic royal palace lit up by nearly 100,000 bulbs during Dasara festivities.',
    fullHistory: 'After the old wooden palace burned down during a royal wedding in 1897, Maharaja Krishnaraja Wadiyar IV commissioned British architect Henry Irwin to construct the new Amba Vilas Palace. Completed in 1912 at a cost of ₹4.2 million, it served as the seat of the Kingdom of Mysore. During the famous 10-day Mysuru Dasara festival, the entire palace facade is illuminated by 97,000 incandescent bulbs.',
    architectureDetails: 'Indo-Saracenic architectural style blending Hindu, Mughal, Rajput, and Gothic features. Three-storey granite structure with pink marble domes, a 145-foot central tower, stained glass ceilings imported from Glasgow, and teakwood carved doors.',
    culturalSignificance: 'The grand symbol of Karnataka royal heritage and venue for the world-renowned Mysuru Dasara elephant procession.',
    whyFamous: 'Famous for its magical night illumination with nearly 100,000 electric bulbs.',
    interestingFacts: [
      'Second most visited tourist attraction in India after the Taj Mahal.',
      'Houses a solid 750 kg gold royal throne (Chinnada Simhasana) displayed during Dasara.',
      'An armor room contains weapons used by Tipu Sultan and royal Wadiyar kings.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'October timing aligns with the world-famous Mysuru Dasara festival.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mysore_Palace_Morning.jpg?width=1200',
    threeDModelKey: 'mysore_palace',
    quiz: [
      {
        id: 'mp-q1',
        question: 'Which royal dynasty built and resided in the Mysore Palace?',
        options: ['Hoysala Dynasty', 'Wodeyar (Wadiyar) Dynasty', 'Chalukya Dynasty', 'Rashtrakuta Dynasty'],
        correctIndex: 1,
        explanation: 'The Wodeyar dynasty ruled the Kingdom of Mysore from 1399 to 1947.'
      },
      {
        id: 'mp-q2',
        question: 'Approximately how many electric light bulbs illuminate Mysore Palace on special occasions?',
        options: ['10,000', '50,000', '97,000', '250,000'],
        correctIndex: 2,
        explanation: 'Nearly 97,000 bulbs light up the palace facade.'
      },
      {
        id: 'mp-q3',
        question: 'Who was the British architect who designed the current Mysore Palace completed in 1912?',
        options: ['Edwin Lutyens', 'Henry Irwin', 'Herbert Baker', 'Charles Mant'],
        correctIndex: 1,
        explanation: 'Henry Irwin designed the magnificent Indo-Saracenic palace structure.'
      },
      {
        id: 'mp-q4',
        question: 'Which famous 10-day festival draws millions to Mysore Palace every autumn?',
        options: ['Pongal', 'Mysuru Dasara', 'Onam', 'Ugadi'],
        correctIndex: 1,
        explanation: 'Mysuru Dasara features royal processions with decorated elephants.'
      },
      {
        id: 'mp-q5',
        question: 'How heavy is the solid golden royal throne displayed during Dasara inside the palace?',
        options: ['100 kg', '350 kg', '750 kg', '1200 kg'],
        correctIndex: 2,
        explanation: 'The royal golden throne weighs approximately 750 kilograms.'
      }
    ],
    nearbyAttractions: ['Chamundi Hill', 'Brindavan Gardens', 'Mysore Zoo', 'Srirangapatna'],
    avgTicketPriceINR: 500
  },
  {
    id: 'hampi-monuments',
    name: 'Hampi Group of Monuments',
    hindiName: 'हम्पी स्मारक समूह',
    location: 'Vijayanagara District, Karnataka',
    state: 'Karnataka',
    coordinates: { lat: 15.335, lng: 76.46 },
    era: 'Vijayanagara Empire (1336–1565 AD)',
    builder: 'Harihara I, Bukka Raya & Krishnadevaraya',
    category: 'Monument',
    unesco: true,
    builtCentury: '14th Century AD',
    shortDescription: 'Surreal boulder landscape filled with 1,600 surviving ruins of the wealthy medieval Vijayanagara capital, featuring the famous Stone Chariot.',
    fullHistory: 'Hampi was the capital of the Vijayanagara Empire from 1336 until its destruction by allied Deccan Sultanates following the Battle of Talikota in 1565. By the 15th century, chroniclers like Persian ambassador Abdur Razzaq described Vijayanagara as one of the largest and richest cities in the world, trading in diamonds, horses, and silks. The sprawling ruins spread over 4,100 hectares contain temples, royal enclosures, granaries, and stepwells.',
    architectureDetails: 'Dravidian Vijayanagara style built using local granite boulders. Highlights include the Virupaksha Temple with its 50-meter gopuram, the Vittala Temple with its musical pillars (SaReGaMa pillars) and iconic Stone Chariot, and the Lotus Mahal.',
    culturalSignificance: 'An open-air museum testifying to the golden age of South Indian medieval empire and arts.',
    whyFamous: 'Famous for the monolithic Stone Chariot at Vittala Temple, featured on the Indian ₹50 currency note.',
    interestingFacts: [
      'The ₹50 currency note depicts Hampi’s Stone Chariot.',
      'The 56 pillars in the Vittala Temple hall produce musical tones when gently struck.',
      'Legend identifies Hampi as Kishkindha, the ape kingdom mentioned in the Ramayana epic.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Winter season provides comfortable weather for walking among boulder-strewn ruins.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Virupaksha_Temple_Hampi.jpg?width=1200',
    threeDModelKey: 'hampi',
    quiz: [
      {
        id: 'hp-q1',
        question: 'Which powerful empire had its capital at Hampi from 1336 to 1565 AD?',
        options: ['Chola Empire', 'Vijayanagara Empire', 'Chalukya Empire', 'Maratha Empire'],
        correctIndex: 1,
        explanation: 'Hampi was the grand capital of the Vijayanagara Empire.'
      },
      {
        id: 'hp-q2',
        question: 'Which Indian banknote features Hampi’s Stone Chariot on its back?',
        options: ['₹20', '₹50', '₹100', '₹500'],
        correctIndex: 1,
        explanation: 'The fluorescent blue ₹50 note showcases Hampi Stone Chariot.'
      },
      {
        id: 'hp-q3',
        question: 'What is special about the 56 granite pillars inside Hampi’s Vittala Temple hall?',
        options: ['They emit musical notes when tapped', 'They rotate', 'They glow in dark', 'They float above floor'],
        correctIndex: 0,
        explanation: 'The famous musical pillars produce melodic tones.'
      },
      {
        id: 'hp-q4',
        question: 'Which sacred river flows alongside Hampi’s temple complex?',
        options: ['Kaveri River', 'Tungabhadra River', 'Krishna River', 'Godavari River'],
        correctIndex: 1,
        explanation: 'The Tungabhadra River flows through Hampi’s granite boulder valley.'
      },
      {
        id: 'hp-q5',
        question: 'Which epic mythological ape kingdom of Sugriva is identified with Hampi?',
        options: ['Lanka', 'Kishkindha', 'Ayodhya', 'Dwaraka'],
        correctIndex: 1,
        explanation: 'In the Ramayana, Kishkindha is believed to be modern-day Hampi.'
      }
    ],
    nearbyAttractions: ['Anjanadri Hill (Hanuman Birthplace)', 'Anegundi Village', 'Badami Caves'],
    avgTicketPriceINR: 600
  },
  {
    id: 'golden-temple',
    name: 'Golden Temple (Sri Harmandir Sahib)',
    hindiName: 'स्वर्ण मंदिर',
    location: 'Amritsar, Punjab',
    state: 'Punjab',
    coordinates: { lat: 31.62, lng: 74.8765 },
    era: 'Sikh Empire & Gurus (1577–1830 AD)',
    builder: 'Guru Ram Das & Maharaja Ranjit Singh',
    category: 'Religious',
    unesco: false,
    builtCentury: '16th Century AD',
    shortDescription: 'The holiest shrine of Sikhism, surrounded by the sacred Amrit Sarovar lake and plated with 750 kg of pure gold leaf.',
    fullHistory: 'Founded in 1577 by the fourth Sikh Guru, Guru Ram Das, who excavated the holy tank (Amrit Sarovar). The temple construction was initiated by the fifth Guru, Guru Arjan Dev, who installed the Adi Granth scripture inside in 1604. Rebuilt several times after invasions, Maharaja Ranjit Singh overlaid the sanctuary with 750 kg of gold foil and marble in 1830. The temple operates the world’s largest free community kitchen (Langar), feeding up to 100,000 visitors daily regardless of religion, caste, or background.',
    architectureDetails: 'A two-storey marble structure blending Hindu and Islamic architectural forms surrounded by a square 5.1-meter deep pool of water. Four doors open to all four cardinal directions, signifying universal welcome.',
    culturalSignificance: 'The spiritual heart of global Sikhism embodying equality, service, and peace.',
    whyFamous: 'Famous for its shimmering golden sanctuary and serving free meals to over 100,000 people every day in its Langar.',
    interestingFacts: [
      'The Langar (community kitchen) serves 100,000 people daily for free, powered entirely by volunteers.',
      'The temple foundation stone was laid by a Muslim Sufi saint, Hazrat Mian Mir.',
      'Built lower than surrounding land level so visitors descend to express humility.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Mild winter climate in Punjab allows comfortable visits day or night.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Golden_Temple_Amritsar_India.jpg?width=1200',
    threeDModelKey: 'golden_temple',
    quiz: [
      {
        id: 'gt-q1',
        question: 'Which fourth Sikh Guru excavated the sacred pool (Amrit Sarovar) and founded Amritsar in 1577?',
        options: ['Guru Nanak Dev', 'Guru Ram Das', 'Guru Arjan Dev', 'Guru Gobind Singh'],
        correctIndex: 1,
        explanation: 'Guru Ram Das founded the city of Amritsar and its holy pool.'
      },
      {
        id: 'gt-q2',
        question: 'Which Sikh ruler gilded the upper storeys of Harmandir Sahib with 750 kg of gold in 1830?',
        options: ['Maharaja Ranjit Singh', 'Banda Singh Bahadur', 'Maharaja Duleep Singh', 'Hari Singh Nalwa'],
        correctIndex: 0,
        explanation: 'Maharaja Ranjit Singh covered the shrine in gold leaf, giving it the name Golden Temple.'
      },
      {
        id: 'gt-q3',
        question: 'Which Muslim Sufi saint was invited to lay the foundation stone of the Golden Temple?',
        options: ['Hazrat Mian Mir', 'Nizamuddin Auliya', 'Khwaja Moinuddin Chishti', 'Baba Farid'],
        correctIndex: 0,
        explanation: 'Sufi saint Mian Mir of Lahore laid the foundation stone in 1589.'
      },
      {
        id: 'gt-q4',
        question: 'Approximately how many people eat free meals at the Golden Temple Langar each day?',
        options: ['1,000', '10,000', '100,000', '1,000,000'],
        correctIndex: 2,
        explanation: 'Up to 100,000 pilgrims and visitors eat free hot meals every day.'
      },
      {
        id: 'gt-q5',
        question: 'What do the four entry doors of Sri Harmandir Sahib represent?',
        options: ['Four seasons', 'Welcoming people from all four directions and walks of life', 'Four Sikh Gurus', 'Four rivers of Punjab'],
        correctIndex: 1,
        explanation: 'Four doors symbolize that all human beings are welcome regardless of creed or caste.'
      }
    ],
    nearbyAttractions: ['Jallianwala Bagh', 'Wagah Border', 'Partition Museum'],
    avgTicketPriceINR: 0
  },
  {
    id: 'humayuns-tomb',
    name: 'Humayun’s Tomb',
    hindiName: 'हुमायूँ का मक़बरा',
    location: 'Nizamuddin East, New Delhi',
    state: 'Delhi',
    coordinates: { lat: 28.5848, lng: 77.2497 },
    era: 'Mughal Empire (1565–1572 AD)',
    builder: 'Empress Bega Begum (Jahangir’s stepmother)',
    category: 'Tomb',
    unesco: true,
    builtCentury: '16th Century AD',
    shortDescription: 'The first grand garden-tomb on the Indian subcontinent, serving as the direct architectural inspiration for the Taj Mahal.',
    fullHistory: 'Commissioned in 1565 by Empress Bega Begum (Haji Begum) for her husband, the second Mughal Emperor Humayun. Designed by Persian architect Mirak Mirza Ghiyas, it was the first structure in India to employ red sandstone at such a grand scale and surrounded by formal Persian Charbagh (four-fold) gardens. It served as a dormitory of the Mughals, containing over 150 royal family graves.',
    architectureDetails: 'Symmetrical garden tomb featuring a double dome clad in white marble rising 42.5 meters. Red sandstone facade inlaid with white marble details, set in the center of a 30-acre quadrilateral Charbagh garden intersected by water channels.',
    culturalSignificance: 'The proto-prototype of Mughal mausoleum architecture in India.',
    whyFamous: 'Famous as the direct architectural predecessor and prototype for the Taj Mahal.',
    interestingFacts: [
      'The last Mughal Emperor Bahadur Shah Zafar surrendered to British officer Hodson here in 1857.',
      'Contains over 150 graves of Mughal princes, queens, and emperors.',
      'First structure in India to feature a double dome architecture.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Crisp Delhi winter sunshine illuminates the red sandstone and green gardens.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Humayun_tomb.jpg?width=1200',
    threeDModelKey: 'humayun_tomb',
    quiz: [
      {
        id: 'ht-q1',
        question: 'Who commissioned the construction of Humayun’s Tomb in 1565?',
        options: ['Akbar', 'Empress Bega Begum (Haji Begum)', 'Nur Jahan', 'Babur'],
        correctIndex: 1,
        explanation: 'Empress Bega Begum built the tomb for her deceased husband Humayun.'
      },
      {
        id: 'ht-q2',
        question: 'Which architect designed Humayun’s Tomb blending Persian and Indian styles?',
        options: ['Mirak Mirza Ghiyas', 'Ustad Ahmad Lahori', 'Bishan Das', 'Lal Chand'],
        correctIndex: 0,
        explanation: 'Persian architect Mirak Mirza Ghiyas designed the tomb.'
      },
      {
        id: 'ht-q3',
        question: 'Humayun’s Tomb served as the direct architectural inspiration for which world wonder?',
        options: ['Qutub Minar', 'Taj Mahal', 'Red Fort', 'Victoria Memorial'],
        correctIndex: 1,
        explanation: 'It established the design blueprint refined decades later in the Taj Mahal.'
      },
      {
        id: 'ht-q4',
        question: 'Which layout style characterizes the 30-acre gardens around Humayun’s Tomb?',
        options: ['Charbagh (Four-fold Persian Garden)', 'Zen Garden', 'English Lawn', 'Rock Garden'],
        correctIndex: 0,
        explanation: 'Charbagh gardens are divided into four squares by flowing water channels.'
      },
      {
        id: 'ht-q5',
        question: 'Which last Mughal emperor was captured by the British at Humayun’s Tomb in 1857?',
        options: ['Shah Alam II', 'Bahadur Shah Zafar', 'Akbar Shah II', 'Muhammad Shah'],
        correctIndex: 1,
        explanation: 'Bahadur Shah Zafar took refuge here during the 1857 uprising before arrest.'
      }
    ],
    nearbyAttractions: ['Sunder Nursery', 'Nizamuddin Dargah', 'Purana Qila'],
    avgTicketPriceINR: 600
  },
  {
    id: 'lotus-temple',
    name: 'Lotus Temple (Bahá’í House of Worship)',
    hindiName: 'कमल मंदिर',
    location: 'Kalkaji, New Delhi',
    state: 'Delhi',
    coordinates: { lat: 28.5535, lng: 77.2588 },
    era: 'Modern Era (1986 AD)',
    builder: 'Fariborz Sahba (Bahá’í Community)',
    category: 'Religious',
    unesco: false,
    builtCentury: '20th Century AD',
    shortDescription: 'An expressionist lotus flower-shaped Bahá’í House of Worship with 27 free-standing marble petals welcoming all faiths.',
    fullHistory: 'Dedicated in December 1986, the Lotus Temple was designed by Iranian-Canadian architect Fariborz Sahba. Built using white marble quarried from Mount Pentelicus in Greece (the same source used for the Parthenon), the building symbolizes unity, purity, and universal love according to Bahá’í teachings. The temple contains no idols, pictures, or religious ritual symbols, serving as a silent meditation sanctuary for people of all faiths.',
    architectureDetails: '27 free-standing petals arranged in clusters of three to form nine doors opening into a central hall capable of holding 2,500 people. Surrounding the petal structure are nine blue water ponds simulating a lotus floating on water.',
    culturalSignificance: 'A modern architectural icon celebrating religious harmony and interfaith unity in India.',
    whyFamous: 'One of the most visited modern buildings in the world with over 100 million visitors since opening.',
    interestingFacts: [
      'The entire exterior marble was cut and polished in Italy before being shipped to Delhi.',
      'The central hall uses natural ventilation through roof openings, eliminating air-conditioning.',
      'No religious sermons or priest rituals are held inside; visitors meditate in silence.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Cooler months allow visitors to stroll through landscaped gardens and ponds.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/LotusDelhi.jpg?width=1200',
    threeDModelKey: 'lotus_temple',
    quiz: [
      {
        id: 'lt-q1',
        question: 'Which faith does the Lotus Temple belong to?',
        options: ['Buddhism', 'Bahá’í Faith', 'Jainism', 'Hinduism'],
        correctIndex: 1,
        explanation: 'It is one of eight major Bahá’í Houses of Worship around the world.'
      },
      {
        id: 'lt-q2',
        question: 'How many free-standing marble "petals" form the Lotus Temple structure?',
        options: ['12', '18', '27', '36'],
        correctIndex: 2,
        explanation: '27 marble petals arranged in groups of three form its lotus shape.'
      },
      {
        id: 'lt-q3',
        question: 'Which country’s Pentelikon mountain was the white marble imported from?',
        options: ['Italy', 'Greece', 'Spain', 'Turkey'],
        correctIndex: 1,
        explanation: 'White marble was quarried at Mount Pentelicus in Greece.'
      },
      {
        id: 'lt-q4',
        question: 'Who was the lead architect of the Lotus Temple completed in 1986?',
        options: ['Fariborz Sahba', 'Zaha Hadid', 'I. M. Pei', 'B. V. Doshi'],
        correctIndex: 0,
        explanation: 'Iranian-Canadian architect Fariborz Sahba designed the masterpiece.'
      },
      {
        id: 'lt-q5',
        question: 'What is unique about religious services held inside the main hall of Lotus Temple?',
        options: ['Only priests can speak', 'People of all religions are welcome to read any holy scripture silently', 'Sacrifices are conducted', 'Only music is played'],
        correctIndex: 1,
        explanation: 'No rituals or sermons exist; scripture readings from all religions are allowed.'
      }
    ],
    nearbyAttractions: ['Kalkaji Mandir', 'ISCKON Temple Delhi', 'Nehru Place'],
    avgTicketPriceINR: 0
  },
  {
    id: 'rani-ki-vav',
    name: 'Rani ki Vav (The Queen’s Stepwell)',
    hindiName: 'रानी की वाव',
    location: 'Patan, Gujarat',
    state: 'Gujarat',
    coordinates: { lat: 23.8589, lng: 72.102 },
    era: 'Soleski (Chaulukya) Dynasty (1063 AD)',
    builder: 'Queen Udayamati',
    category: 'Stepwell',
    unesco: true,
    builtCentury: '11th Century AD',
    shortDescription: 'An inverted underground stepwell temple designed as a subterranean tribute to water with over 500 major stone sculptures.',
    fullHistory: 'Built in 1063 AD by Queen Udayamati in memory of her husband King Bhimdev I of the Solanki Dynasty. Flooded by the Saraswati River shortly after completion, the stepwell remained buried under silt for centuries until excavated by the Archaeological Survey of India in the late 1980s. The pristine condition of the subterranean carvings led to its inclusion as a UNESCO World Heritage Site in 2014.',
    architectureDetails: 'Seven levels of stairs lined with over 500 principal sculptures and 1,000 minor ones carved into Maru-Gurjara style walls. Designed as an inverted temple highlighting the sanctity of subterranean water.',
    culturalSignificance: 'The peak of subterranean stepwell engineering and stone artistry in ancient Western India.',
    whyFamous: 'Depicted on the reverse side of the Indian ₹100 banknote.',
    interestingFacts: [
      'Featured on the back of the lavender ₹100 currency note.',
      'Contains a secret 30 km underground tunnel leading to the nearby town of Sidhpur.',
      'Silt from the Saraswati river preserved the delicate marble-like sandstone carvings intact for 800 years.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Mild winter days in Gujarat ideal for climbing down the 7 levels.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Rani_ki_vav_04.jpg?width=1200',
    threeDModelKey: 'generic_monument',
    quiz: [
      {
        id: 'rkv-q1',
        question: 'Which queen commissioned Rani ki Vav stepwell in memory of her husband King Bhimdev I?',
        options: ['Queen Ahilyabai Holkar', 'Queen Udayamati', 'Rani Padmini', 'Rani Lakshmibai'],
        correctIndex: 1,
        explanation: 'Queen Udayamati built this subterranean stepwell in 1063 AD.'
      },
      {
        id: 'rkv-q2',
        question: 'Which Indian banknote features Rani ki Vav on its back?',
        options: ['₹50', '₹100', '₹200', '₹500'],
        correctIndex: 1,
        explanation: 'The lavender ₹100 note showcases Rani ki Vav.'
      },
      {
        id: 'rkv-q3',
        question: 'What river’s silt preserved the stepwell sculptures intact for centuries?',
        options: ['Saraswati River', 'Sabarmati River', 'Narmada River', 'Tapi River'],
        correctIndex: 0,
        explanation: 'Silt from the Saraswati river buried and preserved the carvings.'
      },
      {
        id: 'rkv-q4',
        question: 'How many subterranean levels descend into Rani ki Vav?',
        options: ['3', '5', '7', '10'],
        correctIndex: 2,
        explanation: 'The stepwell consists of seven terraced levels of carved stone stairs.'
      },
      {
        id: 'rkv-q5',
        question: 'In which year was Rani ki Vav declared a UNESCO World Heritage Site?',
        options: ['2001', '2010', '2014', '2018'],
        correctIndex: 2,
        explanation: 'It was added to the UNESCO World Heritage list in 2014.'
      }
    ],
    nearbyAttractions: ['Sun Temple Modhera', 'Patan Patola Saree Weaving Center', 'Patan Fort'],
    avgTicketPriceINR: 500
  },
  {
    id: 'meenakshi-temple',
    name: 'Meenakshi Amman Temple',
    hindiName: 'मीनाक्षी अम्मन मंदिर',
    location: 'Madurai, Tamil Nadu',
    state: 'Tamil Nadu',
    coordinates: { lat: 9.9195, lng: 78.1193 },
    era: 'Pandyan & Nayak Dynasties (1623–1659 AD)',
    builder: 'Tirumalai Nayak & Pandyan Kings',
    category: 'Temple',
    unesco: false,
    builtCentury: '17th Century AD',
    shortDescription: 'A colossal Dravidian temple complex featuring 14 towering colorful gopurams decorated with thousands of painted stone deities.',
    fullHistory: 'Mentioned in ancient Tamil Sangam literature dating back to the 6th century AD, the temple complex was rebuilt and dramatically expanded by King Tirumalai Nayak of the Nayak dynasty in the 17th century. Dedicated to Goddess Meenakshi (an avatar of Parvati) and her consort Sundareswarar (Shiva), the complex serves as the cultural heart of Madurai city.',
    architectureDetails: 'Sprawling 45-acre complex enclosed by high granite walls. Features 14 towering gateway towers (gopurams), the tallest reaching 52 meters, adorned with over 33,000 carved and polychrome painted stone statues of divine figures and demons. Highlights include the Hall of 1,000 Pillars (Aayiram Kaal Mandapam).',
    culturalSignificance: 'The premier center of classical Tamil culture, Chithirai festival celebrations, and temple town geometry.',
    whyFamous: 'Famous for its 14 rainbow-colored sculptured gopurams containing over 33,000 statues.',
    interestingFacts: [
      'The Hall of 1,000 Pillars actually contains 985 carved stone pillars.',
      'Goddess Meenakshi is one of the few Hindu deities worshipped as the primary ruler of a major temple kingdom before her male consort.',
      'Repainted every 12 years in vibrant colors according to temple tradition.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Tamil Nadu winter months avoid extreme summer humidity.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Madurai_Meenakshi_Amman_Temple_Gopuram.jpg?width=1200',
    threeDModelKey: 'meenakshi',
    quiz: [
      {
        id: 'mt-q1',
        question: 'Which ancient Tamil city surrounds the Meenakshi Amman Temple?',
        options: ['Chennai', 'Madurai', 'Coimbatore', 'Tiruchirappalli'],
        correctIndex: 1,
        explanation: 'The historic lotus-shaped city of Madurai revolves around the temple.'
      },
      {
        id: 'mt-q2',
        question: 'How many towering sculptured gateway towers (gopurams) surround Meenakshi Temple?',
        options: ['4', '8', '14', '21'],
        correctIndex: 2,
        explanation: 'There are 14 vibrant gopurams guarding the complex entrances.'
      },
      {
        id: 'mt-q3',
        question: 'How many carved granite pillars are present in the famous "Hall of 1,000 Pillars"?',
        options: ['985', '1000', '1012', '1200'],
        correctIndex: 0,
        explanation: 'The hall contains 985 uniquely carved pillars arranged in a grid.'
      },
      {
        id: 'mt-q4',
        question: 'Which Nayak ruler expanded the temple to its present grand scale in the 17th century?',
        options: ['Viswanatha Nayak', 'Tirumalai Nayak', 'Chokkanatha Nayak', 'Rani Mangammal'],
        correctIndex: 1,
        explanation: 'King Tirumalai Nayak built much of the present structure.'
      },
      {
        id: 'mt-q5',
        question: 'How often are the thousands of statues on the gopurams repainted according to custom?',
        options: ['Every year', 'Every 12 years', 'Every 25 years', 'Every 50 years'],
        correctIndex: 1,
        explanation: 'Every 12 years during the Mahakumbhabhishekam festival, statues are restored.'
      }
    ],
    nearbyAttractions: ['Tirumalai Nayakkar Palace', 'Gandhi Memorial Museum Madurai', 'Vandiyur Mariamman Teppakulam'],
    avgTicketPriceINR: 100
  },
  {
    id: 'amer-fort',
    name: 'Amer Fort (Amber Fort)',
    hindiName: 'आमेर किला',
    location: 'Amer, Jaipur, Rajasthan',
    state: 'Rajasthan',
    coordinates: { lat: 26.9855, lng: 75.8513 },
    era: 'Kachwaha Rajput (1592 AD)',
    builder: 'Raja Man Singh I',
    category: 'Fort',
    unesco: true,
    builtCentury: '16th Century AD',
    shortDescription: 'A hill fortress overlooking Maota Lake, famous for its glittering Sheesh Mahal (Mirror Palace) and cobblestone ramparts.',
    fullHistory: 'Constructed in 1592 by Raja Man Singh I, a trusted general of Mughal Emperor Akbar, and expanded by Jai Singh I. Amer was the citadel of the Kachwaha Rajputs before Sawai Jai Singh II founded Jaipur city in the plains below in 1727. Connected via subterranean tunnels to Jaigarh Fort on the peak above, Amer represents the peak of Rajput military and courtly luxury.',
    architectureDetails: 'Red sandstone and white marble palatial fort divided into four courtyard levels. Famous for Sheesh Mahal (Palace of Mirrors) decorated with thousands of convex imported glass mirrors that illuminate the hall with a single candle flame.',
    culturalSignificance: 'Part of the Hill Forts of Rajasthan UNESCO World Heritage Site.',
    whyFamous: 'Famous for the Sheesh Mahal (Mirror Palace) where thousands of mirrors reflect light like stars.',
    interestingFacts: [
      'A single lit candle inside the Sheesh Mahal creates the illusion of a star-filled night sky across its mirrored ceiling.',
      'Connected to Jaigarh Fort above via a 2 km secret underground escape tunnel.',
      'Overlooks the Maota Lake containing saffron gardens.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Cool Rajasthani winter temperatures ideal for climbing the hill fort ramparts.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Amber_Fort_Jaipur.jpg?width=1200',
    threeDModelKey: 'amer_fort',
    quiz: [
      {
        id: 'af-q1',
        question: 'Which Rajput king commenced construction of Amer Fort in 1592 AD?',
        options: ['Raja Man Singh I', 'Sawai Jai Singh II', 'Maharaja Pratap Singh', 'Raja Bharmal'],
        correctIndex: 0,
        explanation: 'Raja Man Singh I started construction on the hilltop fort.'
      },
      {
        id: 'af-q2',
        question: 'What makes the Sheesh Mahal (Mirror Palace) inside Amer Fort world-famous?',
        options: ['It is made of pure gold', 'Thousands of mirrors illuminate the hall with a single candle flame', 'It floats on water', 'It has sound echo walls'],
        correctIndex: 1,
        explanation: 'Convex glass mirrors reflect light so one candle lights up the entire room.'
      },
      {
        id: 'af-q3',
        question: 'Which lake lies below Amer Fort offering reflection views of its ramparts?',
        options: ['Ana Sagar', 'Maota Lake', 'Pushkar Lake', 'Fateh Sagar'],
        correctIndex: 1,
        explanation: 'Maota Lake sits at the base of the fort.'
      },
      {
        id: 'af-q4',
        question: 'Which fort atop the cliff above Amer is connected to it via an underground tunnel?',
        options: ['Jaigarh Fort', 'Nahargarh Fort', 'Chittorgarh Fort', 'Mehrangarh Fort'],
        correctIndex: 0,
        explanation: 'Jaigarh Fort stands directly above Amer Fort connected by tunnels.'
      },
      {
        id: 'af-q5',
        question: 'Amer Fort is part of which collective UNESCO World Heritage designation?',
        options: ['Royal Palaces of India', 'Hill Forts of Rajasthan', 'Desert Monuments', 'Silk Route Castles'],
        correctIndex: 1,
        explanation: 'It belongs to the "Hill Forts of Rajasthan" UNESCO group.'
      }
    ],
    nearbyAttractions: ['Jaigarh Fort', 'Nahargarh Fort', 'Panna Meena ka Kund Stepwell', 'Jal Mahal'],
    avgTicketPriceINR: 500
  },
  {
    id: 'victoria-memorial',
    name: 'Victoria Memorial',
    hindiName: 'विक्टोरिया मेमोरियल',
    location: 'Kolkata, West Bengal',
    state: 'West Bengal',
    coordinates: { lat: 22.5448, lng: 88.3426 },
    era: 'British Raj (1906–1921 AD)',
    builder: 'Lord Curzon (Architect William Emerson)',
    category: 'Memorial',
    unesco: false,
    builtCentury: '20th Century AD',
    shortDescription: 'A monumental white Makrana marble palace and museum set in 64 acres of gardens, built to honor Queen Victoria.',
    fullHistory: 'Proposed by Viceroy Lord Curzon following the death of Queen Victoria in 1901, construction began in 1906 and was completed in 1921. Architect Sir William Emerson designed the building in Indo-Saracenic revival style, incorporating British, Mughal, Venetian, and Deccani motifs. Built using white marble from Makrana, Rajasthan (the same quarry used for the Taj Mahal), it houses 25 galleries showcasing colonial British-Indian art and history.',
    architectureDetails: 'Symmetrical white marble structure measuring 103 x 69 meters rising to a central dome 56 meters high. Atop the dome sits a 16-foot bronze statue of the Angel of Victory mounted on ball bearings that rotates with strong winds.',
    culturalSignificance: 'The premier landmark of Kolkata city and a major repository of 18th–20th century Indian colonial history.',
    whyFamous: 'Famous as Kolkata’s iconic white marble museum set amidst 64 acres of manicured gardens.',
    interestingFacts: [
      'The 16-foot bronze Angel of Victory atop the dome acts as a wind vane on ball bearings.',
      'Built using white marble quarried at Makrana, Rajasthan — the same source as the Taj Mahal.',
      'Contains rare paintings by Thomas and William Daniell, and Queen Victoria’s personal writing desk.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Kolkata winter climate provides pleasant weather for garden picnics and museum visits.',
    imageUrl: 'https://images.unsplash.com/photo-1558431382-27e303142255?auto=format&fit=crop&w=1200&q=80',
    threeDModelKey: 'generic_monument',
    quiz: [
      {
        id: 'vm-q1',
        question: 'Which British Viceroy proposed the building of Victoria Memorial in 1901?',
        options: ['Lord Mountbatten', 'Lord Curzon', 'Lord Dalhousie', 'Lord Canning'],
        correctIndex: 1,
        explanation: 'Viceroy Lord Curzon suggested constructing the grand memorial.'
      },
      {
        id: 'vm-q2',
        question: 'Which marble was used to construct the Victoria Memorial?',
        options: ['Carrara Marble', 'Makrana Marble from Rajasthan', 'Vermont Marble', 'Black Marble'],
        correctIndex: 1,
        explanation: 'Makrana marble from Rajasthan was selected for its luster.'
      },
      {
        id: 'vm-q3',
        question: 'What figure sits atop the central dome of Victoria Memorial, rotating with the wind?',
        options: ['Angel of Victory', 'Lion of Britain', 'Royal Crown', 'Statue of Justice'],
        correctIndex: 0,
        explanation: 'A 16-foot bronze statue of the Angel of Victory rotates on ball bearings.'
      },
      {
        id: 'vm-q4',
        question: 'Who was the principal architect behind Victoria Memorial?',
        options: ['Sir William Emerson', 'Edwin Lutyens', 'Herbert Baker', 'Charles Mant'],
        correctIndex: 0,
        explanation: 'Sir William Emerson designed the memorial structure.'
      },
      {
        id: 'vm-q5',
        question: 'How many acres of gardens surround the Victoria Memorial hall in Kolkata?',
        options: ['12 acres', '32 acres', '64 acres', '100 acres'],
        correctIndex: 2,
        explanation: 'The building is set in 64 acres of landscaped grounds and ponds.'
      }
    ],
    nearbyAttractions: ['Howrah Bridge', 'Indian Museum Kolkata', 'Eden Gardens', 'St. Paul’s Cathedral'],
    avgTicketPriceINR: 500
  },
  {
    id: 'fatehpur-sikri',
    name: 'Fatehpur Sikri',
    hindiName: 'फ़तेहपुर सीकरी',
    location: 'Agra District, Uttar Pradesh',
    state: 'Uttar Pradesh',
    coordinates: { lat: 27.0945, lng: 77.67 },
    era: 'Mughal Empire (1571–1585 AD)',
    builder: 'Emperor Akbar the Great',
    category: 'Palace',
    unesco: true,
    builtCentury: '16th Century AD',
    shortDescription: 'Emperor Akbar’s short-lived red sandstone capital city featuring the monumental Buland Darwaza gate.',
    fullHistory: 'Founded in 1571 by Mughal Emperor Akbar to honor Sufi saint Sheikh Salim Chishti who predicted the birth of Akbar’s heir Prince Salim (Jahangir). Served as the imperial capital of the Mughal Empire for 14 years before being abandoned in 1585 due to acute water scarcity. The city remains a perfectly preserved ghost city showcasing Akbar’s open-minded cultural philosophy.',
    architectureDetails: 'Built entirely from local red sandstone. Highlights include Buland Darwaza (54-meter high Gate of Victory), Panch Mahal (a five-storey open wind tower), the Tomb of Salim Chishti in white marble, and Diwan-i-Khas featuring a central carved stone pillar.',
    culturalSignificance: 'A testament to Akbar’s religious tolerance (Din-i-Ilahi) and synthesis of Hindu, Jain, and Islamic design.',
    whyFamous: 'Famous for Buland Darwaza, the highest gateway in the world at 54 meters.',
    interestingFacts: [
      'Buland Darwaza is the highest gateway in the world at 54 meters (177 feet).',
      'The white marble Tomb of Salim Chishti is visited by thousands of people who tie red threads on jali screens making wishes.',
      'Abandoned after just 14 years due to drying water reservoirs.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Cooler winter climate ideal for walking across the expansive stone courtyards.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Buland_Darwaza%2C_Fatehpur_Sikri.jpg?width=1200',
    threeDModelKey: 'generic_fort',
    quiz: [
      {
        id: 'fs-q1',
        question: 'Which Mughal Emperor founded Fatehpur Sikri in 1571 AD?',
        options: ['Babur', 'Akbar', 'Jahangir', 'Shah Jahan'],
        correctIndex: 1,
        explanation: 'Emperor Akbar founded Fatehpur Sikri as his imperial capital.'
      },
      {
        id: 'fs-q2',
        question: 'Which Sufi saint predicted the birth of Akbar’s son Jahangir at Sikri?',
        options: ['Sheikh Salim Chishti', 'Nizamuddin Auliya', 'Moinuddin Chishti', 'Baba Farid'],
        correctIndex: 0,
        explanation: 'Salim Chishti blessed Akbar, leading to the birth of Prince Salim.'
      },
      {
        id: 'fs-q3',
        question: 'What is the name of the monumental 54-meter high gateway at Fatehpur Sikri?',
        options: ['Lahori Gate', 'Buland Darwaza', 'India Gate', 'Gateway of India'],
        correctIndex: 1,
        explanation: 'Buland Darwaza (Gate of Victory) is the tallest entrance gate in the world.'
      },
      {
        id: 'fs-q4',
        question: 'Why was Fatehpur Sikri abandoned after only 14 years as the capital?',
        options: ['Enemy invasion', 'Severe water shortages', 'Earthquake', 'Plague outbreak'],
        correctIndex: 1,
        explanation: 'Failure of local water supplies forced Akbar to relocate the court.'
      },
      {
        id: 'fs-q5',
        question: 'What material forms the delicate tomb of Sheikh Salim Chishti inside the red courtyard?',
        options: ['Red Sandstone', 'White Marble', 'Black Granite', 'Terracotta'],
        correctIndex: 1,
        explanation: 'Salim Chishti’s tomb shines in white marble amidst the red sandstone walls.'
      }
    ],
    nearbyAttractions: ['Agra Fort', 'Taj Mahal', 'Bharatpur Bird Sanctuary'],
    avgTicketPriceINR: 600
  },
  {
    id: 'gateway-of-india',
    name: 'Gateway of India',
    hindiName: 'गेटवे ऑफ़ इंडिया',
    location: 'Apollo Bunder, Colaba, Mumbai',
    state: 'Maharashtra',
    coordinates: { lat: 18.922, lng: 72.8347 },
    era: 'British Raj (1911–1924 AD)',
    builder: 'George Wittet (British Raj)',
    category: 'Monument',
    unesco: false,
    builtCentury: '20th Century AD',
    shortDescription: 'A 26-meter yellow basalt arch on the Arabian Sea waterfront, built to commemorate King George V’s arrival.',
    fullHistory: 'Erected to commemorate the landing of King George V and Queen Mary at Apollo Bunder during their 1911 visit to India. Designed by Scottish architect George Wittet in Indo-Saracenic style, construction finished in 1924. Historically significant as the point through which the last British troops (First Battalion, Somerset Light Infantry) departed independent India on February 28, 1948.',
    architectureDetails: 'Indo-Saracenic archway constructed of yellow basalt stone and reinforced concrete. Incorporates elements of 16th-century Gujarati temple architecture with intricate jali lattice screens on the central dome.',
    culturalSignificance: 'The historic gateway to Mumbai harbor and a symbol of British entry and departure from India.',
    whyFamous: 'Famous waterfront entrance landmark facing the Arabian Sea and Taj Mahal Palace Hotel.',
    interestingFacts: [
      'The last British military regiment left India by marching through this archway in 1948.',
      'King George V and Queen Mary only saw a cardboard model of the gateway during their 1911 visit.',
      'Ferries depart from its jetties to the ancient Elephanta Caves island.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Pleasant coastal breeze along Mumbai harbor front.',
    imageUrl: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=80',
    threeDModelKey: 'generic_monument',
    quiz: [
      {
        id: 'gi-q1',
        question: 'Which royal visit prompted the founding of the Gateway of India in 1911?',
        options: ['Queen Victoria', 'King George V & Queen Mary', 'King Edward VII', 'Queen Elizabeth II'],
        correctIndex: 1,
        explanation: 'Built to mark the first visit of a reigning British monarch to India.'
      },
      {
        id: 'gi-q2',
        question: 'Which historic event took place at Gateway of India on February 28, 1948?',
        options: ['First Indian election', 'Departure of the last British troops from India', 'Declaration of Mumbai city', 'Navy Mutiny'],
        correctIndex: 1,
        explanation: 'The Somerset Light Infantry marched through the gate marking the end of British rule.'
      },
      {
        id: 'gi-q3',
        question: 'Who was the Scottish architect who designed the Gateway of India?',
        options: ['George Wittet', 'Edwin Lutyens', 'Henry Irwin', 'William Emerson'],
        correctIndex: 0,
        explanation: 'George Wittet designed the landmark using yellow basalt.'
      },
      {
        id: 'gi-q4',
        question: 'Which body of water borders the Gateway of India?',
        options: ['Bay of Bengal', 'Arabian Sea', 'Indian Ocean', 'Gulf of Kutch'],
        correctIndex: 1,
        explanation: 'It stands directly on the waterfront facing the Arabian Sea.'
      },
      {
        id: 'gi-q5',
        question: 'Which iconic historic luxury hotel stands opposite Gateway of India?',
        options: ['Taj Mahal Palace Hotel', 'Oberoi Trident', 'Leela Palace', 'ITC Grand Central'],
        correctIndex: 0,
        explanation: 'The Taj Mahal Palace Hotel commissioned by Jamsetji Tata faces the monument.'
      }
    ],
    nearbyAttractions: ['Taj Mahal Palace Hotel', 'Elephanta Caves Ferry', 'Colaba Causeway', 'Marine Drive'],
    avgTicketPriceINR: 0
  },
  {
    id: 'khajuraho-temples',
    name: 'Khajuraho Group of Monuments',
    hindiName: 'खजुराहो स्मारक समूह',
    location: 'Chhatarpur District, Madhya Pradesh',
    state: 'Madhya Pradesh',
    coordinates: { lat: 24.8318, lng: 79.9199 },
    era: 'Chandela Dynasty (950–1050 AD)',
    builder: 'Chandela Kings',
    category: 'Temple',
    unesco: true,
    builtCentury: '10th Century AD',
    shortDescription: 'A cluster of Nagara-style Hindu and Jain temples world-famous for intricate erotic and courtly stone sculptures.',
    fullHistory: 'Built between 950 and 1050 AD by the Chandela Dynasty rulers, the Khajuraho temples originally numbered 85 across 20 square kilometers. Only 25 survive today. Sheltered by surrounding dense forests, the temples survived medieval destructions relatively intact until rediscovered by British engineer T. S. Burt in 1838.',
    architectureDetails: 'Nagara style sandstone temple architecture raised on high stone platforms (jagati). Famous for elaborate outer wall friezes depicting spiritual philosophy, royal court scenes, music, dance, and sensual love sculptures symbolizing Kama (pleasure).',
    culturalSignificance: 'A celebration of human existence, spiritual emancipation (Moksha), and the Four Goals of Life in ancient Hinduism.',
    whyFamous: 'Famous worldwide for its masterfully carved sensual stone sculptures celebrating human emotion and divine beauty.',
    interestingFacts: [
      'Erotic sculptures form only about 10% of the outer temple wall carvings; the rest show daily life, deities, and court scenes.',
      'Constructed without mortar — stones were joined together using precise mortise and tenon joints.',
      'Kandariya Mahadeva Temple is the largest and most ornate temple in the complex.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Annual Khajuraho Dance Festival in February showcases classical dance against illuminated temples.',
    imageUrl: 'https://images.unsplash.com/photo-1606298855672-3efb63017be8?auto=format&fit=crop&w=1200&q=80',
    threeDModelKey: 'generic_temple',
    quiz: [
      {
        id: 'kj-q1',
        question: 'Which royal dynasty built the Khajuraho temple complex between 950 and 1050 AD?',
        options: ['Paramara Dynasty', 'Chandela Dynasty', 'Bundela Dynasty', 'Solanki Dynasty'],
        correctIndex: 1,
        explanation: 'The Chandela Rajput rulers constructed the Khajuraho temples.'
      },
      {
        id: 'kj-q2',
        question: 'Which temple is the largest and most grandly carved among the Khajuraho group?',
        options: ['Lakshmana Temple', 'Kandariya Mahadeva Temple', 'Chitragupta Temple', 'Vishvanatha Temple'],
        correctIndex: 1,
        explanation: 'Kandariya Mahadeva is the pinnacle of Nagara temple art.'
      },
      {
        id: 'kj-q3',
        question: 'Roughly what percentage of Khajuraho’s wall carvings depict erotic themes?',
        options: ['10%', '50%', '80%', '100%'],
        correctIndex: 0,
        explanation: 'Only about 10% are erotic; the rest portray music, dance, nature, and gods.'
      },
      {
        id: 'kj-q4',
        question: 'What construction method joined the heavy sandstone blocks together at Khajuraho?',
        options: ['Lime mortar', 'Interlocking mortise and tenon stone joints without cement', 'Iron rivets', 'Mud paste'],
        correctIndex: 1,
        explanation: 'Precision stone joints locked together cleanly without mortar.'
      },
      {
        id: 'kj-q5',
        question: 'Which major cultural event takes place against the backdrop of Khajuraho temples every February?',
        options: ['Khajuraho Dance Festival', 'Kumbh Mela', 'Tansen Music Festival', 'Desert Festival'],
        correctIndex: 0,
        explanation: 'The Khajuraho Dance Festival hosts India’s top classical dancers.'
      }
    ],
    nearbyAttractions: ['Panna National Park', 'Raneh Waterfalls', 'Ajaigarh Fort'],
    avgTicketPriceINR: 600
  },
  {
    id: 'jaisalmer-fort',
    name: 'Jaisalmer Fort (Sonar Qila)',
    hindiName: 'जैसलमेर किला (सोनार किला)',
    location: 'Jaisalmer, Thar Desert, Rajasthan',
    state: 'Rajasthan',
    coordinates: { lat: 26.9124, lng: 70.9126 },
    era: 'Bhati Rajput (1156 AD)',
    builder: 'Rawal Jaisal',
    category: 'Fort',
    unesco: true,
    builtCentury: '12th Century AD',
    shortDescription: 'The Golden Fort rising out of the Thar Desert sand dunes — one of the world’s very few living forts where 4,000 citizens reside inside.',
    fullHistory: 'Founded in 1156 AD by Rajput ruler Rawal Jaisal, Jaisalmer Fort sits atop Trikuta Hill surrounded by the Thar Desert. Constructed from yellow sandstone, the fort glows bright gold under sunlight, earning the name Sonar Qila (Golden Fort). Positioned on ancient Silk Route trade pathways, the fort protected wealthy merchants who built exquisite havelis inside its double rampart walls.',
    architectureDetails: 'Triple-ringed yellow sandstone defensive ramparts featuring 99 bastions. Contains narrow stone alleys, Jain temples carved like lace, Raj Mahal palace, and ancient merchant havelis (Patwon ki Haveli).',
    culturalSignificance: 'A rare "living fort" where over a quarter of Jaisalmer city’s population still lives within fort walls.',
    whyFamous: 'Famous as the Golden Fort featured in Satyajit Ray’s classic Bengali detective story Sonar Kella.',
    interestingFacts: [
      'Over 4,000 descendants of fort guards and workers still live inside the fort walls free of rent.',
      'Built without mortar — yellow sandstone blocks interlock with precision grooves.',
      'Contains seven ancient carved Jain temples connected by stone skywalks.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Thar Desert winter season avoids summer temperatures exceeding 48°C.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jaisalmer_Fort_Rajasthan.jpg?width=1200',
    threeDModelKey: 'generic_fort',
    quiz: [
      {
        id: 'jf-q1',
        question: 'Who founded Jaisalmer Fort atop Trikuta Hill in 1156 AD?',
        options: ['Rawal Jaisal', 'Maharana Pratap', 'Raja Man Singh', 'Sawai Jai Singh'],
        correctIndex: 0,
        explanation: 'Bhati Rajput ruler Rawal Jaisal established the fort.'
      },
      {
        id: 'jf-q2',
        question: 'Why is Jaisalmer Fort known as "Sonar Qila" (Golden Fort)?',
        options: ['It is made of solid gold', 'Its yellow sandstone glows gold in sunlight', 'Gold mines were discovered inside', 'It was painted gold'],
        correctIndex: 1,
        explanation: 'Yellow sandstone blends with Thar desert sand, shimmering like gold.'
      },
      {
        id: 'jf-q3',
        question: 'What unique feature makes Jaisalmer Fort a "living fort"?',
        options: ['It changes position', 'Around 4,000 citizens still live and run businesses inside', 'Trees grow out of stone', 'It has water springs'],
        correctIndex: 1,
        explanation: 'A active population of several thousand citizens resides inside fort quarters.'
      },
      {
        id: 'jf-q4',
        question: 'Which legendary Indian filmmaker directed the famous mystery movie "Sonar Kella" set here?',
        options: ['Satyajit Ray', 'Mrinal Sen', 'Ritwik Ghatak', 'Bimal Roy'],
        correctIndex: 0,
        explanation: 'Satyajit Ray made Sonar Kella immortal in Indian cinema.'
      },
      {
        id: 'jf-q5',
        question: 'How many defensive bastions line the triple walls of Jaisalmer Fort?',
        options: ['50', '75', '99', '150'],
        correctIndex: 2,
        explanation: '99 defensive bastions surround the hilltop perimeter.'
      }
    ],
    nearbyAttractions: ['Sam Sand Dunes', 'Patwon Ki Haveli', 'Gadisar Lake', 'Kuldhara Abandoned Village'],
    avgTicketPriceINR: 500
  },
  {
    id: 'nalanda-mahavihara',
    name: 'Nalanda Mahavihara',
    hindiName: 'नालंदा महाविहार',
    location: 'Nalanda, Bihar',
    state: 'Bihar',
    coordinates: { lat: 25.1357, lng: 85.4446 },
    era: 'Gupta & Pala Empires (5th – 12th Century AD)',
    builder: 'Kumargupta I & Royal Patrons',
    category: 'Monument',
    unesco: true,
    builtCentury: '5th Century AD',
    shortDescription: 'The ancient world’s premier monastic residential university that housed 10,000 students and 2,000 teachers.',
    fullHistory: 'Established in the 5th century AD under the patronage of Gupta Emperor Kumaragupta I, Nalanda was the ancient world’s greatest center of higher learning. Scholars like Xuanzang (Hiuen Tsang) from China traveled for years to study philosophy, astronomy, medicine, and logic here. The university library, Dharmaganja, housed nine million manuscripts. Tragically burned by invader Bakhtiyar Khilji in 1193 AD, the fires reportedly burned for three months.',
    architectureDetails: 'Extensive red brick monastery ruins spread across 14 hectares. Features 11 monasteries (Viharas) and 6 brick temples arranged along a central ceremonial axis, equipped with classrooms, dormitories, and meditation halls.',
    culturalSignificance: 'The historical cradle of Mahayana Buddhist philosophy, Asian international scholarship, and monastic education.',
    whyFamous: 'Famous as the ancient world’s first residential university hosting international scholars.',
    interestingFacts: [
      'The ancient library was so vast it burned for three months after being set on fire in 1193.',
      'Chinese scholar Xuanzang spent five years studying and teaching at Nalanda in the 7th century.',
      'Students had to pass tough entrance exams orally administered by gatekeeper scholars.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Cooler winter season in Bihar facilitates walking around the extensive red brick ruins.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nalanda_ruins.jpg?width=1200',
    threeDModelKey: 'generic_monument',
    quiz: [
      {
        id: 'nm-q1',
        question: 'Which Gupta ruler established the Nalanda Mahavihara in the 5th century AD?',
        options: ['Chandragupta II', 'Kumaragupta I', 'Samudragupta', 'Skandagupta'],
        correctIndex: 1,
        explanation: 'Kumaragupta I founded the monastic university in 427 AD.'
      },
      {
        id: 'nm-q2',
        question: 'Which famous Chinese pilgrim scholar spent 5 years studying at Nalanda in the 7th century?',
        options: ['Faxian (Fa-Hien)', 'Xuanzang (Hiuen Tsang)', 'Yijing (I-Tsing)', 'Zheng He'],
        correctIndex: 1,
        explanation: 'Xuanzang recorded detailed accounts of Nalanda’s library and studies.'
      },
      {
        id: 'nm-q3',
        question: 'What was the name of Nalanda’s famous three-building library complex?',
        options: ['Dharmaganja', 'Saraswati Mahal', 'Takshashila', 'Vidya Pith'],
        correctIndex: 0,
        explanation: 'Dharmaganja (Treasure of Truth) housed millions of palm-leaf manuscripts.'
      },
      {
        id: 'nm-q4',
        question: 'Who destroyed the ancient Nalanda University complex in 1193 AD?',
        options: ['Bakhtiyar Khilji', 'Mahmud of Ghazni', 'Nadir Shah', 'Ghiyasuddin Tughlaq'],
        correctIndex: 0,
        explanation: 'Bakhtiyar Khilji sacked and burned the university campus.'
      },
      {
        id: 'nm-q5',
        question: 'In which year was Nalanda Mahavihara declared a UNESCO World Heritage Site?',
        options: ['1998', '2005', '2016', '2021'],
        correctIndex: 2,
        explanation: 'Nalanda archaeological ruins were inscribed by UNESCO in 2016.'
      }
    ],
    nearbyAttractions: ['Rajgir Ropeway', 'Vishwa Shanti Stupa Rajgir', 'Bodh Gaya'],
    avgTicketPriceINR: 500
  },
  {
    id: 'chittorgarh-fort',
    name: 'Chittorgarh Fort',
    hindiName: 'चित्तौड़गढ़ किला',
    location: 'Chittorgarh, Rajasthan',
    state: 'Rajasthan',
    coordinates: { lat: 24.8879, lng: 74.6454 },
    era: 'Mewar Rajput (7th Century AD)',
    builder: 'Mori Rajput & Maharana Kumbha',
    category: 'Fort',
    unesco: true,
    builtCentury: '7th Century AD',
    shortDescription: 'The largest fort in India covering 700 acres, embodying Rajput valor, sacrifice, and the legendary Vijay Stambha (Tower of Victory).',
    fullHistory: 'Spanning 700 acres atop a 180-meter hill, Chittorgarh was the historic capital of Mewar kingdom until Emperor Akbar sacked it in 1568. Renowned for three tragic Jauhar mass sacrifices made by Rajput women led by Queen Padmini during sieges by Alauddin Khalji (1303), Bahadur Shah (1535), and Akbar (1568).',
    architectureDetails: 'Massive fortress complex accessed via seven fortified gateways (Pol). Houses Vijay Stambha (37-meter Tower of Victory), Kirti Stambha, Padmini Palace surrounded by water, and Rana Kumbha Palace.',
    culturalSignificance: 'The ultimate symbol of Rajput pride, independence, and chivalric sacrifice.',
    whyFamous: 'Famous as the largest fort in India and home to the 9-storey carved Vijay Stambha.',
    interestingFacts: [
      'Covers 700 acres with a 13 km perimeter wall.',
      'Vijay Stambha (Tower of Victory) was built by Rana Kumbha to celebrate victory over Sultan Mahmud Khilji in 1448.',
      'Once contained 84 water bodies; 22 reservoir stepwells survive today.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Comfortable winter weather in southern Rajasthan.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Vijay_Stambha_Chittorgarh.jpg?width=1200',
    threeDModelKey: 'generic_fort',
    quiz: [
      {
        id: 'cg-q1',
        question: 'Which tower was built by Maharana Kumbha in 1448 to celebrate victory over Mahmud Khilji?',
        options: ['Kirti Stambha', 'Vijay Stambha (Tower of Victory)', 'Chand Stambha', 'Surya Stambha'],
        correctIndex: 1,
        explanation: 'Vijay Stambha stands 37 meters high decorated with carvings of Hindu deities.'
      },
      {
        id: 'cg-q2',
        question: 'What is the approximate land area covered by Chittorgarh Fort?',
        options: ['100 acres', '350 acres', '700 acres', '1200 acres'],
        correctIndex: 2,
        explanation: 'At 700 acres, Chittorgarh is the largest fort in India.'
      },
      {
        id: 'cg-q3',
        question: 'Which legendary Queen led the 1303 Jauhar during the siege by Delhi Sultan Alauddin Khalji?',
        options: ['Rani Padmini (Padmavati)', 'Rani Karnavati', 'Rani Meera Bai', 'Rani Durgavati'],
        correctIndex: 0,
        explanation: 'Queen Padmini led the women into sacred fire rather than capture.'
      },
      {
        id: 'cg-q4',
        question: 'How many grand fortified gates (Pols) must be crossed to reach the top of Chittorgarh?',
        options: ['3', '5', '7', '12'],
        correctIndex: 2,
        explanation: 'Visitors ascend through seven heavy stone gates.'
      },
      {
        id: 'cg-q5',
        question: 'Which famous mystic poet-saint devotee of Lord Krishna spent her early life in Chittorgarh?',
        options: ['Meera Bai', 'Lalleshwari', 'Akka Mahadevi', 'Muktabai'],
        correctIndex: 0,
        explanation: 'Meera Bai lived here and her dedicated Krishna temple still stands inside.'
      }
    ],
    nearbyAttractions: ['Udaipur City Palace', 'Kumbhalgarh Fort', 'Sanwaliya Ji Temple'],
    avgTicketPriceINR: 600
  },
  {
    id: 'golconda-fort',
    name: 'Golconda Fort',
    hindiName: 'गोलकुंडा किला',
    location: 'Hyderabad, Telangana',
    state: 'Telangana',
    coordinates: { lat: 17.3833, lng: 78.4011 },
    era: 'Kakatiya & Qutb Shahi Dynasties (12th – 17th Century AD)',
    builder: 'Kakatiya Rulers & Qutb Shahi Sultans',
    category: 'Fort',
    unesco: false,
    builtCentury: '12th Century AD',
    shortDescription: 'A granite fortress hill famous for its acoustic engineering, where a handclap at the main gate can be heard 1 km away at the summit.',
    fullHistory: 'Originally built as a mud fort by the Kakatiya dynasty in the 12th century, Golconda was fortified with granite by the Qutb Shahi Sultans in the 16th century. Served as the capital of the Qutb Shahi kingdom until Emperor Aurangzeb captured it after an eight-month siege in 1687. Golconda was world-famous for its diamond vault trade, yielding world-changing gems like the Koh-i-Noor, Hope Diamond, and Daria-i-Noor.',
    architectureDetails: 'Granite citadel consisting of four distinct forts surrounded by an 11 km outer wall with 87 bastions and 8 gates. Renowned for sophisticated acoustic warning architecture and gravity water supply systems.',
    culturalSignificance: 'The global epicenter of the historic diamond trade and Deccani military engineering.',
    whyFamous: 'Famous for its acoustics — a clap at Fate Darwaza can be clearly heard at the hilltop Bala Hissar pavilion 1 km away.',
    interestingFacts: [
      'A handclap at the entrance archway can be heard at the top of the hill 1 kilometer away as a security alarm.',
      'World-famous diamonds including Koh-i-Noor, Hope Diamond, and Regent Diamond were cut and stored here.',
      'Aurangzeb only breached the fort after bribing a traitor guard to open a side gate.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Cooler winter climate makes climbing the 360 granite steps pleasant.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Golconda_Fort_view.jpg?width=1200',
    threeDModelKey: 'generic_fort',
    quiz: [
      {
        id: 'gf-q1',
        question: 'What acoustic marvel occurs when you clap your hands under the dome of Fate Darwaza gate?',
        options: ['It echoes 100 times', 'The sound is heard clearly at the hilltop pavilion 1 km away', 'It plays musical notes', 'It creates wind'],
        correctIndex: 1,
        explanation: 'Acoustic design signaled sentries at the top if invaders breached the main gate.'
      },
      {
        id: 'gf-q2',
        question: 'Which legendary 105-carat diamond looted by Nadir Shah was cut in the mines near Golconda?',
        options: ['Koh-i-Noor', 'Cullinan Diamond', 'Hope Diamond', 'Black Orlov'],
        correctIndex: 0,
        explanation: 'The Koh-i-Noor diamond originated in the Kollur mines of Golconda.'
      },
      {
        id: 'gf-q3',
        question: 'Which Mughal Emperor besieged Golconda Fort for 8 months in 1687 before capturing it?',
        options: ['Akbar', 'Shah Jahan', 'Aurangzeb', 'Bahadur Shah I'],
        correctIndex: 2,
        explanation: 'Aurangzeb took the fort after bribing a guard after an 8-month siege.'
      },
      {
        id: 'gf-q4',
        question: 'How many defensive bastions are embedded along Golconda’s 11 km outer wall?',
        options: ['45', '62', '87', '120'],
        correctIndex: 2,
        explanation: '87 bastions armed with cannons protected the perimeter.'
      },
      {
        id: 'gf-q5',
        question: 'What material formed the earliest version of Golconda Fort under the Kakatiyas?',
        options: ['Granite blocks', 'Mud and clay bricks', 'Wood logs', 'Sandstone'],
        correctIndex: 1,
        explanation: 'It started as a mud fort named Shepherd’s Hill (Golla Konda).'
      }
    ],
    nearbyAttractions: ['Qutb Shahi Tombs', 'Charminar', 'Shilparamam Cultural Village'],
    avgTicketPriceINR: 300
  },
  {
    id: 'bodh-gaya',
    name: 'Bodh Gaya Mahabodhi Temple',
    hindiName: 'महाबोधि मंदिर, बोधगया',
    location: 'Bodh Gaya, Gaya District, Bihar',
    state: 'Bihar',
    coordinates: { lat: 24.6959, lng: 84.9914 },
    era: 'Mauryan & Gupta Empires (3rd Century BC – 5th Century AD)',
    builder: 'Emperor Ashoka & Gupta Rulers',
    category: 'Religious',
    unesco: true,
    builtCentury: '3rd Century BC',
    shortDescription: 'The most sacred pilgrimage site in Buddhism, marking the location where Prince Siddhartha attained Enlightenment under the Bodhi Tree.',
    fullHistory: 'It was here in 528 BC under a sacred fig tree (Ficus religiosa) that Prince Siddhartha Gautama meditated for 49 days and achieved Enlightenment, becoming the Supreme Buddha. Emperor Ashoka visited in 260 BC and built a shrine, which was rebuilt in brick during the Gupta era in the 5th century AD. It remains the holiest shrine in the Buddhist world.',
    architectureDetails: 'A 55-meter grand brick spire (shikhara) built in late Gupta architectural style, surrounded by stone railings dating back to the 2nd century BC. Behind the temple stands the sacred Bodhi Tree and the Vajrasana (Diamond Throne).',
    culturalSignificance: 'The birthplace of Buddhism and universal symbol of spiritual awakening.',
    whyFamous: 'Famous as the site of Buddha’s Enlightenment and home to the sacred Bodhi Tree.',
    interestingFacts: [
      'The current Bodhi Tree is a direct descendant of the original tree under which Buddha sat.',
      'Emperor Ashoka’s daughter Sanghamitta took a sapling of the original Bodhi tree to Sri Lanka, which was later brought back when the parent tree died.',
      'Surrounded by monasteries built by Buddhist nations including Japan, Thailand, Bhutan, and Tibet.'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Cooler winter climate aligns with major Buddhist prayer gatherings.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Mahabodhi_Temple%2C_Bodhgaya.jpg?width=1200',
    threeDModelKey: 'generic_monument',
    quiz: [
      {
        id: 'bg-q1',
        question: 'Which pivotal spiritual event in human history occurred at Bodh Gaya in 528 BC?',
        options: ['Birth of Buddha', 'Buddha attained Enlightenment under the Bodhi Tree', 'First sermon at Sarnath', 'Mahaparinirvana'],
        correctIndex: 1,
        explanation: 'Siddhartha Gautama attained Enlightenment and became the Buddha here.'
      },
      {
        id: 'bg-q2',
        question: 'What is the stone slab beneath the Bodhi Tree indicating Buddha’s meditation spot called?',
        options: ['Vajrasana (Diamond Throne)', 'Lotus Throne', 'Dharma Chakra', 'Ashoka Pillar'],
        correctIndex: 0,
        explanation: 'Vajrasana marks the precise spot where Buddha sat during his awakening.'
      },
      {
        id: 'bg-q3',
        question: 'Which Emperor built the first temple shrine at Bodh Gaya in 260 BC?',
        options: ['Chandragupta Maurya', 'Emperor Ashoka', 'Kanishka', 'Harsha'],
        correctIndex: 1,
        explanation: 'Emperor Ashoka built the first temple and installed the stone throne.'
      },
      {
        id: 'bg-q4',
        question: 'Which species of tree is the sacred Bodhi Tree?',
        options: ['Banyan (Ficus benghalensis)', 'Sacred Fig (Ficus religiosa)', 'Neem', 'Sal'],
        correctIndex: 1,
        explanation: 'The Bodhi Tree is a Sacred Fig (Peepal) tree.'
      },
      {
        id: 'bg-q5',
        question: 'In which year was Mahabodhi Temple complex designated a UNESCO World Heritage Site?',
        options: ['1983', '1995', '2002', '2012'],
        correctIndex: 2,
        explanation: 'UNESCO declared it a World Heritage Site in 2002.'
      }
    ],
    nearbyAttractions: ['Great Buddha Statue Bodh Gaya', 'Thai Monastery', 'Royal Bhutan Monastery', 'Rajgir'],
    avgTicketPriceINR: 0
  },
  {
    id: 'khatu-shyam-ji',
    name: 'Khatu Shyam Ji Temple',
    hindiName: 'खाटू श्याम जी मंदिर',
    location: 'Khatu Village, Sikar District, Rajasthan',
    state: 'Rajasthan',
    coordinates: { lat: 27.3662, lng: 75.3995 },
    era: 'Vedic Epics & Rebuilt in 1720 AD',
    builder: 'Roopsingh Chauhan & Devotees',
    category: 'Religious',
    unesco: false,
    builtCentury: '18th Century AD',
    shortDescription: 'Sacred shrine of Shyam Baba (Barbarika from Mahabharata), renowned for its majestic white Makrana marble architecture and golden kalash spire.',
    fullHistory: 'Khatu Shyam Ji Temple is dedicated to Barbarika, grandson of Bhima and son of Ghatotkacha from the Mahabharata epic. Before the Great War, Barbarika sacrificed his head to Lord Krishna. Pleased with his supreme devotion, Krishna blessed him that in Kaliyuga he would be worshipped by Krishna’s own name "Shyam". In 1027 AD, his sacred idol was discovered in Khatu village. The present temple structure was reconstructed in 1720 AD by Diwan Roopsingh Chauhan using pure white Makrana marble.',
    architectureDetails: 'Exquisite Rajput architectural style built with polished white Makrana marble. Features carved pillars, an ornamental silver gateway (Toran Dwar), intricate floral frescoes, and a gold-gilded central dome topped with a sacred Kalash.',
    culturalSignificance: 'A major pilgrimage destination drawing millions of devotees across India, particularly during the annual Phalgun Mela festival.',
    whyFamous: 'Famous as the sacred abode of Shyam Baba, known to fulfill the prayers of millions ("Haare Ka Sahara, Khatu Shyam Hamara").',
    interestingFacts: [
      'Devotees take holy bath in the Shyam Kund, where the head of Barbarika was originally retrieved.',
      'Barbarika possessed three infallible arrows (Teen Baan) given by Goddess Kamakhya, capable of winning any war within seconds.',
      'During the annual Phalgun Lakhi Mela, over 40-50 lakh pilgrims walk barefoot carrying Nishan (colorful holy flags).'
    ],
    bestMonthsToVisit: ['October', 'November', 'December', 'January', 'February', 'March'],
    bestMonthsReason: 'Pleasant winter climate and aligns with the grand Phalgun Fair celebration.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Khatu_Shyam_Temple.jpg?width=1200',
    threeDModelKey: 'khatu_shyam',
    quiz: [
      {
        id: 'ks-q1',
        question: 'Who was Barbarika (Khatu Shyam Ji) in the Mahabharata epic?',
        options: ['Son of Arjuna', 'Grandson of Bhima & Son of Ghatotkacha', 'Son of Karna', 'Brother of Krishna'],
        correctIndex: 1,
        explanation: 'Barbarika was the warrior grandson of Pandava Bhima and Ghatotkacha.'
      },
      {
        id: 'ks-q2',
        question: 'Which blessing was bestowed on Barbarika by Lord Krishna?',
        options: ['He would rule Hastinapur', 'He would be worshipped in Kaliyuga by Krishna’s name Shyam', 'He would receive immortal life', 'He would lead the army'],
        correctIndex: 1,
        explanation: 'Krishna blessed him to be worshipped as Shyam in Kaliyuga.'
      },
      {
        id: 'ks-q3',
        question: 'Which material was primarily used in rebuilding Khatu Shyam Temple in 1720 AD?',
        options: ['Red Sandstone', 'White Makrana Marble', 'Black Slate', 'Terracotta'],
        correctIndex: 1,
        explanation: 'Pure white Makrana marble was used for the temple architecture.'
      }
    ],
    nearbyAttractions: ['Shyam Kund', 'Toran Dwar', 'Salasar Balaji Temple', 'Harshnath Temple Sikar'],
    avgTicketPriceINR: 0
  },
  {
    id: 'badrinath',
    name: 'Badrinath Temple',
    hindiName: 'बद्रीनाथ मंदिर',
    location: 'Badrinath Town, Chamoli District, Uttarakhand',
    state: 'Uttarakhand',
    coordinates: { lat: 30.7433, lng: 79.4938 },
    era: 'Ancient Vedic & Established 8th Century AD',
    builder: 'Adi Shankaracharya & Garhwal Kings',
    category: 'Religious',
    unesco: false,
    builtCentury: '8th Century AD',
    shortDescription: 'One of the Char Dham holy shrines of Lord Vishnu, situated along the Alaknanda River against the majestic Garhwal Himalayan peaks.',
    fullHistory: 'Badrinath Temple is one of the four sacred Char Dham and Chota Char Dham pilgrimage sites of Hinduism. Established by Adi Shankaracharya in the 8th century AD, the temple houses a 1-meter tall black stone idol of Lord Vishnu in meditative lotus posture (Badrinarayan). Situated at an elevation of 3,133 meters in the Garhwal Himalayas along the banks of the Alaknanda River, it is flanked by Nar and Narayana mountain ranges.',
    architectureDetails: 'Traditional Himalayan wooden and stone architecture featuring a brightly painted colorful arched entrance (Singhdwar), a conical shikhara tower rising 15 meters topped with a gold gilded spire, and intricate wood carvings inside the Garbha Griha.',
    culturalSignificance: 'One of the holiest shrines in Hinduism, revered as the earthly abode of Lord Vishnu.',
    whyFamous: 'Famous as a pillar of Char Dham Yatra and home to the sacred Tapt Kund thermal hot water springs.',
    interestingFacts: [
      'The temple remains open only 6 months a year (May to November) due to severe Himalayan snow during winter.',
      'Natural thermal sulfur spring Tapt Kund sits just below the temple entrance, where pilgrims bathe before entering.',
      'When the temple closes for winter, an akhanda lamp is lit inside that miraculously stays burning for 6 months until reopening.'
    ],
    bestMonthsToVisit: ['May', 'June', 'September', 'October'],
    bestMonthsReason: 'Summer and early autumn months offer clear Himalayan weather and road accessibility.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Badrinath_Temple%2C_Uttarakhand.jpg?width=1200',
    threeDModelKey: 'badrinath',
    quiz: [
      {
        id: 'bd-q1',
        question: 'Which Great Saint established the deity of Lord Badrinath in the 8th Century AD?',
        options: ['Swami Vivekananda', 'Adi Shankaracharya', 'Ramanujacharya', 'Tulsidas'],
        correctIndex: 1,
        explanation: 'Adi Shankaracharya established the black stone Badrinarayan idol.'
      },
      {
        id: 'bd-q2',
        question: 'Which river flows directly beside Badrinath Temple in Uttarakhand?',
        options: ['Bhagirathi', 'Alaknanda', 'Mandakini', 'Yamuna'],
        correctIndex: 1,
        explanation: 'The holy Alaknanda River flows past Badrinath Temple.'
      }
    ],
    nearbyAttractions: ['Tapt Kund', 'Mana Village (Last Village of India)', 'Vasudhara Falls', 'Neelkanth Peak'],
    avgTicketPriceINR: 0
  },
  {
    id: 'kedarnath',
    name: 'Kedarnath Temple',
    hindiName: 'केदारनाथ मंदिर',
    location: 'Kedarnath, Rudraprayag District, Uttarakhand',
    state: 'Uttarakhand',
    coordinates: { lat: 30.7352, lng: 79.0669 },
    era: 'Mahabharata Era & Rebuilt 8th Century AD',
    builder: 'Pandavas & Adi Shankaracharya',
    category: 'Religious',
    unesco: false,
    builtCentury: '8th Century AD',
    shortDescription: 'One of the 12 Jyotirlingas of Lord Shiva, situated at 3,583m in the snowy Garhwal Himalayas near the Mandakini River.',
    fullHistory: 'Kedarnath is the northernmost of the 12 sacred Jyotirlingas of Lord Shiva. According to legend, after the Kurukshetra War, the Pandavas sought Shiva to seek absolution for war sins. Shiva took the form of a bull and dove into the ground at Kedarnath, leaving his humped back on the surface. Adi Shankaracharya constructed the present stone temple in the 8th century AD.',
    architectureDetails: 'Built from massive, heavy interlocking grey granite slabs without mortar, designed to withstand intense Himalayan snowstorms, earthquakes, and flash floods. Features a pillared Mandapa hall and a conical stone spire housing a triangular rock Shiva lingam.',
    culturalSignificance: 'Deeply venerated as the highest of the 12 Jyotirlinga temples and a pinnacle of Himalayan faith.',
    whyFamous: 'Famous for its legendary resilience, mountain majesty, and sacred status in Chota Char Dham Yatra.',
    interestingFacts: [
      'In the devastating 2013 Himalayan floods, a massive boulder (Bhim Shila) rolled down and stopped right behind the temple, shielding it completely from damage.',
      'Located at an altitude of 3,583 meters surrounded by snow-capped peaks of Kedar Dome.',
      'Accessible via a breathtaking 16 km trek from Gaurikund.'
    ],
    bestMonthsToVisit: ['May', 'June', 'September', 'October'],
    bestMonthsReason: 'Favorable mountain weather, avoiding heavy monsoon landslides.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kedarnath_Temple.jpg?width=1200',
    threeDModelKey: 'kedarnath',
    quiz: [
      {
        id: 'kn-q1',
        question: 'Kedarnath is one of how many sacred Jyotirlinga shrines of Lord Shiva in India?',
        options: ['4', '7', '12', '108'],
        correctIndex: 2,
        explanation: 'Kedarnath is one of the 12 sacred Jyotirlingas of Lord Shiva.'
      },
      {
        id: 'kn-q2',
        question: 'Which giant boulder miraculously shielded Kedarnath Temple during the 2013 flash floods?',
        options: ['Bhim Shila', 'Nandi Shila', 'Ganesh Shila', 'Garuda Shila'],
        correctIndex: 0,
        explanation: 'Bhim Shila landed right behind the temple and diverted the flood water.'
      }
    ],
    nearbyAttractions: ['Bhairavnath Temple', 'Gandhi Sarovar', 'Vasuki Tal', 'Gaurikund'],
    avgTicketPriceINR: 0
  },
  {
    id: 'amarnath',
    name: 'Amarnath Cave Temple',
    hindiName: 'अमरनाथ गुफा मंदिर',
    location: 'Anantnag District, Jammu & Kashmir',
    state: 'Jammu and Kashmir',
    coordinates: { lat: 34.2156, lng: 75.5034 },
    era: 'Ancient Vedic Era',
    builder: 'Natural Geological Formation & Maharishi Bhrigu',
    category: 'Cave',
    unesco: false,
    builtCentury: 'Ancient Era',
    shortDescription: 'Sacred mountain cave shrine situated at 3,888 meters where a natural Ice Shivling freezes annually, where Shiva revealed the secret of immortality to Parvati.',
    fullHistory: 'Amarnath Cave is one of the holiest shrines in Hinduism, located in the high Himalayas of Jammu & Kashmir at 3,888 meters altitude. According to Hindu mythology, this is the secluded cave where Lord Shiva narrated the Amar Katha (the secret of immortality and creation) to Goddess Parvati. Inside the cave, water droplets freeze from the ceiling to form a natural stalagmite Ice Shivling that waxes and wanes with the phases of the moon.',
    architectureDetails: 'A natural limestone mountain cavern measuring 40 meters high and 15 meters deep. Surrounded by snowy glacial walls, frozen waterfalls, and high Himalayan mountain passes.',
    culturalSignificance: 'A supreme pilgrimage destination embodying cosmic stillness and nature’s divine manifestation.',
    whyFamous: 'World-famous for the miraculous natural formation of the Ice Shivling during the summer Amarnath Yatra.',
    interestingFacts: [
      'Two immortal pigeons sitting inside the cave overheard Lord Shiva’s secret of immortality and became eternal.',
      'The Ice Lingam reaches its peak height during the Sharavan Purnima full moon in July-August.',
      'The cave was rediscovered in modern times by a local Shepherd named Buta Malik in 1850.'
    ],
    bestMonthsToVisit: ['July', 'August'],
    bestMonthsReason: 'The annual Amarnath Yatra pilgrimage takes place only during July-August when ice formation occurs.',
    imageUrl: 'https://commons.wikimedia.org/wiki/Special:FilePath/Lord%20Amarnath.jpg?width=1200',
    threeDModelKey: 'amarnath',
    quiz: [
      {
        id: 'am-q1',
        question: 'Which divine secret did Lord Shiva narrate to Goddess Parvati inside Amarnath Cave?',
        options: ['Secret of Wealth', 'Amar Katha (Secret of Immortality)', 'Vedic Chants', 'Yoga Asanas'],
        correctIndex: 1,
        explanation: 'Lord Shiva revealed the secret of immortality (Amar Katha) inside Amarnath cave.'
      },
      {
        id: 'am-q2',
        question: 'At what altitude is Amarnath Cave situated in Jammu & Kashmir?',
        options: ['1,200 meters', '2,500 meters', '3,888 meters', '5,200 meters'],
        correctIndex: 2,
        explanation: 'Amarnath Cave is located at 3,888 meters altitude in the Himalayas.'
      }
    ],
    nearbyAttractions: ['Pahalgam', 'Baltal Valley', 'Sheshnag Lake', 'Panchtarni'],
    avgTicketPriceINR: 0
  }
];

// Attach translations to each monument in MONUMENTS_DATABASE
MONUMENTS_DATABASE.forEach((m) => {
  m.historicalFacts = m.historicalFacts || m.interestingFacts || [];
  m.translations = {
    en: MONUMENT_TRANSLATIONS.en[m.id],
    hi: MONUMENT_TRANSLATIONS.hi[m.id],
    fr: MONUMENT_TRANSLATIONS.fr[m.id],
    ja: MONUMENT_TRANSLATIONS.ja[m.id],
    es: MONUMENT_TRANSLATIONS.es[m.id],
    de: MONUMENT_TRANSLATIONS.de[m.id],
    it: MONUMENT_TRANSLATIONS.it[m.id],
    pt: MONUMENT_TRANSLATIONS.pt[m.id],
    ko: MONUMENT_TRANSLATIONS.ko[m.id],
    zh: MONUMENT_TRANSLATIONS.zh[m.id],
    ru: MONUMENT_TRANSLATIONS.ru[m.id],
    ar: MONUMENT_TRANSLATIONS.ar[m.id]
  };
});

/**
 * Returns a fully localized clone of the monument for the specified language.
 * Covers name, location, state, era, builder, shortDescription, fullHistory,
 * architectureDetails, culturalSignificance, whyFamous, bestMonthsReason, nearbyAttractions, and historical facts.
 */
export function getLocalizedMonument(monument: Monument, language: LanguageCode | string = 'en'): Monument {
  if (!monument) return monument;
  const lang = (language || 'en') as LanguageCode;
  const t = monument.translations?.[lang] || MONUMENT_TRANSLATIONS[lang]?.[monument.id];

  if (!t) {
    if (lang === 'hi' && monument.hindiName) {
      return {
        ...monument,
        name: monument.hindiName,
        historicalFacts: monument.historicalFacts || monument.interestingFacts || []
      };
    }
    return {
      ...monument,
      historicalFacts: monument.historicalFacts || monument.interestingFacts || []
    };
  }

  return {
    ...monument,
    name: t.name || (lang === 'hi' && monument.hindiName ? monument.hindiName : monument.name),
    location: t.location || monument.location,
    state: t.state || monument.state,
    era: t.era || monument.era,
    builder: t.builder || monument.builder,
    shortDescription: t.shortDescription || monument.shortDescription,
    description: t.description || t.shortDescription || monument.shortDescription,
    fullHistory: t.fullHistory || monument.fullHistory,
    architectureDetails: t.architectureDetails || monument.architectureDetails,
    culturalSignificance: t.culturalSignificance || monument.culturalSignificance,
    whyFamous: t.whyFamous || monument.whyFamous,
    bestMonthsReason: t.bestMonthsReason || monument.bestMonthsReason,
    nearbyAttractions: t.nearbyAttractions && t.nearbyAttractions.length > 0 ? t.nearbyAttractions : monument.nearbyAttractions,
    interestingFacts: t.interestingFacts || t.historicalFacts || monument.interestingFacts,
    historicalFacts: t.historicalFacts || t.interestingFacts || monument.interestingFacts
  };
}
