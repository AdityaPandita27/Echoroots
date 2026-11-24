// Localized Heritage Route records for ES
import { RouteLocalizedContent } from '../../types';

export const ROUTE_TRANSLATIONS_ES: Record<string, RouteLocalizedContent> = {
  'golden-triangle': {
    name: "Circuito Patrimonial del Triángulo de Oro",
    subtitle: "Delhi • Agra • Jaipur • Amer",
    region: "Norte",
    estimatedDuration: "4 - 5 Días",
    description: "El corredor histórico más famoso de la India, que conecta las capitales imperiales mogolas, los fuertes en colinas de Rajastán y deslumbrantes mausoleos de mármol.",
    offlineAudioGuideSnippet: {
      title: "Guía de Voz Offline del Triángulo de Oro",
      transcript: "Bienvenidos al viaje sin conexión por el Triángulo de Oro. Al salir de Delhi por la autopista Yamuna hacia Agra, observe la transición hacia los llanos agrícolas históricos."
    },
    waypoints: {
      'gt-w1': {
        name: "Nueva Delhi (Fuerte Rojo y Qutub Minar)",
        description: "Comience en la fortaleza de arenisca roja de Shah Jahan y visite el alminar histórico de 73 m.",
        tips: "Salga a las 07:30 para evitar el tráfico de circunvalación de Delhi.",
        recommendedStopDuration: "4 Horas"
      },
      'gt-w2': {
        name: "Corredor Patrimonial de Vrindavan",
        description: "Antigua ciudad de templos a orillas del río Yamuna con santuarios de arenisca del siglo XVI.",
        tips: "Pruebe los dulces tradicionales pedas y té chai ribereño.",
        recommendedStopDuration: "1.5 Horas"
      },
      'gt-w3': {
        name: "Fuerte de Agra y Taj Mahal",
        description: "Obra cumbre de mármol blanco inmaculado a orillas del río sagrado Yamuna.",
        tips: "Lleve su código QR descargado. Mochilas grandes prohibidas.",
        recommendedStopDuration: "3.5 Horas"
      },
      'gt-w4': {
        name: "Ciudad Imperial de Fatehpur Sikri",
        description: "La capital imperial de Akbar con la imponente puerta monumental Buland Darwaza.",
        tips: "Tome el transbordador eléctrico oficial desde el aparcamiento.",
        recommendedStopDuration: "2 Horas"
      },
      'gt-w5': {
        name: "Jaipur la Ciudad Rosa y Fuerte Amer",
        description: "Corona de Rajastán con el Palacio de los Vientos y la fortaleza sobre la colina de Amer.",
        tips: "El espectáculo de luz y sonido en Amer comienza a las 19:00.",
        recommendedStopDuration: "Día Completo"
      },
    }
  },
  'chola-dynasty': {
    name: "Ruta de los Templos de la Dinastía Chola",
    subtitle: "Kanchipuram • Thanjavur • Madurai",
    region: "Sur",
    estimatedDuration: "3 - 4 Días",
    description: "Recorra los templos sagrados de Tamil Nadu admirando la portentosa arquitectura dravídica, sus torres gopurams y bronces de mil años de antigüedad.",
    offlineAudioGuideSnippet: {
      title: "Cantos Sagrados y Leyendas Chola",
      transcript: "Escuche la majestuosa resonancia del sanctasanctórum de Brihadisvara. Ensamblado sin argamasa, su bloque de granito de 80 toneladas ha resistido siglos."
    },
    waypoints: {
      'cd-w1': {
        name: "Kanchipuram Ciudad de los Mil Templos",
        description: "Famosa urbe de la seda y de templos de piedra como el santuario Kailasanathar.",
        tips: "Vestimenta respetuosa; descalzarse en las puertas exteriores del recinto.",
        recommendedStopDuration: "3 Horas"
      },
      'cd-w2': {
        name: "Gangaikonda Cholapuram",
        description: "Templo triunfal mandado a erigir por Rajendra Chola para consagrar las aguas del Ganges.",
        tips: "Tranquilo entorno de jardines idóneo para recorrer al mediodía.",
        recommendedStopDuration: "2 Horas"
      },
      'cd-w3': {
        name: "Templo Brihadisvara, Thanjavur",
        description: "Gran templo Chola con un remate de granito de 80 toneladas sobre una torre de 66 metros.",
        tips: "Acuda hacia las 17:00 para admirar el granito teñido de dorado por el atardecer.",
        recommendedStopDuration: "3.5 Horas"
      },
      'cd-w4': {
        name: "Templo Meenakshi Amman, Madurai",
        description: "Complejo colosal con 14 imponentes gopurams revestidos de miles de figuras policromadas.",
        tips: "Presencie la solemne procesión nocturna a las 21:00 en los claustros interiores.",
        recommendedStopDuration: "4 Horas"
      },
    }
  },
  'deccan-sultans': {
    name: "Ruta de los Sultanatos del Decán y Arte Rupestre",
    subtitle: "Aurangabad • Ajanta • Hyderabad • Golconda",
    region: "Central",
    estimatedDuration: "4 - 5 Días",
    description: "Cruce la meseta del Decán entre cuevas budistas esculpidas en roca volcánica y formidables fortalezas mogolas y de la dinastía Qutb Shahi.",
    offlineAudioGuideSnippet: {
      title: "Acústica de Golconda y Leyendas del Decán",
      transcript: "Dé una palmada bajo el arco de entrada de Golconda. El diseño acústico propaga el sonido un kilómetro cerro arriba hasta la cumbre real."
    },
    waypoints: {
      'ds-w1': {
        name: "Cuevas y Frescos de Ajanta",
        description: "Cúspide del arte budista rupestre con murales pintados de dos milenios de antigüedad.",
        tips: "Lleve linterna pequeña ya que el interior de las cuevas tiene luz tenue.",
        recommendedStopDuration: "4 Horas"
      },
      'ds-w2': {
        name: "Complejo de Ellora y Templo Kailasa",
        description: "Colosal santuario monolítico excavado verticalmente en la roca basáltica.",
        tips: "Dedique tiempo a admirar los pilares dravídicos monolíticos de la cueva 16.",
        recommendedStopDuration: "3.5 Horas"
      },
      'ds-w3': {
        name: "Fortaleza y Acústica de Golconda",
        description: "Imponente ciudadela célebre por sus bóvedas diamantíferas y acústica militar.",
        tips: "Use calzado cómodo para subir los 380 peldaños de piedra a la cima.",
        recommendedStopDuration: "3 Horas"
      },
      'ds-w4': {
        name: "Charminar y Bazar Laad en Hyderabad",
        description: "Monumento de 1591 con cuatro arcos triunfales rodeado de animados zocos de pulseras.",
        tips: "Pruebe el té iraní con galletas Osmania en el histórico café Nimrah.",
        recommendedStopDuration: "2.5 Horas"
      },
    }
  },
  'buddhist-circuit': {
    name: "Ruta Sagrada Budista y de Sabiduría Antigua",
    subtitle: "Bodh Gaya • Nalanda • Sanchi",
    region: "Este",
    estimatedDuration: "5 Días",
    description: "Una peregrinación espiritual y cultural tras los pasos de Buda y las ruinas de la universidad residencial internacional más antigua del planeta.",
    offlineAudioGuideSnippet: {
      title: "Salmos de Bodh Gaya y Sabiduría de Nalanda",
      transcript: "Medite bajo el sagrado árbol Bodhi donde el príncipe Siddhartha alcanzó la Iluminación. La balaustrada de piedra fue comisionada por el emperador Ashoka."
    },
    waypoints: {
      'bc-w1': {
        name: "Templo Mahabodhi y Árbol Bodhi, Bodh Gaya",
        description: "El venerado lugar donde Buda alcanzó el despertar espiritual supremo.",
        tips: "Participe en la ofrenda matutina de lámparas a las 06:00.",
        recommendedStopDuration: "4 Horas"
      },
      'bc-w2': {
        name: "Universidad Ancestral de Nalanda",
        description: "Monasterio de ladrillo rojo excavado donde estudiaron 10.000 monjes y filósofos.",
        tips: "Visite el Museo Arqueológico para ver bronces milenarios de Buda.",
        recommendedStopDuration: "3 Horas"
      },
      'bc-w3': {
        name: "Pico de los Buitres en Rajgir",
        description: "Colina sagrada donde Buda predicó el Sutra del Loto, accesible por teleférico.",
        tips: "El telesilla funciona entre las 09:00 y las 17:00.",
        recommendedStopDuration: "2.5 Horas"
      },
      'bc-w4': {
        name: "Gran Estupa de Sanchi",
        description: "La estructura de piedra más antigua de la India con cuatro pórticos esculpidos.",
        tips: "Examine el pórtico sur para apreciar los leones del emperador Ashoka.",
        recommendedStopDuration: "3 Horas"
      },
    }
  },
  'desert-forts': {
    name: "Ruta de los Fuertes Reales del Desierto de Thar",
    subtitle: "Jaipur • Jodhpur • Jaisalmer • Bikaner",
    region: "Oeste",
    estimatedDuration: "6 - 7 Días",
    description: "Una travesía inolvidable por las arenas doradas de Rajastán entre fortalezas medievales Patrimonio de la Humanidad y castillos de arenisca.",
    offlineAudioGuideSnippet: {
      title: "Cantos del Desierto de Thar y Leyendas de Sonar Qila",
      transcript: "Escuche la brisa atravesando las celosías talladas de Patwon Ki Haveli, ideadas para refrescar de forma natural las estancias del desierto."
    },
    waypoints: {
      'df-w1': {
        name: "Palacio de Jaipur y Fuerte Amer",
        description: "Puerta al Rajastán imperial con el deslumbrante Palacio de los Espejos.",
        tips: "Lleve sombrero y agua para recorrer las murallas bajo el sol.",
        recommendedStopDuration: "4 Horas"
      },
      'df-w2': {
        name: "Fuerte de Chittorgarh y Torre de la Victoria",
        description: "El mayor conjunto fortificado de Asia, erigido sobre una colina de 280 hectáreas.",
        tips: "Alquile un tuk-tuk dentro del fuerte dadas las enormes distancias.",
        recommendedStopDuration: "3.5 Horas"
      },
      'df-w3': {
        name: "Ciudadela de Mehrangarh en Jodhpur",
        description: "Imponente bastión sobre un risco de 125 metros dominando la famosa Ciudad Azul.",
        tips: "Las tirolinas sobre las murallas ofrecen vistas panorámicas sublimes.",
        recommendedStopDuration: "3 Horas"
      },
      'df-w4': {
        name: "Fuerte Dorado de Jaisalmer (Sonar Qila)",
        description: "Fortaleza viva en el desierto donde aún residen 3.000 personas intramuros.",
        tips: "El atardecer desde Cannon Point regala vistas infinitas del desierto.",
        recommendedStopDuration: "Día Completo"
      },
    }
  },
  'himalayan-shrines': {
    name: "Ruta de Peregrinación de los Santuarios del Himalaya",
    subtitle: "Haridwar • Kedarnath • Badrinath",
    region: "Norte",
    estimatedDuration: "6 Días",
    description: "Travesía de montaña en gran altitud por el Himalaya de Garhwal visitando santuarios alpinos milenarios y confluencias sagradas de ríos.",
    offlineAudioGuideSnippet: {
      title: "Guía de Altitud y Mitos del Himalaya",
      transcript: "Transita por la Morada de los Dioses (Devbhoomi). En valles profundos la cobertura celular decae; confíe en sus mapas descargados sin conexión."
    },
    waypoints: {
      'hs-w1': {
        name: "Ghats del Ganges en Haridwar y Rishikesh",
        description: "Puerta sagrada por donde el río Ganges desciende de las cumbres a las llanuras.",
        tips: "Asista a la solemne ceremonia de Ganga Aarti en Har Ki Pauri a las 18:30.",
        recommendedStopDuration: "3 Horas"
      },
      'hs-w2': {
        name: "Confluencia de Ríos en Devprayag",
        description: "Vértice natural donde el turquesa Bhagirathi se une al Alaknanda para formar el Ganges.",
        tips: "Gran punto fotográfico desde el puente colgante de la carretera.",
        recommendedStopDuration: "1 Hora"
      },
      'hs-w3': {
        name: "Santuario Alpino de Kedarnath",
        description: "Majestuoso templo de piedra del siglo VIII situado a 3.583 metros rodeado de glaciares.",
        tips: "Requiere ropa térmica abrigada incluso durante los meses de verano.",
        recommendedStopDuration: "Día Completo"
      },
      'hs-w4': {
        name: "Templo Sagrado de Badrinath",
        description: "Templo policromado consagrado al dios Vishnu a orillas del impetuoso río Alaknanda.",
        tips: "Bañe sus pies en las termas naturales de Tapt Kund antes de entrar.",
        recommendedStopDuration: "4 Horas"
      },
    }
  },
};
