// Localized Heritage Route records for FR
import { RouteLocalizedContent } from '../../types';

export const ROUTE_TRANSLATIONS_FR: Record<string, RouteLocalizedContent> = {
  'golden-triangle': {
    name: "Circuit du Patrimoine du Triangle d'Or",
    subtitle: "Delhi • Agra • Jaipur • Amer",
    region: "Nord",
    estimatedDuration: "4 - 5 Jours",
    description: "Le couloir historique le plus célèbre d'Inde, reliant les capitales impériales mogholes, les forteresses râjputes et les mausolées de marbre. Tuiles cartographiques hors ligne et audioguides inclus.",
    offlineAudioGuideSnippet: {
      title: "Briefing Vocal Hors Ligne du Triangle d'Or",
      transcript: "Bienvenue sur le parcours hors ligne du Triangle d'Or. En quittant Delhi le long de la voie express Yamuna vers Agra, observez les plaines agricoles qui approvisionnèrent les cuisines impériales mogholes pendant trois siècles."
    },
    waypoints: {
      'gt-w1': {
        name: "New Delhi (Fort Rouge & Qûtb Minâr)",
        description: "Débutez par la citadelle de grès rouge de Shah Jahan à Old Delhi, puis rejoignez le minaret de 73 m du Qûtb Minâr.",
        tips: "Partez dès 07h30 pour éviter la circulation du périphérique de Delhi.",
        recommendedStopDuration: "4 Heures"
      },
      'gt-w2': {
        name: "Corridor Patrimonial de Vrindavan",
        description: "Cité sanctuaire ancestrale au bord de la Yamuna jalonnée de temples en grès rouge du XVIe siècle.",
        tips: "Savourez les pedas traditionnels et le thé au bord du fleuve.",
        recommendedStopDuration: "1.5 Heures"
      },
      'gt-w3': {
        name: "Fort d’Agra & Taj Mahal",
        description: "Chef-d’œuvre absolu en marbre blanc immaculé érigé sur les rives de la Yamuna.",
        tips: "Conservez votre QR code de billet hors ligne. Grands sacs interdits.",
        recommendedStopDuration: "3.5 Heures"
      },
      'gt-w4': {
        name: "Cité Impériale de Fatehpur Sikri",
        description: "Capitale royale abandonnée bâtie par Akbar, célèbre pour la porte monumentale Buland Darwaza.",
        tips: "Empruntez la navette électrique officielle depuis le parking.",
        recommendedStopDuration: "2 Heures"
      },
      'gt-w5': {
        name: "Jaipur la Ville Rose & Fort d’Amer",
        description: "Joyau du Rajasthan avec le Palais des Vents Hawa Mahal et la forteresse perchée d’Amer.",
        tips: "Le spectacle son et lumière du Fort d’Amer débute à 19h00.",
        recommendedStopDuration: "Journée Complète"
      },
    }
  },
  'chola-dynasty': {
    name: "Sur les Traces des Temples de la Dynastie Chola",
    subtitle: "Kanchipuram • Thanjavur • Madurai",
    region: "Sud",
    estimatedDuration: "3 - 4 Jours",
    description: "Parcourez la ceinture sacrée du Tamil Nadu et admirez les chefs-d’œuvre de l’ingénierie dravidienne, les gopurams vertigineux et les bronzes millénaires des Chola.",
    offlineAudioGuideSnippet: {
      title: "Hymnes Sacrés et Légendes des Temples Chola",
      transcript: "Écoutez la résonance acoustique unique du saint des saints de Brihadisvara. Assemblé sans mortier, son dôme monolithique de 80 tonnes résiste aux séismes depuis mille ans."
    },
    waypoints: {
      'cd-w1': {
        name: "Kanchipuram (Cité des Mille Temples)",
        description: "Cité de la soie célèbre pour ses sanctuaires de pierre Pallava et Chola.",
        tips: "Tenue décente exigée ; chaussures à retirer aux portes extérieures.",
        recommendedStopDuration: "3 Heures"
      },
      'cd-w2': {
        name: "Gangaikonda Cholapuram",
        description: "Temple commémoratif érigé par Rajendra Chola pour célébrer l’acheminement des eaux du Gange.",
        tips: "Jardins paisibles idéaux pour une visite au milieu de la journée.",
        recommendedStopDuration: "2 Heures"
      },
      'cd-w3': {
        name: "Temple de Brihadisvara, Thanjavur",
        description: "Grand temple vivant des Chola doté d’un monolithe en granit de 80 t au sommet d’une tour de 66 m.",
        tips: "Visitez vers 17h00 pour admirer la tour de granit flamber sous le soleil couchant.",
        recommendedStopDuration: "3.5 Heures"
      },
      'cd-w4': {
        name: "Temple Meenakshi Amman, Madurai",
        description: "Complexe sanctuaire monumental orné de 14 gopurams couverts de milliers de statues peintes.",
        tips: "Assistez à la procession sacrée de 21h00 dans les galeries intérieures.",
        recommendedStopDuration: "4 Heures"
      },
    }
  },
  'deccan-sultans': {
    name: "Sultanats du Deccan et Art Rupestre",
    subtitle: "Aurangabad • Ajanta • Hyderabad • Golconde",
    region: "Centre",
    estimatedDuration: "4 - 5 Jours",
    description: "Un voyage sur le plateau du Deccan liant les célèbres grottes bouddhistes excavées aux puissantes citadelles des Qutb Shahi et aux trésors de diamants.",
    offlineAudioGuideSnippet: {
      title: "Acoustique Légendaire de Golconde et Poèmes du Deccan",
      transcript: "Frappez dans vos mains sous la voûte d’entrée de Golconde : l’onde acoustique est audible jusqu’au pavillon royal au sommet à un kilomètre de là."
    },
    waypoints: {
      'ds-w1': {
        name: "Sanctuaire Rupestre d’Ajanta",
        description: "Sommet de l’art rupestre bouddhique orné de fresques peintes vieilles de deux millénaires.",
        tips: "Munissez-vous d’une lampe de poche pour apprécier la finesse des peintures.",
        recommendedStopDuration: "4 Heures"
      },
      'ds-w2': {
        name: "Grottes d’Ellora et Temple Kailasa",
        description: "Temple colossal excavé de haut en bas dans la falaise basaltique d’un seul bloc.",
        tips: "Prenez le temps d’admirer les piliers dravidiens monolithiques de la grotte 16.",
        recommendedStopDuration: "3.5 Heures"
      },
      'ds-w3': {
        name: "Forteresse de Golconde",
        description: "Citadelle réputée pour ses coffres à diamants et ses prouesses d’ingénierie acoustique.",
        tips: "Prévoyez de bonnes chaussures pour gravir les 380 marches jusqu’au sommet.",
        recommendedStopDuration: "3 Heures"
      },
      'ds-w4': {
        name: "Charminar et Marché de Laad, Hyderabad",
        description: "Édifice emblématique de 1591 entouré d’échoppes d’artisanat et de bracelets traditionnels.",
        tips: "Dégustez un thé iranien avec des biscuits Osmania au café Nimrah.",
        recommendedStopDuration: "2.5 Heures"
      },
    }
  },
  'buddhist-circuit': {
    name: "Circuit Sacré Bouddhiste et Cités du Savoir Antique",
    subtitle: "Bodh Gaya • Nalanda • Sanchi",
    region: "Est",
    estimatedDuration: "5 Jours",
    description: "Un pèlerinage profondément spirituel sur les traces de l’Éveil du Bouddha et des ruines de la plus ancienne université internationale du monde antique.",
    offlineAudioGuideSnippet: {
      title: "Chants de Bodh Gaya et Récits de l’Ancienne Nalanda",
      transcript: "Méditez sous l’arbre de la Bodhi où le prince Siddhartha atteignit l’Éveil. La balustrade de pierre fut érigée par l’empereur Ashoka au IIIe siècle avant notre ère."
    },
    waypoints: {
      'bc-w1': {
        name: "Temple de la Mahabodhi, Bodh Gaya",
        description: "Le lieu saint universel où le Bouddha atteignit l’Illumination.",
        tips: "Assistez aux offrandes de lampes à beurre à 06h00 dans l’enceinte sacrée.",
        recommendedStopDuration: "4 Heures"
      },
      'bc-w2': {
        name: "Ruines de l’Université Antique de Nalanda",
        description: "Cité monastique de briques rouges où 10 000 moines et érudits étudiaient la philosophie.",
        tips: "Visitez le musée archéologique adjacent abritant de superbes bronzes bouddhiques.",
        recommendedStopDuration: "3 Heures"
      },
      'bc-w3': {
        name: "Mont des Vautours à Rajgir (Gridhakuta)",
        description: "Colline sacrée où le Bouddha dispensa l’enseignement du Sūtra du Lotus.",
        tips: "Le télésiège fonctionne de 09h00 à 17h00.",
        recommendedStopDuration: "2.5 Heures"
      },
      'bc-w4': {
        name: "Grand Stupa de Sanchi",
        description: "La plus ancienne structure en pierre d’Inde ornée de quatre portails torana ciselés.",
        tips: "Admirez les sculptures du torana sud représentant les lions d’Ashoka.",
        recommendedStopDuration: "3 Heures"
      },
    }
  },
  'desert-forts': {
    name: "Forts Royaux du Désert du Thar",
    subtitle: "Jaipur • Jodhpur • Jaisalmer • Bikaner",
    region: "Ouest",
    estimatedDuration: "6 - 7 Jours",
    description: "Une expédition inoubliable à travers les dunes dorées du Rajasthan reliant les citadelles inscrites au patrimoine mondial de l’UNESCO.",
    offlineAudioGuideSnippet: {
      title: "Chants du Désert du Thar et Légendes de Sonar Qila",
      transcript: "Écoutez le vent du désert filtrer à travers les jalousies sculptées des havelis de Jaisalmer, conçues pour climatiser naturellement les pièces."
    },
    waypoints: {
      'df-w1': {
        name: "Palais de Jaipur et Fort d’Amer",
        description: "Entrée royale du Rajasthan ornée du Sheesh Mahal (Palais des Miroirs).",
        tips: "Prévoyez chapeau et eau pour gravir les remparts ensoleillés.",
        recommendedStopDuration: "4 Heures"
      },
      'df-w2': {
        name: "Forteresse de Chittorgarh et Tour de la Victoire",
        description: "Le plus grand ensemble fortifié d’Asie perché sur un plateau de 280 hectares.",
        tips: "Louez un rickshaw dans l’enceinte car les distances sont considérables.",
        recommendedStopDuration: "3.5 Heures"
      },
      'df-w3': {
        name: "Citadelle de Mehrangarh à Jodhpur",
        description: "Forteresse vertigineuse dominant la célèbre Ville Bleue de 125 mètres.",
        tips: "La tyrolienne au-dessus des remparts offre des vues spectaculaires.",
        recommendedStopDuration: "3 Heures"
      },
      'df-w4': {
        name: "Fort de Jaisalmer (Le Fort Doré)",
        description: "Cité fortifiée vivante en grès jaune abritant encore 3 000 habitants.",
        tips: "Le coucher de soleil depuis Cannon Point embrasse les dunes du Thar.",
        recommendedStopDuration: "Journée Complète"
      },
    }
  },
  'himalayan-shrines': {
    name: "Pèlerinage des Sanctuaires Sacrés de l’Himalaya",
    subtitle: "Haridwar • Kedarnath • Badrinath",
    region: "Nord",
    estimatedDuration: "6 Jours",
    description: "Un voyage initiatique en haute altitude le long des cimes du Garhwal, jalonnée de sanctuaires millénaires et de confluences sacrées.",
    offlineAudioGuideSnippet: {
      title: "Guide de Haute Altitude et Mythes Himalayens",
      transcript: "Vous cheminez sur la Terre des Dieux (Devbhoomi). Les réseaux mobiles disparaissant dans les vallées profondes, fiez-vous à vos cartes hors ligne téléchargées."
    },
    waypoints: {
      'hs-w1': {
        name: "Ghats du Gange à Haridwar & Rishikesh",
        description: "Porte sacrée où le fleuve Gange quitte l’Himalaya pour féconder les plaines indiennes.",
        tips: "Assistez à l’émouvante cérémonie du Ganga Aarti à Har Ki Pauri à 18h30.",
        recommendedStopDuration: "3 Heures"
      },
      'hs-w2': {
        name: "Confluence Sacrée de Devprayag",
        description: "Spectacle naturel où la Bhagirathi turquoise s’unit à l’Alaknanda pour enfanter le Gange.",
        tips: "Point de vue panoramique exceptionnel depuis la passerelle suspendue.",
        recommendedStopDuration: "1 Heure"
      },
      'hs-w3': {
        name: "Sanctuaire d’Altitude de Kedarnath",
        description: "Majestueux temple de pierre du VIIIe siècle perché à 3 583 m d’altitude face aux glaciers.",
        tips: "Vêtements thermiques chauds obligatoires, même au cœur de l’été.",
        recommendedStopDuration: "Journée Complète"
      },
      'hs-w4': {
        name: "Grand Sanctuaire de Badrinath",
        description: "Temple coloré dédié au Seigneur Vishnou sur les rives tumultueuses de l’Alaknanda.",
        tips: "Plongez les pieds dans les sources thermales chaudes de Tapt Kund avant d’entrer.",
        recommendedStopDuration: "4 Heures"
      },
    }
  },
};
