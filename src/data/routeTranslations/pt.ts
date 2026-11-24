// Localized Heritage Route records for PT
import { RouteLocalizedContent } from '../../types';

export const ROUTE_TRANSLATIONS_PT: Record<string, RouteLocalizedContent> = {
  'golden-triangle': {
    name: "Circuito do Patrimônio do Triângulo Dourado",
    subtitle: "Deli • Agra • Jaipur • Amer",
    region: "Norte",
    estimatedDuration: "4 - 5 Dias",
    description: "O roteiro histórico mais icônico da Índia unindo capitais do império mogol, fortalezas nas montanhas do Rajastão e mausoléus de mármore com mapas offline.",
    offlineAudioGuideSnippet: {
      title: "Guia de Voz Offline do Triângulo Dourado",
      transcript: "Bem-vindos ao percurso offline do Triângulo Dourado. Viajando de Deli rumo a Agra pela via expressa Yamuna, aprecie as férteis planícies que abasteceram a realeza mogol."
    },
    waypoints: {
      'gt-w1': {
        name: "Nova Deli (Forte Vermelho e Qutub Minar)",
        description: "Inicie na imponente cidadela de Shah Jahan e conheça o complexo do Qutub Minar de 73m.",
        tips: "Saia até 07h30 para escapar do trânsito intenso de Deli.",
        recommendedStopDuration: "4 Horas"
      },
      'gt-w2': {
        name: "Corredor Histórico de Vrindavan",
        description: "Cidade milenar de templos às margens do Yamuna com santuários do século XVI.",
        tips: "Experimente os doces pedas tradicionais e o chá às margens do rio.",
        recommendedStopDuration: "1.5 Horas"
      },
      'gt-w3': {
        name: "Forte de Agra e Taj Mahal",
        description: "Obra-prima esculpida em mármore branco imaculado banhada pelas águas do Yamuna.",
        tips: "Mantenha o código QR do ingresso offline. Mochilas grandes proibidas.",
        recommendedStopDuration: "3.5 Horas"
      },
      'gt-w4': {
        name: "Cidade Imperial de Fatehpur Sikri",
        description: "Antiga capital de arenito vermelho de Akbar coroada pelo portal Buland Darwaza.",
        tips: "Utilize o transporte elétrico oficial a partir do estacionamento.",
        recommendedStopDuration: "2 Horas"
      },
      'gt-w5': {
        name: "Jaipur Cidade Rosa e Forte Amer",
        description: "A joia do Rajastão com o Palácio dos Ventos e o majestoso Forte Amer na colina.",
        tips: "O show de luzes e sons no Forte Amer tem início às 19h00.",
        recommendedStopDuration: "Dia Completo"
      },
    }
  },
  'chola-dynasty': {
    name: "Trilha dos Templos da Dinastia Chola",
    subtitle: "Kanchipuram • Thanjavur • Madurai",
    region: "Sul",
    estimatedDuration: "3 - 4 Dias",
    description: "Percorra o santuário sagrado de Tamil Nadu: arquitetura monumental dravidiana, gopurams suntuosos e magníficos bronzes milenares da era Chola.",
    offlineAudioGuideSnippet: {
      title: "Cânticos Sagrados e Lendas Chola",
      transcript: "Ouça a ressonância profunda do santuário interior de Brihadisvara. Erguido sem argamassa, o monólito de granito de 80 toneladas desafia o tempo há mil anos."
    },
    waypoints: {
      'cd-w1': {
        name: "Kanchipuram Cidade dos Mil Templos",
        description: "Tradicional centro de tecelagem e berço de templos de pedra como o Kailasanathar.",
        tips: "Vestimenta discreta obrigatória; retire os calçados nos portões externos.",
        recommendedStopDuration: "3 Horas"
      },
      'cd-w2': {
        name: "Gangaikonda Cholapuram",
        description: "Templo triunfal encomendado por Rajendra Chola para consagrar as águas do Ganges.",
        tips: "Ambiente bucólico e sereno ideal para uma caminhada ao meio-dia.",
        recommendedStopDuration: "2 Horas"
      },
      'cd-w3': {
        name: "Templo Brihadisvara, Thanjavur",
        description: "Grande templo vivo dos Cholas com um monólito de 80 toneladas sobre a torre de 66m.",
        tips: "Visite por volta das 17h00 para ver a torre dourada no entardecer.",
        recommendedStopDuration: "3.5 Horas"
      },
      'cd-w4': {
        name: "Templo Meenakshi Amman, Madurai",
        description: "Grandioso complexo com 14 torres gopuram adornadas com milhares de esculturas pintadas.",
        tips: "Assista à cerimônia noturna de procissão às 21h00 nos corredores interiores.",
        recommendedStopDuration: "4 Horas"
      },
    }
  },
  'deccan-sultans': {
    name: "Trilha dos Sultanatos do Decão e Arte Rupestre",
    subtitle: "Aurangabad • Ajanta • Hyderabad • Golconda",
    region: "Central",
    estimatedDuration: "4 - 5 Dias",
    description: "Pelo planalto do Decão: das famosas cavernas budistas talhadas na rocha às fortalezas colossais de Golconda e seus antigos cofres de diamantes.",
    offlineAudioGuideSnippet: {
      title: "Acústica Notável de Golconda e Lendas do Decão",
      transcript: "Bata palmas sob a abóbada do portão de Golconda: a acústica projeta o som por 1.000 metros até o palácio real no topo do monte."
    },
    waypoints: {
      'ds-w1': {
        name: "Santuário Rupestre de Ajanta",
        description: "Auge da arte budista com murais e afrescos datados de mais de 2.000 anos.",
        tips: "Leve lanterna, pois a iluminação interior das cavernas é tênue.",
        recommendedStopDuration: "4 Horas"
      },
      'ds-w2': {
        name: "Cavernas de Ellora e Templo Kailasa",
        description: "Obra colossal esculpida de cima a baixo na encosta de rocha basáltica pura.",
        tips: "Dedique tempo especial à Caverna 16 para contemplar os pilares monólitos.",
        recommendedStopDuration: "3.5 Horas"
      },
      'ds-w3': {
        name: "Fortaleza Histórica de Golconda",
        description: "Cidadela lendária pelos diamantes de Golconda e engenharia acústica militar.",
        tips: "Use calçados confortáveis para subir os 380 degraus de pedra.",
        recommendedStopDuration: "3 Horas"
      },
      'ds-w4': {
        name: "Charminar e Mercado de Laad em Hyderabad",
        description: "Monumento de 1591 com quatro imponentes arcos rodeado por feiras tradicionais.",
        tips: "Experimente o chá chai iraniano com biscoitos Osmania no café Nimrah.",
        recommendedStopDuration: "2.5 Horas"
      },
    }
  },
  'buddhist-circuit': {
    name: "Trilha Sagrada Budista e do Saber Antigo",
    subtitle: "Bodh Gaya • Nalanda • Sanchi",
    region: "Leste",
    estimatedDuration: "5 Dias",
    description: "Uma peregrinação espiritual sobre os passos do Buda e pelas ruínas da mais antiga universidade residencial internacional do mundo.",
    offlineAudioGuideSnippet: {
      title: "Cânticos de Bodh Gaya e os Sábios de Nalanda",
      transcript: "Medite sob a árvore sagrada de Bodhi onde o príncipe Siddhartha atingiu a Iluminação. O cercado de pedra foi encomendado pelo imperador Ashoka."
    },
    waypoints: {
      'bc-w1': {
        name: "Templo Mahabodhi e Árvore Bodhi, Bodh Gaya",
        description: "O solo sagrado universal onde Buda atingiu o despertar supremo.",
        tips: "Acompanhe as oferendas de lâmpadas às 06h00 nos jardins do templo.",
        recommendedStopDuration: "4 Horas"
      },
      'bc-w2': {
        name: "Ruínas da Antiga Universidade de Nalanda",
        description: "Cidadela monástica escavada onde 10.000 monges e acadêmicos estudavam filosofia.",
        tips: "Visite o Museu Arqueológico para apreciar relíquias budistas em bronze.",
        recommendedStopDuration: "3 Horas"
      },
      'bc-w3': {
        name: "Pico dos Abutres em Rajgir",
        description: "Colina sagrada onde Buda pregou o Sutra de Lótus, acessível por teleférico.",
        tips: "O teleférico funciona diariamente entre 09h00 e 17h00.",
        recommendedStopDuration: "2.5 Horas"
      },
      'bc-w4': {
        name: "Grande Estupa de Sanchi",
        description: "Estrutura de pedra mais antiga da Índia coroada por quatro portais torana esculpidos.",
        tips: "Contemple os leões do imperador Ashoka gravados no portal sul.",
        recommendedStopDuration: "3 Horas"
      },
    }
  },
  'desert-forts': {
    name: "Trilha das Fortalezas Reais do Deserto de Thar",
    subtitle: "Jaipur • Jodhpur • Jaisalmer • Bikaner",
    region: "Oeste",
    estimatedDuration: "6 - 7 Dias",
    description: "Uma travessia pelas dunas douradas do Rajastão conectando colossais fortalezas tombadas pela UNESCO e palácios de arenito dourado.",
    offlineAudioGuideSnippet: {
      title: "Canções do Deserto de Thar e Lendas de Sonar Qila",
      transcript: "Preste atenção ao vento do deserto soprando pelas janelas vazadas jali dos havelis, engenhosamente esculpidas para resfriar os aposentos."
    },
    waypoints: {
      'df-w1': {
        name: "Palácio de Jaipur e Forte Amer",
        description: "Portal do Rajastão com o Palácio dos Espelhos debruçado sobre o lago Maota.",
        tips: "Leve chapéu e água para subir as muralhas sob o sol.",
        recommendedStopDuration: "4 Horas"
      },
      'df-w2': {
        name: "Forte de Chittorgarh e Torre da Vitória",
        description: "A maior fortaleza da Ásia distribuída por 280 hectares no topo da colina.",
        tips: "Alugue um riquixá interno dadas as grandes distâncias entre palácios.",
        recommendedStopDuration: "3.5 Horas"
      },
      'df-w3': {
        name: "Cidadela de Mehrangarh em Jodhpur",
        description: "Imponente fortaleza debruçada a 125 metros acima dos telhados da Cidade Azul.",
        tips: "O circuito de tirolesa sobre as muralhas oferece vistas arrebatadoras.",
        recommendedStopDuration: "3 Horas"
      },
      'df-w4': {
        name: "Forte Dourado de Jaisalmer (Sonar Qila)",
        description: "Fortaleza viva no deserto onde 3.000 pessoas residem no interior das muralhas.",
        tips: "O pôr do sol em Cannon Point descortina as dunas do deserto de Thar.",
        recommendedStopDuration: "Dia Completo"
      },
    }
  },
  'himalayan-shrines': {
    name: "Rota de Peregrinação aos Santuários Sagrados do Himalaia",
    subtitle: "Haridwar • Kedarnath • Badrinath",
    region: "Norte",
    estimatedDuration: "6 Dias",
    description: "Jornada em grande altitude ao longo do Himalaia de Garhwal visitando templos alpinos lendários e as nascentes do sagrado Ganges.",
    offlineAudioGuideSnippet: {
      title: "Guia de Altitude e Lendas do Himalaia",
      transcript: "Você está na Terra dos Deuses (Devbhoomi). Em desfiladeiros remotos o sinal móvel desaparece; confie no seu mapa offline baixado."
    },
    waypoints: {
      'hs-w1': {
        name: "Ghats do Rio Ganges em Haridwar e Rishikesh",
        description: "Portal sagrado onde o Ganges deixa a cordilheira e adentra as planícies indianas.",
        tips: "Presencie a cerimônia de luzes Ganga Aarti em Har Ki Pauri às 18h30.",
        recommendedStopDuration: "3 Horas"
      },
      'hs-w2': {
        name: "Confluência dos Rios em Devprayag",
        description: "Ponto espetacular onde o turquesa Bhagirathi encontra o Alaknanda para formar o Ganges.",
        tips: "Excelente mirante fotográfico a partir da ponte suspensa da rodovia.",
        recommendedStopDuration: "1 Hora"
      },
      'hs-w3': {
        name: "Santuário Alpino de Kedarnath",
        description: "Imponente templo de pedra do século VIII erguido a 3.583 metros cercado de geleiras.",
        tips: "Exige roupas térmicas grossas mesmo nos meses quentes de verão.",
        recommendedStopDuration: "Dia Completo"
      },
      'hs-w4': {
        name: "Templo Sagrado de Badrinath",
        description: "Templo policromado em madeira consagrado ao Senhor Vishnu à beira do rio Alaknanda.",
        tips: "Banhe os pés nas termas naturais de Tapt Kund antes de entrar no templo.",
        recommendedStopDuration: "4 Horas"
      },
    }
  },
};
