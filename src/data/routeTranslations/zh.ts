// Localized Heritage Route records for ZH
import { RouteLocalizedContent } from '../../types';

export const ROUTE_TRANSLATIONS_ZH: Record<string, RouteLocalizedContent> = {
  'golden-triangle': {
    name: "金三角经典文化遗产游线",
    subtitle: "德里 • 阿格拉 • 斋浦尔 • 琥珀堡",
    region: "北部",
    estimatedDuration: "4 - 5天",
    description: "连通莫卧儿帝国古都、拉杰普特巍峨山堡与纯白大理石陵墓的印度首屈一指历史走廊。含离线矢量地图与语音导览。",
    offlineAudioGuideSnippet: {
      title: "金三角离线语音旅行简报",
      transcript: "欢迎开启金三角离线之旅。沿亚穆纳高速公路驶离德里前往阿格拉，沿途饱览为莫卧儿宫廷提供三百年丰盛物产的富饶平原。"
    },
    waypoints: {
      'gt-w1': {
        name: "新德里（红堡与顾统高塔）",
        description: "从旧德里沙贾汗红砂岩城堡出发，南下探访73米高的顾统高塔遗迹群。",
        tips: "建议早晨07:30前启程以避开德里环城拥堵。",
        recommendedStopDuration: "4小时"
      },
      'gt-w2': {
        name: "温达文圣城文化走廊",
        description: "坐落于亚穆纳河畔的千年古刹圣城，矗立着十六世纪红砂岩精美神庙。",
        tips: "推荐品尝河畔正宗佩达甜点与热香料红茶。",
        recommendedStopDuration: "1.5小时"
      },
      'gt-w3': {
        name: "阿格拉红堡与泰姬陵",
        description: "屹立于亚穆纳河畔的洁白大理石莫卧儿帝国传世艺术巅峰之作。",
        tips: "请备好离线电子二维码门票，禁止携带大型双肩包入内。",
        recommendedStopDuration: "3.5小时"
      },
      'gt-w4': {
        name: "法塔赫布尔西格里废都城堡",
        description: "阿克巴大帝所建的红砂岩壮丽皇都，以高达54米的胜利之门闻名。",
        tips: "请在停车场乘坐官方环保电瓶摆渡车。",
        recommendedStopDuration: "2小时"
      },
      'gt-w5': {
        name: "粉红之城斋浦尔与琥珀堡",
        description: "风之宫殿与高耸于山巅的琥珀堡相映生辉，展现拉贾斯坦王室绝代风华。",
        tips: "琥珀堡声光秀于每晚19:00准时上演。",
        recommendedStopDuration: "全天"
      },
    }
  },
  'chola-dynasty': {
    name: "朱罗王朝神庙巡礼路线",
    subtitle: "康契普拉姆 • 坦焦尔 • 马杜赖",
    region: "南部",
    estimatedDuration: "3 - 4天",
    description: "穿行于泰米尔纳德邦神圣神庙带，领略达罗毗荼古代石雕工程、直冲云霄的彩色塔门以及千年朱罗青铜绝品。",
    offlineAudioGuideSnippet: {
      title: "朱罗圣庙梵音与千年传奇",
      transcript: "聆听布里哈迪斯瓦拉大庙内殿庄严的声学共鸣。整座重达80吨的花岗岩塔顶巨石未用任何灰浆黏合，历经千年地震依然巍然挺立。"
    },
    waypoints: {
      'cd-w1': {
        name: "千庙圣城康契普拉姆",
        description: "以凯拉萨纳特神庙等帕拉瓦和朱罗时期石雕神庙群与顶级手工丝绸闻名。",
        tips: "衣着须端庄得体；进入外侧庙门前请脱鞋脱袜。",
        recommendedStopDuration: "3小时"
      },
      'cd-w2': {
        name: "恒河之水朱罗城大庙",
        description: "拉真陀罗·朱罗大帝为纪念远征引回恒河圣水而建造的辉煌胜利神庙。",
        tips: "绿意葱茏的清幽花园环境，极适宜午后漫步探访。",
        recommendedStopDuration: "2小时"
      },
      'cd-w3': {
        name: "坦焦尔布里哈迪斯瓦拉大庙",
        description: "宏伟的朱罗活态神庙，66米高的主塔顶矗立着80吨重的花岗岩整石巨刹。",
        tips: "推荐下午17:00造访，夕阳余晖下整座石塔金光璀璨。",
        recommendedStopDuration: "3.5小时"
      },
      'cd-w4': {
        name: "马杜赖米纳克希神庙",
        description: "包含14座饰有数千尊彩色诸神雕像的高耸塔门，为南印度香火最旺的城市神庙。",
        tips: "晚间21:00可在内殿回廊瞻仰古老庄严的夜巡抬轿仪式。",
        recommendedStopDuration: "4小时"
      },
    }
  },
  'deccan-sultans': {
    name: "德干苏丹国与石窟艺术巡礼",
    subtitle: "奥兰加巴德 • 阿旃陀 • 海得拉巴 • 戈尔康达",
    region: "中部",
    estimatedDuration: "4 - 5天",
    description: "纵览德干高原：从享誉世界的阿旃陀佛教崖壁壁画，到库特卜·沙希王朝坚不可摧的戈尔康达古堡与古代钻石之都。",
    offlineAudioGuideSnippet: {
      title: "戈尔康达声学古堡回音与德干传奇",
      transcript: "站在戈尔康达城堡主门圆顶正下方击掌，巧妙的声学共振设计能将声波清晰传送至千米之遥的山顶王室行宫。"
    },
    waypoints: {
      'ds-w1': {
        name: "阿旃陀千年石窟圣境",
        description: "古印度佛教壁画艺术至高巅峰，完整保存两千年前的华丽湿壁画。",
        tips: "为保护古壁画洞内光线幽暗，建议自备小型弱光手电筒。",
        recommendedStopDuration: "4小时"
      },
      'ds-w2': {
        name: "埃洛拉石窟群与凯拉萨神庙",
        description: "整座神庙直接在一整块玄武岩山体上自上而下开凿雕成的石雕工程奇迹。",
        tips: "请留出充裕时间在第16窟品味整石雕出的巨型石柱。",
        recommendedStopDuration: "3.5小时"
      },
      'ds-w3': {
        name: "戈尔康达古城堡与声学回音拱门",
        description: "名震全球的古代钻石集散重镇，以神奇的声学防御报警系统闻名于世。",
        tips: "攀登380级石阶前往山顶观景宫殿，请穿着舒适徒步运动鞋。",
        recommendedStopDuration: "3小时"
      },
      'ds-w4': {
        name: "海得拉巴查米纳门与拉德传统集市",
        description: "建于1591年的四塔四拱标志性建筑，四周环绕着传统的彩色手工漆镯集市。",
        tips: "在查米纳门旁的尼姆拉老茶馆点一杯正宗伊朗奶茶配咸甜奥斯马尼亚饼干。",
        recommendedStopDuration: "2.5小时"
      },
    }
  },
  'buddhist-circuit': {
    name: "神圣佛教圣地与古代学术巡礼",
    subtitle: "菩提迦耶 • 那烂陀 • 桑吉",
    region: "东部",
    estimatedDuration: "5天",
    description: "追随释迦牟尼佛成道足迹，探访古代世界首屈一指的那烂陀大学红砖遗址与桑吉阿育王大佛塔的神圣巡礼。",
    offlineAudioGuideSnippet: {
      title: "菩提迦耶诵经梵刹与那烂陀大学传奇",
      transcript: "静坐于悉达多王子证得无上正等正觉的菩提圣树下。环绕圣树的精美石围栏由阿育王于公元前三世纪督造。"
    },
    waypoints: {
      'bc-w1': {
        name: "菩提迦耶正觉大塔与菩提圣树",
        description: "释迦牟尼佛在金刚座菩提树下大彻大悟的世界佛教最高圣地。",
        tips: "清晨06:00可参与大塔院内的酥油酥灯祈福供养仪式。",
        recommendedStopDuration: "4小时"
      },
      'bc-w2': {
        name: "那烂陀古代大学遗址群",
        description: "曾有万名学僧研习因明与哲学的红砖僧院遗址，为古代国际学术中心。",
        tips: "推荐参访隔壁的考古博物馆，观赏精美唐代遗珍风格青铜佛像。",
        recommendedStopDuration: "3小时"
      },
      'bc-w3': {
        name: "王舍城灵鹫山（说法台）",
        description: "世尊宣讲《妙法莲华经》之道场圣山，可乘高空缆车轻松登顶。",
        tips: "单人观光索道缆车运营时间为每日09:00至17:00。",
        recommendedStopDuration: "2.5小时"
      },
      'bc-w4': {
        name: "桑吉大佛塔（阿育王第一塔）",
        description: "阿育王敕建的印度现存最古老石构建筑，矗立着雕满佛传故事的四大牌坊。",
        tips: "特别留意南侧托拉那石门上精雕细琢的阿育王四头雄狮柱头图案。",
        recommendedStopDuration: "3小时"
      },
    }
  },
  'desert-forts': {
    name: "塔尔沙漠皇家要塞巡礼",
    subtitle: "斋浦尔 • 焦特布尔 • 斋沙默尔 • 比卡内尔",
    region: "西部",
    estimatedDuration: "6 - 7天",
    description: "穿越拉贾斯坦起伏的金色沙丘，连接联合国教科文组织世界遗产山地要塞群与金色砂岩王宫古城的难忘探险之路。",
    offlineAudioGuideSnippet: {
      title: "塔尔沙漠长歌与金色城堡传奇",
      transcript: "聆听大漠长风掠过帕特旺哈维利府邸镂空石雕花窗的声响。繁复的石雕窗花不仅遮阳，更能在热风吹入内庭前巧妙降温。"
    },
    waypoints: {
      'df-w1': {
        name: "斋浦尔城市宫殿与琥珀堡",
        description: "拥有镜宫与毛塔湖迷人景色的拉贾斯坦皇家大门。",
        tips: "登临城堡高处城墙请佩戴遮阳帽并随身携带饮用水。",
        recommendedStopDuration: "4小时"
      },
      'df-w2': {
        name: "奇托尔加尔城堡与胜利之塔",
        description: "雄踞于180米高丘陵上、占地近700英亩的亚洲规模最大古堡建筑群。",
        tips: "堡内建筑之间跨度极大，建议在城堡入口处雇乘机动三轮车游览。",
        recommendedStopDuration: "3.5小时"
      },
      'df-w3': {
        name: "焦特布尔梅兰加尔城堡",
        description: "巍然耸立于125米绝壁之上、俯瞰整座著名蓝色之城的宏伟山巅要塞。",
        tips: "横跨城堡古老城堞的滑索飞行体验可饱览壮丽鸟瞰全景。",
        recommendedStopDuration: "3小时"
      },
      'df-w4': {
        name: "斋沙默尔金色古堡（索纳尔城堡）",
        description: "以黄色砂岩砌就、城垣内部至今仍有3000名居民繁衍生息的活态沙漠要塞。",
        tips: "在炮台角迎候夕阳，能将整片塔尔沙漠连绵起伏的金辉沙丘尽收眼底。",
        recommendedStopDuration: "全天"
      },
    }
  },
  'himalayan-shrines': {
    name: "喜马拉雅神圣殿堂朝圣之路",
    subtitle: "哈里德瓦尔 • 凯达尔纳特 • 巴德里纳特",
    region: "北部",
    estimatedDuration: "6天",
    description: "沿加瓦尔喜马拉雅高海拔山路前行，探访掩映于壮丽雪峰之下的千年高山古刹与恒河圣水发源汇流之境。",
    offlineAudioGuideSnippet: {
      title: "喜马拉雅朝圣高海拔安全指南与神话",
      transcript: "您正在神灵之境（德夫布米）旅行。深山峡谷手机信号常会中断，请依循已下载的离线地图线路，并备妥紧急联络电话。"
    },
    waypoints: {
      'hs-w1': {
        name: "哈里德瓦尔与里希开虚恒河河阶",
        description: "恒河走出喜马拉雅崇山峻岭、奔入北印度平原的神圣门户城镇。",
        tips: "参加每晚18:30在哈尔基鲍里河阶举行的盛大恒河祈祷夜祭。",
        recommendedStopDuration: "3小时"
      },
      'hs-w2': {
        name: "德夫普拉亚格双河圣汇合处",
        description: "翡翠绿色的帕吉勒提河与奔腾的阿勒格嫩达河交汇汇成恒河的壮观天险。",
        tips: "从公路线上的悬索吊桥俯瞰拍摄两河双色交融的绝佳机位。",
        recommendedStopDuration: "1小时"
      },
      'hs-w3': {
        name: "凯达尔纳特高山雪峰神庙（海拔3583米）",
        description: "屹立于雪山冰川环抱中、海拔3583米处建于八世纪的宏伟石雕湿婆古庙。",
        tips: "即便盛夏前往也须备妥专业保暖防风衣物及离线通行许可凭证。",
        recommendedStopDuration: "全天"
      },
      'hs-w4': {
        name: "巴德里纳特毗湿奴金色圣殿",
        description: "依偎在阿勒格嫩达河畔、饰有华丽彩绘木构门面的毗湿奴最高圣殿。",
        tips: "参拜神庙前可先在塔普特昆德天然硫磺地热温泉泡足祈福。",
        recommendedStopDuration: "4小时"
      },
    }
  },
};
