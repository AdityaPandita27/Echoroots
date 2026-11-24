// Localized Heritage Route records for DE
import { RouteLocalizedContent } from '../../types';

export const ROUTE_TRANSLATIONS_DE: Record<string, RouteLocalizedContent> = {
  'golden-triangle': {
    name: "Kulturerbe-Rundreise Goldenes Dreieck",
    subtitle: "Delhi • Agra • Jaipur • Amer",
    region: "Nord",
    estimatedDuration: "4 - 5 Tage",
    description: "Indiens berühmteste historische Route verbindet die Hauptstädte der Mogulherrscher, rajputische Bergfestungen und erhabene Marmormonumente. Inklusive Offline-Karten.",
    offlineAudioGuideSnippet: {
      title: "Offline-Sprachbriefing Goldenes Dreieck",
      transcript: "Willkommen auf Ihrer Offline-Route Goldenes Dreieck. Auf dem Yamuna Expressway von Delhi nach Agra wandelt sich das Stadtbild in fruchtbare historische Landschaften."
    },
    waypoints: {
      'gt-w1': {
        name: "Neu-Delhi (Rotes Fort & Qutb Minar)",
        description: "Beginnen Sie an Shah Jahans Sandsteinzitadelle und besichtigen Sie das 73 m hohe Qutb-Minar-Areal.",
        tips: "Start vor 07:30 Uhr empfohlen zur Vermeidung von Berufsverkehr.",
        recommendedStopDuration: "4 Stunden"
      },
      'gt-w2': {
        name: "Kulturerbe-Korridor Vrindavan",
        description: "Uralte Tempelstadt am Ufer der Yamuna mit roten Sandsteintempeln des 16. Jahrhunderts.",
        tips: "Probieren Sie traditionelle Peda-Süßigkeiten am Flussufer.",
        recommendedStopDuration: "1.5 Stunden"
      },
      'gt-w3': {
        name: "Fort Agra & Taj Mahal",
        description: "Strahlendes Meisterwerk aus weißem Marmor am Ufer des Yamuna-Flusses.",
        tips: "Offline-QR-Ticket bereithalten. Keine großen Rucksäcke erlaubt.",
        recommendedStopDuration: "3.5 Stunden"
      },
      'gt-w4': {
        name: "Verlassene Kaiserstadt Fatehpur Sikri",
        description: "Akbars rote Sandsteinresidenz mit dem monumentalen Siegestor Buland Darwaza.",
        tips: "Offiziellen Elektro-Shuttle ab dem Parkplatz nutzen.",
        recommendedStopDuration: "2 Stunden"
      },
      'gt-w5': {
        name: "Rosarote Stadt Jaipur & Fort Amer",
        description: "Juwel Rajasthans mit dem Palast der Winde und der malerischen Bergfestung Amer.",
        tips: "Licht- und Tonshow im Fort Amer beginnt um 19:00 Uhr.",
        recommendedStopDuration: "Ganztägig"
      },
    }
  },
  'chola-dynasty': {
    name: "Tempelroute der Chola-Dynastie",
    subtitle: "Kanchipuram • Thanjavur • Madurai",
    region: "Süd",
    estimatedDuration: "3 - 4 Tage",
    description: "Erleben Sie das spirituelle Herz von Tamil Nadu: monumentale dravidische Steinbaukunst, steile Gopuram-Türme und meisterhafte tausendjährige Chola-Bronzen.",
    offlineAudioGuideSnippet: {
      title: "Heilige Tempelhymnen & Chola-Legenden",
      transcript: "Lauschen Sie der Akustik des inneren Heiligtums von Brihadisvara. Ohne Mörtel errichtet, überstand der 80 Tonnen schwere Granitblock Jahrtausende."
    },
    waypoints: {
      'cd-w1': {
        name: "Kanchipuram – Stadt der tausend Tempel",
        description: "Berühmte Seidenstadt mit altehrwürdigen Pallava- und Chola-Steintempeln.",
        tips: "Konservative Kleidung erforderlich; Schuhe vor dem Tempeltor ablegen.",
        recommendedStopDuration: "3 Stunden"
      },
      'cd-w2': {
        name: "Gangaikonda Cholapuram",
        description: "Siegestempel von Rajendra Chola zur Feier der herbeigebrachten Gangeswasser.",
        tips: "Ruhige Gartenanlage, ideal für einen Spaziergang zur Mittagszeit.",
        recommendedStopDuration: "2 Stunden"
      },
      'cd-w3': {
        name: "Brihadisvara-Tempel, Thanjavur",
        description: "Großer lebender Chola-Tempel mit 80-Tonnen-Granitmonolith auf dem 66 m hohen Turm.",
        tips: "Gegen 17:00 Uhr besuchen, wenn der Granitturm im Abendlicht erstrahlt.",
        recommendedStopDuration: "3.5 Stunden"
      },
      'cd-w4': {
        name: "Meenakshi-Amman-Tempel, Madurai",
        description: "Lebendiger Tempelkomplex mit 14 farbenprächtigen, reich skulptierten Gopurams.",
        tips: "Nehmen Sie an der stimmungsvollen Nachtprozession um 21:00 Uhr teil.",
        recommendedStopDuration: "4 Stunden"
      },
    }
  },
  'deccan-sultans': {
    name: "Dekkan-Sultanate & Höhlenkunst-Route",
    subtitle: "Aurangabad • Ajanta • Hyderabad • Golconda",
    region: "Zentral",
    estimatedDuration: "4 - 5 Tage",
    description: "Reise über das Hochplateau des Dekkan: von den weltberühmten buddhistischen Felsenhöhlen zu den Festungen der Qutb-Shahi-Herrscher.",
    offlineAudioGuideSnippet: {
      title: "Akustikwunder von Fort Golconda & Dekkan-Legenden",
      transcript: "Klatschen Sie unter dem Eingangsgewölbe von Golconda in die Hände: Der Schall trägt bis zum 1000 Meter entfernten königlichen Palastpavillon auf der Kuppe."
    },
    waypoints: {
      'ds-w1': {
        name: "Felsenklöster von Ajanta",
        description: "Meisterwerk buddhistischer Felsenarchitektur mit 2000 Jahre alten Wandmalereien.",
        tips: "Taschenlampe mitführen, da das Höhleninnere gedämpft beleuchtet ist.",
        recommendedStopDuration: "4 Stunden"
      },
      'ds-w2': {
        name: "Höhlen von Ellora & Kailasa-Tempel",
        description: "Monumentaler Tempel, der von oben nach unten aus einer Basaltwand gehauen wurde.",
        tips: "Besonders Höhle 16 mit den dravidischen Säulenmonolithen bewundern.",
        recommendedStopDuration: "3.5 Stunden"
      },
      'ds-w3': {
        name: "Festung Golconda & Diamantenkamm",
        description: "Gewaltige Festungsanlage, bekannt für Diamantenfunde und Frühwarnakustik.",
        tips: "Festes Schuhwerk für den Aufstieg über 380 Steinstufen empfohlen.",
        recommendedStopDuration: "3 Stunden"
      },
      'ds-w4': {
        name: "Charminar & Laad-Basar in Hyderabad",
        description: "Wahrzeichen von 1591 mit vier monumentalen Bögen und traditionellen Basargassen.",
        tips: "Iranischen Chai mit Osmania-Gebäck im Traditionscafé Nimrah genießen.",
        recommendedStopDuration: "2.5 Stunden"
      },
    }
  },
  'buddhist-circuit': {
    name: "Heilige buddhistische Stätten & Antike Universitäten",
    subtitle: "Bodh Gaya • Nalanda • Sanchi",
    region: "Ost",
    estimatedDuration: "5 Tage",
    description: "Eine Pilgerreise auf den Spuren Buddhas und zu den monumentalen Ruinen der ältesten internationalen Universitätsstadt der Welt.",
    offlineAudioGuideSnippet: {
      title: "Gesänge von Bodh Gaya & Legenden von Nalanda",
      transcript: "Verweilen Sie unter dem heiligen Bodhi-Baum, an dem Prinz Siddhartha Erleuchtung fand. Die steinerne Umfriedung stiftete Kaiser Ashoka im 3. Jh. v. Chr."
    },
    waypoints: {
      'bc-w1': {
        name: "Mahabodhi-Tempel & Bodhi-Baum, Bodh Gaya",
        description: "Heiligste Stätte des Buddhismus, an der Siddhartha Gautama zum Buddha wurde.",
        tips: "Morgendliche Butterlampen-Zeremonie um 06:00 Uhr miterleben.",
        recommendedStopDuration: "4 Stunden"
      },
      'bc-w2': {
        name: "Antike Klosteruniversität Nalanda",
        description: "Ausgegrabene rote Backsteinruinen, an denen einst 10.000 Gelehrte studierten.",
        tips: "Das archäologische Museum mit antiken Bronzestatuen besuchen.",
        recommendedStopDuration: "3 Stunden"
      },
      'bc-w3': {
        name: "Geierberg in Rajgir (Gridhakuta)",
        description: "Heiliger Berg, auf dem Buddha das Lotos-Sutra lehrte, erreichbar per Sessellift.",
        tips: "Der Sessellift verkehrt täglich von 09:00 bis 17:00 Uhr.",
        recommendedStopDuration: "2.5 Stunden"
      },
      'bc-w4': {
        name: "Großer Stupa von Sanchi",
        description: "Ältestes erhaltenes Steindenkmal Indiens mit vier kunstvoll gemeißelten Torana-Toren.",
        tips: "Die Löwenkapitelle von Kaiser Ashoka am Südtor bewundern.",
        recommendedStopDuration: "3 Stunden"
      },
    }
  },
  'desert-forts': {
    name: "Königliche Festungen der Thar-Wüste",
    subtitle: "Jaipur • Jodhpur • Jaisalmer • Bikaner",
    region: "West",
    estimatedDuration: "6 - 7 Tage",
    description: "Eine faszinierende Expedition durch die Dünen Rajasthans zu den UNESCO-geschützten Bergfestungen und Palästen aus goldgelbem Sandstein.",
    offlineAudioGuideSnippet: {
      title: "Wüstenlieder der Thar & Legenden des Goldenen Forts",
      transcript: "Achten Sie auf das Rauschen des Wüstenwinds in den filigranen Jali-Fenstern der Havelis, die als historische Naturklimaanlagen dienten."
    },
    waypoints: {
      'df-w1': {
        name: "Stadtpalast Jaipur & Fort Amer",
        description: "Eingangstor nach Rajasthan mit dem Spiegelsaal Sheesh Mahal am Maota-See.",
        tips: "Kopfbedeckung und ausreichend Wasser für den Festungsaufstieg mitführen.",
        recommendedStopDuration: "4 Stunden"
      },
      'df-w2': {
        name: "Festung Chittorgarh & Siegesturm",
        description: "Größter Burgkomplex Asiens auf einem 280 Hektar großen Felsplateau.",
        tips: "Ein Autorikscha innerhalb des Areals mieten wegen der weiten Strecken.",
        recommendedStopDuration: "3.5 Stunden"
      },
      'df-w3': {
        name: "Zitadelle Mehrangarh in Jodhpur",
        description: "Mächtige Festung 125 Meter hoch über den Dächern der berühmten Blauen Stadt.",
        tips: "Eine Zipline-Fahrt über die Wehrgänge eröffnet atemberaubende Ausblicke.",
        recommendedStopDuration: "3 Stunden"
      },
      'df-w4': {
        name: "Goldene Festung Jaisalmer (Sonar Qila)",
        description: "Lebende Wüstenburg aus gelbem Sandstein mit 3.000 Einwohnern innerhalb der Mauern.",
        tips: "Sonnenuntergang am Cannon Point mit Fernsicht über die Thar-Dünen genießen.",
        recommendedStopDuration: "Ganztägig"
      },
    }
  },
  'himalayan-shrines': {
    name: "Pilgerroute zu den heiligen Himalaja-Schreinen",
    subtitle: "Haridwar • Kedarnath • Badrinath",
    region: "Nord",
    estimatedDuration: "6 Tage",
    description: "Hochgebirgsroute durch das Garhwal-Himalaja zu uralten Bergtempeln und den legendären Quellflüssen des heiligen Ganges.",
    offlineAudioGuideSnippet: {
      title: "Höhenleitfaden & heilige Himalaja-Legenden",
      transcript: "Sie reisen durch das Land der Götter (Devbhoomi). In den tiefen Schluchten gibt es keinen Mobilfunk; nutzen Sie Ihre Offline-Karten."
    },
    waypoints: {
      'hs-w1': {
        name: "Haridwar & Rishikesh Ganges-Ghats",
        description: "Heilige Pforte, an der der Ganges das Gebirge verlässt und in die Ebenen fließt.",
        tips: "Besuchen Sie die abendliche Ganga Aarti an den Stufen von Har Ki Pauri um 18:30 Uhr.",
        recommendedStopDuration: "3 Stunden"
      },
      'hs-w2': {
        name: "Flusszusammenfluss in Devprayag",
        description: "Spektakulärer Ort, an dem der türkisfarbene Bhagirathi und der Alaknanda zum Ganges werden.",
        tips: "Hervorragender Fotopunkt direkt von der Hängebrücke.",
        recommendedStopDuration: "1 Stunde"
      },
      'hs-w3': {
        name: "Alpines Heiligtum Kedarnath (3.583 m)",
        description: "Majestätischer Steintempel aus dem 8. Jahrhundert inmitten schneebedeckter Gletscherriesen.",
        tips: "Warme Thermokleidung ist auch im Hochsommer zwingend erforderlich.",
        recommendedStopDuration: "Ganztägig"
      },
      'hs-w4': {
        name: "Heiliger Schrein Badrinath",
        description: "Farbenfroher Tempel des Gottes Vishnu am tosenden Alaknanda-Gebirgsfluss.",
        tips: "Traditionelles Fußbad in den heißen Schwefelquellen von Tapt Kund vor dem Eintritt.",
        recommendedStopDuration: "4 Stunden"
      },
    }
  },
};
