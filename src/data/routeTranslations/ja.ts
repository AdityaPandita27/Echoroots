// Localized Heritage Route records for JA
import { RouteLocalizedContent } from '../../types';

export const ROUTE_TRANSLATIONS_JA: Record<string, RouteLocalizedContent> = {
  'golden-triangle': {
    name: "ゴールデントライアングル遺産周遊ルート",
    subtitle: "デリー • アーグラ • ジャイプル • アンベール",
    region: "北部",
    estimatedDuration: "4〜5日間",
    description: "ムガル帝国の古都、ラージプートの山城群、大理石の世界的霊廟を結ぶインド最高峰の黄金歴史回廊。完全オフライン地図と音声ガイド完備。",
    offlineAudioGuideSnippet: {
      title: "ゴールデントライアングル オフライン音声ブリーフィング",
      transcript: "ゴールデントライアングル周遊ルートへようこそ。ヤムナー高速道路をデリーからアーグラへと南下するにつれ、風景は近郊の近代都市から300年間にわたり宮廷を支えた豊かな田園地帯へと移り変わります。"
    },
    waypoints: {
      'gt-w1': {
        name: "ニューデリー（ラール・キラーとクトゥブ・ミナール）",
        description: "オールドデリーの赤い城塞からスタートし、高さ73mのクトゥブ・ミナール複合遺跡へ。",
        tips: "デリー環状道路の渋滞を避けるため午前7:30までに出発推奨。",
        recommendedStopDuration: "4時間"
      },
      'gt-w2': {
        name: "ヴリンダーヴァン聖地回廊",
        description: "ヤムナー河畔に16世紀赤砂岩寺院が立ち並ぶ由緒ある聖なる巡礼地。",
        tips: "川沿いで名物の伝統菓子ペーダーとマサラチャイをどうぞ。",
        recommendedStopDuration: "1.5時間"
      },
      'gt-w3': {
        name: "アーグラ城塞とタージ・マハル",
        description: "ヤムナー川の岸辺に輝く白大理石のムガル建築最高傑作。",
        tips: "オフラインのデジタルQRチケットをご用意ください。大型荷物持込不可。",
        recommendedStopDuration: "3.5時間"
      },
      'gt-w4': {
        name: "廃都ファテープル・シークリー",
        description: "巨大な勝利の門ブランド・ダルワーザーを誇るアクバル大帝の赤砂岩の旧都。",
        tips: "駐車場から公式電気シャトルバスをご利用ください。",
        recommendedStopDuration: "2時間"
      },
      'gt-w5': {
        name: "ピンクシティ・ジャイプルとアンベール城",
        description: "風の宮殿ハワー・マハルと山上の壮麗なアンベール城塞が迎えるラージャスターンの至宝。",
        tips: "アンベール城のライト＆サウンドショーは夜19:00開始。",
        recommendedStopDuration: "終日"
      },
    }
  },
  'chola-dynasty': {
    name: "チョーラ朝寺院巡礼トレイル",
    subtitle: "カンチプラム • タンジャーヴール • マドゥライ",
    region: "南部",
    estimatedDuration: "3〜4日間",
    description: "天を突く極彩色の塔門ゴープラム、驚異の石造建築技術、千年の時を刻むチョーラ青銅彫刻を巡る南インド・タミル寺院の聖なる回廊。",
    offlineAudioGuideSnippet: {
      title: "聖なるチョーラ寺院の賛歌と伝承",
      transcript: "ブリハディーシュワラ寺院の内陣に響く神聖な音響に耳を澄ませてください。漆喰を使わず組み上げられた頂上部80トンの巨石は千年の地震に耐え抜いてきました。"
    },
    waypoints: {
      'cd-w1': {
        name: "千寺の古都カンチプラム",
        description: "パッラヴァ朝・チョーラ朝の壮麗な石造寺院群と極上シルクで名高い聖地。",
        tips: "肌の露出を控えた服装で参拝を。外門で履物を脱ぐ必要があります。",
        recommendedStopDuration: "3時間"
      },
      'cd-w2': {
        name: "ガンガイコンダチョーラプラム",
        description: "ガンジス川の聖水を南印度へもたらした大征服を記念し建立された大寺院。",
        tips: "昼下がりの散策にふさわしい静寂な庭園に囲まれた聖域。",
        recommendedStopDuration: "2時間"
      },
      'cd-w3': {
        name: "タンジャーヴールのブリハディーシュワラ寺院",
        description: "高さ66mの主塔頂上に80トンの花崗岩一枚岩を戴く世界遺産の大チョーラ寺院。",
        tips: "夕刻17:00頃の参拝がおすすめ。夕陽に染まる黄金の花崗岩が見事です。",
        recommendedStopDuration: "3.5時間"
      },
      'cd-w4': {
        name: "マドゥライのミーナークシー寺院",
        description: "無数の神仏彫刻で彩られた14基の巨大塔門が林立する南インド最大の熱狂的寺院。",
        tips: "毎夜21:00に執り行われる神秘的な神像夜間巡行儀礼は必見です。",
        recommendedStopDuration: "4時間"
      },
    }
  },
  'deccan-sultans': {
    name: "デカン・スルタン朝と石窟寺院美術トレイル",
    subtitle: "アウランガーバード • アジャンター • ハイデラバード • ゴールコンダ",
    region: "中部",
    estimatedDuration: "4〜5日間",
    description: "世界に名だたる仏教石窟壁画とククトゥブ・シャーヒー朝の難攻不落の城塞群、ダイヤモンド交易都市を結ぶデカン高原の壮大な歴史回廊。",
    offlineAudioGuideSnippet: {
      title: "ゴールコンダ要塞の驚異の音響とデカン吟遊詩人の調べ",
      transcript: "ゴールコンダ要塞の大門アーチ真下で拍手をしてみてください。音響建築の巧みな工夫により、音は1km離れた山頂の王室楼閣まで明瞭に届きます。"
    },
    waypoints: {
      'ds-w1': {
        name: "アジャンター石窟僧院寺院群",
        description: "紀元前の精緻な岩窟開鑿建築と2000年前の鮮やかな仏教壁画（蓮華手菩薩像）の頂点。",
        tips: "壁画保護のため洞内照明が控えめなため、小型懐中電灯を持参推奨。",
        recommendedStopDuration: "4時間"
      },
      'ds-w2': {
        name: "エローラ石窟群とカイラーサ寺院",
        description: "玄武岩の巨岩を頂上から削り下ろして彫り出された世界最大の単一石彫寺院建築。",
        tips: "第16窟の圧倒的な石柱列と彫刻群の鑑賞には十分な時間を確保してください。",
        recommendedStopDuration: "3.5時間"
      },
      'ds-w3': {
        name: "ゴールコンダ要塞と音響回廊",
        description: "コーヒ・ヌール等の大ダイヤモンドを産出し、高度な音響防衛通信を備えた大城塞。",
        tips: "頂上宮殿へ続く380段の石段を登るため、歩きやすい靴でお越しください。",
        recommendedStopDuration: "3時間"
      },
      'ds-w4': {
        name: "チャール・ミナールとラード・バザール（ハイデラバード）",
        description: "1591年に建立された四つのアーチ門と、伝統的なガラス細工腕輪市が広がる旧市街。",
        tips: "チャール・ミナール正面の名店ニムラで特製イラニ・チャイとビスケットを。",
        recommendedStopDuration: "2.5時間"
      },
    }
  },
  'buddhist-circuit': {
    name: "聖なる仏教と古代学術の巡礼ルート",
    subtitle: "ブッダガヤ • ナーランダー • サーンチー",
    region: "東部",
    estimatedDuration: "5日間",
    description: "釈迦牟尼仏が悟りを開いた聖地から、世界最古の国際総合寄宿大学ナーランダーの遺構群、アショーカ王の大ストゥーパを巡る感動の巡礼道。",
    offlineAudioGuideSnippet: {
      title: "ブッダガヤの読経と古代ナーランダー大学の知恵",
      transcript: "シッダールタ王子が成道された聖なる菩提樹の木陰で静かに心を澄ませてください。樹を取り囲む石の欄楯は紀元前3世紀にアショーカ大王により奉納されたものです。"
    },
    waypoints: {
      'bc-w1': {
        name: "マハーボーディ寺院と聖菩提樹（ブッダガヤ）",
        description: "お釈迦様が金剛座で大悟徹底された世界仏教徒最大の巡礼聖地。",
        tips: "朝6:00に境内で行われる幻想的なバターランプ供養への参加が格別です。",
        recommendedStopDuration: "4時間"
      },
      'bc-w2': {
        name: "古代ナーランダー大学遺構群",
        description: "かつて1万人の学僧が集い仏教哲学や天文学を究めた壮大な赤煉瓦の学府跡。",
        tips: "出土した貴重な青銅仏像を収蔵する考古学博物館も必見です。",
        recommendedStopDuration: "3時間"
      },
      'bc-w3': {
        name: "ラージギルの霊鷲山（グリドラクータ）",
        description: "お釈迦様が法華経を説法された聖なる山頂。リフトロープウェイで登頂可能。",
        tips: "チェアリフトの運行時間は午前9:00〜午後17:00です。",
        recommendedStopDuration: "2.5時間"
      },
      'bc-w4': {
        name: "サーンチーの大ストゥーパ（第1塔）",
        description: "アショーカ王建立によるインド最古の石造建造物。四方に立つ精緻なトラナ彫刻門。",
        tips: "南門トラナのアショーカ王四頭ライオン柱頭彫刻を精査鑑賞してください。",
        recommendedStopDuration: "3時間"
      },
    }
  },
  'desert-forts': {
    name: "タール砂漠王城回廊トレイル",
    subtitle: "ジャイプル • ジョードプル • ジャイサルメール • ビーカーネール",
    region: "西部",
    estimatedDuration: "6〜7日間",
    description: "タール砂漠の黄金の砂丘に屹立する世界遺産の巨大丘陵城塞群と黄砂岩の王宮を巡る、ロマンあふれる壮大な砂漠横断ルート。",
    offlineAudioGuideSnippet: {
      title: "タール砂漠の歌声と黄金城ソナール・キラー伝説",
      transcript: "パトウォン・キ・ハヴェーリーの精緻な透かし彫り窓を吹き抜ける砂漠の風に耳を傾けてください。この石細工は日除けだけでなく、部屋に吹き込む熱風を冷やす自然空調でした。"
    },
    waypoints: {
      'df-w1': {
        name: "ジャイプル・シティパレスとアンベール城",
        description: "鏡の間シーシュ・マハルとマオタ湖が美しく調和するラージャスターンの表玄関。",
        tips: "日差しが強いため、城壁散策には帽子と飲料水をご用意ください。",
        recommendedStopDuration: "4時間"
      },
      'df-w2': {
        name: "チットールガル城塞と勝利の塔",
        description: "標高180mの丘の上に700エーカーもの広大さを誇るアジア最大級の山岳要塞。",
        tips: "城塞内の宮殿間の移動距離が長いためオートリキシャの利用が便利です。",
        recommendedStopDuration: "3.5時間"
      },
      'df-w3': {
        name: "ジョードプルのメヘラーンガル要塞",
        description: "青い街ブルーシティの街並みを見下ろす高さ125mの断崖絶壁にそびえる巨城。",
        tips: "城壁越しに街を一望するジップライン体験は大人気のアクティビティです。",
        recommendedStopDuration: "3時間"
      },
      'df-w4': {
        name: "ジャイサルメール城塞（黄金の城ソナール・キラー）",
        description: "現在も城壁内に約3000人の住民が暮らす生きた黄色砂岩の砂漠城塞。",
        tips: "キャノン・ポイントからの夕陽はタール砂漠の砂丘を一望する絶景です。",
        recommendedStopDuration: "終日"
      },
    }
  },
  'himalayan-shrines': {
    name: "ヒマラヤ聖地四寺巡礼ルート",
    subtitle: "ハリドワール • ケダルナート • バドリナート",
    region: "北部",
    estimatedDuration: "6日間",
    description: "ガルワール・ヒマラヤの峻峰を望む高山霊峰ルート。聖河の合流点から標高3,583mの氷河寺院ケダルナートまでを巡る祈りの道。",
    offlineAudioGuideSnippet: {
      title: "ヒマラヤ巡礼高山安全手引きと聖なる伝承",
      transcript: "神々の座（デーヴブーミ）を旅しています。山岳地帯の深い谷間では携帯電話の電波が届かないため、ダウンロード済みのオフライン地図をご活用ください。"
    },
    waypoints: {
      'hs-w1': {
        name: "ハリドワールとリシケシのガンガー河岸ガート",
        description: "聖なる母なるガンジス川がヒマラヤの山々を抜け北インド平原へと流れ出る聖なる門。",
        tips: "夕刻18:30にハリ・キ・パウリーで斎行されるガンガー・アールティー祈祷に参列を。",
        recommendedStopDuration: "3時間"
      },
      'hs-w2': {
        name: "デヴプラヤーグ聖河合流点",
        description: "青碧のバーギーラティー川と荒々しいアラクナンダー川が合流しガンジス川となる神秘の地。",
        tips: "幹線道路の吊り橋上から見る二色の水流の合流は絶好の撮影スポットです。",
        recommendedStopDuration: "1時間"
      },
      'hs-w3': {
        name: "ケダルナート高山寺院（標高3,583m）",
        description: "白銀のヒマラヤ峰を背に標高3,583mに鎮座する8世紀建立のシヴァ神石造大霊場。",
        tips: "夏期でも厳重な防寒具とオフライン登録証の携行が必須です。",
        recommendedStopDuration: "終日"
      },
      'hs-w4': {
        name: "バドリナート寺院（ヴィシュヌ神の聖地）",
        description: "アラクナンダー川のほとりに鮮やかな木造ファサードを誇るヒマラヤ最高峰のヴィシュヌ神殿。",
        tips: "参拝前にタプト・クンド天然硫黄温泉の足湯で身を清めるのが伝統です。",
        recommendedStopDuration: "4時間"
      },
    }
  },
};
