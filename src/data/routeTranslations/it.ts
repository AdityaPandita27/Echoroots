// Localized Heritage Route records for IT
import { RouteLocalizedContent } from '../../types';

export const ROUTE_TRANSLATIONS_IT: Record<string, RouteLocalizedContent> = {
  'golden-triangle': {
    name: "Circuito del Patrimonio del Triangolo d'Oro",
    subtitle: "Delhi • Agra • Jaipur • Amer",
    region: "Nord",
    estimatedDuration: "4 - 5 Giorni",
    description: "Il più celebre itinerario storico dell'India che abbraccia le capitali imperiali moghul, i forti collinari dei rajput e mausolei di marmo. Mappe offline e audioguida incluse.",
    offlineAudioGuideSnippet: {
      title: "Audioguida Offline del Triangolo d'Oro",
      transcript: "Benvenuti sull'itinerario offline del Triangolo d'Oro. Percorrendo l'autostrada Yamuna da Delhi verso Agra, osservate il passaggio dai sobborghi moderni alle pianure storiche."
    },
    waypoints: {
      'gt-w1': {
        name: "Nuova Delhi (Forte Rosso & Qutb Minar)",
        description: "Partenza dalla cittadella di Shah Jahan e visita al minareto di 73 metri del Qutb Minar.",
        tips: "Partite entro le 07:30 per evitare il traffico della tangenziale.",
        recommendedStopDuration: "4 Ore"
      },
      'gt-w2': {
        name: "Corridoio Storico di Vrindavan",
        description: "Città sacra sulle rive della Yamuna con santuari in arenaria rossa del XVI secolo.",
        tips: "Assaggiate i tradizionali dolci peda e tè lungo il fiume.",
        recommendedStopDuration: "1.5 Ore"
      },
      'gt-w3': {
        name: "Forte di Agra & Taj Mahal",
        description: "Capolavoro assoluto in marmo bianco candido adagiato lungo il fiume Yamuna.",
        tips: "Tenete a portata il codice QR offline. Zaini grandi vietati.",
        recommendedStopDuration: "3.5 Ore"
      },
      'gt-w4': {
        name: "Città Fantasma di Fatehpur Sikri",
        description: "Capitale imperiale in arenaria rossa voluta da Akbar con la porta Buland Darwaza.",
        tips: "Prendete la navetta elettrica ufficiale dall’area parcheggio.",
        recommendedStopDuration: "2 Ore"
      },
      'gt-w5': {
        name: "Jaipur Città Rosa & Forte Amer",
        description: "Vertice del Rajasthan con il Palazzo dei Venti e la fortezza collinare di Amer.",
        tips: "Spettacolo di luci e suoni al Forte Amer dalle 19:00.",
        recommendedStopDuration: "Tutto il giorno"
      },
    }
  },
  'chola-dynasty': {
    name: "Sentiero dei Templi della Dinastia Chola",
    subtitle: "Kanchipuram • Thanjavur • Madurai",
    region: "Sud",
    estimatedDuration: "3 - 4 Giorni",
    description: "Attraversate la sacra cintura dei templi del Tamil Nadu: imponenti torri gopuram, ingegneria dravidica millenaria e celebri bronzi della dinastia Chola.",
    offlineAudioGuideSnippet: {
      title: "Inni Sacri e Leggende dei Templi Chola",
      transcript: "Ascoltate la risonanza profonda del santuario di Brihadisvara. Il blocco monolitico di 80 tonnellate sulla sommità resiste da oltre mille anni."
    },
    waypoints: {
      'cd-w1': {
        name: "Kanchipuram Città dei Mille Templi",
        description: "Celebre centro della seta e dei templi monumentali in pietra di epoca Pallava e Chola.",
        tips: "Abbigliamento decoroso richiesto; togliere le calzature ai varchi esterni.",
        recommendedStopDuration: "3 Ore"
      },
      'cd-w2': {
        name: "Gangaikonda Cholapuram",
        description: "Tempio della vittoria edificato da Rajendra Chola per celebrare le acque del Gange.",
        tips: "Splendidi giardini silenziosi perfetti per una sosta pomeridiana.",
        recommendedStopDuration: "2 Ore"
      },
      'cd-w3': {
        name: "Tempio di Brihadisvara, Thanjavur",
        description: "Grande tempio vivente dei Chola con masso granitico di 80 tonnellate sulla torre di 66 m.",
        tips: "Visita consigliata alle 17:00 per ammirare il granito illuminato dal tramonto.",
        recommendedStopDuration: "3.5 Ore"
      },
      'cd-w4': {
        name: "Tempio di Meenakshi Amman, Madurai",
        description: "Vasto complesso sacro cittadino con 14 svettanti gopuram decorati da miriadi di statue.",
        tips: "Partecipate alla solenne processione serale delle 21:00 nei corridoi sacri.",
        recommendedStopDuration: "4 Ore"
      },
    }
  },
  'deccan-sultans': {
    name: "Percorso dei Sultanati del Deccan e Arte Rupestre",
    subtitle: "Aurangabad • Ajanta • Hyderabad • Golconda",
    region: "Centro",
    estimatedDuration: "4 - 5 Giorni",
    description: "Attraverso l’altopiano del Deccan: dalle celebri grotte rupestri buddhiste alle possenti fortezze di Golconda celebri per il commercio di diamanti.",
    offlineAudioGuideSnippet: {
      title: "Acustica Straordinaria di Golconda e Canti del Deccan",
      transcript: "Battete le mani sotto l’arco d’ingresso del Forte di Golconda: il suono si propaga per oltre un chilometro fino al padiglione reale in vetta."
    },
    waypoints: {
      'ds-w1': {
        name: "Grotte Monastiche di Ajanta",
        description: "Capolavoro dell’arte rupestre buddhista con affreschi millenari conservati nella roccia.",
        tips: "Portare una piccola torcia per via dell’illuminazione soffusa delle grotte.",
        recommendedStopDuration: "4 Ore"
      },
      'ds-w2': {
        name: "Grotte di Ellora e Tempio Kailasa",
        description: "Santuario monolitico scavato dall’alto al basso in una singola scogliera basaltica.",
        tips: "Ammirate la precisione dei pilastri dravidici monolitici della grotta 16.",
        recommendedStopDuration: "3.5 Ore"
      },
      'ds-w3': {
        name: "Fortezza di Golconda",
        description: "Vasta cittadella fortificata famosa per i diamanti e i sistemi acustici difensivi.",
        tips: "Scarpe da camminata comode per salire i 380 scalini fino alla vetta.",
        recommendedStopDuration: "3 Ore"
      },
      'ds-w4': {
        name: "Charminar e Bazar di Laad, Hyderabad",
        description: "Monumento del 1591 con quattro archi maestosi immerso nel mercato dei bracciali.",
        tips: "Provate il tipico tè iraniano con biscotti Osmania al caffè Nimrah.",
        recommendedStopDuration: "2.5 Ore"
      },
    }
  },
  'buddhist-circuit': {
    name: "Sentiero Sacro Buddista e dell'Antico Sapere",
    subtitle: "Bodh Gaya • Nalanda • Sanchi",
    region: "Est",
    estimatedDuration: "5 Giorni",
    description: "Un profondo pellegrinaggio sui passi del Buddha e tra le rovine della prima università residenziale internazionale della storia umana.",
    offlineAudioGuideSnippet: {
      title: "Canti di Bodh Gaya e l’Antica Saggezza di Nalanda",
      transcript: "Sedete all’ombra del sacro albero della Bodhi dove Siddharta ottenne l’Illuminazione. La balaustra fu fatta erigere dall’imperatore Ashoka."
    },
    waypoints: {
      'bc-w1': {
        name: "Tempio di Mahabodhi, Bodh Gaya",
        description: "Il sacro luogo dove il principe Siddharta ottenne il risveglio spirituale.",
        tips: "Partecipate all’offerta delle lampade votive alle 06:00 del mattino.",
        recommendedStopDuration: "4 Ore"
      },
      'bc-w2': {
        name: "Antica Università di Nalanda Mahavihara",
        description: "Le rovine in mattoni rossi del polo dove studiavano oltre 10.000 monaci e filosofi.",
        tips: "Visitate il museo archeologico che custodisce pregevoli sculture in bronzo.",
        recommendedStopDuration: "3 Ore"
      },
      'bc-w3': {
        name: "Picco degli Avvoltoi a Rajgir",
        description: "Collina sacra dove il Buddha pronunciò il Sutra del Loto, raggiungibile in seggiovia.",
        tips: "La seggiovia panoramica è attiva dalle 09:00 alle 17:00.",
        recommendedStopDuration: "2.5 Ore"
      },
      'bc-w4': {
        name: "Grande Stupa di Sanchi",
        description: "La più antica costruzione in pietra dell’India ornata da quattro splendidi portali torana.",
        tips: "Ammirate le sculture del portale sud raffiguranti i leoni di Ashoka.",
        recommendedStopDuration: "3 Ore"
      },
    }
  },
  'desert-forts': {
    name: "Sentiero delle Fortezze Reali del Deserto del Thar",
    subtitle: "Jaipur • Jodhpur • Jaisalmer • Bikaner",
    region: "Ovest",
    estimatedDuration: "6 - 7 Giorni",
    description: "Una traversata tra le dune dorate del Rajasthan che collega le titaniche fortezze patrimonio UNESCO e i castelli in arenaria dorata.",
    offlineAudioGuideSnippet: {
      title: "Canti del Deserto del Thar e Leggende di Sonar Qila",
      transcript: "Ascoltate il vento del deserto accarezzare i balconi jali delle haveli di Jaisalmer, magistralmente scolpiti per rinfrescare le stanze."
    },
    waypoints: {
      'df-w1': {
        name: "City Palace di Jaipur e Forte Amer",
        description: "Porta d’accesso al Rajasthan con la Sala degli Specchi affacciata sul lago Maota.",
        tips: "Portate cappello e acqua per esplorare i lunghi camminamenti di ronda.",
        recommendedStopDuration: "4 Ore"
      },
      'df-w2': {
        name: "Forte di Chittorgarh e Torre della Vittoria",
        description: "Il più vasto complesso fortificato d’Asia su una collina di circa 280 ettari.",
        tips: "Noleggiate un risciò all’interno a causa delle notevoli distanze.",
        recommendedStopDuration: "3.5 Ore"
      },
      'df-w3': {
        name: "Cittadella di Mehrangarh a Jodhpur",
        description: "Spettacolare fortezza che domina la celebre Città Blu da uno sperone di 125 metri.",
        tips: "La discesa in zipline lungo i bastioni offre panorami mozzafiato.",
        recommendedStopDuration: "3 Ore"
      },
      'df-w4': {
        name: "Forte di Jaisalmer (Sonar Qila)",
        description: "Città fortificata viva in arenaria gialla con 3.000 abitanti residenti all’interno.",
        tips: "Il tramonto a Cannon Point regala scorci magici sulle dune del Thar.",
        recommendedStopDuration: "Tutto il giorno"
      },
    }
  },
  'himalayan-shrines': {
    name: "Pellegrinaggio ai Santuari Sacri dell'Himalaya",
    subtitle: "Haridwar • Kedarnath • Badrinath",
    region: "Nord",
    estimatedDuration: "6 Giorni",
    description: "Itinerario montano in alta quota attraverso le vette del Garhwal tra santuari alpini millenari e le sorgenti del fiume Gange.",
    offlineAudioGuideSnippet: {
      title: "Guida all’Alta Quota e Miti Himalayani",
      transcript: "State viaggiando nella Terra degli Dei (Devbhoomi). Nelle gole montane il segnale cellulare scompare: affidatevi alle vostre mappe offline scaricate."
    },
    waypoints: {
      'hs-w1': {
        name: "Ghat sul Gange di Haridwar e Rishikesh",
        description: "Porta d’accesso sacra dove il Gange esce dalle gole montane per bagnare le pianure.",
        tips: "Partecipate alla cerimonia del Ganga Aarti a Har Ki Pauri alle 18:30.",
        recommendedStopDuration: "3 Ore"
      },
      'hs-w2': {
        name: "Confluenza Sacra di Devprayag",
        description: "Punto suggestivo dove le acque turchesi del Bhagirathi e l’Alaknanda formano il Gange.",
        tips: "Spettacolare punto fotografico dal ponte sospeso della statale.",
        recommendedStopDuration: "1 Ora"
      },
      'hs-w3': {
        name: "Santuario Alpino di Kedarnath (3.583 m)",
        description: "Tempio in pietra dell’VIII secolo affacciato sui ghiacciai perenni dell’Himalaya.",
        tips: "Indispensabile abbigliamento termico pesante anche in piena estate.",
        recommendedStopDuration: "Tutto il giorno"
      },
      'hs-w4': {
        name: "Tempio Sacro di Badrinath",
        description: "Edificio in legno policromo dedicato a Vishnu situato sulle rive dell’Alaknanda.",
        tips: "Immergete i piedi nelle sorgenti termali calde di Tapt Kund prima della visita.",
        recommendedStopDuration: "4 Ore"
      },
    }
  },
};
