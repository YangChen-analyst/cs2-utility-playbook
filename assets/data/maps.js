// CS2 天梯手册 · 静态地图与道具数据（assets/data/maps.js）
// 使用传统 <script src> 加载，保持 file:// 双击离线与 GitHub Pages 零构建一致体验。

const STATS_CAPTURED_AT = '2026-12-22';

const MAPS = [
  {
"slug": "ancient",
"zh": "远古遗迹",
"en": "Ancient",
"priority": "S",
"roleSummary": "全位置覆盖：中路 / 黑屋 / B 坡 / 甜甜圈 / A 区",
"allZones": [
  "中路",
  "黑屋",
  "B坡",
  "甜甜圈",
  "A区"
],
"defaultMyZones": {
  "t": [
    "中路",
    "黑屋"
  ],
  "ct": [
    "中路",
    "B坡",
    "甜甜圈",
    "A区"
  ]
},
"icon": "assets/icons/ancient.png",
"radar": "assets/radars/ancient.svg",
"nadesHub": "https://nades.ai/zh/ancient/sheets",
"setposHub": "https://setpos.gg/zh/ancient/cheat-sheet",
"utilities": [
  {
    "id": "ancient-red-room",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "T出生点",
    "zh": "中路红屋快烟",
    "shortLabel": "红屋",
    "en": "Red Room Insta",
    "proCount": 3810,
    "statsSource": "nades.ai",
    "note": "T 方高频基础烟，1-5 全身位覆盖，开局直封 CT 抢中路通道。",
    "spawns": [
      1,
      2,
      3,
      4,
      5
    ],
    "tech": "W跳投 / 蹲走W跳投",
    "land": {
      "x": 0.4802,
      "y": 0.3784
    },
    "nadesImg": "assets/nades/ancient__red-room-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/ancient/sheets/red-room-insta-smokes-t",
    "setposImg": "assets/setpos/ancient__red-room.jpg",
    "setposPage": "https://setpos.gg/zh/ancient/cheat-sheet/red-room"
  },
  {
    "id": "ancient-elbow",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "CT出生点",
    "zh": "中路拐角快烟",
    "shortLabel": "拐角",
    "en": "Elbow Insta",
    "proCount": 3035,
    "statsSource": "nades.ai",
    "note": "CT 反抢中路核心烟！遮挡 T 进中路跳台拐角，配合火雷直接控中。",
    "spawns": [
      2,
      3,
      4,
      5
    ],
    "tech": "静步跳投",
    "land": {
      "x": 0.3643,
      "y": 0.5822
    },
    "nadesImg": "assets/nades/ancient__elbow-insta-smokes-ct.webp",
    "nadesPage": "https://nades.ai/zh/ancient/sheets/elbow-insta-smokes-ct",
    "setposImg": "assets/setpos/ancient__elbow.jpg",
    "setposPage": "https://setpos.gg/zh/ancient/cheat-sheet/elbow"
  },
  {
    "id": "ancient-b-doors",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "B坡"
    ],
    "fromZone": "CT出生点",
    "zh": "B 门快烟",
    "shortLabel": "B门",
    "en": "B Doors Insta",
    "proCount": 1258,
    "statsSource": "nades.ai",
    "note": "CT 1-5 全身位常用！开局遮挡 B 门，阻止 T 提速抢黑屋与 B 坡。",
    "spawns": [
      1,
      2,
      3,
      4,
      5
    ],
    "tech": "跑动W跳投",
    "land": {
      "x": 0.7863,
      "y": 0.6098
    },
    "nadesImg": "assets/nades/ancient__b-doors-insta-smokes-ct.webp",
    "nadesPage": "https://nades.ai/zh/ancient/sheets/b-doors-insta-smokes-ct",
    "setposImg": "assets/setpos/ancient__b-doors.jpg",
    "setposPage": "https://setpos.gg/zh/ancient/cheat-sheet/b-doors"
  },
  {
    "id": "ancient-elbow-redroom-smoke-ct",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "中路"
    ],
    "fromZone": "红屋",
    "zh": "CT 红屋常规补拐角烟（纯左键 · 不挑身位）",
    "shortLabel": "红屋拐角烟",
    "en": "CT Elbow Smoke (Red Room)",
    "proCount": 81,
    "statsSource": "nades.ai",
    "note": "红屋门框左侧蜡烛旁纯原地左键补封拐角（81× 职业投掷），不挑出生位且与红屋反清拐角闪完全同站位。",
    "tech": "原地左键",
    "land": {
      "x": 0.365,
      "y": 0.582
    },
    "nadesImg": "assets/nades/ancient__elbow-redroom-smoke-ct.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/smoke/elbow-from-red-room"
  },
  {
    "id": "ancient-flash-elbow-redroom-ct",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "红屋",
    "zh": "CT 红屋反清拐角 / 中路闪（纯左键直扔）",
    "shortLabel": "红屋反清闪",
    "en": "CT Elbow Pop-Flash (Red Room)",
    "proCount": 1287,
    "statsSource": "nades.ai",
    "note": "遗迹 CT 中路最高频单点反清闪（1,287× 职业投掷，占 CT 回合 6.3% · 14% 致盲击杀），与红屋补拐角烟完全同站位。",
    "flashMeta": {
      "solo": "辅助 + 单人反清",
      "timing": "听见拐角脚步或准备配合甜甜圈反抢中路时",
      "followUp": "闪爆瞬间配合甜甜圈/红屋队友同步拉出清拐角"
    },
    "tech": "原地左键",
    "land": {
      "x": 0.415,
      "y": 0.555
    },
    "nadesImg": "assets/nades/ancient__flash-elbow-redroom-ct.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/flash/elbow-from-red-room-ct"
  },
  {
    "id": "ancient-he-redroom-break-ct",
    "type": "he",
    "subType": "炸烟雷",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路",
      "甜甜圈"
    ],
    "fromZone": "连接/甜甜圈",
    "zh": "CT 连接 / 甜甜圈炸红屋快烟手雷",
    "shortLabel": "炸红屋烟雷",
    "en": "CT Red Room Smoke Break HE (Connector)",
    "proCount": 349,
    "statsSource": "nades.ai",
    "note": "T 开局封红屋快烟后，CT 连接/甜甜圈位左右键跳投瞬间炸散烟雾（349× 职业投掷），反打中路推进。",
    "tech": "左右键跳投",
    "land": {
      "x": 0.48,
      "y": 0.38
    },
    "nadesImg": "assets/nades/ancient__he-redroom-break-ct.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/he/red-room-break-from-connector"
  },
  {
    "id": "ancient-he-topmid-elbow-t",
    "type": "he",
    "subType": "消耗雷",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "T拐角",
    "zh": "T 拐角炸红屋前 / 中路开局消耗雷",
    "shortLabel": "中路消耗雷",
    "en": "T Top Mid HE (Elbow)",
    "proCount": 4752,
    "statsSource": "nades.ai",
    "note": "遗迹 T 方控中高频消耗雷（4,752× 职业投掷，占 T 回合 18%），开局惩罚红屋前压中路 CT。",
    "tech": "原地跳投",
    "land": {
      "x": 0.475,
      "y": 0.435
    },
    "nadesImg": "assets/nades/ancient__he-topmid-elbow-t.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/he/top-mid-from-elbow"
  },
  {
    "id": "ancient-b-short-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B坡",
      "黑屋"
    ],
    "fromZone": "B门",
    "zh": "T 打 B 核心烟：B 小 / B Short 烟",
    "shortLabel": "B小烟",
    "en": "B Short Smoke (B Doors)",
    "proCount": 2460,
    "statsSource": "nades.ai",
    "note": "遗迹打 B 高频基础烟，B 门贴墙原地左键直扔遮挡 B 小柱后（2,460× 职业投掷，占 T 回合 10%），超大高清放大瞄点 + 投法高亮。",
    "tech": "原地左键",
    "land": {
      "x": 0.705,
      "y": 0.315
    },
    "nadesImg": "assets/nades/ancient__b-short-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/smoke/b-short-from-b-doors-t"
  },
  {
    "id": "ancient-b-long-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B坡",
      "黑屋"
    ],
    "fromZone": "B外",
    "zh": "T 打 B 核心烟：B 长 / B Long 烟",
    "shortLabel": "B长烟",
    "en": "B Long Smoke (Outside B)",
    "proCount": 1437,
    "statsSource": "nades.ai",
    "note": "B 外墙角原地跳投遮挡 B 长廊（1,437× 职业投掷），配合 B 小烟轻松遮挡 B 包回防视野。",
    "tech": "原地跳投",
    "land": {
      "x": 0.835,
      "y": 0.315
    },
    "nadesImg": "assets/nades/ancient__b-long-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/smoke/b-long-from-outside-b"
  },
  {
    "id": "ancient-a-ct-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A区"
    ],
    "fromZone": "T台阶",
    "zh": "T 打 A 核心烟：A 警家 CT 烟",
    "shortLabel": "A警家烟",
    "en": "A CT Smoke (T Steps)",
    "proCount": 238,
    "statsSource": "nades.ai",
    "note": "遗迹打 A 高频基础烟，T 台阶近点原地跳投遮挡 A 警家（3月 A CT 合计 973×），超大高清放大瞄点 + 投法高亮。",
    "tech": "原地跳投",
    "land": {
      "x": 0.365,
      "y": 0.24
    },
    "nadesImg": "assets/nades/ancient__a-ct-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/smokes/a-ct"
  },
  {
    "id": "ancient-a-donut-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A区",
      "甜甜圈"
    ],
    "fromZone": "A外",
    "zh": "T 打 A 核心烟：A 外封深甜甜圈烟（纯蹲下跳投）",
    "shortLabel": "A外甜甜圈烟",
    "en": "Deep Donut Smoke (Outside A)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "A 外固定点纯蹲下跳投免 W 跑（占回合 1.1% · 同落点 Top 23%），打 A 爆弹切断甜甜圈协防。",
    "tech": "蹲下跳投",
    "land": {
      "x": 0.31,
      "y": 0.355
    },
    "nadesImg": "assets/nades/ancient__a-donut-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/smoke/deep-donut-from-outside-a"
  },
  {
    "id": "ancient-mid-flashes-t",
    "type": "flash",
    "subType": "自助闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "T中路石牌",
    "zh": "T 中路石牌控图闪（原地左键）",
    "shortLabel": "中路闪",
    "en": "Mid Flash from T Mid (T)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "T 中路 A/B 牌石墙角原地左键直扔，越过木梁爆闪压制红屋与拐角架枪。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "flashMeta": {
      "solo": "单人/双人均可",
      "timing": "红屋烟落后清中路前",
      "followUp": "爆闪瞬间切枪拉出清近点"
    },
    "land": {
      "x": 0.475,
      "y": 0.485
    },
    "nadesImg": "assets/nades/ancient__flash-mid-tmid-t.jpg",
    "nadesPage": "https://csnades.gg/ancient/flashbangs/mid-from-t-mid"
  },
  {
    "id": "ancient-cave-flashes-t",
    "type": "flash",
    "subType": "自助闪",
    "side": "t",
    "personalCore": true,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "黑屋"
    ],
    "fromZone": "B外门框",
    "zh": "T 黑屋清点 / 自助闪（原地左键）",
    "shortLabel": "黑屋闪",
    "en": "Jaguar / Cave Flash from Catwalk (T)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "B 外门框石墙角原地左键直扔，弹进黑屋白掉近角与小台防守位。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "flashMeta": {
      "solo": "支持单人切入",
      "timing": "控中转黑屋或 B 坡夹黑屋",
      "followUp": "紧贴墙体进黑屋优先清右角"
    },
    "land": {
      "x": 0.644,
      "y": 0.457
    },
    "nadesImg": "assets/nades/ancient__flash-cave-catwalk-t.jpg",
    "nadesPage": "https://csnades.gg/ancient/flashbangs/jaguar-from-catwalk"
  },
  {
    "id": "ancient-ramp-flashes-ct",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "B坡"
    ],
    "fromZone": "黑屋内角",
    "zh": "CT 黑屋反清 B 坡闪（原地左键）",
    "shortLabel": "B坡反清闪",
    "en": "B Ramp Flash from Cave (CT)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "黑屋内贴木板墙角原地左键直扔，弹出黑屋口反清 B 坡与蓝布推进 T。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "flashMeta": {
      "solo": "步枪/狙击反清",
      "timing": "听见 B 坡脚步或准备前压",
      "followUp": "爆闪即拉出架 B 门/近点坡"
    },
    "land": {
      "x": 0.807,
      "y": 0.53
    },
    "nadesImg": "assets/nades/ancient__flash-ramp-cave-ct.jpg",
    "nadesPage": "https://csnades.gg/ancient/flashbangs/b-ramp-from-cave"
  },
  {
    "id": "ancient-heaven-flashes-ct",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": false,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "B坡"
    ],
    "fromZone": "B长石墙",
    "zh": "CT B 长反清 B 坡闪（左右键跳投）",
    "shortLabel": "B长反清闪",
    "en": "B Ramp Flash from B Long (CT)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "B 长廊左侧斜坡石墙角原地左右键跳投，越坡低空爆闪反清 B 坡与蓝布口，与黑屋反清闪配合打双交叉。教程点位，无职业使用统计。",
    "tech": "左右键跳投",
    "flashMeta": {
      "solo": "单人/配合均可",
      "timing": "B 门烟快散或听见 B 坡近点脚步",
      "followUp": "爆闪配合黑屋队友同步拉出清 B 坡"
    },
    "land": {
      "x": 0.74,
      "y": 0.56
    },
    "nadesImg": "assets/nades/ancient__flash-ramp-blong-ct.jpg",
    "nadesPage": "https://tactician.it/nades/ancient/ramp-flash-from-long-5f3d9a63"
  },
  {
    "id": "ancient-a-retake-flash-jt-ct",
    "type": "flash",
    "subType": "回防辅助闪",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "retake",
    "zones": [
      "A区",
      "甜甜圈"
    ],
    "fromZone": "CT出生点",
    "zh": "A 区警家回防辅助闪（Astralis 原地跳投）",
    "shortLabel": "A回防跳投闪",
    "en": "A Site Retake Flash (CT Spawn JT)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "警家石阶免助跑原地跳投高爆闪（Astralis siuhy 同款），容错极高，覆盖包点与 A 大口。",
    "flashMeta": {
      "solo": "队友辅助回防",
      "timing": "队友准备从大殿/甜甜圈同步出枪前",
      "followUp": "抛出后立刻推进 A CT 抢包点控制"
    },
    "tech": "原地跳投",
    "land": {
      "x": 0.29,
      "y": 0.265
    },
    "nadesImg": "assets/nades/ancient__a-retake-flash-jt-ct.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/flash/a-site-from-ct-spawn-jump-throw"
  },
  {
    "id": "ancient-a-main-flash-temple-ct",
    "type": "flash",
    "subType": "反清/自助闪",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "retake",
    "zones": [
      "A区"
    ],
    "fromZone": "大殿",
    "zh": "CT 大殿反清 A 大闪（辅助 + 自助皆可）",
    "shortLabel": "大殿反清闪",
    "en": "A Main Flash (Temple)",
    "proCount": 44,
    "statsSource": "nades.ai",
    "note": "大殿 Temple 原地左键反清 A 大口（职业 44× · 30% 致盲 · 统计 0 次白己方），帮队友或自己探头都极稳。",
    "flashMeta": {
      "solo": "辅助 + 单人皆可",
      "timing": "守 A 反清 A 大或回防清 A 大口前",
      "followUp": "0 误伤己方，闪爆同步拉出直架 A 大"
    },
    "tech": "原地左键",
    "land": {
      "x": 0.235,
      "y": 0.31
    },
    "nadesImg": "assets/nades/ancient__a-main-flash-temple-ct.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/flash/a-main-from-temple"
  },
  {
    "id": "ancient-a-main-flash-act-ct",
    "type": "flash",
    "subType": "自助闪",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "retake",
    "zones": [
      "A区"
    ],
    "fromZone": "A CT",
    "zh": "CT A CT 口单人自助反清 A 大闪（Jame 同款）",
    "shortLabel": "A大自助闪",
    "en": "A Main Solo Flash (A CT)",
    "proCount": 4,
    "statsSource": "nades.ai",
    "note": "A CT 口借墙反弹原地左键单人自助反清 A 大闪（Jame 同款），不依赖队友即可瞬间反抢 A 大视野。",
    "flashMeta": {
      "solo": "单人自助反清",
      "timing": "单守 A 区或残局回防准备清 A 大前",
      "followUp": "闪爆瞬间切枪贴右墙拉出直架 A 大口"
    },
    "tech": "原地左键",
    "land": {
      "x": 0.246,
      "y": 0.334
    },
    "nadesImg": "assets/nades/ancient__a-main-flash-act-ct.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/flash/a-main-from-a-ct"
  },
  {
    "id": "ancient-heaven-molotovs-ct",
    "type": "molotov",
    "subType": "防守火",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "B坡"
    ],
    "fromZone": "B小安全位",
    "zh": "CT B 小烧 B 坡防 Rush 火（原地跳投）",
    "shortLabel": "B坡防Rush火",
    "en": "B Ramp Molotov (B Short)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "B 小安全位纯原地跳投（占回合 4.5%），免跑动稳烧 B 坡蓝布出口拖延提速。",
    "tech": "原地跳投",
    "land": {
      "x": 0.72,
      "y": 0.59
    },
    "nadesImg": "assets/nades/ancient__molly-bramp-bshort-ct.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/molotov/ramp-from-b-short"
  },
  {
    "id": "ancient-pillar-molotovs-t",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "B坡",
      "黑屋"
    ],
    "fromZone": "B门洞口",
    "zh": "T B 门烧 B 柱子清点火（原地左键）",
    "shortLabel": "B柱子火",
    "en": "Pillar Molotov from B Doors (T)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "B 门拱门右侧石墙原地左键直扔，烧透 B 柱后与近角架枪 CT。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "mollyMeta": {
      "role": "清点火",
      "checkLeft": "扔完仍需清黑屋口与短道反架"
    },
    "land": {
      "x": 0.715,
      "y": 0.345
    },
    "nadesImg": "assets/nades/ancient__molly-pillar-bdoors-t.jpg",
    "nadesPage": "https://csnades.gg/ancient/molotovs/pillar-from-b-doors"
  },
  {
    "id": "ancient-heaven-hes-ct",
    "type": "he",
    "subType": "消耗雷",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "B坡"
    ],
    "fromZone": "B柱安全位",
    "zh": "CT B 柱位炸 B 坡 / 蓝布消耗雷（纯左键）",
    "shortLabel": "B坡消耗雷",
    "en": "B Ramp HE (Pillar)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "B 柱木箱旁纯原地左键直扔，免跑动稳炸 B 坡蓝布口消耗推进步枪手。",
    "tech": "原地左键",
    "land": {
      "x": 0.745,
      "y": 0.585
    },
    "nadesImg": "assets/nades/ancient__he-bramp-pillar-ct.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/he/heaven-from-pillar-ct"
  },
  {
    "id": "ancient-elbow-hes-t",
    "type": "he",
    "subType": "消耗雷",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "T中路蕨草墙",
    "zh": "T 中路炸拐角烟 / 消耗雷（原地跳投）",
    "shortLabel": "T炸拐角雷",
    "en": "Elbow HE from Outside (T)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "T 中路入口青苔石墙蕨草旁原地跳投，炸散 CT 拐角烟抢视野或消耗近点 CT。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.385,
      "y": 0.565
    },
    "nadesImg": "assets/nades/ancient__he-elbow-outside-t.jpg",
    "nadesPage": "https://tactician.it/nades/ancient/elbow-he-from-outside-68e1f4f1"
  },
  {
    "id": "ancient-jaguar-smokes-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "黑屋",
      "中路"
    ],
    "fromZone": "T出生点",
    "zh": "黑屋 Jaguar 固定点烟",
    "shortLabel": "黑屋",
    "en": "Jaguar Smokes (T)",
    "proCount": 1831,
    "statsSource": "nades.ai",
    "note": "T 出生点固定位原地跳投封黑屋口（占回合 16%），不挑出生位稳扔控中/黑屋。",
    "land": {
      "x": 0.6,
      "y": 0.54
    },
    "nadesImg": "assets/nades/ancient__jaguar-tspawn-t.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/smoke/jaguar-cave-from-t-spawn-jump-throw-2",
    "tech": "原地跳投"
  },
  {
    "id": "ancient-donut-smokes-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "中路",
      "甜甜圈"
    ],
    "fromZone": "T出生点",
    "zh": "中路甜甜圈固定点烟",
    "shortLabel": "甜甜圈",
    "en": "Donut Smokes (T)",
    "proCount": 1781,
    "statsSource": "nades.ai",
    "note": "T 出生点固定位原地跳投遮挡中路甜甜圈（占回合 7.8%），切断甜甜圈协防。",
    "land": {
      "x": 0.395,
      "y": 0.46
    },
    "nadesImg": "assets/nades/ancient__donut-mid-tspawn-t.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/smoke/donut-mid-from-t-spawn-jump-throw-3",
    "tech": "原地跳投"
  },
  {
    "id": "ancient-cave",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "黑屋"
    ],
    "fromZone": "T出生点",
    "zh": "黑屋口开局快烟",
    "shortLabel": "黑屋快烟",
    "en": "Jaguar (Cave) Insta",
    "proCount": 110,
    "statsSource": "nades.ai",
    "note": "开局直接遮挡黑屋入口视野，掩护队友抢中路或静音摸黑屋。",
    "spawns": [
      1,
      4,
      5
    ],
    "tech": "原地跳投",
    "land": {
      "x": 0.614,
      "y": 0.5657
    },
    "nadesImg": "assets/nades/ancient__jaguar-cave-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/ancient/sheets/jaguar-cave-insta-smokes-t",
    "setposImg": "assets/setpos/ancient__cave.jpg",
    "setposPage": "https://setpos.gg/zh/ancient/cheat-sheet/cave"
  },
  {
    "id": "ancient-donut",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "中路",
      "甜甜圈"
    ],
    "fromZone": "T出生点",
    "zh": "甜甜圈开局快烟",
    "shortLabel": "甜甜圈快烟",
    "en": "Donut Insta",
    "proCount": 24,
    "statsSource": "nades.ai",
    "note": "配合红屋快烟双封中路，切断甜甜圈狙击与协防。",
    "spawns": [
      1,
      4,
      5
    ],
    "tech": "W跳投 / 原地跳投",
    "land": {
      "x": 0.42,
      "y": 0.4615
    },
    "nadesImg": "assets/nades/ancient__donut-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/ancient/sheets/donut-insta-smokes-t",
    "setposImg": "assets/setpos/ancient__donut.jpg",
    "setposPage": "https://setpos.gg/zh/ancient/cheat-sheet/donut"
  },
  {
    "id": "ancient-block-molly-jungle",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": false,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "CT出生点",
    "zh": "CT 灭中路火快烟",
    "shortLabel": "灭中路火",
    "en": "Block Molly Jungle",
    "proCount": 39,
    "statsSource": "nades.ai",
    "note": "开局灭火烟，瞬间扑灭 T 方中路前压火，支持强抢中路。",
    "spawns": [],
    "tech": "灭火快烟",
    "land": {
      "x": 0.455,
      "y": 0.46
    },
    "nadesImg": "assets/nades/ancient__block-molly-jungle-insta-smokes-ct.webp",
    "nadesPage": "https://nades.ai/zh/ancient/sheets/block-molly-jungle-insta-smokes-ct"
  },
  {
    "id": "ancient-deep-ramp",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": false,
    "tier": "B",
    "phase": "opening",
    "zones": [
      "B坡"
    ],
    "fromZone": "CT出生点",
    "zh": "B 深坡快烟",
    "shortLabel": "B深坡",
    "en": "Deep Ramp Insta",
    "proCount": 14,
    "statsSource": "nades.ai",
    "note": "比 B 门更深的落点，适合 CT 激进反清 B 外斜坡。",
    "spawns": [],
    "tech": "开局快烟",
    "land": {
      "x": 0.761,
      "y": 0.64
    },
    "nadesImg": "assets/nades/ancient__deep-ramp-insta-smokes-ct.webp",
    "nadesPage": "https://nades.ai/zh/ancient/sheets/deep-ramp-insta-smokes-ct"
  },
  {
    "id": "ancient-block-molly-heaven",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": false,
    "tier": "B",
    "phase": "opening",
    "zones": [
      "B坡"
    ],
    "fromZone": "T出生点",
    "zh": "T B 外蓝布灭火快烟",
    "shortLabel": "B坡灭火烟",
    "en": "Block Molly Heaven (B Ramp)",
    "proCount": 11,
    "statsSource": "nades.ai",
    "note": "扑灭 CT 开局 B 坡蓝布防 Rush 火，配合提速强冲 B 坡与黑屋。",
    "spawns": [
      3,
      5
    ],
    "tech": "灭火快烟",
    "land": {
      "x": 0.695,
      "y": 0.585
    },
    "nadesImg": "assets/nades/ancient__block-molly-heaven-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/ancient/sheets/block-molly-heaven-insta-smokes-t"
  },
  {
    "id": "ancient-shallow-elbow",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": false,
    "tier": "B",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "CT出生点",
    "zh": "浅拐角快烟",
    "shortLabel": "浅拐角",
    "en": "Shallow Elbow Insta",
    "proCount": 10,
    "statsSource": "nades.ai",
    "note": "更靠外的浅拐角封锁烟，用于中路前压单向偷人。",
    "spawns": [],
    "tech": "开局快烟",
    "land": {
      "x": 0.4,
      "y": 0.584
    },
    "nadesImg": "assets/nades/ancient__shallow-elbow-insta-smokes-ct.webp",
    "nadesPage": "https://nades.ai/zh/ancient/sheets/shallow-elbow-insta-smokes-ct"
  },
  {
    "id": "ancient-construction",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": false,
    "tier": "B",
    "phase": "opening",
    "zones": [
      "B坡"
    ],
    "fromZone": "T出生点",
    "zh": "B 外长廊 / 蓝布烟",
    "shortLabel": "蓝布",
    "en": "Construction Insta",
    "proCount": null,
    "statsSource": "setpos.gg",
    "note": "提速 B 坡时封锁 B 长廊/工地视野（setpos.gg 补充）。",
    "spawns": [
      3,
      4,
      5
    ],
    "tech": "原地跳投",
    "land": {
      "x": 0.6871,
      "y": 0.5733
    },
    "setposImg": "assets/setpos/ancient__construction.jpg",
    "setposPage": "https://setpos.gg/zh/ancient/cheat-sheet/construction"
  },
  {
    "id": "ancient-mid-cubby",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": false,
    "tier": "B",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "CT出生点",
    "zh": "中路凹槽烟",
    "shortLabel": "中路槽",
    "en": "Mid Cubby Insta",
    "proCount": null,
    "statsSource": "setpos.gg",
    "note": "1/2 号位特定身位烟，封锁中路右侧凹槽（setpos.gg 补充）。",
    "spawns": [
      1,
      2
    ],
    "tech": "原地跳投",
    "land": {
      "x": 0.551,
      "y": 0.473
    },
    "setposImg": "assets/setpos/ancient__mid-cubby.jpg",
    "setposPage": "https://setpos.gg/zh/ancient/cheat-sheet/mid-cubby"
  },
  {
    "id": "ancient-catwalk",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": false,
    "tier": "B",
    "phase": "opening",
    "zones": [
      "B坡"
    ],
    "fromZone": "CT出生点",
    "zh": "B 外跳台烟",
    "shortLabel": "B跳台",
    "en": "Catwalk Insta",
    "proCount": null,
    "statsSource": "setpos.gg",
    "note": "1/5 号位特定身位，遮挡 B 坡衔接跳台视野（setpos.gg 补充）。",
    "spawns": [
      1,
      5
    ],
    "tech": "静步跳投",
    "land": {
      "x": 0.6475,
      "y": 0.5918
    },
    "setposImg": "assets/setpos/ancient__catwalk.jpg",
    "setposPage": "https://setpos.gg/zh/ancient/cheat-sheet/catwalk"
  },
  {
    "id": "ancient-redroom-tspawn-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "T出生点",
    "zh": "匪家固定点红屋烟",
    "shortLabel": "红屋固定烟",
    "en": "Red Room Fixed Smoke",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "不挑出生位！T 出生点石柱角原地跳投直封红屋，随时掩护抢中路。",
    "tech": "原地跳投",
    "land": {
      "x": 0.48,
      "y": 0.378
    },
    "nadesImg": "assets/nades/ancient__redroom-tspawn-t.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/smoke/red-room-from-t-spawn-jump-throw-4"
  },
  {
    "id": "ancient-b-doors-bsite-ct",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "B坡"
    ],
    "fromZone": "B包点",
    "zh": "CT B 包点补 B 门烟",
    "shortLabel": "B包补B门",
    "en": "CT B Doors Resmoke (B Site)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "不挑出生位！B 包点蓝板安全位纯左键补封 B 门，守 B 坡拖延进攻。",
    "tech": "原地左键",
    "land": {
      "x": 0.786,
      "y": 0.61
    },
    "nadesImg": "assets/nades/ancient__b-doors-bsite-ct.jpg",
    "nadesPage": "https://nades.ai/zh/ancient/smoke/b-doors-from-b-site"
  },
      {
        "id": "ancient-ct-smoke-amain-bigbox",
        "type": "smoke",
        "subType": "常规烟",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "midround",
        "zones": [
          "A区"
        ],
        "fromZone": "A包大箱",
        "zh": "CT A 包大箱纯左键封 A 大门烟（原地左键）",
        "shortLabel": "A包封A大门烟",
        "en": "CT A Main Smoke (Big Box)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "A 包点大箱后侧石墙角瞄大箱正上方远墙拱门顶沿中心原地左键，零难度补封 A 大门入口拖延进攻。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.215,
          "y": 0.445
        },
        "nadesImg": "assets/nades/ancient__ct-smoke-amain-bigbox.jpg",
        "nadesPage": "https://csnades.gg/ancient/smokes/a-main-from-big-box"
      },
      {
        "id": "ancient-ct-molly-elbow-topmid",
        "type": "molotov",
        "subType": "防守火",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "early",
        "zones": [
          "中路"
        ],
        "fromZone": "红屋前",
        "zh": "CT 红屋前烧拐角防抢中火（原地跳投）",
        "shortLabel": "烧拐角防抢中火",
        "en": "CT Elbow Molotov (Top Mid)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "红屋前右侧石砖墙柱角贴墙站定，瞄右侧低墙石台转角顶点原地跳投，烧满拐角入口逼退开局抢中 T。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.38,
          "y": 0.585
        },
        "nadesImg": "assets/nades/ancient__ct-molly-elbow-topmid.jpg",
        "nadesPage": "https://csnades.gg/ancient/molotovs/elbow-from-top-mid"
      },
      {
        "id": "ancient-ct-flash-donut-donut",
        "type": "flash",
        "subType": "自助闪",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "midround",
        "zones": [
          "甜甜圈",
          "中路"
        ],
        "fromZone": "甜甜圈",
        "zh": "CT 甜甜圈纯左键自助反清闪（原地左键）",
        "shortLabel": "甜甜圈自助闪",
        "en": "CT Donut Self Pop-Flash (Donut)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "甜甜圈内雕花石柱右侧贴位，瞄窗台石板阴影交界拐角原地左键，出圈口瞬爆全白中路与圈口架枪 T，狙与步枪单人反清极稳。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.42,
          "y": 0.447
        },
        "nadesImg": "assets/nades/ancient__ct-flash-donut-donut.jpg",
        "nadesPage": "https://csnades.gg/ancient/flashbangs/donut-from-donut"
      },
      {
        "id": "ancient-t-flash-bsite-ruins",
        "type": "flash",
        "subType": "进点闪",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "execute",
        "zones": [
          "B坡"
        ],
        "fromZone": "B外遗迹箱",
        "zh": "T B 遗迹白箱进 B 包高爆闪（原地跳投）",
        "shortLabel": "遗迹箱进B闪",
        "en": "T B Site Pop-Flash (Ruins Box)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "站上 B 门外遗迹白布箱顶面，瞄右侧木门门扇内侧上沿原地跳投，翻越 B 门高爆覆盖整个 B 包与一二柱，不白进门队友。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.765,
          "y": 0.43
        },
        "nadesImg": "assets/nades/ancient__t-flash-bsite-ruins.jpg",
        "nadesPage": "https://csnades.gg/ancient/flashbangs/b-site-from-ruins-box"
      },
      {
        "id": "ancient-t-molly-wood-bdoor",
        "type": "molotov",
        "subType": "清点火",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "execute",
        "zones": [
          "B坡",
          "B区"
        ],
        "fromZone": "B门外墙角",
        "zh": "T B 门纯左键烧 B 包木板死角火（原地左键）",
        "shortLabel": "B门烧木板火",
        "en": "T B Wood / First-Box Molotov (B Door)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "B 门外左侧石墙角站定，瞄前方两栋神庙石顶轮廓交汇凹角纯左键直扔，零暴露烧满 B 标志牌前木板与柱前近点死角。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.77,
          "y": 0.365
        },
        "nadesImg": "assets/nades/ancient__t-molly-wood-bdoor.jpg",
        "nadesPage": "https://csnades.gg/ancient/molotovs/wood-from-b-door"
      },
      {
        "id": "ancient-t-flash-mid-tspawn",
        "type": "flash",
        "subType": "控图闪",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "early",
        "zones": [
          "中路"
        ],
        "fromZone": "匪家石墙边",
        "zh": "T 匪家开局抢中路高爆支援闪（原地跳投）",
        "shortLabel": "匪家抢中闪",
        "en": "T Mid Opening Support Flash (T Spawn)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "匪家左侧石砖墙边缘站定，瞄石墙水平线与树干右侧交点原地跳投，开局第一时间在中路半空瞬爆全白红屋与拐角 CT，不白己方抢中队友。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.48,
          "y": 0.54
        },
        "nadesImg": "assets/nades/ancient__t-flash-mid-tspawn.jpg",
        "nadesPage": "https://csnades.gg/ancient/flashbangs/mid-from-t-spawn"
      },
      {
        "id": "ancient-ct-smoke-bramp-ctspawn",
        "type": "smoke",
        "subType": "防守烟",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "early",
        "zones": [
          "B坡",
          "B区"
        ],
        "fromZone": "CT警家墙角",
        "zh": "CT 警家固定点封 B 坡烟（原地跳投）",
        "shortLabel": "警家固定B坡烟",
        "en": "CT B Ramp Smoke (CT Spawn)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "CT 警家石墙内拐角站定，瞄上方石墙砖缝斜交三角缺口处原地跳投，不挑出生位稳封 B 坡阶梯口，适合开局补烟或回防拖延打 B。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.79,
          "y": 0.56
        },
        "nadesImg": "assets/nades/ancient__ct-smoke-bramp-ctspawn.jpg",
        "nadesPage": "https://csnades.gg/ancient/smokes/b-ramp-from-ct-spawn"
      },
      {
        "id": "ancient-t-smoke-temple-outa",
        "type": "smoke",
        "subType": "进点烟",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "execute",
        "zones": [
          "A区"
        ],
        "fromZone": "A外石阶矮草墙",
        "zh": "T 打 A 核心烟：A 外封大殿 Temple 烟（原地跳投）",
        "shortLabel": "A外大殿烟",
        "en": "T A Temple Smoke (Outside A)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "A 外石阶贴墙对准矮草丛正中站定，瞄正前方门廊上方突出石砖尖端原地跳投，严密封满 A 大殿入口，与 A 警家烟、深甜甜圈烟构成完整打 A 三烟。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.255,
          "y": 0.315
        },
        "nadesImg": "assets/nades/ancient__t-smoke-temple-outa.jpg",
        "nadesPage": "https://csnades.gg/ancient/smokes/temple-from-outside-a"
      },
      {
        "id": "ancient-t-molly-longalley-cat",
        "type": "molotov",
        "subType": "清点火",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "execute",
        "zones": [
          "B坡",
          "B区"
        ],
        "fromZone": "B坡木板石门角",
        "zh": "T B 坡拐角烧 B 长小巷清点火（原地跳投）",
        "shortLabel": "B长小巷火",
        "en": "T B Long Alley Molotov (Catwalk)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "B 坡木板后侧石墙门洞边缘角站定，瞄左侧下层石阶边角阴影交界点原地跳投，进 B 零暴露烧满 B 长通道口与凹槽架枪位。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.83,
          "y": 0.345
        },
        "nadesImg": "assets/nades/ancient__t-molly-longalley-cat.jpg",
        "nadesPage": "https://csnades.gg/ancient/molotovs/long-alley-from-catwalk"
      },
      {
        "id": "ancient-t-flash-asite-amain",
        "type": "flash",
        "subType": "进点高爆闪",
        "side": "t",
        "tier": "S",
        "phase": "execute",
        "zones": [
          "A区"
        ],
        "fromZone": "A厅烛台",
        "zh": "T A 厅蹲下左键进 A 包高爆闪（蹲下左键）",
        "shortLabel": "A厅进A闪",
        "en": "T A Site Pop-Flash (A Main)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "A 厅左侧烛台墙角贴紧蹲下，瞄石拱顶横梁边缘纯左键直扔，零暴露高空瞬爆白死 A 包与大殿直架 CT。教程点位，无职业使用统计。",
        "tech": "蹲下左键",
        "flashMeta": {
          "solo": "配合/单人切入均可",
          "timing": "A 警家烟与甜甜圈烟落地进点瞬间",
          "followUp": "爆闪瞬间出 A 厅先清包点近角与大殿"
        },
        "land": {
          "x": 0.27,
          "y": 0.27
        },
        "nadesImg": "assets/nades/ancient__t-flash-asite-amain.jpg",
        "nadesPage": "https://csnades.gg/ancient/flashbangs/a-site-from-a-main"
      },
      {
        "id": "ancient-t-molly-cave-cheetah",
        "type": "molotov",
        "subType": "清点火",
        "side": "t",
        "tier": "S",
        "phase": "midround",
        "zones": [
          "黑屋",
          "B坡"
        ],
        "fromZone": "B坡墙角",
        "zh": "T B 坡纯左键烧黑屋清点火（原地左键）",
        "shortLabel": "B坡烧黑屋火",
        "en": "T Cave Clear Molotov (B Ramp / Cheetah)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "B 坡入口右侧石墙角贴紧站定，瞄黑屋蓝绿木门竖缝交界原地左键直扔，零跳投烧空黑屋通道与近角。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.655,
          "y": 0.44
        },
        "nadesImg": "assets/nades/ancient__t-molly-cave-cheetah.jpg",
        "nadesPage": "https://tactician.it/nades/ancient/cave-molly-from-cheetah-84a15997"
      }
]
  },
  {
"slug": "dust2",
"zh": "炙热沙城 II",
"en": "Dust II",
"priority": "S",
"roleSummary": "全位置覆盖：B 洞 / 中路 / A 小 / A 大 / B 区",
"allZones": [
  "B洞",
  "中路",
  "A小",
  "A大"
],
"defaultMyZones": {
  "t": [
    "B洞",
    "中路"
  ],
  "ct": [
    "B洞",
    "中路",
    "A小",
    "A大"
  ]
},
"icon": "assets/icons/dust2.png",
"radar": "assets/radars/dust2.svg",
"nadesHub": "https://nades.ai/zh/dust2/sheets",
"setposHub": "https://setpos.gg/zh/dust2/cheat-sheet",
"utilities": [
  {
    "id": "dust2-mid-doors",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "T出生点",
    "zh": "中门开局快烟",
    "shortLabel": "中门快烟",
    "en": "Mid Doors Insta",
    "proCount": 391,
    "statsSource": "nades.ai",
    "note": "T 方控中路/抢 B 洞外常用！屏蔽中门狙击视野。",
    "spawns": [
      3,
      11,
      12,
      14,
      15
    ],
    "tech": "原地跳投 / W跳投",
    "land": {
      "x": 0.4574,
      "y": 0.3563
    },
    "nadesImg": "assets/nades/dust2__mid-doors-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/dust2/sheets/mid-doors-insta-smokes-t",
    "setposImg": "assets/setpos/dust2__mid-doors.jpg",
    "setposPage": "https://setpos.gg/zh/dust2/cheat-sheet/mid-doors"
  },
  {
    "id": "dust2-xbox",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路",
      "A小"
    ],
    "fromZone": "T出生点",
    "zh": "XBOX 开局快烟",
    "shortLabel": "XBOX快烟",
    "en": "XBOX Insta",
    "proCount": 7,
    "statsSource": "nades.ai",
    "note": "13/14 号位直接出手，让队友降低上 A 小被中门狙击风险与控中路。",
    "spawns": [
      13,
      14
    ],
    "tech": "W跳投 / 原地跳投",
    "land": {
      "x": 0.483,
      "y": 0.4022
    },
    "nadesImg": "assets/nades/dust2__xbox-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/dust2/sheets/xbox-insta-smokes-t",
    "setposImg": "assets/setpos/dust2__xbox.jpg",
    "setposPage": "https://setpos.gg/zh/dust2/cheat-sheet/xbox"
  },
  {
    "id": "dust2-mid-doors-suicide-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "暗道",
    "zh": "T 暗道中门常规烟（沙二第一高频 · 不挑身位）",
    "shortLabel": "暗道中门烟",
    "en": "Mid Doors Smoke (Suicide)",
    "proCount": 4158,
    "statsSource": "nades.ai",
    "note": "沙二第一高频烟！暗道木箱贴位原地左键随时遮挡中门（4,158× 职业投掷，占 T 回合 16%），超大高清放大瞄点。",
    "tech": "原地左键",
    "land": {
      "x": 0.45,
      "y": 0.345
    },
    "nadesImg": "assets/nades/dust2__mid-doors-suicide-t.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/smoke/mid-doors-from-suicide"
  },
  {
    "id": "dust2-mid-doors-tspawn-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "T出生点",
    "zh": "T 匪家固定点中门烟（全出生位通用）",
    "shortLabel": "匪家中门烟",
    "en": "Mid Doors Smoke (T Spawn)",
    "proCount": 3156,
    "statsSource": "nades.ai",
    "note": "无需记出生身位！匪家卷帘门固定点蹲下跳投遮挡中门（3,156× 职业投掷），中后期补中门一样好用。",
    "tech": "蹲下跳投",
    "land": {
      "x": 0.465,
      "y": 0.345
    },
    "nadesImg": "assets/nades/dust2__mid-doors-tspawn-t.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/smokes/mid-doors"
  },
  {
    "id": "dust2-b-close-lurk-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "B洞"
    ],
    "fromZone": "B洞",
    "zh": "T B 洞近点单摸 / 绕后神烟（B1层左侧）",
    "shortLabel": "B洞近点烟",
    "en": "B Close Lurk Smoke (Upper Tunnels)",
    "proCount": 3086,
    "statsSource": "nades.ai",
    "note": "沙二 T 方单控 B 洞实用烟！B1 层左侧原地左键直扔封出洞口近点（3,086× 职业投掷，占 T 回合 15%）。",
    "tech": "原地左键",
    "land": {
      "x": 0.175,
      "y": 0.275
    },
    "nadesImg": "assets/nades/dust2__b-close-lurk-t.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/smoke/b-close-lurk-from-upper-tunnels-t"
  },
  {
    "id": "dust2-b-outer-lurk-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "B洞"
    ],
    "fromZone": "B洞",
    "zh": "T B 包外围单摸烟（B1层右柱）",
    "shortLabel": "B外围单摸烟",
    "en": "B Outer Lurk Smoke (Upper Tunnels)",
    "proCount": 1329,
    "statsSource": "nades.ai",
    "note": "B1 层右柱原地左键直扔，落点更深至 B 包外围（1,329× 职业投掷），掩护摸出贴墙或单人骗防。",
    "tech": "原地左键",
    "land": {
      "x": 0.155,
      "y": 0.215
    },
    "nadesImg": "assets/nades/dust2__b-outer-lurk-t.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/smokes/b-close-lurk"
  },
  {
    "id": "dust2-a-short-boost-cross-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A小",
      "中路"
    ],
    "fromZone": "A小",
    "zh": "T A 小打 A 过点烟（封警家 / A 坡双架）",
    "shortLabel": "A小过点烟",
    "en": "A Boost Cross Smoke (A Short)",
    "proCount": 1611,
    "statsSource": "nades.ai",
    "note": "A 小推 A 常用过点烟！铁门箱角左右键同时扔遮挡警家与 A 坡双架狙击（1,611× 职业投掷）。",
    "tech": "左右键同时扔",
    "land": {
      "x": 0.675,
      "y": 0.205
    },
    "nadesImg": "assets/nades/dust2__a-short-boost-cross-t.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/smoke/a-boost-cross-from-a-short-t-4"
  },
  {
    "id": "dust2-a-short-waterfall-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "A小",
      "中路"
    ],
    "fromZone": "A小",
    "zh": "T A 小瀑布过点烟（高台垂落）",
    "shortLabel": "A小瀑布烟",
    "en": "A Short Waterfall Cross Smoke",
    "proCount": 295,
    "statsSource": "nades.ai",
    "note": "A 小楼梯原地左键直扔，瀑布垂落烟掩护队友安全上 A 平台（3月 295× 职业投掷）。",
    "tech": "原地左键",
    "land": {
      "x": 0.71,
      "y": 0.175
    },
    "nadesImg": "assets/nades/dust2__a-short-waterfall-t.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/smokes/a-cross"
  },
  {
    "id": "dust2-ct-long-doors-elevator",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "A大"
    ],
    "fromZone": "CT警家",
    "zh": "CT 警家电梯封 A 大门烟（不挑身位）",
    "shortLabel": "警家A大门烟",
    "en": "CT Long Doors Smoke (Elevator)",
    "proCount": 3442,
    "statsSource": "nades.ai",
    "note": "比出生位快烟更实用！警家电梯墙角原地跳投随时封 A 大门（3,442× 职业投掷，占 CT 回合 13%）。",
    "tech": "原地跳投",
    "land": {
      "x": 0.69,
      "y": 0.545
    },
    "nadesImg": "assets/nades/dust2__ct-long-doors-elevator.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/smoke/long-doors-from-elevator"
  },
  {
    "id": "dust2-ct-long-doors-aboost",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "A大"
    ],
    "fromZone": "A坡",
    "zh": "CT A 坡双架位补 A 大门烟（二次封锁）",
    "shortLabel": "A坡补A大门烟",
    "en": "CT Long Doors Re-Smoke (A Boost)",
    "proCount": 2887,
    "statsSource": "nades.ai",
    "note": "A 坡双架箱角原地跳投二次补封 A 大门（2,887× 职业投掷，占 CT 回合 12%），拖延 A 大推进神技。",
    "tech": "原地跳投",
    "land": {
      "x": 0.705,
      "y": 0.565
    },
    "nadesImg": "assets/nades/dust2__ct-long-doors-aboost.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/smokes/long-doors"
  },
  {
    "id": "dust2-b-close-flashes-t",
    "type": "flash",
    "subType": "自助闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "B洞"
    ],
    "fromZone": "B1入口拐角",
    "zh": "T B 洞出口高爆闪（原地跳投）",
    "shortLabel": "B洞出口闪",
    "en": "B Close Flash from Upper Tunnels (T)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "B1 入口左侧拐角贴墙原地跳投，在洞口屋顶瞬爆白掉 B 近角与车位架枪。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "flashMeta": {
      "solo": "单人自助出洞",
      "timing": "准备出 B 洞拿信息或提速前",
      "followUp": "爆闪后立刻预瞄近点/包点车位"
    },
    "land": {
      "x": 0.195,
      "y": 0.24
    },
    "nadesImg": "assets/nades/dust2__flash-bclose-tunnels-t.jpg",
    "nadesPage": "https://tactician.it/nades/dust-2/b-site-flash-from-upper-tunnel-39b0f087"
  },
  {
    "id": "dust2-top-mid-flashes-t",
    "type": "flash",
    "subType": "自助闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "XBOX背后",
    "zh": "T XBOX 背后闪中门（原地左键）",
    "shortLabel": "XBOX中门闪",
    "en": "Mid Doors Flash from XBox (T)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "贴住 XBOX 背后绿布角原地左键直扔，越箱瞬爆白掉中门直架狙位。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "flashMeta": {
      "solo": "单人可用",
      "timing": "准备中路对枪或夹 B 进中门前",
      "followUp": "闪爆后拉出清中门左侧与门缝"
    },
    "land": {
      "x": 0.465,
      "y": 0.485
    },
    "nadesImg": "assets/nades/dust2__flash-middoors-xbox-t.jpg",
    "nadesPage": "https://csnades.gg/dust2/flashbangs/mid-doors-from-xbox"
  },
  {
    "id": "dust2-a-short-flashes-t",
    "type": "flash",
    "subType": "自助闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "中路",
      "A小"
    ],
    "fromZone": "A小拐角",
    "zh": "T A 小拐角推进闪（原地左键）",
    "shortLabel": "A小推进闪",
    "en": "A Site Flash from Short (T)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "A 小拐角 A 指示牌绿铁门旁原地左键直扔，高爆白掉鹅卵石与 A 平台架枪。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "flashMeta": {
      "solo": "单人/双人推进",
      "timing": "刚上 A 小拐角准备清近点与平台",
      "followUp": "爆闪拉出清楼梯近角再看 A 平台"
    },
    "land": {
      "x": 0.635,
      "y": 0.31
    },
    "nadesImg": "assets/nades/dust2__flash-ashort-short-t.jpg",
    "nadesPage": "https://csnades.gg/dust2/flashbangs/a-site-from-short"
  },
  {
    "id": "dust2-ct-mid-smokes-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "中路",
      "B洞"
    ],
    "fromZone": "XBOX",
    "zh": "中路夹 B 警家 / Mid B 烟",
    "shortLabel": "夹B警家烟",
    "en": "Mid B Smokes (T)",
    "proCount": 3194,
    "statsSource": "nades.ai",
    "note": "XBOX 安全位蹲下跳投封警家过点（占回合 24%），中路夹 B 第一高频核心烟。",
    "land": {
      "x": 0.535,
      "y": 0.215
    },
    "nadesImg": "assets/nades/dust2__mid-b-xbox-t.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/smoke/mid-b-from-xbox",
    "tech": "蹲下跳投"
  },
  {
    "id": "dust2-close-mid-doors-molotovs-t",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "中路",
      "B洞"
    ],
    "fromZone": "B洞下层",
    "zh": "T B 洞下层烧中门近点（原地左右键）",
    "shortLabel": "中门近点火",
    "en": "Close Mid Doors Molotov from Lower (T)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "B 洞下层石柱右侧墙角原地左右键投掷，烧满中门门后近角藏人位。教程点位，无职业使用统计。",
    "tech": "原地左右键",
    "mollyMeta": {
      "role": "清点火",
      "checkLeft": "仍需小心 B 门内与狗洞架枪"
    },
    "land": {
      "x": 0.42,
      "y": 0.32
    },
    "nadesImg": "assets/nades/dust2__molly-middoors-lower-t.jpg",
    "nadesPage": "https://tactician.it/nades/dust-2/mid-molly-from-under-1-36bdf16c"
  },
  {
    "id": "dust2-b-doors-smokes-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "B洞"
    ],
    "fromZone": "B1层",
    "zh": "B1 层常规 B 门烟",
    "shortLabel": "B门",
    "en": "B Doors Smokes (T)",
    "proCount": 857,
    "statsSource": "nades.ai",
    "note": "B1 层固定点纯左键直扔遮挡 B 门回防（占回合 3.6%），打 B 实用补烟。",
    "land": {
      "x": 0.255,
      "y": 0.245
    },
    "nadesImg": "assets/nades/dust2__b-doors-tunnels-t.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/smoke/b-doors-from-upper-tunnels-standing-throw-3",
    "tech": "原地左键"
  },
  {
    "id": "dust2-xbox-smokes-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "中路",
      "A小"
    ],
    "fromZone": "匪家后",
    "zh": "匪家后固定点 XBOX 烟",
    "shortLabel": "XBOX",
    "en": "XBOX Smokes (T)",
    "proCount": 625,
    "statsSource": "nades.ai",
    "note": "匪家后固定点原地跳投封 XBOX（占回合 4.7%），不挑身位掩护上 A 小或控中。",
    "land": {
      "x": 0.495,
      "y": 0.405
    },
    "nadesImg": "assets/nades/dust2__xbox-tspawn-t.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/smoke/xbox-from-behind-t-spawn",
    "tech": "原地跳投"
  },
  {
    "id": "dust2-mid-doors-hes-ct",
    "type": "he",
    "subType": "消耗雷",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "警家14箱",
    "zh": "CT 警家 14 箱炸中门雷（原地左键）",
    "shortLabel": "中门雷",
    "en": "Mid Doors HE from CT Spawn (CT)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "CT 警家 14 号白箱右侧原地左键直扔，精准炸中门过点与炸散 T 中门烟。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.455,
      "y": 0.375
    },
    "nadesImg": "assets/nades/dust2__he-middoors-ctspawn-ct.jpg",
    "nadesPage": "https://tactician.it/nades/dust-2/mid-doors-he-from-ct-spawn-2-e812732c"
  },
  {
    "id": "dust2-mid-flashes-ct",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": false,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "中路",
      "B洞"
    ],
    "fromZone": "CT中门外墙",
    "zh": "CT 中路墙角反清闪（原地左键）",
    "shortLabel": "中路反清闪",
    "en": "Mid Pop Flash from CT Mid (CT)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "CT 中门外卡车旁砖墙角原地左键直扔，弹出中门白掉中路与下 B 洞 T。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "flashMeta": {
      "solo": "单人/狙击反清",
      "timing": "中路静默或对面控 XBOX 时",
      "followUp": "爆闪拉中门清暗道与 XBOX"
    },
    "land": {
      "x": 0.45,
      "y": 0.435
    },
    "nadesImg": "assets/nades/dust2__flash-mid-ctmid-ct.jpg",
    "nadesPage": "https://tactician.it/nades/dust-2/mid-flash-e57fa6cb"
  },
  {
    "id": "dust2-long-doors",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": false,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "A大"
    ],
    "fromZone": "CT出生点",
    "zh": "A 大门开局快烟",
    "shortLabel": "A大门",
    "en": "Long Doors Insta",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "开局遮挡 A 大门，拖延 T 抢 A 大。nades 图只有 2 个出生位，切到 setpos 图有 5 个。",
    "spawns": [
      1,
      2,
      3,
      4,
      5
    ],
    "tech": "跑动跳投 / 原地跳投",
    "land": {
      "x": 0.6906,
      "y": 0.5602
    },
    "nadesImg": "assets/nades/dust2__long-doors-insta-smokes-ct.webp",
    "nadesPage": "https://nades.ai/zh/dust2/sheets/long-doors-insta-smokes-ct",
    "setposImg": "assets/setpos/dust2__long-doors.jpg",
    "setposPage": "https://setpos.gg/zh/dust2/cheat-sheet/long-doors"
  },
  {
    "id": "dust2-long-corner",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "A大"
    ],
    "fromZone": "T出生点",
    "zh": "A 大拐角快烟",
    "shortLabel": "A大拐角",
    "en": "Long Corner Insta",
    "proCount": 172,
    "statsSource": "nades.ai",
    "note": "T 抢 A 大辅助烟，遮挡蓝箱/A 平台视野掩护队友进坑。",
    "spawns": [
      11,
      12,
      13,
      14,
      15
    ],
    "tech": "W跳投",
    "land": {
      "x": 0.8181,
      "y": 0.4606
    },
    "nadesImg": "assets/nades/dust2__long-corner-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/dust2/sheets/long-corner-insta-smokes-t",
    "setposImg": "assets/setpos/dust2__long-corner.jpg",
    "setposPage": "https://setpos.gg/zh/dust2/cheat-sheet/long-corner"
  },
  {
    "id": "dust2-smoke-longcross-blue-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A大",
      "A区"
    ],
    "fromZone": "A大蓝箱",
    "zh": "T 方蓝箱旁封 A 大过点烟（纯左键直扔）",
    "shortLabel": "A大过点烟",
    "en": "Long Cross Smoke (Blue)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "A 大蓝箱旁纯左键直扔（占回合 5.5% · 同落点 Top 7%），稳封警家狙位掩护过点上 A 坡。",
    "tech": "原地左键",
    "land": {
      "x": 0.765,
      "y": 0.225
    },
    "nadesImg": "assets/nades/dust2__smoke-longcross-blue-t.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/smoke/long-cross-from-blue-t"
  },
  {
    "id": "dust2-flash-along-outlong-t",
    "type": "flash",
    "subType": "抢点闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "A大"
    ],
    "fromZone": "A门外",
    "zh": "T 方 A 门外抢 A 大高爆闪（原地跳投）",
    "shortLabel": "A大抢控闪",
    "en": "A Long Flash (Outside Long)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "A 门外绿墙旁原地跳投标准闪（占回合 21% · 同落点 Top 3%），全白蓝箱与大坑辅助/自助抢 A 大。",
    "tech": "原地跳投",
    "land": {
      "x": 0.785,
      "y": 0.47
    },
    "nadesImg": "assets/nades/dust2__flash-along-outlong-t.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/flash/a-long-from-outside-long"
  },
  {
    "id": "dust2-flash-longcorner-cross-ct",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "A大"
    ],
    "fromZone": "A大过点",
    "zh": "CT A 大过点反清 A 大拐角闪（纯左键）",
    "shortLabel": "CT反清A大闪",
    "en": "Long Corner Flash (Long Cross)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "A 大过点墙后纯左键直扔（占回合 29% · 同落点 Top 4%），CT 开局抢 A 大最标准反清闪。",
    "tech": "原地左键",
    "land": {
      "x": 0.835,
      "y": 0.44
    },
    "nadesImg": "assets/nades/dust2__flash-longcorner-cross-ct.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/flash/long-corner-from-long-cross-ct-2"
  },
  {
    "id": "dust2-flash-aretake-ctspawn-ct",
    "type": "flash",
    "subType": "回防闪",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "retake",
    "zones": [
      "A区",
      "A大"
    ],
    "fromZone": "CT出生点",
    "zh": "CT 警家蹲投 A 点回防高爆闪（蹲下左键）",
    "shortLabel": "A点回防闪",
    "en": "A Site Retake Flash (CT Spawn)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "警家墙角蹲下左键直扔（占回合 2.6%），高爆覆盖 A 包点且不白回防队友。",
    "tech": "蹲下左键",
    "land": {
      "x": 0.785,
      "y": 0.17
    },
    "nadesImg": "assets/nades/dust2__flash-aretake-ctspawn-ct.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/flash/a-site-retake-from-ct-spawn"
  },
  {
    "id": "dust2-ct-molly-asite-ctspawn",
    "type": "molotov",
    "subType": "防下包火",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "retake",
    "zones": [
      "A区",
      "A大"
    ],
    "fromZone": "CT警家",
    "zh": "CT 警家烧 A 默认防下包火（原地左键）",
    "shortLabel": "警家防下包火",
    "en": "CT A Default Molotov (CT Spawn)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "CT 警家入口木门板正中原地左键直扔，越坡烧满 A 包默认下包箱拖延下包。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.77,
      "y": 0.19
    },
    "nadesImg": "assets/nades/dust2__ct-molly-asite-ctspawn.jpg",
    "nadesPage": "https://csnades.gg/dust2/molotovs/a-site-from-ct-spawn"
  },
  {
    "id": "dust2-ct-molly-short-goose",
    "type": "molotov",
    "subType": "防守火",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "A区",
      "A小"
    ],
    "fromZone": "A包鹅位",
    "zh": "CT 鹅位烧 A 小防 Rush 火（原地跳投）",
    "shortLabel": "A小防Rush火",
    "en": "CT A Short Molotov (Goose)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "A 包后鹅位白花格墙原地跳投，瞄大鹅涂鸦胸口烧断 A 小楼梯出口，阻挡快上平台。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.655,
      "y": 0.275
    },
    "nadesImg": "assets/nades/dust2__ct-molly-short-goose.jpg",
    "nadesPage": "https://csnades.gg/dust2/molotovs/short-from-goose"
  },
  {
    "id": "dust2-b-outside-2exec-t",
    "type": "smoke",
    "subType": "一位多用",
    "side": "t",
    "multiSpot": true,
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B洞",
      "B区"
    ],
    "fromZone": "B洞外墙角",
    "zh": "★ 一位多用：B 洞外一点 2 爆（B 狗洞 + B 门）",
    "shortLabel": "B外一点2爆",
    "en": "Outside B Tunnels 1-Spot 2-Smoke Exec (Window + Doors)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "B 洞外右侧墙角 0.0 单位同像素双原地跳投：① B 狗洞/窗口烟；② B 门烟，落地配合 B 洞闪同步打 B。",
    "tech": "双原地跳投",
    "land": {
      "x": 0.235,
      "y": 0.205
    },
    "nadesImg": "assets/nades/dust2__b-outside-2exec-t.jpg",
    "nadesPage": "https://csnades.gg/dust2/smokes/b-window-from-outside-b-tunnels"
  },
  {
    "id": "dust2-flash-bsite-tunnels-t",
    "type": "flash",
    "subType": "进点闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B洞",
      "B区"
    ],
    "fromZone": "B1层",
    "zh": "B1 层天窗高爆进点闪（配 B 外双烟）",
    "shortLabel": "B天窗闪",
    "en": "B Site Skylight Pop-Flash (Upper Tunnels)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "B1 层内固定点原地跳投过天窗（占 T 回合 4.1%），不白出洞队友，全白包点与狗洞。",
    "tech": "原地跳投",
    "land": {
      "x": 0.18,
      "y": 0.205
    },
    "nadesImg": "assets/nades/dust2__flash-bsite-tunnels-t.jpg",
    "nadesPage": "https://nades.ai/zh/dust2/flash/b-site-from-upper-tunnels"
  },
  {
    "id": "dust2-t-he-middoors-xbox",
    "type": "he",
    "subType": "消耗雷",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "XBOX",
    "zh": "T XBOX 炸中门烟 / 门后雷（原地左键）",
    "shortLabel": "XBOX炸中门雷",
    "en": "T Mid Doors HE (XBox)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "贴紧 XBOX 后墙角瞄绿帆布右上尖角原地左键直扔，直接炸散 CT 中门烟或重创门后近点架枪位。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.455,
      "y": 0.355
    },
    "nadesImg": "assets/nades/dust2__t-he-middoors-xbox.jpg",
    "nadesPage": "https://csnades.gg/dust2/hegrenades/mid-doors-from-xbox"
  },
  {
    "id": "dust2-t-he-short-lower",
    "type": "he",
    "subType": "消耗雷",
    "side": "t",
    "personalCore": true,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "B洞",
      "中路",
      "A小"
    ],
    "fromZone": "B洞下层",
    "zh": "T B 洞下层炸 A 小楼梯雷（原地跳投）",
    "shortLabel": "下B洞炸A小雷",
    "en": "T Short Stairs HE (Lower Tunnels)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "B 洞下层出口右侧石墙角瞄 XBOX 绿帆布右上尖角原地跳投，反弹落 A 小楼梯中段消耗前压与架枪 CT。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.625,
      "y": 0.365
    },
    "nadesImg": "assets/nades/dust2__t-he-short-lower.jpg",
    "nadesPage": "https://csnades.gg/dust2/hegrenades/short-from-lower-tunnels"
  },
  {
    "id": "dust2-t-molly-car-longdoors",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A大",
      "A区"
    ],
    "fromZone": "A门蓝桶",
    "zh": "T A 门烧 A 大车位清点火（原地跳投）",
    "shortLabel": "A门烧车位火",
    "en": "T A Long Car Molotov (Long Doors)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "A 门出口左侧蓝桶墙角瞄卷帘门与小门之间白墙阴影原地跳投，低暴露逼退车位 CT，掩护过点上 A 坡。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.905,
      "y": 0.27
    },
    "nadesImg": "assets/nades/dust2__t-molly-car-longdoors.jpg",
    "nadesPage": "https://csnades.gg/dust2/molotovs/car-from-long-doors"
  },
  {
    "id": "dust2-t-molly-short-lower",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": true,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "B洞",
      "中路",
      "A小"
    ],
    "fromZone": "B洞下层",
    "zh": "T B 洞下层烧 A 小楼梯火（原地跳投）",
    "shortLabel": "下B洞烧A小火",
    "en": "T Short Stairs Molotov (Lower Tunnel)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "与下 B 洞炸 A 小雷完全同站位同瞄点（瞄 XBOX 绿帆布右上尖角原地跳投），烤出 A 小楼梯前压与架枪 CT。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.625,
      "y": 0.34
    },
    "nadesImg": "assets/nades/dust2__t-molly-short-lower.jpg",
    "nadesPage": "https://csnades.gg/dust2/molotovs/short-from-lower-tunnel"
  },
  {
    "id": "dust2-ct-smoke-tunnels-bplat",
    "type": "smoke",
    "subType": "防推烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "B洞",
      "B区"
    ],
    "fromZone": "B包平台铁桶",
    "zh": "CT B 平台封深 B 洞防 Rush 烟（原地跳投）",
    "shortLabel": "深B洞防推烟",
    "en": "CT Deep Tunnels Smoke (B Plat)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "B 包后平台贴油桶与矮墙内角瞄 B 洞门上方木架竖柱交叉处原地跳投，深封 B 洞通道拖延 Rush B。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.17,
      "y": 0.357
    },
    "nadesImg": "assets/nades/dust2__ct-smoke-tunnels-bplat.jpg",
    "nadesPage": "https://csnades.gg/dust2/smokes/deep-tunnels-from-b-plat"
  },
  {
    "id": "dust2-ct-flash-bsite-ctmid",
    "type": "flash",
    "subType": "回防闪",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "retake",
    "zones": [
      "B区",
      "中路"
    ],
    "fromZone": "警中斜坡",
    "zh": "CT 警中纯左键回防 / 反清 B 包闪（原地左键）",
    "shortLabel": "警中回防B闪",
    "en": "CT B Site Retake Pop-Flash (CT Mid)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "警中走向 B 门左侧贴墙角瞄空中斜线与横电线交界原地左键直扔，凌空高爆全白 B 包点与车位 T。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.255,
      "y": 0.215
    },
    "nadesImg": "assets/nades/dust2__ct-flash-bsite-ctmid.jpg",
    "nadesPage": "https://csnades.gg/dust2/flashbangs/b-site-from-ct-mid"
  },
  {
    "id": "dust2-ct-molly-backplat-bdoors",
    "type": "molotov",
    "subType": "回防火",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "retake",
    "zones": [
      "B区"
    ],
    "fromZone": "B门外箱角",
    "zh": "CT B 门外烧 B 平台后点回防火（原地跳投）",
    "shortLabel": "B门烧后平台火",
    "en": "CT Back Plat Retake Molotov (Outside B Doors)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "B 门外侧贴绿布箱子墙角瞄 B 门右框竖边中下段原地跳投，零暴露烧满 B 包后平台与大箱死角。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.145,
      "y": 0.125
    },
    "nadesImg": "assets/nades/dust2__ct-molly-backplat-bdoors.jpg",
    "nadesPage": "https://csnades.gg/dust2/molotovs/back-plat-from-outside-b-doors"
  },
  {
    "id": "dust2-ct-molly-catwalk-middoors",
    "type": "molotov",
    "subType": "防推火",
    "side": "ct",
    "personalCore": false,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "A小",
      "中路"
    ],
    "fromZone": "CT中门后",
    "zh": "CT 中门烧 A 小防推火（原地跳投）",
    "shortLabel": "中门烧A小火",
    "en": "CT Catwalk / A Short Molotov (Mid Doors)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "CT 中门内侧贴石墙与木门夹角瞄左门扇中段铁条铆钉交界原地跳投，烧满 A 小过道阻断快提 A 小。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.56,
      "y": 0.405
    },
    "nadesImg": "assets/nades/dust2__ct-molly-catwalk-middoors.jpg",
    "nadesPage": "https://csnades.gg/dust2/molotovs/catwalk-from-mid-doors"
  },
  {
    "id": "dust2-ct-smoke-botmid-ctmid",
    "type": "smoke",
    "subType": "控图烟",
    "side": "ct",
    "personalCore": false,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "警中卡车木箱",
    "zh": "CT 警中纯左键封中门外 / XBOX 烟（原地左键）",
    "shortLabel": "警中封中门外烟",
    "en": "CT Bottom Mid Smoke (CT Mid)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "警中卡车旁贴大木箱与土墙角瞄中门上方右侧土墙外沿与屋檐拐角原地左键直扔，零暴露封死中门外与 XBOX 前视野。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.475,
      "y": 0.42
    },
    "nadesImg": "assets/nades/dust2__ct-smoke-botmid-ctmid.jpg",
    "nadesPage": "https://csnades.gg/dust2/smokes/bottom-mid-from-ct-mid"
  },
  {
    "id": "dust2-ct-flash-short-short",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": false,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "A小",
      "A区"
    ],
    "fromZone": "A小楼梯陶罐角",
    "zh": "CT A 小楼梯纯左键自助反清闪（原地左键）",
    "shortLabel": "A小自助反清闪",
    "en": "CT Short Pop-Flash (A Short)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "A 小楼梯上方贴陶罐旁墙角瞄远处 CYBER 白房顶竖立小柱顶端原地左键直扔，瞬爆全白 A 小推进 T。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.61,
      "y": 0.365
    },
    "nadesImg": "assets/nades/dust2__ct-flash-short-short.jpg",
    "nadesPage": "https://csnades.gg/dust2/flashbangs/short-from-short"
  },
  {
    "id": "dust2-ct-molly-platbox-bdoors",
    "type": "molotov",
    "subType": "回防火",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "retake",
    "zones": [
      "B区"
    ],
    "fromZone": "B门外白墙角",
    "zh": "CT B 门外烧 B 包大箱回防火（左右键跳投）",
    "shortLabel": "B门烧大箱火",
    "en": "CT B Plat Box Retake Molotov (B Doors)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "B 门外警家侧白墙拐角站定，瞄左门板圆环正上方两道深色木纹间左右键跳投，零暴露烧满 B 包大箱周围与默认下包位，强力辅助回防 B 点。教程点位，无职业使用统计。",
    "tech": "左右键跳投",
    "land": {
      "x": 0.22,
      "y": 0.21
    },
    "nadesImg": "assets/nades/dust2__ct-molly-platbox-bdoors.jpg",
    "nadesPage": "https://csnades.gg/dust2/molotovs/plat-box-from-b-doors"
  },
  {
    "id": "dust2-t-flash-pit-longdoors",
    "type": "flash",
    "subType": "进点闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "early",
    "zones": [
      "A大"
    ],
    "fromZone": "A门内白墙角",
    "zh": "T A 门内墙角纯左键闪 A 大坑（原地左键）",
    "shortLabel": "A门内闪大坑",
    "en": "T A Long Pit Pop-Flash (Long Doors)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "A 门内侧白墙与门框拐角站定，瞄 A 门外蓝色铁桶顶部中心纯左键直扔，零暴露飞出 A 门全白大坑与蓝箱架枪 CT，安全掩护队友拉出 A 大。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.855,
      "y": 0.56
    },
    "nadesImg": "assets/nades/dust2__t-flash-pit-longdoors.jpg",
    "nadesPage": "https://csnades.gg/dust2/flashbangs/pit-from-long-doors"
  },
  {
    "id": "dust2-ct-flash-longdoors-corner",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "early",
    "zones": [
      "A大"
    ],
    "fromZone": "A大拐角卷帘门",
    "zh": "CT A 大拐角纯左键反清 A 门闪（原地左键）",
    "shortLabel": "拐角反清A门闪",
    "en": "CT Long Doors Pop-Flash (Long Corner)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "A 大拐角金属卷帘门墙角卡死站定，瞄墙外绿色电话牌电话图标底部纯左键直扔，零暴露越墙瞬爆全白刚出 A 门的 T，强力辅助 A 大队友反刷。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.875,
      "y": 0.495
    },
    "nadesImg": "assets/nades/dust2__ct-flash-longdoors-corner.jpg",
    "nadesPage": "https://csnades.gg/dust2/flashbangs/long-doors-from-long-corner"
  },
  {
    "id": "dust2-t-smoke-xbox-lowertun",
    "type": "smoke",
    "subType": "控中烟",
    "side": "t",
    "personalCore": true,
    "tier": "A",
    "phase": "mid",
    "zones": [
      "B洞",
      "中路",
      "A小"
    ],
    "fromZone": "下B洞14号箱",
    "zh": "T 下 B 洞纯左键补 XBOX 烟（原地左键）",
    "shortLabel": "下B洞XBOX烟",
    "en": "T XBOX Smoke (Lower Tunnels)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "下 B 洞内 14 号木箱正中央贴箱站定，透过门洞瞄 XBOX 顶沿正中央略上方纯左键直扔，零暴露免跳投补封 XBOX 安全上 A 小或转夹 B。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.475,
      "y": 0.435
    },
    "nadesImg": "assets/nades/dust2__t-smoke-xbox-lowertun.jpg",
    "nadesPage": "https://csnades.gg/dust2/smokes/xbox-from-lower-tunnels"
  },
  {
    "id": "dust2-t-smoke-bdoors-uppertun",
    "type": "smoke",
    "subType": "进点烟",
    "side": "t",
    "personalCore": true,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "B洞",
      "B区"
    ],
    "fromZone": "上B洞小铁箱",
    "zh": "T 上 B 洞纯左键穿天窗封 B 门烟（原地左键）",
    "shortLabel": "上B洞封B门烟",
    "en": "T B Doors Smoke (Upper Tunnels)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "上 B 洞内侧小铁箱正中央贴箱站定，瞄天窗左侧横梁与斜石柱下角正上方纯左键直扔，B 洞内零暴露穿天窗严密封死 B 门，配天窗闪直接提速 B。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.275,
      "y": 0.245
    },
    "nadesImg": "assets/nades/dust2__t-smoke-bdoors-uppertun.jpg",
    "nadesPage": "https://csnades.gg/dust2/smokes/b-doors-from-upper-tunnels-a"
  },
  {
    "id": "dust2-ct-molly-car-bdoors",
    "type": "molotov",
    "subType": "回防火",
    "side": "ct",
    "tier": "S",
    "phase": "retake",
    "zones": [
      "B洞"
    ],
    "fromZone": "B门外小窗",
    "zh": "CT B 门外纯左键烧白车回防火（原地左键）",
    "shortLabel": "B门烧白车火",
    "en": "CT B Car Retake Molotov (B Doors)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "B 门外黄墙小窗正中贴墙站定，瞄门洞上方木梁凹槽底沿原地左键直扔，回防前零暴露烧清 B 包白车死角。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.205,
      "y": 0.292
    },
    "nadesImg": "assets/nades/dust2__ct-molly-car-bdoors.jpg",
    "nadesPage": "https://tactician.it/nades/dust-2/car-flame-from-outside-b-31f90c6c"
  }
]
  },
  {
"slug": "anubis",
"zh": "阿努比斯",
"en": "Anubis",
"priority": "A",
"roleSummary": "全位置覆盖：中路 / 水下 / B 区 / A 区",
"allZones": [
  "中路",
  "水下",
  "A区",
  "B外"
],
"defaultMyZones": {
  "t": [
    "中路",
    "水下"
  ],
  "ct": [
    "中路"
  ]
},
"icon": "assets/icons/anubis.png",
"radar": "assets/radars/anubis.svg",
"nadesHub": "https://nades.ai/zh/anubis/sheets",
"setposHub": "https://setpos.gg/zh/anubis/cheat-sheet",
"utilities": [
  {
    "id": "anubis-conn",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "水下"
    ],
    "fromZone": "T出生点",
    "zh": "水下连接 / 小黑屋快烟",
    "shortLabel": "连接快烟",
    "en": "Con Water Side Insta",
    "proCount": 213,
    "statsSource": "nades.ai",
    "note": "T 控水下的高频开局快烟，切断 CT 水下支援。nades 图有 5 个出生位，切到 setpos 图有 10 个。",
    "spawns": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      9,
      10,
      11
    ],
    "tech": "原地跳投 / W跳投",
    "land": {
      "x": 0.3918,
      "y": 0.6119
    },
    "nadesImg": "assets/nades/anubis__con-water-side-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/anubis/sheets/con-water-side-insta-smokes-t",
    "setposImg": "assets/setpos/anubis__conn.jpg",
    "setposPage": "https://setpos.gg/zh/anubis/cheat-sheet/conn"
  },
  {
    "id": "anubis-mid",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "T出生点",
    "zh": "中门 / Window 开局快烟",
    "shortLabel": "中路快烟",
    "en": "Window / Mid Insta",
    "proCount": 13,
    "statsSource": "nades.ai",
    "note": "开局直封中门狙位，掩护队友过桥控中路与下水。",
    "spawns": [
      2,
      4,
      5,
      6,
      7,
      8,
      11
    ],
    "tech": "原地跳投",
    "land": {
      "x": 0.5088,
      "y": 0.4635
    },
    "nadesImg": "assets/nades/anubis__window-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/anubis/sheets/window-insta-smokes-t",
    "setposImg": "assets/setpos/anubis__mid.jpg",
    "setposPage": "https://setpos.gg/zh/anubis/cheat-sheet/mid"
  },
  {
    "id": "anubis-water-flashes-ct",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路",
      "水下"
    ],
    "fromZone": "天堂红布墙",
    "zh": "CT 天堂反清水下闪（原地左键）",
    "shortLabel": "水下反清闪",
    "en": "Water Flash from Heaven (CT)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "天堂/连接口红布旁贴墙原地左键直扔，直射水下反清跳水 T 抢回控制权。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "flashMeta": {
      "solo": "单人/双人反清",
      "timing": "听见跳水声或配合连接前压",
      "followUp": "爆闪拉水下台阶直架运河与桥下"
    },
    "land": {
      "x": 0.555,
      "y": 0.595
    },
    "nadesImg": "assets/nades/anubis__flash-water-heaven-ct.jpg",
    "nadesPage": "https://csnades.gg/anubis/flashbangs/water-from-heaven"
  },
  {
    "id": "anubis-mid-flashes-t",
    "type": "flash",
    "subType": "自助闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "中桥前废墟",
    "zh": "T 桥前墙角抢中路闪（原地跳投）",
    "shortLabel": "T中路闪",
    "en": "Bridge Mid Flash from Ruins (T)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "中桥前废墟藤蔓石墙角原地跳投，高爆中桥压制中门与双门 CT 对枪。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "flashMeta": {
      "solo": "单人控中可用",
      "timing": "准备过桥抢中路前",
      "followUp": "闪爆后清双门近点与中门"
    },
    "land": {
      "x": 0.54,
      "y": 0.51
    },
    "nadesImg": "assets/nades/anubis__flash-mid-ruins-t.jpg",
    "nadesPage": "https://csnades.gg/anubis/flashbangs/bridge-from-ruins"
  },
  {
    "id": "anubis-mid-flashes-ct",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "中路"
    ],
    "fromZone": "CT中路连接",
    "zh": "CT 连接反清中桥闪（原地跳投）",
    "shortLabel": "CT中路闪",
    "en": "Bridge Flash from Connector (CT)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "CT 中路连接口右侧墙边原地跳投，越门瞬爆反清过桥进攻 T。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "flashMeta": {
      "solo": "步枪/狙击适用",
      "timing": "中门烟快散或听见桥上脚步",
      "followUp": "爆闪瞬间从门边/柱子拉出"
    },
    "land": {
      "x": 0.545,
      "y": 0.44
    },
    "nadesImg": "assets/nades/anubis__flash-mid-ctmid-ct.jpg",
    "nadesPage": "https://csnades.gg/anubis/flashbangs/bridge-from-connector"
  },
  {
    "id": "anubis-con-flashes-t",
    "type": "flash",
    "subType": "自助闪",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "水下"
    ],
    "fromZone": "水下荷叶池",
    "zh": "T 水下反清连接 / 小黑屋闪（原地左键）",
    "shortLabel": "连接闪",
    "en": "Connector Flash from Water (T)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "水下池边贴砖墙原地左键直扔，贴墙瞬爆白掉小黑屋/连接架枪 CT。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "flashMeta": {
      "solo": "单人摸黑屋可用",
      "timing": "下水后准备抢连接控制权",
      "followUp": "紧贴水下墙进门先清两侧近角"
    },
    "land": {
      "x": 0.395,
      "y": 0.575
    },
    "nadesImg": "assets/nades/anubis__flash-con-water-t.jpg",
    "nadesPage": "https://tactician.it/nades/anubis/connector-flash-from-water-76a1a8fa"
  },
  {
    "id": "anubis-con-smokes-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "水下"
    ],
    "fromZone": "匪家小巷",
    "zh": "水下连接 Con 固定点烟",
    "shortLabel": "连接",
    "en": "Con Smokes (T)",
    "proCount": 1008,
    "statsSource": "nades.ai",
    "note": "匪家小巷墙角原地跳投遮挡水下连接（占回合 12% · Top 1% 常用），不挑身位。",
    "land": {
      "x": 0.405,
      "y": 0.595
    },
    "nadesImg": "assets/nades/anubis__con-alley-t.jpg",
    "nadesPage": "https://nades.ai/zh/anubis/smoke/con-water-side-from-alley-corner",
    "tech": "原地跳投"
  },
  {
    "id": "anubis-window-smokes-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "中路"
    ],
    "fromZone": "中路废墟",
    "zh": "中门 Window 固定点烟",
    "shortLabel": "中门",
    "en": "Window Smokes (T)",
    "proCount": 326,
    "statsSource": "nades.ai",
    "note": "中路废墟固定点左右键跳投遮挡中门狙位（占回合 7.8%），控中路核心烟。",
    "land": {
      "x": 0.525,
      "y": 0.46
    },
    "nadesImg": "assets/nades/anubis__window-ruins-t.jpg",
    "nadesPage": "https://nades.ai/zh/anubis/smoke/window-from-ruins-jump-throw-2",
    "tech": "左右键跳投"
  },
  {
    "id": "anubis-molly-bpillar-cat-t",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B区",
      "水下"
    ],
    "fromZone": "水下栈道",
    "zh": "T 方水下栈道烧 B 柱清点火（原地跳投）",
    "shortLabel": "B柱清点火",
    "en": "B Pillar Molotov (Catwalk)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "水下栈道固定点原地跳投（占回合 4.0%），直接逼出 B 点柱后主守 CT。",
    "tech": "原地跳投",
    "land": {
      "x": 0.315,
      "y": 0.495
    },
    "nadesImg": "assets/nades/anubis__molly-bpillar-cat-t.jpg",
    "nadesPage": "https://nades.ai/zh/anubis/molotov/b-pillar-from-catwalk-jump-throw"
  },
  {
    "id": "anubis-molly-abacksite-water-t",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A区",
      "水下"
    ],
    "fromZone": "A外/水下",
    "zh": "T 方水下/小船烧 A 包后点清点火（原地跳投）",
    "shortLabel": "A后点清点火",
    "en": "A Back Site Molotov (Water)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "A 外陶罐旁原地跳投（占回合 5.3%），配合水下 A 双烟烤出包点后方 CT。",
    "tech": "原地跳投",
    "land": {
      "x": 0.755,
      "y": 0.255
    },
    "nadesImg": "assets/nades/anubis__molly-abacksite-water-t.jpg",
    "nadesPage": "https://nades.ai/zh/anubis/molotov/a-back-site-from-water"
  },
  {
    "id": "anubis-b-temple-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B外",
      "水下"
    ],
    "fromZone": "B外废墟",
    "zh": "T 打 B 核心烟：黑屋 / 神庙 Temple 烟",
    "shortLabel": "B神庙烟",
    "en": "B Temple Smoke (Ruins)",
    "proCount": 430,
    "statsSource": "nades.ai",
    "note": "阿努比斯打 B 高频基础烟，B 外废墟蹲下左键直扔遮挡黑屋神庙（3月 430×，占回合 4.6%），超大高清放大瞄点。",
    "tech": "蹲下左键",
    "land": {
      "x": 0.365,
      "y": 0.415
    },
    "nadesImg": "assets/nades/anubis__b-temple-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/anubis/smoke/temple-from-ruins-crouch-throw"
  },
  {
    "id": "anubis-b-left-ct-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B外",
      "水下"
    ],
    "fromZone": "水下栈道",
    "zh": "T 打 B 核心烟：B 警家左侧 Left Side 烟",
    "shortLabel": "B警家左烟",
    "en": "B Left Side Smoke (Catwalk)",
    "proCount": 339,
    "statsSource": "nades.ai",
    "note": "水下栈道原地跳投遮挡 B 警家左侧通道（3月 339×，占回合 4.4%），配合神庙烟夹 B 极稳。",
    "tech": "原地跳投",
    "land": {
      "x": 0.305,
      "y": 0.41
    },
    "nadesImg": "assets/nades/anubis__b-left-ct-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/anubis/smoke/b-left-side-from-catwalk"
  },
  {
    "id": "anubis-a-heaven-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "A区",
      "中路"
    ],
    "fromZone": "A外小船",
    "zh": "T 打 A 核心烟：A 天堂 Heaven 烟（小船固定点）",
    "shortLabel": "小船天堂烟",
    "en": "A Heaven Smoke (Boat)",
    "proCount": 676,
    "statsSource": "nades.ai",
    "note": "A 外小船固定点原地跳投遮挡 A 天堂狙位（676× 职业投掷，占 T 回合 6.7%）。",
    "tech": "原地跳投",
    "land": {
      "x": 0.655,
      "y": 0.255
    },
    "nadesImg": "assets/nades/anubis__a-heaven-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/anubis/smoke/heaven-from-boat"
  },
  {
    "id": "anubis-a-camera-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "A区"
    ],
    "fromZone": "A外落差位",
    "zh": "T 打 A 核心烟：摄像头 Camera 烟（落差位）",
    "shortLabel": "A摄像头烟",
    "en": "A Camera Smoke (Drop)",
    "proCount": 391,
    "statsSource": "nades.ai",
    "note": "A 外落差位原地左键直扔遮挡摄像头（3月 391×，占回合 3.2%），打 A 爆弹切断连接协防。",
    "tech": "原地左键",
    "land": {
      "x": 0.675,
      "y": 0.325
    },
    "nadesImg": "assets/nades/anubis__a-camera-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/anubis/smoke/camera-from-drop-drop"
  },
  {
    "id": "anubis-stairs",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": false,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "水下"
    ],
    "fromZone": "CT出生点",
    "zh": "水下楼梯快烟",
    "shortLabel": "楼梯",
    "en": "T Stairs Insta",
    "proCount": 769,
    "statsSource": "nades.ai",
    "note": "CT 抢水下高频快烟，开局遮挡 T 进水下台阶视野。",
    "spawns": [
      2,
      3,
      4,
      5
    ],
    "tech": "原地跳投",
    "land": {
      "x": 0.6778,
      "y": 0.6476
    },
    "nadesImg": "assets/nades/anubis__t-stairs-insta-smokes-ct.webp",
    "nadesPage": "https://nades.ai/zh/anubis/sheets/t-stairs-insta-smokes-ct",
    "setposImg": "assets/setpos/anubis__stairs.jpg",
    "setposPage": "https://setpos.gg/zh/anubis/cheat-sheet/stairs"
  },
  {
    "id": "anubis-shallow-stairs",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": false,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "水下"
    ],
    "fromZone": "CT出生点",
    "zh": "近拱门 / 浅楼梯快烟",
    "shortLabel": "浅楼梯",
    "en": "Close Arches Insta",
    "proCount": 212,
    "statsSource": "nades.ai",
    "note": "落点更靠拱门，配合 CT 单人前压抢水下极稳。",
    "spawns": [
      2,
      3,
      4,
      5
    ],
    "tech": "原地跳投 / 蹲跳投",
    "land": {
      "x": 0.6601,
      "y": 0.6115
    },
    "nadesImg": "assets/nades/anubis__t-stairs-close-arches-insta-smokes-ct.webp",
    "nadesPage": "https://nades.ai/zh/anubis/sheets/t-stairs-close-arches-insta-smokes-ct",
    "setposImg": "assets/setpos/anubis__shallow-stairs.jpg",
    "setposPage": "https://setpos.gg/zh/anubis/cheat-sheet/shallow-stairs"
  },
  {
    "id": "anubis-outside-conn",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "水下",
      "中路"
    ],
    "fromZone": "T出生点",
    "zh": "连接近中路 / 外口烟",
    "shortLabel": "连接外",
    "en": "Close Mid Con Insta",
    "proCount": 123,
    "statsSource": "nades.ai",
    "note": "落点偏外口近中路，防止 CT 借连接烟混出反清。",
    "spawns": [
      1,
      2,
      5,
      6,
      8,
      11
    ],
    "tech": "原地跳投",
    "land": {
      "x": 0.444,
      "y": 0.6079
    },
    "nadesImg": "assets/nades/anubis__con-water-side-close-mid-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/anubis/sheets/con-water-side-close-mid-insta-smokes-t",
    "setposImg": "assets/setpos/anubis__outside-conn.jpg",
    "setposPage": "https://setpos.gg/zh/anubis/cheat-sheet/outside-conn"
  },
  {
    "id": "anubis-t-stairs-bct-ct",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "水下",
      "中路"
    ],
    "fromZone": "B警家",
    "zh": "CT 水下楼梯固定点烟",
    "shortLabel": "水下楼梯烟",
    "en": "CT T Stairs Smoke (B CT)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "不挑出生位！B 警家墙角原地跳投遮挡水下楼梯，辅助前压抢水下。",
    "tech": "原地跳投",
    "land": {
      "x": 0.678,
      "y": 0.648
    },
    "nadesImg": "assets/nades/anubis__t-stairs-bct-ct.jpg",
    "nadesPage": "https://nades.ai/zh/anubis/smoke/t-stairs-from-b-ct"
  },
  {
    "id": "anubis-b-main-ctcave-ct",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "B区"
    ],
    "fromZone": "黑屋",
    "zh": "CT 黑屋封 B 主门防推烟",
    "shortLabel": "B主防推烟",
    "en": "CT B Main Smoke (CT Cave)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "黑屋安全位纯左键直封 B 主门，低暴露风险拖延 T 方打 B 节奏。",
    "tech": "原地左键",
    "land": {
      "x": 0.285,
      "y": 0.56
    },
    "nadesImg": "assets/nades/anubis__b-main-ctcave-ct.jpg",
    "nadesPage": "https://nades.ai/zh/anubis/smoke/b-main-from-ct-cave"
  },
  {
    "id": "anubis-ct-molly-bdefault-sniper",
    "type": "molotov",
    "subType": "防下包火",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "retake",
    "zones": [
      "B区"
    ],
    "fromZone": "B狙位",
    "zh": "CT B 狙位烧 B 默认下包火（原地左键）",
    "shortLabel": "B默认防下包火",
    "en": "CT B Default Molotov (Sniper)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "B 狙位通道左侧墙角原地左键直扔，烧满 B 柱旁默认下包位拖延下包。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.295,
      "y": 0.465
    },
    "nadesImg": "assets/nades/anubis__ct-molly-bdefault-sniper.jpg",
    "nadesPage": "https://csnades.gg/anubis/molotovs/b-default-from-sniper"
  },
  {
    "id": "anubis-ct-molly-con-pillar",
    "type": "molotov",
    "subType": "防守火",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "水下",
      "B区"
    ],
    "fromZone": "B包彩绘柱",
    "zh": "CT B 柱角烧小黑屋 / 连接火（原地左键）",
    "shortLabel": "烧小黑屋火",
    "en": "CT Connector Molotov (B Pillar)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "B 包彩绘石柱旁原地左键直扔，穿过天窗开口烧透小黑屋/连接防夹 B（与炸小黑屋雷同点同瞄）。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.39,
      "y": 0.55
    },
    "nadesImg": "assets/nades/anubis__ct-molly-con-pillar.jpg",
    "nadesPage": "https://tactician.it/nades/anubis/connector-molly-87442e01"
  },
  {
    "id": "anubis-ct-he-con-pillar",
    "type": "he",
    "subType": "消耗雷",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "水下",
      "B区"
    ],
    "fromZone": "B包彩绘柱",
    "zh": "CT B 柱角炸小黑屋 / 连接雷（原地左键）",
    "shortLabel": "炸小黑屋雷",
    "en": "CT Connector HE (B Pillar)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "B 包彩绘石柱旁原地左键直扔，与烧小黑屋火完全同点同瞄，高伤消耗进连接夹 B 的 T。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.455,
      "y": 0.566
    },
    "nadesImg": "assets/nades/anubis__ct-he-con-pillar.jpg",
    "nadesPage": "https://tactician.it/nades/anubis/connector-he-f74aa077"
  },
  {
    "id": "anubis-ct-he-amain-plat",
    "type": "he",
    "subType": "消耗雷",
    "side": "ct",
    "personalCore": false,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "A区"
    ],
    "fromZone": "A包平台",
    "zh": "CT A 台炸 A 大消耗雷（原地跳投）",
    "shortLabel": "炸A大雷",
    "en": "CT A Main HE (A Plat)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "A 平台红布角原地跳投，飞越矮墙消耗 A 大门外集结准备提速的 T。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.765,
      "y": 0.445
    },
    "nadesImg": "assets/nades/anubis__ct-he-amain-plat.jpg",
    "nadesPage": "https://csnades.gg/anubis/hegrenades/a-main-from-plat"
  },
  {
    "id": "anubis-b-tspawn-3exec-t",
    "type": "smoke",
    "subType": "一位多用",
    "side": "t",
    "multiSpot": true,
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B区"
    ],
    "fromZone": "匪家石柱角",
    "zh": "★ 一位多用：匪家 B 点一点 3 爆（神庙 + 左侧 + 小黑屋）",
    "shortLabel": "匪家B3爆",
    "en": "T Spawn 1-Spot 3-Smoke B Exec (Temple + Left + EBox)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "T 出生点左侧石柱夹角 0.0 单位同像素全原地跳投：① 黑屋神庙；② B 警家左侧；③ 小黑屋连接 EBox。",
    "tech": "全原地跳投",
    "land": {
      "x": 0.335,
      "y": 0.445
    },
    "nadesImg": "assets/nades/anubis__b-tspawn-3exec-t.jpg",
    "nadesPage": "https://csnades.gg/anubis/smokes/temple-from-t-spawn"
  },
  {
    "id": "anubis-b-ruins-4exec-t",
    "type": "smoke",
    "subType": "一位多用",
    "side": "t",
    "multiSpot": true,
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B区"
    ],
    "fromZone": "B外废墟铁窗",
    "zh": "★ 一位多用：B 外废墟 3 烟 + 1 闪（小黑屋 + 后点 + B 柱 + 闪）",
    "shortLabel": "废墟3烟1闪",
    "en": "Ruins 1-Spot 3 Smokes + Pop-Flash B Exec",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "贴紧 B 外废墟铁栅栏小窗正中（误差 ≤0.8 单位）：① 小黑屋（左键）；② 后点（跳投）；③ B 柱（左键）；④ B 点高爆进点闪（左键）。",
    "tech": "原地左键 / 跳投",
    "land": {
      "x": 0.315,
      "y": 0.5
    },
    "nadesImg": "assets/nades/anubis__b-ruins-4exec-t.jpg",
    "nadesPage": "https://csnades.gg/anubis/smokes/ebox-from-ruins"
  },
  {
    "id": "anubis-a-water-2exec-t",
    "type": "smoke",
    "subType": "一位多用",
    "side": "t",
    "multiSpot": true,
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A区",
      "水下"
    ],
    "fromZone": "水下台阶角",
    "zh": "★ 一位多用：水下 A 点一点 2 爆（A 天堂 + A 平台）",
    "shortLabel": "水下A2爆",
    "en": "Water 1-Spot 2-Smoke A Exec (Heaven + Platform)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "水下 A 侧石阶墙角 0.0 单位同像素双原地跳投：① A 天堂高台狙位；② A 包平台前切割连接协防。",
    "tech": "双原地跳投",
    "land": {
      "x": 0.725,
      "y": 0.285
    },
    "nadesImg": "assets/nades/anubis__a-water-2exec-t.jpg",
    "nadesPage": "https://csnades.gg/anubis/smokes/heaven-from-water-b"
  },
  {
    "id": "anubis-flash-asite-boat-t",
    "type": "flash",
    "subType": "进点闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A区"
    ],
    "fromZone": "A外小船",
    "zh": "小船位 A 点高爆进点闪（配水下双烟）",
    "shortLabel": "A小船闪",
    "en": "A Site Pop-Flash (Boat)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "A 外小船门口原地跳投（占 T 回合 1.9%），配合水下天堂+平台双烟同步拉出 A 大。",
    "tech": "原地跳投",
    "land": {
      "x": 0.745,
      "y": 0.255
    },
    "nadesImg": "assets/nades/anubis__flash-asite-boat-t.jpg",
    "nadesPage": "https://nades.ai/zh/anubis/flash/a-site-from-boat-jump-throw"
  },
  {
    "id": "anubis-t-he-bpillar-ruins",
    "type": "he",
    "subType": "消耗雷",
    "side": "t",
    "personalCore": true,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "B区"
    ],
    "fromZone": "B外废墟",
    "zh": "T B 废墟炸 B 柱消耗雷（原地跳投）",
    "shortLabel": "废墟炸B柱雷",
    "en": "T B Pillar HE (Ruins)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "B 外废墟红砖墙角瞄双石柱正中间横梁原地跳投，直炸 B 包柱子主守 CT，配合打 B 爆弹消耗极稳。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.32,
      "y": 0.515
    },
    "nadesImg": "assets/nades/anubis__t-he-bpillar-ruins.jpg",
    "nadesPage": "https://csnades.gg/anubis/hegrenades/b-pillar-from-ruins"
  },
      {
        "id": "anubis-ct-smoke-amain-asite",
        "type": "smoke",
        "subType": "常规烟",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "midround",
        "zones": [
          "A区"
        ],
        "fromZone": "A包橙布后",
        "zh": "CT A 包橙布后封 A 大门烟（原地左键）",
        "shortLabel": "A包封A大门烟",
        "en": "CT A Main Smoke (A Site)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "A 包石柱旁橙布左侧拐角零暴露站定，瞄橙布旁绿藤上方铁架缺口处原地左键，严密封死 A 大门入口拖延进攻。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.794,
          "y": 0.415
        },
        "nadesImg": "assets/nades/anubis__ct-smoke-amain-asite.jpg",
        "nadesPage": "https://tactician.it/nades/anubis/main-smoke-from-a-site-7f20658f"
      },
      {
        "id": "anubis-ct-molly-amain-camera",
        "type": "molotov",
        "subType": "防守火",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "early",
        "zones": [
          "A区"
        ],
        "fromZone": "摄像头墙角",
        "zh": "CT 摄像头烧 A 大门防 Rush 火（左右键跳投）",
        "shortLabel": "摄像头烧A大火",
        "en": "CT A Main Entrance Molotov (Camera)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "躲在 A 摄像头内侧石墙拐角零暴露站定，瞄右侧砖墙横梁竖缝交界处左右键跳投，精准烧满 A 大门口与小船石阶阻断提速。教程点位，无职业使用统计。",
        "tech": "左右键跳投",
        "land": {
          "x": 0.752,
          "y": 0.485
        },
        "nadesImg": "assets/nades/anubis__ct-molly-amain-camera.jpg",
        "nadesPage": "https://tactician.it/nades/anubis/a-main-entrance-molly-from-camera-76def574"
      },
      {
        "id": "anubis-ct-flash-asite-heaven",
        "type": "flash",
        "subType": "回防闪",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "retake",
        "zones": [
          "A区"
        ],
        "fromZone": "A天堂",
        "zh": "CT 天堂窗反清 / 回防 A 包闪（原地跳投）",
        "shortLabel": "天堂回防A包闪",
        "en": "CT A Site / Headshot Retake Flash (Heaven)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "A 天堂后侧彩绘石柱旁站定，瞄天堂石阶顶端与墙面交角原地跳投，穿窗口高爆全白 A 包点与爆头位且不白天堂队友。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.71,
          "y": 0.295
        },
        "nadesImg": "assets/nades/anubis__ct-flash-asite-heaven.jpg",
        "nadesPage": "https://tactician.it/nades/anubis/headshot-flash-from-heaven-2-d45ece89"
      },
      {
        "id": "anubis-ct-smoke-bridge-mid",
        "type": "smoke",
        "subType": "常规烟",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "early",
        "zones": [
          "中路"
        ],
        "fromZone": "中门木箱",
        "zh": "CT 中门木箱纯左键封中桥烟（原地左键）",
        "shortLabel": "中门封中桥烟",
        "en": "CT Bridge Smoke (Mid)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "CT 中门旁木箱左端角站定，瞄中门石柱右边缘上沿处纯左键直扔，秒封中桥通道截断 T 抢中，中路步枪与狙击控中必会。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.525,
          "y": 0.55
        },
        "nadesImg": "assets/nades/anubis__ct-smoke-bridge-mid.jpg",
        "nadesPage": "https://csnades.gg/anubis/smokes/bridge-from-mid"
      },
      {
        "id": "anubis-ct-flash-blong-ct",
        "type": "flash",
        "subType": "反清闪",
        "side": "ct",
        "personalCore": false,
        "tier": "A",
        "phase": "midround",
        "zones": [
          "B区",
          "B外"
        ],
        "fromZone": "CT警家",
        "zh": "CT 警家高抛反清 B 外 / B 长闪（原地跳投）",
        "shortLabel": "警家反清B外闪",
        "en": "CT B Long Flash (CT Spawn)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "CT 警家走廊左侧石墙边站定，瞄右侧石柱顶檐左上拐角原地跳投，翻越外墙高爆全白 B 外废墟与 B 长架枪 T，掩护 B 点队友前压或反清。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.265,
          "y": 0.625
        },
        "nadesImg": "assets/nades/anubis__ct-flash-blong-ct.jpg",
        "nadesPage": "https://csnades.gg/anubis/flashbangs/b-long-from-ct"
      },
      {
        "id": "anubis-t-molly-plat-amain",
        "type": "molotov",
        "subType": "清点火",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "execute",
        "zones": [
          "A大",
          "A区"
        ],
        "fromZone": "A大红砖角",
        "zh": "T A 大纯左键烧 A 平台清点火（原地左键）",
        "shortLabel": "A大烧A平台火",
        "en": "T A Plat Molotov (A Main)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "A 大门外左侧红砖墙角站定，瞄前方石柱顶与浅蓝屋檐交界处纯左键直扔，零暴露烧满 A 包高台与阶梯口架枪位。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.77,
          "y": 0.56
        },
        "nadesImg": "assets/nades/anubis__t-molly-plat-amain.jpg",
        "nadesPage": "https://csnades.gg/anubis/molotovs/plat-from-a-main"
      },
      {
        "id": "anubis-t-molly-asite-water",
        "type": "molotov",
        "subType": "清点火",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "execute",
        "zones": [
          "水下",
          "A区"
        ],
        "fromZone": "水下木桶顶",
        "zh": "T 水下木桶烧 A 包点清点火（原地跳投）",
        "shortLabel": "水下烧A包火",
        "en": "T A Site Molotov (Water)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "站上水下墙角木桶顶面，瞄受光石墙砖缝十字交点原地跳投，水下安全位远程烧清 A 包主掩体与柱前站位，配水下 A 双烟成套打 A。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.79,
          "y": 0.45
        },
        "nadesImg": "assets/nades/anubis__t-molly-asite-water.jpg",
        "nadesPage": "https://csnades.gg/anubis/molotovs/a-site-from-water"
      },
      {
        "id": "anubis-ct-smoke-bmain-ctspawn",
        "type": "smoke",
        "subType": "防守烟",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "early",
        "zones": [
          "B区"
        ],
        "fromZone": "CT警家石墙角",
        "zh": "CT 警家固定点封 B 主门烟（原地跳投）",
        "shortLabel": "警家封B主门烟",
        "en": "CT B Main Smoke (CT Spawn)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "CT 警家靠海石墙内拐角站定，瞄石墙顶部砖块右上角缝隙交汇处原地跳投，开局或轮换零暴露远程封死 B 主门入口，防快提打 B。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.305,
          "y": 0.575
        },
        "nadesImg": "assets/nades/anubis__ct-smoke-bmain-ctspawn.jpg",
        "nadesPage": "https://csnades.gg/anubis/smokes/b-main-from-ct-spawn"
      },
      {
        "id": "anubis-t-flash-bsite-ruins",
        "type": "flash",
        "subType": "进点闪",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "execute",
        "zones": [
          "B区",
          "B外"
        ],
        "fromZone": "B外废墟铁栏门",
        "zh": "T 废墟纯左键进 B 包高爆闪（原地左键）",
        "shortLabel": "废墟进B高爆闪",
        "en": "T B Site Pop-Flash (Ruins)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "B 外废墟拱形铁栏门正中央贴壁站定，瞄中石柱顶莲花柱头左侧阴影棱角纯左键直扔，越柱凌空高爆全白 B 柱、后点与神庙口架枪 CT。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.305,
          "y": 0.495
        },
        "nadesImg": "assets/nades/anubis__t-flash-bsite-ruins.jpg",
        "nadesPage": "https://csnades.gg/anubis/flashbangs/b-site-from-ruins"
      },
      {
        "id": "anubis-ct-smoke-bridge-ctspawn",
        "type": "smoke",
        "subType": "控中烟",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "early",
        "zones": [
          "中路"
        ],
        "fromZone": "CT警家水岸角",
        "zh": "CT 警家水岸角封中桥核心烟（原地跳投）",
        "shortLabel": "警家中桥烟",
        "en": "CT Mid Bridge Smoke (CT Spawn)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "CT 警家靠水石拱门墙角卡死站定，瞄石拱门顶右侧突出砂岩檐角尖端原地跳投，开局零暴露远程封死中桥视野，辅助中路步枪/狙击稳控。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.505,
          "y": 0.525
        },
        "nadesImg": "assets/nades/anubis__ct-smoke-bridge-ctspawn.jpg",
        "nadesPage": "https://csnades.gg/anubis/smokes/bridge-from-ct-spawn"
      },
      {
        "id": "anubis-ct-smoke-canals-ctspawn",
        "type": "smoke",
        "subType": "防守烟",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "early",
        "zones": [
          "水下",
          "中路"
        ],
        "fromZone": "CT警家水岸角",
        "zh": "CT 警家水岸角封水下运河烟（原地跳投）",
        "shortLabel": "警家运河烟",
        "en": "CT Water / Canals Smoke (CT Spawn)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "与警家中桥烟同墙角站定，瞄拱门顶雕花石块正下方石檐下缘原地跳投，开局零暴露封断水下运河推进与连接夹击节奏。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.655,
          "y": 0.615
        },
        "nadesImg": "assets/nades/anubis__ct-smoke-canals-ctspawn.jpg",
        "nadesPage": "https://csnades.gg/anubis/smokes/canals-from-ct-spawn"
      },
      {
        "id": "anubis-t-molly-middoors-bridge",
        "type": "molotov",
        "subType": "控中清点火",
        "side": "t",
        "tier": "S",
        "phase": "opening",
        "zones": [
          "中路"
        ],
        "fromZone": "中桥石栏",
        "zh": "T 中桥纯左键烧中门清点火（原地左键）",
        "shortLabel": "中桥烧中门火",
        "en": "T Mid Doors Molotov (Bridge)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "中桥石栏杆内角贴紧站定，瞄蓝纹石塔右上凸起阶角原地左键直扔，零暴露烧退中门近架 CT 稳拿中路控制权。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.515,
          "y": 0.485
        },
        "nadesImg": "assets/nades/anubis__t-molly-middoors-bridge.jpg",
        "nadesPage": "https://csnades.gg/anubis/molotovs/mid-doors-from-bridge"
      }
]
  },
  {
"slug": "mirage",
"zh": "荒漠迷城",
"en": "Mirage",
"priority": "B",
"roleSummary": "全位置覆盖：中路 / 下水道 / 拱门 / VIP / A 区 / B 区",
"allZones": [
  "中路",
  "VIP",
  "拱门",
  "A区",
  "B区",
  "B小",
  "下水道"
],
"defaultMyZones": {
  "t": [
    "下水道",
    "中路",
    "VIP",
    "A区"
  ],
  "ct": [
    "拱门",
    "VIP",
    "A区"
  ]
},
"icon": "assets/icons/mirage.png",
"radar": "assets/radars/mirage.svg",
"nadesHub": "https://nades.ai/zh/mirage/sheets",
"setposHub": "https://setpos.gg/zh/mirage/cheat-sheet",
"utilities": [
  {
    "id": "mirage-a-ct-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A区"
    ],
    "fromZone": "A1坡",
    "zh": "T 打 A 必会烟：警家票亭 CT 烟",
    "shortLabel": "A警家烟",
    "en": "A CT Smoke (Ramp)",
    "proCount": 675,
    "statsSource": "nades.ai",
    "note": "迷城天梯打 A 高频常规烟，A1 坡墙边原地跳投遮挡警家票亭大狙（675× 职业投掷），超大高清放大瞄点。",
    "tech": "原地跳投",
    "land": {
      "x": 0.435,
      "y": 0.77
    },
    "nadesImg": "assets/nades/mirage__a-ct-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/smoke/ct-from-ramp-jump-throw-3"
  },
  {
    "id": "mirage-a-stairs-troof-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A区",
      "拱门"
    ],
    "fromZone": "T屋顶",
    "zh": "T 打 A 常用烟：屋顶原地左键跳台烟（免跳投）",
    "shortLabel": "屋顶跳台烟",
    "en": "A Stairs Smoke (T Roof Standing)",
    "proCount": 459,
    "statsSource": "nades.ai",
    "note": "T 屋顶左侧柱纯原地左键直扔遮挡跳台（459× 职业投掷），免跳投且与屋顶拱门烟同区域衔接。",
    "tech": "原地左键",
    "land": {
      "x": 0.538,
      "y": 0.628
    },
    "nadesImg": "assets/nades/mirage__a-stairs-troof-t.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/smoke/stairs-from-t-roof-t"
  },
  {
    "id": "mirage-a-stairs-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A区",
      "拱门"
    ],
    "fromZone": "T出生点",
    "zh": "T 打 A 常用烟：匪家跳投跳台烟",
    "shortLabel": "匪家跳台烟",
    "en": "A Stairs Smoke (T Spawn)",
    "proCount": 508,
    "statsSource": "nades.ai",
    "note": "匪家固定角落原地跳投遮挡 A 跳台（508× 职业投掷，占回合 4.1%），适合在匪家安全位提前出手。",
    "tech": "原地跳投",
    "land": {
      "x": 0.538,
      "y": 0.628
    },
    "nadesImg": "assets/nades/mirage__a-stairs-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/smoke/stairs-from-t-spawn"
  },
  {
    "id": "mirage-a-jungle-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "拱门",
      "A区"
    ],
    "fromZone": "T屋顶",
    "zh": "T 打 A 必会烟：拱门 Jungle 烟（T 屋顶）",
    "shortLabel": "拱门Jungle烟",
    "en": "A Jungle Smoke (T Roof)",
    "proCount": 1615,
    "statsSource": "nades.ai",
    "note": "全段位常用！T 屋顶原地跳投遮挡拱门与 Jungle 狙位（1,615× 职业投掷，占 T 回合 8.0%）。",
    "tech": "原地跳投",
    "land": {
      "x": 0.465,
      "y": 0.615
    },
    "nadesImg": "assets/nades/mirage__a-jungle-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/smoke/jungle-from-t-roof-jump-throw"
  },
  {
    "id": "mirage-top-mid-regular-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路",
      "下水道"
    ],
    "fromZone": "T出生点",
    "zh": "T 中路近点 Top Mid 常规烟（不挑身位）",
    "shortLabel": "匪家中路烟",
    "en": "Regular Top Mid Smoke (T Spawn)",
    "proCount": 4208,
    "statsSource": "nades.ai",
    "note": "单排控中路/下水道第一实用烟！匪家固定点原地左键直扔不挑身位（4,208× 职业投掷，占 T 回合 15%）。",
    "tech": "原地左键",
    "land": {
      "x": 0.58,
      "y": 0.435
    },
    "nadesImg": "assets/nades/mirage__top-mid-regular-t.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/smoke/top-mid-from-t-spawn-t-6"
  },
  {
    "id": "mirage-vip-cart-regular-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "VIP",
      "中路",
      "下水道"
    ],
    "fromZone": "中路货车",
    "zh": "T 中路货车常规补 VIP 烟（无需记身位）",
    "shortLabel": "货车VIP烟",
    "en": "Regular Window Smoke (Top Mid Cart)",
    "proCount": 605,
    "statsSource": "nades.ai",
    "note": "背不下出生位快烟时的最佳替代！中路货车安全位原地左键遮挡 VIP 窗口（3月 605×，占 T 回合 10%）。",
    "tech": "原地左键",
    "land": {
      "x": 0.41,
      "y": 0.468
    },
    "nadesImg": "assets/nades/mirage__vip-cart-regular-t.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/smoke/window-from-top-mid-standing-throw"
  },
  {
    "id": "mirage-connector-tspawn-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "拱门",
      "中路",
      "下水道"
    ],
    "fromZone": "T出生点",
    "zh": "T 匪家封拱门 Connector 烟（控中 / 夹 A）",
    "shortLabel": "匪家拱门烟",
    "en": "Connector Smoke (T Spawn)",
    "proCount": 595,
    "statsSource": "nades.ai",
    "note": "匪家固定点原地跳投遮挡拱门（3月 595×，占 T 回合 10%），配合中路烟轻松下水道或中路夹 B。",
    "tech": "原地跳投",
    "land": {
      "x": 0.495,
      "y": 0.538
    },
    "nadesImg": "assets/nades/mirage__connector-tspawn-t.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/smoke/connector-from-t-spawn-jump-throw"
  },
  {
    "id": "mirage-b-market-window-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "B区"
    ],
    "fromZone": "B二楼",
    "zh": "T 打 B 爆弹必会烟：超市窗口 Market Window",
    "shortLabel": "B超市窗烟",
    "en": "B Market Window Smoke (B Apts)",
    "proCount": 1438,
    "statsSource": "nades.ai",
    "note": "打 B 高频常规烟，B 二楼安全位原地跳投遮挡超市窗口狙击（1,438× 职业投掷，占 T 回合 7.2%）。",
    "tech": "原地跳投",
    "land": {
      "x": 0.3,
      "y": 0.379
    },
    "nadesImg": "assets/nades/mirage__b-market-window-t.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/smoke/market-window-from-b-apartments-jump-throw"
  },
  {
    "id": "mirage-ct-a-ramp-smoke",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "A区",
      "拱门"
    ],
    "fromZone": "CT警家",
    "zh": "CT 警家补 A1 坡烟（守 A 拖延必会）",
    "shortLabel": "CT A1坡补烟",
    "en": "CT A Ramp Smoke (CT)",
    "proCount": 289,
    "statsSource": "nades.ai",
    "note": "守 A 步枪常用！警家侧安全位原地左键稳补 A1 坡烟（3月 289×，占 CT 回合 4.8%），低暴露风险拖延进攻。",
    "tech": "原地左键",
    "land": {
      "x": 0.655,
      "y": 0.72
    },
    "nadesImg": "assets/nades/mirage__ct-a-ramp-smoke.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/smoke/ramp-from-ct"
  },
  {
    "id": "mirage-flash-top-mid-cubby-t",
    "type": "flash",
    "subType": "自助闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路",
      "下水道"
    ],
    "fromZone": "中路凹槽",
    "zh": "T 中路凹槽自助闪（纯左键直扔）",
    "shortLabel": "中路凹槽闪",
    "en": "Top Mid Solo Flash (Cubby)",
    "proCount": 2202,
    "statsSource": "nades.ai",
    "note": "中路右侧门洞凹槽纯原地左键高空爆闪（2,202× 职业投掷，占 T 回合 8.5%），单排控中路/下水道极易上手。",
    "flashMeta": {
      "solo": "单人自助控中",
      "timing": "准备出中路抢箱子或反清前压 CT 时",
      "followUp": "爆闪瞬间切枪拉出先清中路近点与拱门口"
    },
    "tech": "原地左键",
    "land": {
      "x": 0.52,
      "y": 0.435
    },
    "nadesImg": "assets/nades/mirage__flash-top-mid-cubby-t.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/flash/top-mid-from-cubby"
  },
  {
    "id": "mirage-flash-ramp-lamp-t",
    "type": "flash",
    "subType": "自助闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A区"
    ],
    "fromZone": "A1坡",
    "zh": "T A1 坡灯罩瞬爆自助闪（单人出 A1）",
    "shortLabel": "A1灯罩闪",
    "en": "Ramp Lamp Pop-Flash (Ramp)",
    "proCount": 1925,
    "statsSource": "nades.ai",
    "note": "A1 坡贴墙纯原地左键直扔（1,925× 职业投掷，占 T 回合 6.4% · 15% 致盲击杀），白掉俄罗斯方块与包点直架。",
    "flashMeta": {
      "solo": "单人自助出 A1",
      "timing": "准备单独探头抢方块或配合爆弹进 A1 前",
      "followUp": "闪爆瞬间贴右墙拉出优先清死角与三明治"
    },
    "tech": "原地左键",
    "land": {
      "x": 0.625,
      "y": 0.705
    },
    "nadesImg": "assets/nades/mirage__flash-ramp-lamp-t.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/flash/ramp-lamp-from-ramp"
  },
  {
    "id": "mirage-flash-ramp-jungle-ct",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "拱门",
      "A区"
    ],
    "fromZone": "跳台侧",
    "zh": "CT 跳台反清 A1 坡高爆闪（纯左键直扔）",
    "shortLabel": "跳台反清A1闪",
    "en": "CT Ramp Flash (Stairs)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "A 跳台安全位纯左键直扔（免 W 跳 · 同落点 Top 23%），帮包点队友或自己反清 A1 推进。",
    "tech": "原地左键",
    "land": {
      "x": 0.64,
      "y": 0.735
    },
    "nadesImg": "assets/nades/mirage__flash-ramp-jungle-ct.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/flash/ramp-from-stairs"
  },
  {
    "id": "mirage-flash-mid-window-ct",
    "type": "flash",
    "subType": "自助闪",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "VIP",
      "中路"
    ],
    "fromZone": "VIP窗内",
    "zh": "CT VIP 窗内单人反清中路闪",
    "shortLabel": "VIP反清中路闪",
    "en": "CT Mid Pop-Flash (Window)",
    "proCount": 404,
    "statsSource": "nades.ai",
    "note": "VIP 窗后卡紧木凳蹲下右键跳投（404× 职业投掷），不露身位弹出窗外反清中路与下水道口。",
    "flashMeta": {
      "solo": "VIP 步枪/狙击自助",
      "timing": "中路烟散或对方架死 VIP 窗口准备抢中时",
      "followUp": "闪爆瞬间站起拉窗直架中路箱子与椅子，防拱门偷侧身"
    },
    "tech": "蹲下右键跳投",
    "land": {
      "x": 0.445,
      "y": 0.455
    },
    "nadesImg": "assets/nades/mirage__flash-mid-window-ct.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/flash/mid-from-window-crouch-jump-throw"
  },
  {
    "id": "mirage-molly-stairs-ramp-t",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A区",
      "拱门"
    ],
    "fromZone": "A1坡",
    "zh": "T A1 坡清跳台 Stairs 燃烧弹",
    "shortLabel": "A1清跳台火",
    "en": "A Stairs Molotov (Ramp)",
    "proCount": 658,
    "statsSource": "nades.ai",
    "note": "A1 坡拱门安全位纯原地左键直扔（658× 职业投掷，占 T 回合 2.9%），缺跳台烟或残局打 A 时逼退高台狙击。",
    "mollyMeta": {
      "role": "清点火",
      "checkLeft": "仍需防 CT 跳下三明治近角或从 Jungle 补架"
    },
    "tech": "原地左键",
    "land": {
      "x": 0.545,
      "y": 0.64
    },
    "nadesImg": "assets/nades/mirage__molly-stairs-ramp-t.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/molotov/stairs-from-ramp-t"
  },
  {
    "id": "mirage-molly-sandwich-troof-t",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "A区"
    ],
    "fromZone": "T屋顶",
    "zh": "T 屋顶清三明治 Sandwich 燃烧弹",
    "shortLabel": "清三明治火",
    "en": "Sandwich Molotov (T Roof)",
    "proCount": 398,
    "statsSource": "nades.ai",
    "note": "T 屋顶外角纯原地左键直扔（398× 职业投掷，占 T 回合 2.5%），配合屋顶拱门/跳台烟清掉 A1 出口最恶心近点。",
    "mollyMeta": {
      "role": "清点火",
      "checkLeft": "逼出敌人常往跳台或死角躲，出 A1 时提前预瞄"
    },
    "tech": "原地左键",
    "land": {
      "x": 0.585,
      "y": 0.665
    },
    "nadesImg": "assets/nades/mirage__molly-sandwich-troof-t.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/molotov/sandwich-from-t-roof"
  },
  {
    "id": "mirage-molly-adefault-con-ct",
    "type": "molotov",
    "subType": "防守火",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "拱门",
      "A区"
    ],
    "fromZone": "拱门",
    "zh": "CT 拱门防下包 A Default 燃烧弹",
    "shortLabel": "拱门防下包火",
    "en": "CT A Default Plant Deny Molotov (Connector)",
    "proCount": 158,
    "statsSource": "nades.ai",
    "note": "CT 拱门安全位纯原地左键直扔（158× 职业投掷），不露大身位即可烧断 A 包默认位下包拖延时间。",
    "mollyMeta": {
      "role": "防下包 / 拖延火",
      "checkLeft": "投掷前确认中路/下水道未被摸穿，防对手改下二楼下或三箱"
    },
    "tech": "原地左键",
    "land": {
      "x": 0.545,
      "y": 0.755
    },
    "nadesImg": "assets/nades/mirage__molly-adefault-con-ct.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/molotov/a-default-from-connector-ct"
  },
  {
    "id": "mirage-ct-a-palace-smoke",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": false,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "A区",
      "VIP"
    ],
    "fromZone": "超市外",
    "zh": "CT 超市外远程补 A2 楼烟（轮换补烟）",
    "shortLabel": "超市补A2烟",
    "en": "CT Palace Re-Smoke (Outside Market)",
    "proCount": 825,
    "statsSource": "nades.ai",
    "note": "B/VIP 协防 A 区实用烟！超市外原地跳投远程遮挡 A2 楼出口（825× 职业投掷，占 CT 回合 3.5%）。",
    "tech": "原地跳投",
    "land": {
      "x": 0.65,
      "y": 0.785
    },
    "nadesImg": "assets/nades/mirage__ct-a-palace-smoke.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/smoke/palace-from-outside-market"
  },
  {
    "id": "mirage-window",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "VIP",
      "中路",
      "下水道"
    ],
    "fromZone": "T出生点",
    "zh": "VIP / 窗口快烟",
    "shortLabel": "VIP",
    "en": "Window Insta",
    "proCount": 3937,
    "statsSource": "nades.ai",
    "note": "荒漠迷城高频基础烟，开局遮挡中路 VIP 狙位，安全进中路与下水道。",
    "spawns": [
      1,
      4,
      6,
      8,
      10
    ],
    "tech": "W跳投 / 静步跳投",
    "land": {
      "x": 0.399,
      "y": 0.4641
    },
    "nadesImg": "assets/nades/mirage__window-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/mirage/sheets/window-insta-smokes-t",
    "setposImg": "assets/setpos/mirage__window.jpg",
    "setposPage": "https://setpos.gg/zh/mirage/cheat-sheet/window"
  },
  {
    "id": "mirage-top-mid",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路",
      "下水道"
    ],
    "fromZone": "T出生点",
    "zh": "中路近点 / Top Mid 快烟",
    "shortLabel": "中路近点",
    "en": "Top Mid Insta",
    "proCount": 1349,
    "statsSource": "nades.ai",
    "note": "下水道控图绝配！开局掩护安全过中路箱子直接下水道。",
    "spawns": [],
    "tech": "开局快烟",
    "land": {
      "x": 0.565,
      "y": 0.435
    },
    "nadesImg": "assets/nades/mirage__top-mid-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/mirage/sheets/top-mid-insta-smokes-t"
  },
  {
    "id": "mirage-catwalk",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "B小",
      "中路",
      "拱门"
    ],
    "fromZone": "T出生点",
    "zh": "B 小 / 过点快烟",
    "shortLabel": "B小",
    "en": "Catwalk Insta",
    "proCount": null,
    "statsSource": "setpos.gg",
    "note": "配合 VIP 烟双封中路，防 B 小与拱门近点架枪（setpos.gg 补充）。",
    "spawns": [
      1,
      4,
      6,
      8,
      9,
      10
    ],
    "tech": "站立直投 / W跳投",
    "land": {
      "x": 0.6307,
      "y": 0.4264
    },
    "setposImg": "assets/setpos/mirage__catwalk.jpg",
    "setposPage": "https://setpos.gg/zh/mirage/cheat-sheet/catwalk"
  },
  {
    "id": "mirage-a-ramp-3exec-t",
    "type": "smoke",
    "subType": "一位多用",
    "side": "t",
    "multiSpot": true,
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A区"
    ],
    "fromZone": "A1坡木门角",
    "zh": "★ 一位多用：A1 坡一点 3 爆（跳台 + 拱门 + 警家 CT）",
    "shortLabel": "A1一点3爆",
    "en": "A Ramp 1-Spot 3-Smoke Exec (Stairs + Jungle + CT)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "A1 坡木门右侧门框夹角不动脚连扔三颗原地跳投（误差 ≤0.8 单位）：① 跳台 Stairs；② 拱门 Jungle；③ 警家票亭 CT。",
    "tech": "全原地跳投",
    "land": {
      "x": 0.49,
      "y": 0.68
    },
    "nadesImg": "assets/nades/mirage__a-ramp-3exec-t.jpg",
    "nadesPage": "https://csnades.gg/mirage/smokes/stairs-from-a-ramp-b"
  },
  {
    "id": "mirage-b-backalley-3exec-t",
    "type": "smoke",
    "subType": "一位多用",
    "side": "t",
    "multiSpot": true,
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B区"
    ],
    "fromZone": "B后巷墙角",
    "zh": "★ 一位多用：B 后巷一点 3 爆（超市窗 + 超市门 + B 小）",
    "shortLabel": "B后巷3爆",
    "en": "Back Alley 1-Spot 3-Smoke Exec (Window + Door + Short)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "B 二楼外后巷墙角 0.0 单位同像素不动脚连扔：① 超市窗口（跳投）；② 超市门（跳投）；③ B 小（原地左键）。",
    "tech": "跳投 / 原地左键",
    "land": {
      "x": 0.265,
      "y": 0.345
    },
    "nadesImg": "assets/nades/mirage__b-backalley-3exec-t.jpg",
    "nadesPage": "https://csnades.gg/mirage/smokes/market-window-from-back-alley"
  },
  {
    "id": "mirage-flash-bsite-apps-t",
    "type": "flash",
    "subType": "进点闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B区"
    ],
    "fromZone": "B二楼",
    "zh": "B 二楼蹲投瞬爆进点闪（配 B 后巷 3 烟）",
    "shortLabel": "B二楼闪",
    "en": "B Site Crouch Pop-Flash (Apps)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "B 二楼窗前蹲下纯左键（占 T 回合 5.3%），出窗瞬间白掉包点与超市架枪，稳配 B 后巷 3 烟。",
    "tech": "蹲下左键",
    "land": {
      "x": 0.215,
      "y": 0.275
    },
    "nadesImg": "assets/nades/mirage__flash-bsite-apps-t.jpg",
    "nadesPage": "https://nades.ai/zh/mirage/flash/b-site-from-b-apartments-crouch-throw"
  },
  {
    "id": "mirage-ct-he-adefault-con",
    "type": "he",
    "subType": "消耗雷",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "retake",
    "zones": [
      "拱门",
      "A区"
    ],
    "fromZone": "拱门上段",
    "zh": "CT 拱门上段炸 A 默认下包雷（原地左键）",
    "shortLabel": "拱门炸默认雷",
    "en": "CT A Default HE (Top Connector)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "拱门上段楼梯旁墙角瞄石梯矮墙左上尖角原地左键直扔，高伤炸断 A 包默认箱下包。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.545,
      "y": 0.785
    },
    "nadesImg": "assets/nades/mirage__ct-he-adefault-con.jpg",
    "nadesPage": "https://csnades.gg/mirage/hegrenades/default-from-top-connector"
  },
  {
    "id": "mirage-ct-he-tetris-jungle",
    "type": "he",
    "subType": "消耗雷",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "拱门",
      "A区"
    ],
    "fromZone": "Jungle",
    "zh": "CT Jungle 炸俄罗斯方块雷（原地左键）",
    "shortLabel": "炸俄罗斯方块雷",
    "en": "CT Tetris HE (Jungle)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "Jungle 拱门内右角瞄前方砖墙立角与木梁交点原地左键直扔，不露大身位消耗 A1 出口俄罗斯方块架枪 T。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.625,
      "y": 0.725
    },
    "nadesImg": "assets/nades/mirage__ct-he-tetris-jungle.jpg",
    "nadesPage": "https://csnades.gg/mirage/hegrenades/tetris-from-jungle"
  },
  {
    "id": "mirage-t-he-jungle-underpass",
    "type": "he",
    "subType": "消耗雷",
    "side": "t",
    "personalCore": true,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "下水道",
      "中路",
      "拱门"
    ],
    "fromZone": "下水道",
    "zh": "T 下水道炸拱门 / Jungle 雷（原地跳投）",
    "shortLabel": "下水炸拱门雷",
    "en": "T Jungle HE (Underpass)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "下水道洞口楼梯拐角瞄红墙竖缝齐平石柱上沿原地跳投，控下水道后高伤消耗拱门与 Jungle 拐角 CT。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.455,
      "y": 0.605
    },
    "nadesImg": "assets/nades/mirage__t-he-jungle-underpass.jpg",
    "nadesPage": "https://csnades.gg/mirage/hegrenades/jungle-from-underpass"
  },
  {
    "id": "mirage-ct-smoke-bapts",
    "type": "smoke",
    "subType": "防推烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "B区"
    ],
    "fromZone": "B超市窗",
    "zh": "CT 超市窗补封 B 二楼烟（原地左键）",
    "shortLabel": "超市补B二楼烟",
    "en": "CT B Apartments Smoke (Market Window)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "B 超市窗口内侧贴货架角瞄蓝楼空调机正上方屋顶角原地左键直扔，安全补封 B 二楼通道拖延打 B。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.255,
      "y": 0.195
    },
    "nadesImg": "assets/nades/mirage__ct-smoke-bapts-market.jpg",
    "nadesPage": "https://csnades.gg/mirage/smokes/b-apts-from-market-window"
  },
  {
    "id": "mirage-ct-molly-bapts",
    "type": "molotov",
    "subType": "防Rush火",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "B区"
    ],
    "fromZone": "B包木箱",
    "zh": "CT B 包烧 B 二楼防 Rush 火（原地左键）",
    "shortLabel": "B包烧二楼火",
    "en": "CT B Apartments Anti-Rush Molotov (B Site)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "B 包点贴木箱掩体角瞄蓝楼右侧拱窗底框正中原地左键直扔，烧满 B 二楼走廊阻断快打 B。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.305,
      "y": 0.195
    },
    "nadesImg": "assets/nades/mirage__ct-molly-bapts-bsite.jpg",
    "nadesPage": "https://csnades.gg/mirage/molotovs/b-apts-from-b-site"
  },
  {
    "id": "mirage-ct-flash-mid-bshort",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "B小",
      "中路"
    ],
    "fromZone": "B小木箱",
    "zh": "CT B 小反清中路高爆闪（原地左键）",
    "shortLabel": "B小反中闪",
    "en": "CT Mid Pop-Flash (B Short)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "B 小走廊贴叠放木箱右侧瞄木箱顶边对准蓝墙左竖沿原地左键直扔，零暴露帮拱门/VIP 反抢中路。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.515,
      "y": 0.485
    },
    "nadesImg": "assets/nades/mirage__ct-flash-mid-bshort.jpg",
    "nadesPage": "https://csnades.gg/mirage/flashbangs/mid-from-b-short"
  },
  {
    "id": "mirage-ct-molly-underpass",
    "type": "molotov",
    "subType": "清点火",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "拱门",
      "下水道",
      "中路"
    ],
    "fromZone": "Jungle",
    "zh": "CT 拱门 / Jungle 烧下水道火（原地左键）",
    "shortLabel": "烧下水道火",
    "en": "CT Underpass Molotov (Jungle)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "Jungle 通道贴墙角掩体瞄门洞斜立木板左侧中段原地左键直扔，低暴露烤退下水道摸拱门 T。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.455,
      "y": 0.405
    },
    "nadesImg": "assets/nades/mirage__ct-molly-underpass-jungle.jpg",
    "nadesPage": "https://csnades.gg/mirage/molotovs/underpass-from-jungle"
  },
      {
        "id": "mirage-ct-smoke-catwalk-bshort",
        "type": "smoke",
        "subType": "常规烟",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "midround",
        "zones": [
          "中路",
          "B小"
        ],
        "fromZone": "B小木门",
        "zh": "CT B 小纯左键封中路猫道烟（原地左键）",
        "shortLabel": "B小封猫道烟",
        "en": "CT Catwalk Smoke (B Short)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "B 小通道后侧木门正中贴墙站定，瞄右侧贴墙纸箱顶层右上边缘纯左键直扔，零暴露封断猫道上 B 小路线，单守 B 小防夹 B 极稳。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.485,
          "y": 0.39
        },
        "nadesImg": "assets/nades/mirage__ct-smoke-catwalk-bshort.jpg",
        "nadesPage": "https://csnades.gg/mirage/smokes/catwalk-from-b-short"
      },
      {
        "id": "mirage-ct-molly-tetris-triple",
        "type": "molotov",
        "subType": "防守火",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "midround",
        "zones": [
          "A区"
        ],
        "fromZone": "A包三箱后",
        "zh": "CT A 三箱后纯左键烧俄罗斯方块火（原地左键）",
        "shortLabel": "三箱烧方块火",
        "en": "CT Tetris Molotov (Behind Triple)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "A 包三箱后方靠砖墙掩体角站定，瞄远景尖塔顶右侧空白墙角尖纯左键直扔，零暴露烧满俄罗斯方块打断 A1 推进。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.64,
          "y": 0.73
        },
        "nadesImg": "assets/nades/mirage__ct-molly-tetris-triple.jpg",
        "nadesPage": "https://csnades.gg/mirage/molotovs/tetris-from-behind-triple"
      },
      {
        "id": "mirage-t-molly-market-bdefault",
        "type": "molotov",
        "subType": "守包火",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "postplant",
        "zones": [
          "B区"
        ],
        "fromZone": "B包默认位",
        "zh": "T B 包默认烧超市门 / 内部火（左右键跳投）",
        "shortLabel": "B包烧超市门火",
        "en": "T Market Interior Molotov (B Default)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "B 包默认位木箱左侧夹角站定，瞄导弹箱右侧铁架竖边中点左右键跳投，零暴露烧满超市门内通道拖延 CT 回防，补齐 B 区清点火。教程点位，无职业使用统计。",
        "tech": "左右键跳投",
        "land": {
          "x": 0.28,
          "y": 0.432
        },
        "nadesImg": "assets/nades/mirage__t-molly-market-bdefault.jpg",
        "nadesPage": "https://csnades.gg/mirage/molotovs/market-from-default-b"
      },
      {
        "id": "mirage-ct-flash-midwin-jungle",
        "type": "flash",
        "subType": "辅助/反清闪",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "early",
        "zones": [
          "拱门",
          "VIP",
          "中路"
        ],
        "fromZone": "拱门Jungle墙角",
        "zh": "CT 拱门 Jungle 纯左键反清 / 辅助 VIP 中路闪（原地左键）",
        "shortLabel": "拱门辅助VIP闪",
        "en": "CT Mid Window Support Pop-Flash (Jungle)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "Jungle 通道木架后方墙角站定，瞄石梁内侧深色木椽边缘纯左键直扔，飞出 VIP 窗外瞬间全白中路与猫道而不白 VIP 狙击队友，拱门与 VIP 联动实用反清闪。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.435,
          "y": 0.485
        },
        "nadesImg": "assets/nades/mirage__ct-flash-midwin-jungle.jpg",
        "nadesPage": "https://csnades.gg/mirage/flashbangs/mid-window-from-jungle"
      },
      {
        "id": "mirage-ct-flash-tetris-underbalc",
        "type": "flash",
        "subType": "反清闪",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "mid",
        "zones": [
          "A区"
        ],
        "fromZone": "A包阳台下木梯角",
        "zh": "CT 阳台下反清 A1 / 俄罗斯方块高爆闪（原地跳投）",
        "shortLabel": "阳台下反清A1闪",
        "en": "CT Tetris / A Ramp Pop-Flash (Under Balcony)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "A 包阳台下紧贴木梯内角站定，瞄木板下方立柱右侧边缘原地跳投，A 主守无暴露凌空高爆全白 A1 坡与俄罗斯方块出点 T。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.61,
          "y": 0.755
        },
        "nadesImg": "assets/nades/mirage__ct-flash-tetris-underbalc.jpg",
        "nadesPage": "https://csnades.gg/mirage/flashbangs/tetris-from-under-balcony"
      },
      {
        "id": "mirage-t-flash-con-topmid",
        "type": "flash",
        "subType": "控中闪",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "mid",
        "zones": [
          "中路",
          "拱门"
        ],
        "fromZone": "中路货车纸箱角",
        "zh": "T 中路货车角纯左键闪拱门（原地左键）",
        "shortLabel": "货车闪拱门",
        "en": "T Connector Pop-Flash (Top Mid Boxes)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "中路货车与纸箱夹角后方站定，瞄货车木架交叉竖杆中段左侧纯左键直扔，零暴露直飞拱门楼梯与上段瞬间全白，压制拱门 CT 掩护控中与夹 A。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.505,
          "y": 0.565
        },
        "nadesImg": "assets/nades/mirage__t-flash-con-topmid.jpg",
        "nadesPage": "https://csnades.gg/mirage/flashbangs/connector-from-top-mid-boxes"
      },
      {
        "id": "mirage-ct-smoke-bapts-trash",
        "type": "smoke",
        "subType": "防守烟",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "early",
        "zones": [
          "B区"
        ],
        "fromZone": "白车绿垃圾桶角",
        "zh": "CT 白车垃圾桶纯左键补 B 二楼烟（原地左键）",
        "shortLabel": "白车B二楼烟",
        "en": "CT B Apts Smoke (Trash / Van)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "白车后方绿色垃圾桶墙角卡死站定，瞄白车旁石屋顶亮绿色篷布最高尖端纯左键直扔，B 主守无需撤回超市即可快速补封 B 二楼出口拖延进攻。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.275,
          "y": 0.175
        },
        "nadesImg": "assets/nades/mirage__ct-smoke-bapts-trash.jpg",
        "nadesPage": "https://csnades.gg/mirage/smokes/b-apts-from-trash"
      },
      {
        "id": "mirage-ct-molly-firebox-stairs",
        "type": "molotov",
        "subType": "回防火",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "retake",
        "zones": [
          "拱门",
          "A区"
        ],
        "fromZone": "跳台拱洞木板",
        "zh": "CT 跳台纯左键烧二箱 / 火箱防下包火（原地左键）",
        "shortLabel": "跳台烧火箱火",
        "en": "CT A Firebox Molotov (Stairs)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "跳台拱洞后浅色木板正中贴墙站定，瞄跳台顶层第一级石阶左边缘纯左键直扔，零暴露免跳投烧满火箱与三箱下包死角，稳断下包或辅助回防。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.505,
          "y": 0.785
        },
        "nadesImg": "assets/nades/mirage__ct-molly-firebox-stairs.jpg",
        "nadesPage": "https://csnades.gg/mirage/molotovs/firebox-from-stairs"
      },
      {
        "id": "mirage-t-smoke-juncon-underpass",
        "type": "smoke",
        "subType": "控中烟",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "mid",
        "zones": [
          "下水道",
          "拱门",
          "中路"
        ],
        "fromZone": "下水道石墙角",
        "zh": "T 下水道墙角纯左键封拱门 / Jungle 烟（原地左键）",
        "shortLabel": "下水道拱门烟",
        "en": "T Jungle & Connector Smoke (Underpass)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "下水道中段右侧石墙拐角卡死站定，瞄左侧墙边黑色电缆金属管顶端尖头纯左键直扔，免跳投零暴露严密封死拱门与 Jungle 衔接通道，单摸夹 A 或转 B 极实用。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.445,
          "y": 0.602
        },
        "nadesImg": "assets/nades/mirage__t-smoke-juncon-underpass.jpg",
        "nadesPage": "https://csnades.gg/mirage/smokes/jungle-and-connector-from-underpass"
      },
      {
        "id": "mirage-t-smoke-catwalk-topmid",
        "type": "smoke",
        "subType": "控中烟",
        "side": "t",
        "tier": "S",
        "phase": "midround",
        "zones": [
          "中路",
          "B小"
        ],
        "fromZone": "中路货车",
        "zh": "T 中路货车纯左键封 B 小猫道烟（原地左键）",
        "shortLabel": "货车封猫道烟",
        "en": "T Catwalk / B Short Smoke (Top Mid Cart)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "中路货车木箱后安全贴紧，瞄木桶上方左侧铁架交点原地左键直扔，免跳投高容错严密封死 B 小猫道口，中路夹 A 头号刚需烟。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.515,
          "y": 0.41
        },
        "nadesImg": "assets/nades/mirage__t-smoke-catwalk-topmid.jpg",
        "nadesPage": "https://csnades.gg/mirage/smokes/catwalk-from-top-mid"
      },
      {
        "id": "mirage-t-smoke-jungle-aramp",
        "type": "smoke",
        "subType": "爆弹烟",
        "side": "t",
        "tier": "S",
        "phase": "execute",
        "zones": [
          "A区",
          "拱门"
        ],
        "fromZone": "A1外木窗",
        "zh": "T A1 外原地跳投单封 Jungle 烟（原地跳投）",
        "shortLabel": "A1单封Jungle烟",
        "en": "T Standalone Jungle Smoke (A Ramp)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "A1 外木窗门正中贴墙站定，瞄前方砂岩高墙右上尖角原地跳投，独立单封 Jungle 与跳台下通道，便于多人分烟齐爆 A。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.49,
          "y": 0.642
        },
        "nadesImg": "assets/nades/mirage__t-smoke-jungle-aramp.jpg",
        "nadesPage": "https://csnades.gg/mirage/smokes/jungle-from-a-ramp"
      }
]
  },
  {
"slug": "inferno",
"zh": "炼狱小镇",
"en": "Inferno",
"priority": "B",
"roleSummary": "全位置覆盖：香蕉道 / 中路 / 侧道 / A 二楼 / A 大",
"allZones": [
  "中路",
  "香蕉道",
  "A大",
  "B区",
  "侧道",
  "二楼"
],
"defaultMyZones": {
  "t": [
    "侧道",
    "二楼",
    "香蕉道",
    "B区"
  ],
  "ct": [
    "A大",
    "中路",
    "香蕉道"
  ]
},
"icon": "assets/icons/inferno.png",
"radar": "assets/radars/inferno.svg",
"nadesHub": "https://nades.ai/zh/inferno/sheets",
"setposHub": "https://setpos.gg/zh/inferno/cheat-sheet",
"utilities": [
  {
    "id": "inferno-b-coffins-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "香蕉道",
      "B区"
    ],
    "fromZone": "香蕉道车位",
    "zh": "T 打 B 必会烟：棺材 Coffins 烟（车位）",
    "shortLabel": "B棺材烟",
    "en": "B Coffins Smoke (Car)",
    "proCount": 1028,
    "statsSource": "nades.ai",
    "note": "炼狱小镇打 B 核心烟！香蕉道车位左右键跳投遮挡棺材（1,028× 职业投掷，占 T 回合 5.7%），超大高清放大瞄点。",
    "tech": "左右键跳投",
    "land": {
      "x": 0.56,
      "y": 0.135
    },
    "nadesImg": "assets/nades/inferno__b-coffins-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/inferno/smoke/coffins-from-car-jump-throw-4"
  },
  {
    "id": "inferno-b-ct-boost-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "香蕉道",
      "B区"
    ],
    "fromZone": "香蕉道",
    "zh": "T 打 B 必会烟：警家防双架 CT 烟（纯左键直扔）",
    "shortLabel": "B警家防双架烟",
    "en": "B CT Boost Smoke (Banana)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "香蕉道电箱墙纯左键直扔免 W 跳（占回合 3.0% · 同落点 Top 22%），一颗稳封警家与 CT 双架。",
    "tech": "原地左键",
    "land": {
      "x": 0.605,
      "y": 0.225
    },
    "nadesImg": "assets/nades/inferno__b-ct-boost-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/inferno/smoke/ct-boost-from-banana-t"
  },
  {
    "id": "inferno-a-long-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "中路",
      "侧道",
      "A大",
      "二楼"
    ],
    "fromZone": "侧道墙角",
    "zh": "T 打 A 核心烟：链接 / A 长烟（侧道墙角）",
    "shortLabel": "A长链接烟",
    "en": "A Long Smoke (Alt Mid Corner)",
    "proCount": 1377,
    "statsSource": "nades.ai",
    "note": "纯原地左键直扔！侧道墙角遮挡链接/A 长（3月 1,377× 热门落点，占回合 7.7%），侧道/二楼控图常用。",
    "tech": "原地左键",
    "land": {
      "x": 0.689,
      "y": 0.545
    },
    "nadesImg": "assets/nades/inferno__a-long-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/inferno/smoke/a-long-from-alt-mid-corner"
  },
  {
    "id": "inferno-a-moto-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "中路",
      "A大",
      "二楼"
    ],
    "fromZone": "中路",
    "zh": "T 打 A 核心烟：马棚 Moto 烟（中路安全位）",
    "shortLabel": "A马棚烟",
    "en": "A Moto Smoke (Mid)",
    "proCount": 249,
    "statsSource": "nades.ai",
    "note": "中路安全位纯原地左键直扔遮挡马棚 Moto（3月 249×，占 T 回合 5.5%），掩护 A1/二楼推进。",
    "tech": "原地左键",
    "land": {
      "x": 0.845,
      "y": 0.565
    },
    "nadesImg": "assets/nades/inferno__a-moto-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/inferno/smoke/moto-from-mid-t"
  },
  {
    "id": "inferno-ct-deep-banana-smoke",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "香蕉道"
    ],
    "fromZone": "CT警家",
    "zh": "CT 警家深香蕉道常规烟（不挑身位）",
    "shortLabel": "CT深香蕉烟",
    "en": "CT Deep Banana Regular Smoke",
    "proCount": 2220,
    "statsSource": "nades.ai",
    "note": "不看出生位随时遮挡！警家固定点原地跳投深香蕉道（2,220× 职业投掷，占 CT 回合 16%）。",
    "tech": "原地跳投",
    "land": {
      "x": 0.452,
      "y": 0.445
    },
    "nadesImg": "assets/nades/inferno__ct-deep-banana-smoke.jpg",
    "nadesPage": "https://nades.ai/zh/inferno/smoke/deep-banana-from-ct-spawn-jump-throw"
  },
  {
    "id": "inferno-ct-half-wall-smoke",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": false,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "香蕉道"
    ],
    "fromZone": "CT警家",
    "zh": "CT 警家香蕉道半墙烟（蓝车旁）",
    "shortLabel": "CT半墙烟",
    "en": "CT Half Wall Smoke (CT Spawn)",
    "proCount": 1184,
    "statsSource": "nades.ai",
    "note": "CT 警家蓝车旁原地跳投封香蕉道半墙（3月 1,184× 热门落点，占回合 6.0%），方便配合反清。",
    "tech": "原地跳投",
    "land": {
      "x": 0.492,
      "y": 0.395
    },
    "nadesImg": "assets/nades/inferno__ct-half-wall-smoke.jpg",
    "nadesPage": "https://nades.ai/zh/inferno/smoke/half-wall-from-ct-spawn"
  },
  {
    "id": "inferno-mid",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路",
      "A大"
    ],
    "fromZone": "CT出生点",
    "zh": "中路底部快烟",
    "shortLabel": "中路",
    "en": "Bottom Mid Insta",
    "proCount": 283,
    "statsSource": "nades.ai",
    "note": "CT 1-6 全身位常用！开局直封中路拖慢 T 控图并屏蔽中路狙击。",
    "spawns": [
      1,
      2,
      3,
      4,
      5,
      6
    ],
    "tech": "原地跳投 / W跳投",
    "land": {
      "x": 0.4957,
      "y": 0.6536
    },
    "nadesImg": "assets/nades/inferno__bottom-mid-insta-smokes-ct.webp",
    "nadesPage": "https://nades.ai/zh/inferno/sheets/bottom-mid-insta-smokes-ct",
    "setposImg": "assets/setpos/inferno__mid.jpg",
    "setposPage": "https://setpos.gg/zh/inferno/cheat-sheet/mid"
  },
  {
    "id": "inferno-banana",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "香蕉道"
    ],
    "fromZone": "CT出生点",
    "zh": "香蕉道深烟",
    "shortLabel": "香蕉道",
    "en": "Deep Banana Insta",
    "proCount": 33,
    "statsSource": "nades.ai",
    "note": "CT 狙/控香蕉道核心快烟！开局遮挡木桶前打断 T 抢香蕉道。",
    "spawns": [
      2,
      4,
      5
    ],
    "tech": "静步跳投 / 蹲走W跳投",
    "land": {
      "x": 0.4425,
      "y": 0.4599
    },
    "nadesImg": "assets/nades/inferno__deep-banana-insta-smokes-ct.webp",
    "nadesPage": "https://nades.ai/zh/inferno/sheets/deep-banana-insta-smokes-ct",
    "setposImg": "assets/setpos/inferno__banana.jpg",
    "setposPage": "https://setpos.gg/zh/inferno/cheat-sheet/banana"
  },
  {
    "id": "inferno-half-wall",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": false,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "香蕉道"
    ],
    "fromZone": "CT出生点",
    "zh": "香蕉道半墙烟",
    "shortLabel": "半墙",
    "en": "Half Wall Insta",
    "proCount": null,
    "statsSource": "setpos.gg",
    "note": "落点靠石板/半墙，适合 CT 前压反清或卡点打闪（setpos.gg 补充）。",
    "spawns": [
      3,
      5
    ],
    "tech": "原地跳投",
    "land": {
      "x": 0.4855,
      "y": 0.4074
    },
    "setposImg": "assets/setpos/inferno__half-wall.jpg",
    "setposPage": "https://setpos.gg/zh/inferno/cheat-sheet/half-wall"
  },
  {
    "id": "inferno-ramp",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": false,
    "tier": "B",
    "phase": "opening",
    "zones": [
      "中路",
      "侧道"
    ],
    "fromZone": "CT出生点",
    "zh": "侧道 / 匪坡烟",
    "shortLabel": "匪坡",
    "en": "Ramp Insta",
    "proCount": null,
    "statsSource": "setpos.gg",
    "note": "封锁 T 斜坡进中路/侧道衔接位，用于激进控中（setpos.gg 补充）。",
    "spawns": [
      4,
      5
    ],
    "tech": "静步跳投",
    "land": {
      "x": 0.4223,
      "y": 0.6295
    },
    "setposImg": "assets/setpos/inferno__ramp.jpg",
    "setposPage": "https://setpos.gg/zh/inferno/cheat-sheet/ramp"
  },
  {
    "id": "inferno-flash-halfwall-banana-t",
    "type": "flash",
    "subType": "自助闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "香蕉道",
      "B区"
    ],
    "fromZone": "香蕉道底部",
    "zh": "香蕉道底部抢半墙闪（纯左键）",
    "shortLabel": "半墙闪",
    "en": "Half Wall Flash (Bottom Banana)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "香蕉道底部纯左键直扔高爆闪（占回合 15%），单双排开局抢香蕉道半墙与车位核心闪。",
    "tech": "原地左键",
    "land": {
      "x": 0.49,
      "y": 0.405
    },
    "nadesImg": "assets/nades/inferno__flash-halfwall-banana-t.jpg",
    "nadesPage": "https://nades.ai/zh/inferno/flash/half-wall-from-bottom-banana"
  },
  {
    "id": "inferno-flash-car-ct",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "香蕉道",
      "B区"
    ],
    "fromZone": "B警家侧",
    "zh": "警家反清香蕉道车位闪（纯左键）",
    "shortLabel": "反清车位闪",
    "en": "Car Flash (CT)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "B 警家侧纯左键反清闪（占回合 8.4%），安全辅助队友或自己反抢香蕉道控制权。",
    "tech": "原地左键",
    "land": {
      "x": 0.485,
      "y": 0.365
    },
    "nadesImg": "assets/nades/inferno__flash-car-ct.jpg",
    "nadesPage": "https://nades.ai/zh/inferno/flash/car-from-ct-ct"
  },
  {
    "id": "inferno-molly-car-banana-t",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "香蕉道",
      "B区"
    ],
    "fromZone": "香蕉道石阶",
    "zh": "香蕉道石阶烧车位火（纯左键）",
    "shortLabel": "车位火",
    "en": "Car Molotov (T Stairs)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "香蕉道石阶安全位纯左键直扔（占回合 7.5%），直接逼退车位架枪 CT 抢下香蕉道。",
    "tech": "原地左键",
    "land": {
      "x": 0.491,
      "y": 0.36
    },
    "nadesImg": "assets/nades/inferno__molly-car-banana-t.jpg",
    "nadesPage": "https://nades.ai/zh/inferno/molotov/car-from-t-stairs-t"
  },
  {
    "id": "inferno-molly-newbox-car-t",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B区"
    ],
    "fromZone": "香蕉道半墙",
    "zh": "半墙/车位烧 B 三箱火（纯左键）",
    "shortLabel": "三箱火",
    "en": "New Box Molotov (Car)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "半墙后纯左键直扔烧清 B 点三箱（占回合 4.7%），进 B 必清死点主守掩体。",
    "tech": "原地左键",
    "land": {
      "x": 0.438,
      "y": 0.165
    },
    "nadesImg": "assets/nades/inferno__molly-newbox-car-t.jpg",
    "nadesPage": "https://nades.ai/zh/inferno/molotov/new-box-from-car"
  },
  {
    "id": "inferno-molly-oranges-car-t",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "B区"
    ],
    "fromZone": "香蕉道半墙",
    "zh": "半墙/车位烧 B 一二箱火（纯左键）",
    "shortLabel": "一二箱火",
    "en": "1st & 2nd Orange Molotov (Car)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "香蕉道木桶后纯左键直扔（占回合 2.1%），连烧一箱二箱掩体逼出近点 CT。",
    "tech": "原地左键",
    "land": {
      "x": 0.432,
      "y": 0.255
    },
    "nadesImg": "assets/nades/inferno__molly-oranges-car-t.jpg",
    "nadesPage": "https://nades.ai/zh/inferno/molotov/1st-2nd-orange-from-car-t"
  },
  {
    "id": "inferno-molly-halfwall-ct",
    "type": "molotov",
    "subType": "清点火",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "香蕉道",
      "B区"
    ],
    "fromZone": "B警家侧",
    "zh": "警家安全位烧香蕉道半墙火（纯左键）",
    "shortLabel": "半墙火",
    "en": "Half Wall Molotov (CT)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "B 警家侧纯左键直扔（占回合 3.6%），与反清闪同区域不露身位烤退半墙架枪 T。",
    "tech": "原地左键",
    "land": {
      "x": 0.488,
      "y": 0.415
    },
    "nadesImg": "assets/nades/inferno__molly-halfwall-ct.jpg",
    "nadesPage": "https://nades.ai/zh/inferno/molotov/half-wall-from-ct-ct"
  },
  {
    "id": "inferno-ct-he-banana-bsite",
    "type": "he",
    "subType": "消耗雷",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "香蕉道",
      "B区"
    ],
    "fromZone": "B警家通道",
    "zh": "CT 警家门框炸香蕉道消耗雷（原地左键）",
    "shortLabel": "炸香蕉道雷",
    "en": "CT Banana HE (B Site)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "B 警家通道贴左木门框瞄粉墙右边缘阴影缝原地左键直扔，安全位越墙消耗抢香蕉道 T。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.47,
      "y": 0.435
    },
    "nadesImg": "assets/nades/inferno__ct-he-banana-bsite.jpg",
    "nadesPage": "https://tactician.it/nades/inferno/banana-he-from-b-site-e6272510"
  },
  {
    "id": "inferno-t-he-firstorange-car",
    "type": "he",
    "subType": "消耗雷",
    "side": "t",
    "personalCore": true,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "香蕉道",
      "B区"
    ],
    "fromZone": "香蕉道车位",
    "zh": "T 香蕉道车位炸 B 一箱雷（原地左键）",
    "shortLabel": "车位炸一箱雷",
    "en": "T First Orange HE (Car)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "抢下香蕉道车位贴木板墙角瞄屋檐白灯罩右边缘原地左键直扔，低暴露高伤消耗 B 包一箱主守 CT。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.445,
      "y": 0.255
    },
    "nadesImg": "assets/nades/inferno__t-he-firstorange-car.jpg",
    "nadesPage": "https://csnades.gg/inferno/hegrenades/first-orange-from-car"
  },
  {
    "id": "inferno-t-flash-balcony-apts",
    "type": "flash",
    "subType": "进点闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "二楼",
      "A区"
    ],
    "fromZone": "A二楼栏杆",
    "zh": "T A 二楼出阳台高爆闪（原地左键）",
    "shortLabel": "二楼出阳台闪",
    "en": "T Balcony Pop-Flash (Apps)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "A 二楼走廊贴中间木柱栏杆瞄白色烟囱左竖边原地左键直扔，越屋檐瞬爆白掉 A 大坑与包点，单人出二楼极稳。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.805,
      "y": 0.72
    },
    "nadesImg": "assets/nades/inferno__t-flash-balcony-apts.jpg",
    "nadesPage": "https://csnades.gg/inferno/flashbangs/balcony-from-apts"
  },
  {
    "id": "inferno-t-flash-topmid-underpass",
    "type": "flash",
    "subType": "控图闪",
    "side": "t",
    "personalCore": true,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "侧道",
      "中路"
    ],
    "fromZone": "下水道石拱",
    "zh": "T 下水道抢中路高爆闪（原地左键）",
    "shortLabel": "下水抢中闪",
    "en": "T Top Mid Pop-Flash (Underpass)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "侧道下水道出口石台阶角瞄中路拱墙上方蓝天空隙中点原地左键直扔，白掉中路与锅炉房口直架 CT。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.565,
      "y": 0.69
    },
    "nadesImg": "assets/nades/inferno__t-flash-topmid-underpass.jpg",
    "nadesPage": "https://csnades.gg/inferno/flashbangs/top-mid-from-underpass"
  },
  {
    "id": "inferno-t-molly-pit-apts",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "二楼",
      "A区"
    ],
    "fromZone": "A二楼木柱",
    "zh": "T A 二楼烧大坑清点火（原地左键）",
    "shortLabel": "二楼烧大坑火",
    "en": "T A Pit Molotov (Apps)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "A 二楼贴绿箭头木柱栏杆瞄走廊尽头亮缝石门框原地左键直扔，安全烤出 A 大坑死角主守 CT，配合阳台闪打 A 核心。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.875,
      "y": 0.745
    },
    "nadesImg": "assets/nades/inferno__t-molly-pit-apts.jpg",
    "nadesPage": "https://tactician.it/nades/inferno/pit-molly-from-aps-be53dc06"
  },
  {
    "id": "inferno-ct-smoke-topmid",
    "type": "smoke",
    "subType": "控图烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路",
      "A大"
    ],
    "fromZone": "CT警家拱墙",
    "zh": "CT 警家固定点封中路烟（原地跳投）",
    "shortLabel": "警家中路烟",
    "en": "CT Top Mid Smoke (CT Spawn)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "CT 警家贴石拱花坛墙边瞄木檐黑梁原地跳投，不挑出生位稳封中路前段，拖延 A 区节奏。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.565,
      "y": 0.65
    },
    "nadesImg": "assets/nades/inferno__ct-smoke-topmid-ctspawn.jpg",
    "nadesPage": "https://csnades.gg/inferno/smokes/top-mid-from-ct-spawn"
  },
  {
    "id": "inferno-ct-flash-short-pit",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "A大",
      "A区"
    ],
    "fromZone": "A大坑",
    "zh": "CT A 大坑反清 A1 / A 小闪（原地左键）",
    "shortLabel": "大坑反A1闪",
    "en": "CT Short / A1 Pop-Flash (Pit)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "A 大坑石墙内角瞄蓝卡车顶正上方绿窗下沿原地左键直扔，零暴露全白 A1 与锅炉房出点 T。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.695,
      "y": 0.705
    },
    "nadesImg": "assets/nades/inferno__ct-flash-short-pit.jpg",
    "nadesPage": "https://csnades.gg/inferno/flashbangs/short-from-pit"
  },
  {
    "id": "inferno-ct-molly-boiler-minipit",
    "type": "molotov",
    "subType": "防推火",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "A大",
      "A区"
    ],
    "fromZone": "A小坑",
    "zh": "CT 小坑烧锅炉房 / A1 口防推火（原地左键）",
    "shortLabel": "小坑锅炉火",
    "en": "CT Boiler / A1 Molotov (Mini Pit)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "A 小坑贴石墙角瞄蓝卡车顶偏左边缘原地左键直扔，烧断锅炉房与 A1 出口提速。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.665,
      "y": 0.72
    },
    "nadesImg": "assets/nades/inferno__ct-molly-boiler-minipit.jpg",
    "nadesPage": "https://tactician.it/nades/inferno/boiler-molly-from-mini-pit-dbd03b86"
  },
  {
    "id": "inferno-ct-flash-topmid-long",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "A大",
      "中路"
    ],
    "fromZone": "A大门洞",
    "zh": "CT A 大反清中路高爆闪（原地左键）",
    "shortLabel": "A大反中闪",
    "en": "CT Top Mid Pop-Flash (A Long)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "A 大门洞右侧石墙角瞄橙瓦矮檐与屋檐夹角原地左键直扔，A 大步枪/狙击反抢中路核心纯左键闪。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.61,
      "y": 0.665
    },
    "nadesImg": "assets/nades/inferno__ct-flash-topmid-long.jpg",
    "nadesPage": "https://tactician.it/nades/inferno/top-mid-flash-from-long-eeeaf6e0"
  },
      {
        "id": "inferno-t-molly-coffins-halfwall",
        "type": "molotov",
        "subType": "清点火",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "execute",
        "zones": [
          "香蕉道",
          "B区"
        ],
        "fromZone": "香蕉道半墙",
        "zh": "T 半墙烧 B 棺材清点火（原地跳投）",
        "shortLabel": "半墙烧棺材火",
        "en": "T B Coffins Molotov (Half Wall)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "香蕉道石板/半墙左侧墙角站定，瞄靠墙木板右边缘中上部原地跳投，完整烧满棺材平台与后角逼出棺材大狙，打 B 第一清点火。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.58,
          "y": 0.145
        },
        "nadesImg": "assets/nades/inferno__t-molly-coffins-halfwall.jpg",
        "nadesPage": "https://csnades.gg/inferno/molotovs/coffins-from-half-wall-b"
      },
      {
        "id": "inferno-ct-molly-car-oranges",
        "type": "molotov",
        "subType": "防守火",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "midround",
        "zones": [
          "香蕉道",
          "B区"
        ],
        "fromZone": "B包喷泉/一二箱",
        "zh": "CT 一二箱纯左键烧香蕉道车位火（原地左键）",
        "shortLabel": "一二箱烧车位火",
        "en": "CT Banana Car Molotov (Oranges)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "B 包点喷泉边木长椅拐角站定，瞄粉色墙面窗户左下绿植交界处纯左键直扔，零暴露烧满香蕉道车位与石墙死角。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.49,
          "y": 0.415
        },
        "nadesImg": "assets/nades/inferno__ct-molly-car-oranges.jpg",
        "nadesPage": "https://csnades.gg/inferno/molotovs/car-from-oranges"
      },
      {
        "id": "inferno-ct-smoke-bentrance-moto",
        "type": "smoke",
        "subType": "支援烟",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "midround",
        "zones": [
          "A大",
          "B区"
        ],
        "fromZone": "A点马棚",
        "zh": "CT A 马棚远程支援封 B 包口烟（原地跳投）",
        "shortLabel": "马棚跨图B口烟",
        "en": "CT B Entrance Cross-Map Smoke (Moto)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "A 点马棚灰卷帘门右侧门柱角站定，瞄右侧木屋檐最左端木梁底角原地跳投，A 点队友远程跨图帮 B 包续烟拖延进攻。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.47,
          "y": 0.285
        },
        "nadesImg": "assets/nades/inferno__ct-smoke-bentrance-moto.jpg",
        "nadesPage": "https://csnades.gg/inferno/smokes/b-entrance-from-moto"
      },
      {
        "id": "inferno-t-smoke-library-altmid",
        "type": "smoke",
        "subType": "爆弹烟",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "execute",
        "zones": [
          "侧道",
          "A大",
          "二楼"
        ],
        "fromZone": "侧道蓝牌角",
        "zh": "T 侧道墙角封 A 书房 / 图书馆烟（原地跳投）",
        "shortLabel": "侧道书房烟",
        "en": "T Library Smoke (Alt Mid)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "侧道蓝牌下方墙角站定，瞄阳台门框右上角红花盆旁原地跳投，完整封死 A 点书房 / 图书馆门洞，打 A 配合马棚/链接烟切断大狙与回防。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.894,
          "y": 0.605
        },
        "nadesImg": "assets/nades/inferno__t-smoke-library-altmid.jpg",
        "nadesPage": "https://csnades.gg/inferno/smokes/library-from-alt-mid"
      },
      {
        "id": "inferno-t-smoke-pit-altmid",
        "type": "smoke",
        "subType": "进点烟",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "execute",
        "zones": [
          "侧道",
          "A大",
          "A区"
        ],
        "fromZone": "侧道扫帚花盆角",
        "zh": "T 侧道墙角封 A 大坑烟（原地跳投）",
        "shortLabel": "侧道封A大坑烟",
        "en": "T A Pit Smoke (Alt Mid)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "侧道入口右侧花盆与扫帚墙角站定，瞄墙面 CASA 字样右侧 A 字母右上方原地跳投，精准落于 A 大坑口切断小镇最难清的大坑守位视野。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.805,
          "y": 0.78
        },
        "nadesImg": "assets/nades/inferno__t-smoke-pit-altmid.jpg",
        "nadesPage": "https://csnades.gg/inferno/smokes/pit-from-alt-mid"
      },
      {
        "id": "inferno-ct-flash-bentrance-ct",
        "type": "flash",
        "subType": "反清闪",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "early",
        "zones": [
          "香蕉道",
          "B区"
        ],
        "fromZone": "CT警家小窗角",
        "zh": "CT 警家纯左键反清 B 包入口闪（原地左键）",
        "shortLabel": "警家反清B口闪",
        "en": "CT B Entrance Pop-Flash (CT Spawn)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "CT 警家蓝箭头路牌旁小窗墙角站定，瞄黄墙竖管固定卡箍接墙处纯左键直扔，零暴露越墙高爆全白香蕉道进 B 包口与三箱前，保 B 拖延或反清极稳。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.465,
          "y": 0.285
        },
        "nadesImg": "assets/nades/inferno__ct-flash-bentrance-ct.jpg",
        "nadesPage": "https://csnades.gg/inferno/flashbangs/b-entrance-from-ct"
      },
      {
        "id": "inferno-ct-molly-minipit-short",
        "type": "molotov",
        "subType": "清点火",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "mid",
        "zones": [
          "A大",
          "A区"
        ],
        "fromZone": "A小墙角花盆",
        "zh": "CT A 小花盆烧小坑防推 / 回防火（原地跳投）",
        "shortLabel": "A小烧小坑火",
        "en": "CT Mini Pit Molotov (A Short)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "站上 A 小墙角红陶花盆正上方，瞄木长凳右端上方紧贴石墙边缘原地跳投，烧满小坑掩体与阳台下方死角，阻断 A1 推进或辅助回防清点。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.855,
          "y": 0.775
        },
        "nadesImg": "assets/nades/inferno__ct-molly-minipit-short.jpg",
        "nadesPage": "https://csnades.gg/inferno/molotovs/mini-pit-from-short"
      },
      {
        "id": "inferno-t-smoke-boiler-altmid",
        "type": "smoke",
        "subType": "控图烟",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "mid",
        "zones": [
          "侧道",
          "中路",
          "A区"
        ],
        "fromZone": "侧道红墙铁窗",
        "zh": "T 侧道纯左键封锅炉房 / A1 口烟（原地左键）",
        "shortLabel": "锅炉房烟",
        "en": "T Boiler / A1 Smoke (Alt Mid)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "侧道红墙铁栅栏窗正中央贴墙站定，瞄拱桥下方两扇小黑窗正中央纯左键直扔，零暴露严密封死锅炉房口与 A1 通道，掩护上二楼或安全控中。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.650,
          "y": 0.695
        },
        "nadesImg": "assets/nades/inferno__t-smoke-boiler-altmid.jpg",
        "nadesPage": "https://csnades.gg/inferno/smokes/boiler-from-alt-mid"
      },
      {
        "id": "inferno-t-smoke-arches-altmid",
        "type": "smoke",
        "subType": "控A烟",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "mid",
        "zones": [
          "侧道",
          "中路",
          "A区"
        ],
        "fromZone": "侧道红门花盆角",
        "zh": "T 侧道红门角封拱门 / A 链接烟（原地跳投）",
        "shortLabel": "侧道拱门烟",
        "en": "T Arches Smoke (Alt Mid)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "侧道红木门右侧墙角紧贴门框站定，瞄粉色墙屋角边缘黑点处原地跳投，零暴露严密封死拱门 A 链接，配合马棚或书房烟稳夹 A。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.717,
          "y": 0.522
        },
        "nadesImg": "assets/nades/inferno__t-smoke-arches-altmid.jpg",
        "nadesPage": "https://csnades.gg/inferno/smokes/arches-from-alt-mid"
      },
      {
        "id": "inferno-t-molly-dark-sandbags",
        "type": "molotov",
        "subType": "清点火",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "exec",
        "zones": [
          "香蕉道",
          "B区"
        ],
        "fromZone": "香蕉道红棚墙角",
        "zh": "T 香蕉道墙角烧 B 暗角 / 死角火（原地跳投）",
        "shortLabel": "B暗角火",
        "en": "T Dark Molotov (Sandbags)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "香蕉道中段红色店棚下方石台墙角卡死，瞄黄墙壁画字母 MACCHERONI 中 H 左下角原地跳投，零暴露烧空 B 包深处暗角死点，进 B 不吃背身。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.418,
          "y": 0.126
        },
        "nadesImg": "assets/nades/inferno__t-molly-dark-sandbags.jpg",
        "nadesPage": "https://csnades.gg/inferno/molotovs/dark-from-sandbags"
      },
      {
        "id": "inferno-t-flash-bsite-banana",
        "type": "flash",
        "subType": "进点高爆闪",
        "side": "t",
        "tier": "S",
        "phase": "execute",
        "zones": [
          "香蕉道",
          "B区"
        ],
        "fromZone": "香蕉道铁栅",
        "zh": "T 香蕉道跳投进 B 包高爆闪（原地跳投）",
        "shortLabel": "香蕉进B闪",
        "en": "T B Site Entry Pop-Flash (Banana)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "香蕉道铁栅门框右侧墙角贴紧站定，瞄 B 字左侧墙体竖边中段原地跳投，高空翻越 B 口墙体全白棺材、一二箱与包点直架。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "flashMeta": {
          "solo": "配合队友进点最佳",
          "timing": "棺材烟与警家烟落地准备提速进 B",
          "followUp": "高爆翻墙瞬间前排双拉清一二箱与三箱"
        },
        "land": {
          "x": 0.48,
          "y": 0.235
        },
        "nadesImg": "assets/nades/inferno__t-flash-bsite-banana.jpg",
        "nadesPage": "https://tactician.it/nades/inferno/b-flash-from-banana-0fb01350"
      },
      {
        "id": "inferno-ct-smoke-bentrance-coffins",
        "type": "smoke",
        "subType": "续封防守烟",
        "side": "ct",
        "tier": "S",
        "phase": "midround",
        "zones": [
          "香蕉道",
          "B区"
        ],
        "fromZone": "B棺材后",
        "zh": "CT 棺材侧原地跳投补 B 口烟（原地跳投）",
        "shortLabel": "棺材补B口烟",
        "en": "CT B Entrance Re-Smoke (Coffins)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "棺材后双木门墙角贴紧站定，瞄石拱上方阳台铁栏拐角原地跳投，B 点主守零暴露续封香蕉道 B 入口拖住爆弹节奏。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.492,
          "y": 0.276
        },
        "nadesImg": "assets/nades/inferno__ct-smoke-bentrance-coffins.jpg",
        "nadesPage": "https://csnades.gg/inferno/smokes/b-entrace-from-coffins"
      },
      {
        "id": "inferno-ct-flash-banana-pillar",
        "type": "flash",
        "subType": "反清闪",
        "side": "ct",
        "tier": "S",
        "phase": "midround",
        "zones": [
          "香蕉道",
          "B区"
        ],
        "fromZone": "B包喷泉石柱",
        "zh": "CT B 包石柱纯左键反清香蕉道闪（原地左键）",
        "shortLabel": "石柱反香蕉闪",
        "en": "CT Banana Pop-Flash (B Pillar)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "B 包喷泉石柱正面左侧砖沿站定，瞄阳台下脚手架横竖杆交叉处原地左键直扔，B 点主守无需退警家即可越墙瞬爆全白香蕉道推进 T。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "flashMeta": {
          "solo": "单人/配合均可",
          "timing": "B 口烟快散或听见车位/半墙推进声",
          "followUp": "爆闪瞬间借石柱或花坛拉出反刷香蕉道"
        },
        "land": {
          "x": 0.505,
          "y": 0.355
        },
        "nadesImg": "assets/nades/inferno__ct-flash-banana-pillar.jpg",
        "nadesPage": "https://tactician.it/nades/inferno/banana-flash-from-pillar-2aed8012"
      }
]
  },
  {
"slug": "nuke",
"zh": "核子危机",
"en": "Nuke",
"priority": "B",
"roleSummary": "全位置覆盖：外场 / 三楼 / 铁板 / A 区 / B 区",
"allZones": [
  "外场",
  "三楼",
  "铁板",
  "管道",
  "铁门"
],
"defaultMyZones": {
  "t": [
    "外场"
  ],
  "ct": [
    "三楼",
    "铁板",
    "外场"
  ]
},
"icon": "assets/icons/nuke.png",
"radar": "assets/radars/nuke.svg",
"nadesHub": "https://nades.ai/zh/nuke/sheets",
"setposHub": "https://setpos.gg/zh/nuke/cheat-sheet",
"utilities": [
  {
    "id": "nuke-outside-tred-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "外场"
    ],
    "fromZone": "T外场卡车后",
    "zh": "T 外场一线近烟（红箱前 · 卡车后固定点）",
    "shortLabel": "外场一线近烟",
    "en": "Outside Close T Red Smoke (Behind Truck)",
    "proCount": 3436,
    "statsSource": "nades.ai",
    "note": "核子 T 方外场高频基础烟，不看出生位，卡车后原地跳投封红箱前（3,436× 职业投掷，占 T 回合 22%）。",
    "tech": "原地跳投",
    "land": {
      "x": 0.565,
      "y": 0.685
    },
    "nadesImg": "assets/nades/nuke__outside-tred-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/nuke/smoke/outside-close-t-red-from-behind-truck"
  },
  {
    "id": "nuke-outside-secret-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "外场"
    ],
    "fromZone": "T外场卡车旁",
    "zh": "T 外场一线秘道远烟（卡车旁固定点）",
    "shortLabel": "外场一线远烟",
    "en": "Outside Close Secret Smoke (Beside Truck)",
    "proCount": 1597,
    "statsSource": "nades.ai",
    "note": "卡车旁原地跳投遮挡外场大仓/秘道口视野（1,597× 职业投掷，占 T 回合 9.7%），配近烟配合遮挡下秘道视野。",
    "tech": "原地跳投",
    "land": {
      "x": 0.645,
      "y": 0.695
    },
    "nadesImg": "assets/nades/nuke__outside-secret-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/nuke/smoke/outside-close-secret-from-beside-truck"
  },
  {
    "id": "nuke-ct-squeaky-heaven",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "三楼",
      "铁门"
    ],
    "fromZone": "CT三楼天堂",
    "zh": "CT 三楼天堂封铁门烟（三楼步枪必会）",
    "shortLabel": "三楼铁门烟",
    "en": "CT Squeaky Smoke (Heaven)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "三楼步枪守 A 常用！天堂原地左键无声遮挡铁门防爆门（占 CT 回合 3.7%）。",
    "tech": "原地左键",
    "land": {
      "x": 0.505,
      "y": 0.515
    },
    "nadesImg": "assets/nades/nuke__ct-squeaky-heaven.jpg",
    "nadesPage": "https://nades.ai/zh/nuke/smoke/squeaky-from-heaven-ct"
  },
  {
    "id": "nuke-ct-squeaky-default",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": false,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "三楼",
      "铁门"
    ],
    "fromZone": "A包默认位",
    "zh": "CT A 包默认位补铁门烟（包点防守）",
    "shortLabel": "A包铁门烟",
    "en": "CT Squeaky Re-Smoke (A Default)",
    "proCount": 1100,
    "statsSource": "nades.ai",
    "note": "A 包默认位原地左键直封铁门拖延进攻（1,100× 职业投掷，占 CT 回合 7.1%）。",
    "tech": "原地左键",
    "land": {
      "x": 0.515,
      "y": 0.545
    },
    "nadesImg": "assets/nades/nuke__ct-squeaky-default.jpg",
    "nadesPage": "https://nades.ai/zh/nuke/smoke/squeaky-from-a-default"
  },
  {
    "id": "nuke-outside-main",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "外场"
    ],
    "fromZone": "T出生点",
    "zh": "外场近正门 / 一线快烟",
    "shortLabel": "外场正门",
    "en": "Close Main Outside",
    "proCount": 150,
    "statsSource": "nades.ai",
    "note": "T 外场控图高频基础烟，遮挡正门/大仓视野，安全推进下 K1 秘道。",
    "spawns": [
      5,
      6,
      7,
      8
    ],
    "tech": "跑动W跳投",
    "land": {
      "x": 0.6153,
      "y": 0.6568
    },
    "nadesImg": "assets/nades/nuke__outside-close-main-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/nuke/sheets/outside-close-main-insta-smokes-t",
    "setposImg": "assets/setpos/nuke__outside-main.jpg",
    "setposPage": "https://setpos.gg/zh/nuke/cheat-sheet/outside-main"
  },
  {
    "id": "nuke-t-red",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": true,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "外场"
    ],
    "fromZone": "T出生点",
    "zh": "外场红箱快烟",
    "shortLabel": "红箱",
    "en": "T Red Insta",
    "proCount": 13,
    "statsSource": "nades.ai",
    "note": "遮挡外场红箱前点，防 CT 狙击手开局前压红箱。",
    "spawns": [
      1,
      4,
      7
    ],
    "tech": "原地跳投",
    "land": {
      "x": 0.5234,
      "y": 0.7064
    },
    "nadesImg": "assets/nades/nuke__t-red-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/nuke/sheets/t-red-insta-smokes-t",
    "setposImg": "assets/setpos/nuke__t-red.jpg",
    "setposPage": "https://setpos.gg/zh/nuke/cheat-sheet/t-red"
  },
  {
    "id": "nuke-squeaky",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": false,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "铁门"
    ],
    "fromZone": "T出生点",
    "zh": "铁门 / 绕后快烟",
    "shortLabel": "铁门",
    "en": "Squeaky Lurk",
    "proCount": 76,
    "statsSource": "nades.ai",
    "note": "配合破门静音摸 A 门或快速切通风口管道。",
    "spawns": [],
    "tech": "开局快烟",
    "land": {
      "x": 0.52,
      "y": 0.53
    },
    "nadesImg": "assets/nades/nuke__squeaky-lurk-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/nuke/sheets/squeaky-lurk-insta-smokes-t"
  },
  {
    "id": "nuke-vent",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": false,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "管道"
    ],
    "fromZone": "T出生点",
    "zh": "管道 / 通风口快烟",
    "shortLabel": "管道",
    "en": "Vent Insta",
    "proCount": null,
    "statsSource": "setpos.gg",
    "note": "提速下管道切 B 区快烟（setpos.gg 补充）。",
    "spawns": [
      3,
      5,
      6,
      7,
      8
    ],
    "tech": "跑动W跳投",
    "land": {
      "x": 0.5484,
      "y": 0.5739
    },
    "setposImg": "assets/setpos/nuke__vent.jpg",
    "setposPage": "https://setpos.gg/zh/nuke/cheat-sheet/vent"
  },
  {
    "id": "nuke-outside",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": false,
    "tier": "B",
    "phase": "opening",
    "zones": [
      "外场"
    ],
    "fromZone": "T出生点",
    "zh": "外场深一线快烟",
    "shortLabel": "外场深",
    "en": "Outside Insta",
    "proCount": 7,
    "statsSource": "nades.ai",
    "note": "外场另一侧一线烟落点，配合组成双烟墙下秘道。",
    "spawns": [],
    "tech": "开局快烟",
    "land": {
      "x": 0.655,
      "y": 0.715
    },
    "nadesImg": "assets/nades/nuke__outside-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/nuke/sheets/outside-insta-smokes-t"
  },
  {
    "id": "nuke-flash-asite-troof-t",
    "type": "flash",
    "subType": "进点闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A区"
    ],
    "fromZone": "T房顶",
    "zh": "T 房顶天窗进 A 高爆闪（原地跳投）",
    "shortLabel": "天窗进A闪",
    "en": "A Site Flash (T Roof)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "T 房顶固定点原地跳投过天窗高爆（占回合 12%），打 A 点最核心单双排进点闪。",
    "tech": "原地跳投",
    "land": {
      "x": 0.575,
      "y": 0.5
    },
    "nadesImg": "assets/nades/nuke__flash-asite-troof-t.jpg",
    "nadesPage": "https://nades.ai/zh/nuke/flash/a-site-from-t-roof"
  },
  {
    "id": "nuke-molly-asite-troof-t",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A区"
    ],
    "fromZone": "T房顶",
    "zh": "T 房顶天窗烧 A 后点/默认火（原地跳投）",
    "shortLabel": "A后点火",
    "en": "A Site Back/Default Molotov (T Roof)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "与天窗进 A 闪同站位同瞄点原地跳投（占回合 9.2%），直接烧清 A 点默认与后点。",
    "tech": "原地跳投",
    "land": {
      "x": 0.585,
      "y": 0.485
    },
    "nadesImg": "assets/nades/nuke__molly-asite-troof-t.jpg",
    "nadesPage": "https://nades.ai/zh/nuke/molotov/a-site-back-default-from-t-roof-jump-throw"
  },
  {
    "id": "nuke-flash-ramp-trophy-t",
    "type": "flash",
    "subType": "自助闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "铁板",
      "B区"
    ],
    "fromZone": "奖杯室",
    "zh": "奖杯室抢铁板自助闪（纯左键）",
    "shortLabel": "铁板闪",
    "en": "Top Ramp Flash (Trophy)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "奖杯室门口纯左键直扔（占回合 5.2%），高爆白掉铁板箱后与高台直架 CT。",
    "tech": "原地左键",
    "land": {
      "x": 0.57,
      "y": 0.345
    },
    "nadesImg": "assets/nades/nuke__flash-ramp-trophy-t.jpg",
    "nadesPage": "https://nades.ai/zh/nuke/flash/top-ramp-from-trophy"
  },
  {
    "id": "nuke-molly-bigbox-trophy-t",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "铁板",
      "B区"
    ],
    "fromZone": "奖杯室",
    "zh": "奖杯室烧铁板大箱火（纯左键）",
    "shortLabel": "铁板大箱火",
    "en": "Big Box Molotov (Trophy)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "奖杯室门口纯左键直扔（占回合 2.6%），配合铁板闪逼退大箱主守架枪位。",
    "tech": "原地左键",
    "land": {
      "x": 0.548,
      "y": 0.365
    },
    "nadesImg": "assets/nades/nuke__molly-bigbox-trophy-t.jpg",
    "nadesPage": "https://nades.ai/zh/nuke/molotov/big-box-from-trophy"
  },
  {
    "id": "nuke-molly-hut-heaven-ct",
    "type": "molotov",
    "subType": "防守火",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "A区",
      "三楼"
    ],
    "fromZone": "三楼天堂",
    "zh": "三楼天堂烧黄房口防 Rush 火（纯左键）",
    "shortLabel": "黄房口火",
    "en": "Hut Molotov (Heaven)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "CT 三楼纯左键直扔黄房出口（占回合 1.8%），低暴露安全拖延 T 快出黄房。",
    "tech": "原地左键",
    "land": {
      "x": 0.55,
      "y": 0.505
    },
    "nadesImg": "assets/nades/nuke__molly-hut-heaven-ct.jpg",
    "nadesPage": "https://nades.ai/zh/nuke/molotov/hut-from-heaven"
  },
  {
    "id": "nuke-he-lurkbreak-heaven-ct",
    "type": "he",
    "subType": "炸烟雷",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "A区",
      "三楼",
      "铁门"
    ],
    "fromZone": "三楼天堂",
    "zh": "三楼天堂炸 A 点单摸烟雷（纯左键）",
    "shortLabel": "A点炸烟雷",
    "en": "Lurk Break HE (Heaven)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "三楼天堂纯左键直扔（占回合 1.4%），炸散 A 点单摸或铁门烟雾直接抓人。",
    "tech": "原地左键",
    "land": {
      "x": 0.532,
      "y": 0.525
    },
    "nadesImg": "assets/nades/nuke__he-lurkbreak-heaven-ct.jpg",
    "nadesPage": "https://nades.ai/zh/nuke/he/lurk-break-from-heaven"
  },
  {
    "id": "nuke-ct-flash-asite-heaven",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "A区",
      "三楼"
    ],
    "fromZone": "三楼天堂",
    "zh": "CT 三楼天堂反清 A 包闪（原地左键）",
    "shortLabel": "三楼反清A闪",
    "en": "CT A Site Flash (Heaven)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "三楼天堂灭火器墙角原地左键直扔，A 包高空瞬爆白黄房/铁门出点 T，不白己方三楼视野。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.56,
      "y": 0.515
    },
    "nadesImg": "assets/nades/nuke__ct-flash-asite-heaven.jpg",
    "nadesPage": "https://csnades.gg/nuke/flashbangs/a-site-from-heaven"
  },
  {
    "id": "nuke-ct-flash-ramp-control",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "铁板",
      "B区"
    ],
    "fromZone": "铁板后绿墙",
    "zh": "CT 铁板反清奖杯室 / 铁板口闪（原地左键）",
    "shortLabel": "铁板反清闪",
    "en": "CT Ramp Control Flash (Ramp)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "铁板后绿墙管道角原地左键直扔，反弹至红走廊瞬爆白抢铁板的 T，步枪/狙击反清皆宜。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.585,
      "y": 0.355
    },
    "nadesImg": "assets/nades/nuke__ct-flash-ramp-control.jpg",
    "nadesPage": "https://tactician.it/nades/nuke/control-flash-from-ramp-3481ce43"
  },
  {
    "id": "nuke-t-he-tred-silo",
    "type": "he",
    "subType": "消耗雷",
    "side": "t",
    "personalCore": true,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "外场"
    ],
    "fromZone": "外场Silo下",
    "zh": "T 外场黄线角炸红箱雷（原地左键）",
    "shortLabel": "外场炸红箱雷",
    "en": "T Red Box HE (Under Silo)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "外场 Silo 下黄色斜纹框角瞄蓝垃圾箱左上方屋顶钢梁角原地左键直扔，抢外场消耗红箱前压与架枪 CT。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.515,
      "y": 0.715
    },
    "nadesImg": "assets/nades/nuke__t-he-tred-silo.jpg",
    "nadesPage": "https://csnades.gg/nuke/hegrenades/t-red-from-under-silo"
  },
  {
    "id": "nuke-ct-smoke-trophy-ramp",
    "type": "smoke",
    "subType": "防推烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "铁板",
      "B区"
    ],
    "fromZone": "铁板后黄柱电箱",
    "zh": "CT 铁板封奖杯室防 Rush 烟（原地跳投）",
    "shortLabel": "铁板奖杯烟",
    "en": "CT Trophy Smoke (Ramp)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "铁板后贴黄柱白电箱墙角瞄地面轨道与斜坡边缘交界原地跳投，安全封死奖杯室进铁板通道。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.535,
      "y": 0.42
    },
    "nadesImg": "assets/nades/nuke__ct-smoke-trophy-ramp.jpg",
    "nadesPage": "https://csnades.gg/nuke/smokes/trophy-from-ramp"
  },
  {
    "id": "nuke-ct-molly-silo-ctred",
    "type": "molotov",
    "subType": "清点火",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "外场"
    ],
    "fromZone": "CT外场蓝墙角",
    "zh": "CT 外场红箱烧大罐 / Silo 火（原地跳投）",
    "shortLabel": "红箱烧大罐火",
    "en": "CT Silo Molotov (CT Red)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "CT 外场车库旁蓝墙黄线内角瞄水泥屋檐右角与蓝箱边缘交界原地跳投，烧满大罐顶部逼退抢外场 T。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.495,
      "y": 0.65
    },
    "nadesImg": "assets/nades/nuke__ct-molly-silo-ctred.jpg",
    "nadesPage": "https://csnades.gg/nuke/molotovs/silo-from-ct-red"
  },
  {
    "id": "nuke-t-smoke-garage-outside",
    "type": "smoke",
    "subType": "控图烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "外场"
    ],
    "fromZone": "T外场黄垃圾箱",
    "zh": "T 外场固定点封车库烟（原地跳投）",
    "shortLabel": "外场车库烟",
    "en": "T Garage Smoke (Outside T Spawn)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "T 外场黄垃圾箱旁混凝土柱角瞄白墙右侧黄爬梯横杠原地跳投，不挑出生位稳封 CT 车库大狙位。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.715,
      "y": 0.695
    },
    "nadesImg": "assets/nades/nuke__t-smoke-garage-outside.jpg",
    "nadesPage": "https://csnades.gg/nuke/smokes/garage-from-outside-t-spawn"
  },
  {
    "id": "nuke-t-molly-rafters-troof",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": false,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "A区"
    ],
    "fromZone": "T房顶通风罩",
    "zh": "T 房顶纯左键烧 A 二楼横梁火（原地左键）",
    "shortLabel": "房顶横梁火",
    "en": "T Rafters Molotov (T Roof)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "T 房顶站在外侧银色通风罩顶瞄白墙顶压条与黄门左上角垂直交点原地左键直扔，烧退 A 二楼横梁高位 CT。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.618,
      "y": 0.51
    },
    "nadesImg": "assets/nades/nuke__t-molly-rafters-troof.jpg",
    "nadesPage": "https://csnades.gg/nuke/molotovs/rafters-from-t-roof"
  },
      {
        "id": "nuke-ct-smoke-silo-ctspawn",
        "type": "smoke",
        "subType": "常规烟",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "early",
        "zones": [
          "外场"
        ],
        "fromZone": "CT警家",
        "zh": "CT 警家封外场大罐顶防狙烟（原地跳投）",
        "shortLabel": "警家封大罐烟",
        "en": "CT Top Silo Smoke (CT Spawn)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "CT 警家靠红箱黄线墙角站定，瞄蓝白墙面最左端细横条拐角原地跳投，烟雾直落大罐顶部遮断外场大狙与上顶视野。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.48,
          "y": 0.64
        },
        "nadesImg": "assets/nades/nuke__ct-smoke-silo-ctspawn.jpg",
        "nadesPage": "https://csnades.gg/nuke/smokes/top-silo-from-ct-spawn"
      },
      {
        "id": "nuke-ct-he-silo-amain",
        "type": "he",
        "subType": "消耗雷",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "early",
        "zones": [
          "外场"
        ],
        "fromZone": "蓝房A门外",
        "zh": "CT 蓝房 A 门外纯左键炸大罐雷（原地左键）",
        "shortLabel": "蓝房炸大罐雷",
        "en": "CT Silo HE (A Main)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "蓝房外红底白字 ←A 牌右侧墙角站定，瞄水泥墙顶沿与红 A 白墙右交角纯左键直扔，凌空直炸大罐顶架枪 T。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.505,
          "y": 0.675
        },
        "nadesImg": "assets/nades/nuke__ct-he-silo-amain.jpg",
        "nadesPage": "https://csnades.gg/nuke/hegrenades/silo-from-a-main"
      },
      {
        "id": "nuke-ct-molly-dark-bramp",
        "type": "molotov",
        "subType": "回防火",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "retake",
        "zones": [
          "B区",
          "铁板"
        ],
        "fromZone": "B坡底",
        "zh": "CT B 坡底纯左键烧 B 包黑屋 / 红箱火（原地左键）",
        "shortLabel": "B坡烧黑屋火",
        "en": "CT B Dark Molotov (B Ramp)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "B 坡底蓝双开门右侧墙角站定，瞄 B 包左侧护栏前端立柱顶角纯左键直扔，与炸黑屋雷完全同点同瞄，零暴露清掉 B 包红箱与黑屋藏身位。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.615,
          "y": 0.425
        },
        "nadesImg": "assets/nades/nuke__ct-molly-dark-bramp.jpg",
        "nadesPage": "https://csnades.gg/nuke/molotovs/dark-from-b-ramp"
      },
      {
        "id": "nuke-ct-he-dark-bramp",
        "type": "he",
        "subType": "回防雷",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "retake",
        "zones": [
          "B区",
          "铁板"
        ],
        "fromZone": "B坡底",
        "zh": "CT B 坡底纯左键炸 B 包黑屋 / 红箱雷（同点同瞄）",
        "shortLabel": "B坡炸黑屋雷",
        "en": "CT B Dark HE (B Ramp)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "与烧黑屋火完全同站位同瞄点！B 坡底蓝双开门右侧墙角瞄护栏立柱顶角纯左键，火雷连扔稳收 B 包红箱与黑屋残血 T。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.635,
          "y": 0.45
        },
        "nadesImg": "assets/nades/nuke__ct-he-dark-bramp.jpg",
        "nadesPage": "https://csnades.gg/nuke/hegrenades/dark-from-b-ramp"
      },
      {
        "id": "nuke-ct-molly-squeaky-heaven",
        "type": "molotov",
        "subType": "防守火",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "early",
        "zones": [
          "A区",
          "三楼",
          "铁门"
        ],
        "fromZone": "三楼天堂",
        "zh": "CT 三楼天堂纯左键烧铁门口防 Rush 火（原地左键）",
        "shortLabel": "三楼烧铁门火",
        "en": "CT Squeaky Molotov (Heaven)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "三楼天堂窗边左侧墙柱角站定，瞄黄吊车上方高窗竖框底角纯左键直扔，烧满铁门口逼退强冲与快下管 T，与黄房火联动锁死 A 点。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.515,
          "y": 0.495
        },
        "nadesImg": "assets/nades/nuke__ct-molly-squeaky-heaven.jpg",
        "nadesPage": "https://csnades.gg/nuke/molotovs/squeaky-from-heaven"
      },
      {
        "id": "nuke-t-flash-hut-lobby",
        "type": "flash",
        "subType": "进点闪",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "execute",
        "zones": [
          "A区"
        ],
        "fromZone": "大厅黄柱角",
        "zh": "T 大厅纯左键出黄房高爆进 A 闪（原地左键）",
        "shortLabel": "大厅出黄房闪",
        "en": "T Hut Pop-Flash into A Site (Lobby)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "大厅右侧黄柱墙角站定，瞄黄房门内白配电箱左上方墙面纯左键直扔，贴门弹入 A 包瞬间高爆，全白包点与横梁架黄房 CT。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.535,
          "y": 0.535
        },
        "nadesImg": "assets/nades/nuke__t-flash-hut-lobby.jpg",
        "nadesPage": "https://csnades.gg/nuke/flashbangs/hut-from-lobby"
      },
      {
        "id": "nuke-t-smoke-amain-troof",
        "type": "smoke",
        "subType": "进点烟",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "execute",
        "zones": [
          "A区"
        ],
        "fromZone": "T房顶风管角",
        "zh": "T 房顶打 A 封正门 / 蓝房烟（左右键跳投）",
        "shortLabel": "房顶封A正门烟",
        "en": "T A Main / Mini Smoke (T Roof)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "先打碎天窗玻璃，站 T 房顶蓝白铁皮墙与大风管夹角，瞄黄门框红点上方门顶齐平处左右键跳投，精准封严 A 正门/蓝房入口，补齐房顶打 A 爆弹套件。教程点位，无职业使用统计。",
        "tech": "左右键跳投",
        "land": {
          "x": 0.61,
          "y": 0.605
        },
        "nadesImg": "assets/nades/nuke__t-smoke-amain-troof.jpg",
        "nadesPage": "https://csnades.gg/nuke/smokes/a-main-from-t-roof"
      },
      {
        "id": "nuke-t-smoke-heaven-silo",
        "type": "smoke",
        "subType": "进点烟",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "execute",
        "zones": [
          "A区",
          "外场"
        ],
        "fromZone": "外场大罐顶支架",
        "zh": "T 大罐纯左键封三楼天堂烟（原地左键）",
        "shortLabel": "大罐封三楼天堂烟",
        "en": "T Heaven Smoke (Silo)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "先打碎天窗玻璃，站外场大罐顶部中央金属支架正上方，瞄蓝带塔身右侧银色风管转角尖端纯左键直扔，免跳投零失误封死三楼天堂架枪视野。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.635,
          "y": 0.505
        },
        "nadesImg": "assets/nades/nuke__t-smoke-heaven-silo.jpg",
        "nadesPage": "https://csnades.gg/nuke/smokes/heaven-from-silo"
      },
      {
        "id": "nuke-ct-molly-asite-heaven",
        "type": "molotov",
        "subType": "防下包火",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "mid",
        "zones": [
          "A区",
          "三楼"
        ],
        "fromZone": "三楼灭火器角",
        "zh": "CT 三楼天堂纯左键烧 A 默认下包火（原地左键）",
        "shortLabel": "三楼烧A默认火",
        "en": "CT A Site Default Plant Deny Molotov (Heaven)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "三楼天堂右侧灭火器旁墙角站定，瞄黄柱左边缘与内窗墙角水平齐平处纯左键直扔，零暴露烧满双大罐间 A 包默认下包位，三楼防守断包实用火。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.568,
          "y": 0.555
        },
        "nadesImg": "assets/nades/nuke__ct-molly-asite-heaven.jpg",
        "nadesPage": "https://csnades.gg/nuke/molotovs/a-site-from-heaven"
      },
      {
        "id": "nuke-ct-flash-asite-ctspawn",
        "type": "flash",
        "subType": "回防闪",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "retake",
        "zones": [
          "A区",
          "三楼"
        ],
        "fromZone": "CT警家警示牌",
        "zh": "CT 警家纯左键穿三楼门回防 A 包闪（原地左键）",
        "shortLabel": "警家回防A包闪",
        "en": "CT A Site Retake Flash (CT Spawn)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "警家外墙黄色警示牌左侧边缘站定，瞄三楼黄门正上方壁灯中心纯左键直扔（三楼门打开时生效），穿三楼窗口凌空全白 A 包点与铁门方向，强力辅助回防。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.615,
          "y": 0.545
        },
        "nadesImg": "assets/nades/nuke__ct-flash-asite-ctspawn.jpg",
        "nadesPage": "https://csnades.gg/nuke/flashbangs/a-site-from-ct-spawn"
      },
      {
        "id": "nuke-t-molly-tred-undersilo",
        "type": "molotov",
        "subType": "外场火",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "early",
        "zones": [
          "外场"
        ],
        "fromZone": "外场铁网夹缝",
        "zh": "T 外场大罐下烧红箱后清点火（原地跳投）",
        "shortLabel": "红箱后火",
        "en": "T Behind T Red Molotov (Under Silo)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "T 外场两段铁丝网立柱夹缝正中站定，瞄蓝铁箱左下底角接地面处原地跳投，外场零暴露烧出贴红箱近点蹲守的 CT，配合一线烟安全下秘道。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.538,
          "y": 0.728
        },
        "nadesImg": "assets/nades/nuke__t-molly-tred-undersilo.jpg",
        "nadesPage": "https://csnades.gg/nuke/molotovs/behind-t-red-from-under-silo"
      },
      {
        "id": "nuke-t-molly-hutroof-silo",
        "type": "molotov",
        "subType": "进点火",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "execute",
        "zones": [
          "外场",
          "A区"
        ],
        "fromZone": "外场大罐顶",
        "zh": "T 大罐顶纯左键烧黄房顶清点火（原地左键）",
        "shortLabel": "黄房顶火",
        "en": "T Hut Roof Molotov (Silo)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "外场大罐顶部铁箍支架正中站定，瞄白色外墙立缝顶端紧贴屋檐处纯左键直扔，免跳投覆盖黄房顶部全平台逼退架枪 CT，辅助外场夹击 A 包。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.545,
          "y": 0.475
        },
        "nadesImg": "assets/nades/nuke__t-molly-hutroof-silo.jpg",
        "nadesPage": "https://csnades.gg/nuke/molotovs/hut-roof-from-silo"
      },
      {
        "id": "nuke-t-smoke-garage-undersilo",
        "type": "smoke",
        "subType": "外场烟",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "early",
        "zones": [
          "外场"
        ],
        "fromZone": "外场铁网黄牌",
        "zh": "T 外场大罐下纯左键封车库烟（原地左键）",
        "shortLabel": "纯左键车库烟",
        "en": "T Garage Smoke (Under Silo)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "T 外场铁丝网黄色 Caution 牌左侧贴网站定，瞄白色厂房屋檐左缘与上方电线交叉点纯左键直扔，免跳投封死外场车库大狙直架。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.745,
          "y": 0.675
        },
        "nadesImg": "assets/nades/nuke__t-smoke-garage-undersilo.jpg",
        "nadesPage": "https://csnades.gg/nuke/smokes/garage-from-under-silo"
      },
      {
        "id": "nuke-t-smoke-ctred-undersilo",
        "type": "smoke",
        "subType": "外场烟",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "early",
        "zones": [
          "外场"
        ],
        "fromZone": "外场大罐黄线",
        "zh": "T 外场大罐下纯左键封红箱侧过点烟（原地左键）",
        "shortLabel": "大罐红箱侧烟",
        "en": "T CT Red Cross Smoke (Under Silo)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "大罐下方地面黄线外侧圆点旁站定，瞄大罐右侧垂直管道中段金属卡箍正中纯左键直扔，免跳投隔断三楼与正门直架，配合红箱火安全下秘道。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.595,
          "y": 0.715
        },
        "nadesImg": "assets/nades/nuke__t-smoke-ctred-undersilo.jpg",
        "nadesPage": "https://csnades.gg/nuke/smokes/ct-red-from-under-silo"
      },
      {
        "id": "nuke-ct-smoke-squeaky-ctvent",
        "type": "smoke",
        "subType": "守A烟",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "hold",
        "zones": [
          "A区",
          "铁门",
          "管道"
        ],
        "fromZone": "A 点管道掩体角",
        "zh": "CT A 点管道旁纯左键封铁门烟（原地左键）",
        "shortLabel": "管道铁门烟",
        "en": "CT Squeaky Smoke (CT Vent)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "A 包管道侧铁箱掩体拐角贴紧站定，瞄地面黄色标线拐角交叉处纯左键直扔，零暴露稳封铁门出口拖延 A 区节奏。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.495,
          "y": 0.535
        },
        "nadesImg": "assets/nades/nuke__ct-smoke-squeaky-ctvent.jpg",
        "nadesPage": "https://tactician.it/nades/nuke/squeaky-smoke-from-ct-vent-c208f58a"
      },
      {
        "id": "nuke-ct-molly-topmain-ctred",
        "type": "molotov",
        "subType": "外场火",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "hold",
        "zones": [
          "外场",
          "A区"
        ],
        "fromZone": "外场红箱白墙角",
        "zh": "CT 外场红箱烧 A 正门顶 / 蓝房顶火（原地跳投）",
        "shortLabel": "蓝房顶火",
        "en": "CT Top Main Molotov (CT Red)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "外场 CT 红箱右侧白色厂房墙角卡死，瞄铁栏杆竖柱与外场铁皮房边沿交界处原地跳投，烧满蓝房顶直架与打断土匪爆弹配合。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.612,
          "y": 0.635
        },
        "nadesImg": "assets/nades/nuke__ct-molly-topmain-ctred.jpg",
        "nadesPage": "https://tactician.it/nades/nuke/top-main-molly-from-ct-red-72168af7"
      },
      {
        "id": "nuke-t-flash-outside-silo",
        "type": "flash",
        "subType": "控外场高爆闪",
        "side": "t",
        "tier": "S",
        "phase": "opening",
        "zones": [
          "外场"
        ],
        "fromZone": "外场大罐顶",
        "zh": "T 大罐顶纯左键反清外场高爆闪（原地左键）",
        "shortLabel": "大罐外场闪",
        "en": "T Outside Pop-Flash (Silo)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "外场大罐顶白管交汇处站稳，瞄蓝白厂房屋顶阶梯拐角原地左键直扔，高空瞬爆白掉红箱、车库与正门外直架大狙。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "flashMeta": {
          "solo": "单人/配合队友控外场",
          "timing": "外场烟落地前或掩护队友强压红箱与正门",
          "followUp": "高爆越顶瞬间队友拉出抢红箱或切正门下秘道"
        },
        "land": {
          "x": 0.61,
          "y": 0.675
        },
        "nadesImg": "assets/nades/nuke__t-flash-outside-silo.jpg",
        "nadesPage": "https://tactician.it/nades/nuke/outside-flash-from-silo-9d56328a"
      }
]
  },
  {
"slug": "cache",
"zh": "死城之谜",
"en": "Cache",
"priority": "B",
"roleSummary": "全位置覆盖：中路 / A 点 / B 区 / 太阳房",
"allZones": [
  "中路",
  "A点",
  "B厅",
  "B区"
],
"defaultMyZones": {
  "t": [
    "中路"
  ],
  "ct": [
    "中路",
    "A点"
  ]
},
"icon": "assets/icons/cache.png",
"radar": "assets/radars/cache.svg",
"nadesHub": "https://nades.ai/zh/cache/sheets",
"setposHub": "https://setpos.gg/zh/cache/cheat-sheet",
"utilities": [
  {
    "id": "cache-a-04-multi-exec-t",
    "type": "smoke",
    "subType": "一位双烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "multiSpot": true,
    "phase": "execute",
    "zones": [
      "A点"
    ],
    "fromZone": "A外04墙角",
    "zh": "🎯 一位多用：A 外「04 墙角」双烟爆弹（A 跳台 + A 包后点）",
    "shortLabel": "A外04双烟",
    "en": "Outside A 04 Corner 2-in-1 Execute (Catwalk + Back Site)",
    "proCount": 723,
    "statsSource": "nades.ai",
    "note": "严格同一站位不动脚连扔！卡紧 A 外 04 瓷砖墙角：① 左右键跳投封 A 跳台（3月 684×）；② W+左右键跳投封 A 包后点（3月 723×），参照点几乎重合一眼记住。",
    "tech": "左右键跳投 / W+左右键跳投",
    "land": {
      "x": 0.355,
      "y": 0.305
    },
    "nadesImg": "assets/nades/cache__a-04-multi-exec-t.jpg",
    "nadesPage": "https://nades.ai/zh/cache/smoke/catwalk-from-outside-a-jump-throw"
  },
  {
    "id": "cache-highway-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路",
      "A点"
    ],
    "fromZone": "中路车库",
    "zh": "T 车库封警家白箱 Highway 烟（控中第一核心）",
    "shortLabel": "警家白箱烟",
    "en": "Highway Smoke (Garage)",
    "proCount": 1594,
    "statsSource": "nades.ai",
    "note": "死城 T 方第一常用烟！中路车库固定点原地跳投封警家白箱（3月 1,594×，占 T 回合 27%！）。",
    "tech": "原地跳投",
    "land": {
      "x": 0.346,
      "y": 0.435
    },
    "nadesImg": "assets/nades/cache__highway-smoke-t.jpg",
    "nadesPage": "https://nades.ai/zh/cache/smoke/highway-from-garage"
  },
  {
    "id": "cache-ct-a-main-truck",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "A点"
    ],
    "fromZone": "A包卡车位",
    "zh": "CT 卡车位封 A 厅烟（守 A 拖延必会）",
    "shortLabel": "CT卡车A厅烟",
    "en": "CT A Main Smoke (Truck)",
    "proCount": 998,
    "statsSource": "nades.ai",
    "note": "CT 守 A 常用！卡车位安全原地左键直封 A 厅拖延进攻（998× 职业投掷，占 CT 回合 8.7%）。",
    "tech": "原地左键",
    "land": {
      "x": 0.485,
      "y": 0.28
    },
    "nadesImg": "assets/nades/cache__ct-a-main-truck.jpg",
    "nadesPage": "https://nades.ai/zh/cache/smoke/a-main-from-truck-standing-throw"
  },
  {
    "id": "cache-ct-a-main-quad",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "A点"
    ],
    "fromZone": "A包石墙角",
    "zh": "CT A 包点补 A 厅门烟（守 A 拖延）",
    "shortLabel": "CT包点A厅门烟",
    "en": "CT A Main Door Smoke (Quad)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "A 包最里面石墙和绿栏杆的夹角，原地左键挡住 A 厅门口，落点比卡车位那颗更靠门口。教程点位，没有职业投掷统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.437,
      "y": 0.27
    },
    "nadesImg": "assets/nades/cache__ct-a-main-quad.jpg",
    "nadesPage": "https://csnades.gg/cache/smokes/a-main-from-quad"
  },
  {
    "id": "cache-ct-b-halls-connector",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "中路",
      "B厅"
    ],
    "fromZone": "连接栏杆",
    "zh": "CT 连接封 B 厅口烟（挡车库后院通 B 厅的门）",
    "shortLabel": "连接B厅口烟",
    "en": "CT B Halls Door Smoke (Garbage from Connector)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "连接出口贴住栏杆中间的竖杆，原地跳投挡住车库后院通 B 厅的门，拖住从中路转 B 的 T。教程点位，没有职业投掷统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.532,
      "y": 0.646
    },
    "nadesImg": "assets/nades/cache__ct-garbage-connector.jpg",
    "nadesPage": "https://csnades.gg/cache/smokes/garbage-from-connector"
  },
  {
    "id": "cache-ct-molly-boost-connector",
    "type": "molotov",
    "subType": "清点火",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "中路"
    ],
    "fromZone": "连接栏杆右角",
    "zh": "CT 连接烧中路双架位火",
    "shortLabel": "双架位火",
    "en": "CT Mid Boost Molotov (Connector)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "连接出口栏杆和墙的夹角，原地跳投烧到绿铁门上方的小屋顶，逼走双架在上面的人。教程点位，没有职业投掷统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.515,
      "y": 0.478
    },
    "nadesImg": "assets/nades/cache__ct-molly-boost-connector.jpg",
    "nadesPage": "https://csnades.gg/cache/molotovs/boost-from-connector-b"
  },
  {
    "id": "cache-ct-flash-amain-asite",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "A点"
    ],
    "fromZone": "A包白墙后",
    "zh": "CT A 包白墙反清 A 厅闪（原地左键）",
    "shortLabel": "反清A厅闪",
    "en": "CT A Main Pop Flash (A Site)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "A 包点右侧白墙拐角原地左键直扔，弹进 A 厅出口白掉推进 T，掩护自己或队友反清 A 厅。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.465,
      "y": 0.245
    },
    "nadesImg": "assets/nades/cache__ct-flash-amain-asite.jpg",
    "nadesPage": "https://tactician.it/nades/cache/a-main-flash-from-a-site-2-04750c53"
  },
  {
    "id": "cache-ct-he-adefault-truck",
    "type": "he",
    "subType": "防下包雷",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "retake",
    "zones": [
      "A点"
    ],
    "fromZone": "A包卡车位",
    "zh": "CT 卡车炸 A 默认下包位雷（原地左键）",
    "shortLabel": "炸A默认雷",
    "en": "CT A Default HE (Truck)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "A 包卡车车头与墙夹角原地左键直扔，精准高伤直炸 A 红箱默认下包位。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.315,
      "y": 0.32
    },
    "nadesImg": "assets/nades/cache__ct-he-adefault-truck.jpg",
    "nadesPage": "https://tactician.it/nades/cache/a-default-he-from-truck-8f2e78ad"
  },
  {
    "id": "cache-ct-he-checkers-bsite",
    "type": "he",
    "subType": "消耗雷",
    "side": "ct",
    "personalCore": false,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "B区",
      "B厅"
    ],
    "fromZone": "B包三箱",
    "zh": "CT B 包三箱炸剧毒 / B 厅雷（原地跳投）",
    "shortLabel": "炸剧毒雷",
    "en": "CT Checkers / Toxic HE (B Triple)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "B 包点三箱旁原地跳投，越过破窗直炸剧毒/B 厅下层消耗架枪或卡点 T。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.435,
      "y": 0.715
    },
    "nadesImg": "assets/nades/cache__ct-he-checkers-bsite.jpg",
    "nadesPage": "https://tactician.it/nades/cache/toxic-he-from-tripple-92678a7d"
  },
  {
    "id": "cache-b-tree-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B区",
      "B厅"
    ],
    "fromZone": "太阳房",
    "zh": "太阳房纯左键树位 Tree 烟",
    "shortLabel": "B树位常规烟",
    "en": "B Tree Room Smoke (Sun Room)",
    "proCount": 634,
    "statsSource": "nades.ai",
    "note": "太阳房绿栅栏固定点纯原地左键直封树位（免 W 跑，容错极高），打 B 切断警家回防核心烟。",
    "tech": "原地左键",
    "land": {
      "x": 0.252,
      "y": 0.732
    },
    "nadesImg": "assets/nades/cache__tree-sunroom-left-t.jpg",
    "nadesPage": "https://nades.ai/zh/cache/smoke/tree-from-sun-room-t"
  },
  {
    "id": "cache-garage",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "CT出生点",
    "zh": "中路车库快烟",
    "shortLabel": "车库",
    "en": "Garage Insta",
    "proCount": 1383,
    "statsSource": "nades.ai",
    "note": "Cache CT 1-5 全身位高频开局快烟，开局封车库，抢占中路主动权。",
    "spawns": [
      1,
      2,
      3,
      4,
      5
    ],
    "tech": "跑动直投",
    "land": {
      "x": 0.5271,
      "y": 0.5363
    },
    "nadesImg": "assets/nades/cache__garage-insta-smokes-ct.webp",
    "nadesPage": "https://nades.ai/zh/cache/sheets/garage-insta-smokes-ct",
    "setposImg": "assets/setpos/cache__garage.jpg",
    "setposPage": "https://setpos.gg/zh/cache/cheat-sheet/garage"
  },
  {
    "id": "cache-connector",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "T出生点",
    "zh": "Z 字 / 连接快烟",
    "shortLabel": "Z字连接",
    "en": "Z / Connector Insta",
    "proCount": 66,
    "statsSource": "nades.ai",
    "note": "T 抢中路高频基础烟，遮挡 CT 中路 Z 字狙位。",
    "spawns": [
      1,
      2,
      4,
      5,
      7,
      8,
      9,
      10
    ],
    "tech": "跑动W跳投",
    "land": {
      "x": 0.2917,
      "y": 0.5791
    },
    "nadesImg": "assets/nades/cache__z-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/cache/sheets/z-insta-smokes-t",
    "setposImg": "assets/setpos/cache__connector.jpg",
    "setposPage": "https://setpos.gg/zh/cache/cheat-sheet/connector"
  },
  {
    "id": "cache-boost",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "T出生点",
    "zh": "中路双架位快烟",
    "shortLabel": "双架",
    "en": "Mid Boost Insta",
    "proCount": 3,
    "statsSource": "nades.ai",
    "note": "遮挡中路右侧高台双架位，防 CT 开局双架偷车库。",
    "spawns": [
      2,
      5,
      9
    ],
    "tech": "W跳投",
    "land": {
      "x": 0.5152,
      "y": 0.4923
    },
    "nadesImg": "assets/nades/cache__mid-boost-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/cache/sheets/mid-boost-insta-smokes-t",
    "setposImg": "assets/setpos/cache__boost.jpg",
    "setposPage": "https://setpos.gg/zh/cache/cheat-sheet/boost"
  },
  {
    "id": "cache-b-main",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": false,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "B厅"
    ],
    "fromZone": "T出生点",
    "zh": "B 厅 / B Main 快烟",
    "shortLabel": "B厅",
    "en": "B Main Insta",
    "proCount": 344,
    "statsSource": "nades.ai",
    "note": "T 方高频开局烟，抢 B 厅防 CT 狙击前压抽人（nades 图含 1–5 号，换 setpos 图可看 1–10 全出生位）。",
    "spawns": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10
    ],
    "tech": "跑动W跳投",
    "land": {
      "x": 0.545,
      "y": 0.775
    },
    "nadesImg": "assets/nades/cache__b-main-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/cache/sheets/b-main-insta-smokes-t",
    "setposImg": "assets/setpos/cache__b-main.jpg",
    "setposPage": "https://setpos.gg/zh/cache/b-main"
  },
  {
    "id": "cache-z2",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": false,
    "tier": "B",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "T出生点",
    "zh": "Z 字 2 号深烟",
    "shortLabel": "Z字2",
    "en": "Z 2 Insta",
    "proCount": 2,
    "statsSource": "nades.ai",
    "note": "Z 字位另一落点变体，适合特定中路配合。",
    "spawns": [],
    "tech": "开局快烟",
    "land": {
      "x": 0.34,
      "y": 0.555
    },
    "nadesImg": "assets/nades/cache__z-2-insta-smokes-t.webp",
    "nadesPage": "https://nades.ai/zh/cache/sheets/z-2-insta-smokes-t"
  },
  {
    "id": "cache-tree-room",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "t",
    "personalCore": false,
    "tier": "B",
    "phase": "opening",
    "zones": [
      "B区"
    ],
    "fromZone": "T出生点",
    "zh": "B 树位烟",
    "shortLabel": "树位",
    "en": "Tree Room Insta",
    "proCount": null,
    "statsSource": "setpos.gg",
    "note": "4/7 号位特定快烟，中路夹 B 时切断树位回防（setpos.gg 补充）。",
    "spawns": [
      4,
      7
    ],
    "tech": "跑动W跳投",
    "land": {
      "x": 0.2352,
      "y": 0.7416
    },
    "setposImg": "assets/setpos/cache__tree-room.jpg",
    "setposPage": "https://setpos.gg/zh/cache/cheat-sheet/tree-room"
  },
  {
    "id": "cache-b-heaven-smoke-t",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B区"
    ],
    "fromZone": "垃圾箱绿门",
    "zh": "B 二楼 Heaven 烟（垃圾箱原地跳投）",
    "shortLabel": "B二楼烟",
    "en": "B Heaven Smoke (Dumpster)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "垃圾箱绿门固定点原地跳投遮挡 B 二楼高台视野（同落点 Top 20% 常用），打 B 第一核心烟。",
    "tech": "原地跳投",
    "land": {
      "x": 0.3,
      "y": 0.725
    },
    "nadesImg": "assets/nades/cache__heaven-dumpster-t.jpg",
    "nadesPage": "https://nades.ai/zh/cache/smoke/heaven-from-dumpster"
  },
  {
    "id": "cache-molly-headshot-sunroom-t",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B区"
    ],
    "fromZone": "太阳房",
    "zh": "太阳房烧 B 爆头位 / 默认位火",
    "shortLabel": "B爆头火",
    "en": "B Default / Headshot Molly (Sun Room)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "太阳房黄箱旁纯原地左键直扔（占 T 回合 4.9%），直接逼走爆头位与包后架枪 CT。",
    "tech": "原地左键",
    "land": {
      "x": 0.32,
      "y": 0.805
    },
    "nadesImg": "assets/nades/cache__molly-headshot-sunroom-t.jpg",
    "nadesPage": "https://nades.ai/zh/cache/molotov/b-default-headshot-from-sun-room-standing-throw"
  },
  {
    "id": "cache-flash-bsite-sunroom-t",
    "type": "flash",
    "subType": "进点闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B区"
    ],
    "fromZone": "太阳房",
    "zh": "太阳房 B 点 / 爆头高爆进点闪",
    "shortLabel": "B进点闪",
    "en": "B Site / Headshot Pop-Flash (Sun Room)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "太阳房栏杆角原地跳投（占 T 回合 5.4% · 同落点 Top 15%），高爆全白包点与爆头位。",
    "tech": "原地跳投",
    "land": {
      "x": 0.355,
      "y": 0.79
    },
    "nadesImg": "assets/nades/cache__flash-bsite-sunroom-t.jpg",
    "nadesPage": "https://nades.ai/zh/cache/flash/b-site-headshot-from-sun-room"
  },
  {
    "id": "cache-flash-asite-along-t",
    "type": "flash",
    "subType": "进点闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A区"
    ],
    "fromZone": "A外03墙",
    "zh": "A 外 03 墙高爆进点闪（配 04 双烟）",
    "shortLabel": "A进点闪",
    "en": "A Site Entry Flash (Outside A)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "A 外 03 牌旁原地跳投（占 T 回合 2.4%），配合 04 墙角双烟瞬间白掉红箱、叉车与白箱。",
    "tech": "原地跳投",
    "land": {
      "x": 0.335,
      "y": 0.265
    },
    "nadesImg": "assets/nades/cache__flash-asite-along-t.jpg",
    "nadesPage": "https://nades.ai/zh/cache/flash/a-site-from-a-long-jump-throw-2"
  },
  {
    "id": "cache-t-he-backsite-sunroom",
    "type": "he",
    "subType": "消耗雷",
    "side": "t",
    "personalCore": true,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "B区",
      "B厅"
    ],
    "fromZone": "太阳房",
    "zh": "T 太阳房炸 B 包后点雷（原地左键）",
    "shortLabel": "炸B后点雷",
    "en": "T B Backsite HE (Sun Room)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "太阳房绿铁窗右角瞄路灯杆左侧窗台底部竖框原地左键直扔，配 B 爆头火同步消耗 B 包后点木箱 CT。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.325,
      "y": 0.82
    },
    "nadesImg": "assets/nades/cache__t-he-backsite-sunroom.jpg",
    "nadesPage": "https://csnades.gg/cache/hegrenades/backsite-from-sun-room"
  },
  {
    "id": "cache-t-molly-sandbags-garage",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": true,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "车库门框",
    "zh": "T 车库烧中路沙袋清点火（原地左键）",
    "shortLabel": "车库烧沙袋火",
    "en": "T Mid Sandbags Molotov (Garage)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "中路车库右侧红砖门框角瞄白厂房右檐角竖排水管原地左键直扔，烤出中路沙袋近点阴人 CT，掩护抢中路。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.455,
      "y": 0.56
    },
    "nadesImg": "assets/nades/cache__t-molly-sandbags-garage.jpg",
    "nadesPage": "https://csnades.gg/cache/molotovs/sandbags-from-garage"
  },
  {
    "id": "cache-t-smoke-forklift-squeaky",
    "type": "smoke",
    "subType": "爆弹烟",
    "side": "t",
    "personalCore": false,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "A点"
    ],
    "fromZone": "铁门外蓝砖角",
    "zh": "T 铁门外纯左键封 A 叉车烟（原地左键）",
    "shortLabel": "铁门叉车烟",
    "en": "T Forklift Smoke (Outside Squeaky)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "A 厅铁门外贴蓝瓷砖与铁丝网墙角瞄上方突出屋檐左上角边缘原地左键直扔，严密封死叉车与红箱缝。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.395,
      "y": 0.348
    },
    "nadesImg": "assets/nades/cache__t-smoke-forklift-squeaky.jpg",
    "nadesPage": "https://csnades.gg/cache/smokes/forklift-from-outside-squeaky"
  },
  {
    "id": "cache-t-smoke-leftmid-garage",
    "type": "smoke",
    "subType": "控图烟",
    "side": "t",
    "personalCore": true,
    "tier": "A",
    "phase": "opening",
    "zones": [
      "中路"
    ],
    "fromZone": "车库正门框",
    "zh": "T 车库纯左键封中路 Z 侧烟（原地左键）",
    "shortLabel": "车库Z侧烟",
    "en": "T Left Mid / Connector Side Smoke (Garage)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "中路车库正门右侧贴砖墙门框瞄橙色集装箱上方天花板混凝土横梁拐角原地左键直扔，封死 Z 字侧视野掩护控中。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.365,
      "y": 0.555
    },
    "nadesImg": "assets/nades/cache__t-smoke-leftmid-garage.jpg",
    "nadesPage": "https://csnades.gg/cache/smokes/left-mid-from-garage"
  },
      {
        "id": "cache-ct-smoke-garage-highway",
        "type": "smoke",
        "subType": "常规烟",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "early",
        "zones": [
          "中路"
        ],
        "fromZone": "白箱绿墙",
        "zh": "CT 白箱纯左键封中路车库烟（原地左键）",
        "shortLabel": "白箱封车库烟",
        "en": "CT Mid Garage Smoke (Highway)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "白箱通道绿 A 牌右侧绿砖墙边站定，瞄前方电箱顶沿偏右锈斑拐角纯左键直扔，不挑身位严密封死车库出口稳控中路。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.54,
          "y": 0.55
        },
        "nadesImg": "assets/nades/cache__ct-smoke-garage-highway.jpg",
        "nadesPage": "https://tactician.it/nades/cache/garage-smoke-from-highway-39882ebe"
      },
      {
        "id": "cache-ct-molly-adefault-truck",
        "type": "molotov",
        "subType": "防守火",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "midround",
        "zones": [
          "A点"
        ],
        "fromZone": "CT卡车",
        "zh": "CT 卡车纯左键烧 A 默认下包火（原地左键）",
        "shortLabel": "卡车烧A默认火",
        "en": "CT A Default Molotov (Truck)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "躲在 CT 卡车绿色车头左翼子板旁站定，瞄左侧高楼窗户网格上横杠处纯左键直扔，零暴露拖延 A 包默认下包，配卡车雷连用极稳。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.31,
          "y": 0.27
        },
        "nadesImg": "assets/nades/cache__ct-molly-adefault-truck.jpg",
        "nadesPage": "https://tactician.it/nades/cache/a-default-flame-from-truck-d247d613"
      },
      {
        "id": "cache-ct-molly-bheaven-ct",
        "type": "molotov",
        "subType": "回防火",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "retake",
        "zones": [
          "B区"
        ],
        "fromZone": "CT警家07",
        "zh": "CT 警家 07 牌烧 B 二楼回防火（原地跳投）",
        "shortLabel": "警家烧B二楼火",
        "en": "CT B Heaven Retake Molotov (CT)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "CT 警家 07 标识牌正下方墙角站定，瞄斜上方铁皮屋檐竖筋交界处原地跳投，穿窗烧满 B 二楼高位架枪位，助回防稳拿高位。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.275,
          "y": 0.775
        },
        "nadesImg": "assets/nades/cache__ct-molly-bheaven-ct.jpg",
        "nadesPage": "https://tactician.it/nades/cache/heaven-molly-from-ct-0351f559"
      },
      {
        "id": "cache-ct-flash-amain-quad",
        "type": "flash",
        "subType": "反清闪",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "early",
        "zones": [
          "A点"
        ],
        "fromZone": "A包Quad墙角",
        "zh": "CT A 包 Quad 反清 A 厅高爆闪（原地跳投）",
        "shortLabel": "Quad反清A厅闪",
        "en": "CT A Main Pop-Flash (Quad)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "A 包 Quad 绿窗铁框内墙角站定，瞄黄箱侧面网罩 RATED WEIGHT 右侧原地跳投，越墙弹进 A 厅全白进攻与架枪 T，零暴露反清 A 厅。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.495,
          "y": 0.23
        },
        "nadesImg": "assets/nades/cache__ct-flash-amain-quad.jpg",
        "nadesPage": "https://tactician.it/nades/cache/a-main-flash-from-quad-67694c77"
      },
      {
        "id": "cache-ct-smoke-amain-ct",
        "type": "smoke",
        "subType": "回防烟",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "retake",
        "zones": [
          "A点"
        ],
        "fromZone": "CT警家铁门",
        "zh": "CT 警家铁门回防封 A 厅烟（原地跳投）",
        "shortLabel": "警家回防A厅烟",
        "en": "CT A Main Retake Smoke (CT Spawn)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "CT 警家铁门后右侧墙角站定，瞄上方灰梁边缘弧形阴影正中原地跳投，回防时远程补封 A 厅出口，隔绝断后与架包枪线。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.46,
          "y": 0.295
        },
        "nadesImg": "assets/nades/cache__ct-smoke-amain-ct.jpg",
        "nadesPage": "https://tactician.it/nades/cache/a-main-retake-smoke-from-ct-dc96a86f"
      },
      {
        "id": "cache-t-molly-backsite-sunroom",
        "type": "molotov",
        "subType": "清点火",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "execute",
        "zones": [
          "B区"
        ],
        "fromZone": "太阳房窗角",
        "zh": "T 太阳房纯左键烧 B 包后点清点火（原地左键）",
        "shortLabel": "太阳房烧B后点火",
        "en": "T B Backsite Molotov (Sun Room)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "太阳房右侧窗框墙角站定，沿路灯左侧窗框竖棱直下对准屋檐顶沿纯左键直扔，零暴露烧清 B 包后点木箱老六位，配合二楼烟与树位烟稳进 B 包。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.295,
          "y": 0.835
        },
        "nadesImg": "assets/nades/cache__t-molly-backsite-sunroom.jpg",
        "nadesPage": "https://csnades.gg/cache/molotovs/backsite-from-sun-room"
      },
      {
        "id": "cache-t-smoke-nbk-outamain",
        "type": "smoke",
        "subType": "进点烟",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "execute",
        "zones": [
          "A点"
        ],
        "fromZone": "A厅外铁桶角",
        "zh": "T A 外铁桶角封 A 包 NBK / 死角烟（原地跳投）",
        "shortLabel": "NBK死角烟",
        "en": "T A NBK Smoke (Outside A Main)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "A 厅外红色铁桶与砖墙夹角卡死站定，瞄高空照明灯杆顶部金属支架左缘原地跳投，严密封死 A 包左侧 NBK 与铁网角交叉火力，配叉车烟稳进 A。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.305,
          "y": 0.275
        },
        "nadesImg": "assets/nades/cache__t-smoke-nbk-outamain.jpg",
        "nadesPage": "https://csnades.gg/cache/smokes/nbk-from-outside-a-main"
      },
      {
        "id": "cache-t-molly-newbox-sunroom",
        "type": "molotov",
        "subType": "清点火",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "execute",
        "zones": [
          "B区"
        ],
        "fromZone": "太阳房窗台角",
        "zh": "T 太阳房墙角烧 B 三箱清点火（原地跳投）",
        "shortLabel": "烧B三箱火",
        "en": "T B Newbox / Triple Molotov (Sun Room)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "太阳房右侧窗台墙角卡死站定，瞄绿门左侧白墙瓷砖缺口 90 度内角原地跳投，零暴露烧满 B 包三箱后方与左侧掩体，配爆头火清全包。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.355,
          "y": 0.775
        },
        "nadesImg": "assets/nades/cache__t-molly-newbox-sunroom.jpg",
        "nadesPage": "https://csnades.gg/cache/molotovs/newbox-from-sun-room"
      },
      {
        "id": "cache-t-smoke-rightmid-garage",
        "type": "smoke",
        "subType": "控中烟",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "mid",
        "zones": [
          "中路"
        ],
        "fromZone": "车库红砖门框",
        "zh": "T 车库门框纯左键封中路右侧烟（原地左键）",
        "shortLabel": "中路右侧烟",
        "en": "T Right Mid Smoke (Garage)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "车库入口右侧红色砖门框贴边站定，瞄红集装箱左窗正上方屋顶横梁底角纯左键直扔，免跳投封断白箱与右侧中路直架，掩护进 Z 字或控中。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.415,
          "y": 0.515
        },
        "nadesImg": "assets/nades/cache__t-smoke-rightmid-garage.jpg",
        "nadesPage": "https://csnades.gg/cache/smokes/right-mid-from-garage"
      },
      {
        "id": "cache-ct-smoke-bmain-headshot",
        "type": "smoke",
        "subType": "守B烟",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "hold",
        "zones": [
          "B区",
          "B厅"
        ],
        "fromZone": "B 爆头位墙角",
        "zh": "CT B 爆头位纯左键封 B 厅烟（原地左键）",
        "shortLabel": "爆头B厅烟",
        "en": "CT B Main Smoke (Headshot)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "B 包爆头位水泥护栏后墙角卡死，瞄绿铁门左侧门框边线中段纯左键直扔，零暴露稳封 B 厅主口拖延推进。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.452,
          "y": 0.788
        },
        "nadesImg": "assets/nades/cache__ct-smoke-bmain-headshot.jpg",
        "nadesPage": "https://tactician.it/nades/cache/b-main-smoke-from-headshot-3618c642"
      },
      {
        "id": "cache-ct-molly-bmain-default",
        "type": "molotov",
        "subType": "防Rush火",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "hold",
        "zones": [
          "B区",
          "B厅"
        ],
        "fromZone": "B 包默认木箱后",
        "zh": "CT B 包默认箱纯左键烧 B 厅防 Rush 火（原地左键）",
        "shortLabel": "B厅防Rush火",
        "en": "CT B Main Anti-Rush Molotov (Default)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "B 包默认位大木箱右侧后方贴箱站定，瞄木箱顶沿与绿色铁板竖缝交界处纯左键弹墙直扔，零暴露烧满 B 厅出口稳断快 Rush。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.468,
          "y": 0.778
        },
        "nadesImg": "assets/nades/cache__ct-molly-bmain-default.jpg",
        "nadesPage": "https://tactician.it/nades/cache/b-main-molly-from-default-453a392b"
      },
      {
        "id": "cache-ct-flash-bmain-rafters",
        "type": "flash",
        "subType": "反清闪",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "hold",
        "zones": [
          "B区",
          "B厅"
        ],
        "fromZone": "B 二楼绿门角",
        "zh": "CT B 二楼纯左键反清 B 厅瞬爆闪（原地左键）",
        "shortLabel": "二楼B厅闪",
        "en": "CT B Main Flash (Rafters)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "B 二楼绿铁门旁涂鸦墙角贴紧站定，瞄下方黄色门框底座拐角水泥地面纯左键直扔，弹地进 B 厅通道瞬爆全白前压 T，与 B 二楼炸厅雷同点同瞄。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.495,
          "y": 0.765
        },
        "nadesImg": "assets/nades/cache__ct-flash-bmain-rafters.jpg",
        "nadesPage": "https://tactician.it/nades/cache/b-main-flash-from-rafters-6666613e"
      },
      {
        "id": "cache-ct-he-bhalls-rafters",
        "type": "he",
        "subType": "消耗雷",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "hold",
        "zones": [
          "B区",
          "B厅"
        ],
        "fromZone": "B 二楼绿门角",
        "zh": "CT B 二楼纯左键炸 B 厅消耗雷（原地左键）",
        "shortLabel": "二楼B厅雷",
        "en": "CT B Halls HE (Rafters)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "与 B 二楼反清闪完全同站位同瞄点（B 二楼绿铁门涂鸦墙角，瞄黄色门框底座拐角地面纯左键直扔），听见脚步精准落入 B 厅中段重创集结土匪。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.515,
          "y": 0.742
        },
        "nadesImg": "assets/nades/cache__ct-he-bhalls-rafters.jpg",
        "nadesPage": "https://tactician.it/nades/cache/b-halls-he-from-rafters-0b6dfbfc"
      },
      {
        "id": "cache-t-flash-mid-garage",
        "type": "flash",
        "subType": "抢中高爆闪",
        "side": "t",
        "tier": "S",
        "phase": "opening",
        "zones": [
          "中路"
        ],
        "fromZone": "车库绿门",
        "zh": "T 车库纯左键抢中路高爆闪（原地左键）",
        "shortLabel": "车库抢中闪",
        "en": "T Mid Entry Pop-Flash (Garage)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "车库左侧绿铁门框贴紧站定，瞄车库天花板钢梁十字交点原地左键直扔，出车库门高爆瞬闪不白队友、全白 Z 字连接与白箱直架。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "flashMeta": {
          "solo": "单人/双人抢中极稳",
          "timing": "中路 Z 侧烟或白箱烟落稳前压中路",
          "followUp": "爆闪出车库门瞬间贴右清沙袋与白箱"
        },
        "land": {
          "x": 0.47,
          "y": 0.53
        },
        "nadesImg": "assets/nades/cache__t-flash-mid-garage.jpg",
        "nadesPage": "https://tactician.it/nades/cache/mid-flash-from-garage-147019c7"
      }
]
  },
  {
"slug": "overpass",
"zh": "死亡游乐园",
"en": "Overpass",
"priority": "B",
"roleSummary": "全位置覆盖：怪物洞 / 水下 / 厕所 / A 区 / B 区",
"allZones": [
  "怪物洞",
  "厕所",
  "B区",
  "A区"
],
"defaultMyZones": {
  "t": [
    "厕所",
    "B区",
    "A区"
  ],
  "ct": [
    "怪物洞"
  ]
},
"icon": "assets/icons/overpass.webp",
"radar": "assets/radars/overpass.png",
"nadesHub": "https://nades.ai/zh/overpass/sheets",
"setposHub": null,
"utilities": [
  {
    "id": "overpass-ct-monster-ctspawn",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "怪物洞"
    ],
    "fromZone": "CT警家",
    "zh": "CT 警家固定点怪物洞烟（不挑身位）",
    "shortLabel": "警家怪物洞烟",
    "en": "CT Monster Smoke (CT Spawn)",
    "proCount": 1115,
    "statsSource": "nades.ai",
    "note": "不挑身位随时封怪物洞！CT 警家固定点原地跳投（1,115× 职业投掷，占 CT 回合 14%）。",
    "tech": "原地跳投",
    "land": {
      "x": 0.805,
      "y": 0.405
    },
    "nadesImg": "assets/nades/overpass__ct-monster-ctspawn.jpg",
    "nadesPage": "https://nades.ai/zh/overpass/smoke/monster-from-ct-spawn-2"
  },
  {
    "id": "overpass-ct-monster-barrels",
    "type": "smoke",
    "subType": "常规烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "怪物洞"
    ],
    "fromZone": "B包油桶",
    "zh": "CT B 包油桶位补怪物洞烟（二次拖延）",
    "shortLabel": "油桶怪物洞烟",
    "en": "CT Monster Re-Smoke (Barrels)",
    "proCount": 824,
    "statsSource": "nades.ai",
    "note": "B 包油桶位原地跳投二次补封怪物洞（824× 职业投掷，占 CT 回合 10%），单守 B 区实用道具。",
    "tech": "原地跳投",
    "land": {
      "x": 0.8,
      "y": 0.42
    },
    "nadesImg": "assets/nades/overpass__ct-monster-barrels.jpg",
    "nadesPage": "https://nades.ai/zh/overpass/smoke/monster-from-barrels"
  },
  {
    "id": "overpass-monster",
    "type": "insta-smoke",
    "subType": "快烟",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "怪物洞"
    ],
    "fromZone": "CT出生点",
    "zh": "B 怪物洞快烟",
    "shortLabel": "怪物洞",
    "en": "Monster Insta",
    "proCount": 1501,
    "statsSource": "nades.ai",
    "note": "CT 方核心开局快烟，瞬间遮挡怪物洞口阻止 T 提速 B 区。",
    "spawns": [],
    "tech": "CT 开局快烟",
    "land": {
      "x": 0.812,
      "y": 0.385
    },
    "nadesImg": "assets/nades/overpass__monster-insta-smokes-ct.webp",
    "nadesPage": "https://nades.ai/zh/overpass/sheets/monster-insta-smokes-ct"
  },
  {
    "id": "overpass-heaven",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "B区"
    ],
    "fromZone": "短管下",
    "zh": "B 二楼 Heaven 烟",
    "shortLabel": "B二楼",
    "en": "Heaven Smokes",
    "proCount": 2036,
    "statsSource": "nades.ai",
    "note": "短管下固定点纯左键直扔遮挡 B 二楼（占回合 6.2%），打 B 核心基础烟。",
    "land": {
      "x": 0.705,
      "y": 0.265
    },
    "nadesImg": "assets/nades/overpass__heaven-undershort-t.jpg",
    "nadesPage": "https://nades.ai/zh/overpass/smoke/heaven-from-under-short",
    "tech": "原地左键"
  },
  {
    "id": "overpass-toilets",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "S",
    "phase": "midround",
    "zones": [
      "厕所"
    ],
    "fromZone": "喷泉坡顶",
    "zh": "厕所 Toilets 控图烟",
    "shortLabel": "厕所",
    "en": "Toilets Smokes",
    "proCount": 1539,
    "statsSource": "nades.ai",
    "note": "喷泉坡顶固定点原地跳投遮挡厕所口（占回合 10%），前期控中路与 A 大必备。",
    "land": {
      "x": 0.445,
      "y": 0.42
    },
    "nadesImg": "assets/nades/overpass__toilets-topramp-t.jpg",
    "nadesPage": "https://nades.ai/zh/overpass/smoke/toilets-from-top-ramp",
    "tech": "原地跳投"
  },
  {
    "id": "overpass-bins",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "A区"
    ],
    "fromZone": "A大",
    "zh": "A 垃圾箱 Bins 烟",
    "shortLabel": "垃圾箱",
    "en": "Bins Smokes",
    "proCount": 1479,
    "statsSource": "nades.ai",
    "note": "A 大固定点原地跳投遮挡垃圾箱位（占回合 5.6%），配合银行烟推进 A 点。",
    "land": {
      "x": 0.385,
      "y": 0.185
    },
    "nadesImg": "assets/nades/overpass__bins-long-t.jpg",
    "nadesPage": "https://nades.ai/zh/overpass/smoke/bins-from-long",
    "tech": "原地跳投"
  },
  {
    "id": "overpass-bank",
    "type": "smoke",
    "subType": "常规烟",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "A区"
    ],
    "fromZone": "A大",
    "zh": "A 银行 Bank 烟",
    "shortLabel": "银行",
    "en": "Bank Smokes",
    "proCount": 599,
    "statsSource": "nades.ai",
    "note": "A 大固定点纯左键直扔遮挡银行后点（占回合 2.2%），切断 A 点回防视线。",
    "land": {
      "x": 0.455,
      "y": 0.125
    },
    "nadesImg": "assets/nades/overpass__bank-long-t.jpg",
    "nadesPage": "https://nades.ai/zh/overpass/smoke/bank-from-long",
    "tech": "原地左键"
  },
  {
    "id": "overpass-flash-asite-banana-t",
    "type": "flash",
    "subType": "进点闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "A区",
      "厕所"
    ],
    "fromZone": "厕所/香蕉道",
    "zh": "厕所/香蕉道出 A 高爆闪（原地跳投）",
    "shortLabel": "出A高爆闪",
    "en": "A Site Flash (Banana)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "厕所外长椅旁原地跳投高爆闪（占回合 6.7%），配合厕所烟同步推进 A 包点。",
    "tech": "原地跳投",
    "land": {
      "x": 0.48,
      "y": 0.21
    },
    "nadesImg": "assets/nades/overpass__flash-asite-banana-t.jpg",
    "nadesPage": "https://nades.ai/zh/overpass/flash/a-site-from-banana"
  },
  {
    "id": "overpass-molly-truck-banana-t",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": false,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "A区",
      "厕所"
    ],
    "fromZone": "厕所/香蕉道",
    "zh": "厕所/香蕉道烧 A 车头火（原地跳投）",
    "shortLabel": "烧A车头火",
    "en": "Truck Molotov (Banana)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "与出 A 闪同站位长椅旁原地跳投（占回合 1.3%），逼退车头架枪步枪或狙击。",
    "tech": "原地跳投",
    "land": {
      "x": 0.535,
      "y": 0.19
    },
    "nadesImg": "assets/nades/overpass__molly-truck-banana-t.jpg",
    "nadesPage": "https://nades.ai/zh/overpass/molotov/truck-from-banana-jump-throw"
  },
  {
    "id": "overpass-he-pipe-ct",
    "type": "he",
    "subType": "消耗雷",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "水下",
      "B区"
    ],
    "fromZone": "CT B侧",
    "zh": "CT 警家/B 侧炸短管消耗雷（原地跳投）",
    "shortLabel": "炸短管雷",
    "en": "Pipe HE (CT)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "B 侧安全位原地跳投（占回合 8.1%），开局高伤惩罚抢水下与短管的 T。",
    "tech": "原地跳投",
    "land": {
      "x": 0.675,
      "y": 0.505
    },
    "nadesImg": "assets/nades/overpass__he-pipe-ct.jpg",
    "nadesPage": "https://nades.ai/zh/overpass/he/pipe-from-ct"
  },
  {
    "id": "overpass-molly-short-ct",
    "type": "molotov",
    "subType": "防守火",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "水下",
      "B区"
    ],
    "fromZone": "CT B侧",
    "zh": "CT B 侧烧短管出口防 Rush 火（右键跳投）",
    "shortLabel": "短管防Rush火",
    "en": "Short Molotov (CT)",
    "proCount": null,
    "statsSource": "nades.ai",
    "note": "B 桥掩体后右键跳投（占回合 3.7%），安全覆盖短管出口拖延快打 B 区。",
    "tech": "右键跳投",
    "land": {
      "x": 0.655,
      "y": 0.445
    },
    "nadesImg": "assets/nades/overpass__molly-short-ct.jpg",
    "nadesPage": "https://nades.ai/zh/overpass/molotov/short-from-ct"
  },
  {
    "id": "overpass-ct-flash-monster-bsite",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "怪物洞",
      "B区"
    ],
    "fromZone": "B包走道",
    "zh": "CT B 包反清怪物洞闪（原地左键）",
    "shortLabel": "反清怪物洞闪",
    "en": "CT Monster Flash (B Site)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "B 包点走道贴栏杆原地左键直扔，直落怪物洞口全白快推 B 的 T，步枪/狙击反抢怪物洞极稳。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.797,
      "y": 0.375
    },
    "nadesImg": "assets/nades/overpass__ct-flash-monster-bsite.jpg",
    "nadesPage": "https://tactician.it/nades/overpass/monster-flash-2-99693c3e"
  },
  {
    "id": "overpass-ct-flash-pipe-bsite",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": true,
    "tier": "A",
    "phase": "midround",
    "zones": [
      "水下",
      "B区"
    ],
    "fromZone": "B包石柱",
    "zh": "CT B 包反清短管闪（原地跳投）",
    "shortLabel": "反清短管闪",
    "en": "CT Short Pipe Flash (B Pillar)",
    "proCount": null,
    "statsSource": "tactician.it",
    "note": "B 包点石柱左侧后方原地跳投，飞进短管全白水下推进 T，配合短管火/雷守 B。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.615,
      "y": 0.485
    },
    "nadesImg": "assets/nades/overpass__ct-flash-pipe-bsite.jpg",
    "nadesPage": "https://tactician.it/nades/overpass/pipe-flash-0cdf56e6"
  },
  {
    "id": "overpass-ct-flash-asite-backa",
    "type": "flash",
    "subType": "回防闪",
    "side": "ct",
    "personalCore": false,
    "tier": "A",
    "phase": "retake",
    "zones": [
      "A区"
    ],
    "fromZone": "A后银行角",
    "zh": "CT 银行后回防 A 包闪（原地跳投）",
    "shortLabel": "A点回防闪",
    "en": "CT A Site Retake Flash (Back of A)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "银行旁蓝色垃圾桶角落原地跳投，高爆覆盖 A 包与车头，不白银行/警家回防队友。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.465,
      "y": 0.165
    },
    "nadesImg": "assets/nades/overpass__ct-flash-asite-backa.jpg",
    "nadesPage": "https://csnades.gg/overpass/flashbangs/a-site-from-back-of-a"
  },
  {
    "id": "overpass-t-molly-barrels-water",
    "type": "molotov",
    "subType": "清点火",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "水下",
      "B区"
    ],
    "fromZone": "水下红柱",
    "zh": "T 水下烧 B 包油桶清点火（原地左键）",
    "shortLabel": "水下烧油桶火",
    "en": "T B Barrels Molotov (Water)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "水下沙坡贴红柱角瞄白色工棚屋顶左尖角原地左键直扔，与水下 B 柱闪同站位，烤出油桶主守 CT。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.705,
      "y": 0.295
    },
    "nadesImg": "assets/nades/overpass__t-molly-barrels-water.jpg",
    "nadesPage": "https://csnades.gg/overpass/molotovs/barrels-from-water"
  },
  {
    "id": "overpass-t-flash-pillar-water",
    "type": "flash",
    "subType": "进点闪",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "execute",
    "zones": [
      "水下",
      "B区"
    ],
    "fromZone": "水下红柱",
    "zh": "T 水下进 B 柱高爆闪（原地左键）",
    "shortLabel": "水下B柱闪",
    "en": "T B Pillar Pop-Flash (Water)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "与水下油桶火完全同站位，向右微调至工棚屋顶前缘原地左键直扔，高爆全白 B 柱、短管与工地架枪。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.715,
      "y": 0.355
    },
    "nadesImg": "assets/nades/overpass__t-flash-pillar-water.jpg",
    "nadesPage": "https://csnades.gg/overpass/flashbangs/pillar-from-water"
  },
  {
    "id": "overpass-t-flash-monster-out",
    "type": "flash",
    "subType": "进点闪",
    "side": "t",
    "personalCore": true,
    "tier": "A",
    "phase": "execute",
    "zones": [
      "怪物洞",
      "B区"
    ],
    "fromZone": "怪物洞外",
    "zh": "T 怪物洞外高爆出洞闪（原地左键）",
    "shortLabel": "怪物洞出洞闪",
    "en": "T Monster Pop-Flash (Outside Monster)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "怪物洞外入口右侧墙角瞄怪物涂鸦上方水泥横梁顶边原地左键直扔，不白出洞队友、直白 B 包直架 CT。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.785,
      "y": 0.461
    },
    "nadesImg": "assets/nades/overpass__t-flash-monster-out.jpg",
    "nadesPage": "https://csnades.gg/overpass/flashbangs/monster-from-outside-monster"
  },
  {
    "id": "overpass-t-smoke-bridge-water",
    "type": "smoke",
    "subType": "爆弹烟",
    "side": "t",
    "personalCore": true,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "水下",
      "B区"
    ],
    "fromZone": "水下暗洞铁栅栏",
    "zh": "T 水下纯左键封 B 桥烟（原地左键）",
    "shortLabel": "水下B桥烟",
    "en": "T Bridge Smoke (Water)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "水下靠右贴铁栅栏暗洞门框角瞄高架桥正上方竖直铁杆顶端原地左键直扔，与二楼烟配套封死 B 桥警家通道。教程点位，无职业使用统计。",
    "tech": "原地左键",
    "land": {
      "x": 0.655,
      "y": 0.33
    },
    "nadesImg": "assets/nades/overpass__t-smoke-bridge-water.jpg",
    "nadesPage": "https://csnades.gg/overpass/smokes/bridge-from-water"
  },
  {
    "id": "overpass-ct-smoke-tramp-amain",
    "type": "smoke",
    "subType": "控图烟",
    "side": "ct",
    "personalCore": false,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "厕所",
      "A区"
    ],
    "fromZone": "A中排水栅墙角",
    "zh": "CT 厕所 / A 中封喷泉坡烟（原地跳投）",
    "shortLabel": "A中喷泉坡烟",
    "en": "CT T Ramp / Fountain Smoke (A Main)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "A 中靠墙踩排水铁栅栏贴橙标墙面瞄远处 WC 蓝绿标牌左侧石柱顶角原地跳投，封死 T 喷泉坡道抢厕所路线。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.455,
      "y": 0.645
    },
    "nadesImg": "assets/nades/overpass__ct-smoke-tramp-amain.jpg",
    "nadesPage": "https://csnades.gg/overpass/smokes/t-ramp-from-a-main"
  },
  {
    "id": "overpass-ct-flash-tstairs-divider",
    "type": "flash",
    "subType": "反清闪",
    "side": "ct",
    "personalCore": false,
    "tier": "S",
    "phase": "opening",
    "zones": [
      "厕所",
      "A区"
    ],
    "fromZone": "厕所入口石柱",
    "zh": "CT 厕所石柱反清喷泉 / 阶梯闪（原地跳投）",
    "shortLabel": "厕所反喷泉闪",
    "en": "CT T Stairs / Fountain Pop-Flash (Divider)",
    "proCount": null,
    "statsSource": "csnades.gg",
    "note": "厕所入口左侧贴石柱外沿瞄矮砖墙上方石墙竖棱与横缝交界原地跳投，掩体后高爆全白游乐场阶梯前压 T。教程点位，无职业使用统计。",
    "tech": "原地跳投",
    "land": {
      "x": 0.435,
      "y": 0.585
    },
    "nadesImg": "assets/nades/overpass__ct-flash-tstairs-divider.jpg",
    "nadesPage": "https://csnades.gg/overpass/flashbangs/t-stairs-from-divider"
  },
      {
        "id": "overpass-ct-smoke-watertunnel-ctspawn",
        "type": "smoke",
        "subType": "常规烟",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "early",
        "zones": [
          "水下",
          "B区"
        ],
        "fromZone": "CT警家",
        "zh": "CT 警家封水下短管口烟（原地跳投）",
        "shortLabel": "警家封短管烟",
        "en": "CT Water Tunnel Smoke (CT Spawn)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "CT 警家橙色 A 字墙旁绿垃圾箱角站定，瞄卡车平板木箱底部橙色横梁边原地跳投，开局零风险严密封死水下短管入口。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.66,
          "y": 0.475
        },
        "nadesImg": "assets/nades/overpass__ct-smoke-watertunnel-ctspawn.jpg",
        "nadesPage": "https://csnades.gg/overpass/smokes/water-tunnel-from-ct-spawn"
      },
      {
        "id": "overpass-ct-molly-water-bentry",
        "type": "molotov",
        "subType": "防守火",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "early",
        "zones": [
          "水下",
          "B区"
        ],
        "fromZone": "B工地入口",
        "zh": "CT 工地入口纯左键烧水下防抢水火（原地左键）",
        "shortLabel": "工地烧水下火",
        "en": "CT Water Molotov (B Entry)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "B 工地通道红砖墙入口拐角站定，瞄高楼最左侧窗口右上格位置纯左键直扔，零暴露烧满水下与短管前区域防 T 控水夹 B。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.635,
          "y": 0.525
        },
        "nadesImg": "assets/nades/overpass__ct-molly-water-bentry.jpg",
        "nadesPage": "https://csnades.gg/overpass/molotovs/water-from-b-entry"
      },
      {
        "id": "overpass-ct-flash-botcon-construction",
        "type": "flash",
        "subType": "反清闪",
        "side": "ct",
        "personalCore": false,
        "tier": "A",
        "phase": "midround",
        "zones": [
          "水下",
          "B区"
        ],
        "fromZone": "工地通道",
        "zh": "CT 工地纯左键反清连接底闪（原地左键）",
        "shortLabel": "工地反连接闪",
        "en": "CT Bottom Connector Flash (Construction)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "工地黄色警示牌右侧门柱边站定，瞄铁丝网右侧灰墙边绿树丛处纯左键直扔，在连接底层通道内瞬爆全白架枪与下水 T，掩护队友强反连接。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.56,
          "y": 0.53
        },
        "nadesImg": "assets/nades/overpass__ct-flash-botcon-construction.jpg",
        "nadesPage": "https://csnades.gg/overpass/flashbangs/bottom-connector-from-construction"
      },
      {
        "id": "overpass-t-flash-along-playground",
        "type": "flash",
        "subType": "控图闪",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "early",
        "zones": [
          "A区",
          "厕所"
        ],
        "fromZone": "游乐场木板",
        "zh": "T 游乐场抢 A 大高爆闪（原地跳投）",
        "shortLabel": "游乐场抢A大闪",
        "en": "T A Long Flash (Playground)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "游乐场涂鸦木板后方正中贴板站定，瞄涂鸦墙左侧石柱中段左缘原地跳投，飞越石墙高爆全白 A 大大狙与架枪 CT。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.255,
          "y": 0.51
        },
        "nadesImg": "assets/nades/overpass__t-flash-along-playground.jpg",
        "nadesPage": "https://csnades.gg/overpass/flashbangs/a-long-from-playground"
      },
      {
        "id": "overpass-t-molly-pit-water",
        "type": "molotov",
        "subType": "清点火",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "execute",
        "zones": [
          "水下",
          "B区"
        ],
        "fromZone": "水下拱墙",
        "zh": "T 水下纯左键烧 B 毒坑清点火（原地左键）",
        "shortLabel": "水下烧B毒坑火",
        "en": "T B Pit Molotov (Water)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "水下短管拱门左侧水泥墙角站定，瞄前方小白楼屋檐最右端顶角纯左键直扔，零暴露烧出 B 包毒坑与柱后死角，配油桶火连清 B。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.725,
          "y": 0.365
        },
        "nadesImg": "assets/nades/overpass__t-molly-pit-water.jpg",
        "nadesPage": "https://csnades.gg/overpass/molotovs/pit-from-water"
      },
      {
        "id": "overpass-t-molly-adefault-divider",
        "type": "molotov",
        "subType": "清点火",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "execute",
        "zones": [
          "A区",
          "厕所"
        ],
        "fromZone": "厕所分岔口",
        "zh": "T 厕所分岔口烧 A 默认包点火（原地跳投）",
        "shortLabel": "厕所烧A默认火",
        "en": "T A Default Molotov (Divider)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "厕所入口台阶右侧水泥墙角站定，瞄右侧水泥立柱阴影边缘中段原地跳投，完整烧满 A 包点默认掩体区。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.505,
          "y": 0.225
        },
        "nadesImg": "assets/nades/overpass__t-molly-adefault-divider.jpg",
        "nadesPage": "https://csnades.gg/overpass/molotovs/a-default-from-divider"
      },
      {
        "id": "overpass-ct-he-condoor",
        "type": "he",
        "subType": "破门雷",
        "side": "ct",
        "personalCore": true,
        "tier": "S",
        "phase": "early",
        "zones": [
          "水下",
          "B区"
        ],
        "fromZone": "B桥涂鸦柱",
        "zh": "CT 涂鸦柱纯左键炸连接门雷（原地左键）",
        "shortLabel": "涂鸦柱炸连接门雷",
        "en": "CT Connector Door Break HE (Graffiti)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "B 桥下涂鸦水泥柱外角站定，瞄棕铁板顶边与水泥柱右交角纯左键直扔，越墙直接炸开水下连接木门并重创摸门 T。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.535,
          "y": 0.46
        },
        "nadesImg": "assets/nades/overpass__ct-he-condoor.jpg",
        "nadesPage": "https://tactician.it/nades/overpass/connector-door-he-7a5ccffe"
      },
      {
        "id": "overpass-ct-he-water",
        "type": "he",
        "subType": "消耗雷",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "early",
        "zones": [
          "水下",
          "B区"
        ],
        "fromZone": "B包短管外角",
        "zh": "CT B 短管外纯左键炸水下消耗雷（原地左键）",
        "shortLabel": "短管外炸水下雷",
        "en": "CT Water HE (Short Entry)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "B 包短管入口外侧墙角站定，瞄水泥横梁钢板螺栓左下角边缘纯左键直扔，安全位精准落入工地前水下通道重创抢水 T。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.59,
          "y": 0.43
        },
        "nadesImg": "assets/nades/overpass__ct-he-water.jpg",
        "nadesPage": "https://tactician.it/nades/overpass/water-he-fe09988f"
      },
      {
        "id": "overpass-t-smoke-truck-divider",
        "type": "smoke",
        "subType": "进点烟",
        "side": "t",
        "personalCore": true,
        "tier": "S",
        "phase": "execute",
        "zones": [
          "A区",
          "厕所"
        ],
        "fromZone": "厕所分岔长椅角",
        "zh": "T 厕所分岔长椅纯左键封 A 车头烟（原地左键）",
        "shortLabel": "厕所封A车头烟",
        "en": "T A Truck Smoke (Divider Bench)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "厕所分岔口长椅旁墙角站定，瞄蓝色 WC 卫生间标志上方小灯下缘纯左键直扔，免跳投零失误封满 A 包卡车车头，切断垃圾箱与银行协防。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.555,
          "y": 0.255
        },
        "nadesImg": "assets/nades/overpass__t-smoke-truck-divider.jpg",
        "nadesPage": "https://csnades.gg/overpass/smokes/truck-from-divider-bench"
      },
      {
        "id": "overpass-t-flash-water-alley",
        "type": "flash",
        "subType": "抢水闪",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "early",
        "zones": [
          "水下",
          "B区"
        ],
        "fromZone": "暗巷黄警示牌",
        "zh": "T 暗巷纯左键高爆抢水下闪（原地左键）",
        "shortLabel": "暗巷抢水下闪",
        "en": "T Water Control Pop-Flash (Alley)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "暗巷砖墙黄色警示牌右侧感叹号正中站定，瞄两座红绿灯柱之间水平横杆正中纯左键直扔，越墙凌空高爆全白水下与短管口架枪 CT，安全掩护队友抢水。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.625,
          "y": 0.541
        },
        "nadesImg": "assets/nades/overpass__t-flash-water-alley.jpg",
        "nadesPage": "https://csnades.gg/overpass/flashbangs/water-from-alley"
      },
      {
        "id": "overpass-t-smoke-barrels-water",
        "type": "smoke",
        "subType": "进点烟",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "execute",
        "zones": [
          "水下",
          "B区"
        ],
        "fromZone": "水下B铁牌墙角",
        "zh": "T 水下纯左键封 B 包油桶烟（原地左键）",
        "shortLabel": "油桶烟",
        "en": "T Barrels Smoke (Water)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "水下橙色 B 标识牌右侧墙角卡死站定，瞄高架桥混凝土护栏立柱右上角纯左键直扔，免跳投严密封死油桶与 B 包右侧交叉火力，安全进 B 下包。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.720,
          "y": 0.275
        },
        "nadesImg": "assets/nades/overpass__t-smoke-barrels-water.jpg",
        "nadesPage": "https://csnades.gg/overpass/smokes/barrels-from-water"
      },
      {
        "id": "overpass-t-smoke-dumpster-divider",
        "type": "smoke",
        "subType": "进点烟",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "execute",
        "zones": [
          "厕所",
          "A区"
        ],
        "fromZone": "分岔绿长椅",
        "zh": "T 厕所长椅纯左键封 A 垃圾箱烟（原地左键）",
        "shortLabel": "长椅垃圾箱烟",
        "en": "T A Dumpster Smoke (Divider Bench)",
        "proCount": null,
        "statsSource": "csnades.gg",
        "note": "厕所分岔口绿色长椅正中央站定（与 A 车头烟同长椅），瞄蓝色 WC 牌上方照明灯罩左上沿外侧纯左键直扔，免跳投严密封死 A 包垃圾箱与银行协防。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.415,
          "y": 0.215
        },
        "nadesImg": "assets/nades/overpass__t-smoke-dumpster-divider.jpg",
        "nadesPage": "https://csnades.gg/overpass/smokes/dumpster-from-divider-bench"
      },
      {
        "id": "overpass-ct-flash-connector-graffiti",
        "type": "flash",
        "subType": "反清闪",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "hold",
        "zones": [
          "水下",
          "B区"
        ],
        "fromZone": "B 桥涂鸦木门角",
        "zh": "CT 涂鸦木门纯左键反清连接楼梯闪（原地左键）",
        "shortLabel": "涂鸦反连接闪",
        "en": "CT Connector Flash (Graffiti Door)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "B 包涂鸦通道木门左侧门框角贴墙站定，瞄灰色立管顶端正上方水泥墙缝纯左键直扔，零暴露弹墙飞过连接楼梯全白上楼梯土匪。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.545,
          "y": 0.502
        },
        "nadesImg": "assets/nades/overpass__ct-flash-connector-graffiti.jpg",
        "nadesPage": "https://tactician.it/nades/overpass/connector-flash-4-ac01c560"
      },
      {
        "id": "overpass-ct-smoke-monster-bank",
        "type": "smoke",
        "subType": "远程烟",
        "side": "ct",
        "personalCore": true,
        "tier": "A",
        "phase": "mid",
        "zones": [
          "怪物洞",
          "B区",
          "A区"
        ],
        "fromZone": "A 点银行后墙角",
        "zh": "CT A 银行后远程补封怪物洞烟（原地跳投）",
        "shortLabel": "银行怪物洞烟",
        "en": "CT Remote Monster Smoke (Bank)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "A 点银行后垃圾箱旁铁墙拐角卡死，瞄远处高楼左侧第二排小窗左上角原地跳投，A 主守无需转点即可跨图续封 B 怪物洞口。教程点位，无职业使用统计。",
        "tech": "原地跳投",
        "land": {
          "x": 0.806,
          "y": 0.425
        },
        "nadesImg": "assets/nades/overpass__ct-smoke-monster-bank.jpg",
        "nadesPage": "https://tactician.it/nades/overpass/monster-smoke-9cc7e5bc"
      },
      {
        "id": "overpass-t-flash-uppertoilet-long",
        "type": "flash",
        "subType": "控厕所闪",
        "side": "t",
        "personalCore": true,
        "tier": "A",
        "phase": "early",
        "zones": [
          "厕所",
          "A区"
        ],
        "fromZone": "A 长石阶弯道",
        "zh": "T A 长纯左键闪上厕所 / 厕所大厅（原地左键）",
        "shortLabel": "A长上厕所闪",
        "en": "T Upper Toilets Flash (A Long)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "A 长入口花坛石阶弯道边缘站定，瞄铁艺栏杆顶端与白遮阳伞交界处纯左键高抛，落入上厕所大厅全白架中路与 A 长 CT。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.425,
          "y": 0.375
        },
        "nadesImg": "assets/nades/overpass__t-flash-uppertoilet-long.jpg",
        "nadesPage": "https://tactician.it/nades/overpass/upper-toilet-flash-from-long-75abff5b"
      },
      {
        "id": "overpass-t-molly-graffiti-water",
        "type": "molotov",
        "subType": "清点火",
        "side": "t",
        "tier": "S",
        "phase": "midround",
        "zones": [
          "B区"
        ],
        "fromZone": "水下管口",
        "zh": "T 水下管口纯左键烧涂鸦桥火（原地左键）",
        "shortLabel": "水下烧涂鸦火",
        "en": "T Graffiti / B Bridge Molotov (Water)",
        "proCount": null,
        "statsSource": "tactician.it",
        "note": "水下拱门混凝土斜坡角贴紧站定，瞄桥底混凝土横梁下沿中段原地左键直扔，零暴露烧清 B 桥涂鸦死角与短管连接协防。教程点位，无职业使用统计。",
        "tech": "原地左键",
        "land": {
          "x": 0.585,
          "y": 0.485
        },
        "nadesImg": "assets/nades/overpass__t-molly-graffiti-water.jpg",
        "nadesPage": "https://tactician.it/nades/overpass/graffiti-molly-d0897486"
      }
]
  }
];

const CORE_SMOKE_IDS = new Set([
  // Ancient (9: T5 + CT4)
  'ancient-redroom-tspawn-t', 'ancient-jaguar-smokes-t', 'ancient-b-short-smoke-t', 'ancient-a-ct-smoke-t', 'ancient-t-smoke-temple-outa',
  'ancient-elbow-redroom-smoke-ct', 'ancient-b-doors-bsite-ct', 'ancient-ct-smoke-amain-bigbox', 'ancient-ct-smoke-bramp-ctspawn',
  // Dust II (6: T5 incl. B 2-exec + CT1)
  'dust2-b-outside-2exec-t', 'dust2-mid-doors-suicide-t', 'dust2-xbox-smokes-t', 'dust2-ct-mid-smokes-t',
  'dust2-a-short-boost-cross-t', 'dust2-ct-long-doors-elevator', 'dust2-ct-smoke-tunnels-bplat', 'dust2-ct-smoke-botmid-ctmid',
  // Anubis (10: T5 incl. 3 multi-execs + CT5)
  'anubis-b-tspawn-3exec-t', 'anubis-b-ruins-4exec-t', 'anubis-a-water-2exec-t',
  'anubis-con-smokes-t', 'anubis-window-smokes-t',
  'anubis-t-stairs-bct-ct', 'anubis-b-main-ctcave-ct', 'anubis-ct-smoke-bmain-ctspawn', 'anubis-ct-smoke-amain-asite', 'anubis-ct-smoke-bridge-mid',
  // Mirage (6: T4 incl. A 3-exec & B 3-exec + CT2)
  'mirage-a-ramp-3exec-t', 'mirage-b-backalley-3exec-t', 'mirage-top-mid-regular-t', 'mirage-vip-cart-regular-t', 'mirage-t-smoke-catwalk-topmid', 'mirage-t-smoke-jungle-aramp',
  'mirage-ct-a-ramp-smoke', 'mirage-ct-a-palace-smoke', 'mirage-ct-smoke-bapts', 'mirage-ct-smoke-catwalk-bshort',
  // Inferno (9: T5 + CT4)
  'inferno-b-coffins-smoke-t', 'inferno-b-ct-boost-smoke-t', 'inferno-a-long-smoke-t', 'inferno-a-moto-smoke-t', 'inferno-t-smoke-pit-altmid',
  'inferno-ct-deep-banana-smoke', 'inferno-ct-half-wall-smoke', 'inferno-ct-smoke-topmid', 'inferno-ct-smoke-bentrance-moto', 'inferno-ct-smoke-bentrance-coffins',
  // Nuke (9: T5 + CT4)
  'nuke-outside-tred-smoke-t', 'nuke-outside-secret-smoke-t', 'nuke-t-smoke-garage-outside', 'nuke-t-smoke-amain-troof', 'nuke-t-smoke-heaven-silo',
  'nuke-ct-squeaky-heaven', 'nuke-ct-squeaky-default', 'nuke-ct-smoke-trophy-ramp', 'nuke-ct-smoke-silo-ctspawn',
  // Cache (7: T4 incl. A 2-exec + CT3)
  'cache-a-04-multi-exec-t', 'cache-t-smoke-forklift-squeaky', 'cache-b-heaven-smoke-t', 'cache-b-tree-smoke-t', 'cache-highway-smoke-t',
  'cache-ct-a-main-truck', 'cache-ct-a-main-quad', 'cache-ct-b-halls-connector', 'cache-ct-smoke-garage-highway',
  // Overpass (10: T6 + CT4)
  'overpass-toilets', 'overpass-heaven', 'overpass-t-smoke-bridge-water', 'overpass-bins', 'overpass-bank', 'overpass-t-smoke-truck-divider',
  'overpass-ct-monster-ctspawn', 'overpass-ct-monster-barrels', 'overpass-ct-smoke-tramp-amain', 'overpass-ct-smoke-watertunnel-ctspawn'
]);

const TIER_ORDER = { S: 0, A: 1, B: 2, C: 3, D: 4 };
const TIER_OVERRIDES = {
  'ancient-jaguar-smokes-t': 'S', 'ancient-donut-smokes-t': 'S',
  'dust2-b-doors-smokes-t': 'A', 'dust2-xbox': 'A', 'dust2-long-doors': 'A',
  'dust2-close-mid-doors-molotovs-t': 'B',
  'ancient-cave': 'C', 'ancient-donut': 'C', 'ancient-block-molly-jungle': 'C',
  'dust2-long-corner': 'C', 'anubis-shallow-stairs': 'C', 'anubis-outside-conn': 'C',
  'mirage-catwalk': 'C', 'inferno-half-wall': 'C', 'nuke-squeaky': 'C', 'nuke-vent': 'C', 'cache-boost': 'C',
  'ancient-deep-ramp': 'D', 'ancient-block-molly-heaven': 'D', 'ancient-shallow-elbow': 'D',
  'ancient-construction': 'D', 'ancient-mid-cubby': 'D', 'ancient-catwalk': 'D',
  'inferno-ramp': 'D', 'nuke-outside': 'D', 'cache-z2': 'D', 'cache-tree-room': 'D'
};

// Clean short titles & descriptions for regular single-spot smokes and flashes/mollies/HEs
const CARD_COPY = {
  // Ancient Smokes
  'ancient-redroom-tspawn-t':       { title: '红屋固定点烟',   meta: 'T 出生点 · 原地跳投',      desc: '不挑出生位封红屋，随时掩护抢中路' },
  'ancient-jaguar-smokes-t':        { title: '黑屋固定点烟',   meta: 'T 出生点 · 原地跳投',      desc: '遮挡黑屋口视野，不挑身位稳控中路' },
  'ancient-donut-smokes-t':         { title: '中路甜甜圈烟',   meta: 'T 出生点 · 原地跳投',      desc: '遮挡中路甜甜圈，切断协防视野' },
  'ancient-b-short-smoke-t':        { title: 'B 小烟',         meta: 'B 门贴墙 · 原地左键',      desc: '遮挡 B 小柱后视野，配合推进 B 点' },
  'ancient-b-long-smoke-t':         { title: 'B 长烟',         meta: 'B 外墙角 · 原地跳投',      desc: '遮挡 B 长廊回防视野，配合进 B' },
  'ancient-a-ct-smoke-t':           { title: 'A 警家烟',       meta: 'T 台阶近点 · 原地跳投',    desc: '遮挡 A 警家回防位，打 A 核心烟' },
  'ancient-a-donut-smoke-t':        { title: 'A 外甜甜圈烟',   meta: 'A 外固定点 · 蹲下跳投',    desc: '免 W 跑稳封深甜甜圈，切断打 A 协防' },
  'ancient-elbow-redroom-smoke-ct': { title: '红屋补拐角烟',   meta: '红屋门口 · 原地左键',      desc: '不挑出生位补封拐角，限制 T 抢中' },
  'ancient-b-doors-bsite-ct':       { title: 'B 包补 B 门烟',  meta: 'B 包点蓝板 · 原地左键',    desc: '不挑出生位补封 B 门，守 B 拖延进攻' },

  // Ancient Other
  'ancient-mid-flashes-t':          { title: '中路石牌控图闪', meta: 'T 中路石牌 · 原地左键',     desc: '纯左键越梁爆闪，压制红屋与拐角架枪' },
  'ancient-cave-flashes-t':         { title: '黑屋清点自助闪', meta: 'B 外门框 · 原地左键',       desc: '纯左键弹进黑屋，白掉近角与小台 CT' },
  'ancient-ramp-flashes-ct':        { title: '黑屋反清 B 坡闪', meta: '黑屋内角 · 原地左键',      desc: '贴墙纯左键弹出黑屋口，反清 B 坡推进' },
  'ancient-heaven-flashes-ct':      { title: 'B 长反清 B 坡闪', meta: 'B 长石墙 · 左右键跳投',    desc: '低空越坡白掉蓝布与 B 坡，配黑屋双交叉' },
  'ancient-pillar-molotovs-t':      { title: 'B 门烧柱子清点火',meta: 'B 门拱门 · 原地左键',      desc: '纯左键直烧 B 柱后与近角防守位' },
  'ancient-elbow-hes-t':            { title: '中路炸拐角烟雷', meta: 'T 中路蕨草墙 · 原地跳投',   desc: '炸散 CT 拐角烟抢视野或消耗近点 CT' },
  'ancient-he-topmid-elbow-t':      { title: '中路消耗雷',     meta: '拐角台阶 · 原地跳投',      desc: '开局炸红屋前压 CT，配合抢中路' },
  'ancient-flash-elbow-redroom-ct': { title: '红屋反清中路闪', meta: '红屋门口 · 原地左键',      desc: '与拐角烟同站位，反清拐角抢中路' },
  'ancient-he-redroom-break-ct':    { title: '炸红屋烟雷',     meta: '连接/甜甜圈 · 左右键跳投', desc: '炸散 T 红屋快烟，抓中路推进时机' },
  'ancient-heaven-molotovs-ct':     { title: 'B 小烧 B 坡火',  meta: 'B 小安全位 · 原地跳投',    desc: '免跑动烧断 B 坡蓝布口，防快打 B（4.5%）' },
  'ancient-heaven-hes-ct':          { title: 'B 柱炸 B 坡雷',  meta: 'B 柱木箱旁 · 原地左键',    desc: '纯左键稳炸 B 坡蓝布口，开局消耗推进' },
  'ancient-a-main-flash-act-ct':    { title: 'A 大自助闪',     meta: 'A CT 口 · 原地左键',       desc: '单人借墙反清 A 大，不依赖队友' },
  'ancient-a-main-flash-temple-ct': { title: '大殿反清 A 闪',  meta: '大殿 · 原地左键',          desc: '辅助或自助反清 A 大，不白队友' },
  'ancient-a-retake-flash-jt-ct':   { title: 'A 区回防闪',     meta: '警家石阶 · 原地跳投',      desc: '高爆覆盖包点与 A 大，辅助回防' },

  // Dust II Smokes & Other
  'dust2-b-close-flashes-t':        { title: 'B 洞出口高爆闪', meta: 'B1 入口拐角 · 原地跳投',   desc: '洞口屋顶瞬爆白掉近角与车位，单人出洞' },
  'dust2-top-mid-flashes-t':        { title: 'XBOX 背后闪中门',meta: 'XBOX 背后 · 原地左键',     desc: '纯左键越箱瞬爆，压制中门狙位架枪' },
  'dust2-a-short-flashes-t':        { title: 'A 小拐角推进闪', meta: 'A 小铁门旁 · 原地左键',    desc: '纯左键高爆覆盖鹅卵石与 A 平台架枪' },
  'dust2-close-mid-doors-molotovs-t':{ title: 'B 洞下层烧中门火',meta: 'B 洞下层角 · 原地左右键', desc: '夹 B 进中门前烧清门后近角藏人' },
  'dust2-mid-doors-hes-ct':         { title: '警家 14 箱炸中门雷',meta: '警家 14 箱 · 原地左键',  desc: '纯左键精准炸中门过点与炸散中门烟' },
  'dust2-mid-flashes-ct':           { title: 'CT 中路墙角反清闪',meta: 'CT 中门外墙 · 原地左键', desc: '纯左键弹出中门反清中路与下 B 洞 T' },
  'dust2-smoke-longcross-blue-t':   { title: 'A 大过点烟',     meta: 'A 大蓝箱旁 · 原地左键',    desc: '纯左键遮挡警家狙位，掩护过点上 A 坡' },
  'dust2-flash-along-outlong-t':    { title: 'A 门外抢 A 大闪',meta: 'A 门外绿墙 · 原地跳投',    desc: '全白蓝箱与大坑，标准抢 A 大闪（21%）' },
  'dust2-flash-longcorner-cross-ct':{ title: '反清 A 大拐角闪',meta: 'A 大过点墙 · 原地左键',    desc: '纯左键反清出 A 门敌人，CT 标准闪（29%）' },
  'dust2-flash-aretake-ctspawn-ct': { title: '警家 A 点回防闪',meta: 'CT 警家角 · 蹲下左键',     desc: '高爆覆盖 A 包点且不白队友，辅助回防' },
  'dust2-ct-molly-asite-ctspawn':   { title: '警家烧 A 默认火',meta: 'CT 警家木门 · 原地左键',   desc: '纯左键越坡烧满 A 默认下包箱，拖延下包' },
  'dust2-ct-molly-short-goose':     { title: '鹅位烧 A 小火',  meta: 'A 包后鹅位 · 原地跳投',    desc: '瞄大鹅涂鸦烧断 A 小楼梯口，阻挡快上平台' },
  'dust2-mid-doors-suicide-t':      { title: '暗道中门烟',     meta: '暗道木箱 · 原地左键',      desc: '不挑出生位遮挡中门，掩护控中路' },
  'dust2-mid-doors-tspawn-t':       { title: '匪家中门烟',     meta: '匪家卷帘门 · 蹲下跳投',    desc: '不挑出生位封中门，中后期随时补' },
  'dust2-xbox-smokes-t':            { title: 'XBOX 固定点烟',  meta: '匪家后 · 原地跳投',        desc: '不挑身位封 XBOX，掩护上 A 小控中' },
  'dust2-ct-mid-smokes-t':          { title: '中路夹 B 警家烟', meta: 'XBOX · 蹲下跳投',         desc: '遮挡警家过点视野，中路夹 B 核心' },
  'dust2-b-close-lurk-t':           { title: 'B 洞近点单摸烟', meta: 'B1 层左侧 · 原地左键',     desc: '遮挡出洞近点视野，方便单控 B 洞' },
  'dust2-b-outer-lurk-t':           { title: 'B 包外围单摸烟', meta: 'B1 层右柱 · 原地左键',     desc: '落点更深至 B 包外围，掩护单摸' },
  'dust2-b-doors-smokes-t':         { title: 'B1 层封 B 门烟', meta: 'B1 层 · 原地左键',         desc: '纯左键遮挡 B 门回防，打 B 常用补烟' },
  'dust2-a-short-boost-cross-t':    { title: 'A 小过点烟',     meta: 'A 小铁门角 · 左右键同时扔', desc: '遮挡警家与 A 坡架枪，掩护上平台' },
  'dust2-a-short-waterfall-t':      { title: 'A 小瀑布过点烟', meta: 'A 小楼梯 · 原地左键',      desc: '高台垂落烟，掩护队友安全上平台' },
  'dust2-ct-long-doors-elevator':   { title: '警家封 A 大门烟', meta: '警家电梯 · 原地跳投',     desc: '不挑出生位封 A 大门，拖延进攻' },
  'dust2-ct-long-doors-aboost':     { title: 'A 坡补 A 大门烟', meta: 'A 坡双架位 · 原地跳投',   desc: '中期二次补封 A 大门，稳守 A 区' },

  // Anubis Smokes
  'anubis-con-smokes-t':            { title: '水下连接烟',     meta: '匪家小巷角 · 原地跳投',    desc: '不挑身位封水下连接，控水下核心' },
  'anubis-window-smokes-t':         { title: '中门 Window 烟', meta: '中路废墟 · 左右键跳投',    desc: '不挑身位遮挡中门狙位，安全控中路' },
  'anubis-b-temple-smoke-t':        { title: 'B 神庙烟',       meta: 'B 外废墟 · 蹲下左键',      desc: '遮挡神庙回防通道，打 B 常用烟' },
  'anubis-b-left-ct-smoke-t':       { title: 'B 警家左侧烟',   meta: '水下栈道 · 原地跳投',      desc: '遮挡 B 警家通道，配合神庙烟打 B' },
  'anubis-a-heaven-smoke-t':        { title: 'A 天堂烟',       meta: 'A 外小船 · 原地跳投',      desc: '遮挡 A 天堂高台狙位，安全进包点' },
  'anubis-a-camera-smoke-t':        { title: 'A 摄像头烟',     meta: 'A 外落差位 · 原地左键',    desc: '切断中路连接协防，配合推进 A 点' },
  'anubis-t-stairs-bct-ct':         { title: '水下楼梯固定烟', meta: 'B 警家墙角 · 原地跳投',    desc: '不挑出生位封水下楼梯，辅助前压' },
  'anubis-b-main-ctcave-ct':        { title: '黑屋封 B 主门烟', meta: '黑屋安全位 · 原地左键',   desc: '低暴露直封 B 主门，拖延打 B 节奏' },
  'anubis-ct-molly-bdefault-sniper':{ title: 'B 狙位防下包火',  meta: 'B 狙位墙角 · 原地左键',   desc: '纯左键烧满 B 柱旁默认下包位，安全拖延' },
  'anubis-ct-molly-con-pillar':     { title: 'B 柱烧小黑屋火',  meta: 'B 包彩绘柱 · 原地左键',   desc: '穿天窗烧透小黑屋/连接防夹 B，与雷同瞄' },
  'anubis-ct-he-con-pillar':        { title: 'B 柱炸小黑屋雷',  meta: 'B 包彩绘柱 · 原地左键',   desc: '与烧小黑屋火同点同瞄，高伤消耗进连接 T' },
  'anubis-ct-he-amain-plat':        { title: 'A 台炸 A 大雷',   meta: 'A 包平台角 · 原地跳投',   desc: '飞越矮墙消耗 A 大门外集结准备提速的 T' },
  'anubis-water-flashes-ct':        { title: '天堂反清水下闪', meta: '天堂红布墙 · 原地左键',    desc: '纯左键直射水下反清跳水 T，抢回控水' },
  'anubis-mid-flashes-t':           { title: '桥前墙角抢中路闪',meta: '中桥前废墟 · 原地跳投',   desc: '高爆中桥压制中门与双门 CT 对枪' },
  'anubis-mid-flashes-ct':          { title: '连接反清中桥闪', meta: 'CT 中路连接 · 原地跳投',   desc: '越门瞬爆反清过桥进攻 T，掩护反拉' },
  'anubis-con-flashes-t':           { title: '水下反清连接闪', meta: '水下荷叶池 · 原地左键',    desc: '贴墙瞬爆白掉小黑屋/连接架枪 CT' },
  'anubis-molly-bpillar-cat-t':     { title: 'B 柱清点火',      meta: '水下栈道 · 原地跳投',     desc: '原地跳投烤出 B 柱主守 CT（4.0%）' },
  'anubis-molly-abacksite-water-t': { title: 'A 包后点清点火',  meta: 'A 外陶罐旁 · 原地跳投',   desc: '配水下 A 双烟烤出包点后方 CT（5.3%）' },

  // Mirage Smokes & Other
  'mirage-top-mid-regular-t':       { title: '匪家固定中路烟', meta: '匪家固定点 · 原地左键',    desc: '不挑身位遮挡中路，安全进中或下水道' },
  'mirage-vip-cart-regular-t':      { title: '货车补 VIP 烟',  meta: '中路货车 · 原地左键',      desc: '无需记出生位，中路安全补封 VIP' },
  'mirage-connector-tspawn-t':      { title: '匪家拱门烟',     meta: '匪家固定点 · 原地跳投',    desc: '遮挡拱门视野，配合进下水道夹 B' },
  'mirage-a-jungle-smoke-t':        { title: 'A 拱门烟',       meta: 'T 屋顶 · 原地跳投',        desc: '遮挡拱门与高台狙位，打 A 核心' },
  'mirage-a-stairs-troof-t':        { title: 'A 跳台烟',       meta: 'T 屋顶 · 原地左键',        desc: '免跳投遮挡跳台，衔接拱门烟打 A' },
  'mirage-a-stairs-smoke-t':        { title: '匪家跳台烟',     meta: '匪家角落 · 原地跳投',      desc: '安全位置提前封跳台，辅助队友打 A' },
  'mirage-a-ct-smoke-t':            { title: 'A 警家票亭烟',   meta: 'A1 坡墙边 · 原地跳投',     desc: '遮挡警家票亭狙位，掩护推进 A 点' },
  'mirage-b-market-window-t':       { title: 'B 超市窗口烟',   meta: 'B 二楼 · 原地跳投',        desc: '遮挡超市窗口狙位，掩护推进 B 点' },
  'mirage-ct-a-ramp-smoke':         { title: '警家 A1 坡烟',   meta: '警家固定点 · 原地左键',    desc: '安全位置封 A1 出口，拖延进攻节奏' },
  'mirage-ct-a-palace-smoke':       { title: '超市补 A2 楼烟', meta: '超市外 · 原地跳投',        desc: 'B/VIP 协防远程封 A2 楼出口' },
  'mirage-flash-top-mid-cubby-t':   { title: '中路凹槽自助闪', meta: '中路凹槽 · 原地左键',      desc: '高空瞬爆清中路，单人控中直接拉' },
  'mirage-flash-ramp-lamp-t':       { title: 'A1 灯罩自助闪',  meta: 'A1 坡贴墙 · 原地左键',     desc: '瞬爆白掉俄罗斯方块与包点直架' },
  'mirage-molly-stairs-ramp-t':     { title: 'A1 清跳台火',    meta: 'A1 坡 · 原地左键',         desc: '逼退跳台架枪位，掩护单摸或打 A' },
  'mirage-molly-sandwich-troof-t':  { title: 'A 清三明治火',   meta: 'T 屋顶外角 · 原地左键',    desc: '清理 A1 出口三明治近点架枪位' },
  'mirage-flash-ramp-jungle-ct':    { title: '跳台反清 A1 闪', meta: 'A 跳台侧 · 原地左键',      desc: '纯左键免 W 跳反清 A1 坡，辅助或自助' },
  'mirage-flash-mid-window-ct':     { title: 'VIP 反清中路闪', meta: 'VIP 窗内 · 蹲下右键跳投',  desc: '不露身位弹出窗外，反清中路与下水' },
  'mirage-molly-adefault-con-ct':   { title: 'A 包防下包火',   meta: '拱门 · 原地左键',          desc: '不露大身位烧断默认位，拖延下包' },

  // Inferno Smokes
  'inferno-b-coffins-smoke-t':      { title: 'B 棺材烟',       meta: '香蕉道车位 · 左右键跳投',  desc: '遮挡棺材架枪位，打 B 核心基础烟' },
  'inferno-b-ct-boost-smoke-t':     { title: 'B 警家烟',       meta: '香蕉道电箱 · 原地左键',    desc: '纯左键免 W 跳封警家与双架，推 B 核心' },
  'inferno-a-long-smoke-t':         { title: 'A 长烟',         meta: '侧道墙角 · 原地左键',      desc: '遮挡链接与 A 长视野，掩护上 A1' },
  'inferno-a-moto-smoke-t':         { title: 'A 马棚烟',       meta: '中路安全位 · 原地左键',    desc: '遮挡马棚回防视野，掩护上包点' },
  'inferno-ct-deep-banana-smoke':   { title: '警家深香蕉烟',   meta: '警家固定点 · 原地跳投',    desc: '不挑出生位封深香蕉，控下前点空间' },
  'inferno-ct-half-wall-smoke':     { title: '警家半墙烟',     meta: '警家蓝车旁 · 原地跳投',    desc: '封半墙阻断视野，方便配合反清' },
  'inferno-flash-halfwall-banana-t':{ title: '香蕉道抢半墙闪', meta: '香蕉道底部 · 原地左键',    desc: '开局高爆抢半墙与车位（占回合 15%）' },
  'inferno-flash-car-ct':           { title: '警家反清车位闪', meta: 'B 警家侧 · 原地左键',      desc: '安全反闪香蕉道车位，辅助反抢控图' },
  'inferno-molly-car-banana-t':     { title: '香蕉道烧车位火', meta: '香蕉道石阶 · 原地左键',    desc: '烤退车位架枪 CT，抢香蕉道核心火' },
  'inferno-molly-newbox-car-t':     { title: 'B 三箱清点火',   meta: '香蕉道半墙 · 原地左键',    desc: '进 B 必清三箱死点掩体（占回合 4.7%）' },
  'inferno-molly-oranges-car-t':    { title: 'B 一二箱清点火', meta: '香蕉道半墙 · 原地左键',    desc: '纯左键连烧一箱二箱，逼出近点 CT' },
  'inferno-molly-halfwall-ct':      { title: '警家烧半墙火',   meta: 'B 警家侧 · 原地左键',      desc: '不露身位烤退半墙架枪 T，稳守香蕉道' },

  // Nuke Smokes & Other
  'nuke-outside-tred-smoke-t':      { title: '外场一线近烟',   meta: '卡车后固定点 · 原地跳投',  desc: '遮挡红箱前外场视野，控外场起点' },
  'nuke-outside-secret-smoke-t':    { title: '外场一线远烟',   meta: '卡车旁固定点 · 原地跳投',  desc: '遮挡大仓与秘道口，配合下秘道' },
  'nuke-ct-squeaky-heaven':         { title: '三楼封铁门烟',   meta: '三楼天堂 · 原地左键',      desc: '三楼步枪无声封铁门，防快打 A 点' },
  'nuke-ct-squeaky-default':        { title: '包点补铁门烟',   meta: 'A 包默认位 · 原地左键',    desc: 'A 包点补封铁门，拖延快攻节奏' },
  'nuke-flash-asite-troof-t':       { title: '房顶天窗进 A 闪',meta: 'T 房顶固定点 · 原地跳投',  desc: '天窗高爆全白包点，打 A 核心闪（12%）' },
  'nuke-molly-asite-troof-t':       { title: '房顶烧 A 后点火',meta: 'T 房顶固定点 · 原地跳投',  desc: '与天窗闪同点同瞄，烤出默认与后点 CT' },
  'nuke-flash-ramp-trophy-t':       { title: '奖杯室抢铁板闪', meta: '奖杯室门口 · 原地左键',    desc: '高爆白铁板箱后与高台，单人抢铁板' },
  'nuke-molly-bigbox-trophy-t':     { title: '铁板大箱清点火', meta: '奖杯室门口 · 原地左键',    desc: '配铁板闪逼退大箱架枪 CT，抢控铁板' },
  'nuke-molly-hut-heaven-ct':       { title: '三楼烧黄房口火', meta: '三楼天堂 · 原地左键',      desc: '低暴露阻断黄房快出，稳守 A 包点' },
  'nuke-he-lurkbreak-heaven-ct':    { title: '三楼炸 A 烟雷',  meta: '三楼天堂 · 原地左键',      desc: '炸散 A 点单摸与铁门烟雾直接抽人' },
  'nuke-ct-flash-asite-heaven':     { title: '三楼反清 A 包闪',meta: '三楼天堂 · 原地左键',      desc: 'A 包高空瞬爆白黄房/铁门出点，不白三楼' },
  'nuke-ct-flash-ramp-control':     { title: '铁板反清奖杯闪', meta: '铁板绿墙角 · 原地左键',    desc: '弹向红走廊全白抢铁板 T，步枪/狙击皆宜' },

  // 1-Spot Multi-Exec Combos (Strict <=0.8 Hammer-unit same spot)
  'mirage-a-ramp-3exec-t':          { title: 'A1 坡一点 3 爆',    meta: 'A1 木门角 · 全原地跳投',       desc: '不动脚连封跳台 + 拱门 + 警家 CT' },
  'mirage-b-backalley-3exec-t':     { title: 'B 后巷一点 3 爆',   meta: 'B 后巷墙角 · 跳投 / 原地左键', desc: '不动脚连封超市窗 + 超市门 + B 小' },
  'dust2-b-outside-2exec-t':        { title: 'B 洞外一点 2 爆',   meta: 'B 洞外墙角 · 双原地跳投',      desc: '不动脚连封 B 狗洞窗口 + B 门' },
  'anubis-b-tspawn-3exec-t':        { title: '匪家 B 一点 3 爆',  meta: '匪家石柱角 · 全原地跳投',      desc: '不动脚远程封神庙 + 左侧 + 小黑屋' },
  'anubis-b-ruins-4exec-t':         { title: 'B 废墟 3 烟 + 1 闪', meta: '废墟铁窗 · 左键 / 跳投',      desc: '小黑屋 + 后点 + B 柱 + 进点高爆闪' },
  'anubis-a-water-2exec-t':         { title: '水下 A 一点 2 爆',  meta: '水下台阶角 · 双原地跳投',      desc: '不动脚连封 A 天堂 + A 包平台' },

  // Cache Smokes
  'cache-highway-smoke-t':          { title: '警家白箱烟',     meta: '中路车库 · 原地跳投',      desc: '遮挡白箱架枪视野，控中路常用烟' },
  'cache-a-04-multi-exec-t':        { title: 'A 外一位双烟',   meta: 'A 外 04 墙角 · 左右键 / W 跳投', desc: '同一站位连封 A 跳台与包后点' },
  'cache-b-heaven-smoke-t':         { title: 'B 二楼烟',       meta: '垃圾箱绿门 · 原地跳投',       desc: '遮挡 B 二楼高台视野，打 B 首要烟' },
  'cache-b-tree-smoke-t':           { title: 'B 树位烟',       meta: '太阳房栅栏 · 原地左键',       desc: '纯左键免 W 跑封树位，切断警家回防' },
  'cache-molly-headshot-sunroom-t': { title: 'B 爆头位清点火', meta: '太阳房黄箱 · 原地左键',       desc: '直接烤出爆头位与包后架枪（4.9%）' },
  'cache-flash-bsite-sunroom-t':    { title: 'B 点高爆进点闪', meta: '太阳房栏杆 · 原地跳投',       desc: '全白包点与爆头位，配火同步出 B 厅' },
  'cache-flash-asite-along-t':      { title: 'A 外高爆进点闪', meta: 'A 外 03 墙 · 原地跳投',       desc: '配 04 双烟高爆白红箱与叉车出 A 厅' },
  'mirage-flash-bsite-apps-t':      { title: 'B 二楼蹲投闪',   meta: 'B 二楼窗前 · 蹲下左键',       desc: '稳配 B 后巷 3 烟，出窗瞬间白包点' },
  'dust2-flash-bsite-tunnels-t':    { title: 'B1 天窗进点闪',  meta: 'B1 层内 · 原地跳投',          desc: '配 B 外双烟过天窗高爆，不白队友' },
  'anubis-flash-asite-boat-t':      { title: '小船进 A 闪',    meta: 'A 外小船 · 原地跳投',         desc: '配水下 A 双烟高爆，同步拉出 A 大' },
  'cache-ct-a-main-truck':          { title: '卡车 A 厅烟',    meta: 'A 包卡车位 · 原地左键',    desc: '安全位直封 A 厅，拖延 A 区进攻' },
  'cache-ct-a-main-quad':           { title: '包点 A 厅门烟',  meta: 'A 包石墙角 · 原地左键',    desc: '比卡车位那颗更贴门口，守包点时补封' },
  'cache-ct-b-halls-connector':     { title: 'B 厅口烟',       meta: '连接栏杆 · 原地跳投',      desc: '挡住车库后院通 B 厅的门，拖慢中路转 B' },
  'cache-ct-molly-boost-connector': { title: '中路双架位火',   meta: '连接栏杆右角 · 原地跳投',  desc: '烧绿铁门上方的小屋顶，逼走双架的人' },
  'cache-ct-flash-amain-asite':     { title: '白墙反清 A 厅闪', meta: 'A 包白墙后 · 原地左键',   desc: '纯左键弹进 A 厅出口，反清推进 T' },
  'cache-ct-he-adefault-truck':     { title: '卡车炸 A 默认雷', meta: 'A 包卡车位 · 原地左键',   desc: '纯左键高伤直炸 A 红箱默认下包位' },
  'cache-ct-he-checkers-bsite':     { title: '三箱炸剧毒雷',   meta: 'B 包三箱 · 原地跳投',      desc: '越窗直炸剧毒与 B 厅下层，消耗卡点 T' },

  // Overpass Smokes
  'overpass-toilets':               { title: '厕所控图烟',     meta: '喷泉坡顶 · 原地跳投',      desc: '遮挡厕所出口架枪，控中与 A 大核心' },
  'overpass-heaven':                { title: 'B 二楼烟',       meta: '短管下 · 原地左键',        desc: '纯左键遮挡 B 二楼，打 B 核心基础烟' },
  'overpass-bins':                  { title: 'A 垃圾箱烟',     meta: 'A 大固定点 · 原地跳投',    desc: '遮挡 A 垃圾箱架枪位，配合推进 A 点' },
  'overpass-bank':                  { title: 'A 银行烟',       meta: 'A 大固定点 · 原地左键',    desc: '纯左键遮挡银行后点，切断回防视野' },
  'overpass-ct-monster-ctspawn':    { title: '警家怪物洞烟',   meta: '警家固定点 · 原地跳投',    desc: '不挑出生位封怪物洞，拖延快打 B' },
  'overpass-ct-monster-barrels':    { title: '油桶补怪物洞烟', meta: 'B 包油桶 · 原地跳投',      desc: '二次补封怪物洞，单守 B 区拖延' },
  'overpass-flash-asite-banana-t':  { title: '香蕉道出 A 闪',  meta: '厕所外长椅 · 原地跳投',    desc: '高爆覆盖 A 包点，配合厕所烟推 A' },
  'overpass-molly-truck-banana-t':  { title: '香蕉道烧车头火', meta: '厕所外长椅 · 原地跳投',    desc: '与出 A 闪同站位，逼退车头架枪位' },
  'overpass-he-pipe-ct':            { title: 'B 侧炸短管雷',   meta: 'B 侧安全位 · 原地跳投',    desc: '开局高伤惩罚抢短管与水下的 T（8.1%）' },
  'overpass-molly-short-ct':        { title: '短管防 Rush 火', meta: 'B 桥掩体后 · 右键跳投',    desc: '安全烧断短管出口，拖延快推 B 区' },
  'overpass-ct-flash-monster-bsite':{ title: 'B 包反清怪物洞闪',meta: 'B 包走道栏杆 · 原地左键', desc: '纯左键直落怪物洞口，反抢怪物洞极稳' },
  'overpass-ct-flash-pipe-bsite':   { title: 'B 包反清短管闪', meta: 'B 包石柱后 · 原地跳投',    desc: '飞进短管全白水下推进 T，配短管火雷守 B' },
  'overpass-ct-flash-asite-backa':  { title: '银行后回防 A 闪',meta: 'A 后银行角 · 原地跳投',    desc: '高爆覆盖 A 包与车头，不白警家回防队友' },

  // V5.5 Pure-Static HE Expansion (Mirage/Inferno CT + 6 Maps T)
  'mirage-ct-he-adefault-con':      { title: '拱门炸 A 默认雷', meta: '拱门楼梯角 · 原地左键',    desc: '纯左键越阶直炸 A 默认下包箱，安全打断下包' },
  'mirage-ct-he-tetris-jungle':     { title: '炸俄罗斯方块雷',  meta: 'Jungle 门角 · 原地左键',   desc: '不露大身位直炸 A1 出口俄罗斯方块架枪 T' },
  'mirage-t-he-jungle-underpass':   { title: '下水道炸拱门雷',  meta: '下水道洞角 · 原地跳投',    desc: '控下水道后高伤消耗拱门与 Jungle 拐角 CT' },
  'inferno-ct-he-banana-bsite':     { title: '警家炸香蕉道雷',  meta: 'B 警家门框 · 原地左键',    desc: '安全位纯左键越墙消耗抢香蕉道前段 T' },
  'inferno-t-he-firstorange-car':   { title: '车位炸 B 一箱雷', meta: '香蕉道车位 · 原地左键',    desc: '抢下香蕉道后低暴露直炸 B 包一箱主守 CT' },
  'dust2-t-he-middoors-xbox':       { title: 'XBOX 炸中门雷',   meta: 'XBOX 墙角 · 原地左键',     desc: '纯左键炸散 CT 中门烟或重创门后架枪位' },
  'dust2-t-he-short-lower':         { title: '下 B 洞炸 A 小雷',meta: 'B 洞下层角 · 原地跳投',    desc: '站定跳投反弹落 A 小楼梯，消耗前压架枪 CT' },
  'anubis-t-he-bpillar-ruins':      { title: '废墟炸 B 柱雷',   meta: 'B 废墟墙角 · 原地跳投',    desc: '站定跳投直炸 B 柱旁主守 CT，配合打 B 爆弹' },
  'cache-t-he-backsite-sunroom':    { title: '太阳房炸 B 后点雷',meta: '太阳房窗角 · 原地左键',   desc: '纯左键配 B 爆头火同步消耗 B 包后点木箱 CT' },
  'nuke-t-he-tred-silo':            { title: '外场炸红箱雷',    meta: 'Silo 下黄线 · 原地左键',   desc: '抢外场纯左键消耗红箱前压与架枪 CT' },

  // V5.6 Pure-Static T Flash/Molotov Expansion (Dust2 / Inferno A / Overpass B / Cache Mid)
  'dust2-t-molly-car-longdoors':    { title: 'A 门烧车位火',    meta: 'A 门蓝桶角 · 原地跳投',    desc: '抢下 A 大后低暴露烤出斜坡车位主守 CT' },
  'dust2-t-molly-short-lower':      { title: '下 B 洞烧 A 小火',meta: 'B 洞下层角 · 原地跳投',    desc: '与下 B 洞炸 A 小雷同点同瞄，烤退 A 小前压' },
  'inferno-t-flash-balcony-apts':   { title: 'A 二楼出阳台闪',  meta: 'A 二楼栏杆 · 原地左键',    desc: '纯左键越屋檐瞬爆白大坑与包点，单人出二楼' },
  'inferno-t-flash-topmid-underpass':{ title: '下水道抢中路闪', meta: '下水道石拱 · 原地左键',    desc: '纯左键白掉中路与锅炉房口直架，控中抢 A1' },
  'inferno-t-molly-pit-apts':       { title: 'A 二楼烧大坑火',  meta: 'A 二楼木柱 · 原地左键',    desc: '纯左键安全烤出 A 大坑死角，配阳台闪打 A' },
  'overpass-t-molly-barrels-water': { title: '水下烧油桶火',    meta: '水下红柱角 · 原地左键',    desc: '纯左键直烧 B 包油桶，与水下 B 柱闪同站位' },
  'overpass-t-flash-pillar-water':  { title: '水下进 B 柱闪',   meta: '水下红柱角 · 原地左键',    desc: '与水下油桶火同站位，连扔火闪推进 B 包点' },
  'overpass-t-flash-monster-out':   { title: '怪物洞外高爆闪',  meta: '怪物洞外角 · 原地左键',    desc: '纯左键飞越洞口白 B 包直架，不白出洞队友' },
  'cache-t-molly-sandbags-garage':  { title: '车库烧沙袋火',    meta: '车库门框角 · 原地左键',    desc: '纯左键烤出中路沙袋阴人 CT，掩护抢控中路' },

  // V5.7 Pure-Static CT A/Mid/B Expansion (Inferno A/Mid 4 + Mirage B/Mid/Con 4)
  'inferno-ct-smoke-topmid':        { title: '警家固定中路烟',  meta: 'CT 警家拱墙 · 原地跳投',   desc: '不挑身位封中路前段，拖延 T 控中与打 A' },
  'inferno-ct-flash-short-pit':     { title: '大坑反清 A1 闪',  meta: 'A 大坑石墙 · 原地左键',    desc: '零暴露纯左键全白 A1 与锅炉房推进 T' },
  'inferno-ct-molly-boiler-minipit':{ title: '小坑烧锅炉房火',  meta: 'A 小坑墙角 · 原地左键',    desc: '纯左键烧断锅炉房与 A1 出口，稳守 A 包' },
  'inferno-ct-flash-topmid-long':   { title: 'A 大反清中路闪',  meta: 'A 大门洞角 · 原地左键',    desc: 'A 大步枪/狙击纯左键高爆反抢中路核心闪' },
  'mirage-ct-smoke-bapts':          { title: '超市补 B 二楼烟', meta: 'B 超市窗口 · 原地左键',    desc: '安全位纯左键堵死 B 二楼窗口，拖延打 B' },
  'mirage-ct-molly-bapts':          { title: 'B 包烧二楼火',    meta: 'B 包木箱角 · 原地左键',    desc: '纯左键烧满 B 二楼走廊，阻断快打 Rush B' },
  'mirage-ct-flash-mid-bshort':     { title: 'B 小反清中路闪',  meta: 'B 小木箱后 · 原地左键',    desc: '零暴露纯左键帮拱门/VIP 反抢中路控图' },
  'mirage-ct-molly-underpass':      { title: '拱门烧下水道火',  meta: 'Jungle 墙角 · 原地左键',   desc: '纯左键烤退下水道摸拱门 T，稳守中路' },

  // V5.8 Pure-Static Nuke / Overpass / Cache Expansion (9 spots)
  'nuke-ct-smoke-trophy-ramp':      { title: '铁板封奖杯室烟',  meta: '铁板黄柱电箱 · 原地跳投',  desc: '站定跳投严密封死奖杯室进铁板通道，稳守铁板' },
  'nuke-ct-molly-silo-ctred':       { title: '红箱烧大罐火',    meta: '外场蓝墙角 · 原地跳投',    desc: '蓝墙掩体后烧满大罐顶部，逼退外场架枪 T' },
  'nuke-t-smoke-garage-outside':    { title: '外场固定车库烟',  meta: '黄垃圾箱柱 · 原地跳投',    desc: '不挑身位稳封 CT 车库大门，废掉外场大狙' },
  'nuke-t-molly-rafters-troof':     { title: '房顶烧 A 横梁火', meta: 'T 房顶通风罩 · 原地左键',  desc: '纯左键烧退 A 二楼横梁高位 CT，配合天窗闪打 A' },
  'cache-t-smoke-forklift-squeaky': { title: '铁门外封叉车烟',  meta: '铁门外蓝砖角 · 原地左键',  desc: '纯左键严密封死叉车与红箱缝，配 04 双烟打 A' },
  'cache-t-smoke-leftmid-garage':   { title: '车库封中路 Z 侧烟', meta: '车库正门框 · 原地左键',  desc: '免跳投纯左键封死 Z 字侧直架，安全控中路' },
  'overpass-t-smoke-bridge-water':  { title: '水下封 B 桥烟',   meta: '水下暗洞栅栏 · 原地左键',  desc: '纯左键封死 B 桥警家通道，配二楼烟成套打 B' },
  'overpass-ct-smoke-tramp-amain':  { title: 'A 中封喷泉坡烟',  meta: '排水栅墙角 · 原地跳投',    desc: '站定跳投封死喷泉坡道，阻断 T 抢控厕所与 A 大' },
  'overpass-ct-flash-tstairs-divider': { title: '厕所反清喷泉闪', meta: '厕所入口石柱 · 原地跳投', desc: '掩体后凌空高爆全白游乐场阶梯与喷泉前压 T' },

  // V5.9 Pure-Static Dust II CT B/Mid/Short Expansion (6 spots)
  'dust2-ct-smoke-tunnels-bplat':   { title: 'B 平台封深 B 洞烟', meta: 'B 平台铁桶角 · 原地跳投',  desc: '深封 B 洞通道拖延 Rush B，补齐 B 防守烟' },
  'dust2-ct-flash-bsite-ctmid':     { title: '警中回防 B 包闪',   meta: '警中斜坡墙角 · 原地左键',  desc: '纯左键凌空高爆全白 B 包点与车位，回防神器' },
  'dust2-ct-molly-backplat-bdoors': { title: 'B 门外烧后平台火',  meta: 'B 门外箱角 · 原地跳投',    desc: '零暴露烧满 B 包后平台与大箱死角，回防清点' },
  'dust2-ct-molly-catwalk-middoors':{ title: '中门烧 A 小火',     meta: 'CT 中门后角 · 原地跳投',   desc: '站定跳投烧满 A 小过道，截断 T 快提 A 小' },
  'dust2-ct-smoke-botmid-ctmid':    { title: '警中封中门外烟',    meta: '警中卡车木箱 · 原地左键',  desc: '纯左键零暴露封死中门外与 XBOX 前视野' },
  'dust2-ct-flash-short-short':     { title: 'A 小自助反清闪',    meta: 'A 小楼梯陶罐 · 原地左键',  desc: '纯左键凌空瞬爆全白 A 小推进 T，单守极稳' },

  // V6.0 Pure-Static Ancient & Anubis Priority S/A Expansion (9 spots)
  'ancient-ct-smoke-amain-bigbox':  { title: 'A 包封 A 大门烟',   meta: 'A 包大箱后角 · 原地左键',  desc: '纯左键零难度补封 A 大门入口，守 A 拖延必会' },
  'ancient-ct-molly-elbow-topmid':  { title: '红屋烧拐角火',      meta: '红屋前石墙角 · 原地跳投',  desc: '贴墙站定跳投烧满拐角入口，截断 T 开局抢中' },
  'ancient-ct-flash-donut-donut':   { title: '甜甜圈自助反清闪',  meta: '甜甜圈石柱角 · 原地左键',  desc: '纯左键出圈口瞬爆全白中路与圈口，单人反清极稳' },
  'ancient-t-flash-bsite-ruins':    { title: '遗迹箱进 B 高爆闪', meta: 'B 门外白布箱 · 原地跳投',  desc: '翻越 B 门高爆覆盖 B 包与一二柱，不白进门队友' },
  'anubis-ct-smoke-amain-asite':    { title: 'A 包橙布封 A 大烟', meta: 'A 包柱后橙布 · 原地左键',  desc: '躲在橙布后零暴露，纯左键严密封死 A 大门入口' },
  'anubis-ct-molly-amain-camera':   { title: '摄像头烧 A 大火',   meta: '摄像头石墙角 · 左右键跳投', desc: '零暴露烧满 A 大门口与小船石阶，阻断 A 大提速' },
  'anubis-ct-flash-asite-heaven':   { title: '天堂窗回防 A 包闪', meta: 'A 天堂彩绘柱 · 原地跳投',  desc: '穿窗高爆全白 A 包与爆头位，不白天堂队友' },
  'anubis-ct-smoke-bridge-mid':     { title: '中门木箱封中桥烟',  meta: '中门旁木箱角 · 原地左键',  desc: '纯左键秒封中桥截断抢中，中路步枪与狙击必会' },
  'anubis-ct-flash-blong-ct':       { title: '警家反清 B 外闪',   meta: '警家走廊墙边 · 原地跳投',  desc: '警家安全过墙高爆全白 B 外废墟与 B 长推进 T' },

  // V6.1 Pure-Static Nuke CT & Overpass CT Expansion (8 spots)
  'nuke-ct-smoke-silo-ctspawn':     { title: '警家封大罐顶烟',    meta: 'CT 警家黄线角 · 原地跳投', desc: '开局安全站定封死外场大罐顶，克制大狙与上顶 T' },
  'nuke-ct-he-silo-amain':          { title: '蓝房炸大罐雷',      meta: '蓝房 A 门外角 · 原地左键', desc: '纯左键零难度直炸外场大罐顶，配烧大罐火重创 T' },
  'nuke-ct-molly-dark-bramp':       { title: 'B 坡烧黑屋火',      meta: 'B 坡底蓝门角 · 原地左键',  desc: '与炸黑屋雷同点同瞄，零暴露清 B 包红箱/黑屋死角' },
  'nuke-ct-he-dark-bramp':          { title: 'B 坡炸黑屋雷',      meta: 'B 坡底蓝门角 · 原地左键',  desc: '与烧黑屋火完全同点同瞄，火雷连扔收割 B 包残血' },
  'nuke-ct-molly-squeaky-heaven':   { title: '三楼烧铁门口火',    meta: '三楼天堂墙角 · 原地左键',  desc: '纯左键烧满铁门出口逼退强冲与快下管，稳守 A 点' },
  'overpass-ct-smoke-watertunnel-ctspawn': { title: '警家封短管口烟', meta: '警家 A 垃圾箱 · 原地跳投', desc: '警家开局零风险跳投封死水下短管入口，防控水夹 B' },
  'overpass-ct-molly-water-bentry': { title: '工地烧水下火',      meta: 'B 工地入口角 · 原地左键',  desc: '掩体后纯左键烧满水下与短管口，阻断 T 提速抢水' },
  'overpass-ct-flash-botcon-construction': { title: '工地反清连接闪', meta: '工地黄牌门柱 · 原地左键', desc: '零暴露纯左键瞬爆白满连接底部，掩护强反连接' },

  // V6.2 Pure-Static Cache / Mirage / Inferno Expansion (9 spots)
  'cache-ct-smoke-garage-highway':  { title: '白箱封车库烟',      meta: '白箱绿砖墙边 · 原地左键',  desc: '不挑身位纯左键补封中路车库口，稳控中路视野' },
  'cache-ct-molly-adefault-truck':  { title: '卡车烧 A 默认火',   meta: 'CT 卡车车头旁 · 原地左键', desc: '零暴露纯左键拖延 A 包默认下包，配卡车雷连用' },
  'cache-ct-molly-bheaven-ct':      { title: '警家烧 B 二楼火',   meta: 'CT 警家 07 墙角 · 原地跳投', desc: '回防 B 点前穿窗烧满 B 二楼高位，稳拿回防视野' },
  'mirage-ct-smoke-catwalk-bshort': { title: 'B 小封猫道烟',      meta: 'B 小后木门框 · 原地左键',  desc: '纯左键零暴露封断猫道上 B 小路线，单守 B 小极稳' },
  'mirage-ct-molly-tetris-triple':  { title: '三箱烧方块火',      meta: 'A 包三箱后角 · 原地左键',  desc: '三箱掩体后纯左键烧退俄罗斯方块架枪，打断 A1 推进' },
  'mirage-t-molly-market-bdefault': { title: 'B 包烧超市门火',    meta: 'B 包默认箱角 · 左右键跳投', desc: '下包后零暴露烧满超市门内通道，阻断 CT 超市回防' },
  'inferno-t-molly-coffins-halfwall': { title: '半墙烧 B 棺材火', meta: '香蕉道半墙角 · 原地跳投',  desc: '打 B 核心清点火，烧满棺材平台与后角逼出大狙' },
  'inferno-ct-molly-car-oranges':   { title: '一二箱烧车位火',    meta: 'B 包喷泉长椅 · 原地左键',  desc: '纯左键零暴露烧满香蕉道车位死角，克制 T 抢车位' },
  'inferno-ct-smoke-bentrance-moto':{ title: '马棚跨图封 B 口烟', meta: 'A 点马棚门柱 · 原地跳投',  desc: 'A 点队友远程跨图帮 B 包续烟，单排保 B 拖延神技' },

  // V6.3 Pure-Static Overpass T Expansion (3 spots)
  'overpass-t-flash-along-playground': { title: '游乐场抢 A 大闪', meta: '游乐场涂鸦板 · 原地跳投',  desc: '掩体后过墙高爆全白 A 大大狙与架枪，抢 A 大必会' },
  'overpass-t-molly-pit-water':     { title: '水下烧 B 毒坑火',   meta: '水下拱门墙角 · 原地左键',  desc: '纯左键零暴露烧出 B 包毒坑与柱后死角，配油桶火打 B' },
  'overpass-t-molly-adefault-divider': { title: '厕所烧 A 默认火', meta: '厕所台阶墙角 · 原地跳投',  desc: '掩体后原地跳投清掉 A 包默认与掩体后 CT，稳破 A' },

  // V6.4 Pure-Static Cache CT / Ancient T / Inferno T / Nuke T Expansion (6 spots)
  'cache-ct-flash-amain-quad':      { title: 'Quad 反清 A 厅闪',  meta: 'A 包绿窗墙角 · 原地跳投',  desc: '掩体后高爆弹进 A 厅全白进攻 T，补强死城 CT 闪光' },
  'cache-ct-smoke-amain-ct':        { title: '警家回防 A 厅烟',   meta: '警家铁门墙角 · 原地跳投',  desc: '回防安全位远程封严 A 厅出口，隔绝断后与架包枪线' },
  'ancient-t-molly-wood-bdoor':     { title: 'B 门烧木板死角火',  meta: 'B 门外石墙角 · 原地左键',  desc: '纯左键零暴露逼出 B 包标志牌前木板与柱前近点 CT' },
  'ancient-t-flash-mid-tspawn':     { title: '匪家抢中支援闪',    meta: '匪家石墙边缘 · 原地跳投',  desc: '开局第一时间中路高爆全白红屋与拐角，不白抢中队友' },
  'inferno-t-smoke-library-altmid': { title: '侧道封 A 书房烟',   meta: '侧道蓝牌墙角 · 原地跳投',  desc: '打 A 配合马棚/链接烟封死书房大狙与回防门洞' },
  'nuke-t-flash-hut-lobby':         { title: '大厅出黄房进 A 闪', meta: '大厅黄柱墙角 · 原地左键',  desc: '纯左键反弹飞出黄房门全白包点与横梁，单排进 A 极稳' },

  // V6.5 Pure-Static Anubis T A-Site & Overpass CT Water/Con HE Expansion (4 spots)
  'anubis-t-molly-plat-amain':      { title: 'A 大烧 A 平台火',   meta: 'A 大红砖墙角 · 原地左键',  desc: '纯左键零暴露烧满 A 包高台与阶梯口，配小船闪打 A' },
  'anubis-t-molly-asite-water':     { title: '水下烧 A 包点火',   meta: '水下木桶顶 · 原地跳投',    desc: '水下安全位远程烤清 A 包主掩体，配水下双烟成套打 A' },
  'overpass-ct-he-condoor':         { title: '涂鸦柱炸连接门雷',  meta: 'B 桥涂鸦柱角 · 原地左键',  desc: '纯左键越墙破开水下连接木门并重创下水摸门 T' },
  'overpass-ct-he-water':           { title: '短管外炸水下雷',    meta: 'B 包短管外角 · 原地左键',  desc: '安全位纯左键消耗抢水下与工地口的进攻 T' },

  // V6.6 Pure-Static S-Tier Ancient CT & Dust II CT Expansion (2 spots)
  'ancient-ct-smoke-bramp-ctspawn': { title: '警家固定 B 坡烟',   meta: 'CT 警家墙角 · 原地跳投',   desc: '不挑身位稳封 B 坡阶梯口，开局支援或中期补烟拖延' },
  'dust2-ct-molly-platbox-bdoors':  { title: 'B 门烧大箱回防火',  meta: 'B 门外白墙角 · 左右键跳投', desc: '零暴露烧清 B 包大箱与默认下包位，强力辅助回防 B' },

  // V6.7 Pure-Static Nuke T / Mirage CT / Cache T Expansion (5 spots)
  'nuke-t-smoke-amain-troof':       { title: '房顶封 A 正门烟',   meta: 'T 房顶风管角 · 左右键跳投', desc: '先破天窗玻璃封死 A 正门/蓝房口，打 A 爆弹必会' },
  'nuke-t-smoke-heaven-silo':       { title: '大罐封三楼天堂烟',  meta: '外场大罐支架 · 原地左键',  desc: '先破天窗纯左键免跳投封三楼天堂，配合外场夹 A' },
  'mirage-ct-flash-midwin-jungle':  { title: '拱门辅助 VIP 中路闪', meta: 'Jungle 木架角 · 原地左键', desc: '纯左键弹出 VIP 窗全白中路与猫道，不白 VIP 狙击' },
  'mirage-ct-flash-tetris-underbalc': { title: '阳台下反清 A1 闪', meta: '阳台下木梯角 · 原地跳投', desc: 'A 主守无暴露凌空高爆全白 A1 与俄罗斯方块出点' },
  'cache-t-molly-backsite-sunroom': { title: '太阳房烧 B 后点火', meta: '太阳房窗角 · 原地左键',    desc: '纯左键清逼 B 包后点老六位，配树位烟与二楼烟进 B' },

  // V6.8 Pure-Static Nuke CT / Overpass T / Inferno T / Anubis CT Expansion (6 spots)
  'nuke-ct-molly-asite-heaven':     { title: '三楼烧 A 默认火',   meta: '三楼灭火器角 · 原地左键',  desc: '三楼零暴露纯左键烧满双大罐间默认下包位，稳断下包' },
  'nuke-ct-flash-asite-ctspawn':    { title: '警家回防 A 包闪',   meta: '警家警示牌 · 原地左键',    desc: '三楼门打开时纯左键穿窗高爆全白 A 包点，强力辅助回防' },
  'overpass-t-smoke-truck-divider': { title: '厕所封 A 车头烟',   meta: '分岔长椅角 · 原地左键',    desc: '免跳投纯左键封满 A 包卡车车头，切断银行与垃圾箱协防' },
  'overpass-t-flash-water-alley':   { title: '暗巷高爆抢水闪',    meta: '暗巷黄警示牌 · 原地左键',  desc: '纯左键越墙高爆全白水下与短管架枪 CT，掩护安全抢水' },
  'inferno-t-smoke-pit-altmid':     { title: '侧道封 A 大坑烟',   meta: '侧道扫帚花盆角 · 原地跳投', desc: '封死小镇最难清的 A 大坑守位，配二楼阳台闪轻松破 A' },
  'anubis-ct-smoke-bmain-ctspawn':  { title: '警家封 B 主门烟',   meta: 'CT 警家石墙角 · 原地跳投', desc: '警家零暴露开局或轮换远程封严 B 主门入口，防快提打 B' },

  // V6.9 Pure-Static Ancient / Anubis / Dust II / Mirage / Inferno Expansion (6 spots — 300+ sheets!)
  'ancient-t-smoke-temple-outa':    { title: 'A 外大殿烟',       meta: 'A 外矮草墙 · 原地跳投',    desc: '补齐打 A 三烟最后一块，严密封死大殿狙击与回防通道' },
  'anubis-t-flash-bsite-ruins':     { title: '废墟进 B 高爆闪',  meta: 'B 外铁栏门 · 原地左键',    desc: '纯左键越柱凌空高爆全白 B 柱、后点与神庙口架枪 CT' },
  'dust2-t-flash-pit-longdoors':    { title: 'A 门内闪大坑',     meta: 'A 门内白墙角 · 原地左键',  desc: '门内零暴露纯左键直出 A 门全白大坑与蓝箱，助队友拉出' },
  'mirage-t-flash-con-topmid':      { title: '货车闪拱门',       meta: '中路货车角 · 原地左键',    desc: '货车掩体后零暴露纯左键直飞拱门，压制拱门 CT 控中夹 A' },
  'inferno-ct-flash-bentrance-ct':  { title: '警家反清 B 口闪',  meta: '警家小窗墙角 · 原地左键',  desc: '警家零暴露越墙高爆全白香蕉道进 B 包口，保 B 拖延极稳' },
  'inferno-ct-molly-minipit-short': { title: 'A 小烧小坑火',     meta: 'A 小墙角花盆 · 原地跳投',  desc: '烧满小坑掩体与阳台下方死角，阻断 A1 推进或辅助回防' },

  // V7.0 Pure-Static Ancient / Overpass / Inferno / Nuke / Mirage Expansion (6 spots — 310 sheets!)
  'ancient-t-molly-longalley-cat':  { title: 'B 坡烧 B 长小巷火', meta: 'B 坡石门角 · 原地跳投',    desc: '进 B 零暴露逼出藏在 B 长小巷的 CT，配柱子火清死点' },
  'overpass-t-smoke-barrels-water': { title: '水下封 B 油桶烟',  meta: '水下 B 牌墙角 · 原地左键', desc: '免跳投纯左键封死油桶与 B 包右侧交叉火力，安全进 B 下包' },
  'inferno-t-smoke-boiler-altmid':  { title: '侧道封锅炉房烟',   meta: '侧道红墙铁窗 · 原地左键',  desc: '侧道零暴露纯左键隔断锅炉房与 A1 视野，掩护上二楼或控中' },
  'nuke-t-molly-tred-undersilo':    { title: '外场烧红箱后火',   meta: '外场铁网夹缝 · 原地跳投',  desc: '外场零暴露烧出贴红箱蹲守的 CT，安全铺烟下秘道' },
  'nuke-t-molly-hutroof-silo':      { title: '大罐烧黄房顶火',   meta: '外场大罐顶 · 原地左键',    desc: '免跳投纯左键清掉架黄房顶的 CT 步枪/大狙，辅助夹击 A 包' },
  'mirage-ct-smoke-bapts-trash':    { title: '白车补 B 二楼烟',  meta: '白车垃圾桶角 · 原地左键',  desc: 'B 主守原地纯左键快速补封 B 二楼，无需撤回超市拖延节奏' },

  // V7.1 Pure-Static Anubis CT / Dust II CT / Cache T Expansion (6 spots — 316 sheets!)
  'anubis-ct-smoke-bridge-ctspawn': { title: '警家封中桥烟',     meta: '警家水岸角 · 原地跳投',    desc: '开局零暴露远程封死中桥视野，辅助中路步枪/狙击稳控' },
  'anubis-ct-smoke-canals-ctspawn': { title: '警家封运河水下烟', meta: '警家水岸角 · 原地跳投',    desc: '与中桥烟同墙角，开局封断水下运河推进与连接夹击节奏' },
  'dust2-ct-flash-longdoors-corner':{ title: '拐角反清 A 门闪',  meta: 'A 大拐角 · 原地左键',      desc: '纯左键越墙瞬爆全白刚出 A 门的 T，助 A 大队友反刷' },
  'cache-t-smoke-nbk-outamain':     { title: 'A 外封 NBK 烟',    meta: 'A 厅外铁桶角 · 原地跳投',  desc: '安全卡桶封死 A 包左侧 NBK 与铁网角火力，配叉车烟稳进 A' },
  'cache-t-molly-newbox-sunroom':   { title: '太阳房烧 B 三箱火',meta: '太阳房窗台角 · 原地跳投',  desc: '零暴露逼出藏在 B 包三箱后的主守，配爆头火清全包' },
  'cache-t-smoke-rightmid-garage':  { title: '车库封中路右侧烟', meta: '车库红砖门框 · 原地左键',  desc: '免跳投纯左键封断白箱与右侧中路直架，掩护控中进 Z 字' },

  // V7.2 Pure-Left-Click Milestone Expansion (7 spots — 300 utilities / 323 sheets!)
  'mirage-ct-molly-firebox-stairs': { title: '跳台烧火箱防下包火', meta: '跳台拱洞木板 · 原地左键', desc: '免跳投零暴露烧满火箱与三箱死角，稳断下包或辅助回防' },
  'mirage-t-smoke-juncon-underpass':{ title: '下水道封拱门烟',   meta: '下水道石墙角 · 原地左键',  desc: '免跳投零暴露隔断拱门与 Jungle，单摸夹 A 或转 B 极稳' },
  'overpass-t-smoke-dumpster-divider':{ title: '长椅封 A 垃圾箱烟', meta: '分岔绿长椅 · 原地左键',  desc: '与车头烟同长椅免跳投纯左键封死垃圾箱与银行协防' },
  'nuke-t-smoke-garage-undersilo':  { title: '大罐下纯左键车库烟', meta: '外场铁网黄牌 · 原地左键', desc: '免跳投纯左键封死外场车库大狙直架，零暴露控外场' },
  'nuke-t-smoke-ctred-undersilo':   { title: '大罐下红箱过点烟', meta: '外场大罐黄线 · 原地左键',  desc: '免跳投纯左键单烟隔断三楼与正门直架，配红箱火下秘道' },
  'dust2-t-smoke-xbox-lowertun':    { title: '下 B 洞补 XBOX 烟', meta: '下 B 洞 14 号箱 · 原地左键', desc: '下 B 洞零暴露纯左键补封 XBOX，免跳投安全上 A 小' },
  'dust2-t-smoke-bdoors-uppertun':  { title: '上 B 洞穿天窗 B 门烟', meta: '上 B 洞小铁箱 · 原地左键', desc: 'B 洞内零暴露纯左键穿天窗封死 B 门，配天窗闪提速 B' },

  // V7.3 Cache CT B-Defense (4 pure-left-click spots -> ALL 16/16 map×side >= 15!) & Inferno T (2 spots) — 306 utilities / 329 sheets
  'cache-ct-smoke-bmain-headshot':  { title: '爆头位封 B 厅烟',   meta: 'B 爆头位墙角 · 原地左键',  desc: '零暴露纯左键直接补封 B 厅主口，单守 B 包拖延推进必会' },
  'cache-ct-molly-bmain-default':   { title: 'B 默认烧 B 厅防 Rush 火', meta: 'B 默认木箱后 · 原地左键', desc: '掩体后纯左键弹墙烧满 B 厅出口，零暴露稳断快 Rush' },
  'cache-ct-flash-bmain-rafters':   { title: 'B 二楼反清 B 厅闪', meta: 'B 二楼绿门角 · 原地左键',  desc: '二楼安全位纯左键弹地进 B 厅瞬爆，与炸 B 厅雷同点同瞄' },
  'cache-ct-he-bhalls-rafters':     { title: 'B 二楼炸 B 厅雷',   meta: 'B 二楼绿门角 · 原地左键',  desc: '与二楼反清闪同站位同瞄点，听见脚步纯左键高伤炸 B 厅' },
  'inferno-t-smoke-arches-altmid':  { title: '侧道封拱门链接烟',  meta: '侧道红门花盆角 · 原地跳投', desc: '侧道零暴露原地跳投封死 A 链接拱门，配马棚/书房烟稳夹 A' },
  'inferno-t-molly-dark-sandbags':  { title: '香蕉道烧 B 暗角火', meta: '香蕉道红棚角 · 原地跳投',  desc: '安全位原地跳投烧空 B 包暗角死点，进 B 不吃背身偷人' },

  // V7.4 Nuke CT (15->17) & Overpass CT/T (15->17 / 17->18) — ALL 8 maps >= 35 & ALL 16/16 sides >= 17! (311 utils / 334 sheets)
  'nuke-ct-smoke-squeaky-ctvent':       { title: 'A 点管道封铁门烟',  meta: 'A 点管道铁箱 · 原地左键',  desc: 'A 包掩体后零暴露纯左键补封铁门，免跳投稳拖 A 区节奏' },
  'nuke-ct-molly-topmain-ctred':        { title: '红箱烧蓝房顶火',    meta: '外场红箱墙角 · 原地跳投',  desc: '外场零暴露烧满 A 正门蓝房顶，逼退架枪并打断爆弹配合' },
  'overpass-ct-flash-connector-graffiti':{ title: '涂鸦反清连接闪',   meta: 'B 桥涂鸦木门 · 原地左键',  desc: '零暴露纯左键弹墙进连接楼梯，全白摸连接与转 A 土匪' },
  'overpass-ct-smoke-monster-bank':     { title: '银行远程怪物洞烟',  meta: 'A 银行后墙角 · 原地跳投',  desc: 'A 主守无需转点跨图续封 B 怪物洞口，极强保 B 拖延' },
  'overpass-t-flash-uppertoilet-long':  { title: 'A 长闪上厕所',      meta: 'A 长石阶弯道 · 原地左键',  desc: 'A 长掩体后纯左键高抛飞进上厕所，配合中路抢厕所必会' },

  // V8.0 High-Elo Premier Pure-Static Expansion across ALL 8 Maps (12 spots — 323 utilities / 346 sheets!)
  'ancient-t-flash-asite-amain':        { title: 'A 厅进 A 包高爆闪',  meta: 'A 厅烛台角 · 蹲下左键',    desc: '填补遗迹 T 攻 A 高爆闪盲区，蹲角零暴露白死 A 包直架' },
  'ancient-t-molly-cave-cheetah':       { title: 'B 坡烧黑屋火',       meta: 'B 坡石墙角 · 原地左键',    desc: '纯左键零跳投烧空黑屋深处，配合控中或夹 B 安全清近点' },
  'dust2-ct-molly-car-bdoors':          { title: 'B 门烧白车回防火',   meta: 'B 门外小窗 · 原地左键',    desc: '回防 B 点前零暴露纯左键烤出白车死角，配大箱火清点极稳' },
  'anubis-t-molly-middoors-bridge':     { title: '中桥烧中门火',       meta: '中桥石栏角 · 原地左键',    desc: '不露中门狙线纯左键烤退中门近架 CT，稳拿中路控制权' },
  'mirage-t-smoke-catwalk-topmid':      { title: '货车封 B 小猫道烟',  meta: '中路货车箱后 · 原地左键',  desc: '中路夹 A 头号刚需烟，高容错纯左键隔断 B 小协防枪线' },
  'mirage-t-smoke-jungle-aramp':        { title: 'A1 外单封 Jungle 烟',meta: 'A1 外木窗门 · 原地跳投',   desc: '独立单封 Jungle 与跳台下通道，搭配跳台烟与警家烟齐爆 A' },
  'inferno-t-flash-bsite-banana':       { title: '香蕉道进 B 高爆闪',  meta: '香蕉道铁栅角 · 原地跳投',  desc: '补齐打 B 核心进点高爆闪，翻墙全白棺材、一二箱与包点直架' },
  'inferno-ct-smoke-bentrance-coffins': { title: '棺材补 B 口烟',      meta: '棺材后双木门 · 原地跳投',  desc: 'B 点主守零暴露续封香蕉道 B 入口，稳拖 T 二波爆弹节奏' },
  'inferno-ct-flash-banana-pillar':     { title: 'B 包石柱反清香蕉道闪', meta: 'B 包喷泉石柱 · 原地左键', desc: 'B 点单守无需退警家，纯左键越墙高爆全白推香蕉道 T' },
  'nuke-t-flash-outside-silo':          { title: '大罐反清外场高爆闪', meta: '外场大罐顶 · 原地左键',    desc: '填补核子 T 外场闪盲区，纯左键全白红箱、车库与正门大狙' },
  'cache-t-flash-mid-garage':           { title: '车库抢中路高爆闪',   meta: '车库绿铁门框 · 原地左键',  desc: '填补死城 T 中路闪盲区，纯左键不白队友清白箱与连接直架' },
  'overpass-t-molly-graffiti-water':    { title: '水下烧涂鸦桥火',     meta: '水下混凝土管口 · 原地左键', desc: '纯左键清掉 B 桥涂鸦死角与短管协防，掩护水下安全推进夹 B' }
};

const ZONE_AREA_MAP = {
  'A区': ['A'], 'A点': ['A'], 'A大': ['A'], 'A小': ['A'], '二楼': ['A'], '三楼': ['A'], '铁门': ['A'],
  '中路': ['Mid'], 'VIP': ['Mid'], '下水道': ['Mid'], '侧道': ['Mid'], '外场': ['Mid'], '厕所': ['Mid'],
  'B区': ['B'], 'B坡': ['B'], '黑屋': ['B'], 'B洞': ['B'], 'B外': ['B'], '香蕉道': ['B'], '铁板': ['B'], 'B厅': ['B'], '怪物洞': ['B'],
  '甜甜圈': ['A', 'Mid'], '拱门': ['A', 'Mid'], '水下': ['Mid', 'B'], 'B小': ['Mid', 'B'], '管道': ['A', 'B']
};

const TYPE_PIN = {
  'insta-smoke': '快',
  'smoke': '烟',
  'flash': '闪',
  'molotov': '火',
  'he': '雷'
};

