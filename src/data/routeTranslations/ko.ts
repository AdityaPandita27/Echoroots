// Localized Heritage Route records for KO
import { RouteLocalizedContent } from '../../types';

export const ROUTE_TRANSLATIONS_KO: Record<string, RouteLocalizedContent> = {
  'golden-triangle': {
    name: "골든 트라이앵글 헤리티지 서킷",
    subtitle: "델리 • 아그라 • 자이푸르 • 아메르",
    region: "북부",
    estimatedDuration: "4 - 5일",
    description: "무굴 제국의 황도, 라지푸트 산성, 순백의 대리석 영묘를 잇는 인도 최고의 황금빛 역사 회랑. 오프라인 벡터 지도 및 음성 가이드 제공.",
    offlineAudioGuideSnippet: {
      title: "골든 트라이앵글 오프라인 음성 브리핑",
      transcript: "골든 트라이앵글 오프라인 여행에 오신 것을 환영합니다. 야무나 고속도로를 따라 델리를 벗어나 아그라로 향하며 300년간 무굴 왕실을 먹여 살린 비옥한 평원을 감상하세요."
    },
    waypoints: {
      'gt-w1': {
        name: "뉴델리 (붉은 요새 & 쿠틉 미나르)",
        description: "올드델리의 웅장한 붉은 사암 요새에서 시작하여 73m 높이의 쿠틉 미나르 유적지로 이동합니다.",
        tips: "델리 순환도로 정체를 피하려면 오전 7시 30분 이전에 출발하세요.",
        recommendedStopDuration: "4시간"
      },
      'gt-w2': {
        name: "브린다반 성지 역사 회랑",
        description: "야무나 강변을 따라 16세기 붉은 사암 사원들이 늘어선 유서 깊은 성지 마을.",
        tips: "강변의 명물 전통 스위트 페다와 마살라 차를 즐겨보세요.",
        recommendedStopDuration: "1.5시간"
      },
      'gt-w3': {
        name: "아그라 요새 & 타지마할",
        description: "야무나 강가에 자리 잡은 순백의 대리석 무굴 건축 세계 최고 걸작.",
        tips: "다운로드한 오프라인 QR 티켓을 소지하세요. 대형 가방 반입 불가.",
        recommendedStopDuration: "3.5시간"
      },
      'gt-w4': {
        name: "파테푸르 시크리 황실 고도",
        description: "거대한 불란드 다르와자 문을 품은 악바르 대제의 붉은 사암 옛 수도.",
        tips: "주차장에서 공식 전기 셔틀버스를 이용하세요.",
        recommendedStopDuration: "2시간"
      },
      'gt-w5': {
        name: "자이푸르 핑크시티 & 아메르 요새",
        description: "바람의 궁전 하와 마할과 산 정상의 아메르 요새가 맞이하는 라자스탄의 관문.",
        tips: "아메르 요새 빛과 소리의 쇼는 저녁 7시에 시작합니다.",
        recommendedStopDuration: "전일"
      },
    }
  },
  'chola-dynasty': {
    name: "촐라 왕조 사원 순례 트레일",
    subtitle: "칸치푸람 • 탄자부르 • 마두라이",
    region: "남부",
    estimatedDuration: "3 - 4일",
    description: "타밀나두의 신성한 힌두 사원 지대를 탐방하며 드라비다 석조 공학의 정수, 하늘을 찌르는 고푸람, 1000년 역사의 촐라 청동 예술을 만납니다.",
    offlineAudioGuideSnippet: {
      title: "신성한 촐라 사원 찬가와 전설",
      transcript: "브리하디스와라 사원 내진의 깊은 음향 공명을 들어보세요. 회반죽 없이 짜맞춘 80톤의 화강암 탑꼭대기 석조는 1000년의 지진을 견뎌냈습니다."
    },
    waypoints: {
      'cd-w1': {
        name: "천 개 사원의 도시 칸치푸람",
        description: "카일라사나타르 등 팔라바와 촐라 왕조의 석조 사원과 최고급 실크로 유명한 고도.",
        tips: "단정한 옷차림 필수; 사원 외곽 문에서 신발을 벗어야 합니다.",
        recommendedStopDuration: "3시간"
      },
      'cd-w2': {
        name: "강가이콘다 촐라푸람",
        description: "라젠드라 촐라 왕이 성스러운 갠지스강의 물을 남인도로 가져온 승리를 기념하여 지은 대사원.",
        tips: "한낮에 고요하게 산책하기에 완벽한 평화로운 정원 환경.",
        recommendedStopDuration: "2시간"
      },
      'cd-w3': {
        name: "탄자부르 브리하디스와라 사원",
        description: "66m 높이 탑문 정상에 80톤 화강암 단일석을 얹은 위대한 촐라 제국의 걸작 사원.",
        tips: "오후 5시경 방문하여 석양에 붉은 황금빛으로 물드는 화강암 탑을 감상하세요.",
        recommendedStopDuration: "3.5시간"
      },
      'cd-w4': {
        name: "마두라이 미낙시 암만 사원",
        description: "수천 점의 화려한 채색 신상 조각으로 뒤덮인 14개의 거대한 고푸람 탑문을 품은 복합 사원.",
        tips: "사원 내부 통로에서 밤 9시에 펼쳐지는 신성한 야간 행렬 의식을 참관하세요.",
        recommendedStopDuration: "4시간"
      },
    }
  },
  'deccan-sultans': {
    name: "데칸 술탄국과 석굴 사원 예술 트레일",
    subtitle: "아우랑가바드 • 아잔타 • 하이데라바드 • 골콘다",
    region: "중부",
    estimatedDuration: "4 - 5일",
    description: "데칸고원을 가로지르며 유네스코 세계유산 아잔타 석굴의 정교한 불교 벽화부터 쿠트브 샤히 왕조의 골콘다 대성채까지 탐방합니다.",
    offlineAudioGuideSnippet: {
      title: "골콘다 요새의 경이로운 음향과 데칸의 서사시",
      transcript: "골콘다 요새 정문 아치 바로 아래에서 손뼉을 쳐보세요. 정교한 음향 설계로 1km 위 언덕 꼭대기 왕실 정자까지 소리가 또렷이 전달됩니다."
    },
    waypoints: {
      'ds-w1': {
        name: "아잔타 석굴 사원군",
        description: "2000년 전의 생생한 벽화(연화수보살도)를 간직한 고대 불교 석굴 건축의 정점.",
        tips: "벽화 보호를 위해 내부 조명이 어두우므로 소형 손전등을 지참하세요.",
        recommendedStopDuration: "4시간"
      },
      'ds-w2': {
        name: "엘로라 석굴군과 카일라사 사원",
        description: "거대한 현무암 암벽 하나를 위에서부터 아래로 깎아내어 조각한 인류 건축의 기적.",
        tips: "16번 굴 카일라사 사원의 단일석 드라비다 기둥들을 자세히 살펴보세요.",
        recommendedStopDuration: "3.5시간"
      },
      'ds-w3': {
        name: "골콘다 요새와 음향 회랑",
        description: "코이누르 다이아몬드의 보고이자 음향 조기경보 시스템으로 무장한 난공불락의 요새.",
        tips: "정상 정자까지 이어지는 380개의 돌계단을 오르려면 편한 신발을 착용하세요.",
        recommendedStopDuration: "3시간"
      },
      'ds-w4': {
        name: "차르미나르 & 라드 바자르 (하이데라바드)",
        description: "1591년에 세워진 네 개의 아치 기념탑과 유서 깊은 전통 팔찌 시장.",
        tips: "차르미나르 맞은편 님라 카페에서 오스마니아 비스킷을 곁들인 이라니 차를 맛보세요.",
        recommendedStopDuration: "2.5시간"
      },
    }
  },
  'buddhist-circuit': {
    name: "신성한 불교 성지와 고대 학문 순례길",
    subtitle: "보드가야 • 날란다 • 산치",
    region: "동부",
    estimatedDuration: "5일",
    description: "싯다르타 부처의 깨달음의 발자취와 세계 최초의 기숙형 국제 대학인 날란다의 붉은 벽돌 유적을 잇는 깊은 영성의 순례길.",
    offlineAudioGuideSnippet: {
      title: "보드가야의 독경 소리와 날란다의 지혜",
      transcript: "싯다르타 태자가 깨달음을 얻은 신성한 보리수 그늘 아래 고요히 앉아보세요. 보리수를 감싼 석조 난간은 기원전 3세기 아소카 대왕이 봉헌한 것입니다."
    },
    waypoints: {
      'bc-w1': {
        name: "마하보디 사원과 성스러운 보리수 (보드가야)",
        description: "부처가 보리수 아래 금강좌에서 위없는 깨달음을 성취한 불교 최고 성지.",
        tips: "새벽 6시에 경내에서 열리는 버터 램프 공양에 참여해보세요.",
        recommendedStopDuration: "4시간"
      },
      'bc-w2': {
        name: "날란다 마하비하라 고대 대학교 유적",
        description: "1만 명의 학승이 불교 철학과 천문학을 공부하던 고대 세계 최대의 학문 사원터.",
        tips: "인근 고고학 박물관을 방문해 발굴된 귀중한 청동 불상을 감상하세요.",
        recommendedStopDuration: "3시간"
      },
      'bc-w3': {
        name: "라지기르 영축산 (독수리 봉우리)",
        description: "부처가 묘법연화경을 설파하신 성산으로 체어리프트 케이블카로 오를 수 있습니다.",
        tips: "리프트 운행 시간은 오전 9시부터 오후 5시까지입니다.",
        recommendedStopDuration: "2.5시간"
      },
      'bc-w4': {
        name: "산치 대탑 (제1스투파)",
        description: "아소카 대왕이 건립한 인도에서 가장 오래된 석조 건축물과 정교한 사방 조각문 토라나.",
        tips: "아소카 사자상 부조를 보기 위해 남쪽 토라나 조각을 자세히 살펴보세요.",
        recommendedStopDuration: "3시간"
      },
    }
  },
  'desert-forts': {
    name: "타르 사막 왕실 요새 트레일",
    subtitle: "자이푸르 • 조드푸르 • 자이살메르 • 비카네르",
    region: "서부",
    estimatedDuration: "6 - 7일",
    description: "라자스탄의 황금빛 사막 모래 언덕을 가로지르며 유네스코 세계유산 산악 요새들과 황색 사암 왕궁들을 잇는 잊지 못할 사막 대장정.",
    offlineAudioGuideSnippet: {
      title: "타르 사막의 노래와 소나르 킬라 전설",
      transcript: "파트원 키 하벨리의 정교한 돌 조각 창살을 스치는 사막의 바람 소리를 들어보세요. 섬세한 격자창은 그늘을 만들 뿐 아니라 실내로 들어오는 사막의 열풍을 식혀주었습니다."
    },
    waypoints: {
      'df-w1': {
        name: "자이푸르 시티 팰리스 & 아메르 요새",
        description: "거울의 방 시시 마할과 마오타 호수를 품은 라자스탄의 관문 요새.",
        tips: "성벽을 오를 때를 대비해 모자와 식수를 지참하세요.",
        recommendedStopDuration: "4시간"
      },
      'df-w2': {
        name: "치토르가르 요새 & 승리의 탑",
        description: "180m 언덕 위 700에이커에 걸쳐 펼쳐진 아시아 최대 규모의 웅장한 요새.",
        tips: "궁전 간 거리가 매우 넓으므로 요새 내부에서 오토릭샤를 이용하세요.",
        recommendedStopDuration: "3.5시간"
      },
      'df-w3': {
        name: "조드푸르 메헤랑가르 성채",
        description: "유명한 푸른 도시 블루시티 위 125m 절벽에 우뚝 솟은 난공불락의 요새.",
        tips: "성벽을 가로지르는 짚라인 투어는 압도적인 파노라마 전망을 선사합니다.",
        recommendedStopDuration: "3시간"
      },
      'df-w4': {
        name: "자이살메르 황금 요새 (소나르 킬라)",
        description: "성벽 내부에 3,000명의 주민이 실제로 거주하는 살아 숨 쉬는 황색 사암 사막 성채.",
        tips: "캐넌 포인트에서 맞이하는 일몰은 타르 사막의 광활한 모래 언덕을 황금빛으로 물들입니다.",
        recommendedStopDuration: "전일"
      },
    }
  },
  'himalayan-shrines': {
    name: "히말라야 성지 순례길",
    subtitle: "하리드와르 • 케다르나트 • 바드리나트",
    region: "북부",
    estimatedDuration: "6일",
    description: "가르왈 히말라야 설산의 고지대 도로를 따라 천년 고찰과 성스러운 강들의 합류점을 탐방하는 거룩한 순례 여정.",
    offlineAudioGuideSnippet: {
      title: "히말라야 순례 고산 가이드 및 전설",
      transcript: "신들의 거처(데브부미)를 여행 중입니다. 험준한 산악 계곡에서는 이동통신이 끊기므로 기기에 저장된 오프라인 지도를 신뢰하고 응급 연락처를 확인하세요."
    },
    waypoints: {
      'hs-w1': {
        name: "하리드와르 & 리시케시 갠지스강 가트",
        description: "성스러운 갠지스강이 험준한 산악을 벗어나 북인도 대평원으로 흘러드는 성스러운 관문.",
        tips: "저녁 6시 30분 하르 키 파우리에서 열리는 웅장한 강가 아르티에 참석하세요.",
        recommendedStopDuration: "3시간"
      },
      'hs-w2': {
        name: "데브프라야그 성스러운 두 강 합류점",
        description: "청록색 바기라티강과 알라크난다강이 하나로 만나 비로소 갠지스강이 되는 장관.",
        tips: "고속도로 현수교 위에서 내려다보는 기념사진 명소.",
        recommendedStopDuration: "1시간"
      },
      'hs-w3': {
        name: "케다르나트 고산 시바 사원 (해발 3,583m)",
        description: "만년설산으로 둘러싸인 해발 3,583m에 우뚝 솟은 8세기 시바신 석조 성지 사원.",
        tips: "한여름에도 기온이 급강하하므로 두꺼운 방한복과 오프라인 등록증이 필수입니다.",
        recommendedStopDuration: "전일"
      },
      'hs-w4': {
        name: "바드리나트 비슈누 사원",
        description: "알라크난다 강변에 자리 잡은 다채로운 목조 채색 파사드를 자랑하는 비슈누 신전.",
        tips: "사원 입장 전 타프트 쿤드 천연 온천 유황수에 발을 담그고 피로를 풀어보세요.",
        recommendedStopDuration: "4시간"
      },
    }
  },
};
