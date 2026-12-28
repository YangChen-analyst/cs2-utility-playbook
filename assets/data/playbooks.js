// CS2 天梯手册 · 全 8 图战术 / 打法 / 思考题静态数据（assets/data/playbooks.js）
// 使用传统 <script src> 加载，保持 file:// 双击离线与 GitHub Pages 零构建一致体验。

// Ancient (远古遗迹): 17 tactics (2 pistol + 6 force + 9 full) + 20 playstyles + 10 quizzes
const ANCIENT_TACTICS = [
  {
    "id": "anc-tac-t-mid-default",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "红屋烟 + 中路闪抢中默认",
    "subtitle": "2-1-2 控中主轴 · 拿中后灵活转 A 或黑屋",
    "players": "单排可呼 / 双排最稳",
    "timing": "长枪局开局（1:55–1:20）",
    "callout": "「我封红屋+闪中，先控中路看对面给不给道具，再决定打黑屋还是夹 A！」",
    "summary": "远古遗迹 T 方最高胜率开局默认。核心是用红屋烟隔绝中路狙/步枪视野，配合拐角雷与中路闪把红屋前和甜甜圈 CT 赶回去，稳稳拿下中路田字枢纽。",
    "roles": [
      {
        "badge": "1",
        "name": "中路主力",
        "task": "丢红屋快烟/固定烟，贴拐角跟闪清中路近点，控下后架甜甜圈/红屋。"
      },
      {
        "badge": "2",
        "name": "中路补枪/道具手",
        "task": "给拐角中路消耗雷与高爆中路闪，帮 1 号位清凹槽与红屋口，负责补枪。"
      },
      {
        "badge": "3",
        "name": "黑屋/B 坡默认",
        "task": "听 B 门与蓝布道具声，防 CT 前压黑屋，随时准备接应中路转黑。"
      },
      {
        "badge": "4",
        "name": "A 外架前压",
        "task": "静步卡 A 台阶防 CT A 大前压，保留 A 警家烟准备中期转打或夹 A。"
      },
      {
        "badge": "5",
        "name": "自由人/补位",
        "task": "视中路交火情况，1:15 前向优势侧靠拢形成 3-2 联动。"
      }
    ],
    "steps": [
      "【1:52 准备】1/2 号位出匪家，1 号位直扔红屋快烟（身位差则停石柱角扔红屋固定点烟），2 号位同步去拐角备雷。",
      "【1:44 压制】红屋烟刚落时，2 号位拐角扔中路消耗雷炸红屋前压 CT，随后补一颗中路自助/控图闪。",
      "【1:38 拿控】1/2 号位借闪双拉清中路凹槽与甜甜圈下口，确认无近点 CT 后一人直架红屋、一人盯甜甜圈。",
      "【1:20 决策】若 B 侧未交重道具则补黑屋烟转黑屋夹 B；若发现 CT 重 B 仅 1 人守 A，立即配合 A 外队友进甜甜圈夹 A。"
    ],
    "fallback": "若 CT 开局扔拐角快烟+炸红屋烟反打中路：切勿干拉混烟，立刻退回拐角后等烟散，或让 B/A 边路直接抓 CT 中路投入过多人手的空虚侧提速。",
    "utilities": [
      "ancient-red-room",
      "ancient-redroom-tspawn-t",
      "ancient-he-topmid-elbow-t",
      "ancient-mid-flashes-t",
      "ancient-t-flash-mid-tspawn",
      "ancient-donut-smokes-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              485,
              840
            ],
            [
              405,
              700
            ],
            [
              385,
              595
            ],
            [
              455,
              510
            ],
            [
              490,
              455
            ]
          ],
          "color": "t",
          "label": "主抢中"
        },
        {
          "pts": [
            [
              510,
              835
            ],
            [
              435,
              695
            ],
            [
              405,
              585
            ],
            [
              495,
              530
            ]
          ],
          "color": "t2",
          "label": "补枪"
        },
        {
          "pts": [
            [
              540,
              810
            ],
            [
              685,
              735
            ],
            [
              745,
              635
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "B坡牵制"
        },
        {
          "pts": [
            [
              445,
              805
            ],
            [
              315,
              695
            ],
            [
              225,
              600
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "A外卡压"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 492,
          "y": 387,
          "label": "红屋烟"
        },
        {
          "type": "he",
          "x": 486,
          "y": 445,
          "label": "中路雷"
        },
        {
          "type": "flash",
          "x": 486,
          "y": 496,
          "label": "中路闪"
        }
      ],
      "markers": [
        {
          "x": 452,
          "y": 525,
          "text": "1",
          "side": "t"
        },
        {
          "x": 392,
          "y": 588,
          "text": "2",
          "side": "t"
        },
        {
          "x": 745,
          "y": 640,
          "text": "3",
          "side": "t"
        },
        {
          "x": 225,
          "y": 600,
          "text": "4",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai 组合：红屋烟 + 中路闪抢中",
        "url": "https://nades.ai/ancient/combos/mid-take-red-room-smoke-mid-flash"
      },
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ],
    "adaptationNote": "参考 nades.ai 红屋烟+中路闪职业组合与 B 站战术纸默认思路，按天梯单双排拆分为低沟通 2 人中路启动流程（练习假设：至少 1 人会红屋烟、1 人补雷/闪）。"
  },
  {
    "id": "anc-tac-t-cave-b-split",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "控中转黑屋 3-2 夹 B",
    "subtitle": "中路+黑屋 3 人切入 · B 坡双烟同步合围",
    "players": "双排最稳 / 三排+极强",
    "timing": "长枪局中期（1:25–0:45）",
    "callout": "「中路拿下了，B 坡给 B 小+B 长烟，我们三个清黑屋同步夹 B！」",
    "summary": "远古遗迹 T 方最难防守的立体夹击。拿中路后先封红屋断回防，黑屋与 B 坡双线同拍进入 B 包点，直接让 B 柱子与 B 小 CT 顾此失彼。",
    "roles": [
      {
        "badge": "1",
        "name": "黑屋突破手",
        "task": "拿中路后贴黑屋口，吃黑屋闪清黑屋拐角与小台，直压 B 小出口。"
      },
      {
        "badge": "2",
        "name": "黑屋补枪/闪光手",
        "task": "给黑屋清点闪，紧跟 1 号位补枪并防红屋/中路绕后。"
      },
      {
        "badge": "3",
        "name": "中路断后/二进黑",
        "task": "补封红屋烟或中路甜甜圈烟防回防，随后跟进黑屋压包点或架中断后。"
      },
      {
        "badge": "4",
        "name": "B 坡主爆弹手",
        "task": "B 门贴墙扔 B 小烟 + B 柱子清点火，与黑屋队友喊倒数同步上坡。"
      },
      {
        "badge": "5",
        "name": "B 外补烟/包匪",
        "task": "B 外墙角跳投 B 长烟，跟 4 号位出 B 坡清近角下默认/黑屋包。"
      }
    ],
    "steps": [
      "【1:35 控中】先用红屋固定烟稳住中路，确认 CT 未重兵反清中路，保留黑屋闪与 B 坡双烟。",
      "【1:10 拿黑屋】中路 1/2 号位配合黑屋闪清掉黑屋近角与拐角，同时 B 坡 4/5 号位贴 B 门与 B 外墙角站位。",
      "【0:58 双线爆弹】B 坡同步投出 B 小烟 + B 长烟 + B 柱子火；黑屋队友在烟雾落地前 1 秒出黑屋抢 B 包短道。",
      "【0:45 下包残局】优先清完柱子与包点近角，下朝黑屋/B 小包，留 1 人卡黑屋口、1 人卡 B 坡蓝布防回防。"
    ],
    "fallback": "若抢黑屋时遭遇 CT 强反清掉人，或 B 坡被 CT 补烟+燃烧弹完全堵死：立刻停攻，利用已控下的中路直接经甜甜圈或匪家转打空虚的 A 点。",
    "utilities": [
      "ancient-redroom-tspawn-t",
      "ancient-jaguar-smokes-t",
      "ancient-cave-flashes-t",
      "ancient-b-short-smoke-t",
      "ancient-b-long-smoke-t",
      "ancient-pillar-molotovs-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              470,
              520
            ],
            [
              585,
              545
            ],
            [
              665,
              515
            ],
            [
              695,
              435
            ],
            [
              745,
              415
            ]
          ],
          "color": "t",
          "label": "黑屋主攻"
        },
        {
          "pts": [
            [
              760,
              670
            ],
            [
              805,
              605
            ],
            [
              795,
              525
            ],
            [
              780,
              445
            ]
          ],
          "color": "t2",
          "label": "B坡同步"
        },
        {
          "pts": [
            [
              430,
              570
            ],
            [
              485,
              480
            ],
            [
              575,
              540
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "断后补进"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 722,
          "y": 322,
          "label": "B小烟"
        },
        {
          "type": "smoke",
          "x": 855,
          "y": 322,
          "label": "B长烟"
        },
        {
          "type": "molotov",
          "x": 732,
          "y": 353,
          "label": "柱子火"
        },
        {
          "type": "flash",
          "x": 650,
          "y": 476,
          "label": "黑屋闪"
        },
        {
          "type": "smoke",
          "x": 492,
          "y": 387,
          "label": "红屋烟"
        }
      ],
      "markers": [
        {
          "x": 645,
          "y": 525,
          "text": "1",
          "side": "t"
        },
        {
          "x": 585,
          "y": 550,
          "text": "2",
          "side": "t"
        },
        {
          "x": 475,
          "y": 495,
          "text": "3",
          "side": "t"
        },
        {
          "x": 800,
          "y": 585,
          "text": "4",
          "side": "t"
        },
        {
          "x": 770,
          "y": 655,
          "text": "5",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ],
    "adaptationNote": "基于 B 站战术纸田字中路联动原理做的天梯双排改编：双排一人控中黑、一人 B 坡给核心烟即可带动路人同步。"
  },
  {
    "id": "anc-tac-t-donut-a-split",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "甜甜圈 + A 大 3-2 夹 A",
    "subtitle": "中路封红屋/黑屋断协防 · 破甜甜圈配合 A 大合围",
    "players": "双排可打 / 三排更佳",
    "timing": "长枪局中期（1:20–0:45）",
    "callout": "「封红屋和黑屋，两个跟我压甜甜圈，A 大给警家烟同步出大殿！」",
    "summary": "当 CT 习惯重兵守 B 坡与黑屋、仅放 1 人守 A 时，中路切甜甜圈配合 A 大出警家烟是最高效的破点打法。",
    "roles": [
      {
        "badge": "1",
        "name": "甜甜圈破点手",
        "task": "红屋烟落后直接压中路，配合闪光清甜甜圈下口，直插 A 包后点。"
      },
      {
        "badge": "2",
        "name": "中路支援/补烟",
        "task": "封红屋或黑屋烟隔断 B 侧协防，给中路闪帮 1 号位破甜甜圈并补枪。"
      },
      {
        "badge": "3",
        "name": "A 大破点/大殿",
        "task": "等 A 警家烟落地后立刻出 A 大，优先清大殿口与包点死角。"
      },
      {
        "badge": "4",
        "name": "A 台阶爆弹手",
        "task": "T 台阶原地跳投 A 警家烟，跟 3 号位补枪下包。"
      },
      {
        "badge": "5",
        "name": "B 外/中路断后",
        "task": "在 B 坡给少量骚扰声音牵制 CT，或卡黑屋口断 B 区快回防。"
      }
    ],
    "steps": [
      "【1:38 隔离中路】T 出生点/中路交红屋烟 + 黑屋烟，把 CT 协防锁在红屋后与黑屋里。",
      "【1:22 压甜甜圈】1/2 号位借中路闪压进甜甜圈下口，逼退甜甜圈狙击或步枪，抢占甜甜圈中段。",
      "【1:08 同步进 A】A 侧 4 号位在 T 台阶扔出 A 警家烟，3/4 号位出 A 大贴墙清包点与大殿，与甜甜圈 1/2 号位同时交火。",
      "【0:50 落位守包】下 A 默认/大殿包，1 人守甜甜圈口、1 人卡 A 大/大殿交叉，警家回防会被完全架死。"
    ],
    "fallback": "若甜甜圈遇到双人重防或狙击架死掉人：中路切勿硬挤甜甜圈小口，直接封甜甜圈烟后顺着黑屋转 B，此时 B 区大概率空虚。",
    "utilities": [
      "ancient-red-room",
      "ancient-jaguar-smokes-t",
      "ancient-mid-flashes-t",
      "ancient-a-ct-smoke-t",
      "ancient-a-donut-smoke-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              480,
              530
            ],
            [
              410,
              465
            ],
            [
              315,
              430
            ],
            [
              315,
              355
            ],
            [
              310,
              285
            ]
          ],
          "color": "t",
          "label": "甜甜圈切入"
        },
        {
          "pts": [
            [
              245,
              620
            ],
            [
              185,
              480
            ],
            [
              215,
              360
            ],
            [
              275,
              295
            ]
          ],
          "color": "t2",
          "label": "A大同步"
        },
        {
          "pts": [
            [
              215,
              360
            ],
            [
              195,
              255
            ]
          ],
          "color": "t2",
          "dashed": true,
          "label": "清大殿"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 374,
          "y": 246,
          "label": "A警家烟"
        },
        {
          "type": "smoke",
          "x": 492,
          "y": 387,
          "label": "红屋烟"
        },
        {
          "type": "smoke",
          "x": 614,
          "y": 553,
          "label": "黑屋烟"
        },
        {
          "type": "flash",
          "x": 486,
          "y": 496,
          "label": "中路闪"
        }
      ],
      "markers": [
        {
          "x": 395,
          "y": 465,
          "text": "1",
          "side": "t"
        },
        {
          "x": 465,
          "y": 515,
          "text": "2",
          "side": "t"
        },
        {
          "x": 200,
          "y": 430,
          "text": "3",
          "side": "t"
        },
        {
          "x": 225,
          "y": 585,
          "text": "4",
          "side": "t"
        },
        {
          "x": 680,
          "y": 670,
          "text": "5",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ],
    "adaptationNote": "天梯常规夹 A 节奏（练习假设：A 侧只需稳定扔出 1 颗 A 警家烟即可与甜甜圈形成 2 向夹击，无需复杂 3 烟同步）。"
  },
  {
    "id": "anc-tac-t-b-fast-exec",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "B 坡双烟标准提速爆弹",
    "subtitle": "B 小烟 + B 长烟 + 柱子火 · 手枪/强起/抓节奏一波流",
    "players": "单排极友好（喊一声就能冲）",
    "timing": "手枪局 / 强起局 / 对手刚交完 B 道具时",
    "callout": "「全去 B！我封 B 小、谁封 B 长，烧柱子吃我 B 坡闪直接贴墙冲！」",
    "summary": "沟通门槛最低的高效 B 爆弹。用 B 小烟和 B 长烟切断回防与交叉枪线，柱子火逼走死点 CT，配合 B 坡不白队友闪直接把包点冲下来。",
    "roles": [
      {
        "badge": "1",
        "name": "B 坡第一突破",
        "task": "最好身位直冲蓝布，若 CT 烧火可借灭火烟或贴右墙穿出，优先清近点/黑屋口。"
      },
      {
        "badge": "2",
        "name": "第二补枪（包匪）",
        "task": "紧贴 1 号位出坡，帮清柱子后与包点，拿到包点控制权立即下安全包。"
      },
      {
        "badge": "3",
        "name": "B 小烟 + 柱子火手",
        "task": "B 门贴墙纯左键扔 B 小烟，补柱子清点火后跟进补枪。"
      },
      {
        "badge": "4",
        "name": "B 长烟 + 闪光手",
        "task": "B 外墙角跳投 B 长烟，紧接着在 B 门凹槽给 B 坡辅助闪（不白冲锋队友）。"
      },
      {
        "badge": "5",
        "name": "防黑屋前压/断后",
        "task": "卡蓝布入口盯黑屋侧身，防 CT 从黑屋抄屁股，落包后进黑屋或退 B 门守包。"
      }
    ],
    "steps": [
      "【1:52 集合】全员出匪家靠右直奔 B 外；若担心 CT 开局蓝布火，身位好的队员直接交 B 坡灭火快烟。",
      "【1:44 落烟火】3 号位 B 门贴墙扔 B 小烟，4 号位 B 外墙角跳投 B 长烟，随后补一颗柱子火逼出柱后 CT。",
      "【1:38 吃闪进点】4 号位给 B 坡高爆闪，1/2 号位一左一右同步拉上 B 坡：先清黑屋口，再扫包点柱子与右侧近角。",
      "【1:28 下包防回防】双烟仍持续时直接下默认/B 坡包，1 人盯黑屋、1 人盯 B 小烟边缘、1 人退 B 坡架过点。"
    ],
    "fallback": "若开局被 CT 蓝布火+高爆雷炸残 2 人以上，或遭遇 3 人重 B 强拦截：果断叫停全员退回 B 外，留 1 人断后，其余人经匪家走中路/A 外转打空虚 A 区。",
    "utilities": [
      "ancient-b-short-smoke-t",
      "ancient-b-long-smoke-t",
      "ancient-pillar-molotovs-t",
      "ancient-t-molly-wood-bdoor",
      "ancient-t-molly-longalley-cat",
      "ancient-block-molly-heaven",
      "ancient-t-flash-bsite-ruins"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              535,
              845
            ],
            [
              715,
              755
            ],
            [
              795,
              645
            ],
            [
              805,
              535
            ],
            [
              770,
              435
            ]
          ],
          "color": "t",
          "label": "B坡提速"
        },
        {
          "pts": [
            [
              805,
              535
            ],
            [
              715,
              485
            ]
          ],
          "color": "t2",
          "dashed": true,
          "label": "清黑屋口"
        },
        {
          "pts": [
            [
              795,
              645
            ],
            [
              845,
              530
            ],
            [
              820,
              430
            ]
          ],
          "color": "t2",
          "label": "东坡补枪"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 722,
          "y": 322,
          "label": "B小烟"
        },
        {
          "type": "smoke",
          "x": 855,
          "y": 322,
          "label": "B长烟"
        },
        {
          "type": "molotov",
          "x": 732,
          "y": 353,
          "label": "柱子火"
        },
        {
          "type": "smoke",
          "x": 712,
          "y": 599,
          "label": "灭火烟(选)"
        }
      ],
      "markers": [
        {
          "x": 795,
          "y": 545,
          "text": "1",
          "side": "t"
        },
        {
          "x": 830,
          "y": 555,
          "text": "2",
          "side": "t"
        },
        {
          "x": 790,
          "y": 625,
          "text": "3",
          "side": "t"
        },
        {
          "x": 750,
          "y": 685,
          "text": "4",
          "side": "t"
        },
        {
          "x": 720,
          "y": 595,
          "text": "5",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ],
    "adaptationNote": "天梯高频常规 B 爆弹，配套道具全部对应站内纯静态单点大图（B 门纯左键 B 小烟 + B 外跳投 B 长烟），单排自己也能包揽关键烟。"
  },
  {
    "id": "anc-tac-t-a-standard-exec",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "A 区双烟标准爆弹（单排保底）",
    "subtitle": "A 警家烟 + A 外甜甜圈烟 · 中期低沟通转 A 稳下包",
    "players": "单排极友好 / 残局 3v3 也能打",
    "timing": "长枪局中期控图后（1:10–0:35）",
    "callout": "「别在中路耗了，全来 A！我封警家烟、补个甜甜圈烟，清完大殿直接下包！」",
    "summary": "当路人队友中路打不开局面或各自散开时，A 区双烟爆弹是单排最好喊起的终结战术：两颗固定烟直接把回防双口封死，逼迫 CT 只能打高难度回防。",
    "roles": [
      {
        "badge": "1",
        "name": "A 大第一突破",
        "task": "贴 A 大右墙先清大殿口与包点近角，打开进点空间。"
      },
      {
        "badge": "2",
        "name": "A 大补枪/清大殿",
        "task": "紧跟 1 号位清大殿内部，拿到大殿控制权后直接卡死大殿守包。"
      },
      {
        "badge": "3",
        "name": "A 警家烟手",
        "task": "T 台阶近点原地跳投 A 警家烟，随后进 A 大补枪或下安全包。"
      },
      {
        "badge": "4",
        "name": "甜甜圈烟手",
        "task": "A 外墙角蹲下 W 跳投甜甜圈烟，切断中路狙击与协防。"
      },
      {
        "badge": "5",
        "name": "中路/黑屋单摸牵制",
        "task": "中路或 B 侧留 1 人制造声音牵制回防，并拦截 CT 从甜甜圈/警家回防。"
      }
    ],
    "steps": [
      "【1:25 牵制】前期在中路或 B 坡正常拿点信息、逼出 CT 道具，4 人静步向 A 外集结，避免提前暴露脚步。",
      "【1:00 双烟起手】3 号位 T 台阶跳投 A 警家烟，4 号位 A 外墙角同步扔甜甜圈烟（两颗几乎同时落地）。",
      "【0:54 清点进包】1/2 号位出 A 大：优先排大殿口与包点箱后，确认安全后立刻控制大殿，不要全部缩在包点被回防闪全白。",
      "【0:42 守包站位】下大殿/A 大可见包，大殿、A 大各留 1 人打交叉，中路 5 号位慢摸甜甜圈或警家抓回防背身。"
    ],
    "fallback": "若 A 大出口吃到 CT 大殿反清闪或 A CT 自助闪导致首杀被拿：立刻借墙避闪停 2 秒，若人数劣势且双烟还在，直接快速下包退大殿/A 大打拖时间残局。",
    "utilities": [
      "ancient-a-ct-smoke-t",
      "ancient-a-donut-smoke-t",
      "ancient-t-smoke-temple-outa",
      "ancient-redroom-tspawn-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              445,
              820
            ],
            [
              290,
              700
            ],
            [
              220,
              590
            ],
            [
              175,
              465
            ],
            [
              220,
              350
            ],
            [
              295,
              275
            ]
          ],
          "color": "t",
          "label": "A大主推"
        },
        {
          "pts": [
            [
              220,
              350
            ],
            [
              195,
              245
            ]
          ],
          "color": "t2",
          "label": "抢大殿"
        },
        {
          "pts": [
            [
              480,
              695
            ],
            [
              430,
              570
            ],
            [
              485,
              485
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "单摸牵制"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 374,
          "y": 246,
          "label": "A警家烟"
        },
        {
          "type": "smoke",
          "x": 317,
          "y": 363,
          "label": "甜甜圈烟"
        }
      ],
      "markers": [
        {
          "x": 215,
          "y": 375,
          "text": "1",
          "side": "t"
        },
        {
          "x": 185,
          "y": 455,
          "text": "2",
          "side": "t"
        },
        {
          "x": 225,
          "y": 585,
          "text": "3",
          "side": "t"
        },
        {
          "x": 285,
          "y": 675,
          "text": "4",
          "side": "t"
        },
        {
          "x": 455,
          "y": 535,
          "text": "5",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ],
    "adaptationNote": "单排最稳保底爆弹（练习假设：自己背熟 T 台阶 A 警家烟即可兜底；若队友不会甜甜圈烟，可先控中或用闪硬清甜甜圈口）。"
  },
  {
    "id": "anc-tac-t-tyloo-mid-fake-b",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "中路佯攻转夹 B（TYLOO 假中思路）",
    "subtitle": "中路重道具演戏吸走甜甜圈/A 协防 · 主力静音转黑屋+B 坡",
    "players": "双排可联动 / 三排+最佳",
    "timing": "长枪局或强起局（对手前两把爱重抢中路/快协防 A）",
    "callout": "「我跟队友中路丢红屋烟+雷+闪演一波控中夹 A，其他人先静音摸 B 坡，1:15 一起夹 B！」",
    "summary": "源自 TYLOO 在 Ancient 上的中路假动作夹 B 思路：利用中路高频道具制造强抢中路/打 A 假象，诱导 CT 向中路与 A 倾斜，随后黑屋与 B 坡突然合围空虚 B 点。",
    "roles": [
      {
        "badge": "1",
        "name": "中路佯攻手",
        "task": "交红屋烟 + 拐角雷 + 中路闪，故意在拐角/甜甜圈下露脚步与点射，演完直接转黑屋进 B。"
      },
      {
        "badge": "2",
        "name": "中路二号/转黑屋",
        "task": "配合 1 号位在中路补闪光制造人数错觉，烟散前抢先切入黑屋。"
      },
      {
        "badge": "3",
        "name": "B 坡静音潜伏",
        "task": "开局全程静音贴 B 外，等 CT B 侧道具交空或回援中路时给 B 小烟启动。"
      },
      {
        "badge": "4",
        "name": "B 坡突破/包匪",
        "task": "携带 C4 藏在 B 外不露声音，听到黑屋到位信号后瞬间提速上坡。"
      },
      {
        "badge": "5",
        "name": "A 外轻骚扰（选）",
        "task": "可在 A 台阶开两枪或露一下再静步撤回断后，进一步坐实打 A 假象。"
      }
    ],
    "steps": [
      "【1:50 演技开场】1/2 号位常规封红屋烟、丢拐角中路消耗雷与中路闪，在拐角与甜甜圈下持续制造控中压迫感；3/4 号位全程静步藏在 B 外。",
      "【1:32 诱发轮换】中路佯攻手朝甜甜圈方向给枪声和假推进姿态，逼迫 CT 红屋/黑屋队员回缩或让 B 小协防去补中路。",
      "【1:18 突然切黑屋】1/2 号位停止中路消耗，立刻转头交黑屋闪直穿黑屋；B 坡 3/4 号位同时扔 B 小烟提速上坡。",
      "【1:05 速杀下包】黑屋与 B 坡夹击可能只剩 1 人的 B 包点，迅速下包架好 B 小与黑屋退路。"
    ],
    "unconventional": {
      "trigger": "连续 2 局发现 CT 很吃中路信息（中路一交烟闪，黑屋/B 小立刻回援或红屋+甜甜圈重兵反清）。",
      "cancel": "① B 坡静音阶段被 CT B 门前压抓死或探出包匪位置；② 中路佯攻 10 秒内对面完全无回应（说明 CT 可能 3B 重防），立刻取消转 B 改为直接破甜甜圈真打 A！",
      "counter": "若 CT 识破假打、B 区留重兵反清 B 坡：黑屋 1/2 号位不要硬撞，立刻反向吃掉空虚中路，让 B 坡幸存者带包从匪家转 A。"
    },
    "fallback": "中路若打着打着发现 CT 根本没增援中路/甜甜圈直接空了，直接假戏真做，转成甜甜圈 + A 大真夹 A！",
    "utilities": [
      "ancient-red-room",
      "ancient-he-topmid-elbow-t",
      "ancient-mid-flashes-t",
      "ancient-cave-flashes-t",
      "ancient-b-short-smoke-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              470,
              835
            ],
            [
              395,
              600
            ],
            [
              455,
              500
            ],
            [
              405,
              465
            ]
          ],
          "color": "fake",
          "dashed": true,
          "label": "中路佯攻"
        },
        {
          "pts": [
            [
              455,
              500
            ],
            [
              595,
              545
            ],
            [
              675,
              505
            ],
            [
              705,
              425
            ]
          ],
          "color": "t",
          "label": "突转黑屋"
        },
        {
          "pts": [
            [
              545,
              830
            ],
            [
              735,
              740
            ],
            [
              795,
              610
            ],
            [
              785,
              455
            ]
          ],
          "color": "t2",
          "label": "B坡静待提速"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 492,
          "y": 387,
          "label": "红屋假烟"
        },
        {
          "type": "flash",
          "x": 486,
          "y": 496,
          "label": "中路假闪"
        },
        {
          "type": "flash",
          "x": 650,
          "y": 476,
          "label": "黑屋真闪"
        },
        {
          "type": "smoke",
          "x": 722,
          "y": 322,
          "label": "B小烟"
        }
      ],
      "markers": [
        {
          "x": 445,
          "y": 505,
          "text": "1",
          "side": "t"
        },
        {
          "x": 565,
          "y": 545,
          "text": "2",
          "side": "t"
        },
        {
          "x": 785,
          "y": 635,
          "text": "3",
          "side": "t"
        },
        {
          "x": 745,
          "y": 690,
          "text": "4",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "CS2.APP 战术目录：TYLOO 假中夹 B",
        "url": "https://www.cs2.app/tactic-directory/tyloo-ancient-mid-fake-into-b-split"
      }
    ],
    "adaptationNote": "参考 CS2.APP 战术目录 TYLOO 假中夹 B 思路做的天梯单双排简化改编（未逐帧复盘比赛 Demo，已精简道具门槛便于双排起呼）。"
  },
  {
    "id": "anc-tac-t-astralis-b-fake-a",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "B 坡重道具假打转 A（Astralis 假 B 思路）",
    "subtitle": "2 人 B 坡交烟火造全员假象 · 3 人静步速推空虚 A 点",
    "players": "双排可主导 / 三排+效果极佳",
    "timing": "长枪局中期（对手 B 区爱快速全员回防时）",
    "callout": "「两人在 B 坡丢 B 小烟+柱子火把动静闹大，别死！我们三个静音等在 A 大直接一波平推 A！」",
    "summary": "源自 Astralis 经典假 B 转 A 思路：Ancient 的 B 坡道具声极易引发 CT 甜甜圈与 A 协防提前回援，只要假打组保命拖够 6–8 秒，A 组就能面对单防甚至空点轻松下包。",
    "roles": [
      {
        "badge": "1",
        "name": "B 坡假打主道具",
        "task": "B 门扔 B 小烟 + 柱子火，蓝布口点射晃身逼出 CT 道具与报点，绝不送人头。"
      },
      {
        "badge": "2",
        "name": "B 坡假打二号",
        "task": "补闪光/脚步声并卡黑屋口，逼出 CT B 侧至少 2 人道具后，立刻经黑屋/中路断 CT 回 A 路线。"
      },
      {
        "badge": "3",
        "name": "A 大主力突破",
        "task": "静步提前落位 A 厅，全程不交任何道具不露脚步，听到 B 坡交火后 3 秒启动。"
      },
      {
        "badge": "4",
        "name": "A 警家烟手（包匪）",
        "task": "T 台阶预先站好瞄点，启动信号一出秒扔 A 警家烟并跟进下包。"
      },
      {
        "badge": "5",
        "name": "A 甜甜圈烟/大殿手",
        "task": "A 外同步扔甜甜圈烟切断 CT 从中路回 A，进点直占大殿。"
      }
    ],
    "steps": [
      "【1:45 分路静默】3/4/5 号位全程静步去 A 外与 A 厅落位，避免被 CT 前压看到；1/2 号位带齐烟火闪直奔 B 坡。",
      "【1:22 B 坡演戏】1/2 号位在 B 坡交 B 小烟 + 柱子火 + 连续脚步与穿烟点射，逼迫 CT 主 B 喊人并吸引甜甜圈 CT 往 B 靠。",
      "【1:12 A 区启动】听到 CT B 侧交出反清烟/火/闪后，4/5 号位立刻同时扔 A 警家烟 + 甜甜圈烟，3/4/5 三人一波平推 A 包点。",
      "【1:00 断回防】B 坡 1/2 号位迅速停止骚扰，一人经黑屋摸中路断警家/甜甜圈回防，一人退匪家保枪防抄后。"
    ],
    "unconventional": {
      "trigger": "前几局观察到 CT 甜甜圈/中路队员回防 B 极快，或者对面本局是双 B 步枪+A 单防结构。",
      "cancel": "① A 厅静步阶段遭遇 CT 主动前压 A 大暴露人数；② B 坡假打 2 人掉人且没逼出 CT 道具，立刻放弃转 A 改为常规中路重整。",
      "counter": "若 CT 主 A 极其沉稳不回防、还用大殿闪拖延：A 组立刻集火 3 打 1 强吃主 A 下大殿包，同时 B 坡 2 号位火速从黑屋穿中路打警家回防背身。"
    },
    "fallback": "如果 A 侧刚启动就发现对面竟然重 A（2–3 人守 A），A 组不要硬冲，交完烟马上保命后撤，B 坡 1/2 号位趁着 CT 回防 A 的空档直接静步摸进 B 点下包！",
    "utilities": [
      "ancient-b-short-smoke-t",
      "ancient-pillar-molotovs-t",
      "ancient-a-ct-smoke-t",
      "ancient-a-donut-smoke-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              535,
              845
            ],
            [
              725,
              750
            ],
            [
              795,
              620
            ],
            [
              765,
              545
            ]
          ],
          "color": "fake",
          "dashed": true,
          "label": "B坡重道具假打"
        },
        {
          "pts": [
            [
              765,
              545
            ],
            [
              675,
              525
            ],
            [
              535,
              515
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "转中断回防"
        },
        {
          "pts": [
            [
              450,
              830
            ],
            [
              285,
              695
            ],
            [
              215,
              575
            ],
            [
              180,
              455
            ],
            [
              225,
              350
            ],
            [
              300,
              275
            ]
          ],
          "color": "t",
          "label": "A组静步速推"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 722,
          "y": 322,
          "label": "B小假烟"
        },
        {
          "type": "molotov",
          "x": 732,
          "y": 353,
          "label": "柱子假火"
        },
        {
          "type": "smoke",
          "x": 374,
          "y": 246,
          "label": "A警家烟"
        },
        {
          "type": "smoke",
          "x": 317,
          "y": 363,
          "label": "甜甜圈烟"
        }
      ],
      "markers": [
        {
          "x": 780,
          "y": 585,
          "text": "1",
          "side": "t"
        },
        {
          "x": 730,
          "y": 560,
          "text": "2",
          "side": "t"
        },
        {
          "x": 205,
          "y": 405,
          "text": "3",
          "side": "t"
        },
        {
          "x": 225,
          "y": 585,
          "text": "4",
          "side": "t"
        },
        {
          "x": 280,
          "y": 675,
          "text": "5",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "CS2.APP 战术目录：Astralis 假 B 转 A",
        "url": "https://www.cs2.app/tactic-directory/astralis-ancient-b-fake-into-a-take"
      }
    ],
    "adaptationNote": "参考 CS2.APP 战术目录 Astralis 假 B 转 A 框架做的天梯实战改编（未逐帧复盘，将假打道具压缩为 B 小烟+柱子火，降低双排操作负担）。"
  },
  {
    "id": "anc-tac-t-cave-rush-b-boost",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "灭火烟强冲黑屋 + B 外双架偷 B 长",
    "subtitle": "破除 CT 蓝布开局固定火雷 · 双排奇袭抢首杀",
    "players": "双排专属奇袭 / 五排亦可",
    "timing": "对手每把固定开局烧蓝布火、或 CT 狙爱直架 B 长时",
    "callout": "「对面每把都烧蓝布火！我灭火烟盖掉直接冲黑屋，或者双排 B 外箱子架我一眼抽 B 长！」",
    "summary": "专门用来惩治习惯开局按部就班烧蓝布火/直架 B 长的 CT。两种同区变招：① 灭火快烟扑火强钻黑屋打侧身；② B 外底部箱子双架，用意外枪线直抽 B 长远点 CT。",
    "roles": [
      {
        "badge": "1",
        "name": "灭火烟 / 架高狙或步枪",
        "task": "路线 A：交 B 坡灭火快烟后紧跟冲黑屋；路线 B：双排踩队友上 B 外底部箱子直抽 B 长。"
      },
      {
        "badge": "2",
        "name": "黑屋突击 / 垫脚双架队友",
        "task": "路线 A：顺灭火烟一秒不顿穿进黑屋抓切道具 CT；路线 B：贴 B 外底部墙角蹲下帮 1 号位双架。"
      },
      {
        "badge": "3",
        "name": "B 坡跟进/补闪",
        "task": "给黑屋闪或补蓝布烟掩护，拿到首杀立刻扩大成 B 快打。"
      },
      {
        "badge": "4",
        "name": "中路防前压",
        "task": "架住拐角与中路，防 CT 听到 B 侧提速后从中路抄屁股。"
      },
      {
        "badge": "5",
        "name": "A 外自由人",
        "task": "牵制 A 侧并准备在奇袭受阻时接应转 A。"
      }
    ],
    "steps": [
      "【1:53 变招二选一】看出生身位决定：3/5 号好身位直接执行灭火快烟强冲黑屋；带狙或双排手感好时执行 B 外底部箱子双架。",
      "【1:46 奇袭触发】灭火烟扑灭蓝布火瞬间，1/2 号位不减速冲黑屋抓正拿着手雷/未落位的 CT；若走双架路线，1 号位站上箱子直接预瞄 B 长深位抽一枪。",
      "【1:38 扩大战果】只要拿到首杀（黑屋或 B 长），立刻喊队友补 B 长/B 小烟一波推 B；若双架没看到人，3 秒内果断下来不恋战。",
      "【1:25 归位默认】奇袭未果绝不硬送，直接退回常规控中/黑屋默认节奏。"
    ],
    "unconventional": {
      "trigger": "连续 2 局 CT 开局在蓝布准时交火+手雷，或 CT B 长狙/步枪反复站死远点白嫖。",
      "cancel": "① 开局 CT 直接扔出 B 门快烟遮死视野（立刻取消 B 外双架，切勿盲穿烟）；② CT 开局双雷直接炸蓝布入口（不要顶着第二颗雷硬钻黑屋）。",
      "counter": "若 CT 识破并开始提前穿射 B 外双架位或留人死架灭火烟：本半场切勿再用第二次，下把直接改打中路红屋默认，赚取对面留在 B 坡的额外防备人数。"
    },
    "fallback": "奇袭没拿到首杀但也没掉人就是赚到了对面心态和道具；立即收枪转中路慢控，避免全队堵死在 B 门外。",
    "utilities": [
      "ancient-block-molly-heaven",
      "ancient-construction",
      "ancient-cave-flashes-t",
      "ancient-b-long-smoke-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              535,
              845
            ],
            [
              715,
              755
            ],
            [
              735,
              610
            ],
            [
              670,
              520
            ],
            [
              695,
              435
            ]
          ],
          "color": "t",
          "label": "灭火强冲黑屋"
        },
        {
          "pts": [
            [
              785,
              685
            ],
            [
              835,
              515
            ],
            [
              845,
              340
            ]
          ],
          "color": "fake",
          "dashed": true,
          "label": "B外双架抽B长枪线"
        },
        {
          "pts": [
            [
              470,
              835
            ],
            [
              415,
              615
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "中路防抄"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 712,
          "y": 599,
          "label": "灭火烟"
        },
        {
          "type": "flash",
          "x": 650,
          "y": 476,
          "label": "黑屋闪"
        }
      ],
      "markers": [
        {
          "x": 710,
          "y": 575,
          "text": "1",
          "side": "t"
        },
        {
          "x": 685,
          "y": 530,
          "text": "2",
          "side": "t"
        },
        {
          "x": 785,
          "y": 685,
          "text": "架",
          "side": "t"
        },
        {
          "x": 415,
          "y": 605,
          "text": "4",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "Refrag《Ancient 3 个实用双架位》",
        "url": "https://refrag.gg/blog/3-essential-ancient-boosts-for-easy-fragging/"
      }
    ],
    "adaptationNote": "B 外底部箱子双架参考 Refrag Ancient 双架指南，与站内 B 坡灭火快烟结合为天梯双排奇袭假设（整场最多用 1–2 次，切忌复用）。"
  },
  {
    "id": "anc-tac-ct-1211-default",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "1A-2中-1黑-1B 标准开局默认",
    "subtitle": "田字防线基础分工 · 步枪中/B坡与狙击灵活轮换",
    "players": "单排/双排全适用（万金油）",
    "timing": "所有长枪局默认开局",
    "callout": "「常规 1A 2中 1黑 1B，中路我扔拐角烟，B 坡先烧火炸雷拖住，谁先接火谁喊！」",
    "summary": "远古遗迹 CT 最稳固的防守骨架。开局用拐角快烟和蓝布火雷同时卡住 T 两条提速通道（中路+B坡），黑屋与甜甜圈作为中轴随时向交火侧增援。",
    "roles": [
      {
        "badge": "1",
        "name": "中路红屋步枪",
        "task": "好身位丢拐角快烟（或红屋门口补烟），配红屋反清闪控中，退守红屋/连接防切入。"
      },
      {
        "badge": "2",
        "name": "甜甜圈步枪/狙",
        "task": "辅助中路架过点或炸红屋烟，同时随时准备支援 A 大/回防 A 点。"
      },
      {
        "badge": "3",
        "name": "B 坡步枪/狙",
        "task": "开局蓝布防 Rush 火 + 消耗雷（或 B 门快烟），拿完首轮信息后退柱子/B 长交叉。"
      },
      {
        "badge": "4",
        "name": "黑屋步枪",
        "task": "开局防 T 静音摸黑屋，兼顾中路补枪；若中路吃紧迅速协防红屋。"
      },
      {
        "badge": "5",
        "name": "A 主防（大殿/A CT）",
        "task": "前期在大殿或包点防快打，遇重爆弹交大殿反清闪保命拖延，等 4 人同步回防。"
      }
    ],
    "steps": [
      "【1:53 道具起手】中路 1 号位投拐角快烟，B 侧 3 号位投蓝布防 Rush 火 + 消耗雷（或 B 门快烟），第一时间锁死 T 快提速。",
      "【1:40 信息确认】中路确认 T 是否封红屋烟强抢；B 坡听脚步判断 T 是提速还是静默；A 单防在大殿听 A 厅动静不白给。",
      "【1:15 中期收缩】若 T 强控下中路，红屋退连接、黑屋收窄枪线盯黑屋口，B 坡补一颗 B 包纯左键 B 门烟继续拖时间。",
      "【0:45 交叉收尾】明确 T 主攻点后，甜甜圈/红屋 15 秒内迅速增援，保持至少 2 人交叉火力接第一波进点。"
    ],
    "fallback": "若开局中路或黑屋意外掉 1 人变 4v5：立即放弃中路控制，全队收缩成 2A-2B 防线，放 T 进中路但锁死包点入口打交叉补枪。",
    "utilities": [
      "ancient-elbow",
      "ancient-heaven-molotovs-ct",
      "ancient-heaven-hes-ct",
      "ancient-b-doors",
      "ancient-a-main-flash-temple-ct",
      "ancient-ct-smoke-amain-bigbox"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              515,
              155
            ],
            [
              485,
              305
            ],
            [
              485,
              380
            ]
          ],
          "color": "ct",
          "label": "红屋控中"
        },
        {
          "pts": [
            [
              485,
              200
            ],
            [
              380,
              275
            ],
            [
              325,
              395
            ]
          ],
          "color": "ct2",
          "label": "甜甜圈协防"
        },
        {
          "pts": [
            [
              560,
              185
            ],
            [
              680,
              260
            ],
            [
              740,
              395
            ],
            [
              765,
              500
            ]
          ],
          "color": "ct",
          "label": "B坡火雷"
        },
        {
          "pts": [
            [
              560,
              200
            ],
            [
              660,
              340
            ],
            [
              665,
              480
            ]
          ],
          "color": "ct2",
          "dashed": true,
          "label": "黑屋联动"
        },
        {
          "pts": [
            [
              465,
              175
            ],
            [
              340,
              210
            ],
            [
              215,
              240
            ]
          ],
          "color": "alt",
          "label": "A大殿保命"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 373,
          "y": 596,
          "label": "拐角烟"
        },
        {
          "type": "molotov",
          "x": 737,
          "y": 604,
          "label": "蓝布火"
        },
        {
          "type": "he",
          "x": 763,
          "y": 599,
          "label": "B坡雷"
        },
        {
          "type": "smoke",
          "x": 805,
          "y": 624,
          "label": "B门烟"
        }
      ],
      "markers": [
        {
          "x": 486,
          "y": 365,
          "text": "1",
          "side": "ct"
        },
        {
          "x": 335,
          "y": 425,
          "text": "2",
          "side": "ct"
        },
        {
          "x": 765,
          "y": 495,
          "text": "3",
          "side": "ct"
        },
        {
          "x": 665,
          "y": 495,
          "text": "4",
          "side": "ct"
        },
        {
          "x": 205,
          "y": 245,
          "text": "5",
          "side": "ct"
        }
      ]
    },
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ],
    "adaptationNote": "源自 B 站中文战术纸 1B-1黑-2中-1A 标准架构，清晰拆分中路步枪、B 坡步枪与甜甜圈/B 坡狙等五个位置职责，单排也能对号入座。"
  },
  {
    "id": "anc-tac-ct-mid-control",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "中路道具套餐反抢控制权",
    "subtitle": "拐角烟 + 不白队友闪 + 炸红屋烟雷 · 压死 T 中路节奏",
    "players": "双排极强 / 单排可配合路人",
    "timing": "对手 T 方爱每把封红屋抢中时",
    "callout": "「这把我们重抢中！先封拐角，对面要是封红屋我直接炸烟，吃我不白闪拉出去清！」",
    "summary": "远古遗迹谁拿中路谁掌握主动权。这套组合用拐角烟+不白队友瞬爆闪先发制人，若 T 封红屋烟则用连接炸烟雷瞬间破烟反抽，打得 T 根本不敢进中。",
    "roles": [
      {
        "badge": "1",
        "name": "红屋/凹槽反清主力",
        "task": "抢占红屋前或中路凹槽，吃队友不白闪或红屋反清闪第一时间拉出打中路/拐角。"
      },
      {
        "badge": "2",
        "name": "红屋/连接道具辅助",
        "task": "给拐角烟 + 红屋反清闪（同站位零移动），若 T 封红屋快烟立刻给连接炸红屋烟雷。"
      },
      {
        "badge": "3",
        "name": "甜甜圈补枪/狙",
        "task": "红屋烟被炸散瞬间直架中路中线与拐角口，负责收割被白或干拉的 T。"
      },
      {
        "badge": "4",
        "name": "B 坡单人拖延",
        "task": "丢 B 门烟或蓝布火保命拖住 B 坡，千万别白给，等中路拿完控制权回援。"
      },
      {
        "badge": "5",
        "name": "A 主防",
        "task": "稳守大殿/A CT，监听 A 厅防 T 避开中路直接快打 A。"
      }
    ],
    "steps": [
      "【1:52 抢身位】身位最好的中路队员投拐角快烟，另两人分别就位红屋门框与甜甜圈/连接位。",
      "【1:44 反制红屋烟】若 T 没封红屋：直接用红屋反清闪或不白队友瞬爆闪清拐角；若 T 封红屋：连接位立刻左右键跳投炸红屋烟雷。",
      "【1:38 双线出枪】烟雾炸开或闪爆刹那，红屋与甜甜圈同步拉出抓拿道具或刚进中路的 T，拿到 1 杀立刻报停撤回。",
      "【1:25 锁死信息】确认中路无人后，留 1 人卡红屋/黑屋口，其余人快速回防 A/B 形成人数优势重防。"
    ],
    "fallback": "若开局吃了 T 拐角中路消耗雷被打残：立刻取消干拉，直接红屋门口原地左键补一颗拐角烟，回缩连接/甜甜圈保命等 T 自己露出失误。",
    "utilities": [
      "ancient-elbow",
      "ancient-elbow-redroom-smoke-ct",
      "ancient-flash-elbow-redroom-ct",
      "ancient-he-redroom-break-ct",
      "ancient-ct-molly-elbow-topmid"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              515,
              170
            ],
            [
              485,
              335
            ],
            [
              485,
              435
            ],
            [
              445,
              510
            ]
          ],
          "color": "ct",
          "label": "红屋反清"
        },
        {
          "pts": [
            [
              480,
              210
            ],
            [
              395,
              305
            ],
            [
              355,
              440
            ],
            [
              425,
              470
            ]
          ],
          "color": "ct2",
          "label": "甜甜圈同步架"
        },
        {
          "pts": [
            [
              550,
              205
            ],
            [
              695,
              275
            ],
            [
              770,
              425
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "B单人保命"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 373,
          "y": 596,
          "label": "拐角烟"
        },
        {
          "type": "he",
          "x": 492,
          "y": 389,
          "label": "炸红屋烟雷"
        },
        {
          "type": "flash",
          "x": 425,
          "y": 568,
          "label": "红屋反清闪"
        },
        {
          "type": "flash",
          "x": 440,
          "y": 538,
          "label": "不白队友闪"
        }
      ],
      "markers": [
        {
          "x": 486,
          "y": 370,
          "text": "1",
          "side": "ct"
        },
        {
          "x": 505,
          "y": 295,
          "text": "2",
          "side": "ct"
        },
        {
          "x": 385,
          "y": 455,
          "text": "3",
          "side": "ct"
        },
        {
          "x": 765,
          "y": 455,
          "text": "4",
          "side": "ct"
        }
      ]
    },
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      },
      {
        "label": "nades.ai 组合：红屋烟 + 中路闪抢中",
        "url": "https://nades.ai/ancient/combos/mid-take-red-room-smoke-mid-flash"
      }
    ],
    "adaptationNote": "结合 B 站战术纸 2B3 中控中思路与站内实测高频道具（红屋补烟与反清闪同站位、连接炸烟雷），双排极易打成固定配合。"
  },
  {
    "id": "anc-tac-ct-b-ramp-delay",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "B 坡双人轮流道具拖延体系",
    "subtitle": "开局 B 门烟 + 蓝布火雷 · 二次补 B 门烟把 T 拖进残局",
    "players": "单排自己就能打一半 / 双排完美循环",
    "timing": "所有长枪局守 B 核心流程",
    "callout": "「开局我烧蓝布+炸雷，首轮烟散我退包点蓝板补 B 门烟，黑屋队友帮我架黑屋口！」",
    "summary": "守 Ancient B 区的核心不是开局硬对枪，而是把 T 堵在 B 门与蓝布外 40 秒以上：首轮火雷消耗 + 二轮纯左键安全补 B 门烟 + 反清闪拿回坡权，彻底打散 T 的爆弹节奏。",
    "roles": [
      {
        "badge": "1",
        "name": "B 坡主防步枪",
        "task": "开局交蓝布防 Rush 火+消耗雷，退守 B 包蓝板后随时纯左键补 B 门烟。"
      },
      {
        "badge": "2",
        "name": "B 门烟 / B 长狙或辅防",
        "task": "好身位给 B 门快烟，在 B 长/柱子架远点或给 B 坡反清闪，帮 1 号位安全拿信息。"
      },
      {
        "badge": "3",
        "name": "黑屋协防",
        "task": "盯紧黑屋中路口，防止 T 借 B 坡声音静步穿黑屋抄 B 坡侧身。"
      },
      {
        "badge": "4",
        "name": "中路红屋",
        "task": "控住中路信息，若中路安静及时提醒 B 区防一波流爆弹。"
      },
      {
        "badge": "5",
        "name": "A 主防",
        "task": "常规单守 A，准备在 B 区遭遇全员强冲时走警家快回防。"
      }
    ],
    "steps": [
      "【1:52 第一轮封锁】身位好直接 B 门快烟；同时 B 坡主防往蓝布入口丢控图火 + 消耗雷，打残强冲 T 并劝退黑屋提速。",
      "【1:32 控信息保命】第一轮火雷结束后绝不在蓝布干站，退到 B 包蓝板或 B 长掩体，用小身位晃看 B 坡动态。",
      "【1:15 第二轮补烟】听到 B 门外重新聚人或首烟散尽，1 号位直接在 B 包点蓝板安全位纯左键补 B 门烟（零暴露）。",
      "【0:55 反清或交叉】配合队友 B 坡反清闪重新看一眼坡下信息；若 T 强爆双烟进点，立刻退柱子/B 小/B 长打三点交叉。"
    ],
    "fallback": "若 T 直接扔灭火快烟强冲 B 坡：立刻放弃蓝布近点，边退边交 B 坡反清闪往柱子/B 长撤，千万不要在蓝布与 3 把枪硬拼白给。",
    "utilities": [
      "ancient-b-doors",
      "ancient-ct-smoke-bramp-ctspawn",
      "ancient-heaven-molotovs-ct",
      "ancient-heaven-hes-ct",
      "ancient-b-doors-bsite-ct",
      "ancient-ramp-flashes-ct"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              560,
              185
            ],
            [
              695,
              265
            ],
            [
              755,
              415
            ],
            [
              770,
              515
            ]
          ],
          "color": "ct",
          "label": "开局火雷"
        },
        {
          "pts": [
            [
              770,
              515
            ],
            [
              765,
              425
            ],
            [
              725,
              355
            ]
          ],
          "color": "ct2",
          "dashed": true,
          "label": "退蓝板/B小补烟"
        },
        {
          "pts": [
            [
              730,
              260
            ],
            [
              840,
              335
            ],
            [
              840,
              465
            ]
          ],
          "color": "ct",
          "label": "B长远架"
        },
        {
          "pts": [
            [
              645,
              350
            ],
            [
              665,
              490
            ]
          ],
          "color": "alt",
          "label": "黑屋保侧"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 805,
          "y": 624,
          "label": "B门烟/补烟"
        },
        {
          "type": "molotov",
          "x": 737,
          "y": 604,
          "label": "蓝布火"
        },
        {
          "type": "he",
          "x": 763,
          "y": 599,
          "label": "B坡雷"
        },
        {
          "type": "flash",
          "x": 814,
          "y": 543,
          "label": "B坡反清闪"
        }
      ],
      "markers": [
        {
          "x": 765,
          "y": 420,
          "text": "1",
          "side": "ct"
        },
        {
          "x": 840,
          "y": 365,
          "text": "2",
          "side": "ct"
        },
        {
          "x": 665,
          "y": 495,
          "text": "3",
          "side": "ct"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg《Ancient B 通道与黑屋 CT 前顶控制》",
        "url": "https://bo3.gg/articles/how-to-control-b-lane-on-ancient-cave-and-ct-side-aggression-in-cs2"
      }
    ],
    "adaptationNote": "参考 bo3.gg B 通道轮转与控制原则，结合站内 B 包点纯左键补 B 门烟落地，单排守 B 也能稳拖 40 秒以上。"
  },
  {
    "id": "anc-tac-ct-a-retake-3way",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "A 区保命放点 + 三向同步回防",
    "subtitle": "单 A 不白给 · 警家高爆闪配合大殿/甜甜圈/A CT 包夹",
    "players": "单排/双排极实用（残局翻盘核心）",
    "timing": "面对 T 满编双烟爆弹打 A 时",
    "callout": "「A 点我打完大殿闪先保命放点，别一个一个送！等齐人在警家给高爆闪，大殿甜甜圈一起出！」",
    "summary": "Ancient A 点空间狭小且掩体少，T 满编双烟进 A 时单防硬守极易白给。正确打法是交大殿/A CT 自助闪换人或保命，集齐 3–4 人后靠警家高爆闪三向同步清包点。",
    "roles": [
      {
        "badge": "1",
        "name": "A 主防（大殿保命）",
        "task": "遇 T 爆弹交大殿反清闪（0 误伤队友）拖延或抽 1 人，立刻退大殿深位保命等回防。"
      },
      {
        "badge": "2",
        "name": "警家回防闪光手",
        "task": "B/中路回防至警家石阶或墙角，投出高爆回防闪（Astralis 原地跳投或 NAVI W 跳投），不白大殿与甜甜圈队友。"
      },
      {
        "badge": "3",
        "name": "甜甜圈切入位",
        "task": "从甜甜圈静步压至上口，听到警家回防闪爆响瞬间拉出清包点箱后与 A 大口。"
      },
      {
        "badge": "4",
        "name": "A CT 主力清点/拆包",
        "task": "吃警家闪或 A CT 自助闪从警家口跟进补枪，清完近点第一时间上包强拆/假拆。"
      },
      {
        "badge": "5",
        "name": "残局断后/补位",
        "task": "补大殿或 A CT 枪线，架死 A 大回撤的 T，掩护队友拆包。"
      }
    ],
    "steps": [
      "【T 爆弹瞬间】A 单防看到警家烟+甜甜圈烟起手，立刻交大殿反清闪尝试偷人；若没机会果断保命缩大殿深处或退警家，绝不 1 打 4。",
      "【集结落位】回防队友分别到位：1 人留大殿、1 人摸甜甜圈、2 人在警家准备出 A CT，尽量 4 人同步而非葫芦娃逐个送。",
      "【闪爆齐出】警家 2 号位报倒数「3-2-1 闪」，石阶原地跳投高爆回防闪；爆闪刹那大殿、甜甜圈、A CT 三向同时拉出清包点。",
      "【清大殿与 A 大】拿下包点后立刻给拆包烟或 1 人上包、其余人直架 A 大与甜甜圈口完成拆包。"
    ],
    "fallback": "若 A 单防提前阵亡、且 T 已占稳大殿与甜甜圈形成 3v5 劣势：果断呼队友保枪（尤其保住大狙），不要裸冲 A CT 送经济。",
    "utilities": [
      "ancient-a-main-flash-temple-ct",
      "ancient-a-main-flash-act-ct",
      "ancient-a-retake-flash-jt-ct",
      "ancient-ct-smoke-amain-bigbox"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              485,
              165
            ],
            [
              385,
              205
            ],
            [
              335,
              255
            ]
          ],
          "color": "ct",
          "label": "A CT回防"
        },
        {
          "pts": [
            [
              465,
              165
            ],
            [
              315,
              155
            ],
            [
              210,
              205
            ],
            [
              225,
              265
            ]
          ],
          "color": "ct2",
          "label": "大殿同步"
        },
        {
          "pts": [
            [
              430,
              455
            ],
            [
              325,
              415
            ],
            [
              315,
              315
            ]
          ],
          "color": "ct2",
          "label": "甜甜圈夹击"
        }
      ],
      "utils": [
        {
          "type": "flash",
          "x": 297,
          "y": 271,
          "label": "警家跳投闪"
        },
        {
          "type": "flash",
          "x": 322,
          "y": 251,
          "label": "警家W跳闪"
        },
        {
          "type": "flash",
          "x": 241,
          "y": 317,
          "label": "大殿反清闪"
        },
        {
          "type": "flash",
          "x": 261,
          "y": 358,
          "label": "A CT自助闪"
        }
      ],
      "markers": [
        {
          "x": 205,
          "y": 235,
          "text": "1",
          "side": "ct"
        },
        {
          "x": 460,
          "y": 175,
          "text": "2",
          "side": "ct"
        },
        {
          "x": 320,
          "y": 380,
          "text": "3",
          "side": "ct"
        },
        {
          "x": 375,
          "y": 210,
          "text": "4",
          "side": "ct"
        }
      ]
    },
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ],
    "adaptationNote": "完全配套站内 4 颗 nades.ai 职业单点回防/反清闪（NAVI/Astralis/Jame 点位），天梯只要自己会一颗警家跳投闪，回防胜率立涨。"
  },
  {
    "id": "anc-tac-ct-cave-aggression",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "B 坡 + 黑屋双人反清前顶",
    "subtitle": "B 门烟遮视野 + 蓝布火/反清闪抢黑屋控制权与信息",
    "players": "双排专属利器",
    "timing": "T 连续慢控中路或静音单摸黑屋时",
    "callout": "「对面老慢控中路不冲 B，我扔 B 门烟和反清闪，双排一起把黑屋顶干净拿信息！」",
    "summary": "参考 bo3.gg 关于 Ancient 黑屋/B 通道主动前压的条件框架：当 T 习惯慢默认时，用 B 门烟隔绝 B 外远枪线，配合蓝布火与反清闪双人速清黑屋拿信息，拿完直接缩防或抄中路侧身。",
    "roles": [
      {
        "badge": "1",
        "name": "黑屋/B 坡前顶突破",
        "task": "等 B 门烟/蓝布火限制 B 外后，吃反清闪第一时间贴墙清黑屋拐角至黑屋中路口。"
      },
      {
        "badge": "2",
        "name": "B 坡道具辅助/补枪",
        "task": "给 B 门快烟（或深坡烟）+ B 坡/蓝布反清闪，紧跟 1 号位架补枪并防 B 门混烟。"
      },
      {
        "badge": "3",
        "name": "中路红屋联动",
        "task": "同步在红屋露一点信息或反闪，吸引 T 中路注意力，让黑屋前顶更容易抓侧身。"
      },
      {
        "badge": "4",
        "name": "甜甜圈狙/步枪",
        "task": "一旦黑屋清空无敌人，迅速向 A/中倾斜，准备重防 A 区。"
      },
      {
        "badge": "5",
        "name": "A 主防",
        "task": "稳守 A 点，若黑屋与 B 外全空则立刻做好迎接 4–5 人打 A 的准备。"
      }
    ],
    "steps": [
      "【1:52 隔绝 B 门】2 号位开局给 B 门快烟（或蓝布控图火阻断 B 坡快出），防止 B 外 T 狙击直架蓝布入口。",
      "【1:44 吃闪清黑屋】2 号位给 B 坡/黑屋反清闪，1 号位立刻从黑屋或蓝布切入黑屋拐角，2 号位贴身保补枪。",
      "【1:34 判定信息】若黑屋没人且中路枪声往 A 偏移：留 1 人听 B 门声音，另 1 人直接摸中路断后或回援 A；若抓到单摸黑屋的 T，拿完首杀立刻退回 B 包点。",
      "【1:20 及时收手】前顶目的主要是「信息+首杀」，绝不追到匪家白给。"
    ],
    "unconventional": {
      "trigger": "前 2–3 局发现 T 节奏偏慢（开局只控中不冲 B 坡），且己方有 2 人道具齐全（烟/火+闪）可打补枪。",
      "cancel": "① 开局听到 B 外密集脚步或 T 交灭火烟强冲；② T 开局直接给黑屋快烟+闪准备抢黑屋，立刻取消前顶退回包点打交叉。",
      "counter": "若 T 预判到你前顶并在黑屋口架默认反打：第一枪没秒掉立刻退回蓝布/B 小，下局立刻切回纯被动 B 包补烟体系，让 T 白白在黑屋干等浪费 30 秒。"
    },
    "fallback": "前顶过程中如果发现 B 门外有混烟风险或 1 号位吃闪被打残：马上喊停撤回柱子/B 小，利用手里剩余道具转回常规拖延。",
    "utilities": [
      "ancient-b-doors",
      "ancient-deep-ramp",
      "ancient-ramp-flashes-ct",
      "ancient-heaven-flashes-ct",
      "ancient-heaven-molotovs-ct"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              675,
              450
            ],
            [
              665,
              525
            ],
            [
              595,
              555
            ]
          ],
          "color": "ct",
          "label": "黑屋前顶"
        },
        {
          "pts": [
            [
              760,
              465
            ],
            [
              755,
              550
            ],
            [
              705,
              575
            ]
          ],
          "color": "ct2",
          "label": "蓝布补枪"
        },
        {
          "pts": [
            [
              595,
              555
            ],
            [
              675,
              450
            ],
            [
              740,
              415
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "拿信息即撤"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 805,
          "y": 624,
          "label": "B门烟"
        },
        {
          "type": "molotov",
          "x": 737,
          "y": 604,
          "label": "蓝布火"
        },
        {
          "type": "flash",
          "x": 758,
          "y": 573,
          "label": "B坡/黑屋闪"
        }
      ],
      "markers": [
        {
          "x": 645,
          "y": 530,
          "text": "1",
          "side": "ct"
        },
        {
          "x": 745,
          "y": 550,
          "text": "2",
          "side": "ct"
        },
        {
          "x": 485,
          "y": 375,
          "text": "3",
          "side": "ct"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg《Ancient B 通道与黑屋 CT 前顶控制》",
        "url": "https://bo3.gg/articles/how-to-control-b-lane-on-ancient-cave-and-ct-side-aggression-in-cs2"
      }
    ],
    "adaptationNote": "参考 bo3.gg 黑屋与 B 通道主动控制条件（必须有道具+补枪+撤退线），针对天梯双排精简为 2 人即可发动的反清战术。"
  },
  {
    "id": "anc-tac-ct-3b2a-give-mid",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "重防 3B2A 放中路钓鱼",
    "subtitle": "经济局/半起局反制控中强队 · 缩点交叉收割进点 T",
    "players": "单排极易喊起（全员听得懂）",
    "timing": "半起局（手枪/冲锋枪/沙鹰）或中路连续对枪失利时",
    "callout": "「这把经济不好别跟对面硬抢中了！3B 2A 放中路，缩在包点打近距离交叉，不露头！」",
    "summary": "面对枪法硬、每把必抢中路的 T 方，半起局继续在中路送首杀只会滚雪球。直接放空红屋与中路，把 5 个人压进近距离交叉点（3B2A），等 T 放松警惕切入包点时一波翻盘。",
    "roles": [
      {
        "badge": "1",
        "name": "B 柱子/黑屋口（近战位）",
        "task": "冲锋枪/沙鹰藏柱子死角或黑屋近角，放第一人进点后打交叉侧身。"
      },
      {
        "badge": "2",
        "name": "B 包点蓝板/B 小补枪",
        "task": "留一颗 B 门烟或反清闪，等 T 进了黑屋/B 坡后再突然交闪交叉收割。"
      },
      {
        "badge": "3",
        "name": "B 长深位架枪",
        "task": "拉远距离兜底，专门清跟进的 T 补枪手并防漏人。"
      },
      {
        "badge": "4",
        "name": "A 大殿死角",
        "task": "藏大殿深位，等 T 出 A 大进包点背身时配合甜甜圈双拉。"
      },
      {
        "badge": "5",
        "name": "甜甜圈上口/A CT",
        "task": "退至甜甜圈上口或 A CT，绝不在中路下口白给，专抓从甜甜圈摸上来的 T。"
      }
    ],
    "steps": [
      "【1:52 零声音缩点】全队不往中路交无谓道具（最多红屋晃一下假装有人），迅速落位 3B（柱子+B小+B长）与 2A（大殿+甜甜圈上口）。",
      "【1:30 忍耐钓鱼】T 拿到中路没看到人，通常会误以为 CT 缩防或前压另一侧，开始分头摸黑屋或甜甜圈。",
      "【1:05 交叉收割】无论 T 切黑屋夹 B 还是压甜甜圈夹 A，第一枪手等队友能同时开枪再动手，打完立刻抢对手长枪。",
      "【0:45 捡枪回防】若 3B 没来人、T 全打 A，2A 尽量换 1–2 人拖延，3B 全员提速走警家+黑屋两路反扑。"
    ],
    "unconventional": {
      "trigger": "CT 半起/强起局（MP9/Five-SeveN/鸟狙/沙鹰为主），或长枪局连续 2 局中路对枪吃亏需要换节奏。",
      "cancel": "如果队友执意开局起狙去中路对枪且不肯缩点，立刻取消 3B2A 改回 1A-2中-1黑-1B，避免脱节白给。",
      "counter": "若 T 极其谨慎、在中路拿到信息后把每个死角全用清点火烤干净：近战位听到拔火声立刻提前拉出对枪拼 1 换 1，不要被活活烤死在角落。"
    },
    "fallback": "如果 T 直接 5 人快打 A（我们 2A）：2A 务必利用大殿反清闪换人保时间，3B 立刻派 1 人走黑屋偷背身、2 人走警家快回防。",
    "utilities": [
      "ancient-b-doors-bsite-ct",
      "ancient-ramp-flashes-ct",
      "ancient-a-main-flash-temple-ct"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              560,
              185
            ],
            [
              695,
              260
            ],
            [
              735,
              375
            ]
          ],
          "color": "ct",
          "label": "3B缩点"
        },
        {
          "pts": [
            [
              695,
              260
            ],
            [
              840,
              340
            ]
          ],
          "color": "ct",
          "label": "B长远架"
        },
        {
          "pts": [
            [
              470,
              180
            ],
            [
              345,
              215
            ],
            [
              205,
              245
            ]
          ],
          "color": "ct2",
          "label": "大殿死角"
        },
        {
          "pts": [
            [
              470,
              210
            ],
            [
              350,
              305
            ],
            [
              320,
              365
            ]
          ],
          "color": "ct2",
          "label": "甜甜圈上口"
        },
        {
          "pts": [
            [
              485,
              485
            ],
            [
              485,
              375
            ]
          ],
          "color": "fake",
          "dashed": true,
          "label": "放空诱敌"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 805,
          "y": 624,
          "label": "后期补烟"
        },
        {
          "type": "flash",
          "x": 814,
          "y": 543,
          "label": "反清闪"
        },
        {
          "type": "flash",
          "x": 241,
          "y": 317,
          "label": "大殿闪"
        }
      ],
      "markers": [
        {
          "x": 745,
          "y": 420,
          "text": "1",
          "side": "ct"
        },
        {
          "x": 715,
          "y": 345,
          "text": "2",
          "side": "ct"
        },
        {
          "x": 840,
          "y": 345,
          "text": "3",
          "side": "ct"
        },
        {
          "x": 205,
          "y": 245,
          "text": "4",
          "side": "ct"
        },
        {
          "x": 320,
          "y": 365,
          "text": "5",
          "side": "ct"
        }
      ]
    },
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ],
    "adaptationNote": "参考 B 站战术纸「重两边（3B2A）」变阵，细化为天梯半起/劣势局单排可直接喊起的交叉钓鱼站位。"
  },
  {
    "id": "anc-tac-ct-extinguish-mid-boost",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "灭火强反清中路 / 树位双架偷首杀",
    "subtitle": "破除 T 开局中路火 · 结合非常规架位反抓节奏",
    "players": "双排奇袭 / 长枪破局",
    "timing": "比分胶着关键长枪局，T 习惯开局烧中路或慢清点时",
    "callout": "「对面开局爱烧中路火，我灭中路火快烟直接配红屋闪反抢；或者双排树位双架偷一把首杀！」",
    "summary": "两种低频高回报 CT 破局奇招：① T 习惯烧中路火阻止 CT 前压时，交灭中路火快烟+红屋反清闪强抢拐角；② 在 B/A 侧结合树位或黑屋外非常规双架（如 Refrag 指南中的树位双架）偷取意外首杀。",
    "roles": [
      {
        "badge": "1",
        "name": "中路灭火焰/反清主力",
        "task": "方案 A：红屋吃闪穿灭火烟强清中路拐角；方案 B：作为双架上方枪手架意外枪线拿首杀。"
      },
      {
        "badge": "2",
        "name": "辅助投掷/双架垫脚队友",
        "task": "方案 A：投灭中路火快烟 + 红屋反清闪；方案 B：负责双架垫脚与闪光掩护撤退。"
      },
      {
        "badge": "3",
        "name": "甜甜圈/连接补枪狙",
        "task": "若 T 封红屋则接炸红屋烟雷，架住中路二次交火线。"
      },
      {
        "badge": "4",
        "name": "另一侧单防",
        "task": "以保命拿信息为主，不与对手拼 50/50 枪法。"
      },
      {
        "badge": "5",
        "name": "机动补位",
        "task": "一旦奇袭拿到首杀形成 5v4，立刻全队收紧防线打稳守。"
      }
    ],
    "steps": [
      "【1:53 预判启动】根据对手习惯选一招：若 T 连烧中路火，直接出警家丢灭中路火快烟；若 T 喜欢干拉清常规预瞄位，则双排在树位/黑屋外架起非常规高点。",
      "【1:45 抓住盲区】灭火烟落下同时配红屋反清闪，1 号位直拉拐角抓刚切回步枪的 T；若走树位双架，务必注意影子不要提前暴露，抽完第一枪立刻跳下。",
      "【1:35 拿到即赚】无论哪种奇袭，只要拿到 1 杀变 5v4，全队立刻后撤回标准 1A-2中-1黑-1B 阵型，切忌贪第二杀。",
      "【1:20 切换常规】奇袭后下局马上恢复常规站位，让对手下一局不得不交多余道具排查空点。"
    ],
    "unconventional": {
      "trigger": "关键长枪局需要打破僵局，且观察到对手 T 方开局流程高度固定（如固定烧中路火，或从不抬头看树位双架）。",
      "cancel": "① 树位双架若发现 T 提前扔高爆雷/清点火，或影子位置极易被发现，立刻取消双架落地；② 中路灭火反清若开局已被 T 拐角雷炸残，立刻停止前压。",
      "counter": "若对手迅速适应、反扔闪光反清中路或提前预瞄树位：立刻停止该奇袭，改打 3B2A 缩防或主动 B 坡前顶，持续错位打击对手惯性。"
    },
    "fallback": "灭中路火强反清若遇到 T 3 人抱团架中：拿到 3 人在中路的信息已经足够，1 号位交浅拐角/红屋烟立刻退回连接，喊 A/B 队友做好防夹准备。",
    "utilities": [
      "ancient-block-molly-jungle",
      "ancient-flash-elbow-redroom-ct",
      "ancient-he-redroom-break-ct",
      "ancient-shallow-elbow"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              515,
              175
            ],
            [
              485,
              365
            ],
            [
              455,
              460
            ],
            [
              395,
              565
            ]
          ],
          "color": "ct",
          "label": "灭火强反清中路"
        },
        {
          "pts": [
            [
              385,
              455
            ],
            [
              445,
              480
            ]
          ],
          "color": "ct2",
          "dashed": true,
          "label": "甜甜圈补枪"
        },
        {
          "pts": [
            [
              340,
              260
            ],
            [
              295,
              295
            ],
            [
              235,
              340
            ]
          ],
          "color": "fake",
          "dashed": true,
          "label": "树位双架意外枪线(选)"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 466,
          "y": 471,
          "label": "灭中路火烟"
        },
        {
          "type": "flash",
          "x": 425,
          "y": 568,
          "label": "红屋反清闪"
        },
        {
          "type": "he",
          "x": 492,
          "y": 389,
          "label": "炸红屋烟雷"
        }
      ],
      "markers": [
        {
          "x": 465,
          "y": 455,
          "text": "1",
          "side": "ct"
        },
        {
          "x": 495,
          "y": 355,
          "text": "2",
          "side": "ct"
        },
        {
          "x": 385,
          "y": 455,
          "text": "3",
          "side": "ct"
        },
        {
          "x": 300,
          "y": 280,
          "text": "架",
          "side": "ct"
        }
      ]
    },
    "sources": [
      {
        "label": "Refrag《Ancient 3 个实用双架位》",
        "url": "https://refrag.gg/blog/3-essential-ancient-boosts-for-easy-fragging/"
      },
      {
        "label": "nades.ai 回合索引：Spirit vs FURIA（PGL Major Singapore 2026）",
        "url": "https://nades.ai/matches/6b1c48c2eb8a5d1b9bb3d3a7/spirit-vs-furia-pgl-major-singapore-2026"
      }
    ],
    "adaptationNote": "树位双架原理参考 Refrag 指南（已注明注意脚部与影子暴露风险），中路反制节奏亦参考 nades.ai Spirit vs FURIA 回合道具索引（仅作工具节奏参考，未做逐帧复盘）。"
  },
  {
    "id": "anc-tac-t-pistol-b-ramp-flood",
    "side": "t",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局 B 坡双烟闪 5 人强提 B",
    "subtitle": "3 半甲 + 2 道具手（$800 配装）· 封死 B 小/B 长格洛克贴脸平推",
    "players": "单排可呼 / 5 人提速最稳",
    "timing": "手枪局开局（$800，1:55–1:25）",
    "callout": "「手枪局 3 个半甲，两个工具人买 B 小/B 长烟配进点闪，不拖节奏直接 5 人强提 B 坡！」",
    "summary": "远古遗迹 T 方手枪局容错最高的爆弹打法。2 名道具手用 $800 配齐 B 小烟 + B 长烟 + 遗迹箱进 B 高爆闪，3 名半甲格洛克抱团踩着第一颗高爆闪同时出 B 坡清近点与一二柱，逼迫 CT 远程 USP 手枪穿烟混枪或被迫打人数劣势回防。",
    "roles": [
      {
        "badge": "1",
        "name": "B 坡破点手（半甲）",
        "task": "买 $650 半甲，抢最前身位贴 B 门，等遗迹箱进 B 闪爆开瞬间直冲蓝布与包点近角。"
      },
      {
        "badge": "2",
        "name": "B 坡二号补枪（半甲）",
        "task": "买 $650 半甲，紧跟 1 号位拉大枪线补枪，优先清理 B 柱子后方与黑屋小台。"
      },
      {
        "badge": "3",
        "name": "黑屋侧翼切入（半甲）",
        "task": "买 $650 半甲，视 CT 道具声从 B 门拐入黑屋短道，同步夹击 B 小出口。"
      },
      {
        "badge": "4",
        "name": "B 小烟 + 双闪工具人",
        "task": "买 B 小烟（$300）+ 双闪（$400），B 门贴墙封 B 小烟后补遗迹箱高爆进 B 闪。"
      },
      {
        "badge": "5",
        "name": "B 长烟 + P250 断后包匪",
        "task": "买 B 长烟（$300）+ 闪（$200）+ P250（$300），B 外跳投封 B 长烟后带包进点下黑屋/B 坡包。"
      }
    ],
    "steps": [
      "【买枪分工】3 人买半甲（$650），4 号位买 1 烟 2 闪（$700），5 号位买 1 烟 1 闪 1 把 P250（$800），全队出匪家直奔 B 外。",
      "【1:46 铺烟】4 号位 B 门贴墙扔 B 小烟，5 号位 B 外墙角跳投 B 长烟，3 名半甲在 B 门内静等 1.5 秒避免吃 CT 开局反清雷。",
      "【1:41 高爆进点】双烟即将落地瞬间，4 号位遗迹白箱投出高爆进 B 闪，1/2 号位抱团扑包点，3 号位视情况进黑屋同步合围。",
      "【1:30 下包守包】迅速清掉一二柱下朝 B 坡包，所有人缩近角交叉架枪，利用格洛克近距离高射速打退 CT 警家回防。"
    ],
    "fallback": "若 CT 手枪局直接 3 人压 B 门甩双雷反清导致前排掉血：立刻停步撤回黑屋/匪家，保留剩余闪光直接经中路或匪家转打空虚的 A 点。",
    "utilities": [
      "ancient-b-short-smoke-t",
      "ancient-b-long-smoke-t",
      "ancient-t-flash-bsite-ruins",
      "ancient-cave-flashes-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              494,
              888
            ],
            [
              670,
              760
            ],
            [
              795,
              620
            ],
            [
              792,
              510
            ],
            [
              775,
              420
            ]
          ],
          "color": "t",
          "label": "主提B坡"
        },
        {
          "pts": [
            [
              535,
              875
            ],
            [
              700,
              745
            ],
            [
              820,
              610
            ],
            [
              820,
              495
            ],
            [
              795,
              435
            ]
          ],
          "color": "t2",
          "label": "半甲补枪"
        },
        {
          "pts": [
            [
              670,
              760
            ],
            [
              745,
              610
            ],
            [
              670,
              530
            ],
            [
              695,
              445
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "黑屋夹击"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 722,
          "y": 323,
          "label": "B小烟"
        },
        {
          "type": "smoke",
          "x": 855,
          "y": 323,
          "label": "B长烟"
        },
        {
          "type": "flash",
          "x": 783,
          "y": 440,
          "label": "进B闪"
        }
      ],
      "markers": [
        {
          "x": 795,
          "y": 525,
          "text": "1",
          "side": "t"
        },
        {
          "x": 742,
          "y": 585,
          "text": "2",
          "side": "t"
        },
        {
          "x": 668,
          "y": 538,
          "text": "3",
          "side": "t"
        },
        {
          "x": 842,
          "y": 615,
          "text": "4",
          "side": "t"
        },
        {
          "x": 715,
          "y": 675,
          "text": "5",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Ancient B 爆弹与进点道具",
        "url": "https://nades.ai/zh/ancient/sheets"
      }
    ],
    "adaptationNote": "按 CS2 手枪局 $800 经济精简为 3 半甲 + 2 道具手配置，全部复用本站纯静态烟闪，单排开麦 5 秒即可分配到位。"
  },
  {
    "id": "anc-tac-ct-pistol-mid-b-retake",
    "side": "ct",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局 1A-2中-2B 雷闪反清 B 坡",
    "subtitle": "1 钳子 + 2 半甲 + B 坡雷闪套餐（$800）· 中 B 联动稳吃提速",
    "players": "单排可呼 / 双排 B 区极强",
    "timing": "手枪局开局（$800，1:55–1:15）",
    "callout": "「手枪局 1A-2中-2B，B 区开局直接封 B 门配一颗高伤坡道雷，中路有红屋反清闪，打哪边另一个点立刻保枪线回防！」",
    "summary": "远古遗迹 CT 手枪局最稳的 1A-2中-2B 阵型。1 名工具人买拆弹器配烟保障残局，B 区用 B 门烟 + 纯左键 B 坡消耗雷直接炸残抱团的格洛克，配合黑屋反清闪刷屏，同时中路 2 人既能反清抢中又能 4 秒极速补防 A/B。",
    "roles": [
      {
        "badge": "1",
        "name": "B 坡道具主守（雷+闪+烟）",
        "task": "买 B 门烟（$300）+ HE（$300）+ 闪（$200），开局封 B 门并听脚步顺手甩纯左键 B 坡消耗雷。"
      },
      {
        "badge": "2",
        "name": "黑屋/B 柱副防（半甲）",
        "task": "买 $650 半甲，站黑屋或柱子架枪，听到上坡脚步喊 1 号位补闪拉出收割残血。"
      },
      {
        "badge": "3",
        "name": "中路红屋步枪（半甲/双枪）",
        "task": "买半甲（$650）或双枪配闪，开局在红屋收信息，必要时给红屋反清拐角闪稳住中路。"
      },
      {
        "badge": "4",
        "name": "甜甜圈枢纽（钳子+烟）",
        "task": "买拆弹器（$400）+ 烟（$300），兼顾中路与 A 大补防，确保全队手枪局必有钳子。"
      },
      {
        "badge": "5",
        "name": "A 区单防信息位（半甲）",
        "task": "买 $650 半甲，站 A 大殿/甜甜圈边缘只拿信息不硬拼，确认打 B 立刻从警家绕后或补中。"
      }
    ],
    "steps": [
      "【买枪分工】2/3/5 号位买半甲（$650），4 号位买拆弹器 + 烟（$700），1 号位买烟 + 手雷 + 闪（$800）。",
      "【1:50 开局控 B】1 号位封 B 门快烟或警家固定 B 坡烟拖延，听见 B 门脚步立刻从 B 柱扔纯左键 B 坡消耗雷砸残前排。",
      "【1:42 反清刷屏】若 T 硬顶烟出坡，2 号位吃黑屋反清 B 坡闪拉出补枪；若 T 抢中路，3 号位用红屋反清闪逼退拐角。",
      "【1:20 抱团回防】一旦确认 T 重兵打 A，5 号位保命退大殿等 4 号位带钳子与中路队友同步警家回防。"
    ],
    "fallback": "若开局 B 门零动静且中路红屋烟秒落：1 号位立刻留一颗烟撤回 B 柱守点，3/4 号位收缩甜甜圈与红屋死角防中路夹击，绝不干拉混烟。",
    "utilities": [
      "ancient-b-doors",
      "ancient-heaven-hes-ct",
      "ancient-ramp-flashes-ct",
      "ancient-flash-elbow-redroom-ct"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              518,
              132
            ],
            [
              685,
              225
            ],
            [
              765,
              390
            ],
            [
              770,
              445
            ]
          ],
          "color": "ct",
          "label": "B坡雷闪防"
        },
        {
          "pts": [
            [
              518,
              132
            ],
            [
              505,
              250
            ],
            [
              486,
              355
            ]
          ],
          "color": "ct2",
          "label": "红屋控中"
        },
        {
          "pts": [
            [
              518,
              132
            ],
            [
              355,
              215
            ],
            [
              275,
              255
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "A单防信息"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 805,
          "y": 624,
          "label": "B门烟"
        },
        {
          "type": "he",
          "x": 742,
          "y": 562,
          "label": "B坡雷"
        },
        {
          "type": "flash",
          "x": 838,
          "y": 505,
          "label": "B坡闪"
        },
        {
          "type": "flash",
          "x": 425,
          "y": 568,
          "label": "红屋闪"
        }
      ],
      "markers": [
        {
          "x": 765,
          "y": 418,
          "text": "1",
          "side": "ct"
        },
        {
          "x": 662,
          "y": 485,
          "text": "2",
          "side": "ct"
        },
        {
          "x": 486,
          "y": 342,
          "text": "3",
          "side": "ct"
        },
        {
          "x": 340,
          "y": 420,
          "text": "4",
          "side": "ct"
        },
        {
          "x": 265,
          "y": 245,
          "text": "5",
          "side": "ct"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Ancient CT 反清雷闪合集",
        "url": "https://nades.ai/zh/ancient/sheets"
      }
    ],
    "adaptationNote": "标准手枪局 1 钳子 + 3 半甲 + 1 全道具手配装，保证每把既有拆弹保障又能靠纯左键雷闪直接惩治 Rush B。"
  }
];

const ANCIENT_PLAYSTYLES = [
  {
    "id": "anc-play-t-std-mid-open",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 中路",
    "zone": "中路",
    "title": "T 中路开局标准控图（红屋烟 + 拐角雷 + 自助闪）",
    "choice": "好身位直接扔红屋快烟，身位差则停石柱角扔红屋固定点烟；进拐角先炸红屋前中路消耗雷，再借中路自助闪拉出清凹槽与甜甜圈下口。",
    "info": "听 CT 是否投拐角快烟、红屋前有没有脚步/炸烟雷声音；若红屋烟刚落就被炸散，立即报「红屋/连接至少 1–2 人重中」。",
    "risk": "最容易吃到 CT 开局拐角快烟后配红屋反清闪的双人反清，或在拐角拿雷时被 CT 干拉红屋提前枪打死。",
    "retreat": "未拿到中路前先贴拐角左墙保掩体，吃闪或残血立刻退回拐角水池后，切忌混拐角烟硬出。",
    "utilities": [
      "ancient-red-room",
      "ancient-redroom-tspawn-t",
      "ancient-he-topmid-elbow-t",
      "ancient-mid-flashes-t"
    ],
    "sourceNote": "参考 nades.ai 红屋烟+中路闪组合，适配单双排自给自足流程。",
    "sources": [
      {
        "label": "nades.ai 组合：红屋烟 + 中路闪抢中",
        "url": "https://nades.ai/ancient/combos/mid-take-red-room-smoke-mid-flash"
      }
    ]
  },
  {
    "id": "anc-play-t-std-cave-take",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 黑屋",
    "zone": "黑屋",
    "title": "T 黑屋中期切入与控制权争夺",
    "choice": "先确认中路已封红屋或队友架住红屋，再从 T 出生点/中路补黑屋烟遮视野，贴墙吃黑屋清点闪扫掉黑屋拐角与小台架枪位。",
    "info": "听黑屋内部是否交防 Rush 火、B 坡是否已传出 B 门烟；若黑屋空无一人且 B 小静默，马上喊 B 坡队友同步夹 B。",
    "risk": "进黑屋时最怕红屋或甜甜圈没被封/架死被抄屁股，以及黑屋右侧近角藏冲锋枪/霰弹枪阴人。",
    "retreat": "摸黑屋发现 2 人以上交叉或被反清闪白到，立刻沿着黑屋入口退回中路凹槽，改架黑屋反前压，绝不在狭窄通道 1 打 2。",
    "utilities": [
      "ancient-jaguar-smokes-t",
      "ancient-cave-flashes-t"
    ],
    "sourceNote": "参考 B 站战术纸黑屋控制思路，强化单排防背身细节。",
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ]
  },
  {
    "id": "anc-play-t-std-mid-pivot",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 中路",
    "zone": "中路",
    "title": "T 控中后双线摇摆：架断回防与定终局",
    "choice": "拿下中路 1:15 左右不要傻站露头，占住凹槽/中路台阶架死红屋门与甜甜圈下口，根据 A/B 哪边道具交得多，决定补甜甜圈烟转黑屋，或直接破甜甜圈夹 A。",
    "info": "数清 CT 在 B 坡交的火雷数量与时间；若 B 坡连交两颗烟+火，说明 CT 重 B，果断喊队友甜甜圈+A 大夹 A。",
    "risk": "控下中路后单排最容易犯的错是「久架不动被黑屋或红屋同时两面夹死」，或者没补烟硬穿红屋送残局。",
    "retreat": "红屋烟散前 3 秒必须决定进黑屋、压甜甜圈还是退拐角，绝不在空旷中路广场等烟散被大狙架死。",
    "utilities": [
      "ancient-donut-smokes-t",
      "ancient-jaguar-smokes-t",
      "ancient-mid-flashes-t"
    ],
    "sourceNote": "天梯单双排中路指挥核心习惯（中路控完必须 15 秒内给方向）。",
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ]
  },
  {
    "id": "anc-play-t-std-cave-lurk",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 黑屋",
    "zone": "黑屋",
    "title": "T 黑屋静音单摸断回防（打 A 时的杀手锏）",
    "choice": "队友准备打 A 或在中路造声时，你单人静步压至黑屋拐角不交道具、不开枪；等 A 点响起爆弹与交火后 3–4 秒，再静步摸出黑屋抓 B 区往中路/警家回防的背身。",
    "info": "听到 B 小急促脚步往警家方向跑就是最佳出黑屋信号；若听到 B 包点近处还有道具声，说明主 B 没走，先架住别急着全拉。",
    "risk": "单排最怕「队友在 A 还没动手你就先在黑屋交火送首杀」，或者队友在 A 全死光你还缩在黑屋没发挥作用。",
    "retreat": "摸出黑屋拿到 1 个回防背身即可，若 A 点已下包马上卡住 B 小/红屋方向拖时间，别贪心冲警家送双杀。",
    "utilities": [
      "ancient-cave-flashes-t",
      "ancient-b-short-smoke-t"
    ],
    "sourceNote": "天梯单排黑屋单摸标准节奏（核心：先等队友声音，再动手）。",
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ]
  },
  {
    "id": "anc-play-t-std-edge-support",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · B坡 / A外",
    "zone": "B坡/A外",
    "title": "T 边路单排兜底：架前压 + 补核心爆弹烟",
    "choice": "当队友已经抢走中路与黑屋位置时，你主动去 B 外或 A 台阶防 CT 开局前压，同时背好本侧核心固定烟（B 小/B 长烟或 A 警家/甜甜圈烟），中期一声喊就能启动爆弹。",
    "info": "B 外听蓝布有没有火雷与 B 门烟；A 外听 A 厅有没有脚步或大殿反清闪，及时给中路队友报「边路安全/可能重防」。",
    "risk": "单人架边路时切忌离掩体太近吃瞬爆闪白给，也不要在没确认黑屋安全时站在 B 门外低头瞄烟。",
    "retreat": "看到边路 2 人以上前压立刻退回匪家斜坡呼叫中路队友夹击，保住自己手里那颗决定胜负的包点烟。",
    "utilities": [
      "ancient-b-short-smoke-t",
      "ancient-b-long-smoke-t",
      "ancient-a-ct-smoke-t",
      "ancient-a-donut-smoke-t",
      "ancient-t-flash-bsite-ruins"
    ],
    "sourceNote": "天梯单排高胜率补位心法（全用站内纯静态单点烟，不挑身位）。",
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ]
  },
  {
    "id": "anc-play-t-unc-mid-break-elbow",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · 中路",
    "zone": "中路",
    "title": "T 中路反炸拐角烟主动抢贴脸对枪",
    "choice": "面对 CT 每把开局封拐角快烟，你提前在拐角手捏反炸烟雷，烟刚铺开立刻炸散并同步吃中路闪拉出，专抓正在切燃烧弹或毫无防备的红屋/凹槽 CT。",
    "info": "听 CT 拐角烟落地声立刻数 1 秒出手；炸开瞬间优先扫红屋口和凹槽，确认是否有大狙直架。",
    "risk": "若 CT 甜甜圈与红屋双架等你炸烟，裸拉会直接撞进双交叉火力。",
    "retreat": "炸烟后若瞬间看到 2 把枪或狙击红点，立刻缩回拐角左墙补闪转黑屋/A 外，别二段干拉。",
    "unconventional": {
      "trigger": "连续 2 局 CT 开局封拐角烟后立刻大胆切道具前压中路凹槽，或只靠一颗拐角烟单守中路。",
      "cancel": "开局听到红屋+甜甜圈同时交出双反清闪/重脚步，说明 CT 这把本来就重兵反清中路，立刻取消炸烟对拼。",
      "counter": "若 CT 开始故意在拐角烟后架预瞄等你炸烟：下局停止炸烟，改在烟后静步摸黑屋或直接爆弹打 B，让 CT 在中路干架 18 秒。"
    },
    "utilities": [
      "ancient-elbow-hes-t",
      "ancient-mid-flashes-t",
      "ancient-redroom-tspawn-t"
    ],
    "sourceNote": "结合站内 T 拐角反炸烟雷与天梯单双排反制习惯整理。",
    "sources": [
      {
        "label": "nades.ai 组合：红屋烟 + 中路闪抢中",
        "url": "https://nades.ai/ancient/combos/mid-take-red-room-smoke-mid-flash"
      }
    ]
  },
  {
    "id": "anc-play-t-unc-cave-extinguish",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · 黑屋",
    "zone": "黑屋",
    "title": "T 借 B 坡灭火快烟极速钻黑屋偷侧身",
    "choice": "好身位时用蓝布灭火快烟瞬间扑灭 CT 防 Rush 火，不减速直接从蓝布左切钻进黑屋，专抓正往 B 坡扔消耗雷或侧身架 B 门的 CT。",
    "info": "进黑屋前盯紧烟雾左缘与小台声音；若黑屋空虚但听到 B 坡后方枪声，立刻反切黑屋出 B 小打 B 包侧身。",
    "risk": "最怕 CT 第二颗高爆雷正好落在蓝布入口炸你半血，或黑屋里早已蹲着一把近战步枪/冲锋枪。",
    "retreat": "若灭火烟落偏未盖住火、或一探头被黑屋近点扫残，马上退回 B 外墙角保命，切勿半血强钻黑屋。",
    "unconventional": {
      "trigger": "观察到 CT 主 B 开局只会按固定公式先烧蓝布火再捏手雷，且黑屋队友爱去帮中路。",
      "cancel": "CT 开局直接封出 B 门快烟遮死视野，或前一把已经用过被针对时立刻取消。",
      "counter": "若 CT 改成先丢 B 坡反清闪再守黑屋口：背闪穿入太亏，立刻改打中路红屋默认，迫使 CT 白交 B 侧道具。"
    },
    "utilities": [
      "ancient-block-molly-heaven",
      "ancient-cave-flashes-t"
    ],
    "sourceNote": "结合站内 T B 外蓝布灭火快烟的天梯奇袭打法假设。",
    "sources": [
      {
        "label": "bo3.gg《Ancient B 通道与黑屋 CT 前顶控制》",
        "url": "https://bo3.gg/articles/how-to-control-b-lane-on-ancient-cave-and-ct-side-aggression-in-cs2"
      }
    ]
  },
  {
    "id": "anc-play-t-unc-redroom-edge",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · 中路",
    "zone": "中路",
    "title": "T 静音贴红屋烟边缘抓 CT 炸烟/切道具时机",
    "choice": "红屋快烟落地后不急着进黑屋或甜甜圈，借中路闪压到红屋前楼梯右侧贴烟潜伏，等 CT 试图炸红屋烟、或烟散前一秒混出偷死中路/连接回防 CT。",
    "info": "听到红屋门内切雷拉环声或脚步靠近门框，就是烟散/炸烟前的绝佳出枪时机。",
    "risk": "若甜甜圈 CT 没被队友架住，你贴红屋前会被甜甜圈侧身直接收掉；且容易被红屋盲穿烟打死。",
    "retreat": "必须先确认队友封了甜甜圈烟或架住甜甜圈；偷到 1 杀立刻穿红屋进连接打乱 CT 阵型，若没机会烟散前 2 秒滑回凹槽。",
    "unconventional": {
      "trigger": "发现 CT 红屋步枪爱在红屋烟后频繁切道具补拐角烟，或甜甜圈队友总是提前回防放空红屋侧。",
      "cancel": "甜甜圈方向传来狙击开镜/持续枪声且无人帮架，或红屋直接飞出燃烧弹清楼梯，立刻撤离。",
      "counter": "若 CT 开始习惯往红屋烟前扫射穿烟：立刻改去黑屋或甜甜圈，利用 CT 在红屋浪费子弹和注意力的瞬间转点。"
    },
    "utilities": [
      "ancient-red-room",
      "ancient-donut-smokes-t",
      "ancient-mid-flashes-t"
    ],
    "sourceNote": "天梯中路单双排高收益心理博弈（练习假设：必须先解决甜甜圈侧身威胁）。",
    "sources": [
      {
        "label": "nades.ai 组合：红屋烟 + 中路闪抢中",
        "url": "https://nades.ai/ancient/combos/mid-take-red-room-smoke-mid-flash"
      }
    ]
  },
  {
    "id": "anc-play-t-unc-b-boost-cheetah",
    "side": "t",
    "style": "unconventional",
    "role": "T 双排 · 黑屋 / B 外",
    "zone": "黑屋",
    "title": "T 双排 B 外箱子双架抽 B 长 & 黑屋外跳看",
    "choice": "双排在 B 外底部墙角由队友垫脚双架上箱，拿意外高位直抽 B 长远点架枪 CT；或中期在黑屋外做非常规跳看/双架白嫖黑屋与 B 小信息。",
    "info": "双架上去 2 秒内没看到 B 长露人，即可基本判断 CT 没放远点狙/步枪直架 B 长，果断下来转黑屋或 B 坡。",
    "risk": "B 外双架时一旦 CT 扔 B 门快烟会完全遮挡视线，且若队友没架好蓝布口容易两人一起吃穿射。",
    "retreat": "开完 1–2 枪不管中不中立刻跳下箱子换位，绝不留在原地等 CT 拉出来反抽爆头线。",
    "unconventional": {
      "trigger": "双排开局手里有大狙或步枪手感火热，且前几局 CT 喜欢站 B 长远点直架蓝布入口。",
      "cancel": "CT 开局秒落 B 门快烟或直接双雷炸 B 外入口，立刻放弃双架。",
      "counter": "若 CT 第二次开始预瞄 B 外双架高位：本半场彻底封存此点，改成蓝布低位静音摸黑屋打时间差。"
    },
    "utilities": [
      "ancient-b-long-smoke-t",
      "ancient-construction"
    ],
    "sourceNote": "参考 Refrag《Ancient 3 个实用双架位》（Bottom B Boxes & Outside Cheetah），适配天梯双排。",
    "sources": [
      {
        "label": "Refrag《Ancient 3 个实用双架位》",
        "url": "https://refrag.gg/blog/3-essential-ancient-boosts-for-easy-fragging/"
      }
    ]
  },
  {
    "id": "anc-play-ct-std-mid-rifle",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · 中路",
    "zone": "中路",
    "title": "CT 中路红屋步枪标准控图（同站位烟闪联动）",
    "choice": "好身位开局丢拐角快烟；平时站红屋门口左墙蜡烛同站位，既能纯左键补拐角烟，又能原地扔红屋反清拐角闪，零走位切换攻防。",
    "info": "听到拐角雷飞来先小退半步避伤；听红屋烟是否落地、拐角有没有拉栓或密集脚步，立刻报「T 抢中人数」。",
    "risk": "开局硬站红屋前台阶最容易吃 T 拐角中路消耗雷（职业 18% 回合使用）直接掉 50+ 血，甚至被补闪秒杀。",
    "retreat": "若红屋烟落地且连接没队友帮炸烟，不要干穿红屋烟送人头，直接退回红屋阶梯/连接口架过点或呼甜甜圈双人反清。",
    "utilities": [
      "ancient-elbow",
      "ancient-elbow-redroom-smoke-ct",
      "ancient-flash-elbow-redroom-ct",
      "ancient-ct-molly-elbow-topmid"
    ],
    "sourceNote": "站内红屋补拐角烟与反清闪完全同站位，单排 CT 守中路必练核心循环。",
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ]
  },
  {
    "id": "anc-play-ct-std-bramp-rifle",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · B 坡",
    "zone": "B坡",
    "title": "CT B 坡步枪开局拖延与二次补 B 门烟",
    "choice": "开局从 B 小/包点先交蓝布防 Rush 火 + 消耗雷（好身位给 B 门快烟），首轮烟火快结束时退到 B 包点蓝板后纯左键安全补第二颗 B 门烟。",
    "info": "听蓝布火有没有被灭火烟扑灭（扑灭 = 极可能强冲黑屋/B 坡）；听 B 门外是否有站位扔 B 小/B 长烟的脚步停顿。",
    "risk": "贪心留在蓝布近点对枪最容易吃到 T 满编 B 坡闪一波融化，导致 B 点瞬间失守且少人回防。",
    "retreat": "手头火雷交完立刻退柱子/蓝板，被爆弹封住 B 小与 B 长时，利用柱子掩体或退 B 小打补枪拖到队友到位。",
    "utilities": [
      "ancient-heaven-molotovs-ct",
      "ancient-heaven-hes-ct",
      "ancient-b-doors",
      "ancient-b-doors-bsite-ct"
    ],
    "sourceNote": "对应站内修正后的 B 坡火雷与 B 包纯左键补 B 门烟，单排主 B 最稳模板。",
    "sources": [
      {
        "label": "bo3.gg《Ancient B 通道与黑屋 CT 前顶控制》",
        "url": "https://bo3.gg/articles/how-to-control-b-lane-on-ancient-cave-and-ct-side-aggression-in-cs2"
      }
    ]
  },
  {
    "id": "anc-play-ct-std-bramp-crossfire",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · B 坡 / 黑屋",
    "zone": "B坡",
    "title": "CT B 坡与黑屋交叉防守（丢坡不硬拼）",
    "choice": "当你和队友一守 B 坡一守黑屋时，把蓝布入口视作预警区而非死守区；一旦 T 拿到蓝布，立刻与黑屋/B 小队友缩成柱子+B 长或黑屋口+B 小双交叉。",
    "info": "黑屋队友报黑屋静默但 B 门外响烟，90% 是纯 B 坡爆弹；若中路先交火再转黑屋，优先把枪线转向黑屋出口。",
    "risk": "单排最容易和路人站成「单线逐个对枪」（例如蓝布位先阵亡，黑屋队友还在看中路），完全浪费 2B 交叉优势。",
    "retreat": "在 B 坡看到 2 人以上同时拉出，交 B 坡反清闪往柱子后/B 小退，让队友打你退出来的第一波追击背身。",
    "utilities": [
      "ancient-ramp-flashes-ct",
      "ancient-heaven-flashes-ct",
      "ancient-b-doors-bsite-ct"
    ],
    "sourceNote": "参考 bo3.gg B 通道交叉与撤退原则（绝不丢掉第一血导致 B 点崩盘）。",
    "sources": [
      {
        "label": "bo3.gg《Ancient B 通道与黑屋 CT 前顶控制》",
        "url": "https://bo3.gg/articles/how-to-control-b-lane-on-ancient-cave-and-ct-side-aggression-in-cs2"
      }
    ]
  },
  {
    "id": "anc-play-ct-std-awp-bramp",
    "side": "ct",
    "style": "standard",
    "role": "CT 狙击 · B 坡",
    "zone": "B坡",
    "title": "CT B 坡狙击开局首杀与一枪即退链",
    "choice": "开局优先站 B 长/东坡远点或借蓝布掩体直架 B 门缝/蓝布口，只打高把握第一枪，无论打中与否立刻撤离换位（退柱子后、B 长深位或直接经警家轮换去中/A）。",
    "info": "听到 B 门快烟落地前没看到人，或看到 T 往蓝布丢灭火烟，立刻切刀拉远距离，切勿近距离端狙吃闪。",
    "risk": "贪第二枪最容易被 T B 坡高爆闪全白带走大狙，或者被蓝布+黑屋同时夹死在 B 坡上。",
    "retreat": "标准撤退链：蓝布/东坡开第一枪 → 立刻退 B 长远点架过点 → 若 T 封 B 长烟，直接绕 B 警家走廊回中路/甜甜圈打二线狙。",
    "utilities": [
      "ancient-b-doors",
      "ancient-ramp-flashes-ct",
      "ancient-b-doors-bsite-ct"
    ],
    "sourceNote": "CT 狙 B 坡位实用思路：核心原则是「一枪换位，绝不把 4750 刀埋在蓝布」。",
    "sources": [
      {
        "label": "bo3.gg《Ancient B 通道与黑屋 CT 前顶控制》",
        "url": "https://bo3.gg/articles/how-to-control-b-lane-on-ancient-cave-and-ct-side-aggression-in-cs2"
      }
    ]
  },
  {
    "id": "anc-play-ct-std-awp-donut",
    "side": "ct",
    "style": "standard",
    "role": "CT 狙击 · 甜甜圈",
    "zone": "甜甜圈",
    "title": "CT 甜甜圈狙击：中路—A 区双向协防中枢",
    "choice": "开局先在甜甜圈下口配合红屋队友直架中路拐角（若红屋封烟则收至甜甜圈中段架过点）；1:15 后视信息平滑切回甜甜圈上口协防 A 大，做到一把狙看两条主道。",
    "info": "红屋步枪报 T 封甜甜圈烟时，立刻退回甜甜圈上口架 A 大/穿烟时机；若 A 单防报 A 厅密集脚步，2 秒内就能转口直架 A 包点。",
    "risk": "留在甜甜圈下口太久容易被 T 中路自助闪白死，或被中路+A 大双向夹在甜甜圈里进退两难。",
    "retreat": "在甜甜圈下口开完一枪立刻拉回上口或经 A CT 退警家，利用警家高爆回防闪重新架回包点。",
    "utilities": [
      "ancient-elbow",
      "ancient-flash-elbow-redroom-ct",
      "ancient-a-retake-flash-jt-ct",
      "ancient-ct-flash-donut-donut"
    ],
    "sourceNote": "CT 狙甜甜圈位实用思路：发挥 Ancient 甜甜圈 2 秒切援 A/中路的天然枢纽优势。",
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ]
  },
  {
    "id": "anc-play-ct-std-awp-a-rotate",
    "side": "ct",
    "style": "standard",
    "role": "CT 狙击 · A 点轮换",
    "zone": "A区",
    "title": "CT 狙击 A 点大殿 / 警家轮换控图与保枪判断",
    "choice": "根据开局身位在「A 大殿远点」「A CT 门口」「警家转中/B」之间动态轮换：前期在大殿直架 A 大口偷第一枪，若 A 静默且 B/中交火，立刻提狙走警家快轮换补中路或 B 长。",
    "info": "若看到 A 警家烟+甜甜圈烟同步起手，说明 T 满编打 A；立刻切大殿反清闪打断节奏并保命退大殿深位/警家。",
    "risk": "端着大狙硬站 A 包点箱后极易被双烟隔死成活靶子，既打不到人又退不出去。",
    "retreat": "A 大殿抽一枪即退警家；若沦为 2v4 劣势且队友还没到，优先保大狙不强行回防，保住下一局防守上限。",
    "utilities": [
      "ancient-a-main-flash-temple-ct",
      "ancient-a-main-flash-act-ct",
      "ancient-a-retake-flash-jt-ct",
      "ancient-ct-smoke-amain-bigbox"
    ],
    "sourceNote": "CT 狙 A 点轮换位打法，配合站内大殿 0 误伤反清闪与警家回防闪。",
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ]
  },
  {
    "id": "anc-play-ct-unc-mid-break-redroom",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 步枪 · 中路",
    "zone": "中路",
    "title": "CT 连接 / 甜甜圈炸红屋烟反打中路推进",
    "choice": "T 习惯封完红屋快烟就大胆提枪冲中路时，你提前站在连接/甜甜圈位左右键跳投炸红屋烟雷，烟雾炸散瞬间与红屋或甜甜圈队友同步拉出，直接打光毫无防备的过点 T。",
    "info": "听到 T 红屋快烟落地的瞬间立刻丢炸烟雷，最好同步让红屋队友补一颗反清闪，防 T 拐角步枪架烟。",
    "risk": "若 T 没冲中路而是在拐角架着狙等你炸烟，裸拉中路会直接送首杀。",
    "retreat": "炸烟瞬间只瞄 1 秒确认有人再开枪；若看到对方拐角有大狙直架，立刻退回连接掩体交补拐角烟。",
    "unconventional": {
      "trigger": "连续 2 局 T 只要封出红屋快烟就直接不搜点冲中路/抢黑屋，形成肌肉记忆。",
      "cancel": "己方开局中路已掉人变 4v5，或你身上血量低于 40 没道具配合时，直接取消炸烟反打。",
      "counter": "若 T 开始学乖、封完红屋烟故意在拐角架着等你炸烟：下局改为假炸不拉、或者留雷给黑屋/B 坡，反向浪费 T 的时间。"
    },
    "utilities": [
      "ancient-he-redroom-break-ct",
      "ancient-flash-elbow-redroom-ct",
      "ancient-elbow-redroom-smoke-ct"
    ],
    "sourceNote": "对应站内 nades.ai 连接炸红屋烟雷（349× 职业投掷），单双排破 T 中路节奏神技。",
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ]
  },
  {
    "id": "anc-play-ct-unc-bramp-cave-push",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 步枪 · B 坡 / 黑屋",
    "zone": "B坡",
    "title": "CT B 坡步枪配合 B 门烟 + 反清闪前压黑屋",
    "choice": "当 T 连续慢控中路放空 B 坡时，借开局 B 门烟（或深坡烟）遮住 B 外视野，吃队友/自己一颗 B 坡反清闪顺蓝布直接顶进黑屋甚至黑屋中路口，拿清 B 外与中路侧身信息。",
    "info": "顶到黑屋口听到中路大量脚步往甜甜圈去，立刻报「B 全空，A/中重防」；若发现单摸 T 直接收人头撤回。",
    "risk": "单排没队友补枪时硬顶黑屋，一旦撞上 T 2 人静音架前压会直接白给并丢掉整个 B 区。",
    "retreat": "拿到「黑屋空」的信息或拿到 1 杀后立刻原路缩回 B 包点/柱子，绝不贪心去匪家逛街。",
    "unconventional": {
      "trigger": "T 连续 2 局开局 20 秒内 B 坡完全无声、都在中路慢磨，且己方 B 侧有烟+闪可用。",
      "cancel": "听到 B 外有脚步、灭火烟落地，或队友中路开局直接掉人需要你稳守包点时，立刻取消前顶。",
      "counter": "若 T 开始留 1 人在 B 门/黑屋口死架防前压：第一眼看到架枪人影立刻缩回不硬拼，下把恢复被动 B 包补烟体系。"
    },
    "utilities": [
      "ancient-b-doors",
      "ancient-deep-ramp",
      "ancient-ramp-flashes-ct",
      "ancient-heaven-flashes-ct"
    ],
    "sourceNote": "参考 bo3.gg 黑屋前顶条件，严格限定触发与撤退红线。",
    "sources": [
      {
        "label": "bo3.gg《Ancient B 通道与黑屋 CT 前顶控制》",
        "url": "https://bo3.gg/articles/how-to-control-b-lane-on-ancient-cave-and-ct-side-aggression-in-cs2"
      }
    ]
  },
  {
    "id": "anc-play-ct-unc-awp-bramp-deep",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 狙击 · B 坡",
    "zone": "B坡",
    "title": "CT 狙击开局抢 B 深坡 / 黑屋口非常规直架",
    "choice": "开局拿到极佳 B 身位且不想按常规站 B 长时，叫步枪队友给蓝布火或 B 门烟掩护，你直接提狙拉到 B 坡近台/黑屋口非常规角度直架蓝布过点，专偷习惯预瞄 B 长的 T 突破手。",
    "info": "听到蓝布外有单人脚步加速且无闪光前兆时果断架死第一枪；一旦看到闪光抛物线立刻背身撤退。",
    "risk": "非常规前点没有二次掩体，一旦空枪或同时拉出 2 人极易当场掉狙。",
    "retreat": "只开 1 枪！不管中不中，开枪瞬间切刀往柱子/B 长撤，后续本局回到安全远点打残局。",
    "unconventional": {
      "trigger": "拿到 CT 最佳 B 身位、己方经济充裕，且前 2 局对手习惯干拉出蓝布直接预瞄 B 长/柱子。",
      "cancel": "身位靠后到达慢了半拍，或开局看到 T 直接交蓝布高爆闪/灭火烟提速，立刻取消前点直架退回 B 长。",
      "counter": "若对手开始开局先往蓝布近角丢清点雷或双拉反清：整场不再用此非常规点，改去甜甜圈/A 大轮换。"
    },
    "utilities": [
      "ancient-heaven-molotovs-ct",
      "ancient-ramp-flashes-ct"
    ],
    "sourceNote": "CT B 坡狙低频首杀变招（天梯单双排奇袭假设，每半场最多 1–2 次）。",
    "sources": [
      {
        "label": "bo3.gg《Ancient B 通道与黑屋 CT 前顶控制》",
        "url": "https://bo3.gg/articles/how-to-control-b-lane-on-ancient-cave-and-ct-side-aggression-in-cs2"
      }
    ]
  },
  {
    "id": "anc-play-ct-unc-awp-donut-pop",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 狙击 · 甜甜圈",
    "zone": "甜甜圈",
    "title": "CT 甜甜圈狙击吃不白闪主动反清中路",
    "choice": "打破 T 以为狙击只会在甜甜圈缩着架枪的惯性：与红屋步枪约好，让红屋队友扔一颗不白队友中路瞬爆闪（或红屋反清闪），你直接在闪爆刹那从甜甜圈下口拉出直抽中路凹槽/拐角。",
    "info": "闪爆瞬间先扫拐角跳台与中路台阶；若抽死中路主力，立刻和红屋队友锁死中路信息，腾出人手重防 A/B。",
    "risk": "如果红屋闪扔慢了半拍、或 T 提前交拐角烟遮死视野，拉出甜甜圈会白白暴露狙击位置。",
    "retreat": "只抽 1 枪立刻缩回甜甜圈上口防 A 大快攻，避免被拐角补枪手换掉大狙。",
    "unconventional": {
      "trigger": "双排打中路+甜甜圈配合，且 T 习惯每把在中路凹槽大摇大摆对枪/切道具。",
      "cancel": "T 开局直接秒封甜甜圈快烟或中路双人架反闪，立刻取消拉出，老实退回上口协防 A。",
      "counter": "若 T 开始在拐角背闪架甜甜圈：下局改为红屋步枪单独拿信息、你直接提狙去 B 坡或 A 大错位打击。"
    },
    "utilities": [
      "ancient-flash-elbow-redroom-ct",
      "ancient-he-redroom-break-ct",
      "ancient-ct-flash-donut-donut"
    ],
    "sourceNote": "结合站内红屋反清闪与炸红屋烟雷，打造双排甜甜圈狙主动进攻变招。",
    "sources": [
      {
        "label": "B 站《CS2 战术纸——Ancient 远古遗迹篇》",
        "url": "https://www.bilibili.com/opus/1036067895641112577"
      }
    ]
  },
  {
    "id": "anc-play-ct-unc-awp-b-to-a-lure",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 狙击 · A 点轮换",
    "zone": "A区",
    "title": "CT 狙击 B 坡露狙偷一枪后无声大轮换回 A 反钓鱼",
    "choice": "开局故意去 B 坡露大狙声音（甚至偷掉 1 人或架空一枪），让 T 报出「大狙在 B」的假定信息；随后你立刻交由 B 步枪补 B 门烟兜底，自己静音走警家快速轮换到 A 大殿/A CT，专等避开大狙转打 A 的 T 自投罗网。",
    "info": "B 坡露完狙后若 15 秒内 B 门静默且中路开始向甜甜圈靠拢，90% 是 T 听到大狙在 B 决定避战转 A，此时你正好在大殿稳稳架死 A 大口。",
    "risk": "如果 B 步枪队友没沟通好、在你走后硬压 B 坡白给，B 点会瞬间崩盘。",
    "retreat": "轮换到 A 偷完第一枪后立刻交大殿反清闪退警家，配合队友打人数优势回防。",
    "unconventional": {
      "trigger": "上把或本局初段你在 B 坡拿了狙击首杀，T 明显开始怕 B 坡、倾向听到大狙在哪就打另一边。",
      "cancel": "B 坡开局直接响起 B 小+B 长双烟全员提速，立刻留在 B 长打完本波防守，切勿中途跑路卖队友。",
      "counter": "若 T 留单摸在 B 坡持续纠缠确认你有没有走：让 B 步枪用补烟+脚步稳住，你轮换到甜甜圈上口兼顾中路与 A，随时可双向补位。"
    },
    "utilities": [
      "ancient-b-doors-bsite-ct",
      "ancient-a-main-flash-temple-ct",
      "ancient-a-retake-flash-jt-ct"
    ],
    "sourceNote": "CT 狙在 B 坡/甜甜圈/A 间轮换的天梯信息博弈打法（单排只需发一句「我狙去 A 了」即可联动）。",
    "sources": [
      {
        "label": "nades.ai 回合索引：Spirit vs FURIA（PGL Major Singapore 2026）",
        "url": "https://nades.ai/matches/6b1c48c2eb8a5d1b9bb3d3a7/spirit-vs-furia-pgl-major-singapore-2026"
      }
    ]
  }
];

const ANCIENT_QUIZZES = [
  {
    "id": "anc-quiz-std-1",
    "side": "t",
    "style": "standard",
    "mode": "单排",
    "title": "T 中路开局吃拐角烟 + 红屋闪，队友全在各打各的",
    "meta": [
      "1:42",
      "5v5 长枪局",
      "你的位置：T 中路拐角",
      "手里：AK + 1 烟 + 1 闪"
    ],
    "scenario": "你想常规控中路，刚到拐角还没扔红屋烟，CT 就秒落一颗拐角快烟，紧接着红屋方向飞来一颗反清闪。小地图上看 2 个路人在 B 外磨蹭、2 个在 A 外架枪，没人跟你同步抢中。",
    "cue": "已知信息：CT 至少在中路投入 1 烟 + 1 闪，极可能红屋/甜甜圈有 2 人在架烟等你混出。",
    "options": [
      {
        "key": "A",
        "text": "直接顶着闪混拐角烟拉出去对枪，拼赢就能打开中路",
        "verdict": "high-risk",
        "verdictLabel": "高风险陷阱",
        "analysis": "单排最亏的送首杀方式。CT 刚交反清闪且可能双人架烟，你无队友补枪、视野劣势混烟，胜率极低，一死队友立刻陷入 4v5 僵局。"
      },
      {
        "key": "B",
        "text": "退回拐角水池保命不硬拼，发语音喊「中路重防」，看情况补红屋固定烟或带队直接转 B/A 爆弹",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "单排最优解。CT 在中路交了烟闪却没拿到人头，你完整保留了血量与 1 烟 1 闪；要么等 12 秒烟散再二次封红屋反控，要么立刻去 B/A 帮队友用剩余烟打人数优势的边路爆弹。"
      },
      {
        "key": "C",
        "text": "立刻原地回跑匪家，绕一大圈静步去 A 外陪队友架前压",
        "verdict": "situational",
        "verdictLabel": "保守偏慢",
        "analysis": "虽然安全，但放弃了拐角防 CT 前压的位置。如果 CT 趁机顶穿中路抄 B 外队友背身，全队会被包饺子；退在拐角后听 5 秒再走更稳。"
      }
    ],
    "takeaway": "单排打 T 中路的核心不是「每把必抢下来」，而是「CT 重道具反抢时我不白给，把他的重防信息转化成边路优势」。",
    "utilities": [
      "ancient-redroom-tspawn-t",
      "ancient-mid-flashes-t"
    ]
  },
  {
    "id": "anc-quiz-std-2",
    "side": "t",
    "style": "standard",
    "mode": "双排",
    "title": "中路已拿下但黑屋传出 CT 脚步，0:55 剩 4v4 怎么转？",
    "meta": [
      "0:55",
      "4v4 长枪局",
      "你的位置：T 中路（双排队友在 A 外）",
      "包在 A 外"
    ],
    "scenario": "你和路人成功拿下中路（刚换掉红屋 1 人），目前 4v4。你贴近黑屋口时清晰听到黑屋里有 CT 切道具+卡点脚步，且 B 坡刚才刚被对面补了一颗 B 门烟。你的双排队友带包在 A 台阶，手里还有 A 警家烟。",
    "cue": "已知信息：CT 死了 1 个红屋，黑屋至少 1 人、B 坡补烟至少 1 人，说明 B+黑屋占了 2–3 人，A 区大概率只有 1 人甚至空防。",
    "options": [
      {
        "key": "A",
        "text": "喊路人一起强清黑屋，把黑屋 CT 杀了再去打 B",
        "verdict": "high-risk",
        "verdictLabel": "以短击长",
        "analysis": "时间只剩 0:55，且对面重兵都在黑屋+B 坡，包还在 A 外。硬磕黑屋就算打赢也要绕包，很容易拖到没时间或被 B 小交叉换人。"
      },
      {
        "key": "B",
        "text": "在黑屋口扔道具假装威胁或直接封黑屋烟，立刻转头压甜甜圈，喊双排队友扔 A 警家烟同步 3-2 夹 A",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "教科书级的信息转化！对手 2–3 人被锁在黑屋和 B 坡，且红屋已死；你从甜甜圈切入配合双排队友的 A 警家烟，大概率 3 打 1 甚至平推空点下安全包。"
      },
      {
        "key": "C",
        "text": "你留在中路不动断后，让 A 外 2 个队友自己直接干拉打 A",
        "verdict": "viable",
        "verdictLabel": "可行但次优",
        "analysis": "如果 A 外队友道具充足勉强可行，但你直接压进甜甜圈形成双线夹击能大幅降低 A 大破点阵亡率，双排同步夹 A 胜率远高于让队友单线硬冲。"
      }
    ],
    "takeaway": "Ancient 拿中路最大的价值就是「读出哪边人多就打另一边」——听到黑屋+B 门补烟还硬打 B，就是浪费了中路控制权。",
    "utilities": [
      "ancient-jaguar-smokes-t",
      "ancient-a-ct-smoke-t",
      "ancient-a-donut-smoke-t"
    ]
  },
  {
    "id": "anc-quiz-std-3",
    "side": "t",
    "style": "standard",
    "mode": "单排",
    "title": "B 坡扔完 B 小烟，路人队友卡在蓝布不敢出怎么办？",
    "meta": [
      "1:08",
      "5v5 长枪局",
      "你的位置：T B 门",
      "刚交完 B 小烟"
    ],
    "scenario": "单排喊打 B，你在 B 门贴墙扔出了漂亮的 B 小烟，结果前面 2 个路人被 CT 一颗蓝布火+补 B 门烟吓停，全堵在 B 门后不敢上坡，B 小烟已经烧掉 6 秒。",
    "cue": "已知信息：CT 交出了蓝布火与补 B 门烟，中路和 A 区暂时没有任何交火信息。",
    "options": [
      {
        "key": "A",
        "text": "为了不浪费 B 小烟，自己一个人干拉穿 B 门烟硬冲进包点",
        "verdict": "high-risk",
        "verdictLabel": "高风险陷阱",
        "analysis": "单排最容易上头犯的错！沉没成本陷阱：你穿烟出去 1 打 2 必死，后面的队友看到你死了更不敢出，直接送成 4v5。"
      },
      {
        "key": "B",
        "text": "果断喊「B 拖住了先别冲，转 A/中！」，把刚才的 B 小烟当免费假打，带队立刻走匪家转 A 双烟爆弹",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "极其聪明的止损与借势！你扔的 B 小烟+队友脚步已经把 CT 协防吸往 B 侧，果断放弃沉没成本、趁 0:50 前转 A，刚好白嫖了一波「Astralis 假 B 转 A」的效果。"
      },
      {
        "key": "C",
        "text": "在 B 门后干等 18 秒直到 CT 补的 B 门烟散了，再二次强冲 B",
        "verdict": "situational",
        "verdictLabel": "高危慢节奏",
        "analysis": "等你等完烟散，CT 早就站稳 3B 交叉甚至绕黑屋抄屁股了，且手里已经没 B 小烟了，二次强冲 B 胜率极低。"
      }
    ],
    "takeaway": "单排扔完烟发现队友没跟，绝不要为了一颗 300 块的烟送掉 4000 块的命和整局节奏——及时转点，假戏还能真做。",
    "utilities": [
      "ancient-b-short-smoke-t",
      "ancient-a-ct-smoke-t",
      "ancient-a-donut-smoke-t"
    ]
  },
  {
    "id": "anc-quiz-std-4",
    "side": "ct",
    "style": "standard",
    "mode": "单排",
    "title": "CT B 坡步枪交完火雷后，听到黑屋大量脚步且 B 门封烟",
    "meta": [
      "1:22",
      "5v5 长枪局",
      "你的位置：CT B 坡蓝布",
      "手里：M4 + 1 烟 + 1 闪"
    ],
    "scenario": "本局你打 CT B 坡步枪，开局刚交完蓝布火雷。1:22 时，中路队友报「红屋被封，T 进黑屋了」，同时你清晰听到黑屋至少 2–3 个急促脚步声，而 B 门外刚落下一颗烟（可能是 T 封或队友烟快散）。",
    "cue": "已知信息：T 正在发动「黑屋 + B 坡」立体夹 B，你在蓝布正处于两面受敌的孤立前点。",
    "options": [
      {
        "key": "A",
        "text": "留在蓝布死架黑屋口，想趁 T 出黑屋先杀 2 个",
        "verdict": "high-risk",
        "verdictLabel": "高风险陷阱",
        "analysis": "蓝布同时暴露给黑屋口和 B 坡两条枪线，且 T 出黑屋必配黑屋闪；你留在这里极易被闪白后从 B 坡侧身融化，1 换 0 直接送点。"
      },
      {
        "key": "B",
        "text": "立刻后撤回 B 包蓝板/柱子或 B 小，先纯左键补 B 门烟封死坡下枪线，再面向黑屋出口打单线交叉并呼队友快回防",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "顶级主 B 基本功！补 B 门烟瞬间把「两面夹击」拆成「只需面对黑屋一条线」，同时退到柱子/B 小能活到队友到达，哪怕只换 1 个拖住 8 秒就稳赢回防。"
      },
      {
        "key": "C",
        "text": "直接转身贴墙往 B 警家退，彻底放空 B 包点等 5 人回防",
        "verdict": "viable",
        "verdictLabel": "可行变招",
        "analysis": "当你是残血或已经 4v5 时完全正确；但满血且手里有烟有闪时，在蓝板补烟+柱子拖延一下能帮队友争取宝贵的包点控制与信息，比直接白放好得多。"
      }
    ],
    "takeaway": "CT 守 B 坡被夹击时，第一反应永远是「用烟切断其中一条线，把 2v1 变回 1v1」，绝不在蓝布硬吃双线。",
    "utilities": [
      "ancient-b-doors-bsite-ct",
      "ancient-ramp-flashes-ct"
    ]
  },
  {
    "id": "anc-quiz-std-5",
    "side": "ct",
    "style": "standard",
    "mode": "双排",
    "title": "CT 狙击在甜甜圈架中，A 队友突报「警家 + 甜甜圈双烟落地」",
    "meta": [
      "0:58",
      "5v5 长枪局",
      "你的位置：CT 甜甜圈中段（AWP）",
      "双排队友在大殿"
    ],
    "scenario": "你拿大狙在甜甜圈协防中路，双排队友在 A 大殿主防。突然队友急喊「A 警家烟和甜甜圈烟同时落了，A 厅好多人脚步！」，同时中路目前完全安静。",
    "cue": "已知信息：T 发动了标准 A 双烟爆弹；大殿队友随时可能被清，而你被甜甜圈烟隔在 A 包与中路之间。",
    "options": [
      {
        "key": "A",
        "text": "端着大狙直接混甜甜圈烟冲进 A 包点帮队友对枪",
        "verdict": "high-risk",
        "verdictLabel": "高风险陷阱",
        "analysis": "端大狙干混爆弹烟是最差选择：T 进 A 必架甜甜圈烟边缘，你一露头瞬间送掉 4750 刀，连带断掉回防火力。"
      },
      {
        "key": "B",
        "text": "立刻喊大殿队友交大殿反清闪保命别硬拼，你先卡住甜甜圈烟后防单摸，同时等 B/中路队友到警家后同步三向回防",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "最稳的狙击+大殿双排处理。既保住了最贵的大狙和大殿关键点位，又把 T 逼入最难守的 A 点三向回防（大殿+甜甜圈+警家闪），胜率极高。"
      },
      {
        "key": "C",
        "text": "立刻退到中路去抄 A 大屁股，绕一大圈打背身",
        "verdict": "viable",
        "verdictLabel": "可行变招（看时机）",
        "analysis": "如果确认中路完全没人断后，快绕 A 厅抄屁股能立大功；但单排/双排风险在于绕路耗时 12 秒以上，若队友先阵亡就会变成 1v4 保狙局，必须先确认中路没断后才走。"
      }
    ],
    "takeaway": "大狙遇双烟爆弹的第一铁律：绝不端狙干混烟，先保住大殿队友和自己手里的大狙，等警家高爆闪一起收割。",
    "utilities": [
      "ancient-a-main-flash-temple-ct",
      "ancient-a-retake-flash-jt-ct"
    ]
  },
  {
    "id": "anc-quiz-unc-1",
    "side": "t",
    "style": "unconventional",
    "mode": "双排",
    "title": "CT 连续三把重抢中路还炸红屋烟，长枪局怎么破局？",
    "meta": [
      "1:55 冻结时间",
      "5v5 长枪局（比分 5-7）",
      "你的位置：T 中路/黑屋双排"
    ],
    "scenario": "对面 CT 明显研究过中路，连续三把只要你封红屋烟，对面连接就秒炸红屋烟配不白闪反清，已经连续两把把你们中路打成 3v5。现在经济刚好够全起。",
    "cue": "已知信息：CT 在中路投入了固定 2–3 人 + 大量开局道具，且对「红屋烟」形成了条件反射。",
    "options": [
      {
        "key": "A",
        "text": "不信邪，继续常规封红屋烟跟对面中路硬拼枪法",
        "verdict": "high-risk",
        "verdictLabel": "正中下怀",
        "analysis": "对面正等着你送进他们熟练的炸烟反清陷阱，且你状态已经受挫，硬拼只会继续扩大分差。"
      },
      {
        "key": "B",
        "text": "利用对面条件反射：你照常扔一颗红屋烟+中路假闪演戏，绝不拉出去对枪；主力 4 人直接静音提速 B 坡双烟爆弹（TYLOO 假中思路）",
        "verdict": "best",
        "verdictLabel": "首选破局",
        "analysis": "顶级反制心理！你只花 500 块道具就让 CT 2–3 个人在空无一人的中路炸烟、吃闪、空架 10 秒，同时你主力 4 人去打只剩 1–2 人守的空虚 B 区，一举打崩对面经济与心态。"
      },
      {
        "key": "C",
        "text": "全员直接不丢中路烟，5 个人开局走 A 大硬干拉冲 A",
        "verdict": "viable",
        "verdictLabel": "可行变招",
        "analysis": "虽然避开了中路陷阱，但开局不给红屋假烟，CT 中路 3 秒内就能发现中路没人并光速回防 A 点；相比之下先丢一颗假红屋烟拖住 CT 6 秒，收益高出一截。"
      }
    ],
    "takeaway": "反制强中路 CT 的最好方式往往不是「中路对枪赢他」，而是「用一颗红屋假烟把他的 3 个人锁在空城里」。",
    "utilities": [
      "ancient-red-room",
      "ancient-mid-flashes-t",
      "ancient-b-short-smoke-t",
      "ancient-b-long-smoke-t"
    ]
  },
  {
    "id": "anc-quiz-unc-2",
    "side": "t",
    "style": "unconventional",
    "mode": "单排",
    "title": "1v2 残局黑屋静音拿到首杀、包在 B 外、剩 0:38",
    "meta": [
      "0:38",
      "1v2 残局",
      "你的位置：T 黑屋（满血 AK + 1 烟）",
      "包在 B 外安全区"
    ],
    "scenario": "1v2 残局，你刚才在黑屋静音架死了来摸信息的 CT（掉了信息给对面），目前确定最后 1 名 CT 刚才在 A 区或警家附近。C4 掉在 B 外蓝布外侧，你手里还有 1 颗烟，时间剩 0:38。",
    "cue": "已知信息：对面知道你刚在黑屋杀了人，且知道包大概率在 B 附近，剩 1 名 CT 正在往 B 区赶。",
    "options": [
      {
        "key": "A",
        "text": "立刻全速冲出去捡包，直接在 B 包点强下包跟回防 CT 硬拼",
        "verdict": "viable",
        "verdictLabel": "可行但易被预判",
        "analysis": "时间充裕，但你直线去捡包冲 B 很容易被已经赶到 B 小/B 长的 CT 架死；如果手里有烟封 B 小再下包会好很多。"
      },
      {
        "key": "B",
        "text": "先静步退 B 外捡包，封一颗 B 小烟制造打 B 假象，看时间还剩 0:25 以上立刻评估：若没听到 B 点近声音则直接下 B 包架烟；若听到 CT 已经赶到 B 小，果断反向穿中路冲 A 抢下空包点！",
        "verdict": "best",
        "verdictLabel": "首选高阶处理",
        "analysis": "残局最讲究「留出假动作与双选空间」。0:38 足够你捡包后看一眼 B 小信息：B 小来人就利用烟雾拖住转 A（跑路约 14 秒），B 小没来人则稳稳借烟下包打 1v1 优势残局。"
      },
      {
        "key": "C",
        "text": "不捡包，原地藏在黑屋死等最后一名 CT 走过来",
        "verdict": "high-risk",
        "verdictLabel": "时间陷阱",
        "analysis": "剩 0:38 时主动权在 CT 手里：CT 只要架着 B 外包位或缩在安全点耗完时间，你最后 10 秒被迫跑出来捡包下包，必输无疑。"
      }
    ],
    "takeaway": "残局 0:35–0:40 拿到首杀后别急着一条路走到黑：手里的最后一颗烟既能掩护下包，也能变成把最后一名 CT 骗死在原地的假动作。",
    "utilities": [
      "ancient-b-short-smoke-t"
    ]
  },
  {
    "id": "anc-quiz-unc-3",
    "side": "ct",
    "style": "unconventional",
    "mode": "双排",
    "title": "T 连续慢控中路，你想 B 坡前顶黑屋——哪个信号才允许你顶？",
    "meta": [
      "1:35",
      "5v5 长枪局",
      "你的位置：CT B 坡步枪（双排队友在 B 小）"
    ],
    "scenario": "T 连续三把都是前期慢控中路，拖到 0:35 才爆弹，把你和队友的 B 坡道具全耗光。这一把你想和双排队友发动非常规「前顶黑屋拿信息」，下列哪种局势信号最适合执行？",
    "cue": "核心考点：bo3.gg 强调的黑屋前顶触发与取消红线（信息、道具、补枪缺一不可）。",
    "options": [
      {
        "key": "A",
        "text": "只要开局前 5 秒没听见 B 门脚步，自己一个人端着 M4 直接干拉进黑屋",
        "verdict": "high-risk",
        "verdictLabel": "高风险陷阱",
        "analysis": "无烟、无闪、无补枪的「裸顶黑屋」在天梯纯属送首杀。只要 T 留 1 个人静音卡蓝布或黑屋口，你白给后整个 B 区瞬间崩塌。"
      },
      {
        "key": "B",
        "text": "开局已封 B 门烟/蓝布火隔绝 B 外，听到中路交出红屋烟+闪（确认 T 至少 2–3 人在中路），且双排队友手捏 B 坡反清闪跟你同步补枪",
        "verdict": "best",
        "verdictLabel": "最佳触发条件",
        "analysis": "完美满足前顶三要素：① B 门视野被隔绝不吃远狙；② 中路道具声证实 T 主力不在 B 坡；③ 双排闪光+补枪保证容错。清完黑屋拿完信息立刻撤回即可。"
      },
      {
        "key": "C",
        "text": "己方中路开局已经阵亡 1 人变 4v5，为了扳回人数劣势强行顶黑屋找人杀",
        "verdict": "situational",
        "verdictLabel": "高波动赌博",
        "analysis": "4v5 确实有时需要赌信息，但 T 刚在中路拿到首杀，极可能顺势转黑屋夹 B，此时顶黑屋正面撞满编的概率极高，盲顶往往直接变成 3v5。"
      }
    ],
    "takeaway": "非常规前顶不是「凭感觉赌命」，而是「B 门有烟隔绝 + 中路有声确认 + 队友给闪补枪」三件齐备才按开关。",
    "utilities": [
      "ancient-b-doors",
      "ancient-ramp-flashes-ct",
      "ancient-heaven-flashes-ct"
    ]
  },
  {
    "id": "anc-quiz-unc-4",
    "side": "ct",
    "style": "unconventional",
    "mode": "单排",
    "title": "CT 大狙上把在 B 坡偷死一人被记仇，本局如何做轮换反制？",
    "meta": [
      "1:55 冻结时间",
      "5v5 长枪局",
      "你的位置：CT 狙击"
    ],
    "scenario": "上把你在 B 坡拿大狙首杀了对方突破手，下把开局前你就知道对面大概率会在 B 坡交针对性道具（如灭火烟强冲、双闪清 B 坡，或干脆避开 B 去强打中路/A）。单排没有固定队友配合，本局怎么选站位？",
    "cue": "已知信息：你的大狙已经给对面种下了「B 坡有狙」的心理锚点，现在可以白嫖心理威慑。",
    "options": [
      {
        "key": "A",
        "text": "原地不动继续架 B 坡同一个角度，觉得自己反应快能再抽死他",
        "verdict": "high-risk",
        "verdictLabel": "高风险陷阱",
        "analysis": "对面记仇后这一把大概率双闪清你或者直接干拉预瞄你的老位置，站死老点极其容易被一发带走白送一把大狙。"
      },
      {
        "key": "B",
        "text": "主动轮换去甜甜圈或 A 大殿控第一波（让 B 步枪正常交 B 门烟/火演戏），专抓对面避开 B 坡后放心干拉中路或 A 大的首杀",
        "verdict": "best",
        "verdictLabel": "首选轮换",
        "analysis": "顶级大狙意识！利用上把的心理威慑让 B 区步枪低成本守住，你提狙出现在对面最意想不到的甜甜圈/A 大，往往能轻松白嫖一把毫无防备的步枪首杀。"
      },
      {
        "key": "C",
        "text": "开局去 B 坡故意架一枪/露一眼，确认安全后立刻无声轮换回 A 大殿反钓鱼",
        "verdict": "viable",
        "verdictLabel": "高阶变招",
        "analysis": "同样非常出色！前提是开局 B 坡只站最安全的远点（B 长深位）绝不吃闪送狙，露完存在感迅速转 A，对擅长读大狙位置的对手奇效显著。"
      }
    ],
    "takeaway": "Ancient 狙击手最忌讳「三把站同一个点」——在 B 坡、甜甜圈、A 大殿之间主动错位轮换，才能把 4750 块的威慑力最大化。",
    "utilities": [
      "ancient-b-doors-bsite-ct",
      "ancient-a-main-flash-temple-ct"
    ]
  },
  {
    "id": "anc-quiz-unc-5",
    "side": "ct",
    "style": "unconventional",
    "mode": "单排",
    "title": "CT 半起局（MP9/手枪）5v5，路人全想单干怎么组织翻盘？",
    "meta": [
      "1:55 冻结时间",
      "5v5 半起局（约 $2200 经济）",
      "你的位置：CT 中路/B 坡"
    ],
    "scenario": "比分 7-9，CT 经济只够起 MP9/沙鹰+半甲+少量闪烟。单排路人看起来准备像长枪局一样 1A-2中-1黑-1B 分散站位，各自拿 MP9 去跟 AK 远距离对枪。",
    "cue": "已知信息：远距离步枪对枪几乎零胜率，但 Ancient 的 B 包柱子/黑屋与 A 大殿极其适合近战交叉收割。",
    "options": [
      {
        "key": "A",
        "text": "不说话，自己拿把 MP9 按常规去红屋前跟对面 AK 中路对枪",
        "verdict": "high-risk",
        "verdictLabel": "白给送经济",
        "analysis": "冲锋枪在空旷中路面对 AK 几乎必输，既拿不到枪又打不掉对面经济，半起局毫无翻盘点。"
      },
      {
        "key": "B",
        "text": "直接开麦简洁喊一句「这把半起别抢中！3B 2A 放中路缩近点交叉，谁先来谁打一波！」，自己买 MP9+闪守 B 柱子/黑屋近角",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "单排最好执行、翻盘率最高的半起思路。一句话就能让路人听懂；放中路后把交战距离压缩到 5–8 米，MP9 配反清闪在 B 柱子/黑屋近角经常能一波收割 3 把 AK 逆转经济。"
      },
      {
        "key": "C",
        "text": "喊 5 个人全部手枪开局强冲中路拼命",
        "verdict": "situational",
        "verdictLabel": "低容错赌博",
        "analysis": "面对开局自带拐角雷和红屋烟的 T，5 人硬冲中路很容易一颗雷炸残 3 个直接团灭；只在对面完全不给中路道具时才偶有奇效。"
      }
    ],
    "takeaway": "单排半起局想要翻盘，记住两点：话术必须短到 1 句话能听懂（如「3B2A 放中缩近点」），且把枪线压进冲锋枪能发挥威力的近战交叉区。",
    "utilities": [
      "ancient-ramp-flashes-ct",
      "ancient-a-main-flash-temple-ct"
    ]
  }
];

// Dust II (炙热沙城 II): 12 tactics (2 pistol + 4 force + 6 full) + 12 playstyles + 8 quizzes
const DUST2_TACTICS = [
  {
    "id": "d2-tac-t-mid-to-b",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "XBOX 烟 + 警家烟中路夹 B（3-2 标准夹击）",
    "subtitle": "沙二 T 方最高胜率打法 · 切开中路双线包夹 B 包点",
    "players": "双排最稳 / 单排可呼",
    "timing": "长枪局开局或默认转中（1:50–0:55）",
    "callout": "「我封 XBOX 和警家烟，中路三人穿中门夹 B，B 洞两个听我进门一起出洞！」",
    "summary": "利用 XBOX 烟与警家过点烟彻底隔绝 A 小和警家狙击支援，由中路 3 人穿中门切入 B 门/狗洞、B1 洞内 2 人同步借高爆闪出洞，让 B 点 1–2 名 CT 同时面对前后夹击无法兼顾。",
    "roles": [
      {
        "badge": "1",
        "name": "中路道具/主攻",
        "task": "开局封 XBOX（好身位快烟，差身位匪家固定烟），摸到 XBOX 后蹲跳封警家过点烟并带头进中门。"
      },
      {
        "badge": "2",
        "name": "中路清点/补枪",
        "task": "在 XBOX 背后给中门高爆闪或下 B 洞烧中门近点火，紧跟 1 号位穿中门清 B 门与狗洞。"
      },
      {
        "badge": "3",
        "name": "中路断后/下 B 洞",
        "task": "先架 A 小防 CT 反清跳下，中路穿门后补进下 B 洞清背身或转 B 门补枪。"
      },
      {
        "badge": "4",
        "name": "B 洞首出破点",
        "task": "前期在 B1 静音等中路烟落，中路穿中门瞬间借 5 号位 B 洞出口闪或天窗闪拉出清车位/平台。"
      },
      {
        "badge": "5",
        "name": "B 洞辅助/包匪",
        "task": "扔 B 洞出口高爆闪或 B1 天窗闪掩护 4 号位出洞，进点后直接安全位下包。"
      }
    ],
    "steps": [
      "【1:52 封 XBOX】1 号位出匪家直接扔 XBOX 快烟（身位差则用匪家固定 XBOX 烟），切断中门大狙直架视线。",
      "【1:40 进下 B 洞与控中】2/3 号位安全过中路进入下 B 洞或贴近 XBOX，确认无 A 小前压后 1 号位在 XBOX 蹲下跳投封警家过点烟。",
      "【1:30 清中门穿入】2 号位下 B 洞烧中门近点火或 XBOX 扔中门闪，1/2/3 号位借闪穿过中门，优先清干净 B 门近点与狗洞位。",
      "【1:22 双线同步夹 B】中路踩进 B 门外瞬间语音喊「进门了！」，B1 洞内 4/5 号位同步扔 B 洞高爆闪拉出，前后夹死包点 CT 完成下包。"
    ],
    "fallback": "若中门被 CT 重火雷拖死或警家烟没封住被大狙架死：切忌硬送中门，中路立刻借 XBOX 烟顺势上 A 小转打 A，B 洞留 1 人断回防即可。",
    "utilities": [
      "dust2-xbox",
      "dust2-xbox-smokes-t",
      "dust2-t-smoke-xbox-lowertun",
      "dust2-ct-mid-smokes-t",
      "dust2-top-mid-flashes-t",
      "dust2-close-mid-doors-molotovs-t",
      "dust2-b-close-flashes-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              400,
              895
            ],
            [
              468,
              700
            ],
            [
              472,
              540
            ],
            [
              470,
              405
            ],
            [
              452,
              330
            ],
            [
              340,
              240
            ],
            [
              260,
              215
            ]
          ],
          "color": "t",
          "label": "中路穿门夹B"
        },
        {
          "pts": [
            [
              370,
              890
            ],
            [
              435,
              680
            ],
            [
              440,
              500
            ],
            [
              375,
              425
            ],
            [
              435,
              360
            ],
            [
              315,
              250
            ]
          ],
          "color": "t2",
          "label": "下B洞补枪"
        },
        {
          "pts": [
            [
              335,
              895
            ],
            [
              225,
              760
            ],
            [
              165,
              580
            ],
            [
              175,
              430
            ],
            [
              185,
              290
            ],
            [
              205,
              195
            ]
          ],
          "color": "alt",
          "label": "B洞同步出"
        }
      ],
      "utils": [
        {
          "x": 492,
          "y": 412,
          "type": "smoke",
          "label": "XBOX烟"
        },
        {
          "x": 548,
          "y": 220,
          "type": "smoke",
          "label": "警家烟"
        },
        {
          "x": 430,
          "y": 328,
          "type": "molotov",
          "label": "中门火"
        },
        {
          "x": 195,
          "y": 248,
          "type": "flash",
          "label": "B洞闪"
        }
      ],
      "markers": [
        {
          "x": 476,
          "y": 518,
          "side": "t",
          "text": "1"
        },
        {
          "x": 410,
          "y": 445,
          "side": "t",
          "text": "2"
        },
        {
          "x": 175,
          "y": 445,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Dust 2 T 方中路夹 B 战术指南",
        "url": "https://bo3.gg/games/cs2/maps/dust2"
      },
      {
        "label": "csnades.gg Dust 2 道具库",
        "url": "https://csnades.gg/dust2"
      }
    ],
    "adaptationNote": "结合常规 CS2 沙二中路夹 B 体系与本站已收录纯静态道具改编，简化为单双排 2 人即可主导执行的话术与节奏。"
  },
  {
    "id": "d2-tac-t-long-control",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "开局闪烟抢 A 大控图 → 过点烟夹 A",
    "subtitle": "好身位必抢地形 · 拿下蓝箱与大坑直接锁定 A 区主动权",
    "players": "2–3 人抢 A 大 / 单排看身位喊",
    "timing": "长枪局开局（1:55–1:10）",
    "callout": "「我 A 大好身位！给颗过门闪一起抢蓝箱和大坑，拿完别急着冲，等过点烟和 A 小一起夹！」",
    "summary": "A 大是沙二最具战略价值的边路。趁前排出生位直接用 A 大拐角烟 + A 门外高爆抢 A 大闪压制蓝箱与大坑，稳稳清下 A 大后再补蓝箱过点烟、配合 A 小队友夹击 A 平台。",
    "roles": [
      {
        "badge": "1",
        "name": "A 大 1 号位破点",
        "task": "最前身位持枪冲 A 门，背闪贴墙拉出优先清蓝箱近点与大坑。"
      },
      {
        "badge": "2",
        "name": "A 大道具手",
        "task": "出匪家可扔 A 大拐角快烟，到 A 门外绿墙扔高爆抢 A 大闪（21% 高频闪），再进场补枪并负责蓝箱 A 大过点烟。"
      },
      {
        "badge": "3",
        "name": "A 大补枪/架大坑",
        "task": "跟进补枪后帮 1 号位占住大坑，封过点烟后直架斜坡与平台掩护上包点。"
      },
      {
        "badge": "4",
        "name": "中路/A 小策应",
        "task": "封 XBOX 后静摸 A 小，等 A 大过点烟落下后同步抛 A 小推进闪夹击 A 平台。"
      },
      {
        "badge": "5",
        "name": "B 洞外架前压",
        "task": "防 CT 偷摸中路或 B 洞绕后，若 CT 重防 A 可在中期单摸进 B 牵制。"
      }
    ],
    "steps": [
      "【1:53 看身位】确认己方有 1–2 个靠右侧前排身位立即开麦喊抢 A 大；2 号位好身位可先丢 A 大拐角快烟挡掉 CT 大狙直架。",
      "【1:46 闪光出 A 门】2 号位在 A 门外绿墙扔原地跳投高爆闪，1/3 号位背闪瞬间拉出 A 门清蓝箱、大坑与拐角。",
      "【1:32 稳控大坑】占住大坑后切勿干拉过点送狙，听清 A 坡与警家动静，等 4 号位摸到 A 小楼梯就位。",
      "【1:15 夹击打 A】2 号位贴蓝箱扔纯左键 A 大过点烟挡警家狙位，4 号位同步扔 A 小拐角推进闪拉平台，A 大与 A 小双线收割包点。"
    ],
    "fallback": "若 CT 开局交 A 大门快烟并双人反清闪重守 A 大：绝不混 A 门烟白给，全员退回 A 门外静听 5 秒，立刻转中路封 XBOX 提速 A 小或夹 B。",
    "utilities": [
      "dust2-long-corner",
      "dust2-flash-along-outlong-t",
      "dust2-t-flash-pit-longdoors",
      "dust2-smoke-longcross-blue-t",
      "dust2-a-short-flashes-t",
      "dust2-xbox-smokes-t",
      "dust2-t-molly-car-longdoors"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              460,
              895
            ],
            [
              645,
              785
            ],
            [
              705,
              625
            ],
            [
              840,
              560
            ],
            [
              875,
              420
            ],
            [
              860,
              260
            ],
            [
              820,
              180
            ]
          ],
          "color": "t",
          "label": "抢A大上坡"
        },
        {
          "pts": [
            [
              435,
              895
            ],
            [
              610,
              770
            ],
            [
              725,
              595
            ],
            [
              885,
              600
            ]
          ],
          "color": "t2",
          "label": "占大坑架枪"
        },
        {
          "pts": [
            [
              410,
              895
            ],
            [
              475,
              540
            ],
            [
              505,
              420
            ],
            [
              635,
              360
            ],
            [
              665,
              225
            ],
            [
              770,
              185
            ]
          ],
          "color": "alt",
          "label": "A小同步夹"
        }
      ],
      "utils": [
        {
          "x": 838,
          "y": 472,
          "type": "smoke",
          "label": "拐角烟"
        },
        {
          "x": 805,
          "y": 482,
          "type": "flash",
          "label": "抢A大闪"
        },
        {
          "x": 782,
          "y": 230,
          "type": "smoke",
          "label": "过点烟"
        },
        {
          "x": 650,
          "y": 318,
          "type": "flash",
          "label": "A小闪"
        }
      ],
      "markers": [
        {
          "x": 760,
          "y": 575,
          "side": "t",
          "text": "1"
        },
        {
          "x": 695,
          "y": 640,
          "side": "t",
          "text": "2"
        },
        {
          "x": 635,
          "y": 365,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Dust 2 A 大控图指南",
        "url": "https://bo3.gg/games/cs2/maps/dust2"
      },
      {
        "label": "nades.ai Dust 2 道具统计",
        "url": "https://nades.ai/zh/dust2"
      }
    ],
    "adaptationNote": "将经典职业 3 人抢 A 大简化为天梯 2 人即可发动的纯静态闪烟版本，并强制强调「拿完大坑先停 10 秒等过点烟」以减少单排白给。"
  },
  {
    "id": "d2-tac-t-short-exec",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "XBOX 烟 + A 小过点双烟提速打 A",
    "subtitle": "绕开 A 大重防 · 炸清 A 小楼梯后高爆闪推平 A 平台",
    "players": "单排极好用 / 3-2 或 4-1 推进",
    "timing": "长枪局中期 / 经济领先局（1:35–0:45）",
    "callout": "「别去 A 大送了，我封 XBOX 炸颗 A 小雷，三个人跟我上 A 小过点烟直接推平 A 平台！」",
    "summary": "当 CT 喜欢重兵守 A 大或架狙时，用 XBOX 烟掩护上 A 小，先用下 B 洞雷消耗 A 小近点，再用 A 小过点烟/瀑布烟挡住警家与 A 坡火力，配 A 小高爆闪直接碾平 A 包点。",
    "roles": [
      {
        "badge": "1",
        "name": "A 小破点首拉",
        "task": "借 XBOX 烟快速跳上 A 小，吃队友推进闪拉出清近角、鹅位与 A 平台。"
      },
      {
        "badge": "2",
        "name": "A 小核心道具手",
        "task": "先封 XBOX 烟（或下 B 洞炸 A 小雷），上 A 小后在铁门角封 A 小过点烟并丢 A 小拐角推进闪。"
      },
      {
        "badge": "3",
        "name": "A 小楼梯补烟/包匪",
        "task": "可视情况补 A 小瀑布过点烟加强掩护，跟进补枪后直接贴箱下 A 小包。"
      },
      {
        "badge": "4",
        "name": "A 大牵制/骚扰",
        "task": "在 A 门外造声音或扔假闪吸引 A 大 CT 留在原地，A 小开打后顺势偷上 A 坡抓侧身。"
      },
      {
        "badge": "5",
        "name": "中路/下 B 洞断后",
        "task": "架死中门防 CT 前压抄 A 小屁股，确认包点拿下后回撤看中门回防。"
      }
    ],
    "steps": [
      "【1:45 封 XBOX 上小道】2 号位封 XBOX 烟（开局快烟或匪家固定点），1/2/3 号位安全跳过中路进入 A 小楼梯。",
      "【1:32 消耗与架点】若对面习惯前压 A 小，先由下 B 洞扔一颗原地跳投炸 A 小楼梯雷逼退近点 CT，5 号位留中路防偷背身。",
      "【1:22 过点烟 + 推进闪】2 号位贴 A 小铁门角扔 A 小过点烟挡警家与 A 坡，随后在拐角扔纯左键 A 小推进闪白掉平台与鹅位。",
      "【1:16 拉出下包】1/2/3 号位抱团拉上平台清完鹅位与包点，立刻下 A 小包（露给 A 小守包），4 号位同步压 A 大收割回防。"
    ],
    "fallback": "若 A 小楼梯口吃到鹅位火且对面双架反清：立刻退回楼梯下方停火 5 秒，或顺着 XBOX 烟还在直接跳下中路改打中路夹 B。",
    "utilities": [
      "dust2-xbox-smokes-t",
      "dust2-t-he-short-lower",
      "dust2-a-short-boost-cross-t",
      "dust2-a-short-waterfall-t",
      "dust2-a-short-flashes-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              400,
              895
            ],
            [
              472,
              540
            ],
            [
              500,
              415
            ],
            [
              635,
              360
            ],
            [
              655,
              220
            ],
            [
              785,
              175
            ]
          ],
          "color": "t",
          "label": "A小主推"
        },
        {
          "pts": [
            [
              445,
              895
            ],
            [
              655,
              760
            ],
            [
              720,
              580
            ],
            [
              845,
              480
            ]
          ],
          "color": "fake",
          "dashed": true,
          "label": "A大牵制"
        },
        {
          "pts": [
            [
              370,
              890
            ],
            [
              450,
              550
            ],
            [
              435,
              435
            ]
          ],
          "color": "t2",
          "label": "断中门"
        }
      ],
      "utils": [
        {
          "x": 492,
          "y": 412,
          "type": "smoke",
          "label": "XBOX烟"
        },
        {
          "x": 640,
          "y": 374,
          "type": "he",
          "label": "炸A小雷"
        },
        {
          "x": 692,
          "y": 210,
          "type": "smoke",
          "label": "过点烟"
        },
        {
          "x": 650,
          "y": 318,
          "type": "flash",
          "label": "A小闪"
        }
      ],
      "markers": [
        {
          "x": 635,
          "y": 320,
          "side": "t",
          "text": "1"
        },
        {
          "x": 618,
          "y": 388,
          "side": "t",
          "text": "2"
        },
        {
          "x": 725,
          "y": 585,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "Refrag.gg Dust 2 A 小与中路控图要点",
        "url": "https://refrag.gg"
      },
      {
        "label": "csnades.gg Dust 2 道具库",
        "url": "https://csnades.gg/dust2"
      }
    ],
    "adaptationNote": "将下 B 洞炸 A 小纯静态雷纳入推进前消耗，专为天梯中低沟通环境下的抱团提速 A 小优化。"
  },
  {
    "id": "d2-tac-t-b-exec",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "B 洞外一点 2 爆 + 天窗闪标准打 B",
    "subtitle": "单人不动脚封齐 B 门与狗洞 · 配不白队友天窗闪稳进 B",
    "players": "单排极强（一人包办全套核心烟闪）",
    "timing": "长枪局 / 强起局（1:40–0:45）",
    "callout": "「先别急着撞火！我洞外把 B 门和狗洞全封上，再给天窗高爆闪，闪爆一起冲 B！」",
    "summary": "克服沙二单排「干冲 B 洞撞火白给」顽疾的标准爆弹。先用 10 秒骗出 CT 开局防 Rush 火，再由 1 人在 B 洞外墙角不动脚连封 B 狗洞窗口 + B 门，配 B1 天窗高爆闪与洞口闪同步拉出占点。",
    "roles": [
      {
        "badge": "1",
        "name": "B 洞外双烟道具手",
        "task": "在 B 洞外墙角用「一位多用」连扔 B 狗洞烟 + B 门烟，紧接着进 B1 补 B1 天窗进点闪。"
      },
      {
        "badge": "2",
        "name": "B1 首出破点",
        "task": "在 B1 门口等开局防 Rush 火散完、双烟落位后，背天窗闪率先拉出清近左、车位与包点大箱。"
      },
      {
        "badge": "3",
        "name": "B1 补枪/拉白车",
        "task": "紧跟 2 号位出洞拉向白车与平台，帮 2 号位补枪并架死 B 门烟边缘。"
      },
      {
        "badge": "4",
        "name": "B1 包匪/补烟",
        "task": "带包进点，若中期 B 门烟快散可用 B1 纯左键补 B 门烟拖延 CT 回防。"
      },
      {
        "badge": "5",
        "name": "中路暗道断后/造声",
        "task": "开局在暗道给中门烟或假动作牵制中路，听 B 点打响后在中路架死警家往 B 回防的背身。"
      }
    ],
    "steps": [
      "【1:48 骗道具】2/3 号位先在 B1 制造轻微脚步骗出 CT 开局防 Rush 火与手雷，绝不硬踩火出门。",
      "【1:34 一位双爆】火快灭时，1 号位在 B 洞外墙角用「B 洞外一点 2 爆」连续原地跳投封住 B 狗洞窗口与 B 门，彻底切断 CT 回防视野。",
      "【1:26 天窗高爆闪】1 号位快步入 B1 扔出原地跳投天窗闪（不白出洞队友），2/3/4 号位闪爆瞬间鱼贯拉出清空包点与白车。",
      "【1:15 下包守后点】4 号位平台或大箱后下包，全员分散卡 B 洞、白车与 B 门烟边交叉，5 号位中路断警家回防。"
    ],
    "fallback": "若双烟刚落就听到 B 点 3 人交出重道具反清（如连闪+补洞口烟）：立刻留 1 人架 B1，其余 3 人顺势经下 B 洞转中路打空虚的 A 点。",
    "utilities": [
      "dust2-b-outside-2exec-t",
      "dust2-t-smoke-bdoors-uppertun",
      "dust2-flash-bsite-tunnels-t",
      "dust2-b-close-flashes-t",
      "dust2-b-doors-smokes-t",
      "dust2-mid-doors-suicide-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              340,
              895
            ],
            [
              195,
              760
            ],
            [
              160,
              620
            ],
            [
              175,
              455
            ],
            [
              185,
              290
            ],
            [
              205,
              160
            ]
          ],
          "color": "t",
          "label": "B洞爆弹主攻"
        },
        {
          "pts": [
            [
              355,
              895
            ],
            [
              220,
              750
            ],
            [
              190,
              560
            ],
            [
              205,
              430
            ],
            [
              195,
              285
            ],
            [
              135,
              210
            ]
          ],
          "color": "t2",
          "label": "拉白车补枪"
        },
        {
          "pts": [
            [
              420,
              895
            ],
            [
              475,
              700
            ],
            [
              470,
              535
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "中路断回防"
        }
      ],
      "utils": [
        {
          "x": 250,
          "y": 212,
          "type": "smoke",
          "label": "狗洞+B门双烟"
        },
        {
          "x": 185,
          "y": 212,
          "type": "flash",
          "label": "天窗闪"
        },
        {
          "x": 462,
          "y": 355,
          "type": "smoke",
          "label": "暗道中门烟"
        }
      ],
      "markers": [
        {
          "x": 165,
          "y": 655,
          "side": "t",
          "text": "1"
        },
        {
          "x": 175,
          "y": 385,
          "side": "t",
          "text": "2"
        },
        {
          "x": 470,
          "y": 540,
          "side": "t",
          "text": "5"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Dust 2 B 区爆弹与天窗闪统计",
        "url": "https://nades.ai/zh/dust2"
      },
      {
        "label": "csnades.gg Dust 2 B 洞道具",
        "url": "https://csnades.gg/dust2"
      }
    ],
    "adaptationNote": "围绕本站「B 洞外一点 2 爆」+「B1 天窗闪」纯静态组合设计，一人即可在单排撑起整套打 B 道具体系。"
  },
  {
    "id": "d2-tac-t-unc-b-lurk-split",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "B 洞单摸烟静音渗 B + 中路佯攻转点",
    "subtitle": "利用 B 洞单摸烟制造视野盲区 · 专门制裁爱提前回防 A 区的 CT",
    "players": "单排 B 洞主玩者杀手锏 / 双排更稳",
    "timing": "对手 B 点常单人主守且回防快（1:25–0:45）",
    "callout": "「中路和 A 大多给道具声音假装打 A，我在 B 洞丢单摸烟静音摸进去偷人，拿到就喊全队转 B！」",
    "summary": "前期让 3–4 名队友在 A 大/A 小大造声势逼走 B 区协防甚至单 B 主守，B 洞单摸手在 B1 用纯左键扔出 B 洞近点或外围单摸烟遮住包点常规架枪线，静步贴烟边渗入抓 CT 切刀回防或拆位背身。",
    "roles": [
      {
        "badge": "1",
        "name": "B 洞单摸手",
        "task": "先在 B1 静音控信息，等队友 A 侧交火/丢烟后扔 B 洞近点或外围单摸烟，静步绕烟边清近点与平台。"
      },
      {
        "badge": "2",
        "name": "中路/A 小佯攻主控",
        "task": "扔 XBOX 烟 + A 小推进闪制造重攻 A 点假象，吸引中路与 B 门 CT 往警家移动。"
      },
      {
        "badge": "3",
        "name": "A 大佯攻/带包策应",
        "task": "A 门外给抢 A 大闪造声势但不轻易白给，收到 B 洞拿下信号后立刻带包经匪家/中路转 B。"
      }
    ],
    "steps": [
      "【1:40 前期静默】1 号位在 B1 静步不暴露脚步，2/3 号位在 A 大与中路交 XBOX 烟、抢 A 大闪打默认拉扯。",
      "【1:12 扔单摸烟】等 A 侧响起交火或 CT 交出反清道具后，在 B1 纯左键扔 B 洞近点单摸烟（防白车/大箱）或外围单摸烟（更深切开视野）。",
      "【1:02 贴烟渗入】沿单摸烟未遮死的一侧静步拉出，优先检查洞口近左与车位，拿到 B 点首杀或确认空点立刻语音喊全队转 B。",
      "【0:48 接包控点】队友转来后立即卡住 B 门与狗洞，用剩余道具拖时间稳稳拿分。"
    ],
    "fallback": "若扔出单摸烟瞬间遭到 B 点 2 名 CT 疯狂穿烟或补反清火：说明对面重 B 守死，立刻报「B 重防 2 人！」，让 A 侧队友顺势直接真打空虚的 A 点！",
    "unconventional": {
      "trigger": "连续 2 个回合发现对手打法偏向「1 人单守 B、A 侧一有声音 B 主守就往 B 门退」时启用。",
      "cancel": "若 B 洞开局就被 CT 前压清掉，或你在 A 侧队友还没交道具前就已经暴露 B 洞脚步，立刻取消单摸改正常控图。",
      "counter": "对手会在 B1 烟边提前架单向位或穿烟；出烟前务必先清近左死角，切勿直接持刀跳出烟雾。"
    },
    "utilities": [
      "dust2-b-close-lurk-t",
      "dust2-b-outer-lurk-t",
      "dust2-b-close-flashes-t",
      "dust2-xbox-smokes-t",
      "dust2-flash-along-outlong-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              335,
              895
            ],
            [
              175,
              620
            ],
            [
              175,
              430
            ],
            [
              182,
              275
            ],
            [
              148,
              220
            ],
            [
              198,
              155
            ]
          ],
          "color": "t",
          "label": "单摸烟渗B"
        },
        {
          "pts": [
            [
              420,
              895
            ],
            [
              475,
              535
            ],
            [
              630,
              360
            ]
          ],
          "color": "fake",
          "dashed": true,
          "label": "中路/A小佯攻"
        },
        {
          "pts": [
            [
              460,
              895
            ],
            [
              700,
              620
            ],
            [
              800,
              520
            ]
          ],
          "color": "fake",
          "dashed": true,
          "label": "A大造声"
        }
      ],
      "utils": [
        {
          "x": 175,
          "y": 272,
          "type": "smoke",
          "label": "B洞近点烟"
        },
        {
          "x": 156,
          "y": 215,
          "type": "smoke",
          "label": "外围单摸烟"
        },
        {
          "x": 492,
          "y": 412,
          "type": "smoke",
          "label": "XBOX佯攻"
        }
      ],
      "markers": [
        {
          "x": 175,
          "y": 385,
          "side": "t",
          "text": "1"
        },
        {
          "x": 585,
          "y": 390,
          "side": "t",
          "text": "2"
        },
        {
          "x": 715,
          "y": 595,
          "side": "t",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Dust 2 B 洞单摸烟点位",
        "url": "https://nades.ai/zh/dust2"
      }
    ],
    "adaptationNote": "围绕沙二 T 方 B 洞单摸与纯左键近点烟整理的单排偷点战术，核心在于「先听队友 A 侧动静再出烟」。"
  },
  {
    "id": "d2-tac-t-unc-xbox-break",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "XBOX 炸中门烟 + 反闪强破中门提 B",
    "subtitle": "CS2 炸烟机制实战 · 专破 CT「封中门烟就放松警惕」习惯",
    "players": "双排中路爆破最爽",
    "timing": "CT 爱在中门补烟单架或半起局（1:40–1:10）",
    "callout": "「对面又封中门烟了！你在 XBOX 背后架枪，我直接雷炸散烟接反闪，一起双拉穿中门冲 B！」",
    "summary": "利用 CS2 手雷炸散烟雾的机制，专门针对 CT 在中门补烟后放松直架或单人靠烟偷看的习惯。在 XBOX 用纯左键炸中门雷瞬间清空烟雾，紧接 XBOX 背后中门闪强行双拉撕穿中门直冲 B 门。",
    "roles": [
      {
        "badge": "1",
        "name": "XBOX 雷闪爆破手",
        "task": "贴 XBOX 墙角纯左键扔中门炸烟雷，雷出手后立刻切闪再给 XBOX 背后中门闪。"
      },
      {
        "badge": "2",
        "name": "中门双拉突破手",
        "task": "站 XBOX 左侧提前预瞄中门缝与门后近点，烟雾炸散瞬间吃背闪秒抽门后 CT 并冲进 B 门。"
      },
      {
        "badge": "3",
        "name": "警家封烟/补枪",
        "task": "紧跟进中门后看情况补警家过点烟或直架警家，掩护队友清 B 点。"
      },
      {
        "badge": "4",
        "name": "B1 同步接应",
        "task": "听到中门炸雷瞬间马上准备好出洞，配合中路一波打崩 B 点。"
      }
    ],
    "steps": [
      "【1:42 就位】1/2 号位借开局暗道/匪家中门烟或 XBOX 烟贴近 XBOX，确认 CT 往中门补了防守烟或在中门架枪。",
      "【1:32 炸烟开视野】1 号位贴 XBOX 墙角瞄绿帆布尖角纯左键扔出中门雷，直接炸散门缝烟雾并重创门后 CT。",
      "【1:29 背闪双拉】烟散瞬间 1 号位原地左键扔 XBOX 背后闪，2 号位全速拉进中门收割残血/白屏敌人，随后直压 B 门。",
      "【1:20 提速拿 B】3 号位封警家或架死警家方向，4 号位从 B1 洞口同步拉出，直接一波打崩 B 区防线。"
    ],
    "fallback": "若炸散烟雾瞬间发现中门后站着大狙+步枪 2 人架死：切勿硬冲，2 号位抽完一枪立刻缩回 XBOX 后，留人牵制并迅速转 A 小。",
    "unconventional": {
      "trigger": "对手 CT 连续在警家/中门给防守烟拖延，或者中路单防喜欢藏在中门近点听脚步时触发。",
      "cancel": "若开局中路直接吃到 CT 14 箱炸中门雷 + 中路反清闪，先退暗道回血，取消硬破。",
      "counter": "CT 可能在警家斜坡后架大狙等烟散反抽；2 号位拉出中门时先清近左门后、勿大身位直接暴露给警家斜坡。"
    },
    "utilities": [
      "dust2-t-he-middoors-xbox",
      "dust2-top-mid-flashes-t",
      "dust2-ct-mid-smokes-t",
      "dust2-close-mid-doors-molotovs-t",
      "dust2-b-close-flashes-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              472,
              520
            ],
            [
              472,
              412
            ],
            [
              455,
              330
            ],
            [
              335,
              235
            ],
            [
              240,
              195
            ]
          ],
          "color": "t",
          "label": "炸烟破中门"
        },
        {
          "pts": [
            [
              450,
              520
            ],
            [
              450,
              415
            ],
            [
              468,
              315
            ],
            [
              535,
              240
            ]
          ],
          "color": "t2",
          "label": "架警家掩护"
        },
        {
          "pts": [
            [
              175,
              450
            ],
            [
              185,
              285
            ],
            [
              205,
              185
            ]
          ],
          "color": "alt",
          "label": "B洞接应"
        }
      ],
      "utils": [
        {
          "x": 462,
          "y": 362,
          "type": "he",
          "label": "XBOX炸烟雷"
        },
        {
          "x": 475,
          "y": 482,
          "type": "flash",
          "label": "XBOX背后闪"
        },
        {
          "x": 548,
          "y": 220,
          "type": "smoke",
          "label": "警家烟"
        }
      ],
      "markers": [
        {
          "x": 488,
          "y": 438,
          "side": "t",
          "text": "1"
        },
        {
          "x": 442,
          "y": 432,
          "side": "t",
          "text": "2"
        },
        {
          "x": 175,
          "y": 415,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Dust 2 XBOX 炸中门雷",
        "url": "https://csnades.gg/dust2/hegrenades/mid-doors-from-xbox"
      }
    ],
    "adaptationNote": "结合 CS2 炸烟视野机制与新增纯静态 XBOX 炸中门雷设计，双排中路极易打出出其不意的破口。"
  },
  {
    "id": "d2-tac-ct-2long-default",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "2A 大反抢控图 + 1A 小 + 1中 + 1B 标准防守",
    "subtitle": "沙二 CT 教科书默认 · 抢下 A 大后立刻释放人力重防中路与 A 小",
    "players": "天梯 CT 最稳万金油阵型",
    "timing": "长枪局开局（1:55–1:25）",
    "callout": "「开局两把枪抢 A 大！A 大过点给反清闪，拿完留一个人蹲大坑看门，另一个立刻回 A 小帮中路！」",
    "summary": "沙二 CT 最核心的防守逻辑：只要开局两人用 A 大门快烟与反清 A 大拐角闪把 A 大抢下来，只需留 1 人在大坑/蓝箱守 A 门，就能把第 2 名 A 大队员解放回 A 小与警家，形成 1A大-2A小/中-2B 的铁桶防线。",
    "roles": [
      {
        "badge": "1",
        "name": "A 大首抢/蓝箱主枪",
        "task": "好身位直冲 A 大拐角，吃 2 号位反清拐角闪直接对枪清 A 门，拿下后退大坑/蓝箱稳守。"
      },
      {
        "badge": "2",
        "name": "A 大辅助闪/回防位",
        "task": "开局过点墙纯左键扔反清 A 大拐角闪（29% 高频闪），帮 1 号位拿完 A 大后若无敌情立刻撤回警家/A 小。"
      },
      {
        "badge": "3",
        "name": "A 小/鹅位主守",
        "task": "在鹅位备好原地跳投烧 A 小火，盯紧 XBOX 动静，防 T 趁 A 大交火偷摸 A 小。"
      },
      {
        "badge": "4",
        "name": "中门信息/机动位",
        "task": "警家 14 箱开局扔中门雷消耗或侦查中路，视情况在中门/B 门间游走补位。"
      },
      {
        "badge": "5",
        "name": "B 区单人主守",
        "task": "在 B 点白车/包点保命拖延，不轻易出洞对枪，听到中路夹 B 立刻喊 4 号位协防。"
      }
    ],
    "steps": [
      "【1:53 极速抢 A 大】好身位可先交 CT A 大门快烟拖慢 T 出门；2 号位在过点墙扔纯左键反清 A 大拐角闪，1 号位同步拉出清蓝箱与 A 门。",
      "【1:44 中路同步信息】4 号位在警家 14 箱纯左键扔中门雷，同时看清 T 是否过中路或封 XBOX。",
      "【1:36 收缩阵型】确认 A 门外清空无续推后，留 1 号位架死 A 门，2 号位立刻撤回 A 坡/警家准备支援 A 小或中门。",
      "【1:10 道具拖延】A 小见人由 3 号位交鹅位火，A 包告急由 2 号位在警家交默认防下包火与回防闪稳住局势。"
    ],
    "fallback": "若开局抢 A 大阵亡 1 人丢掉控制权：剩下 1 人立刻退回 A 坡/电梯补一颗警家 A 大门烟拖延，绝不在蓝箱 1 打 3，呼叫队友保枪或重防 A 包点。",
    "utilities": [
      "dust2-long-doors",
      "dust2-flash-longcorner-cross-ct",
      "dust2-ct-flash-longdoors-corner",
      "dust2-ct-long-doors-elevator",
      "dust2-ct-molly-short-goose",
      "dust2-mid-doors-hes-ct",
      "dust2-ct-molly-asite-ctspawn"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              605,
              225
            ],
            [
              855,
              235
            ],
            [
              880,
              445
            ],
            [
              820,
              520
            ]
          ],
          "color": "ct",
          "label": "抢A大"
        },
        {
          "pts": [
            [
              820,
              520
            ],
            [
              860,
              265
            ],
            [
              665,
              225
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "拿完撤回A小"
        },
        {
          "pts": [
            [
              595,
              215
            ],
            [
              510,
              290
            ],
            [
              470,
              345
            ]
          ],
          "color": "ct2",
          "label": "中门控信息"
        },
        {
          "pts": [
            [
              580,
              200
            ],
            [
              340,
              200
            ],
            [
              215,
              165
            ]
          ],
          "color": "ct2",
          "label": "主B保命"
        }
      ],
      "utils": [
        {
          "x": 706,
          "y": 572,
          "type": "smoke",
          "label": "A大门烟"
        },
        {
          "x": 852,
          "y": 452,
          "type": "flash",
          "label": "反清拐角闪"
        },
        {
          "x": 670,
          "y": 282,
          "type": "molotov",
          "label": "鹅位A小火"
        },
        {
          "x": 466,
          "y": 384,
          "type": "he",
          "label": "14箱中门雷"
        }
      ],
      "markers": [
        {
          "x": 865,
          "y": 495,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 845,
          "y": 360,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 785,
          "y": 115,
          "side": "ct",
          "text": "3"
        },
        {
          "x": 510,
          "y": 285,
          "side": "ct",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Dust 2 CT 默认防守站位",
        "url": "https://bo3.gg/games/cs2/maps/dust2"
      },
      {
        "label": "nades.ai Dust 2 CT 道具统计",
        "url": "https://nades.ai/zh/dust2"
      }
    ],
    "adaptationNote": "整合鹅位火与警家防下包火，打造最适合天梯单双排的 2A 大反抢转收缩防守模板。"
  },
  {
    "id": "d2-tac-ct-mid-b-anchor",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "放 A 大稳守 A 小 + 中门雷闪控中默认",
    "subtitle": "克制 T 重抢 A 大 / 弱枪局最稳阵型 · 把战线拉进交叉火力区",
    "players": "单排极稳（防队友开局去 A 大送首杀）",
    "timing": "经济偏紧或对手 A 大枪法极硬时（1:55–0:40）",
    "callout": "「这把别硬抢 A 大了！警家直接封 A 大门放他们进，我们 2 人重防 A 小和中门、2 人守 B，拖到后半段打回防！」",
    "summary": "当对手每次开局 3 人爆闪强抢 A 大或己方枪械劣势时，主动用电梯/A 坡补 A 大门烟让出大坑，把防线收缩到 A 平台+鹅位+警家交叉，同时在中路用 14 箱雷与反清闪稳控中门，彻底锁死中路夹 B 与 A 小提速。",
    "roles": [
      {
        "badge": "1",
        "name": "A 平台/鹅位主防",
        "task": "先在电梯或 A 坡补 A 大门烟拖延，退回鹅位用鹅位火守 A 小、配警家队友交叉清 A 坡。"
      },
      {
        "badge": "2",
        "name": "警家/斜坡补防与回防道具",
        "task": "架 A 大过点顺便看中门，备好警家烧 A 默认火与警家回防闪随时反打 A 包。"
      },
      {
        "badge": "3",
        "name": "中门/B 门游走控中",
        "task": "开局 14 箱炸中门雷 + 中路反清闪遏制 T 抢中，重点防 T 穿中门夹 B。"
      },
      {
        "badge": "4",
        "name": "B 区主守",
        "task": "稳守包点与白车，配合 3 号位守死 B 洞与 B 门。"
      },
      {
        "badge": "5",
        "name": "B 协防/机动补位",
        "task": "前期在狗洞/B 门看中路或双架 B 洞，确认打 A 后第一时间从警家带道具回防。"
      }
    ],
    "steps": [
      "【1:50 战略放 A 大】1 号位在电梯位原地跳投封 A 大门烟拖延 T 节奏，全员不去大坑硬拼开局枪。",
      "【1:44 控死中门】3 号位在警家 14 箱炸中门雷并视中路压力补中路墙角反清闪，确保 T 无法轻松白嫖中路。",
      "【1:20 交叉消耗】T 上 A 小立刻交鹅位火，T 压 A 坡则由 1/2 号位在平台与警家形成上下交叉，逼迫 T 交完所有道具。",
      "【0:45 道具回防】若被迫让出 A 包点，2 号位警家木门扔烧 A 默认火打断下包，等 3/5 号位回防到齐后同步交警家蹲投回防闪清点。"
    ],
    "fallback": "若 T 发现 A 大没人后 5 人直接抱团压 A 坡：1 号位在 A 平台切忌死架到底，退至警家斜坡保活，留全员 5v5 配警家火闪打回防胜率远高于各自送掉。",
    "utilities": [
      "dust2-ct-long-doors-elevator",
      "dust2-ct-long-doors-aboost",
      "dust2-ct-molly-short-goose",
      "dust2-mid-doors-hes-ct",
      "dust2-mid-flashes-ct",
      "dust2-ct-molly-asite-ctspawn",
      "dust2-flash-aretake-ctspawn-ct",
      "dust2-ct-smoke-botmid-ctmid",
      "dust2-ct-molly-platbox-bdoors"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              605,
              225
            ],
            [
              720,
              225
            ],
            [
              815,
              115
            ]
          ],
          "color": "ct",
          "label": "放A大守鹅位"
        },
        {
          "pts": [
            [
              600,
              225
            ],
            [
              640,
              245
            ]
          ],
          "color": "ct2",
          "label": "警家架过点"
        },
        {
          "pts": [
            [
              580,
              210
            ],
            [
              495,
              295
            ],
            [
              462,
              345
            ]
          ],
          "color": "ct2",
          "label": "雷闪控中门"
        },
        {
          "pts": [
            [
              335,
              215
            ],
            [
              565,
              215
            ],
            [
              750,
              210
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "警家道具回防"
        }
      ],
      "utils": [
        {
          "x": 706,
          "y": 560,
          "type": "smoke",
          "label": "电梯A大门烟"
        },
        {
          "x": 670,
          "y": 282,
          "type": "molotov",
          "label": "鹅位火"
        },
        {
          "x": 462,
          "y": 442,
          "type": "flash",
          "label": "中路反清闪"
        },
        {
          "x": 790,
          "y": 195,
          "type": "molotov",
          "label": "警家防下包火"
        }
      ],
      "markers": [
        {
          "x": 815,
          "y": 105,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 635,
          "y": 225,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 495,
          "y": 285,
          "side": "ct",
          "text": "3"
        },
        {
          "x": 215,
          "y": 150,
          "side": "ct",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Dust 2 CT 防守思路",
        "url": "https://bo3.gg/games/cs2/maps/dust2"
      },
      {
        "label": "csnades.gg Dust 2 CT 道具",
        "url": "https://csnades.gg/dust2"
      }
    ],
    "adaptationNote": "针对天梯最常见的「队友开局 A 大连送」痛点设计，用纯静态电梯烟+鹅位火+警家回防火闪把防守稳下来。"
  },
  {
    "id": "d2-tac-ct-unc-3long-aggro",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "开局 3 人双闪强抢 A 大压穿 A 门",
    "subtitle": "重拳惩罚 T 开局单人摸 A 大或盲冲 A 门 · 10 秒拿满半张图信息",
    "players": "3 人联动（开局冻结时间一句话即可组织）",
    "timing": "对手连续抢 A 大得手或长枪反打节奏局（1:55–1:38）",
    "callout": "「这把三个人直接抢 A 大！前面俩只管背闪大拉，我过点连给两颗反清闪，打完留一个其余立刻撤！」",
    "summary": "在 T 习惯 1–2 人抢 A 大时，CT 直接派 3 人在 1:52 同步压进 A 大，由第 3 人在过点墙连丢两颗反清拐角闪白光出 A 门的 T，3 人交叉火力强行吃掉蓝箱与 A 门，拿完控图立刻撤回 2 人重防中路/B 区。",
    "roles": [
      {
        "badge": "1",
        "name": "A 大首拉贴近点",
        "task": "最前身位直冲蓝箱/A 门左角，吃第 1 颗反清闪贴近打近身火力。"
      },
      {
        "badge": "2",
        "name": "A 大二号拉大坑",
        "task": "紧跟 1 号位拉大坑方向架 A 门右侧，吃第 2 颗闪直接压进 A 门清人。"
      },
      {
        "badge": "3",
        "name": "A 大连闪手",
        "task": "过点墙纯左键连扔 2 颗反清拐角闪，随后顺手补枪并立刻在 1:38 撤回 A 小/警家。"
      },
      {
        "badge": "4",
        "name": "中路/A 小单卡信息",
        "task": "在 A 小/中门听脚步不交火，确认 T 是否趁机快提 B 或 A 小，及时报点。"
      },
      {
        "badge": "5",
        "name": "B 区重道具拖延",
        "task": "开局备好 B 洞防 Rush 道具，一旦 3A 大扑空立刻全力拖时间等队友极速回防。"
      }
    ],
    "steps": [
      "【1:55 冻结时间呼应】确认有 2 个靠 A 大身位立刻喊 3 抢 A 大，让 B 点队友准备保命拖延。",
      "【1:49 第 1 闪】3 号位到达过点墙立刻扔第 1 颗纯左键反清拐角闪，1/2 号位背闪抢占蓝箱与大坑入口。",
      "【1:46 第 2 闪压门】3 号位紧接着再丢第 2 颗反清闪白掉 T 补枪位，1/2 号位交叉清空 A 门内，甚至可直看匪家外圈。",
      "【1:38 极速收缩】无论是否拿到击杀，只要确认 A 门清空，2/3 号位立刻刀跑撤回警家/A 小，只留 1 号位在 A 门外/大坑断死 T 绕后。"
    ],
    "fallback": "若 3 人扑空（A 大一人没有）：绝不能 3 个人傻站在 A 门外慢慢摸匪家！留 1 号位快速摸匪家拿背身信息，2/3 号位立刻切刀全速经警家驰援 B 区与中路。",
    "unconventional": {
      "trigger": "对手连续 2–3 把用 2 人慢抢 A 大得手，或敌方习惯留 1 人在 A 门外单独架枪时效果极佳。",
      "cancel": "若己方 3 人开局出生全在偏 B 侧（最差 A 大身位），直接取消强抢改常规放 A 大。",
      "counter": "T 方会在 A 门外躲反闪或双架预瞄；3 号位必须在第 1 颗闪后间隔 2 秒再扔第 2 颗，且 1/2 号位必须交叉站位防被一穿二。"
    },
    "utilities": [
      "dust2-flash-longcorner-cross-ct",
      "dust2-ct-long-doors-aboost",
      "dust2-ct-molly-short-goose"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              615,
              225
            ],
            [
              855,
              240
            ],
            [
              875,
              465
            ],
            [
              755,
              575
            ],
            [
              700,
              625
            ]
          ],
          "color": "ct",
          "label": "3人双闪压A门"
        },
        {
          "pts": [
            [
              860,
              440
            ],
            [
              860,
              245
            ],
            [
              635,
              220
            ],
            [
              420,
              200
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "扑空2人速撤"
        },
        {
          "pts": [
            [
              580,
              200
            ],
            [
              340,
              200
            ],
            [
              215,
              165
            ]
          ],
          "color": "ct2",
          "label": "单B拖延"
        }
      ],
      "utils": [
        {
          "x": 845,
          "y": 455,
          "type": "flash",
          "label": "双反清拐角闪"
        },
        {
          "x": 706,
          "y": 565,
          "type": "smoke",
          "label": "退守补烟"
        }
      ],
      "markers": [
        {
          "x": 790,
          "y": 530,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 875,
          "y": 555,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 852,
          "y": 380,
          "side": "ct",
          "text": "3"
        },
        {
          "x": 215,
          "y": 150,
          "side": "ct",
          "text": "5"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Dust 2 CT 反清 A 大拐角闪（29%）",
        "url": "https://nades.ai/zh/dust2"
      }
    ],
    "adaptationNote": "基于沙二 CT 29% 极高频率的反清拐角闪拓展为 3 人节奏反打，重点写明「扑空后 2 人立即刀跑回防」防止被 T 提速打空 B。"
  },
  {
    "id": "d2-tac-ct-unc-mid-lower-push",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "中门反清闪双拉压下 B 洞清中路",
    "subtitle": "主动出击撕碎 T 默认 · 一波清掉中路与下 B 洞直接锁死 B 侧",
    "players": "双排中门+B 门极佳",
    "timing": "对手爱打慢速默认或中路夹 B（1:42–1:15）",
    "callout": "「对面每把都慢控中路！我去中门墙角给反清闪，你穿门直接压下 B 洞，清完 B 区空了全去重 A！」",
    "summary": "当 T 习惯慢控 B 洞与暗道、把中路留给 1 个人慢慢架时，CT 两人配合：1 人在 CT 中门外墙纯左键扔出中路反清闪，另 1 人同步压出中门冲进下 B 洞，强行抓掉控中/摸洞 T，一举清空整个中路与 B 洞信息。",
    "roles": [
      {
        "badge": "1",
        "name": "中门闪光辅助",
        "task": "先在警家 14 箱炸中门雷试探或直接到中门外墙扔纯左键中路反清闪，随后在门缝补枪架 XBOX。"
      },
      {
        "badge": "2",
        "name": "下 B 洞突击位",
        "task": "贴中门左沿，闪爆瞬间大拉出中门直接清下 B 洞楼梯，拿完信息退回或继续偷 B1 洞口背身。"
      },
      {
        "badge": "3",
        "name": "B 区呼应位",
        "task": "在 B1 洞口静听，确认 2 号位安全进入下 B 洞后立刻准备两面夹清 B 洞或回防 A 点。"
      }
    ],
    "steps": [
      "【1:44 确认无快攻】开局先听 8 秒确认 T 没有直接扔 XBOX 快烟提速中路，也没有快冲 B 洞。",
      "【1:36 雷闪起手】1 号位站在 CT 中门外墙纯左键扔中路反清闪（白掉中路、XBOX 后与下 B 洞口），2 号位紧贴门边准备拉出。",
      "【1:34 压进下 B 洞】闪爆瞬间 2 号位优先清下 B 洞入口，1 号位同步探头帮架 XBOX 与暗道，形成 2 打 1 偷人。",
      "【1:22 信息变现】若下 B 洞与 B1 全空，立刻语音喊「B 洞全空、大概率重 A！」，B 点留 1 人、其余 4 人极速重防 A 小与 A 大。"
    ],
    "fallback": "若中路反清闪扔出前 T 已经把 XBOX 烟与警家烟双双封齐：切勿硬穿门送头，立刻取消前压，退回 B 门与警家等 T 进门打交叉。",
    "unconventional": {
      "trigger": "T 方连续 2 个回合采取慢默认控 B 洞/暗道、直到 1:10 以后才动身进攻时，前压下 B 洞收益极高。",
      "cancel": "一旦开局 1:48 前看到 XBOX 烟落地或听到暗道大狙开枪直架中门，立即取消前压。",
      "counter": "T 方可能在暗道架大狙专抓中门前压；2 号位拉出中门务必先往左侧贴墙进下 B 洞，不要站在中门正中间对枪。"
    },
    "utilities": [
      "dust2-mid-flashes-ct",
      "dust2-mid-doors-hes-ct",
      "dust2-ct-molly-short-goose"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              540,
              240
            ],
            [
              472,
              345
            ],
            [
              442,
              412
            ],
            [
              372,
              425
            ],
            [
              275,
              445
            ]
          ],
          "color": "ct",
          "label": "反闪压下B洞"
        },
        {
          "pts": [
            [
              510,
              290
            ],
            [
              478,
              360
            ]
          ],
          "color": "ct2",
          "label": "门缝架XBOX"
        },
        {
          "pts": [
            [
              210,
              185
            ],
            [
              185,
              310
            ],
            [
              185,
              420
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "B洞双面夹"
        }
      ],
      "utils": [
        {
          "x": 462,
          "y": 442,
          "type": "flash",
          "label": "中路反清闪"
        },
        {
          "x": 466,
          "y": 384,
          "type": "he",
          "label": "14箱中门雷"
        }
      ],
      "markers": [
        {
          "x": 495,
          "y": 318,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 438,
          "y": 415,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 195,
          "y": 245,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "tactician.it Dust 2 CT 中路反清闪",
        "url": "https://tactician.it/nades/dust-2/mid-flash-e57fa6cb"
      }
    ],
    "adaptationNote": "围绕本站已升级的纯静态 CT 中路墙角反清闪设计，将中门前压细化到「贴左侧墙进下 B 洞避暗道狙」的实操细节。"
  },
  {
    "id": "d2-tac-t-pistol-cat-xbox-split",
    "side": "t",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局 XBOX 烟 4A 小 1 断后提速 A",
    "subtitle": "3 半甲 + 1 道具手 + 1 断后（$800）· 贴脸近战克制 CT 远程 USP",
    "players": "单排可呼 / 4 人抱团极稳",
    "timing": "手枪局开局（$800，1:55–1:25）",
    "callout": "「手枪局我买 XBOX 烟配 A 小闪和过点烟，三个半甲直接抱团踩烟冲 A 小，1 个去暗道/B 洞断中门！」",
    "summary": "炙热沙城 II 手枪局 T 方胜率最高的经典提速。手枪局 CT 在 A 大远距离对枪极占优势，用匪家 XBOX 烟直接遮住中门枪线，配合 A 小拐角闪与过点烟贴脸涌上 A 平台，彻底把交火距离拉进格洛克最舒服的 10 米内。",
    "roles": [
      {
        "badge": "1",
        "name": "A 小破点手（半甲）",
        "task": "买 $650 半甲，XBOX 烟落地后抢先上 A 小楼梯，吃推进闪贴右墙清楼梯与 A 小拐角。"
      },
      {
        "badge": "2",
        "name": "A 小二号补枪（半甲）",
        "task": "买 $650 半甲，紧贴 1 号位同步出 A 小，负责补死斜坡与鹅位露头的 CT。"
      },
      {
        "badge": "3",
        "name": "A 小三号包匪（半甲）",
        "task": "买 $650 半甲带 C4，跟随前排占下 A 平台后迅速在箱后下朝 A 小包。"
      },
      {
        "badge": "4",
        "name": "中路/A 小全道具手",
        "task": "买 XBOX 烟（$300）+ A 小过点烟（$300）+ A 小推进闪（$200），全程零失误铺路。"
      },
      {
        "badge": "5",
        "name": "B 洞/中路断后（P250+闪）",
        "task": "买 P250（$300）+ 闪（$200），架住中门与下 B 洞前压，中后期视局势摸警中抓回防背身。"
      }
    ],
    "steps": [
      "【买枪分工】1/2/3 号位半甲（$650），4 号位双烟一闪（$800），5 号位 P250 + 闪（$500，可发枪或留 $300）。",
      "【1:50 封 XBOX】4 号位开局直接用匪家固定点 XBOX 烟（或快烟）封死中门视野，前排 3 人直冲暗道/中路汇合上 A 小。",
      "【1:40 闪清 A 小】4 号位在 A 小拐角给纯左键推进闪白掉台阶与忍者位，1/2 号位拉出拿下 A 小控制权。",
      "【1:32 过点进包】4 号位补 A 小过点烟遮挡警家与斜坡，3 人同步涌入 A 平台清鹅位下包，下包后全员守 A 小与斜坡近点。"
    ],
    "fallback": "若 CT 开局中门双雷+反清闪重兵守 A 小：4/5 号位切忌硬上楼梯，全员立刻借下 B 洞直接转 B，5 号位补闪破 B 洞出口。",
    "utilities": [
      "dust2-xbox-smokes-t",
      "dust2-a-short-flashes-t",
      "dust2-a-short-boost-cross-t",
      "dust2-top-mid-flashes-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              398,
              918
            ],
            [
              468,
              690
            ],
            [
              492,
              470
            ],
            [
              635,
              355
            ],
            [
              755,
              225
            ]
          ],
          "color": "t",
          "label": "4人主冲A小"
        },
        {
          "pts": [
            [
              430,
              910
            ],
            [
              495,
              675
            ],
            [
              525,
              485
            ],
            [
              655,
              380
            ],
            [
              725,
              270
            ]
          ],
          "color": "t2",
          "label": "道具补枪"
        },
        {
          "pts": [
            [
              360,
              895
            ],
            [
              225,
              675
            ],
            [
              205,
              500
            ],
            [
              345,
              440
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "断后牵制"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 507,
          "y": 415,
          "label": "XBOX烟"
        },
        {
          "type": "flash",
          "x": 650,
          "y": 317,
          "label": "A小闪"
        },
        {
          "type": "smoke",
          "x": 720,
          "y": 205,
          "label": "过点烟"
        }
      ],
      "markers": [
        {
          "x": 655,
          "y": 245,
          "text": "1",
          "side": "t"
        },
        {
          "x": 608,
          "y": 365,
          "text": "2",
          "side": "t"
        },
        {
          "x": 545,
          "y": 485,
          "text": "3",
          "side": "t"
        },
        {
          "x": 455,
          "y": 580,
          "text": "4",
          "side": "t"
        },
        {
          "x": 215,
          "y": 525,
          "text": "5",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Dust II XBOX 与 A 小道具",
        "url": "https://nades.ai/zh/dust2/sheets"
      }
    ],
    "adaptationNote": "经典沙二 4A 小手枪打法，全程只需 1 名工具人配齐双烟一闪，3 个半甲近距离贴脸就能最大化发挥格洛克优势。"
  },
  {
    "id": "d2-tac-ct-pistol-mid-long-cross",
    "side": "ct",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局 2A大-1A小-1中-1B 雷闪控图",
    "subtitle": "1 钳子 + 3 半甲 + A大/中门雷闪（$800）· 远距 USP 锁死 A 大与中路",
    "players": "单排默认 / 双排 A 大极稳",
    "timing": "手枪局开局（$800，1:55–1:15）",
    "callout": "「手枪局 2A大-1A小-1中-1B，A 大给拐角反清闪抢下大坑外距离，中门开局补雷拿人数信息，B 区单人保命拖时间！」",
    "summary": "充分发挥 CT 手枪局 USP 远距离点射精准度的标准防守阵型。2 人用纯左键拐角反清闪直接抢下 A 大主动权，中路用警家 14 箱中门雷消耗并侦查 T 是否转 A 小或夹 B，A 小队友凭纯左键自助闪拖住快攻，形成全图严密交叉。",
    "roles": [
      {
        "badge": "1",
        "name": "A 大前排架枪（半甲）",
        "task": "买 $650 半甲，抢最前身位吃队友拐角闪拉 A 门，利用远距 USP 优势收割出 A 门 T。"
      },
      {
        "badge": "2",
        "name": "A 大道具辅助（烟+闪+HE）",
        "task": "买烟（$300）+ 闪（$200）+ HE（$300），给拐角反清 A 门闪，必要时电梯补 A 大门烟拖延。"
      },
      {
        "badge": "3",
        "name": "A 小主守（半甲）",
        "task": "买 $650 半甲，站楼梯与鹅位动态防快提 A 小，遇重兵先报点后拉回平台交叉。"
      },
      {
        "badge": "4",
        "name": "中路枢纽（钳子+雷/闪）",
        "task": "买拆弹器（$400）+ HE（$300），开局警家 14 箱炸中门并盯紧中门过人数，随时支援 A 小或 B。"
      },
      {
        "badge": "5",
        "name": "B 区单防信息位（半甲）",
        "task": "买 $650 半甲，站大箱或白车保命拿信息，绝不干拉 B 洞，听到 Rush 立刻呼中路 4 号位协防。"
      }
    ],
    "steps": [
      "【买枪分工】1/3/5 号位半甲（$650），4 号位拆弹器 + 手雷（$700），2 号位烟 + 闪 + 手雷（$800）。",
      "【1:51 抢 A 大/炸中门】2 号位甩拐角反清 A 门闪掩护 1 号位控 A 大；4 号位同步在中门确认匪家过人数并酌情甩 14 箱雷。",
      "【1:40 动态落位】确认 T 未抢 A 大后留 1 人在大坑/蓝箱收信息，2 号位迅速回防 A 坡支援 3 号位防 A 小快提。",
      "【1:20 抱团回防】若 T 强打 B 点，5 号位换掉 1 人即撤后点拖时间，4 号位带钳子协同 A 小队友从警中闪光同步回防。"
    ],
    "fallback": "若开局发现 4 人以上直接抱团快冲 A 小：3 号位切勿在楼梯硬拼，交出纯左键 A 小反清闪立刻退斜坡，等 2/4 号位警家拉交叉火力合围。",
    "utilities": [
      "dust2-ct-long-doors-elevator",
      "dust2-mid-doors-hes-ct",
      "dust2-ct-flash-short-short",
      "dust2-ct-flash-longdoors-corner"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              598,
              215
            ],
            [
              765,
              295
            ],
            [
              860,
              425
            ],
            [
              885,
              515
            ]
          ],
          "color": "ct",
          "label": "双人抢A大"
        },
        {
          "pts": [
            [
              598,
              215
            ],
            [
              665,
              275
            ],
            [
              645,
              345
            ]
          ],
          "color": "ct2",
          "label": "A小架防"
        },
        {
          "pts": [
            [
              598,
              215
            ],
            [
              490,
              265
            ],
            [
              285,
              225
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "中路协防B"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 718,
          "y": 568,
          "label": "A大门烟"
        },
        {
          "type": "flash",
          "x": 888,
          "y": 492,
          "label": "拐角闪"
        },
        {
          "type": "he",
          "x": 466,
          "y": 384,
          "label": "中门雷"
        },
        {
          "type": "flash",
          "x": 618,
          "y": 362,
          "label": "A小闪"
        }
      ],
      "markers": [
        {
          "x": 860,
          "y": 358,
          "text": "1",
          "side": "ct"
        },
        {
          "x": 785,
          "y": 262,
          "text": "2",
          "side": "ct"
        },
        {
          "x": 668,
          "y": 280,
          "text": "3",
          "side": "ct"
        },
        {
          "x": 502,
          "y": 275,
          "text": "4",
          "side": "ct"
        },
        {
          "x": 225,
          "y": 185,
          "text": "5",
          "side": "ct"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Dust II CT A 大与中门防守道具",
        "url": "https://nades.ai/zh/dust2/sheets"
      }
    ],
    "adaptationNote": "经典沙二 CT 手枪局 2-1-1-1 架构，1 钳 3 甲 1 工具人配装合理，全套纯左键闪雷上手零门槛。"
  }
];

const DUST2_PLAYSTYLES = [
  {
    "id": "d2-play-t-std-mid-control",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 中路",
    "zone": "中路",
    "title": "T 中路开局标准控图（XBOX/中门烟 + 背后闪 + 炸门雷）",
    "choice": "好身位直接封 XBOX 或中门快烟，身位差则用暗道木箱纯左键中门烟或匪家固定 XBOX 烟；贴到 XBOX 后根据敌情用纯左键中门雷消耗门后，或扔 XBOX 背后闪配合队友压中门/上 A 小。",
    "info": "开局先看中门缝有没有 CT 往 B 过点人数（1 个还是 2 个），再听 CT 是否往中门交 14 箱炸烟雷或反清闪，判断中路防守投入。",
    "risk": "中路最容易被暗道大狙穿门抽死、或在 XBOX 拿道具时被 A 小前压 CT 跳下来直接打侧身。",
    "retreat": "没确认 A 小安全前绝不在 XBOX 空旷处切道具；吃中路反清闪立刻缩回 XBOX 后或退进下 B 洞掩体，绝不盲目干拉中门。",
    "utilities": [
      "dust2-xbox",
      "dust2-xbox-smokes-t",
      "dust2-mid-doors-suicide-t",
      "dust2-t-he-middoors-xbox",
      "dust2-top-mid-flashes-t",
      "dust2-mid-doors-tspawn-t"
    ],
    "sourceNote": "沙二 T 方中路控图打法，全部使用纯静态固定点与快烟组合。",
    "sources": [
      {
        "label": "csnades.gg Dust 2 中路道具",
        "url": "https://csnades.gg/dust2"
      }
    ]
  },
  {
    "id": "d2-play-t-std-b-tunnels",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · B洞",
    "zone": "B洞",
    "title": "T B 洞与下 B 洞联动控图（炸 A 小雷 + 烧中门火）",
    "choice": "开局控住 B1 洞口防 CT 前压后，顺势摸入下 B 洞：队友要上 A 小就用下 B 洞原地跳投炸 A 小楼梯雷消耗，队友要夹 B 就用下 B 洞原地左右键烧清中门近角藏人。",
    "info": "在 B1 听清 CT 是否往 B 洞交开局火、白车有没有拆枪/切道具声；在下 B 洞听 A 小楼梯有没有 CT 跳下或前压脚步。",
    "risk": "下 B 洞口极容易在扔道具时被中门穿出来的 CT 或 A 小直架大狙打死，必须先确认 XBOX 烟或队友帮架中门。",
    "retreat": "听到中门反清闪飞出立刻背身退回 B1 楼梯拐角，利用楼梯高低差反架前压 CT，不要在平坦的下 B 洞通道硬拼。",
    "utilities": [
      "dust2-t-he-short-lower",
      "dust2-close-mid-doors-molotovs-t",
      "dust2-b-close-flashes-t",
      "dust2-ct-mid-smokes-t",
      "dust2-t-molly-short-lower"
    ],
    "sourceNote": "沙二 T 方 B 洞核心打法，串联 B1、下 B 洞与中路三条线。",
    "sources": [
      {
        "label": "csnades.gg Dust 2 下 B 洞炸 A 小雷",
        "url": "https://csnades.gg/dust2/hegrenades/short-from-lower-tunnels"
      }
    ]
  },
  {
    "id": "d2-play-t-std-b-lurk",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · B洞",
    "zone": "B洞",
    "title": "T B 洞标准破点与双烟爆弹主导",
    "choice": "单排打 B 千万别带头盲撞洞口火：先在洞口骗 8 秒道具，随后退到 B 洞外墙角用「一点 2 爆」不动脚封齐 B 狗洞 + B 门，再进 B1 丢天窗闪或洞口闪带队一波出洞。",
    "info": "数清 CT 在 B 洞交了几颗火和闪；如果 CT 刚交完烟又交火，说明他手头道具见底，正是双烟天窗闪提速的最佳时机。",
    "risk": "在 B 洞外墙角切烟时最怕队友全冲进 B1 卡死洞口或被 CT 从下 B 洞前压偷背身。",
    "retreat": "天窗闪爆出后如果前排两人瞬间被交叉打掉，切勿葫芦娃一个个钻出洞送人头，马上后撤保枪或转中路。",
    "utilities": [
      "dust2-b-outside-2exec-t",
      "dust2-flash-bsite-tunnels-t",
      "dust2-b-close-flashes-t",
      "dust2-b-doors-smokes-t"
    ],
    "sourceNote": "围绕本站「B 洞外一点 2 爆」+「B1 天窗闪」构建的单排打 B 标准节奏。",
    "sources": [
      {
        "label": "nades.ai Dust 2 B1 天窗进点闪（4.1%）",
        "url": "https://nades.ai/zh/dust2"
      }
    ]
  },
  {
    "id": "d2-play-t-std-short-entry",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · A小",
    "zone": "A小",
    "title": "T A 小楼梯推进与过点双烟上平台",
    "choice": "借 XBOX 烟安全上 A 小，到达铁门角先用左右键同时扔封出 A 小过点烟（或楼梯左键瀑布烟）挡住警家与 A 坡，紧接 A 小拐角纯左键推进闪拉出清鹅位与包点。",
    "info": "上楼梯前先静听 A 小拐角有没有 CT 蹲近点，同时听鹅位有没有烧楼梯火的声音；若鹅位交了火，说明平台至少有 1 名 CT 坐镇。",
    "risk": "A 小最常见的死法是「没封过点烟直接上平台，被警家斜坡大狙或 A 坡交叉秒抽」，或者吃鹅位火硬踩掉半血。",
    "retreat": "楼梯口吃火先退回台阶下沿等火灭，切忌强踩进火堆对枪；如果警家/A 包双人架死且无烟，可顺 XBOX 烟未散直接撤回中路转 B。",
    "utilities": [
      "dust2-a-short-boost-cross-t",
      "dust2-a-short-waterfall-t",
      "dust2-a-short-flashes-t",
      "dust2-xbox-smokes-t"
    ],
    "sourceNote": "沙二 T 方 A 小经典双烟破点流程，全程免 W 跑跳。",
    "sources": [
      {
        "label": "bo3.gg Dust 2 A 小推进指南",
        "url": "https://bo3.gg/games/cs2/maps/dust2"
      }
    ]
  },
  {
    "id": "d2-play-t-unc-mid-he-break",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · 中路",
    "zone": "中路",
    "title": "T 中路 XBOX 炸中门烟偷穿门（制裁单架烟边 CT）",
    "choice": "看到 CT 在中门补了防守烟，不要傻等 18 秒散烟：贴 XBOX 墙角纯左键扔中门雷直接把烟炸散，秒切主枪或补一颗 XBOX 背后闪，趁 CT 没反应过来直接穿门抓背身直奔 B 门。",
    "info": "看 CT 补中门烟后是否听到 B 门脚步撤走，或者门后只剩 1 个人在贴烟偷听。",
    "risk": "如果警家斜坡后还蹲着一把大狙直架烟散瞬间，盲目大拉穿门会被一枪带走。",
    "retreat": "炸烟后先小身位晃看警家方向，发现有大狙红光立刻缩回 XBOX 后改扔警家烟，绝不拿步枪和警家大狙硬对。",
    "unconventional": {
      "trigger": "CT 中路习惯补中门烟拖延且未在警家架大狙时效果极佳。",
      "cancel": "听到警家大狙开镜声或 2 人在中门交叉架烟时立刻取消穿门。",
      "counter": "CT 可能预判你炸烟提前在门后背闪反拉；炸雷后务必先瞄门后近角再看警家。"
    },
    "utilities": [
      "dust2-t-he-middoors-xbox",
      "dust2-top-mid-flashes-t",
      "dust2-ct-mid-smokes-t"
    ],
    "sourceNote": "结合 CS2 炸烟机制与新增纯静态 XBOX 炸中门雷定制的中路破局招数。",
    "sources": [
      {
        "label": "csnades.gg Dust 2 XBOX 炸中门雷",
        "url": "https://csnades.gg/dust2/hegrenades/mid-doors-from-xbox"
      }
    ]
  },
  {
    "id": "d2-play-t-unc-b-late-lurk",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · B洞",
    "zone": "B洞",
    "title": "T B 洞延迟单摸烟抓回防（队友真打 A 时的杀招）",
    "choice": "队友 4 人准备打 A 时你单人静步卡在 B1 不出声、不交道具；等 A 点响起激烈交火 3 秒后，扔一颗 B 洞近点单摸烟静步摸出清 B 点，专门抓主 B 切刀往警家回防的背身或直接断死回防线。",
    "info": "听到 B 包点内急促脚步往 B 门/狗洞跑就是最佳摸出信号；若洞口仍传来切道具或拉栓声，说明主 B 没走，先稳住别急。",
    "risk": "单排最怕「队友在 A 还没开打你就提前在 B 洞交火送掉」，或者 A 点队友已经死光你还缩在 B1 没动静。",
    "retreat": "摸进 B 点拿到 1 个回防背身或占下空点即可，若 A 点已顺利下包立刻卡死 B 门/狗洞拖时间，绝不贪心盲冲警家送残局。",
    "unconventional": {
      "trigger": "对手主 B 喜欢一听到 A 大/A 小交火就秒切刀往警家回防时，每局都能抓到致命背身。",
      "cancel": "若 A 点队友刚出门就被瞬秒 2 人陷入 3v5，立刻取消慢摸，要么快速强偷 B 要么保枪。",
      "counter": "老练的主 B 会在听到 A 声后先在白车多架 5 秒防单摸；出洞时务必用单摸烟遮白车或先清近点再提速。"
    },
    "utilities": [
      "dust2-b-close-lurk-t",
      "dust2-b-outer-lurk-t",
      "dust2-b-close-flashes-t"
    ],
    "sourceNote": "沙二天梯单排 B 洞断回防实战节奏（核心：先听 A 声，后出洞）。",
    "sources": [
      {
        "label": "nades.ai Dust 2 B 洞单摸烟点位",
        "url": "https://nades.ai/zh/dust2"
      }
    ]
  },
  {
    "id": "d2-play-ct-std-long-hold",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪/狙 · A大",
    "zone": "A大",
    "title": "CT A 大反清闪控图与大坑/蓝箱博弈",
    "choice": "开局好身位交 A 大门快烟或直接配合过点墙纯左键反清拐角闪拿下 A 大；站稳后优先躲大坑斜坡利用爆头线架 A 门，若被迫退守则在电梯或 A 坡补封 A 大门烟拖时间。",
    "info": "数清 T 在 A 门外扔了几颗闪和烟；若 T 交了 A 大拐角烟 + 2 颗高爆闪，大概率 3 人重抢，切忌孤军在蓝箱硬拼。",
    "risk": "独自抢 A 大最容易吃 T 门外高爆闪全白被蓝箱/大坑乱枪收割，或在撤退过点时没烟被大坑狙一枪带走。",
    "retreat": "发现 2 人以上抢 A 大且己方无队友帮闪时，立刻留一颗过点反清闪逼退一秒，转身退回 A 坡/电梯补大门烟打防守交叉。",
    "utilities": [
      "dust2-long-doors",
      "dust2-flash-longcorner-cross-ct",
      "dust2-ct-long-doors-elevator",
      "dust2-ct-long-doors-aboost"
    ],
    "sourceNote": "基于 29% 职业高频反清拐角闪与双固定补烟构建的 CT A 大稳健守法。",
    "sources": [
      {
        "label": "nades.ai Dust 2 CT 反清 A 大拐角闪（29%）",
        "url": "https://nades.ai/zh/dust2"
      }
    ]
  },
  {
    "id": "d2-play-ct-std-mid-awp",
    "side": "ct",
    "style": "standard",
    "role": "CT 狙/步枪 · 中路",
    "zone": "中路",
    "title": "CT 中门信息与反制（14 箱炸门雷 + 墙角反清闪）",
    "choice": "开局不急着硬对暗道狙：先在警家 14 箱纯左键炸中门雷消耗过点或炸散 T 中门烟，看清中路人数；T 想摸中门或压 XBOX 时，贴中门外墙纯左键扔反清闪配合队友收割。",
    "info": "开局 5 秒内看清有没有人跳向 B 洞、XBOX 有没有落烟、暗道有没有狙声，把这三个信息报给全队就是中门最大价值。",
    "risk": "中门缝死架极容易被暗道大狙穿门爆头，或者 T 扔完 XBOX 烟直接下 B 洞配合警家烟把你卡死在 B 门外。",
    "retreat": "一旦看到 T 封出警家过点烟（夹 B 信号），不要硬钻烟回警家，立刻退进 B 门或狗洞和主 B 形成 2 人交叉死守 B 点。",
    "utilities": [
      "dust2-mid-doors-hes-ct",
      "dust2-mid-flashes-ct",
      "dust2-ct-smoke-botmid-ctmid",
      "dust2-ct-molly-catwalk-middoors"
    ],
    "sourceNote": "CT 中门核心在于「活下来报人数 + 夹 B 时第一时间退进 B 门协防」。",
    "sources": [
      {
        "label": "tactician.it Dust 2 警家 14 箱中门雷",
        "url": "https://tactician.it/nades/dust-2/mid-doors-he-from-ct-spawn-2-e812732c"
      }
    ]
  },
  {
    "id": "d2-play-ct-std-short-goose",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · A小",
    "zone": "A小",
    "title": "CT A 小 / 鹅位防提速与警家防下包联防",
    "choice": "守 A 小优先在鹅位或 A 平台错位架枪：听到 A 小楼梯齐步声立刻用鹅位原地跳投火烧断楼梯口；若退守警家则备好警家木门烧 A 默认火与警家回防闪拖延下包。",
    "info": "紧盯 XBOX 烟是否落地，同时听 A 小台阶有没有踩水/切道具声；若中路静默但 A 大爆发交火，立刻斜架 A 小防双线夹 A。",
    "risk": "在 A 小楼梯口近架最容易吃 T 一颗 A 小拐角高爆闪全白被一波踩平，导致 A 包点瞬间失守。",
    "retreat": "交完鹅位火后不要站死在鹅位死角，趁火烧 6 秒立刻拉回 A 平台后箱或跳下警家，保留血量等队友到齐配合回防闪一起打。",
    "utilities": [
      "dust2-ct-molly-short-goose",
      "dust2-ct-molly-asite-ctspawn",
      "dust2-flash-aretake-ctspawn-ct",
      "dust2-ct-flash-short-short",
      "dust2-ct-molly-catwalk-middoors"
    ],
    "sourceNote": "整合两颗沙二 CT 核心纯静态火，强化 A 小与 A 包保命拖延。",
    "sources": [
      {
        "label": "csnades.gg Dust 2 鹅位烧 A 小火",
        "url": "https://csnades.gg/dust2/molotovs/short-from-goose"
      }
    ]
  },
  {
    "id": "d2-play-ct-std-b-anchor",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · B区防守",
    "zone": "B区",
    "title": "CT B 区单人主守拖延与保命交叉",
    "choice": "单守 B 区切忌每把站死同一个点：在包点大箱、白车、平台死角与狗洞之间每回合轮换站位；听到 Rush 声第一时间交火/烟拖慢洞口节奏，拿到 1 个人头后立刻藏回掩体等中路与警家队友支援。",
    "info": "分辨「真 Rush B」（3 人以上踩雷顶闪强冲）与「中路夹 B」（B1 静默但中路已封警家烟），后者务必优先提醒中路退进 B 门一起守。",
    "risk": "单 B 最容易犯的错是「躲在包点正中间吃天窗闪全白被秒」，或开局无道具强行进 B1 对枪送掉整个 B 区。",
    "retreat": "如果 B 洞外双烟（狗洞+B 门）已经封齐且敌方 4 人出洞，孤身一人切勿硬拼换 0，直接退进狗洞/警家等 4 名队友齐装打 5v5 回防。",
    "utilities": [
      "dust2-ct-smoke-tunnels-bplat",
      "dust2-ct-flash-bsite-ctmid",
      "dust2-ct-molly-backplat-bdoors",
      "dust2-mid-flashes-ct",
      "dust2-mid-doors-hes-ct"
    ],
    "sourceNote": "沙二单 B 主守天梯保命准则：拖够 8 秒 + 活下来就是胜利。",
    "sources": [
      {
        "label": "bo3.gg Dust 2 B 区主守指南",
        "url": "https://bo3.gg/games/cs2/maps/dust2"
      }
    ]
  },
  {
    "id": "d2-play-ct-unc-mid-push",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 步枪 · 中路",
    "zone": "中路",
    "title": "CT 中路反清闪主动压下 B 洞（偷控中/断后背身）",
    "choice": "观察到 T 爱打慢默认且中路只有 1 人断后时，在 1:35 左右贴中门外墙纯左键弹出中路反清闪，自己或双排队友直接贴左侧墙压进下 B 洞，抓掉中路或 B1 背身拿满整片左半图信息。",
    "info": "确认开局前 12 秒无 XBOX 烟、无暗道狙声且 A 大已传来明显交火或道具声时再动手。",
    "risk": "若暗道藏着断后狙或 XBOX 后正好蹲着 2 个人，单人硬出中门会被秒杀导致中路门户大开。",
    "retreat": "压进下 B 洞清完没发现人立刻在楼梯口听 3 秒 B1 脚步，确认 B 空后不要盲冲匪家，速退回中门把消息转成重防 A 区。",
    "unconventional": {
      "trigger": "T 方习惯开局 3–4 人先抢 A 大、只留 1 人在 B 洞外慢慢摸信息时使用。",
      "cancel": "中门有烟、XBOX 有烟或队友在 A 大刚掉人时立刻取消前压，稳守中门防转点。",
      "counter": "T 会在暗道架断后；务必紧贴中门左侧墙角进下 B 洞，勿在中路正中央久留。"
    },
    "utilities": [
      "dust2-mid-flashes-ct",
      "dust2-mid-doors-hes-ct"
    ],
    "sourceNote": "配合纯静态 CT 中路墙角反清闪的单双排主动拿信息打法。",
    "sources": [
      {
        "label": "tactician.it Dust 2 CT 中路反清闪",
        "url": "https://tactician.it/nades/dust-2/mid-flash-e57fa6cb"
      }
    ]
  },
  {
    "id": "d2-play-ct-unc-a-retake-stack",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 步枪 · A大/警家",
    "zone": "A大",
    "title": "CT 警家「防下包火 + 不白队友回防闪」双道具秒清 A 包",
    "choice": "当 A 点前期失守退回警家时，不要一个接一个上 A 坡白给：先用警家木门纯左键烧 A 默认火逼停下包或把包匪烤出掩体，等队友站上斜坡瞬间原地蹲下左键扔警家回防闪，全员吃背闪同步拉平 A 平台。",
    "info": "听滴包声响起瞬间就是扔默认火的最佳时机；同时报清 T 下的是默认包还是 A 小包，决定回防路线。",
    "risk": "警家集结最怕被 A 小楼梯上的 T 向下俯射偷侧身，以及队友不等回防闪就提前拉出去送掉。",
    "retreat": "如果火烧完仍发现 4 名 T 满血架死 A 大坑与 A 小、己方仅剩 2 人无钳子，果断保枪留长枪打下一局。",
    "unconventional": {
      "trigger": "A 点被迫让出、警家集结至少 2–3 名 CT 且手里留有火与闪时立即喊停队友同步执行。",
      "cancel": "若发现 T 已安全在 A 小方向下完 A 小包且 2 人架死斜坡，改分 1 人走 A 小楼梯双向夹击，勿全堆警家斜坡。",
      "counter": "T 可能会听警家脚步直接从 A 坡跳下抓切道具 timing；扔默认火和回防闪时尽量让 1 名队友先架住斜坡口。"
    },
    "utilities": [
      "dust2-ct-molly-asite-ctspawn",
      "dust2-flash-aretake-ctspawn-ct"
    ],
    "sourceNote": "围绕本站两颗零暴露警家纯静态回防道具（默认火+回防闪）打造的残局翻盘套路。",
    "sources": [
      {
        "label": "csnades.gg Dust 2 警家烧 A 默认火",
        "url": "https://csnades.gg/dust2/molotovs/a-site-from-ct-spawn"
      }
    ]
  }
];

const DUST2_QUIZZES = [
  {
    "id": "d2-quiz-std-1",
    "side": "t",
    "style": "standard",
    "mode": "单排",
    "title": "想控中路夹 B，但 CT 中门大狙架死且 XBOX 没封烟",
    "meta": [
      "1:46",
      "5v5 长枪局",
      "你的位置：匪家/暗道口",
      "手里：AK + 1 烟 + 1 雷 + 1 闪"
    ],
    "scenario": "你想按常规抢中路夹 B，但开局刚探暗道就看到 CT 大狙在中门缝架死，且路人队友没人封 XBOX 烟，3 个人都在 B 洞外和 A 门外各自磨蹭。",
    "cue": "已知信息：CT 中门至少 1 把大狙死架中路，你手里完整保留烟、雷、闪三件套。",
    "options": [
      {
        "key": "A",
        "text": "拿着 AK 强行大拉暗道跟 CT 中门大狙对一枪，打赢直接控中路",
        "verdict": "high-risk",
        "verdictLabel": "高风险陷阱",
        "analysis": "沙二中路拿步枪干拉暗道大狙是单排送首杀第一大坑。距离极远、门缝极窄，胜率不足两成，一死队友立刻陷入 4v5。"
      },
      {
        "key": "B",
        "text": "先在安全位用暗道木箱中门烟或匪家固定 XBOX 烟遮住狙线，再安全贴进 XBOX 用背后闪/炸门雷推进",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "教科书处理！暗道木箱纯左键中门烟和匪家 XBOX 固定烟都是零暴露纯静态投法，封完大狙立刻失效，你还能保留雷和闪继续控中或夹 B。"
      },
      {
        "key": "C",
        "text": "直接放弃中路，扭头跑去 A 门外跟着路人干冲 A 大",
        "verdict": "situational",
        "verdictLabel": "偏被动",
        "analysis": "虽然不送头，但把中路完全白让给 CT 大狙后，CT 能轻松看清你们转点动向并提前重防 A，白白浪费了手里的一颗控中烟。"
      }
    ],
    "takeaway": "沙二打 T 中路记住铁律：手里有烟就绝不拿步枪干拉大狙——一颗固定点 XBOX 烟或暗道中门烟就能 0 风险废掉对手 $4750 的大狙。",
    "utilities": [
      "dust2-xbox-smokes-t",
      "dust2-mid-doors-suicide-t",
      "dust2-top-mid-flashes-t"
    ]
  },
  {
    "id": "d2-quiz-std-2",
    "side": "t",
    "style": "standard",
    "mode": "双排",
    "title": "0:50 队友在 A 大换掉 1 人被架停，你在 B 洞静摸没听到声怎么选？",
    "meta": [
      "0:50",
      "4v4 长枪局",
      "你的位置：B1 洞内",
      "双排队友带包在匪家/中路"
    ],
    "scenario": "A 大 2 名路人打掉 1 个 CT 后被 A 坡和电梯架停，目前 4v4。你一直在 B1 静步没露任何声音，刚才听到 B 点里有一段往 B 门走的急促脚步，之后 B 点彻底安静了 5 秒。",
    "cue": "已知信息：A 点激战正酣，主 B 极可能已往 B 门/警家方向靠拢协防，B 点最多 1 人甚至已经空点。",
    "options": [
      {
        "key": "A",
        "text": "立刻交 B1 天窗闪大脚步直接冲出 B 洞往白车扫射",
        "verdict": "viable",
        "verdictLabel": "可行但易漏人",
        "analysis": "如果 B 真全空能快速拿点，但一旦 B 门还有人没走远，大脚步+闪光会立刻把他叫回来架死洞口；不如借单摸烟先静步确认。"
      },
      {
        "key": "B",
        "text": "扔一颗 B 洞近点/外围单摸烟静步贴烟边摸出清白车与平台，确认空点或偷掉背身后立刻喊双排带包转 B",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "信息转化为胜势的最佳操作！单摸烟既能遮住远点可能留守的架枪线，静步又不会吓跑准备回防的 CT，一旦确认 B 空，带包队友 12 秒就能安全落位下包。"
      },
      {
        "key": "C",
        "text": "觉得时间不多了，立刻放弃 B 洞全速跑回匪家去 A 大帮路人硬打 A",
        "verdict": "high-risk",
        "verdictLabel": "浪费空点",
        "analysis": "你从 B1 绕到 A 大起码要 18 秒，到场时 A 大队友早打完了，且正撞进 CT 3–4 人的重防包围圈，等于亲手把空虚的 B 点拱手相让。"
      }
    ],
    "takeaway": "沙二 B 洞单摸最值钱的瞬间就是「A 大开火 5 秒后」——听到 B 点往外撤的脚步立刻借单摸烟渗入，把对手回防心理变成白捡的包点。",
    "utilities": [
      "dust2-b-close-lurk-t",
      "dust2-b-outer-lurk-t",
      "dust2-b-doors-smokes-t"
    ]
  },
  {
    "id": "d2-quiz-std-3",
    "side": "ct",
    "style": "standard",
    "mode": "单排",
    "title": "CT 抢完 A 大后收到「XBOX 落烟 + 下 B 洞有脚步」，怎么轮换？",
    "meta": [
      "1:34",
      "5v5 长枪局",
      "你的位置：A 大辅助位（蓝箱旁）",
      "队友在大坑架 A 门"
    ],
    "scenario": "开局你和队友顺利抢下 A 大，确认 A 门外空无一人。此时中路队友急报：「XBOX 落烟了，下 B 洞听到至少两个脚步，可能要夹 B 或提 A 小！」",
    "cue": "已知信息：A 门外安全无人，敌方主力大概率集中在中路与下 B 洞准备夹 B 或上 A 小。",
    "options": [
      {
        "key": "A",
        "text": "两人都继续留在 A 大，一起慢慢摸进 A 门去抄 T 匪家大后路",
        "verdict": "high-risk",
        "verdictLabel": "高风险慢拍",
        "analysis": "两个人一起绕匪家太慢！等你摸到匪家时，中路夹 B 早就 4 打 2 把 B 点推平下包了，剩下回防极难打。"
      },
      {
        "key": "B",
        "text": "留大坑队友 1 人架死 A 门（或单摸拿信息），你立刻切刀经 A 坡撤回 A 小/警家帮中路和 B 区补防",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "沙二 CT 最核心的防守律动！拿完 A 大就是为了只留 1 人锁死 A 门，把第 2 人瞬间释放到 A 小和警家，既防住 A 小提速又能秒支援 B 点。"
      },
      {
        "key": "C",
        "text": "两人都直接放弃 A 大全撤回 A 包点缩着",
        "verdict": "situational",
        "verdictLabel": "白丢控图",
        "analysis": "好不容易花道具抢下来的 A 大直接白送，如果 T 只是中路佯攻实则回头摸 A 门，你们会完全丢失 A 大信息被双线夹死。"
      }
    ],
    "takeaway": "沙二 CT 抢 A 大不是为了 2 个人在 A 大过日子，而是「抢完留 1 个、撤 1 个」把中路与 A 小防线瞬间加厚。",
    "utilities": [
      "dust2-flash-longcorner-cross-ct",
      "dust2-ct-molly-short-goose"
    ]
  },
  {
    "id": "d2-quiz-std-4",
    "side": "ct",
    "style": "standard",
    "mode": "双排",
    "title": "守鹅位听到 A 小楼梯 3 人齐步提速，手里有火有队友怎么打？",
    "meta": [
      "1:18",
      "5v5 长枪局",
      "你的位置：A 包后鹅位",
      "双排队友在警家斜坡"
    ],
    "scenario": "你在鹅位防守 A 小，突然听到 A 小楼梯传来 3 个人急促脚步和切闪声音，A 小过点烟也刚刚飞出。你手里满血拿步枪 + 1 颗燃烧弹 + 1 闪，双排队友在警家斜坡待命。",
    "cue": "已知信息：敌方至少 3 人抱团提速 A 小，马上就要出楼梯拐角丢推进闪。",
    "options": [
      {
        "key": "A",
        "text": "直接站在鹅位正面对准楼梯口硬架枪，争取一口气扫死三个",
        "verdict": "high-risk",
        "verdictLabel": "吃闪被秒",
        "analysis": "对面有 3 人且正在切推进闪，站在鹅位明点硬架极容易全白被秒，一死包点直接沦陷，连手里的燃烧弹都白白浪费。"
      },
      {
        "key": "B",
        "text": "立刻用鹅位原地跳投火烧断 A 小楼梯口逼停节奏，同时喊警家队友架斜坡防跳下，自己趁火燃烧 6 秒拉回平台后或退警家等队友夹击回防",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "价值最大化！鹅位火瞬间打断 T 的过点烟+推进闪同步，拖出整整 6 秒足够 B/中路队友赶到警家；你保住满血与队友形成交叉，胜率大幅提高。"
      },
      {
        "key": "C",
        "text": "一颗道具不交直接跳下警家放空 A 包点",
        "verdict": "situational",
        "verdictLabel": "浪费拖延",
        "analysis": "虽然活下来了，但没交鹅位火让 T 零损耗秒下安全包，队友还没赶到警家就被迫打难打的回防残局。"
      }
    ],
    "takeaway": "单守 A 小的核心不是「1 打 3 当英雄」，而是「用一颗鹅位火把对手的提速拆散，保住命等警家和 B 区队友到齐」。",
    "utilities": [
      "dust2-ct-molly-short-goose",
      "dust2-ct-molly-asite-ctspawn",
      "dust2-flash-aretake-ctspawn-ct"
    ]
  },
  {
    "id": "d2-quiz-unc-1",
    "side": "t",
    "style": "unconventional",
    "mode": "单排",
    "title": "CT 每把开局 3 人爆闪强抢 A 大，路人队友还一直去送怎么破？",
    "meta": [
      "1:55 冻结时间",
      "比分 3-6",
      "你的位置：中路/B 洞",
      "长枪局"
    ],
    "scenario": "对手 CT 连续三回合开局 3 人连闪强抢 A 大，己方路人队友头铁非要往 A 门撞，每把开局 15 秒就变 3v5 劣势。",
    "cue": "已知信息：CT 开局在 A 大投入了整整 3 名队员和大量反清闪，意味着中路 + B 区最多只有 2 名 CT！",
    "options": [
      {
        "key": "A",
        "text": "自己也冲去 A 大陪路人 5 人硬碰硬，跟对面拼枪法",
        "verdict": "high-risk",
        "verdictLabel": "正中下怀",
        "analysis": "CT 重兵+反清闪最喜欢你 5 个人挤在窄窄的 A 门里吃闪送团灭，正中对手下怀。"
      },
      {
        "key": "B",
        "text": "冻结时间一句话喊停：「对面每把 3 抢 A 大，这把别去 A 门！我直接封 XBOX + 警家烟，全员一波中路夹 B 或 B 洞外双烟提速 B！」",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "最直接的战术惩罚！CT 把 3 个人和道具全砸在空无一人的 A 大时，你们 5 人借 XBOX 烟/B 洞双烟打穿仅剩 1–2 人的 B 区几乎零阻力，拿完分还能把对面逼回常规防守。"
      },
      {
        "key": "C",
        "text": "不管队友怎么送，自己一个人静静缩在 B1 等残局 1v4",
        "verdict": "situational",
        "verdictLabel": "消极放弃",
        "analysis": "坐视队友白给等于慢性输掉整场，单排用一句简单明确的话把队友带离对手的陷阱区，比打残局容易得多。"
      }
    ],
    "takeaway": "沙二对手 3 人重抢 A 大时，最好的反制不是去 A 门硬刚，而是「直接把 A 大让给他当空气，5 个人提速打爆中路与 B 区」。",
    "utilities": [
      "dust2-xbox",
      "dust2-ct-mid-smokes-t",
      "dust2-b-outside-2exec-t",
      "dust2-flash-bsite-tunnels-t"
    ]
  },
  {
    "id": "d2-quiz-unc-2",
    "side": "t",
    "style": "unconventional",
    "mode": "双排",
    "title": "XBOX 后刚封烟就被 CT 14 箱炸烟雷炸成 45 血，下一步怎么办？",
    "meta": [
      "1:36",
      "5v5 长枪局",
      "你的位置：XBOX 背后（45 HP）",
      "双排队友在下 B 洞满血"
    ],
    "scenario": "你和双排队友准备打中路夹 B，中门刚落烟就飞来一颗 CT 14 箱精准中门雷把烟炸散，还把你炸成 45 HP，同时中门缝闪过 CT 枪口。",
    "cue": "已知信息：CT 已交出中门雷且此刻正架着散烟后的中门缝，你仅剩 45 HP 但手里还有警家烟与背后闪，队友在下 B 洞满血。",
    "options": [
      {
        "key": "A",
        "text": "趁烟刚散立刻干拉出去和门后 CT 对枪拼命",
        "verdict": "high-risk",
        "verdictLabel": "白给送首杀",
        "analysis": "你只有 45 HP（步枪两发身体或一发穿门就死），且对面刚炸散烟正预瞄着 XBOX 边缘，干拉几乎必死。"
      },
      {
        "key": "B",
        "text": "先缩回 XBOX 后不要露头，等烟雾 2 秒重新合拢或直接蹲跳封出警家烟，改为扔 XBOX 背后闪掩护满血队友先拉，自己残血打二号位补枪与道具手",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "残血角色转换的典范！45 HP 不再适合当首拉肉盾，缩墙角把警家烟和背后闪全交出来，让满血队友顶第一枪线，你跟在后面收割补枪价值最大。"
      },
      {
        "key": "C",
        "text": "直接大脚步往匪家后撤，把下 B 洞的队友单独留在中路",
        "verdict": "situational",
        "verdictLabel": "卖掉队友",
        "analysis": "不打招呼直接撤会让下 B 洞队友被中门反清出来直接包死；先交完手里的闪烟或喊队友一起退才稳妥。"
      }
    ],
    "takeaway": "残血后千万别硬抢首拉位——把血量最少的自己转成「道具手 + 二号补枪」，手里的烟闪和一发爆头威力丝毫没减。",
    "utilities": [
      "dust2-ct-mid-smokes-t",
      "dust2-top-mid-flashes-t",
      "dust2-t-he-middoors-xbox"
    ]
  },
  {
    "id": "d2-quiz-unc-3",
    "side": "ct",
    "style": "unconventional",
    "mode": "单排",
    "title": "CT 半起局（MP9/沙鹰）面对 T 爱打中路夹 B 与 A 小，怎么摆阵翻盘？",
    "meta": [
      "1:55 冻结时间",
      "比分 6-8",
      "CT 经济约 $2300 半起局"
    ],
    "scenario": "对手 T 刚连拿三分且最爱封 XBOX 打中路夹 B 或 A 小提速。CT 这把只够起 MP9/MAC/沙鹰+半甲+少量闪烟，路人看起来又准备 2A 大 1中 2B 散开去跟 AK 远距离对枪。",
    "cue": "已知信息：沙二 A 大极度空旷，冲锋枪/手枪远距离打 AK 几乎零胜率；而 A 小拐角、B 洞口与中门近点交战距离极短。",
    "options": [
      {
        "key": "A",
        "text": "按常规派 2 个拿 MP9 的去抢 A 大，赌对面枪法失误",
        "verdict": "high-risk",
        "verdictLabel": "送枪送经济",
        "analysis": "A 大距离超过 40 米，MP9 面对 AK 和大狙几乎毫无还手之力，开局白送两个人头直接葬送翻盘希望。"
      },
      {
        "key": "B",
        "text": "开麦简洁喊一句：「这把半起全放 A 大！3 人近点守 A 小+中门，2 人缩 B 近角，抓近战收枪！」自己买 MP9+反清闪守中门近点或 A 小近角",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "沙二 CT 半起翻盘率最高的阵型！放掉长距离的 A 大，把火力全部塞进 A 小拐角、中门后和 B 洞近点，MP9 配合中路反清闪一波近战扫射极易收掉 3 把 AK 翻盘。"
      },
      {
        "key": "C",
        "text": "喊 5 个人全部起沙鹰抱团藏在 A 大坑赌对面来 A 大",
        "verdict": "situational",
        "verdictLabel": "纯赌运气",
        "analysis": "对手既然爱打中路夹 B 和 A 小，5 人赌 A 大极容易全员扑空，还要拿沙鹰去回防满装 AK 守的 B 点，容错率过低。"
      }
    ],
    "takeaway": "沙二 CT 半起局的核心是「绝不在 A 大跟 AK 打远距离」——放 A 大、重压 A 小/中门/B 洞近角，让冲锋枪的近战威力发挥到极致。",
    "utilities": [
      "dust2-mid-flashes-ct",
      "dust2-ct-long-doors-elevator"
    ]
  },
  {
    "id": "d2-quiz-unc-4",
    "side": "ct",
    "style": "unconventional",
    "mode": "双排",
    "title": "2v2 残局 T 正在 A 默认位下包，你和队友都在警家且有火有闪",
    "meta": [
      "0:32",
      "2v2 残局",
      "你的位置：警家木门角",
      "手里：1 火 + 1 闪 + 拆弹器"
    ],
    "scenario": "A 包点刚刚响起滴包声（默认箱位置），你和双排队友都在警家满血且有钳子。敌方 2 名 T 大概率 1 人在默认箱下包、1 人在 A 平台或 A 小架斜坡。",
    "cue": "已知信息：你站位就在警家，手里正好有警家木门烧 A 默认火 + 警家蹲投回防闪，两颗均为零暴露纯静态投法。",
    "options": [
      {
        "key": "A",
        "text": "趁滴包声直接 2 个人大脚步冲上 A 坡拼枪抢抓包匪",
        "verdict": "high-risk",
        "verdictLabel": "易被一穿二",
        "analysis": "A 坡无掩体且仰角吃亏，负责掩护下包的另一名 T 正预瞄着斜坡口，两个人盲冲极易被一穿二直接丢掉大好残局。"
      },
      {
        "key": "B",
        "text": "立刻先在警家木门扔烧 A 默认火打断下包并烤出包匪，紧接在警家角蹲下左键扔不白队友回防闪，闪爆瞬间双人同步拉平 A 平台清人",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "残局满分教科书！默认火要么烧死强下包的包匪、要么逼他中断下包狼狈位移；紧接的不白队友高爆回防闪直接全白架斜坡的掩护 T，2v2 瞬间变成白打局！"
      },
      {
        "key": "C",
        "text": "让队友单独走 A 坡吸引火力，你自己慢慢静步绕去 A 小楼梯打背身",
        "verdict": "situational",
        "verdictLabel": "节奏脱节",
        "analysis": "绕 A 小需要 15 秒以上，等你绕到时包早下完、队友也可能已经 1 打 2 阵亡，浪费了手里最致命的警家默认火+回防闪同步窗口。"
      }
    ],
    "takeaway": "警家残局手里留有「警家烧 A 默认火 + 警家回防闪」时，千万别省道具硬冲斜坡——先火断包、后闪同步双拉，2v2 胜率直接翻倍。",
    "utilities": [
      "dust2-ct-molly-asite-ctspawn",
      "dust2-flash-aretake-ctspawn-ct"
    ]
  }
];

// Anubis (阿努比斯): 12 tactics (2 pistol + 4 force + 6 full) + 12 playstyles + 8 quizzes
const ANUBIS_TACTICS = [
  {
    "id": "anu-tac-t-mid-water-default",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "中门烟 + 水下连接烟双控中水默认",
    "subtitle": "阿努比斯 T 方控图母体 · 拿下中路与水下后 1:15 定方向夹 B 或转 A",
    "players": "单排可呼 / 双排中水最稳",
    "timing": "长枪局开局（1:55–1:15）",
    "callout": "「我封中门和水下连接烟，两个跟我控中路和水下，B 外和 A 外架前压，拿完看对面哪边人少就夹哪！」",
    "summary": "阿努比斯本质是一张争夺水下与中路的图。开局用中门烟与水下连接烟挡住 CT 中门狙与小黑屋视野，安全跳水并拿下中桥，把 CT 压缩回两个包点，随后视敌方交道具情况无缝切入水下夹 B 或水下打 A。",
    "roles": [
      {
        "badge": "1",
        "name": "中路主力",
        "task": "好身位直接扔中路快烟（或废墟中门固定烟），随后给桥前抢中闪清掉中桥与门洞近点。"
      },
      {
        "badge": "2",
        "name": "水下破点/连接道具手",
        "task": "匪家小巷封水下连接烟（或好身位快烟），安全跳水占住水下与栈道，架防 CT 跳水反清。"
      },
      {
        "badge": "3",
        "name": "B 外废墟默认",
        "task": "听 B 主门与黑屋动静防 CT 前压，保留废墟 3 烟 1 闪或 B 柱雷等待同步夹 B。"
      },
      {
        "badge": "4",
        "name": "A 外小船架前压",
        "task": "架 A 大防 CT 前压与 A 台消耗雷，保留小船闪与天堂烟随时转打 A。"
      },
      {
        "badge": "5",
        "name": "自由补位",
        "task": "先帮水下补枪防 CT 天堂闪压水，中水稳控后按指挥靠向优势侧形成 3-2 夹击。"
      }
    ],
    "steps": [
      "【1:52 双核心烟】1 号位封中门（快烟或中路废墟左右键跳投），2 号位同步封水下连接（快烟或匪家小巷角固定烟）。",
      "【1:44 控桥跳水】1 号位在桥前废墟扔抢中闪拉过中桥清近点，2/5 号位借连接烟安全下水占领水下通道。",
      "【1:32 收集信息】听 CT 是否交天堂反清水下闪、小黑屋是否交火雷；若 CT 交重道具死守小黑屋，果断喊水下+A 外转打 A。",
      "【1:15 发动总攻】确认敌方薄弱侧后，2/5 号位直接转小黑屋夹 B，或上水下台阶用「水下 A 一点 2 爆」配合 A 外打 A。"
    ],
    "fallback": "若 CT 开局秒给水下楼梯快烟 + 天堂反清闪重抢水下：切忌混楼梯烟硬跳水送首杀，立刻退回桥后与匪家，改由 4 人集结匪家 B 一点 3 爆直接平推空虚的 B 主门。",
    "utilities": [
      "anubis-mid",
      "anubis-window-smokes-t",
      "anubis-conn",
      "anubis-con-smokes-t",
      "anubis-mid-flashes-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              475,
              900
            ],
            [
              505,
              760
            ],
            [
              515,
              625
            ],
            [
              538,
              505
            ]
          ],
          "color": "t",
          "label": "抢中桥"
        },
        {
          "pts": [
            [
              495,
              900
            ],
            [
              635,
              780
            ],
            [
              670,
              625
            ],
            [
              565,
              610
            ]
          ],
          "color": "t2",
          "label": "跳水控水下"
        },
        {
          "pts": [
            [
              445,
              900
            ],
            [
              315,
              780
            ],
            [
              260,
              665
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "B外架前压"
        },
        {
          "pts": [
            [
              515,
              900
            ],
            [
              720,
              740
            ],
            [
              775,
              550
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "A外架枪"
        }
      ],
      "utils": [
        {
          "x": 538,
          "y": 465,
          "type": "smoke",
          "label": "中门烟"
        },
        {
          "x": 420,
          "y": 605,
          "type": "smoke",
          "label": "水下连接烟"
        },
        {
          "x": 552,
          "y": 525,
          "type": "flash",
          "label": "抢中闪"
        }
      ],
      "markers": [
        {
          "x": 525,
          "y": 565,
          "side": "t",
          "text": "1"
        },
        {
          "x": 625,
          "y": 625,
          "side": "t",
          "text": "2"
        },
        {
          "x": 265,
          "y": 685,
          "side": "t",
          "text": "3"
        },
        {
          "x": 768,
          "y": 535,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Anubis 中路与水下控图指南",
        "url": "https://bo3.gg/games/cs2/maps/anubis"
      },
      {
        "label": "csnades.gg Anubis 道具库",
        "url": "https://csnades.gg/anubis"
      }
    ],
    "adaptationNote": "围绕阿努比斯 T 方中路与水下控图轴心整理，全部采用本站纯静态快烟与固定点烟闪。"
  },
  {
    "id": "anu-tac-t-water-b-split",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "水下破小黑屋 + B 废墟 3 烟 1 闪夹 B（2-3 夹击）",
    "subtitle": "阿努比斯 T 方最致命爆弹 · 小黑屋与 B 主门同步咬合撕裂 B 点",
    "players": "双排最爽 / 单排打水下或废墟皆可主导",
    "timing": "控下水下后或长枪局中期（1:35–0:45）",
    "callout": "「我水下荷叶池给闪破小黑屋，废墟那边直接扔 3 烟 1 闪加 B 柱火雷，小黑屋开火一起拉进 B 点！」",
    "summary": "单纯从 B 主门干冲容易被小黑屋、神庙与 B 柱三线交叉融化。通过水下 2 人借荷叶池瞬闪强清小黑屋 + 栈道烧 B 柱火，同步配合 B 废墟「一位多用 3 烟 1 闪」与废墟炸 B 柱雷，瞬间把 B 点守军夹死在包点中央。",
    "roles": [
      {
        "badge": "1",
        "name": "水下破小黑屋主攻",
        "task": "水下荷叶池纯左键扔反清连接闪，清掉小黑屋 CT 后顺势压进小黑屋直插 B 包点侧腰。"
      },
      {
        "badge": "2",
        "name": "水下栈道道具/补枪",
        "task": "先给栈道 B 柱清点火（或 B 警家左侧烟），紧跟 1 号位补枪进小黑屋并架神庙方向。"
      },
      {
        "badge": "3",
        "name": "B 废墟多爆手",
        "task": "站在 B 废墟铁窗位用「废墟 3 烟 + 1 闪」不动脚封齐后点/B 柱/连接并扔高爆进点闪。"
      },
      {
        "badge": "4",
        "name": "B 主门破点与雷手",
        "task": "先扔废墟炸 B 柱消耗雷重创柱后主守，借高爆闪率先拉出 B 主门清近角与包点。"
      },
      {
        "badge": "5",
        "name": "B 主门包匪/断后",
        "task": "带包进点安全下小黑屋/主门包，防中路或 A 区绕后偷背身。"
      }
    ],
    "steps": [
      "【1:42 占水下】1/2 号位先用连接烟安全跳水就位，3/4/5 号位同步静音集结至 B 废墟与 B 主门外。",
      "【1:26 水下清小黑屋】2 号位栈道扔 B 柱清点火，1 号位荷叶池纯左键弹连接反清闪，双人迅速吃掉小黑屋并架住连接口。",
      "【1:20 废墟 3 烟 1 闪 + B 柱雷】4 号位废墟跳投炸 B 柱雷，3 号位铁窗位连续封烟并抛出高爆进点闪。",
      "【1:14 双线同步清点】小黑屋与 B 主门两面同时拉出收割残血/全白 CT，立刻下包转守小黑屋与神庙回防口。"
    ],
    "fallback": "若水下刚清小黑屋就吃到 B 彩绘柱连火带雷阵亡 1 人：不要硬撞火海，退回水下喊 B 废墟留烟，直接改由水下转 A 打空虚的 A 包点。",
    "utilities": [
      "anubis-con-flashes-t",
      "anubis-molly-bpillar-cat-t",
      "anubis-b-ruins-4exec-t",
      "anubis-t-flash-bsite-ruins",
      "anubis-t-he-bpillar-ruins",
      "anubis-b-left-ct-smoke-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              625,
              620
            ],
            [
              505,
              610
            ],
            [
              420,
              580
            ],
            [
              355,
              530
            ]
          ],
          "color": "t",
          "label": "水下破小黑屋"
        },
        {
          "pts": [
            [
              265,
              695
            ],
            [
              220,
              595
            ],
            [
              270,
              520
            ],
            [
              325,
              495
            ]
          ],
          "color": "t2",
          "label": "B主门同步出"
        }
      ],
      "utils": [
        {
          "x": 405,
          "y": 588,
          "type": "flash",
          "label": "连接反清闪"
        },
        {
          "x": 322,
          "y": 506,
          "type": "molotov",
          "label": "B柱火+雷"
        },
        {
          "x": 355,
          "y": 420,
          "type": "smoke",
          "label": "废墟3烟遮回防"
        }
      ],
      "markers": [
        {
          "x": 488,
          "y": 605,
          "side": "t",
          "text": "1"
        },
        {
          "x": 572,
          "y": 612,
          "side": "t",
          "text": "2"
        },
        {
          "x": 265,
          "y": 675,
          "side": "t",
          "text": "3"
        },
        {
          "x": 235,
          "y": 575,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Anubis 水下夹 B 战术解析",
        "url": "https://bo3.gg/games/cs2/maps/anubis"
      },
      {
        "label": "csnades.gg Anubis B 柱雷与废墟道具",
        "url": "https://csnades.gg/anubis"
      }
    ],
    "adaptationNote": "结合本站「B 废墟 3 烟 1 闪」一位多用与「废墟炸 B 柱雷」，让双排分别打水下和 B 外即可打出极高同步率。"
  },
  {
    "id": "anu-tac-t-a-water-exec",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "水下 A 一点 2 爆 + 小船闪 + 后点火标准打 A",
    "subtitle": "一人水下封齐天堂与平台双烟 · 配小船闪与陶罐后点火平推 A 点",
    "players": "单排极强 / 3-2 夹 A 更稳",
    "timing": "长枪局开局或控水转 A（1:40–0:45）",
    "callout": "「我水下台阶把天堂和平台全封了，陶罐补颗 A 后点火，小船给进 A 高爆闪一起压包点！」",
    "summary": "阿努比斯 A 点的高低差极难干拉。利用水下台阶角「一点 2 爆」不动脚连封 A 天堂 + A 平台双烟彻底废掉高台狙位，配合 A 外陶罐后点清点火与小船进 A 高爆闪，再由中路补摄像头烟夹击，轻松平推 A 包。",
    "roles": [
      {
        "badge": "1",
        "name": "水下双烟道具手",
        "task": "水下台阶角用「水下 A 一点 2 爆」连封 A 天堂与 A 平台，紧接着补进 A 大跟进或中路断后。"
      },
      {
        "badge": "2",
        "name": "A 外火闪辅助手",
        "task": "先在 A 外陶罐旁原地跳投烧 A 包后点清点火，再到小船门口扔进 A 高爆闪掩护破点。"
      },
      {
        "badge": "3",
        "name": "A 大首出破点",
        "task": "吃小船高爆闪拉出 A 大，优先清干净喷泉近角与包点左侧残敌。"
      },
      {
        "badge": "4",
        "name": "中路/摄像头协防",
        "task": "在 A 外落差位封 A 摄像头烟（或从连接摸进 A 摄像头），切断中路往 A 的交叉火力。"
      },
      {
        "badge": "5",
        "name": "A 大包匪/补枪",
        "task": "跟进补枪并快速在包点安全下包，下完立即拉回小船与 A 大交叉守包。"
      }
    ],
    "steps": [
      "【1:44 控水就位】1 号位安全跳水到达水下台阶角（防 CT 天堂闪），2/3/5 号位贴近 A 外小船与陶罐，4 号位卡中路。",
      "【1:32 一位双爆】1 号位不动脚连扔天堂烟 + A 平台烟；4 号位同步补 A 摄像头烟，把 A 点所有远距离狙位彻底封死。",
      "【1:26 火闪清包点】2 号位陶罐烧 A 包后点逼出藏人 CT，紧接小船门口扔原地跳投高爆闪白掉喷泉与包点近点。",
      "【1:20 占点下包】3/5 号位借闪平推占点下包，1/4 号位立刻卡死水下与摄像头防 CT 绕后回防。"
    ],
    "fallback": "若 A 大入口吃到 CT A 台消耗雷且天堂烟前被反清闪打掉 1 人：切勿强行 2 人干冲 A 包，保留烟雾立刻经水下快速转小黑屋打 B。",
    "utilities": [
      "anubis-a-water-2exec-t",
      "anubis-flash-asite-boat-t",
      "anubis-molly-abacksite-water-t",
      "anubis-t-molly-plat-amain",
      "anubis-t-molly-asite-water",
      "anubis-a-heaven-smoke-t",
      "anubis-a-camera-smoke-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              675,
              615
            ],
            [
              765,
              510
            ],
            [
              790,
              390
            ],
            [
              755,
              265
            ]
          ],
          "color": "t",
          "label": "A大主推"
        },
        {
          "pts": [
            [
              538,
              505
            ],
            [
              585,
              415
            ],
            [
              645,
              345
            ],
            [
              720,
              275
            ]
          ],
          "color": "t2",
          "label": "中路切摄像头"
        },
        {
          "pts": [
            [
              625,
              615
            ],
            [
              705,
              575
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "水下双烟后补位"
        }
      ],
      "utils": [
        {
          "x": 668,
          "y": 258,
          "type": "smoke",
          "label": "天堂+平台双烟"
        },
        {
          "x": 688,
          "y": 330,
          "type": "smoke",
          "label": "摄像头烟"
        },
        {
          "x": 775,
          "y": 252,
          "type": "molotov",
          "label": "A后点火+小船闪"
        }
      ],
      "markers": [
        {
          "x": 660,
          "y": 595,
          "side": "t",
          "text": "1"
        },
        {
          "x": 798,
          "y": 425,
          "side": "t",
          "text": "2"
        },
        {
          "x": 775,
          "y": 485,
          "side": "t",
          "text": "3"
        },
        {
          "x": 585,
          "y": 420,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Anubis A 区爆弹指南",
        "url": "https://bo3.gg/games/cs2/maps/anubis"
      },
      {
        "label": "nades.ai Anubis 小船闪与后点火统计",
        "url": "https://nades.ai/zh/anubis"
      }
    ],
    "adaptationNote": "将「水下 A 一点 2 爆」+「小船进 A 闪」+「陶罐后点火」打包为全静态无跑跳流程，单排也能打出完整打 A 爆弹。"
  },
  {
    "id": "anu-tac-t-b-tspawn-exec",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "匪家 B 一点 3 爆远程提速平推 B 点",
    "subtitle": "零暴露匪家封齐神庙 + 警家左 + 小黑屋 · 专门绕开 CT 重水下防守",
    "players": "单排神器（1 人匪家封 3 烟、4 人抱团冲 B）",
    "timing": "对手重兵抢水下 / 半起强推局（1:50–1:10）",
    "callout": "「对面每把都重水下！别跳水了，我在匪家把 B 三颗烟全封上，四个人给颗 B 柱雷直接冲穿 B 主门！」",
    "summary": "当 CT 频繁用天堂闪与楼梯烟重抢水下导致 T 跳水吃亏时，直接放弃水下争夺：1 人站在匪家石柱角用「匪家 B 一点 3 爆」零暴露封齐神庙、B 警家左与小黑屋，4 名队友同步配废墟炸 B 柱雷一波碾穿 B 主门。",
    "roles": [
      {
        "badge": "1",
        "name": "匪家 3 烟爆弹手",
        "task": "开局直接贴匪家石柱角，用「匪家 B 一点 3 爆」连续 3 颗原地跳投封死神庙、警家左与小黑屋，封完补防中路绕后。"
      },
      {
        "badge": "2",
        "name": "B 废墟雷手/补枪",
        "task": "在 B 废墟墙角原地跳投炸 B 柱消耗雷，紧跟 3 号位拉进 B 包点。"
      },
      {
        "badge": "3",
        "name": "B 主门破点双人",
        "task": "等 3 烟落地、B 柱雷炸响瞬间双拉出 B 主门，优先清干净 B 柱与近左死角。"
      },
      {
        "badge": "4",
        "name": "包匪",
        "task": "贴墙跟进直接在 B 柱后安全下包，下完立刻抢占后点与 B 主门防回防。"
      }
    ],
    "steps": [
      "【1:50 极速就位】1 号位留在匪家石柱角，2/3/4 号位静步快速集结至 B 废墟与 B 主门外，不给中路与水下任何声音。",
      "【1:40 匪家三连烟】1 号位原地跳投连续封出神庙烟、B 警家左烟与小黑屋烟，彻底把 B 点隔成孤岛。",
      "【1:32 雷爆同步冲】2 号位废墟跳投炸 B 柱雷炸残柱后主守，3/4 号位踩雷声抱团冲进 B 主门清点下包。",
      "【1:15 反架回防】1 号位沿废墟补上断中路/小黑屋回防，包点全员卡死神庙与警家烟边缘拖时间。"
    ],
    "fallback": "若 B 主门在 3 烟落地前就吃到黑屋封 B 主门烟并听到 3 人重 B 脚步：1 号位立刻喊停转头走水下+A 大打空 A。",
    "utilities": [
      "anubis-b-tspawn-3exec-t",
      "anubis-t-he-bpillar-ruins",
      "anubis-b-temple-smoke-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              425,
              895
            ],
            [
              275,
              725
            ],
            [
              220,
              585
            ],
            [
              285,
              515
            ],
            [
              340,
              485
            ]
          ],
          "color": "t",
          "label": "4人冲B主门"
        },
        {
          "pts": [
            [
              475,
              905
            ],
            [
              375,
              765
            ],
            [
              270,
              695
            ]
          ],
          "color": "t2",
          "dashed": true,
          "label": "3烟后补位断后"
        }
      ],
      "utils": [
        {
          "x": 368,
          "y": 420,
          "type": "smoke",
          "label": "神庙+左+黑屋3烟"
        },
        {
          "x": 325,
          "y": 515,
          "type": "he",
          "label": "废墟炸B柱雷"
        }
      ],
      "markers": [
        {
          "x": 465,
          "y": 900,
          "side": "t",
          "text": "1"
        },
        {
          "x": 265,
          "y": 680,
          "side": "t",
          "text": "2"
        },
        {
          "x": 230,
          "y": 575,
          "side": "t",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Anubis 匪家 B 一点 3 爆与 B 柱雷",
        "url": "https://csnades.gg/anubis"
      }
    ],
    "adaptationNote": "围绕本站专属「匪家 B 一点 3 爆」单站位三烟设计，零暴露且专克 CT 重兵压水下的打法。"
  },
  {
    "id": "anu-tac-t-unc-fast-con-b",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "开局连接快烟 + 荷叶池瞬闪强破小黑屋提 B",
    "subtitle": "极速抢水打对手立足未稳 · 15 秒撕开小黑屋直插 B 包心腹",
    "players": "2–3 人跳水联动（水下快攻）",
    "timing": "对手习惯慢站位或开局把道具都交在中门/B 门时（1:55–1:32）",
    "callout": "「对面开局不压水！给颗连接外快烟，三个人直接秒跳水吃荷叶池瞬闪强穿小黑屋打 B！」",
    "summary": "利用好身位直接封出连接外/连接快烟挡住桥洞或小黑屋远架，3 人开局不等默认直接冲下水下楼梯，在荷叶池纯左键弹连接反清闪瞬间白掉小黑屋 CT，一波强穿直捅 B 包点侧后方。",
    "roles": [
      {
        "badge": "1",
        "name": "开局快烟/二号补枪",
        "task": "好身位出匪家直接扔连接快烟或连接外快烟，立刻跳水补荷叶池反清闪跟进。"
      },
      {
        "badge": "2",
        "name": "水下破点首拉",
        "task": "最快身位全速跳水贴近小黑屋门口，背荷叶池闪瞬间大拉清小黑屋与 B 柱。"
      },
      {
        "badge": "3",
        "name": "B 主门牵制/包匪",
        "task": "开局 B 主门制造轻微声音吸引主 B 注意力，小黑屋开火瞬间立刻跟进 B 点下包。"
      }
    ],
    "steps": [
      "【1:53 开局提速】1 号位好身位扔连接外快烟掩护过水下空地，2 号位和补枪手直接切刀冲下水下楼梯。",
      "【1:44 荷叶池瞬闪】1 号位落位荷叶池贴墙纯左键弹出连接瞬闪，白掉小黑屋直架与 B 彩绘柱站位 CT。",
      "【1:41 强穿小黑屋】2 号位背闪大拉吃掉小黑屋，立刻顺势拉进 B 包清掉反应不及的主 B。",
      "【1:30 接应下包】3 号位从 B 主门接应进点下包，全员转守神庙与 B 警家。"
    ],
    "fallback": "若刚下水就迎面吃到 CT 浅楼梯烟 + 天堂闪 + B 柱小黑屋火：立刻原地急停缩回水下柱后，切忌踩火强钻，转中路或回匪家打 B 3 爆。",
    "unconventional": {
      "trigger": "连续 2 把观察到 CT 开局只派 1 人守中、不往水下交天堂闪与楼梯烟时，提速小黑屋极易一击必杀。",
      "cancel": "开局 1:48 看到水下楼梯烟落地或天空飞来天堂反清闪，立即取消提速转为常规默认。",
      "counter": "CT 会在 B 彩绘柱提前捏好烧小黑屋火/雷等脚步；首拉位不要 3 个人挤死在小黑屋门洞里吃一雷三残。"
    },
    "utilities": [
      "anubis-outside-conn",
      "anubis-conn",
      "anubis-con-flashes-t",
      "anubis-molly-bpillar-cat-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              510,
              900
            ],
            [
              665,
              760
            ],
            [
              670,
              620
            ],
            [
              505,
              610
            ],
            [
              415,
              575
            ],
            [
              335,
              515
            ]
          ],
          "color": "t",
          "label": "秒跳水破小黑屋"
        },
        {
          "pts": [
            [
              425,
              900
            ],
            [
              260,
              680
            ],
            [
              235,
              565
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "B主门呼应"
        }
      ],
      "utils": [
        {
          "x": 445,
          "y": 608,
          "type": "smoke",
          "label": "连接外快烟"
        },
        {
          "x": 405,
          "y": 582,
          "type": "flash",
          "label": "荷叶池瞬闪"
        }
      ],
      "markers": [
        {
          "x": 545,
          "y": 612,
          "side": "t",
          "text": "1"
        },
        {
          "x": 458,
          "y": 595,
          "side": "t",
          "text": "2"
        },
        {
          "x": 248,
          "y": 615,
          "side": "t",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "tactician.it Anubis 水下反清连接闪",
        "url": "https://tactician.it/nades/anubis/connector-flash-from-water-76a1a8fa"
      }
    ],
    "adaptationNote": "将水下连接外快烟与荷叶池纯左键反清闪组合成开局奇袭，专为惩罚不控水的 CT 阵容。"
  },
  {
    "id": "anu-tac-t-unc-mid-a-fake-b",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "水下 A 双烟假打 A → 静音转穿空 B",
    "subtitle": "利用阿努比斯 CT 回防路径长 · 1 人水下造满 A 假象调空 B 区",
    "players": "双排或单排道具手带节奏极强",
    "timing": "对手 CT 回防极快、一见 A 烟就秒撤主 B 时（1:25–0:45）",
    "callout": "「我去水下和 A 外把天堂平台烟和小船闪全交了假打 A，包跟三个队友静步蹲 B 废墟，等 6 秒直接进空 B！」",
    "summary": "阿努比斯 CT 从 A 回防 B 必须绕警家或中门，耗时超过 12 秒。由 1–2 人在水下交出「水下 A 一点 2 爆」+ 小船闪制造完整打 A 爆弹声势，引诱中路与小黑屋 CT 全速往 A 移动，3 名带包队友在 B 主门静等 6 秒直接吞掉空虚的 B 包点。",
    "roles": [
      {
        "badge": "1",
        "name": "A 侧假打道具手",
        "task": "水下台阶封天堂+平台双烟，随即上小船扔进 A 闪并开两枪造声势，绝不送人头，拖完 6 秒退水下断回防。"
      },
      {
        "badge": "2",
        "name": "B 主门带包主力",
        "task": "带 2 名队友静音伏击在 B 废墟，严禁提前交道具暴露，等 A 侧双烟与闪爆后 5 秒再出 B 主门。"
      },
      {
        "badge": "3",
        "name": "B 补烟/断神庙",
        "task": "进 B 时补一颗 B 废墟神庙烟挡住最后留守或回防视野，确保安全下包。"
      }
    ],
    "steps": [
      "【1:35 悄然落位】1 号位带足烟闪下水，2/3 号位携包静步潜伏在 B 废墟与 B 主门外彻底静默。",
      "【1:18 逼真假爆弹】1 号位在水下台阶扔出「水下 A 一点 2 爆」，随后快跑小船补一颗进 A 高爆闪并点射 A 大木箱，制造至少 3 人打 A 的声音。",
      "【1:12 诱敌回防】听到中路与警家急促脚步往 A 跑后，1 号位缩回水下卡死中门/水下断回防，切勿白给。",
      "【1:08 闪击空 B】2/3 号位在 B 废墟补神庙烟与炸 B 柱雷，一波秒拿最多只剩 1 人守的 B 点完成下包。"
    ],
    "fallback": "若 1 号位在 A 侧假打时意外发现 A 点本来就是空点（完全没人反闪、没人开枪）：立即大喊「A 是空的，直接真打 A！」，切忌死板按剧本硬转。",
    "unconventional": {
      "trigger": "发现对手主 B 或小黑屋 CT 习惯只要 A 区落双烟就秒切刀回防 A 点时，假打成功率极高。",
      "cancel": "若 B 废墟队友在 1:20 前不小心暴露脚步或被 CT 偷掉，立刻取消假打，改为真打水下 A 双烟。",
      "counter": "谨慎的 CT 看到 A 烟后不会全撤，而是在神庙/B 柱留 1 人守死；B 主门推进时务必留好 B 柱雷或神庙烟，勿持刀冲点。"
    },
    "utilities": [
      "anubis-a-water-2exec-t",
      "anubis-flash-asite-boat-t",
      "anubis-b-temple-smoke-t",
      "anubis-t-he-bpillar-ruins"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              665,
              610
            ],
            [
              775,
              480
            ],
            [
              785,
              395
            ]
          ],
          "color": "fake",
          "dashed": true,
          "label": "水下/A外逼真假打"
        },
        {
          "pts": [
            [
              265,
              695
            ],
            [
              225,
              585
            ],
            [
              315,
              505
            ]
          ],
          "color": "t",
          "label": "静等6秒真打B"
        }
      ],
      "utils": [
        {
          "x": 668,
          "y": 258,
          "type": "smoke",
          "label": "假打A双烟"
        },
        {
          "x": 765,
          "y": 265,
          "type": "flash",
          "label": "假打小船闪"
        },
        {
          "x": 368,
          "y": 420,
          "type": "smoke",
          "label": "真打神庙烟"
        }
      ],
      "markers": [
        {
          "x": 675,
          "y": 585,
          "side": "t",
          "text": "1"
        },
        {
          "x": 245,
          "y": 605,
          "side": "t",
          "text": "2"
        },
        {
          "x": 275,
          "y": 685,
          "side": "t",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Anubis 轮换与假打节奏",
        "url": "https://bo3.gg/games/cs2/maps/anubis"
      }
    ],
    "adaptationNote": "利用本站「水下 A 一点 2 爆」只需 1 人即可丢出整套 A 区爆弹视觉效果的特性，专为单双排低成本假打定制。"
  },
  {
    "id": "anu-tac-ct-mid-water-control",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "水下楼梯烟 + 天堂/连接双闪控中水默认",
    "subtitle": "中路步枪/狙击控桥核心 · 拒 T 于水下之外的教科书防守",
    "players": "天梯 CT 最稳标准 1A-2中水-2B 阵型",
    "timing": "长枪局开局（1:55–1:25）",
    "callout": "「开局封水下楼梯，天堂给反清水下闪、我在连接反清中桥，不让他们白嫖水下和小黑屋！」",
    "summary": "阿努比斯 CT 丢掉水下就会被两面夹击。开局用好身位水下楼梯快烟（或 B 警家固定楼梯烟）拖慢 T 下水，再由 A 天堂给红布墙反清水下闪、中路连接给反清中桥闪，双线压制住 T 的控中与跳水节奏。",
    "roles": [
      {
        "badge": "1",
        "name": "中路步枪/狙击核心",
        "task": "站 CT 中门或中路连接，开局架中桥首杀，T 封中门或想抢桥时原地跳投连接反清中桥闪反拉或退守。"
      },
      {
        "badge": "2",
        "name": "A 天堂反水/协防位",
        "task": "开局站天堂红布墙扔纯左键反清水下闪，白掉跳水 T，顺便看 A 摄像头并随时回防 A 包。"
      },
      {
        "badge": "3",
        "name": "B 警家楼梯烟/小黑屋辅防",
        "task": "好身位扔水下楼梯快烟（差身位用 B 警家固定楼梯烟），随后进黑屋/小黑屋帮中路与 B 区联动。"
      },
      {
        "badge": "4",
        "name": "B 主守",
        "task": "在 B 彩绘柱与狙位轮换，随时准备同瞄火雷炸小黑屋或默认防下包火。"
      },
      {
        "badge": "5",
        "name": "A 主守",
        "task": "稳守 A 台与喷泉，开局可用 A 台跳投雷消耗 A 大集结 T。"
      }
    ],
    "steps": [
      "【1:52 封水下楼梯】3 号位开局扔水下楼梯快烟（或 B 警家固定点），拖慢 T 抢水速度。",
      "【1:46 双线反清闪】2 号位天堂红布墙扔纯左键反清水下闪，1 号位在中门/连接架中桥并备好连接反清中桥闪。",
      "【1:36 拿完信息收缩】若水下无人跳水且中路静默，立刻语音提醒 A/B 主守防单边爆弹（尤其防匪家 B 3 爆）。",
      "【1:15 道具拖延】T 强打小黑屋时，4 号位在 B 柱交火雷套餐，3 号位黑屋补 B 主门烟稳守包点。"
    ],
    "fallback": "若 T 抢先封齐中门烟+连接烟并 3 人强跳水：1 号位切忌单人混烟对枪，立刻退回神庙或 A 摄像头保命，配合 B 柱火雷等 T 进小黑屋再打交叉。",
    "utilities": [
      "anubis-stairs",
      "anubis-t-stairs-bct-ct",
      "anubis-water-flashes-ct",
      "anubis-mid-flashes-ct",
      "anubis-ct-he-amain-plat",
      "anubis-ct-smoke-amain-asite",
      "anubis-ct-smoke-bridge-mid",
      "anubis-ct-smoke-bridge-ctspawn",
      "anubis-ct-smoke-canals-ctspawn"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              445,
              245
            ],
            [
              538,
              385
            ],
            [
              538,
              455
            ]
          ],
          "color": "ct",
          "label": "中路控桥"
        },
        {
          "pts": [
            [
              470,
              235
            ],
            [
              645,
              255
            ],
            [
              655,
              345
            ]
          ],
          "color": "ct2",
          "label": "天堂反水"
        },
        {
          "pts": [
            [
              410,
              255
            ],
            [
              380,
              410
            ],
            [
              345,
              485
            ]
          ],
          "color": "ct2",
          "label": "黑屋/B联动"
        }
      ],
      "utils": [
        {
          "x": 692,
          "y": 655,
          "type": "smoke",
          "label": "水下楼梯烟"
        },
        {
          "x": 568,
          "y": 605,
          "type": "flash",
          "label": "天堂反水闪"
        },
        {
          "x": 555,
          "y": 452,
          "type": "flash",
          "label": "连接反中闪"
        }
      ],
      "markers": [
        {
          "x": 538,
          "y": 405,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 648,
          "y": 265,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 388,
          "y": 405,
          "side": "ct",
          "text": "3"
        },
        {
          "x": 320,
          "y": 500,
          "side": "ct",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Anubis CT 默认防守站位",
        "url": "https://bo3.gg/games/cs2/maps/anubis"
      },
      {
        "label": "csnades.gg Anubis CT 道具",
        "url": "https://csnades.gg/anubis"
      }
    ],
    "adaptationNote": "以中路步枪/狙击为核心构建的标准防守骨架，零跑跳纯静态道具覆盖全图主要通道。"
  },
  {
    "id": "anu-tac-ct-b-con-hold",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "黑屋封 B 主门 + B 柱同瞄火雷锁死小黑屋防守",
    "subtitle": "专克 T 水下夹 B · 两颗纯左键同站位同瞄点把小黑屋变成炼狱",
    "players": "2B + 1中路极稳（单排守 B 也能一人扛住）",
    "timing": "对手爱打水下夹 B / 强起局稳守（1:45–0:35）",
    "callout": "「对面一直夹 B！黑屋封 B 主门烟拖外围，我在 B 柱直接火+雷同瞄轰炸小黑屋，狙位留火防下包！」",
    "summary": "利用两颗 B 彩绘柱纯左键同站位同瞄点道具（烧小黑屋火 + 炸小黑屋雷）配合黑屋安全位封 B 主门烟，在不暴露任何大身位的前提下，把 T 方水下夹 B 的两条入口全部封死拖干。",
    "roles": [
      {
        "badge": "1",
        "name": "B 彩绘柱重火力位",
        "task": "站 B 包彩绘柱后，听到水下连接踩水声立刻穿天窗连续扔出同瞄烧小黑屋火 + 炸小黑屋雷，直接打残夹 B 尖兵。"
      },
      {
        "badge": "2",
        "name": "黑屋/B 狙位拖延手",
        "task": "先在黑屋安全位纯左键直封 B 主门烟挡废墟视野，退 B 狙位备好纯左键防下包火随时断默认包。"
      },
      {
        "badge": "3",
        "name": "中路/神庙回防位",
        "task": "听清中门无偷摸后随时从神庙支援 B 包，与 1/2 号位在包点形成三角交叉。"
      }
    ],
    "steps": [
      "【1:45 听声定位】2 号位黑屋听 B 主门动静，1 号位藏 B 彩绘柱后盯紧小黑屋口与天窗。",
      "【1:32 封门炸黑屋】一旦听到 T 在水下封连接烟准备夹 B：2 号位安全位封 B 主门烟，1 号位彩绘柱纯左键先雷后火（或先火后雷）直穿天窗轰炸小黑屋。",
      "【1:15 狙位断包】若 T 强行顶伤出点下默认包，2 号位在 B 狙位墙角纯左键扔出 B 默认防下包火，彻底打乱节奏。",
      "【0:55 交叉收割】等 3 号位从神庙赶到，三人围绕 B 柱与黑屋打交叉清完残血敌人。"
    ],
    "fallback": "若 1 号位扔完火雷后被废墟 3 烟 1 闪完全淹没视野：切勿混烟硬站 B 柱，立刻退进黑屋与 2/3 号位汇合，等 A 区队友到齐齐装打回防。",
    "utilities": [
      "anubis-ct-molly-con-pillar",
      "anubis-ct-he-con-pillar",
      "anubis-b-main-ctcave-ct",
      "anubis-ct-smoke-bmain-ctspawn",
      "anubis-ct-molly-bdefault-sniper",
      "anubis-ct-flash-blong-ct"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              385,
              410
            ],
            [
              325,
              475
            ]
          ],
          "color": "ct",
          "label": "彩绘柱轰小黑屋"
        },
        {
          "pts": [
            [
              425,
              250
            ],
            [
              385,
              405
            ],
            [
              295,
              415
            ]
          ],
          "color": "ct2",
          "label": "黑屋封门退狙位"
        },
        {
          "pts": [
            [
              538,
              410
            ],
            [
              435,
              415
            ],
            [
              355,
              445
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "中路神庙协防"
        }
      ],
      "utils": [
        {
          "x": 425,
          "y": 565,
          "type": "molotov",
          "label": "同瞄小黑屋火+雷"
        },
        {
          "x": 290,
          "y": 572,
          "type": "smoke",
          "label": "黑屋B主门烟"
        },
        {
          "x": 302,
          "y": 475,
          "type": "molotov",
          "label": "B狙位防下包火"
        }
      ],
      "markers": [
        {
          "x": 328,
          "y": 502,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 308,
          "y": 405,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 495,
          "y": 412,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "tactician.it Anubis B 柱同瞄小黑屋火/雷",
        "url": "https://tactician.it/nades/anubis/connector-molly-87442e01"
      },
      {
        "label": "csnades.gg Anubis B 狙位防下包火",
        "url": "https://csnades.gg/anubis/molotovs/b-default-from-sniper"
      }
    ],
    "adaptationNote": "将三颗纯左键 B 区核心防守道具整合为一套连招，零跳投、低暴露、极适合天梯单双排。"
  },
  {
    "id": "anu-tac-ct-unc-water-crunch",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "浅楼梯快烟 + 天堂闪双人跳水强反水下",
    "subtitle": "主动把水下抢回来 · 专抓 T 慢跳水拿道具的致命空窗",
    "players": "双排中路+天堂极强",
    "timing": "T 方连续 2 把习惯无闪直接跳水时（1:55–1:38）",
    "callout": "「对面每把都直接裸跳水！这把封浅楼梯，天堂连给反清水下闪，两个直接从小黑屋和中路压水下抓人！」",
    "summary": "当 T 养成轻松白嫖水下的习惯后，CT 开局反其道而行之：封出浅楼梯快烟遮住楼梯高台视野，由 A 天堂红布墙扔纯左键反清水下闪，小黑屋与中路 2 名 CT 同步前压水下直接清空整片河道。",
    "roles": [
      {
        "badge": "1",
        "name": "小黑屋突击手",
        "task": "开局全速压进小黑屋口，吃天堂反清水下闪大拉清掉刚跳下水拿烟的 T。"
      },
      {
        "badge": "2",
        "name": "天堂反水闪辅助",
        "task": "到天堂红布墙纯左键扔反清水下闪，随后架住落差与 A 大防 T 趁机偷 A。"
      },
      {
        "badge": "3",
        "name": "浅楼梯快烟/中路呼应",
        "task": "好身位扔浅楼梯快烟挡住 T 楼梯架枪，随后在中门帮架中桥防 T 偷中路。"
      }
    ],
    "steps": [
      "【1:53 极速部署】3 号位扔浅楼梯快烟，1 号位刀跑冲进小黑屋口贴门等待，2 号位就位天堂红布墙。",
      "【1:46 天堂高爆反水闪】2 号位纯左键直射反清水下闪，白光瞬间覆盖水下与楼梯底。",
      "【1:44 压水收割】1 号位借闪大拉出小黑屋直清河道与荷叶池，打完立刻报清人数。",
      "【1:34 信息定防线】若河道全空，说明 T 大概率抱团打 B 主门或 A 大，1 号位迅速回撤黑屋，全员收缩重防边路。"
    ],
    "fallback": "若刚进小黑屋就看到 T 连接外快烟已经落地且 3 人强冲小黑屋：1 号位立刻后撤退回 B 柱，绝不 1 打 3 强行钻烟。",
    "unconventional": {
      "trigger": "对手连续 2–3 回合习惯开局慢跳水、且不在水下楼梯提前架反闪时触发。",
      "cancel": "开局 1:48 看到连接烟提前落地或中门已发生激战，立即取消压水回归正常防守。",
      "counter": "T 方可能故意在楼梯顶躲天堂闪专门架反压；1 号位拉出小黑屋时只清河道近点、勿盲目追上水下楼梯送给楼梯顶架枪。"
    },
    "utilities": [
      "anubis-shallow-stairs",
      "anubis-water-flashes-ct",
      "anubis-mid-flashes-ct"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              410,
              255
            ],
            [
              385,
              420
            ],
            [
              415,
              575
            ],
            [
              535,
              610
            ]
          ],
          "color": "ct",
          "label": "小黑屋反压水下"
        },
        {
          "pts": [
            [
              475,
              240
            ],
            [
              645,
              255
            ]
          ],
          "color": "ct2",
          "label": "天堂给反水闪"
        },
        {
          "pts": [
            [
              535,
              610
            ],
            [
              420,
              575
            ],
            [
              340,
              495
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "拿完信息速撤"
        }
      ],
      "utils": [
        {
          "x": 675,
          "y": 625,
          "type": "smoke",
          "label": "浅楼梯快烟"
        },
        {
          "x": 568,
          "y": 605,
          "type": "flash",
          "label": "天堂反水闪"
        }
      ],
      "markers": [
        {
          "x": 438,
          "y": 588,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 648,
          "y": 265,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 538,
          "y": 425,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Anubis 天堂反清水下闪",
        "url": "https://csnades.gg/anubis/flashbangs/water-from-heaven"
      }
    ],
    "adaptationNote": "围绕本站升级后的纯左键天堂反水闪与浅楼梯快烟设计，强调节奏拿完信息即退、绝不贪追水下楼梯。"
  },
  {
    "id": "anu-tac-ct-unc-amain-he-push",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "A 台炸 A 大雷 + 连接反清中桥闪双线拿信息",
    "subtitle": "零风险开局消耗与排空右半图 · 15 秒把主力全部安全压去重 B",
    "players": "中路+A 点双人联动",
    "timing": "对手偏好打 A 爆弹或慢默认（1:55–1:32）",
    "callout": "「开局 A 台直接炸颗 A 大雷，我连接反清闪清中桥，确认右半图没人立刻 3 个人重防 B 点和小黑屋！」",
    "summary": "开局同时向 A 大与中桥发起低暴露道具侦查：A 主守在 A 平台角原地跳投炸 A 大消耗雷，中路同步在连接扔反清中桥闪探头看清中桥人数；一旦确认 A 大和中桥清空，立刻留 1 人守 A、4 人重压水下与 B 区。",
    "roles": [
      {
        "badge": "1",
        "name": "中路反清位",
        "task": "中路连接原地跳投反清中桥闪，借闪探头看清中路是否有烟或人，若空直接转头压小黑屋或支援 B。"
      },
      {
        "badge": "2",
        "name": "A 台炸雷主守",
        "task": "开局站 A 包平台角原地跳投炸 A 大消耗雷，听清 A 大有无受击/脚步声，随后稳守喷泉与天堂。"
      },
      {
        "badge": "3",
        "name": "B 区重防收口",
        "task": "接到「A 中全空」报点后立刻协同中路形成 3–4 人重防 B 主门与小黑屋。"
      }
    ],
    "steps": [
      "【1:48 A 台雷消耗】2 号位站 A 平台角原地跳投扔出炸 A 大雷，精准消耗 A 大门外集结准备交闪烟的 T。",
      "【1:46 中路连接反清闪】1 号位同步在 CT 中路连接扔反清中桥闪，白掉过桥抢中的 T 并快速确认中路人数。",
      "【1:36 信息汇聚】若 A 大毫无动静且中桥无人，2 号位单守 A 区保命，1 号位迅速向 B 侧神庙/小黑屋倾斜。",
      "【1:20 重兵迎敌】对手若此时发动匪家 B 3 爆或废墟打 B，正面撞上 3–4 名满编 CT 交叉火力直接瓦解。"
    ],
    "fallback": "若中桥闪出去正好撞见 3 名 T 抢中成功并封了中门烟：1 号位立刻停住前压，退回 A 摄像头或神庙稳守，2 号位也收紧防线防水下转 A。",
    "unconventional": {
      "trigger": "对手多次用慢默认假动作迷惑 CT 导致回防慢半拍时，开局双线道具排空右半图收益极高。",
      "cancel": "若己方 A 主守开局经济吃紧无手雷，直接退回常规 1-2-2 防守，勿干拉 A 大肉身探信息。",
      "counter": "T 方可能故意在 A 门外晚 5 秒进点躲过 A 台雷；2 号位炸完雷仍需在喷泉/A 台架住小船，切勿直接放空 A 包点。"
    },
    "utilities": [
      "anubis-ct-he-amain-plat",
      "anubis-mid-flashes-ct",
      "anubis-ct-molly-con-pillar",
      "anubis-ct-smoke-amain-asite",
      "anubis-ct-molly-amain-camera"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              460,
              240
            ],
            [
              745,
              255
            ]
          ],
          "color": "ct",
          "label": "A台跳投炸A大"
        },
        {
          "pts": [
            [
              445,
              245
            ],
            [
              545,
              425
            ],
            [
              440,
              415
            ],
            [
              360,
              455
            ]
          ],
          "color": "ct2",
          "dashed": true,
          "label": "清中桥空则重B"
        }
      ],
      "utils": [
        {
          "x": 782,
          "y": 452,
          "type": "he",
          "label": "A台炸A大雷"
        },
        {
          "x": 555,
          "y": 452,
          "type": "flash",
          "label": "连接反清中桥闪"
        }
      ],
      "markers": [
        {
          "x": 545,
          "y": 425,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 745,
          "y": 265,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 325,
          "y": 500,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Anubis A 台炸 A 大雷",
        "url": "https://csnades.gg/anubis/hegrenades/a-main-from-plat"
      }
    ],
    "adaptationNote": "将 A 台纯静态跳投雷与连接反清中桥闪结合成双线低风险信息战术。"
  },
  {
    "id": "anu-tac-t-pistol-b-main-fast",
    "side": "t",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局 4B 外 1 水下烟闪平推 B",
    "subtitle": "3 半甲 + 2 道具手（$800）· 封神庙/连接双线涌入 B 包点",
    "players": "单排可呼 / 5 人提速极强",
    "timing": "手枪局开局（$800，1:55–1:25）",
    "callout": "「手枪局 4 个去 B 外，1 个下水封连接牵制，B 外封神庙配废墟高爆闪直接格洛克一波冲 B！」",
    "summary": "阿努比斯 T 方手枪局最具杀伤力的 B 点提速。由 1 名水下道具手封连接牵制 CT 中路协防，同时 B 外道具手封死神庙并甩废墟纯左键高爆进 B 闪，3 名半甲格洛克紧跟闪光直接冲垮 B 柱与后点近防，迅速下包打近距守包残局。",
    "roles": [
      {
        "badge": "1",
        "name": "B 主门破点手（半甲）",
        "task": "买 $650 半甲，废墟高爆闪爆开瞬间第一身位冲出 B 主门，直扑 B 柱与宫殿近角。"
      },
      {
        "badge": "2",
        "name": "B 主门二号补枪（半甲）",
        "task": "买 $650 半甲，紧跟 1 号位补枪，重点清掉小黑屋口与包点左侧台阶。"
      },
      {
        "badge": "3",
        "name": "B 主门三号包匪（半甲）",
        "task": "买 $650 半甲带 C4，进点立刻贴 B 柱下安全包，随后退回 B 门外或废墟架回防。"
      },
      {
        "badge": "4",
        "name": "B 外烟闪工具人",
        "task": "买黑屋/神庙烟（$300）+ 双闪（$400），封住神庙回防视野后连甩两颗废墟纯左键进 B 高爆闪。"
      },
      {
        "badge": "5",
        "name": "水下连接烟手（烟+闪+P250）",
        "task": "买连接烟（$300）+ 闪（$200）+ P250（$300），水下封连接防 CT 抄底，随后静音摸连接夹击或断警家。"
      }
    ],
    "steps": [
      "【买枪分工】1/2/3 号位买半甲（$650），4 号位 1 烟 2 闪（$700），5 号位 1 烟 1 闪 1 把 P250（$800）。",
      "【1:49 双线启动】5 号位跳水封连接快烟/固定烟吸引中路注意；4 号位在 B 外废墟封死 B 黑屋/神庙烟隔断 CT 警家视野。",
      "【1:43 连续双闪】4 号位站铁栏门纯左键扔出废墟进 B 高爆闪，1/2/3 号位踩闪冲出 B 主门清 B 柱与后点。",
      "【1:32 下包合围】成功清点下包后，5 号位从水下/连接补枪或断中路回防，其余人交叉卡 B 主与废墟守包。"
    ],
    "fallback": "若 CT 开局直接在 B 主门封防推烟并砸高伤手雷：前排切勿顶烟干拉，立刻让 5 号位水下补连接闪，全员回撤经水下或匪家快转 A 大。",
    "utilities": [
      "anubis-b-temple-smoke-t",
      "anubis-t-flash-bsite-ruins",
      "anubis-con-smokes-t",
      "anubis-con-flashes-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              472,
              922
            ],
            [
              320,
              810
            ],
            [
              260,
              680
            ],
            [
              315,
              575
            ],
            [
              335,
              495
            ]
          ],
          "color": "t",
          "label": "4人主推B外"
        },
        {
          "pts": [
            [
              495,
              910
            ],
            [
              355,
              795
            ],
            [
              295,
              675
            ],
            [
              345,
              565
            ]
          ],
          "color": "t2",
          "label": "半甲补枪"
        },
        {
          "pts": [
            [
              515,
              895
            ],
            [
              585,
              735
            ],
            [
              570,
              625
            ],
            [
              455,
              585
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "水下封连接"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 374,
          "y": 415,
          "label": "神庙烟"
        },
        {
          "type": "flash",
          "x": 290,
          "y": 515,
          "label": "废墟闪"
        },
        {
          "type": "smoke",
          "x": 430,
          "y": 612,
          "label": "连接烟"
        }
      ],
      "markers": [
        {
          "x": 312,
          "y": 610,
          "text": "1",
          "side": "t"
        },
        {
          "x": 245,
          "y": 678,
          "text": "2",
          "side": "t"
        },
        {
          "x": 298,
          "y": 748,
          "text": "3",
          "side": "t"
        },
        {
          "x": 562,
          "y": 645,
          "text": "4",
          "side": "t"
        },
        {
          "x": 482,
          "y": 742,
          "text": "5",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Anubis B 点推进与水下道具",
        "url": "https://nades.ai/zh/anubis/sheets"
      }
    ],
    "adaptationNote": "针对阿努比斯偏 T 的手枪局特性设计，3 半甲正面冲点配 2 工具人隔断神庙与连接，全套纯左键/原地跳投极易执行。"
  },
  {
    "id": "anu-tac-ct-pistol-water-b-he",
    "side": "ct",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局 2A-1中-2B 小黑屋雷闪防快 B",
    "subtitle": "1 钳子 + 3 半甲 + B 柱全道具（$800）· 稳守水下连接与 B 主门",
    "players": "单排默认 / 双排中 B 极稳",
    "timing": "手枪局开局（$800，1:55–1:15）",
    "callout": "「手枪局 2A-1中-2B，B 区开局封 B 主门配小黑屋炸雷，A 天堂随时给反水闪，听见水下脚步中路和连接立刻联动！」",
    "summary": "阿努比斯 CT 手枪局防 Rush B 与抢水夹 B 的万金油防守。B 柱工具人用纯静态 B 主门防推烟拖住正面、留纯左键炸小黑屋雷痛击钻连接 T；A 区 2 人兼顾天堂反水闪与信息，中路 1 人封中桥或快速支援双边。",
    "roles": [
      {
        "badge": "1",
        "name": "B 柱全道具主守（烟+雷+闪）",
        "task": "买 B 主防推烟（$300）+ HE（$300）+ 闪（$200），开局封 B 主门并随时用纯左键雷炸小黑屋。"
      },
      {
        "badge": "2",
        "name": "小黑屋/神庙协防（半甲）",
        "task": "买 $650 半甲，站神庙或小黑屋口与 1 号位拉交叉，吃闪反刷钻连接或出 B 主的 T。"
      },
      {
        "badge": "3",
        "name": "中路枢纽（钳子+中桥烟）",
        "task": "买拆弹器（$400）+ 烟（$300），开局用中门木箱纯左键封中桥防抢中，随时极速回防 A/B。"
      },
      {
        "badge": "4",
        "name": "A 天堂支援位（半甲/反水闪）",
        "task": "买半甲（$650），开局架天堂水下口，听水下大脚步立刻报点并切入连接夹击。"
      },
      {
        "badge": "5",
        "name": "A 包主防（半甲）",
        "task": "买 $650 半甲，站 A 平台/橙布后稳拿 A 大信息，避免干拉送首杀。"
      }
    ],
    "steps": [
      "【买枪分工】2/4/5 号位买半甲（$650），3 号位拆弹器 + 烟（$700），1 号位烟 + 手雷 + 闪（$800）。",
      "【1:50 封口拖延】1 号位黑屋/警家封 B 主门防推烟阻断快 Rush，3 号位视中路动静用中门木箱纯左键封中桥。",
      "【1:40 炸雷反制】若听水下大脚步钻小黑屋，1 号位 B 柱角纯左键扔炸小黑屋雷重创抱团 T，2 号位同步架死出口。",
      "【1:20 夹击回防】若确认 T 强攻 A 大，3 号位带钳子从警家/天堂与 4/5 号位同步回防，绝不单个送人头。"
    ],
    "fallback": "若 B 主门烟散前 T 未强攻且中路完全安静：警惕 A 大慢摸提速，4/5 号位切忌双双跳水，留 1 人死守 A 包橙布后等队友汇合。",
    "utilities": [
      "anubis-b-main-ctcave-ct",
      "anubis-ct-he-con-pillar",
      "anubis-water-flashes-ct",
      "anubis-ct-smoke-bridge-mid"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              428,
              232
            ],
            [
              370,
              365
            ],
            [
              335,
              480
            ]
          ],
          "color": "ct",
          "label": "B柱雷烟防"
        },
        {
          "pts": [
            [
              428,
              232
            ],
            [
              495,
              325
            ],
            [
              538,
              405
            ]
          ],
          "color": "ct2",
          "label": "中门控桥"
        },
        {
          "pts": [
            [
              428,
              232
            ],
            [
              610,
              255
            ],
            [
              750,
              295
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "A天堂/包点"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 285,
          "y": 580,
          "label": "B主烟"
        },
        {
          "type": "he",
          "x": 466,
          "y": 558,
          "label": "小黑屋雷"
        },
        {
          "type": "flash",
          "x": 588,
          "y": 618,
          "label": "水下闪"
        },
        {
          "type": "smoke",
          "x": 538,
          "y": 485,
          "label": "中桥烟"
        }
      ],
      "markers": [
        {
          "x": 335,
          "y": 475,
          "text": "1",
          "side": "ct"
        },
        {
          "x": 412,
          "y": 445,
          "text": "2",
          "side": "ct"
        },
        {
          "x": 540,
          "y": 395,
          "text": "3",
          "side": "ct"
        },
        {
          "x": 650,
          "y": 285,
          "text": "4",
          "side": "ct"
        },
        {
          "x": 765,
          "y": 305,
          "text": "5",
          "side": "ct"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Anubis CT 防推与反清道具",
        "url": "https://nades.ai/zh/anubis/sheets"
      }
    ],
    "adaptationNote": "阿努比斯 CT 手枪局 2-1-2 均衡站位，1 钳 3 甲 1 工具人配装完整，B 柱纯左键小黑屋雷专克手枪局抢水夹 B。"
  }
];

const ANUBIS_PLAYSTYLES = [
  {
    "id": "anu-play-t-std-mid-control",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 中路",
    "zone": "中路",
    "title": "T 中路开局标准控桥（中门烟 + 桥前墙角抢中闪）",
    "choice": "好身位直接扔中路快烟，身位差则在废墟用左右键跳投补中门固定烟；随后贴桥前废墟扔抢中闪拉过中桥，清干净中门前点与双门近角。",
    "info": "听 CT 中门有没有大狙拉栓声、有没有飞出连接反清中桥闪；若中门烟后完全安静，立即报「中路已控、可转摄像头或夹 B」。",
    "risk": "过中桥时最容易没等中门烟散开前就被双门狙一枪穿死，或者过桥后忽略了水下/小黑屋方向被人偷背身。",
    "retreat": "中门没封好或吃连接反清闪时立刻缩回中桥石墙后，切忌在中路空地站桩对枪。",
    "utilities": [
      "anubis-mid",
      "anubis-window-smokes-t",
      "anubis-mid-flashes-t"
    ],
    "sourceNote": "阿努比斯 T 方中路控图打法，全部使用纯静态固定点与快烟。",
    "sources": [
      {
        "label": "csnades.gg Anubis 中路道具",
        "url": "https://csnades.gg/anubis"
      }
    ]
  },
  {
    "id": "anu-play-t-std-water-control",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 水下",
    "zone": "水下",
    "title": "T 水下标准控图与破小黑屋（连接烟 + 荷叶池闪 + B 柱火）",
    "choice": "开局先封水下连接烟（快烟或匪家小巷固定烟）掩护跳水；进水下后听清无天堂反水闪，再贴荷叶池纯左键弹连接反清闪强清小黑屋，或站在栈道跳投 B 柱清点火配合 B 外同步进点。",
    "info": "听楼梯是否落 CT 快烟、天空有没有天堂闪、小黑屋里有没有 B 柱飞来的火雷，据此判断 CT 在水下投入几人。",
    "risk": "跳水下楼梯瞬间最怕吃天堂红布墙反清闪全白被小黑屋前压 CT 白打，或在荷叶池拿火时被连接探头打死。",
    "retreat": "看到浅楼梯烟+天堂闪立刻停在楼梯口背闪架烟，不要盲目跳进河道送人头。",
    "utilities": [
      "anubis-conn",
      "anubis-con-smokes-t",
      "anubis-con-flashes-t",
      "anubis-molly-bpillar-cat-t"
    ],
    "sourceNote": "阿努比斯 T 方水下控图打法，是夹 B 与转 A 的核心枢纽。",
    "sources": [
      {
        "label": "tactician.it Anubis 水下反清连接闪",
        "url": "https://tactician.it/nades/anubis/connector-flash-from-water-76a1a8fa"
      }
    ]
  },
  {
    "id": "anu-play-t-std-b-exec",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · B区",
    "zone": "B区",
    "title": "T B 外单人多爆主导打 B（匪家 3 烟 / 废墟 3 烟 1 闪 + B 柱雷）",
    "choice": "单排带队打 B 时根据水下是否被控二选一：CT 重水下就在匪家石柱角用「一点 3 爆」零暴露封三烟；己方已控废墟就在铁窗位用「废墟 3 烟 1 闪」配废墟炸 B 柱雷，一人包办整套打 B 爆弹。",
    "info": "听 B 主门是否被 CT 黑屋补了防守烟；若补烟说明黑屋至少 1 人，等烟快散或让水下同步破小黑屋再拉出。",
    "risk": "在废墟铁窗连扔多颗烟时最怕 B 主门被 CT 前压偷背身，或队友不等闪爆就冲进 B 主门送掉。",
    "retreat": "若爆弹刚交就被 CT 在 B 柱与神庙双交叉瞬间换掉前排两人，切勿葫芦娃续送，立刻后撤保枪或经水下转 A。",
    "utilities": [
      "anubis-b-tspawn-3exec-t",
      "anubis-b-ruins-4exec-t",
      "anubis-t-he-bpillar-ruins",
      "anubis-b-temple-smoke-t"
    ],
    "sourceNote": "围绕本站两套真同站位「一位多用」打 B 爆弹构建，单排执行力极强。",
    "sources": [
      {
        "label": "csnades.gg Anubis B 废墟炸 B 柱雷",
        "url": "https://csnades.gg/anubis/hegrenades/b-pillar-from-ruins"
      }
    ]
  },
  {
    "id": "anu-play-t-std-a-exec",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · A区",
    "zone": "A区",
    "title": "T 水下 A 一点 2 爆 + 陶罐后点火 + 小船闪破 A",
    "choice": "先在水下台阶角不动脚连封天堂+平台双烟（或单封小船天堂烟 + 落差摄像头烟），再到 A 外陶罐原地跳投烧清 A 包后点，最后小船门口原地跳投高爆闪带队拉出 A 大清喷泉与包点。",
    "info": "进 A 大前先停 2 秒防 CT 开局 A 台炸 A 大消耗雷；看天堂烟落地后听有没有 CT 从天堂跳下或摄像头补防脚步。",
    "risk": "没封天堂与平台直接干拉 A 大极易被高台大狙一穿二，或者进点忘了清后点被藏人打背身。",
    "retreat": "若天堂烟漏缝被狙架死，立刻退回小船内侧补烟或顺水下楼梯直接转小黑屋夹 B。",
    "utilities": [
      "anubis-a-water-2exec-t",
      "anubis-molly-abacksite-water-t",
      "anubis-flash-asite-boat-t",
      "anubis-a-camera-smoke-t"
    ],
    "sourceNote": "阿努比斯打 A 全静态标准套件，覆盖天堂、平台、后点与喷泉全部主守位。",
    "sources": [
      {
        "label": "nades.ai Anubis 小船进 A 闪与后点火",
        "url": "https://nades.ai/zh/anubis"
      }
    ]
  },
  {
    "id": "anu-play-t-unc-water-rush-con",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · 水下",
    "zone": "水下",
    "title": "T 水下开局连接外快烟 + 荷叶池瞬闪强穿小黑屋",
    "choice": "好身位直接扔连接外快烟掩护全速下水，贴荷叶池纯左键弹瞬闪直接拉穿小黑屋，打 CT 还没来得及在 B 柱摆好火雷架势的时间差。",
    "info": "看开局前 5 秒有没有水下楼梯烟飞来；没烟且无天堂闪就是最佳提速窗口。",
    "risk": "小黑屋门洞狭窄，若 B 彩绘柱 CT 刚好提前捏雷或火，连人带队友会被一锅端。",
    "retreat": "听到小黑屋门口起火立刻急停缩回水下墙角，绝不踩火硬钻门洞。",
    "unconventional": {
      "trigger": "CT 连续 2 把不给水下楼梯烟、也不派人前压水下时果断提速打时间差。",
      "cancel": "水下刚落地就吃天堂反水闪或见浅楼梯烟，立刻停步改慢控。",
      "counter": "CT 可能在小黑屋近角躲闪拿冲锋枪阴人；进小黑屋门前先预瞄左右近角再拉向 B 柱。"
    },
    "utilities": [
      "anubis-outside-conn",
      "anubis-con-flashes-t",
      "anubis-molly-bpillar-cat-t"
    ],
    "sourceNote": "阿努比斯 T 方水下抢连接变招，专克懒得抢水的 CT 防守。",
    "sources": [
      {
        "label": "tactician.it Anubis 水下反清连接闪",
        "url": "https://tactician.it/nades/anubis/connector-flash-from-water-76a1a8fa"
      }
    ]
  },
  {
    "id": "anu-play-t-unc-mid-lurk",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · 中路",
    "zone": "中路",
    "title": "T 中路静音偷摸神庙 / A 摄像头断回防",
    "choice": "当队友准备打 B 或打 A 爆弹时，你单人控住中桥不交多余道具，等边路响起交火 3 秒后静步摸过中门，抓 CT 警家往 A/B 回防的致命侧身。",
    "info": "听警家/中门内侧哪边脚步急促往回跑，就是反方向空虚或背身露出的明确信号。",
    "risk": "最怕队友还没打响就急着在中门跟 CT 大狙对枪白给，白白暴露单摸意图。",
    "retreat": "偷到 1 个回防背身后立刻占住中门或神庙口卡点拖时间，绝不贪冲警家送双杀。",
    "unconventional": {
      "trigger": "对手 CT 中路队友习惯一听 A/B 交火就秒切刀从警家直线回防时效果极佳。",
      "cancel": "中门一直有 CT 狙或步枪死架不走时，改扔摄像头烟配合队友正面夹击，勿硬摸。",
      "counter": "老练的 CT 会留中门人晚 5 秒回防专抓断后；摸进中门前先听清门后静步与换弹声。"
    },
    "utilities": [
      "anubis-window-smokes-t",
      "anubis-a-camera-smoke-t",
      "anubis-mid-flashes-t"
    ],
    "sourceNote": "阿努比斯 T 中路中后期最高性价比的单排偷背身打法。",
    "sources": [
      {
        "label": "bo3.gg Anubis 中路断回防思路",
        "url": "https://bo3.gg/games/cs2/maps/anubis"
      }
    ]
  },
  {
    "id": "anu-play-ct-std-mid-rifle",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · 中路",
    "zone": "中路",
    "title": "CT 中路步枪标准控桥与连接反清闪轮换",
    "choice": "开局不傻站在中门正中间硬对 AK：先在连接/中门错位架桥，T 封中门烟或大脚步过桥时立刻用连接原地跳投反清中桥闪，配合反拉抽人或退回神庙/摄像头打交叉。",
    "info": "开局 8 秒报清 T 是否封中门、是否封连接、中桥有几个脚步；哪怕零击杀只要活着报清中水动态就大赚。",
    "risk": "中门缝死架极容易吃 T 桥前墙角抢中闪全白被冲进门洞秒杀。",
    "retreat": "中门被封且水下同时落烟时，立刻退进神庙或 A 摄像头，绝不孤身留在中门门洞吃夹击。",
    "utilities": [
      "anubis-mid-flashes-ct",
      "anubis-t-stairs-bct-ct",
      "anubis-ct-smoke-bridge-mid"
    ],
    "sourceNote": "阿努比斯 CT 步枪中路标准控桥打法。",
    "sources": [
      {
        "label": "csnades.gg Anubis CT 连接反清中桥闪",
        "url": "https://csnades.gg/anubis/flashbangs/bridge-from-connector"
      }
    ]
  },
  {
    "id": "anu-play-ct-std-mid-awp",
    "side": "ct",
    "style": "standard",
    "role": "CT 狙击 · 中路",
    "zone": "中路",
    "title": "CT 中路大狙开局抽人与天堂/神庙灵动转点",
    "choice": "开局先在中门缝或中路双门架过桥一枪（开完枪无论中不中立刻换位），T 封中门烟后马上顺势转去 A 天堂架水下/A 大，或退回神庙/B 狙位利用远距离优势打二次首杀。",
    "info": "开局一眼看清 T 往桥左（B 侧）还是桥右（水下）移动，以及是否秒落中门快烟。",
    "risk": "大狙在中门连架两枪极容易被 T 桥前闪白掉或被提前枪预瞄带走，一把 $4750 掉了全队经济崩盘。",
    "retreat": "一枪打完立刻切刀退掩体；一旦中门烟落地绝不穿烟空放两枪暴露站位，直接去天堂或神庙找第二条狙线。",
    "utilities": [
      "anubis-mid-flashes-ct",
      "anubis-water-flashes-ct",
      "anubis-ct-molly-bdefault-sniper",
      "anubis-ct-smoke-bridge-mid",
      "anubis-ct-flash-asite-heaven"
    ],
    "sourceNote": "阿努比斯 CT 狙击中路控桥打法，强调一枪即换位保狙。",
    "sources": [
      {
        "label": "bo3.gg Anubis CT 大狙站位轮换",
        "url": "https://bo3.gg/games/cs2/maps/anubis"
      }
    ]
  },
  {
    "id": "anu-play-ct-std-b-con",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · B区/连接",
    "zone": "B区",
    "title": "CT B 柱同瞄火雷锁小黑屋 + B 狙位防下包火",
    "choice": "守 B 点优先站在 B 包彩绘柱后：听到水下压小黑屋立刻纯左键同站位同瞄点连扔烧小黑屋火 + 炸小黑屋雷；若退回黑屋/B 狙位则先封 B 主门烟再留一颗 B 狙位纯左键防下包火拖延。",
    "info": "分辨 B 外废墟交的是单颗神庙烟还是 3 烟满爆弹；同时听水下有没有踩水声判断是否夹 B。",
    "risk": "死站在 B 柱正前方最容易吃 T 废墟炸 B 柱雷+栈道 B 柱火一套带走。",
    "retreat": "交完小黑屋火雷后立刻离开 B 柱中心，退到黑屋或 B 狙位保命打残局防下包。",
    "utilities": [
      "anubis-ct-molly-con-pillar",
      "anubis-ct-he-con-pillar",
      "anubis-b-main-ctcave-ct",
      "anubis-ct-smoke-bmain-ctspawn",
      "anubis-ct-molly-bdefault-sniper",
      "anubis-ct-flash-blong-ct"
    ],
    "sourceNote": "整合三颗纯左键 B 区核心防守道具，守 B 极稳。",
    "sources": [
      {
        "label": "tactician.it Anubis B 柱同瞄小黑屋火/雷",
        "url": "https://tactician.it/nades/anubis/connector-he-f74aa077"
      }
    ]
  },
  {
    "id": "anu-play-ct-std-a-anchor",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · A区",
    "zone": "A区",
    "title": "CT A 区主守（橙布 A 大烟 + 摄像头火 + 天堂回防闪 + A 台雷）",
    "choice": "开局先在 A 包平台角原地跳投炸 A 大消耗雷试探，或在天堂红布墙帮中水队友给一颗纯左键反清水下闪；平时在天堂、喷泉、A 台三点每回合轮换站位，不让 T 靠单一后点火烤死你。",
    "info": "盯紧天堂烟和平台烟是否同时飞来（水下 A 2 爆信号），第一时间喊中路和 B 区补防。",
    "risk": "老蹲在 A 包后点死角极容易吃 T 陶罐后点火被迫狼狈出掩体，或站在喷泉正中吃小船高爆闪全白。",
    "retreat": "看到水下 A 双烟全封死且 A 大 3 人拉出时，切忌在喷泉 1 打 3，退回警家/摄像头等队友到齐打回防。",
    "utilities": [
      "anubis-ct-he-amain-plat",
      "anubis-water-flashes-ct",
      "anubis-ct-smoke-amain-asite",
      "anubis-ct-molly-amain-camera",
      "anubis-ct-flash-asite-heaven"
    ],
    "sourceNote": "A 主守既能保住 A 点又能用天堂反水闪支援中路核心。",
    "sources": [
      {
        "label": "csnades.gg Anubis A 台炸 A 大雷",
        "url": "https://csnades.gg/anubis/hegrenades/a-main-from-plat"
      }
    ]
  },
  {
    "id": "anu-play-ct-unc-water-aggro",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 步枪 · 中路/水下",
    "zone": "水下",
    "title": "CT 天堂反水闪配浅楼梯烟双人压水下",
    "choice": "开局喊 A 天堂队友给红布墙反清水下闪、B 警家补浅楼梯快烟，你直接从小黑屋或中路借闪前压河道，抓掉手里正捏着连接烟或 B 柱火的 T。",
    "info": "确认 T 连续两把开局无掩护跳水、且没扔连接快烟时主动出击。",
    "risk": "若 T 提前停在水下楼梯顶架反压，压过头追上楼梯会被一枪带走。",
    "retreat": "清完河道确认没人或拿到 1 个人头后立刻退回小黑屋，切忌单人爬上楼梯硬拼匪家。",
    "unconventional": {
      "trigger": "T 方习惯开局裸跳水拿道具控图、不防 CT 前压水下时收益极高。",
      "cancel": "水下已落连接快烟或中路爆发枪战时立刻取消压水。",
      "counter": "T 可能在楼梯高处背闪等 CT 压出小黑屋；只在浅楼梯烟掩护下清河道低处，不追高台。"
    },
    "utilities": [
      "anubis-shallow-stairs",
      "anubis-water-flashes-ct"
    ],
    "sourceNote": "CT 中水主动控图变招，打破阿努比斯偏 T 局势。",
    "sources": [
      {
        "label": "csnades.gg Anubis 天堂反清水下闪",
        "url": "https://csnades.gg/anubis/flashbangs/water-from-heaven"
      }
    ]
  },
  {
    "id": "anu-play-ct-unc-mid-break",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 狙击/步枪 · 中路",
    "zone": "中路",
    "title": "CT 放中门改藏 A 摄像头 / 神庙抓控中背身",
    "choice": "当 T 每把精准封中门烟+桥前闪强抢中路时，不要再死磕中门：开局直接把中门让出去，改藏在 A 摄像头深角或神庙门后静音架枪，专等 T 以为中路清空切道具准备转点时收割 2 个侧身。",
    "info": "听 T 过中桥后往哪边切道具或跑脚步——往左去小黑屋就喊 B 柱交火雷，往右摸摄像头直接吃掉。",
    "risk": "放掉中门后如果队友不听报点还在小黑屋明架，可能会被中门摸出来的 T 抄背身。",
    "retreat": "收到 1–2 个侧身后立刻退回警家或 A 天堂，绝不站在原地等对面 3 个人补枪换掉你。",
    "unconventional": {
      "trigger": "T 方中路道具极为熟练、你在中门连吃桥前闪对枪吃亏时，主动换节奏藏后点反抓。",
      "cancel": "必须先语音告知 B/小黑屋队友「我放中门藏摄像头，防中门摸出」，队友没反应时勿盲目放空。",
      "counter": "谨慎的 T 会先封 A 摄像头烟再过中路；若摄像头落烟立刻退回 A 包与主 A 打交叉。"
    },
    "utilities": [
      "anubis-mid-flashes-ct",
      "anubis-ct-molly-con-pillar"
    ],
    "sourceNote": "CT 中路步枪/狙击反抢变招，专破 T 固定套路抢中。",
    "sources": [
      {
        "label": "bo3.gg Anubis CT 中路变阵思路",
        "url": "https://bo3.gg/games/cs2/maps/anubis"
      }
    ]
  }
];

const ANUBIS_QUIZZES = [
  {
    "id": "anu-quiz-std-1",
    "side": "t",
    "style": "standard",
    "mode": "单排",
    "title": "开局想跳水抢水下，刚到楼梯口就吃 CT 楼梯快烟 + 天堂闪",
    "meta": [
      "1:46",
      "5v5 长枪局",
      "你的位置：水下楼梯顶",
      "手里：AK + 1 烟 + 1 闪 + 1 火"
    ],
    "scenario": "你想按常规抢水下，刚摸到水下楼梯口，CT 立刻落了一颗水下浅楼梯快烟，紧接着头顶飞来一颗天堂反清水下闪。此时 2 个路人在 B 废墟、1 个在中路、1 个在 A 外。",
    "cue": "已知信息：CT 至少在水下投入了 1 烟 + 1 闪，极可能有 1–2 人正从小黑屋前压河道抓跳水。",
    "options": [
      {
        "key": "A",
        "text": "不管三七二十一，直接顶着闪跳进楼梯烟里往河道扫射",
        "verdict": "high-risk",
        "verdictLabel": "高风险陷阱",
        "analysis": "阿努比斯 T 方送首杀第一大坑！楼梯烟里视野全盲、刚吃天堂闪，跳下去正好送进小黑屋前压 CT 的枪口里，手里的全套道具一并白送。"
      },
      {
        "key": "B",
        "text": "停在楼梯顶背闪架住烟边 5 秒防 CT 反压，同时语音报「CT 重水下！」——看情况等烟散再封连接烟，或直接喊队友集结匪家 B 3 爆/打 B",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "单排满分决策！CT 交了楼梯烟和天堂闪却没拿到人头，你不仅完整保住血量和 3 颗道具，还能顺势架死贪心反压的 CT，或者立刻把对手重水下的信息转成打穿 B 主门的胜势。"
      },
      {
        "key": "C",
        "text": "立刻切刀直接跑回匪家绕去 A 大干拉",
        "verdict": "situational",
        "verdictLabel": "漏防背身",
        "analysis": "不架 5 秒直接扭头跑，如果 CT 趁机压穿水下楼梯抄你们中路和 A 外队友背身会全队崩盘；先卡住烟边听 5 秒再转更稳。"
      }
    ],
    "takeaway": "打阿努比斯水下切记：CT 交重道具反水时你不需要硬跳水证明枪法，停在楼梯顶既能防前压又能把信息转成边路多打少。",
    "utilities": [
      "anubis-con-smokes-t",
      "anubis-b-tspawn-3exec-t"
    ]
  },
  {
    "id": "anu-quiz-std-2",
    "side": "t",
    "style": "standard",
    "mode": "双排",
    "title": "控下水下后 1:05 听到小黑屋连吃 B 柱火 + 雷，怎么转点？",
    "meta": [
      "1:05",
      "4v4 长枪局",
      "你的位置：水下台阶（有 2 烟）",
      "双排队友在 A 外小船"
    ],
    "scenario": "你顺利控下水下，刚往小黑屋口做个假动作，小黑屋里面瞬间飞来一颗火加一颗高伤雷，B 主门外队友也报「B 门被黑屋补烟了，对面 B 至少 2–3 人」。你的双排队友刚好在 A 外小船拿好闪和后点火。",
    "cue": "已知信息：CT 至少 2–3 人重兵集中在 B 点与小黑屋，且刚把小黑屋防御火雷全交完；你人就在水下台阶，队友在 A 外小船。",
    "options": [
      {
        "key": "A",
        "text": "等小黑屋火灭了硬着头皮和小黑屋 3 个 CT 拼枪打 B",
        "verdict": "high-risk",
        "verdictLabel": "以短击长",
        "analysis": "对方明明已经重兵重道具守死 B 区，硬磕 B 就是把水下的自由转点优势白白扔进垃圾桶。"
      },
      {
        "key": "B",
        "text": "立刻原地站水下台阶用「水下 A 一点 2 爆」连封天堂+平台双烟，喊双排队友小船丢后点火+进 A 闪直接转打空虚的 A 点",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "阿努比斯教科书级转点！你在水下台阶不用跑路直接就能丢出整套打 A 双烟，A 区大概率只有 1 名主守，双排同步火闪平推下安全包胜率极高。"
      },
      {
        "key": "C",
        "text": "自己静步退回匪家，让 A 外双排队友单人干拉去试探 A 点",
        "verdict": "situational",
        "verdictLabel": "错失良机",
        "analysis": "时间只剩 1:05，你不把天堂+平台双烟封上就让队友干拉 A 大，他极易被天堂狙一枪带走导致错失最佳转 A 窗口。"
      }
    ],
    "takeaway": "水下是阿努比斯最值钱的弹簧板——只要骗出 B 区重道具，原地站上水下台阶封「A 一点 2 爆」，5 秒内就能把战火烧到空虚的 A 包点。",
    "utilities": [
      "anubis-a-water-2exec-t",
      "anubis-flash-asite-boat-t",
      "anubis-molly-abacksite-water-t"
    ]
  },
  {
    "id": "anu-quiz-std-3",
    "side": "ct",
    "style": "standard",
    "mode": "单排",
    "title": "CT 中路大狙开局见中门秒落烟 + 水下多个跳水脚步，怎么处理？",
    "meta": [
      "1:45",
      "5v5 长枪局",
      "你的位置：CT 中门大狙",
      "手里：AWP + 1 闪"
    ],
    "scenario": "你在 CT 中门拿大狙架桥，1:45 对面秒落中门快烟彻底封死你的视野，紧接着水下传来至少 2–3 个人踩水声，小黑屋队友还没有交道具。",
    "cue": "已知信息：中门已封烟且 T 多人跳水，下一步极可能是水下夹 B 或水下转 A，你手里有一把 $4750 大狙。",
    "options": [
      {
        "key": "A",
        "text": "贴在中门烟里硬穿两枪赌运气，等烟散再跟 T 对枪",
        "verdict": "high-risk",
        "verdictLabel": "白送大狙",
        "analysis": "中门烟里开枪立刻暴露你是大狙，T 抢完桥直接穿烟或从连接/小黑屋绕进中门，你拿大狙近战几乎必死，连狙带中路全送。"
      },
      {
        "key": "B",
        "text": "第一时间语音报「中门落烟、多人跳水防夹 B/转 A！」，交一颗连接反清中桥闪拖住过桥节奏，立刻切刀退至神庙或 A 天堂架二次狙线",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "中路大狙最成熟的节奏！既把中水人数报给全队（让 B 柱提前捏火雷、A 点准备防双烟），又保住满血大狙在神庙/天堂拿到极佳远距离狙击架枪位。"
      },
      {
        "key": "C",
        "text": "直接拿着大狙跳下水下楼梯去跟 3 把 AK 近距离拼枪",
        "verdict": "high-risk",
        "verdictLabel": "极其鲁莽",
        "analysis": "水下狭窄通道拿大狙 1 打 3 几乎零容错，一旦空一枪立刻送出全队最贵武器。"
      }
    ],
    "takeaway": "阿努比斯 CT 中路大狙最怕「在烟里赖着不走」——中门一封烟立刻报点换防神庙或 A 天堂，大狙活着就是对手进点的最大噩梦。",
    "utilities": [
      "anubis-mid-flashes-ct",
      "anubis-water-flashes-ct"
    ]
  },
  {
    "id": "anu-quiz-std-4",
    "side": "ct",
    "style": "standard",
    "mode": "双排",
    "title": "守 B 柱听到水下多人压小黑屋，手里有同瞄火和雷怎么连招？",
    "meta": [
      "1:24",
      "5v5 长枪局",
      "你的位置：B 包彩绘柱",
      "手里：M4 + 1 火 + 1 雷"
    ],
    "scenario": "你在 B 包彩绘柱守点，中路双排队友报「水下连接烟落了，至少两个人在往小黑屋压，B 主门也有脚步声」。你手里正好捏着彩绘柱穿天窗烧小黑屋火和炸小黑屋雷。",
    "cue": "已知信息：敌方正在发动水下+B 主门夹 B，彩绘柱两颗道具完全同站位同瞄点，且纯左键零暴露。",
    "options": [
      {
        "key": "A",
        "text": "一颗道具不扔，直接拉出去对着小黑屋门口和 B 主门同时架枪",
        "verdict": "high-risk",
        "verdictLabel": "两面夹死",
        "analysis": "小黑屋马上飞出荷叶池反清闪、B 主门马上飞出废墟进点闪，不交道具硬架会被两面同时白屏秒杀，B 点直接崩盘。"
      },
      {
        "key": "B",
        "text": "原地不动连续穿天窗纯左键先雷后火（或先火逼走位接雷）轰炸小黑屋，打残/拖停水下侧翼后立刻撤回黑屋/B 狙位与中路队友打交叉",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "教科书级防守价值！同点同瞄的火雷一套下去直接把小黑屋尖兵炸残烤退，瞬间拆散对手的夹 B 同步，你还能毫发无损撤到黑屋稳稳接住后续推进。"
      },
      {
        "key": "C",
        "text": "扔完火之后继续站死在彩绘柱原位等 10 秒看对面敢不敢出",
        "verdict": "situational",
        "verdictLabel": "易吃后手雷火",
        "analysis": "扔完火雷已经暴露你在 B 柱位置，对手马上会补一颗废墟炸 B 柱雷或栈道火把你带走；交完套立刻转移到黑屋/狙位才安全。"
      }
    ],
    "takeaway": "B 彩绘柱火+雷最大的威力在于「0.5 秒连续清掉夹 B 侧翼并全身而退」——交完就换位，绝不留原地吃反手道具。",
    "utilities": [
      "anubis-ct-molly-con-pillar",
      "anubis-ct-he-con-pillar",
      "anubis-ct-molly-bdefault-sniper"
    ]
  },
  {
    "id": "anu-quiz-unc-1",
    "side": "t",
    "style": "unconventional",
    "mode": "单排",
    "title": "CT 每把 2 人重压水下 + 天堂连闪，路人跳水连送 3 把怎么破？",
    "meta": [
      "1:55 冻结时间",
      "比分 4-6",
      "你的位置：匪家",
      "长枪局"
    ],
    "scenario": "对面 CT 摸透了路人爱跳水，连续三回合开局浅楼梯烟 + 天堂连闪 2 人强压河道，路人队友每把跳水白送首杀导致整局难打。",
    "cue": "已知信息：CT 把 2 名主力 + 大量闪烟全投入在了水下河道，意味着 B 主门外围防线必然偏薄。",
    "options": [
      {
        "key": "A",
        "text": "自己也冲下水下楼梯，喊 5 个人一起跟 CT 在河道硬拼枪法",
        "verdict": "high-risk",
        "verdictLabel": "撞进陷阱",
        "analysis": "狭窄楼梯顶吃天堂连闪极易团灭，对面重水下就盼着你们全挤在楼梯里挨打。"
      },
      {
        "key": "B",
        "text": "冻结时间一句话喊停：「对面每把重压水下！这把谁都别跳水，我在匪家直接扔 B 一点 3 爆，四个人废墟炸 B 柱雷直接冲穿 B 主门！」",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "最干脆的战术惩罚！匪家 3 烟零暴露直接封齐神庙/警家左/小黑屋，对手压在水下的 2 个人完全扑空还要绕远路回防，一波冲穿 B 主门直接把对面打回老实防守。"
      },
      {
        "key": "C",
        "text": "不说话，自己悄悄去 A 大单人慢慢摸等残局",
        "verdict": "situational",
        "verdictLabel": "放任白给",
        "analysis": "不喊停的话路人还是会跳水送首杀，用一句短话把全队带到匪家 3 烟打 B 比打 1v4 残局轻松十倍。"
      }
    ],
    "takeaway": "阿努比斯对手重压水下时，最好的解药就是「彻底不跳水，用匪家 B 一点 3 爆把对手水下两人变成局外人」。",
    "utilities": [
      "anubis-b-tspawn-3exec-t",
      "anubis-t-he-bpillar-ruins"
    ]
  },
  {
    "id": "anu-quiz-unc-2",
    "side": "t",
    "style": "unconventional",
    "mode": "双排",
    "title": "B 废墟 3 烟落地准备冲点，但发现 B 柱后还藏着满血主守 CT",
    "meta": [
      "1:12",
      "5v5 长枪局",
      "你的位置：B 废墟",
      "手里：AK + 1 雷（队友在栈道有 1 火）"
    ],
    "scenario": "你们已经把神庙、警家左和小黑屋烟全部封好，但探头瞄到 B 柱后方闪过一把 M4 枪管，对面显然死蹲在 B 柱后等你们冲出 B 主门打一穿二。",
    "cue": "已知信息：B 点外围支援已被烟雾切断，包点里确定有 1 名 CT 死藏 B 柱后，你手里有废墟炸 B 柱雷、栈道队友有 B 柱清点火。",
    "options": [
      {
        "key": "A",
        "text": "不管柱子，直接 3 个人大脚步干冲 B 主门跟他拼抢爆头",
        "verdict": "high-risk",
        "verdictLabel": "白吃交叉",
        "analysis": "B 柱掩体极好闪身，死蹲的 M4 面对挤出窄门的 T 极易一换二甚至刷屏，白白浪费手里现成的清点道具。"
      },
      {
        "key": "B",
        "text": "先在废墟墙角跳投炸 B 柱雷 + 喊栈道队友同步补 B 柱清点火，逼出柱后残血 CT 的瞬间借闪拉出轻松补枪下包",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "清死点满分套路！B 柱雷+火叠加几乎必死或直接烧出掩体，烟雾又封死了神庙和警家帮架，0 阵亡拿点下包。"
      },
      {
        "key": "C",
        "text": "发现有人守 B 柱就直接放弃 3 颗已经封好的烟，全队退回匪家转 A",
        "verdict": "situational",
        "verdictLabel": "白白浪费爆弹",
        "analysis": "三颗核心烟已经落位、B 柱只有 1 个孤立 CT，用现成火雷清掉即可轻松拿点，直接转走反而浪费大好局面。"
      }
    ],
    "takeaway": "打阿努比斯 B 点记住：烟负责封死后方支援，废墟雷和栈道火负责清死 B 柱这个最毒的近点掩体——两步合璧才叫完整爆弹。",
    "utilities": [
      "anubis-t-he-bpillar-ruins",
      "anubis-molly-bpillar-cat-t",
      "anubis-b-ruins-4exec-t"
    ]
  },
  {
    "id": "anu-quiz-unc-3",
    "side": "ct",
    "style": "unconventional",
    "mode": "单排",
    "title": "CT 半起局（MP9/沙鹰）在偏 T 图阿努比斯怎么组织翻盘？",
    "meta": [
      "1:55 冻结时间",
      "比分 5-8",
      "CT 经济约 $2200 半起局"
    ],
    "scenario": "阿努比斯本来就偏 T，CT 经济只够起 MP9/沙鹰+半甲+少量火闪。路人队友看起来准备 1A-2中-2B 分散站位，各自拿 MP9 在中桥和 A 大跟 AK 远距离对枪。",
    "cue": "已知信息：中桥和 A 大距离极长，冲锋枪打 AK 几乎零胜率；而小黑屋近角、B 柱近点与 A 喷泉近角极度适合冲锋枪交叉收枪。",
    "options": [
      {
        "key": "A",
        "text": "照常拿 MP9 去中门对桥，赌对面枪马",
        "verdict": "high-risk",
        "verdictLabel": "送枪送分",
        "analysis": "中门到中桥距离超过 25 米，MP9 打 AK 几乎必被一发爆头，开局掉人毫无翻盘机会。"
      },
      {
        "key": "B",
        "text": "开麦一句话喊清：「这把半起放中路！3B 近点（小黑屋+B 柱+黑屋）2A 近点缩着打交叉，谁先来谁收枪！」自己买 MP9+反清闪守小黑屋近角或 B 柱",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "阿努比斯 CT 半起翻盘率最高的策略！主动放掉空旷的中桥，把战线压缩到小黑屋和 B 主门 5 米近战交叉区，MP9 贴脸配闪极易一波收掉 3 把 AK 逆转全场经济。"
      },
      {
        "key": "C",
        "text": "喊 5 个人全部起沙鹰开局冲进匪家拼命",
        "verdict": "situational",
        "verdictLabel": "低容错赌博",
        "analysis": "阿努比斯 T 开局架枪点多且路线宽，5 人无甲无烟硬冲很容易被架死团灭。"
      }
    ],
    "takeaway": "偏 T 图 CT 半起局的核心就是「绝不分散拼长枪」——一句话喊出「3B 2A 放中缩近点」，把冲锋枪的近战爆发力打满。",
    "utilities": [
      "anubis-ct-molly-con-pillar",
      "anubis-water-flashes-ct"
    ]
  },
  {
    "id": "anu-quiz-unc-4",
    "side": "ct",
    "style": "unconventional",
    "mode": "双排",
    "title": "3v3 残局 T 正在 B 柱旁默认位下包，你在 B 狙位且留有防下包火",
    "meta": [
      "0:34",
      "3v3 残局",
      "你的位置：B 狙位墙角",
      "手里：M4 + 1 火 + 拆弹器"
    ],
    "scenario": "B 包点刚刚响起滴包声（B 柱旁默认位），你在 B 狙位满血有钳子且保留了一颗燃烧弹，双排队友和另 1 名 CT 正在从黑屋和警家赶到 B 侧，预计 3 秒后同步到位。",
    "cue": "已知信息：你站位就在 B 狙位，手里正好有零暴露纯左键烧 B 默认防下包火，队友 3 秒后能与你双线拉出。",
    "options": [
      {
        "key": "A",
        "text": "不等队友到齐，自己听滴包声直接拉出去 1 打 3 抢抓包匪",
        "verdict": "high-risk",
        "verdictLabel": "送残局",
        "analysis": "T 方有 2 名护包队友正死架 B 狙位和黑屋口，单人干拉极易被秒掉带钳子的你，3v3 瞬间变 2v3 无钳绝境。"
      },
      {
        "key": "B",
        "text": "立刻在 B 狙位墙角纯左键扔出 B 默认防下包火烤断下包，同时倒数「3-2-1 一起拉！」，借包匪被迫位移的混乱瞬间 3 人同步从狙位+黑屋清点",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "残局教科书！B 狙位防下包火全程零暴露，直接烧死强下包的包匪或逼迫他中断下包狼狈跑位，恰好拖够 3 秒等队友落位，3v3 同步拉出胜率极高。"
      },
      {
        "key": "C",
        "text": "省下燃烧弹等包下完再留着烧小黑屋",
        "verdict": "situational",
        "verdictLabel": "错失断包窗",
        "analysis": "一旦让 T 稳稳把包下在默认位、3 个人各自藏进小黑屋/B 主门/后点交叉，再想拆包难度翻倍；滴包瞬间用火打断收益最大。"
      }
    ],
    "takeaway": "B 狙位墙角那颗纯左键防下包火就是为残局准备的——听到滴包声先零暴露交火断包、再等队友 3 秒同步拉，胜率翻倍。",
    "utilities": [
      "anubis-ct-molly-bdefault-sniper",
      "anubis-b-main-ctcave-ct"
    ]
  }
];

// Mirage (荒漠迷城): 12 tactics (2 pistol + 4 force + 6 full) + 12 playstyles + 8 quizzes
const MIRAGE_TACTICS = [
  {
    "id": "mir-tac-t-mid-underpass-default",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "中路烟 + VIP 烟 + 下水道控中默认",
    "subtitle": "迷城 T 方控图主轴 · 拿下中路与下水道后灵活夹 A 或转 B 小",
    "players": "单排可呼 / 双排中路+下水道最稳",
    "timing": "长枪局开局（1:55–1:15）",
    "callout": "「我封中路和 VIP 烟，凹槽给闪一起抢中路，下水道摸拱门听动静，拿完看哪边薄就夹哪！」",
    "summary": "荒漠迷城 T 方最核心开局。用中路烟和 VIP 烟隔绝 VIP 大狙与拱门视野，借凹槽自助闪安全拿下中路，再由下水道队员施压拱门、用下水炸拱门雷逼退守军，随时可转拱门夹 A 或 B 小夹 B。",
    "roles": [
      {
        "badge": "1",
        "name": "下水道/中路主控",
        "task": "好身位扔 VIP 或中路快烟（身位差用匪家固定中路烟+货车补 VIP 烟），安全进下水道架拱门并用下水雷消耗。"
      },
      {
        "badge": "2",
        "name": "中路破点/凹槽闪",
        "task": "在中路凹槽纯左键扔高空瞬爆闪白掉 VIP/拱门/B 小，帮 1 号位控下中路箱后并架 B 小。"
      },
      {
        "badge": "3",
        "name": "A1/A2 默认架前压",
        "task": "在 A1 坡外架防 CT 前压，保留 A1 一点 3 爆或跳台火随时接应夹 A。"
      },
      {
        "badge": "4",
        "name": "B 二楼静音牵制",
        "task": "在 B 二楼听超市与 B 小脚步，防 CT 摸二楼，准备响应中路转 B 小夹 B。"
      },
      {
        "badge": "5",
        "name": "自由人/补枪",
        "task": "开局帮架下水道口，1:20 前随中路突破方向汇合形成 3-2 夹击。"
      }
    ],
    "steps": [
      "【1:52 封 VIP 与中路】1 号位好身位扔 VIP 快烟或匪家固定中路烟，2 号位同步摸到中路货车与凹槽。",
      "【1:44 闪光进下水道】2 号位中路凹槽纯左键扔自助闪压制中路，1 号位安全跳进下水道，并在货车补封 VIP 烟续控。",
      "【1:32 施压拱门与 B 小】1 号位下水道跳投炸拱门/Jungle 消耗雷，听 CT 是否交拱门烧下水道火或 B 小反清闪。",
      "【1:15 定方向夹击】若 CT 重 B 小，立即配合 A1 队友拱门+A1 夹 A；若 CT 重 A 拱门，立刻补匪家拱门烟直上 B 小夹 B。"
    ],
    "fallback": "若 CT 开局 VIP 窗反清闪 + B 小反清闪双线重抢中路：绝不在中路空地硬拼，退回下水道与匪家静听 5 秒，立刻集结 A1 一点 3 爆或 B 后巷 3 爆强攻空虚边路。",
    "utilities": [
      "mirage-window",
      "mirage-top-mid-regular-t",
      "mirage-vip-cart-regular-t",
      "mirage-t-smoke-juncon-underpass",
      "mirage-flash-top-mid-cubby-t",
      "mirage-t-flash-con-topmid",
      "mirage-t-he-jungle-underpass"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              865,
              365
            ],
            [
              715,
              455
            ],
            [
              585,
              465
            ],
            [
              465,
              415
            ]
          ],
          "color": "t",
          "label": "进下水道压拱门"
        },
        {
          "pts": [
            [
              855,
              385
            ],
            [
              705,
              485
            ],
            [
              545,
              485
            ]
          ],
          "color": "t2",
          "label": "凹槽闪抢中"
        },
        {
          "pts": [
            [
              865,
              345
            ],
            [
              725,
              225
            ],
            [
              545,
              225
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "B二楼牵制"
        },
        {
          "pts": [
            [
              865,
              425
            ],
            [
              845,
              625
            ],
            [
              725,
              685
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "A1架前压"
        }
      ],
      "utils": [
        {
          "x": 412,
          "y": 475,
          "type": "smoke",
          "label": "VIP烟"
        },
        {
          "x": 585,
          "y": 445,
          "type": "smoke",
          "label": "中路烟"
        },
        {
          "x": 530,
          "y": 445,
          "type": "flash",
          "label": "凹槽闪"
        },
        {
          "x": 465,
          "y": 618,
          "type": "he",
          "label": "下水拱门雷"
        }
      ],
      "markers": [
        {
          "x": 465,
          "y": 415,
          "side": "t",
          "text": "1"
        },
        {
          "x": 565,
          "y": 485,
          "side": "t",
          "text": "2"
        },
        {
          "x": 725,
          "y": 685,
          "side": "t",
          "text": "3"
        },
        {
          "x": 555,
          "y": 225,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Mirage T 方中路控图指南",
        "url": "https://bo3.gg/games/cs2/maps/mirage"
      },
      {
        "label": "csnades.gg Mirage 道具库",
        "url": "https://csnades.gg/mirage"
      }
    ],
    "adaptationNote": "围绕迷城 T 方下水道与中路联动设计，全套采用纯静态快烟与固定点烟闪雷。"
  },
  {
    "id": "mir-tac-t-a-ramp-3exec",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "A1 坡一点 3 爆 + 灯罩闪 + 三明治/跳台火打 A",
    "subtitle": "一人不动脚封齐跳台 + 拱门 + 警家 · 天梯最稳标准打 A 爆弹",
    "players": "单排极强（一人包办 3 颗核心烟）",
    "timing": "长枪局 / 强起局（1:40–0:40）",
    "callout": "「别干拉 A1！我在 A1 木门角把跳台、拱门和警家全封了，给三明治火和灯罩闪，一起冲包点下包！」",
    "summary": "克服迷城单排「每人只会一颗烟、老漏警家或拱门」的问题。由 1 人站在 A1 木门角用「A1 坡一点 3 爆」连续 3 颗原地跳投封死跳台、拱门与警家票亭，配合 A1 灯罩瞬爆闪和清跳台/三明治火，全员直接平推包点。",
    "roles": [
      {
        "badge": "1",
        "name": "A1 三烟爆弹手",
        "task": "站在 A1 木门角用「一点 3 爆」连续原地跳投封齐跳台、拱门与警家，封完跟进补枪或架 A1 断后。"
      },
      {
        "badge": "2",
        "name": "A1 破点 + 灯罩闪/火",
        "task": "先烧 A1 清跳台火（或 T 屋顶清三明治火），再贴 A1 坡墙扔纯左键灯罩瞬爆闪，闪爆瞬间拉俄罗斯方块进点。"
      },
      {
        "badge": "3",
        "name": "A2 楼同步下拉",
        "task": "在 A2 楼静音等 3 烟落地，灯罩闪爆瞬间下拉阳台清死角与包点后方 CT，形成双线包夹。"
      },
      {
        "badge": "4",
        "name": "A1 补枪/包匪",
        "task": "紧跟 2 号位跳出俄罗斯方块清三明治与包点，立刻安全下默认或三箱包。"
      },
      {
        "badge": "5",
        "name": "中路/下水道断回防",
        "task": "前期在匪家/中路防前压，A 包打响后静摸拱门下口抓 B/VIP 回防背身。"
      }
    ],
    "steps": [
      "【1:42 集结排烟】先等 CT 开局 A1 坡补烟散去或确认无反清闪，1 号位贴紧 A1 木门角，3 号位进 A2 楼就位。",
      "【1:30 一位三连爆】1 号位原地跳投连续封出跳台烟、拱门烟与警家票亭烟，彻底遮死 CT 所有远距离交叉火力。",
      "【1:22 清火 + 灯罩闪】2 号位交清三明治火（或跳台火）并贴墙扔纯左键 A1 灯罩瞬爆闪，白掉俄罗斯方块与包点直架。",
      "【1:16 双线平推下包】A1 与 A2 同步拉出清包点、火箱与死角，4 号位快速下包，全员转守 A1/A2/俄罗斯方块交叉。"
    ],
    "fallback": "若 3 烟刚出手就遭到 CT 跳台反清 A1 闪 + Jungle 俄罗斯方块雷炸残前排：切勿硬冲，先退回 A1 坡后等 3 秒再二次补灯罩闪出点，或由 5 号位带队直接转 B。",
    "utilities": [
      "mirage-a-ramp-3exec-t",
      "mirage-flash-ramp-lamp-t",
      "mirage-molly-sandwich-troof-t",
      "mirage-molly-stairs-ramp-t",
      "mirage-a-ct-smoke-t",
      "mirage-a-stairs-smoke-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              855,
              425
            ],
            [
              845,
              655
            ],
            [
              725,
              705
            ],
            [
              635,
              745
            ],
            [
              560,
              795
            ]
          ],
          "color": "t",
          "label": "A1主推进点"
        },
        {
          "pts": [
            [
              855,
              455
            ],
            [
              845,
              785
            ],
            [
              725,
              785
            ],
            [
              620,
              785
            ]
          ],
          "color": "t2",
          "label": "A2同步下拉"
        },
        {
          "pts": [
            [
              845,
              395
            ],
            [
              645,
              475
            ],
            [
              515,
              515
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "中路断回防"
        }
      ],
      "utils": [
        {
          "x": 545,
          "y": 640,
          "type": "smoke",
          "label": "跳台+拱门烟"
        },
        {
          "x": 445,
          "y": 785,
          "type": "smoke",
          "label": "警家票亭烟"
        },
        {
          "x": 635,
          "y": 725,
          "type": "flash",
          "label": "A1灯罩闪"
        },
        {
          "x": 598,
          "y": 680,
          "type": "molotov",
          "label": "三明治火"
        }
      ],
      "markers": [
        {
          "x": 755,
          "y": 690,
          "side": "t",
          "text": "1"
        },
        {
          "x": 675,
          "y": 725,
          "side": "t",
          "text": "2"
        },
        {
          "x": 735,
          "y": 785,
          "side": "t",
          "text": "3"
        },
        {
          "x": 535,
          "y": 495,
          "side": "t",
          "text": "5"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Mirage 标准 A 区爆弹指南",
        "url": "https://bo3.gg/games/cs2/maps/mirage"
      },
      {
        "label": "csnades.gg Mirage A1 爆弹道具",
        "url": "https://csnades.gg/mirage"
      }
    ],
    "adaptationNote": "围绕本站专属「A1 坡一点 3 爆」+ 纯左键灯罩闪与清点火设计，单排 1 人即可扛起完整 A 爆弹。"
  },
  {
    "id": "mir-tac-t-b-backalley-3exec",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "B 后巷一点 3 爆 + B 二楼蹲投闪打 B",
    "subtitle": "一人后巷不动脚封齐超市窗 + 超市门 + B 小 · 配不白队友二楼闪平推 B",
    "players": "单排极强（后巷一人封 3 烟，队友直接冲窗）",
    "timing": "长枪局 / 强起局（1:42–0:45）",
    "callout": "「先等 B 二楼防 Rush 火灭！我在后巷把超市窗、超市门和 B 小三颗烟全封上，再给二楼蹲投闪一起跳窗打 B！」",
    "summary": "迷城打 B 最怕 CT 在超市窗口架狙、B 小打侧身或二楼门口烧火。先骗 6 秒道具后由 1 人在 B 后巷墙角用「一点 3 爆」不动脚封齐超市窗、超市门与 B 小，再由 B 二楼窗前蹲下左键扔不白队友瞬爆闪全员跳窗清白车与包点。",
    "roles": [
      {
        "badge": "1",
        "name": "B 后巷 3 烟手",
        "task": "站 B 后巷墙角用「一点 3 爆」连续封齐超市窗、超市门与 B 小，封完立刻进二楼补枪或转下水道断回防。"
      },
      {
        "badge": "2",
        "name": "B 二楼蹲投闪/首出",
        "task": "等开局防 Rush 火灭、3 烟落地，在 B 二楼窗前蹲下纯左键扔瞬爆进点闪，紧跟首拉位跳窗清白车。"
      },
      {
        "badge": "3",
        "name": "B 二楼首拉破点",
        "task": "背二楼蹲投闪第一时间跳窗直清白车与包点右侧，撕开防线。"
      },
      {
        "badge": "4",
        "name": "B 二楼包匪/补枪",
        "task": "跟进补枪并快速在安全位下包，下完立刻抢占二楼或包点后方交叉守包。"
      },
      {
        "badge": "5",
        "name": "中路/下水道牵制",
        "task": "前期在中路/A1 给轻微动静防止 CT 3 人重 B，B 点打响后在中路断 A/VIP 往超市的回防。"
      }
    ],
    "steps": [
      "【1:46 骗出二楼火】2/3 号位在 B 二楼造轻微脚步骗出 CT 开局 B 包烧二楼火与超市补烟，切勿踩火冲窗。",
      "【1:32 后巷三连烟】1 号位在 B 后巷墙角连续封齐超市窗、超市门与 B 小三颗烟，把 B 点所有回防通道彻底封死。",
      "【1:25 二楼蹲投闪】2 号位在 B 二楼窗前蹲下纯左键扔出瞬爆闪（5.3% 职业高频闪，不白跳窗队友）。",
      "【1:22 全员跳窗占点】3/4 号位瞬间跳窗清空包点、白车与柱后，快速下包并卡住超市门窗与 B 小烟边。"
    ],
    "fallback": "若三烟未落 B 二楼已经被 CT 超市窗补烟 + B 包烧火双道具锁死：切忌混烟硬跳窗送白车，留 1 人架二楼，其余 3 人立刻退后巷经匪家转 A1 一点 3 爆。",
    "utilities": [
      "mirage-b-backalley-3exec-t",
      "mirage-flash-bsite-apps-t",
      "mirage-b-market-window-t",
      "mirage-t-molly-market-bdefault"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              865,
              345
            ],
            [
              725,
              225
            ],
            [
              465,
              225
            ],
            [
              315,
              235
            ],
            [
              225,
              295
            ]
          ],
          "color": "t",
          "label": "B二楼跳窗主攻"
        },
        {
          "pts": [
            [
              865,
              365
            ],
            [
              645,
              475
            ],
            [
              475,
              425
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "中路牵制断回防"
        }
      ],
      "utils": [
        {
          "x": 275,
          "y": 355,
          "type": "smoke",
          "label": "超市窗+门+B小3烟"
        },
        {
          "x": 225,
          "y": 282,
          "type": "flash",
          "label": "二楼蹲投闪"
        }
      ],
      "markers": [
        {
          "x": 695,
          "y": 225,
          "side": "t",
          "text": "1"
        },
        {
          "x": 385,
          "y": 225,
          "side": "t",
          "text": "2"
        },
        {
          "x": 325,
          "y": 235,
          "side": "t",
          "text": "3"
        },
        {
          "x": 545,
          "y": 475,
          "side": "t",
          "text": "5"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Mirage B 二楼蹲投闪（5.3%）与后巷爆弹",
        "url": "https://nades.ai/zh/mirage"
      }
    ],
    "adaptationNote": "围绕本站「B 后巷一点 3 爆」+「B 二楼蹲投闪」设计，单排 1 人即可封齐三烟避免队友撞狙。"
  },
  {
    "id": "mir-tac-t-mid-b-split",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "VIP 烟 + 拱门烟控中转 B 小夹 B（3-2 夹击）",
    "subtitle": "迷城最难防的双线夹 B · 切死拱门视野后 B 小与二楼同时吞掉 B 包",
    "players": "双排中路+B 二楼最爽",
    "timing": "长枪局控下中路后（1:40–0:50）",
    "callout": "「VIP 和拱门全封好了！三个跟我直接上 B 小清包点，B 二楼两个扔二楼蹲投闪同步跳窗夹 B！」",
    "summary": "当 CT 习惯在 B 点重兵卡死 B 二楼时，正面硬冲二楼胜率极低。通过封齐 VIP 烟 + 匪家拱门烟彻底屏蔽 A 区与中路狙击，中路 3 人借凹槽闪强压 B 小，与 B 二楼 2 人同步夹击，让 B 点守军顾头不顾尾。",
    "roles": [
      {
        "badge": "1",
        "name": "中路/B 小主力",
        "task": "开局扔 VIP 快烟（或货车补 VIP 烟）+ 匪家拱门烟，带头清下 B 小木箱后直压 B 包点拱门。"
      },
      {
        "badge": "2",
        "name": "中路闪光/B 小补枪",
        "task": "给中路凹槽闪帮清中路与 B 小近点，紧跟 1 号位上 B 小清 B 点长椅与白车。"
      },
      {
        "badge": "3",
        "name": "下水道防拱门穿烟",
        "task": "卡住下水道/中路箱架死拱门烟边防 CT 混烟偷屁股，推进后补上 B 小。"
      },
      {
        "badge": "4",
        "name": "B 二楼同步破点",
        "task": "先在 B 二楼封超市窗口烟，再扔二楼蹲投闪与 B 小同步跳窗清近点。"
      },
      {
        "badge": "5",
        "name": "B 二楼包匪",
        "task": "紧跟 4 号位出窗直接下包，转守二楼与超市窗口。"
      }
    ],
    "steps": [
      "【1:50 双烟断中】1 号位封 VIP 烟，队友同步交匪家固定点拱门烟，切断 VIP 大狙与拱门步枪所有视线。",
      "【1:38 闪上 B 小】2 号位中路凹槽纯左键闪光，1/2 号位拉上 B 小清掉 B 小近点与单箱架枪，3 号位架住拱门烟边。",
      "【1:26 二楼补超市烟】4 号位在 B 二楼封超市窗口烟挡掉超市狙位，并在窗前备好二楼蹲投闪。",
      "【1:20 同步夹击】1/2 号位踏进 B 小拱门瞬间语音喊「进 B 小了！」，4/5 号位同步扔蹲投闪跳窗，双线全歼 B 区 CT。"
    ],
    "fallback": "若 B 小刚露头就被 CT B 小反清闪 + 超市补防两人打停：立刻退回中路，顺着拱门烟快散的时机改经下水道转 A1 夹 A。",
    "utilities": [
      "mirage-window",
      "mirage-connector-tspawn-t",
      "mirage-flash-top-mid-cubby-t",
      "mirage-b-market-window-t",
      "mirage-flash-bsite-apps-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              865,
              365
            ],
            [
              685,
              465
            ],
            [
              535,
              455
            ],
            [
              435,
              345
            ],
            [
              325,
              315
            ],
            [
              245,
              295
            ]
          ],
          "color": "t",
          "label": "中路上B小夹B"
        },
        {
          "pts": [
            [
              865,
              345
            ],
            [
              625,
              225
            ],
            [
              325,
              235
            ],
            [
              225,
              285
            ]
          ],
          "color": "t2",
          "label": "B二楼同步跳窗"
        },
        {
          "pts": [
            [
              535,
              455
            ],
            [
              465,
              415
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "下水架拱门"
        }
      ],
      "utils": [
        {
          "x": 412,
          "y": 475,
          "type": "smoke",
          "label": "VIP烟"
        },
        {
          "x": 505,
          "y": 548,
          "type": "smoke",
          "label": "拱门烟"
        },
        {
          "x": 312,
          "y": 415,
          "type": "smoke",
          "label": "超市窗烟"
        },
        {
          "x": 225,
          "y": 282,
          "type": "flash",
          "label": "二楼闪"
        }
      ],
      "markers": [
        {
          "x": 435,
          "y": 355,
          "side": "t",
          "text": "1"
        },
        {
          "x": 515,
          "y": 445,
          "side": "t",
          "text": "2"
        },
        {
          "x": 345,
          "y": 235,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Mirage 中路 B 小夹 B 指南",
        "url": "https://bo3.gg/games/cs2/maps/mirage"
      }
    ],
    "adaptationNote": "简化了职业双烟控中步骤，全部采用本站纯静态快烟与固定点烟闪，双排即可顺畅发动。"
  },
  {
    "id": "mir-tac-t-unc-underpass-con-a",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "下水道炸拱门雷强破拱门 + A1 双线夹 A",
    "subtitle": "下水道炸拱门破局 · 一颗跳投雷炸残拱门 CT 直接撕穿 A 点心腹",
    "players": "双排下水道 + A1 最爽",
    "timing": "CT 拱门步枪每把死卡下水道楼梯口时（1:38–1:00）",
    "callout": "「拱门每次就站一个人！VIP 封完我下水道跳投炸颗拱门雷，直接双拉穿拱门，A1 同步扔灯罩闪夹 A！」",
    "summary": "利用下水道原地跳投炸拱门/Jungle 雷，专门重创习惯在拱门下段/Jungle 拐角卡下水道的 CT 步枪。烟遮 VIP 后一雷炸残拱门，2 人强穿拱门上 A，与 A1 队友同步灯罩闪夹死 A 包点。",
    "roles": [
      {
        "badge": "1",
        "name": "下水道爆破手",
        "task": "进下水道后在楼梯口墙角跳投炸拱门雷，雷炸瞬间立刻持枪跟进穿拱门清跳台与 Jungle。"
      },
      {
        "badge": "2",
        "name": "中路 VIP 烟/下水补枪",
        "task": "封住 VIP 烟防大狙偷看下水道，紧随 1 号位双拉清拱门并架警家方向。"
      },
      {
        "badge": "3",
        "name": "A1 灯罩闪/同步破点",
        "task": "等下水道雷响 2 秒后同步扔 A1 灯罩闪与警家烟，带队出 A1 夹死包点 CT。"
      }
    ],
    "steps": [
      "【1:46 封 VIP 进下水】2 号位封 VIP 烟（快烟或货车烟），1/2 号位安全进下水道静音贴楼梯口。",
      "【1:32 下水跳投炸拱门】1 号位在洞口楼梯角原地跳投炸拱门/Jungle 消耗雷，直轰拱门拐角。",
      "【1:28 雷响双拉穿拱门】雷炸瞬间 1/2 号位双拉清掉残血拱门 CT，直接上拱门顶清跳台与包点侧身。",
      "【1:22 A1 同步灯罩闪】3 号位在 A1 同步封警家烟+扔灯罩闪拉出，双线夹死 A 点残敌下包。"
    ],
    "fallback": "若下水道刚进洞就吃到 CT Jungle 烧下水道火：立刻停在洞底等火灭，切忌踩火送头，改由 A1 队友独立打 A1 一点 3 爆。",
    "unconventional": {
      "trigger": "发现对手 CT 拱门步枪喜欢每把早早压在拱门下段或 Jungle 拐角架下水道时，一雷直接破防。",
      "cancel": "一旦 VIP 烟没封住且中路有大狙直架下水道口，或者下水道楼梯提前起火，立即取消强穿。",
      "counter": "CT 可能听到下水雷拔销声直接缩回跳台后高架；穿出拱门顶时先预瞄跳台与 Jungle，勿低头看包点。"
    },
    "utilities": [
      "mirage-t-he-jungle-underpass",
      "mirage-vip-cart-regular-t",
      "mirage-flash-ramp-lamp-t",
      "mirage-a-ct-smoke-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              865,
              365
            ],
            [
              645,
              475
            ],
            [
              465,
              420
            ],
            [
              505,
              565
            ],
            [
              535,
              735
            ]
          ],
          "color": "t",
          "label": "下水炸雷穿拱门"
        },
        {
          "pts": [
            [
              735,
              705
            ],
            [
              635,
              745
            ],
            [
              565,
              785
            ]
          ],
          "color": "t2",
          "label": "A1同步灯罩闪"
        }
      ],
      "utils": [
        {
          "x": 412,
          "y": 475,
          "type": "smoke",
          "label": "VIP烟"
        },
        {
          "x": 468,
          "y": 618,
          "type": "he",
          "label": "下水炸拱门雷"
        },
        {
          "x": 635,
          "y": 725,
          "type": "flash",
          "label": "A1灯罩闪"
        }
      ],
      "markers": [
        {
          "x": 465,
          "y": 425,
          "side": "t",
          "text": "1"
        },
        {
          "x": 515,
          "y": 455,
          "side": "t",
          "text": "2"
        },
        {
          "x": 685,
          "y": 720,
          "side": "t",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Mirage 下水道炸拱门/Jungle 雷",
        "url": "https://csnades.gg/mirage/hegrenades/jungle-from-underpass"
      }
    ],
    "adaptationNote": "围绕迷城 T 下水道控图与纯静态下水炸拱门雷打造的中路破局招数。"
  },
  {
    "id": "mir-tac-t-unc-a-fake-b",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "A1 单人 3 烟假打 A → 4 人静音提速打空 B",
    "subtitle": "一人 A1 一点 3 爆拉满声势 · 骗走 B 小与超市协防后秒拿空 B",
    "players": "单排道具手带节奏神器",
    "timing": "CT 回防极快、一见 A 三烟就全员离 B 时（1:25–0:45）",
    "callout": "「我一个人去 A1 把跳台、拱门、警家三颗烟全扔了假打 A，带包四个静步蹲 B 二楼，烟落 5 秒直接跳窗进空 B！」",
    "summary": "利用「A1 坡一点 3 爆」仅需 1 名队员就能制造出完整 5 人打 A 爆弹的视觉效果。1 号位在 A1 抛完三烟+灯罩闪开枪造势后保命断回防，4 名带包队友在 B 二楼静等 5 秒趁 B 小与超市回防空窗瞬间吞掉 B 点。",
    "roles": [
      {
        "badge": "1",
        "name": "A1 单人假爆弹手",
        "task": "在 A1 木门角连续扔出跳台+拱门+警家三烟，再扔灯罩闪点射俄罗斯方块造声，绝不白给，随后卡 A1 断回防。"
      },
      {
        "badge": "2",
        "name": "B 二楼带包主力",
        "task": "带 3 名队友在 B 二楼完全静默，等 A 点 3 烟落地 5 秒后扔二楼蹲投闪瞬间全员跳窗。"
      },
      {
        "badge": "3",
        "name": "B 二楼超市封烟手",
        "task": "跳窗前顺手封一颗超市窗口烟，切断唯一可能留守或回头的超市狙击位。"
      }
    ],
    "steps": [
      "【1:38 悄然分兵】1 号位带烟闪去 A1，其余 4 名带包队友静步潜伏在 B 二楼走廊内不出任何脚步。",
      "【1:20 逼真 3 烟假打】1 号位在 A1 木门角一口气扔出跳台+拱门+警家三烟并补灯罩闪，制造全队总攻 A 点的强烈信号。",
      "【1:15 骗走 B 协防】CT B 小与主 B 听到 A1 满爆弹通常秒撤 1–2 人进超市回防，1 号位缩回 A1 坡保命断后。",
      "【1:12 闪击空 B】B 二楼 4 人封超市窗口烟+扔二楼蹲投闪全员跳窗，轻松清掉最多 1 人的 B 点下包。"
    ],
    "fallback": "若 1 号位在 A1 扔完 3 烟发现 A 点异常安静（对面本来就 3B 重防赌 B）：立刻报点，4 人若在 B 二楼听到超市补烟+烧二楼火立刻退回中路转真打 A。",
    "unconventional": {
      "trigger": "连续 2 把发现 CT 一见到 A1 交烟就秒把 B 小和超市队友调往警家回防时启用。",
      "cancel": "若 B 二楼 4 人在 1:20 前不小心发出脚步或吃到 B 包防 Rush 火暴露意图，立刻取消假打。",
      "counter": "冷静的主 B 在看到包掉落提示前会死守白车/包点不走；B 二楼 4 人跳窗时务必扔二楼蹲投闪清白车，勿大意白给。"
    },
    "utilities": [
      "mirage-a-ramp-3exec-t",
      "mirage-flash-ramp-lamp-t",
      "mirage-b-market-window-t",
      "mirage-flash-bsite-apps-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              755,
              690
            ],
            [
              675,
              725
            ]
          ],
          "color": "fake",
          "dashed": true,
          "label": "1人A1三烟假打"
        },
        {
          "pts": [
            [
              485,
              225
            ],
            [
              325,
              235
            ],
            [
              225,
              295
            ]
          ],
          "color": "t",
          "label": "4人静等5秒真打B"
        }
      ],
      "utils": [
        {
          "x": 545,
          "y": 640,
          "type": "smoke",
          "label": "假打A3烟"
        },
        {
          "x": 312,
          "y": 415,
          "type": "smoke",
          "label": "真打超市烟"
        },
        {
          "x": 225,
          "y": 282,
          "type": "flash",
          "label": "二楼闪"
        }
      ],
      "markers": [
        {
          "x": 745,
          "y": 695,
          "side": "t",
          "text": "1"
        },
        {
          "x": 365,
          "y": 225,
          "side": "t",
          "text": "2"
        },
        {
          "x": 425,
          "y": 225,
          "side": "t",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Mirage 假打与轮换思路",
        "url": "https://bo3.gg/games/cs2/maps/mirage"
      }
    ],
    "adaptationNote": "充分发挥「A1 坡一点 3 爆」单人丢满三烟的独特优势，在单双排极易骗空 B 点。"
  },
  {
    "id": "mir-tac-ct-con-vip-default",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "VIP 狙 + 拱门步枪双核控中默认（2A-2中-1B）",
    "subtitle": "拱门步枪 + VIP 狙击双核联防 · 迷城 CT 最高胜率防守骨架",
    "players": "迷城 CT 万金油标准阵型",
    "timing": "长枪局开局（1:55–1:15）",
    "callout": "「VIP 架中路一枪就退，我在拱门架下水顺便看 A1，中路封 VIP 就让 B 小给反清闪、我火烧下水道！」",
    "summary": "迷城 CT 只要守住中路就能同时切断拱门夹 A 与 B 小夹 B。VIP 狙击开局压制中路并在窗内备蹲投反清闪；拱门步枪用 Jungle 烧下水道火 + 拱门炸默认雷/防下包火兼顾中路与 A 区；B 小与超市补烟火稳守 B 区。",
    "roles": [
      {
        "badge": "1",
        "name": "拱门步枪核心",
        "task": "架下水道与中路近点，听下水脚步直接 Jungle 纯左键烧下水道火；A 告急立刻用拱门防下包火与炸默认雷拖延。"
      },
      {
        "badge": "2",
        "name": "VIP 狙击核心",
        "task": "开局架中路一枪拿首杀，T 封 VIP 烟后不硬穿烟，在窗内蹲下右键跳投反清中路闪帮拱门/B 小，或转超市/A 票亭。"
      },
      {
        "badge": "3",
        "name": "A 包主守",
        "task": "警家/包点补 A1 坡烟，配合跳台反清 A1 闪与 Jungle 炸俄罗斯方块雷拖住打 A。"
      },
      {
        "badge": "4",
        "name": "B 小/中路联动",
        "task": "在 B 小木箱后备纯左键反清中路闪随时支援拱门/VIP，听 B 二楼声音立刻退回包点交叉。"
      },
      {
        "badge": "5",
        "name": "B 包/超市主守",
        "task": "开局 B 包纯左键烧 B 二楼防 Rush 火，中期在超市窗补封 B 二楼烟拖干进攻时间。"
      }
    ],
    "steps": [
      "【1:52 开局立威】2 号位 VIP 开镜抢中路首杀，3 号位警家封 A1 坡烟，5 号位 B 包烧 B 二楼防 Rush 火。",
      "【1:40 中路联防】若 T 封 VIP 烟抢中：2 号位在 VIP 窗内蹲下右键跳投反清中路闪，1 号位拱门顺势烧下水道火防摸洞。",
      "【1:15 边路道具拖延】若 T 打 A1 爆弹：1 号位在拱门用纯左键炸俄罗斯方块雷 + 拱门默认防下包火/炸默认雷连续消耗拖时间。",
      "【0:55 齐装回防】5 号位与 4 号位留满道具从超市/拱门双线回防，避免单人送残局。"
    ],
    "fallback": "若中路 VIP 阵亡且拱门被下水雷逼退：1 号位立刻退回跳台/警家，喊 B 小退回 B 包点保命，主动放中路转为 3A-2B 缩点交叉。",
    "utilities": [
      "mirage-flash-mid-window-ct",
      "mirage-ct-flash-midwin-jungle",
      "mirage-ct-molly-underpass",
      "mirage-ct-flash-mid-bshort",
      "mirage-ct-he-adefault-con",
      "mirage-molly-adefault-con-ct",
      "mirage-ct-molly-firebox-stairs",
      "mirage-ct-molly-bapts"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              315,
              715
            ],
            [
              475,
              625
            ],
            [
              495,
              555
            ]
          ],
          "color": "ct",
          "label": "拱门兼顾中A"
        },
        {
          "pts": [
            [
              315,
              700
            ],
            [
              395,
              485
            ]
          ],
          "color": "ct2",
          "label": "VIP狙控中"
        },
        {
          "pts": [
            [
              305,
              680
            ],
            [
              285,
              430
            ],
            [
              255,
              315
            ]
          ],
          "color": "ct2",
          "label": "B包火烟守二楼"
        },
        {
          "pts": [
            [
              395,
              485
            ],
            [
              425,
              365
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "B小闪联动"
        }
      ],
      "utils": [
        {
          "x": 455,
          "y": 465,
          "type": "flash",
          "label": "VIP反中闪"
        },
        {
          "x": 465,
          "y": 415,
          "type": "molotov",
          "label": "烧下水火"
        },
        {
          "x": 555,
          "y": 785,
          "type": "he",
          "label": "拱门炸默认雷"
        },
        {
          "x": 312,
          "y": 200,
          "type": "molotov",
          "label": "B二楼火"
        }
      ],
      "markers": [
        {
          "x": 495,
          "y": 565,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 395,
          "y": 485,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 545,
          "y": 755,
          "side": "ct",
          "text": "3"
        },
        {
          "x": 425,
          "y": 355,
          "side": "ct",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Mirage CT 默认防守站位",
        "url": "https://bo3.gg/games/cs2/maps/mirage"
      },
      {
        "label": "csnades.gg Mirage CT 拱门/B 区道具",
        "url": "https://csnades.gg/mirage"
      }
    ],
    "adaptationNote": "以拱门步枪与 VIP 狙击双核联防为主轴，整合纯左键拱门雷火与 B 二楼火烟。"
  },
  {
    "id": "mir-tac-ct-a-b-delay",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "A1/A2 补烟 + B 二楼火烟全图拖延防守",
    "subtitle": "克制 T 快打爆弹与强起冲点 · 零暴露烟火把进攻拖进最后 25 秒",
    "players": "单排稳分首选（不拼开局枪法，纯道具拖死对手）",
    "timing": "经济偏紧或对手喜欢快提 A1 / Rush B 时（1:55–0:35）",
    "callout": "「对面喜欢快打！警家封 A1、超市远程补 A2、B 包直接烧二楼再补超市窗烟，全部别白给拖到最后 30 秒！」",
    "summary": "利用全图零暴露纯静态补烟火（警家 A1 坡烟、超市外远程 A2 楼烟、超市窗 B 二楼烟、B 包烧二楼火），让对手无论打 A1、A2 还是 Rush B 都必须反复等烟等火，直到时间耗尽被迫盲冲撞进交叉火力。",
    "roles": [
      {
        "badge": "1",
        "name": "A 区拖延位",
        "task": "警家纯左键封 A1 坡烟，烟散前后用跳台反清 A1 闪 + Jungle 俄罗斯方块雷消耗，绝不在包点干架。"
      },
      {
        "badge": "2",
        "name": "超市/VIP 远程支援位",
        "task": "开局或中期在超市外原地跳投远程补 A2 楼烟帮 A 区，或超市窗纯左键补 B 二楼烟帮 B 区。"
      },
      {
        "badge": "3",
        "name": "B 包防 Rush 位",
        "task": "开局 B 包木箱角纯左键烧 B 二楼防 Rush 火，火灭衔接 2 号位超市窗 B 二楼烟，单人把 B 二楼锁死 25 秒。"
      },
      {
        "badge": "4",
        "name": "拱门保命防下包位",
        "task": "卡拱门上段保留防下包火与炸默认雷，只要包点拖进残局立刻断包。"
      }
    ],
    "steps": [
      "【1:50 双边开局锁口】1 号位警家封 A1 坡烟，3 号位 B 包烧 B 二楼防 Rush 火，第一时间扼杀快打。",
      "【1:38 远程补烟衔接】听到 B 二楼脚步继续由 2 号位在超市窗纯左键补 B 二楼烟；若听 A2 动静则超市外远程跳投补 A2 楼烟。",
      "【1:10 反清消耗】烟雾快散时 1 号位在跳台给纯左键反清 A1 闪或 Jungle 炸俄罗斯方块雷，逼退 T 再次停步。",
      "【0:35 断包收尾】时间所剩无几 T 被迫硬冲下包时，4 号位拱门火雷齐发打断默认下包锁定胜局。"
    ],
    "fallback": "若对手发现两翼都被封死改 4 人强穿中路：4 号位与 2 号位立刻退回拱门上段和超市门打双架交叉，绝不在空旷中路单挑。",
    "utilities": [
      "mirage-ct-a-ramp-smoke",
      "mirage-ct-a-palace-smoke",
      "mirage-ct-molly-bapts",
      "mirage-ct-smoke-bapts",
      "mirage-ct-smoke-bapts-trash",
      "mirage-flash-ramp-jungle-ct",
      "mirage-ct-flash-tetris-underbalc",
      "mirage-ct-he-tetris-jungle",
      "mirage-ct-smoke-catwalk-bshort",
      "mirage-ct-molly-tetris-triple"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              315,
              715
            ],
            [
              445,
              755
            ]
          ],
          "color": "ct",
          "label": "警家封A1"
        },
        {
          "pts": [
            [
              275,
              435
            ],
            [
              275,
              385
            ]
          ],
          "color": "ct2",
          "label": "超市补A2/B二楼烟"
        },
        {
          "pts": [
            [
              235,
              310
            ],
            [
              215,
              295
            ]
          ],
          "color": "ct2",
          "label": "B包烧二楼"
        }
      ],
      "utils": [
        {
          "x": 665,
          "y": 735,
          "type": "smoke",
          "label": "A1坡烟"
        },
        {
          "x": 665,
          "y": 798,
          "type": "smoke",
          "label": "远程A2烟"
        },
        {
          "x": 265,
          "y": 200,
          "type": "smoke",
          "label": "B二楼烟+火"
        },
        {
          "x": 635,
          "y": 735,
          "type": "he",
          "label": "炸方块雷"
        }
      ],
      "markers": [
        {
          "x": 425,
          "y": 765,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 285,
          "y": 430,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 235,
          "y": 315,
          "side": "ct",
          "text": "3"
        },
        {
          "x": 495,
          "y": 585,
          "side": "ct",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Mirage CT B 二楼烟火与 A 补烟",
        "url": "https://csnades.gg/mirage"
      }
    ],
    "adaptationNote": "整合超市窗 B 二楼烟与 B 包防 Rush 火，实现 A1 / A2 / B 二楼三线零暴露锁口拖延。"
  },
  {
    "id": "mir-tac-ct-unc-mid-crunch",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "B 小反清闪 + VIP 窗闪双线强反中路",
    "subtitle": "重拳惩罚 T 每把慢控中路 · 双闪交替白光中路箱与下水道直接拿满中控",
    "players": "双排或三人中路反抢（拱门 + VIP + B 小）",
    "timing": "对手连续 2 把中路慢摸无防闪架枪时（1:50–1:32）",
    "callout": "「对面每把都慢慢控中路！B 小木箱和 VIP 先后给反清中路闪，我从拱门直接大拉把中路和下水道全清了！」",
    "summary": "当 T 习惯慢悠悠扔中路烟、在箱后切道具时，CT 主动发动中路反抢：由 B 小木箱后纯左键扔反清中路闪（或 VIP 窗内蹲投反中闪），拱门步枪同步大拉清掉中路近点与下水道口，直接拿满半张图信息。",
    "roles": [
      {
        "badge": "1",
        "name": "拱门突击手",
        "task": "贴拱门上段准备，B 小反清闪爆瞬间大拉中路清箱后与下水道口，拿完信息退回拱门或烧下水道火。"
      },
      {
        "badge": "2",
        "name": "B 小反清闪辅助",
        "task": "站 B 小木箱右侧纯左键扔高爆反清中路闪，紧接着同步探出 B 小帮 1 号位形成交叉火力。"
      },
      {
        "badge": "3",
        "name": "VIP 二次闪/架枪",
        "task": "若第 1 闪后 T 仍想反打，立刻在 VIP 窗内补蹲下右键跳投反清中路闪并开镜收割。"
      }
    ],
    "steps": [
      "【1:48 确认无快烟】听清 T 没有开局秒落 VIP 快烟压死窗视野，1/2 号位分别在拱门与 B 小木箱就位。",
      "【1:44 第 1 闪】2 号位在 B 小木箱后纯左键扔反清中路闪，高爆瞬间全白中路货车与下水道口。",
      "【1:42 拱门 + B 小双拉】1 号位与 2 号位同步大拉中路收割全白敌人，若下水有逃兵立刻补 Jungle 烧下水道火。",
      "【1:32 信息变现】确认中路与下水道清空后，留 1 人看中，其余队友立刻收缩重防 A1 或 B 二楼。"
    ],
    "fallback": "若 B 小反清闪刚出手 T 已经扔了中路凹槽反闪并 3 人抱团架中：1/2 号位切忌强行出掩体对枪，立刻退回拱门与 B 小箱后保命。",
    "unconventional": {
      "trigger": "T 方连续 2 把由 1–2 人慢控中路且不在中路箱后提前躲反闪时，强反中路几乎必拿首杀。",
      "cancel": "开局 1:48 看到 VIP 快烟与中路烟同时落地且下水道传来多人踩步声，立刻取消前压改防守。",
      "counter": "T 方可能在匪家斜坡架大狙专抓拱门大拉；1 号位清完中路近点切勿追到匪家高台送狙。"
    },
    "utilities": [
      "mirage-ct-flash-mid-bshort",
      "mirage-flash-mid-window-ct",
      "mirage-ct-molly-underpass"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              495,
              565
            ],
            [
              515,
              485
            ],
            [
              575,
              455
            ]
          ],
          "color": "ct",
          "label": "拱门借闪大拉"
        },
        {
          "pts": [
            [
              425,
              355
            ],
            [
              465,
              425
            ]
          ],
          "color": "ct2",
          "label": "B小给闪交叉"
        },
        {
          "pts": [
            [
              395,
              485
            ],
            [
              445,
              485
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "VIP补闪架枪"
        }
      ],
      "utils": [
        {
          "x": 525,
          "y": 495,
          "type": "flash",
          "label": "B小反中闪"
        },
        {
          "x": 455,
          "y": 465,
          "type": "flash",
          "label": "VIP窗闪"
        },
        {
          "x": 465,
          "y": 415,
          "type": "molotov",
          "label": "烧下水火"
        }
      ],
      "markers": [
        {
          "x": 495,
          "y": 545,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 425,
          "y": 355,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 395,
          "y": 485,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Mirage CT B 小反清中路闪",
        "url": "https://csnades.gg/mirage/flashbangs/mid-from-b-short"
      }
    ],
    "adaptationNote": "围绕 B 小木箱纯左键反清中路闪与 VIP 窗闪打造双线反中节奏，充分放大拱门/VIP 的联动效率。"
  },
  {
    "id": "mir-tac-ct-unc-a1-tetris-punish",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "跳台反清 A1 闪 + Jungle 俄罗斯方块雷强吃 A1 坡",
    "subtitle": "专治 T 爱在 A1 坡慢集结抛烟 · 雷闪开路一波打穿 A1 拿半图信息",
    "players": "双排拱门/跳台 + A 包极强",
    "timing": "对手连续两把在 A1 坡慢集结准备打 A 爆弹时（1:48–1:25）",
    "callout": "「对面每把都蹲在 A1 坡集结扔烟！先给颗 Jungle 炸俄罗斯方块雷再接跳台反清闪，双人压穿 A1 坡！」",
    "summary": "当 T 习惯开局在 A1 坡外慢集结、切烟准备 A1 爆弹时，CT 两人直接发动 A1 反清：先由 Jungle 门角纯左键炸俄罗斯方块雷打残出点尖兵，紧接跳台侧纯左键反清 A1 闪双人压进 A1 坡，直接抓掉手里正捏着烟的 T。",
    "roles": [
      {
        "badge": "1",
        "name": "Jungle/跳台雷闪手",
        "task": "先在 Jungle 门角纯左键扔炸俄罗斯方块雷，随后贴跳台侧纯左键给反清 A1 闪帮队友压门。"
      },
      {
        "badge": "2",
        "name": "A1 近点突击位",
        "task": "提前贴紧三明治或俄罗斯方块后，吃跳台反清闪直接大拉进 A1 坡清人并看 A 厅。"
      },
      {
        "badge": "3",
        "name": "警家/A2 架枪保护",
        "task": "架住 A2 楼防止 T 趁 A1 交火下拉偷背身，一旦 A1 清空立刻语音调兵重防中路与 B 区。"
      }
    ],
    "steps": [
      "【1:46 听 A1 脚步】2 号位贴三明治听 A1 坡内切烟与脚步声，1 号位站 Jungle 门角备雷。",
      "【1:40 炸方块雷】听到 A1 有人露头探俄罗斯方块，1 号位纯左键直扔俄罗斯方块雷打掉半血。",
      "【1:37 跳台反清闪压坡】1 号位紧接贴跳台侧纯左键给反清 A1 闪，2 号位背闪瞬间大拉清穿 A1 坡内。",
      "【1:26 拿信息速撤】清空 A1 后绝不盲追匪家，留 1 人卡 A1 听回马枪，其余队员迅速补防中路与 B 点。"
    ],
    "fallback": "若刚准备炸雷就听见 A1 坡内连续飞出三颗 A 爆弹烟+灯罩闪：立刻取消前压，全员退回拱门与警家改用拱门默认火雷打拖延回防。",
    "unconventional": {
      "trigger": "T 方连续 2 回合在 A1 坡慢磨叽集结扔爆弹、不提前安排队友架反清闪时奇效显著。",
      "cancel": "一旦 T 开局直接灯罩闪快冲 A1 或 A2 楼已传来明显脚步声，立即取消前压稳守包点。",
      "counter": "T 方可能在 A1 坡内侧木箱后背闪专架反清；2 号位压进 A1 坡时先清右侧木箱死角，勿持刀直冲。"
    },
    "utilities": [
      "mirage-ct-he-tetris-jungle",
      "mirage-flash-ramp-jungle-ct",
      "mirage-ct-he-adefault-con"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              585,
              675
            ],
            [
              645,
              735
            ],
            [
              745,
              705
            ]
          ],
          "color": "ct",
          "label": "借雷闪压A1坡"
        },
        {
          "pts": [
            [
              485,
              625
            ],
            [
              545,
              655
            ]
          ],
          "color": "ct2",
          "label": "Jungle雷+跳台闪"
        }
      ],
      "utils": [
        {
          "x": 635,
          "y": 735,
          "type": "he",
          "label": "炸俄罗斯方块雷"
        },
        {
          "x": 655,
          "y": 745,
          "type": "flash",
          "label": "跳台反清A1闪"
        }
      ],
      "markers": [
        {
          "x": 515,
          "y": 645,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 605,
          "y": 705,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 455,
          "y": 785,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Mirage CT 炸俄罗斯方块雷",
        "url": "https://csnades.gg/mirage/hegrenades/tetris-from-jungle"
      }
    ],
    "adaptationNote": "将纯左键 Jungle 炸俄罗斯方块雷与跳台反清 A1 闪串联为反打连招。"
  },
  {
    "id": "mir-tac-t-pistol-a-ramp-palace",
    "side": "t",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局 A1+A2 双烟闪 4-1 夹 A",
    "subtitle": "3 半甲 + 1 双烟闪工具人 + 1 断后（$800）· 封跳台警家直接贴脸破 A",
    "players": "单排可呼 / 5 人提速最稳",
    "timing": "手枪局开局（$800，1:55–1:25）",
    "callout": "「手枪局 3 个半甲走 A1，1 个走 A2 同步出，我买跳台烟+警家烟+灯罩闪，两颗烟一落直接抱团平推 A 点！」",
    "summary": "荒漠迷城 T 方手枪局最经典的 A 点爆弹快攻。只需 1 名道具手用 $800 买齐屋顶跳台烟 + 警家 CT 烟 + A1 灯罩瞬爆闪，封掉迷城手枪局 CT 最难处理的两个远距点射点（跳台与票亭），3 名 A1 半甲配 1 名 A2 楼队友夹击包点，胜率极高。",
    "roles": [
      {
        "badge": "1",
        "name": "A1 一号破点（半甲）",
        "task": "买 $650 半甲，灯罩闪爆开瞬间第一身位冲出俄罗斯方块，直清三箱与火箱。"
      },
      {
        "badge": "2",
        "name": "A1 二号补枪（半甲）",
        "task": "买 $650 半甲，跟 1 号位拉大身位补枪，优先清理阳台下与默认箱后 CT。"
      },
      {
        "badge": "3",
        "name": "A2 楼侧翼夹击（半甲）",
        "task": "买 $650 半甲，静音走 A2 楼卡柱子，听见 A1 爆闪同步跳下阳台打背身/侧面。"
      },
      {
        "badge": "4",
        "name": "A1 双烟一闪工具人",
        "task": "买跳台烟（$300）+ 警家烟（$300）+ A1 灯罩闪（$200），屋顶纯左键封跳台、匪家/A1 封警家后补灯罩闪。"
      },
      {
        "badge": "5",
        "name": "中路/A1 断后包匪（P250+闪）",
        "task": "买 P250（$300）+ 闪（$200）带 C4，防 CT 拱门/中路前压抄后，确认安全后迅速带包下默认/三箱包。"
      }
    ],
    "steps": [
      "【买枪分工】1/2/3 号位买半甲（$650），4 号位双烟一闪（$800），5 号位 P250 + 闪（$500）带包。",
      "【1:49 双烟起手】4 号位站 T 屋顶纯左键扔跳台烟，再封警家票亭 CT 烟，3 号位同步静音潜至 A2 楼出口。",
      "【1:42 同步爆闪】两颗烟即将落地瞬间，4 号位补 A1 灯罩瞬爆闪，1/2 号位出 A1 冲三箱与阳台下，3 号位同步出 A2 楼交叉收割。",
      "【1:30 守包占位】5 号位安全下默认/火箱包，众人分散占领阳台下、A1 坡与 A2 楼形成多角度交叉，拒绝单个送人头。"
    ],
    "fallback": "若 CT 开局直接在 A1 坡封烟配高伤双雷反清：切勿顶烟白送，立刻保留 5 号位闪光，全队经匪家极速转打空虚的 B 二楼。",
    "utilities": [
      "mirage-a-stairs-troof-t",
      "mirage-a-ct-smoke-t",
      "mirage-flash-ramp-lamp-t",
      "mirage-t-flash-con-topmid"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              878,
              365
            ],
            [
              780,
              560
            ],
            [
              685,
              705
            ],
            [
              580,
              770
            ]
          ],
          "color": "t",
          "label": "A1半甲主攻"
        },
        {
          "pts": [
            [
              878,
              365
            ],
            [
              815,
              625
            ],
            [
              765,
              815
            ],
            [
              635,
              825
            ]
          ],
          "color": "t2",
          "label": "A2同步夹击"
        },
        {
          "pts": [
            [
              845,
              390
            ],
            [
              685,
              455
            ],
            [
              565,
              505
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "中路防绕后"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 551,
          "y": 635,
          "label": "跳台烟"
        },
        {
          "type": "smoke",
          "x": 445,
          "y": 788,
          "label": "警家烟"
        },
        {
          "type": "flash",
          "x": 645,
          "y": 725,
          "label": "灯罩闪"
        }
      ],
      "markers": [
        {
          "x": 685,
          "y": 678,
          "text": "1",
          "side": "t"
        },
        {
          "x": 738,
          "y": 735,
          "text": "2",
          "side": "t"
        },
        {
          "x": 748,
          "y": 830,
          "text": "3",
          "side": "t"
        },
        {
          "x": 615,
          "y": 828,
          "text": "4",
          "side": "t"
        },
        {
          "x": 565,
          "y": 498,
          "text": "5",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Mirage A 点基础烟闪组合",
        "url": "https://nades.ai/zh/mirage/sheets"
      }
    ],
    "adaptationNote": "迷城天梯手枪局最容易在 5 秒内喊齐的 4-1 夹 A 战术，1 个 $800 工具人就能配齐跳台烟 + 警家烟 + 灯罩闪。"
  },
  {
    "id": "mir-tac-ct-pistol-a-ramp-he-flash",
    "side": "ct",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局 2A-2中-1B 跳台雷闪反刷 A1",
    "subtitle": "1 钳子 + 3 半甲 + A 区烟雷闪（$800）· 稳吃 A1 快提兼顾中路",
    "players": "单排默认 / 双排 A 区极强",
    "timing": "手枪局开局（$800，1:55–1:15）",
    "callout": "「手枪局 2A-2中-1B，A1 听脚步直接交 Jungle 炸方块雷加跳台反清闪，VIP 和 B 小保中路交叉，B 区单人听二楼动静！」",
    "summary": "荒漠迷城 CT 手枪局兼顾防快 A 与控中路的均衡防守。A 区工具人买齐 A1 坡烟 + 炸俄罗斯方块雷 + 跳台反清闪，专治 T 手枪局抱团冲 A1；同时拱门与 VIP/B 小形成中路交叉，1 名工具人必带拆弹器保障手枪局回防。",
    "roles": [
      {
        "badge": "1",
        "name": "Jungle/跳台道具手（烟+雷+闪）",
        "task": "买 A1 烟（$300）+ HE（$300）+ 闪（$200），听 A1 脚步先砸炸方块雷，再补跳台反清闪助包点收割。"
      },
      {
        "badge": "2",
        "name": "A 包/阳台下主守（半甲）",
        "task": "买 $650 半甲，站三箱或阳台下依托掩体接 1 号位雷闪刷屏，打完一轮立刻换位。"
      },
      {
        "badge": "3",
        "name": "拱门轮换位（钳子+闪）",
        "task": "买拆弹器（$400）+ 闪（$200），开局帮架中路与 A1 侧面，保证全队必有钳子。"
      },
      {
        "badge": "4",
        "name": "VIP/B 小控中位（半甲）",
        "task": "买 $650 半甲，盯中路与猫道信息，确认打 B 时 2 秒极速从 B 小补防，确认打 A 则经拱门夹击。"
      },
      {
        "badge": "5",
        "name": "B 区单防信息位（半甲）",
        "task": "买 $650 半甲，站白车/包点保命拿二楼信息，遇快 Rush 先拖时间等 B 小 4 号位补枪。"
      }
    ],
    "steps": [
      "【买枪分工】2/4/5 号位买半甲（$650），3 号位拆弹器 + 闪（$600），1 号位烟 + 手雷 + 闪（$800）。",
      "【1:50 A1 听声反制】开局 1 号位卡跳台/Jungle，听见 A1 脚步立刻补警家/A1 烟或顺手纯左键扔炸俄罗斯方块雷砸残前排。",
      "【1:42 反清联动】2 号位躲在三箱/阳台下等 1 号位跳台纯左键反清 A1 闪爆开瞬间拉出收割，3 号位在拱门防夹 A。",
      "【1:20 快速转点】若 B 二楼起爆 Rush B，4 号位立刻从 B 小交叉补枪，3 号位带钳子经超市同步回防。"
    ],
    "fallback": "若 T 开局直接双烟封住跳台与警家并强冲 A 点：1/2 号位绝不混烟白送，立刻全员保命退警家与拱门，等 4/5 号位汇合打 5v5 抱团回防。",
    "utilities": [
      "mirage-ct-a-ramp-smoke",
      "mirage-ct-he-tetris-jungle",
      "mirage-flash-ramp-jungle-ct",
      "mirage-ct-flash-tetris-underbalc"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              315,
              718
            ],
            [
              450,
              710
            ],
            [
              555,
              675
            ]
          ],
          "color": "ct",
          "label": "跳台雷闪防A"
        },
        {
          "pts": [
            [
              315,
              718
            ],
            [
              405,
              590
            ],
            [
              430,
              480
            ]
          ],
          "color": "ct2",
          "label": "拱门/VIP控中"
        },
        {
          "pts": [
            [
              315,
              718
            ],
            [
              275,
              505
            ],
            [
              248,
              315
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "B单防保命"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 682,
          "y": 735,
          "label": "A1烟"
        },
        {
          "type": "he",
          "x": 618,
          "y": 792,
          "label": "方块雷"
        },
        {
          "type": "flash",
          "x": 640,
          "y": 668,
          "label": "跳台闪"
        }
      ],
      "markers": [
        {
          "x": 552,
          "y": 658,
          "text": "1",
          "side": "ct"
        },
        {
          "x": 568,
          "y": 842,
          "text": "2",
          "side": "ct"
        },
        {
          "x": 482,
          "y": 618,
          "text": "3",
          "side": "ct"
        },
        {
          "x": 425,
          "y": 472,
          "text": "4",
          "side": "ct"
        },
        {
          "x": 245,
          "y": 300,
          "text": "5",
          "side": "ct"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Mirage CT A1 防守与反清道具",
        "url": "https://nades.ai/zh/mirage/sheets"
      }
    ],
    "adaptationNote": "迷城 CT 手枪局 2-2-1 黄金防守配置，纯左键炸方块雷 + 跳台反清闪让 T 的 A1 手枪提速寸步难行。"
  }
];

const MIRAGE_PLAYSTYLES = [
  {
    "id": "mir-play-t-std-underpass",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 下水道（中路）",
    "zone": "下水道",
    "title": "T 下水道开局标准控图（中路/VIP 烟 + 下水炸拱门雷）",
    "choice": "好身位直接扔 VIP 快烟，身位差则先用匪家固定中路烟安全过中，再在货车补 VIP 烟进下水道；进洞后架住拱门楼梯，视敌情用原地跳投下水炸拱门雷消耗拱门 CT。",
    "info": "听 VIP 有没有开镜拉栓、B 小有没有踩木箱脚步、拱门是否交出烧下水道火，据此向全队报清 CT 中路兵力。",
    "risk": "进下水道前最容易被 VIP 大狙抽死，或进了下水道光顾着看拱门却被 B 小跳下来偷背身。",
    "retreat": "听到拱门烧下水道火立刻退回下水道底墙角等火灭，切忌踩火硬出或无闪干拉拱门楼梯。",
    "utilities": [
      "mirage-window",
      "mirage-top-mid-regular-t",
      "mirage-vip-cart-regular-t",
      "mirage-t-he-jungle-underpass"
    ],
    "sourceNote": "迷城 T 方下水道（中路）核心控图打法。",
    "sources": [
      {
        "label": "csnades.gg Mirage 下水道炸拱门雷",
        "url": "https://csnades.gg/mirage/hegrenades/jungle-from-underpass"
      }
    ]
  },
  {
    "id": "mir-play-t-std-mid-cubby",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 中路",
    "zone": "中路",
    "title": "T 中路箱后自助控图（凹槽高爆闪 + 匪家拱门烟）",
    "choice": "贴进中路凹槽后不要干拉 B 小：先扔一颗纯左键凹槽高爆自助闪白掉 B 小与拱门，或者开局补一颗匪家拱门烟切断拱门视野，借烟安全抢占 B 小压制 B 点。",
    "info": "看 CT 在中路交了 VIP 窗闪还是 B 小反清闪——连交两颗闪说明 CT 至少 2 人重中，立刻喊边路队友提速。",
    "risk": "凹槽里站太久极容易被 CT VIP 窗反清闪白到后被拱门+B 小两面交叉秒杀。",
    "retreat": "吃闪瞬间立刻往匪家方向滑步退回中路箱后，切忌往前瞎跑暴露在 B 小枪线下。",
    "utilities": [
      "mirage-flash-top-mid-cubby-t",
      "mirage-connector-tspawn-t",
      "mirage-top-mid"
    ],
    "sourceNote": "迷城 T 中路单人控图核心，全部纯静态无跑跳。",
    "sources": [
      {
        "label": "nades.ai Mirage 中路凹槽自助闪（2,202×）",
        "url": "https://nades.ai/zh/mirage"
      }
    ]
  },
  {
    "id": "mir-play-t-std-a-exec",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · A区",
    "zone": "A区",
    "title": "T A1 一人三烟爆弹 + 灯罩自助闪破 A",
    "choice": "单排打 A 最怕缺烟：直接站 A1 木门角用「A1 坡一点 3 爆」包办跳台/拱门/警家三烟，随后自己贴墙纯左键扔 A1 灯罩瞬爆闪拉出清俄罗斯方块与包点，或补清三明治/跳台火。",
    "info": "出 A1 前先停 2 秒防 CT 警家 A1 坡烟与 Jungle 炸俄罗斯方块雷，烟快散或雷炸完再交爆弹。",
    "risk": "没清三明治直接大步冲包点极容易被三明治阴人一波刷屏。",
    "retreat": "灯罩闪爆出发现前排被跳台反清打掉，先退回 A1 坡内掩体等补枪，切忌单人裸跳俄罗斯方块。",
    "utilities": [
      "mirage-a-ramp-3exec-t",
      "mirage-flash-ramp-lamp-t",
      "mirage-molly-sandwich-troof-t",
      "mirage-molly-stairs-ramp-t"
    ],
    "sourceNote": "围绕本站「A1 坡一点 3 爆」+ 1,925× 职业高频 A1 灯罩闪构建。",
    "sources": [
      {
        "label": "nades.ai Mirage A1 坡灯罩闪与清点火",
        "url": "https://nades.ai/zh/mirage"
      }
    ]
  },
  {
    "id": "mir-play-t-std-b-exec",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · B区",
    "zone": "B区",
    "title": "T B 后巷一点 3 爆 + B 二楼蹲投闪破 B",
    "choice": "先在 B 二楼骗 6 秒防 Rush 火与超市补烟，退回 B 后巷用「一点 3 爆」封齐超市窗/超市门/B 小，再回二楼窗前蹲下左键扔不白队友瞬爆闪一举跳窗清白车与包点。",
    "info": "听二楼起火声和超市补烟声：如果 CT 把火和烟全交完，说明他手里空空如也，等火灭烟散立刻二次提速必拿 B。",
    "risk": "开局闷头踩火硬冲 B 二楼会被白车与超市交叉瞬间团灭。",
    "retreat": "若跳窗瞬间吃满闪或队友全卡死在窗口，切忌强跳送头，退回二楼后段转中路或保枪。",
    "utilities": [
      "mirage-b-backalley-3exec-t",
      "mirage-flash-bsite-apps-t",
      "mirage-b-market-window-t",
      "mirage-t-molly-market-bdefault"
    ],
    "sourceNote": "迷城单排打 B 最高胜率纯静态爆弹套装。",
    "sources": [
      {
        "label": "nades.ai Mirage B 二楼蹲投闪（5.3%）",
        "url": "https://nades.ai/zh/mirage"
      }
    ]
  },
  {
    "id": "mir-play-t-unc-underpass-lurk",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · 下水道（中路）",
    "zone": "下水道",
    "title": "T 下水道静音断回防（队友打 A/B 时的背身收割）",
    "choice": "队友在 A1 或 B 二楼准备总攻时，你单人静步潜伏在下水道楼梯下方不开枪、不交雷；等包点交火 3 秒后静步摸出拱门或 B 小，专门偷掉往回跑的 VIP 狙与中路协防背身。",
    "info": "听到 VIP 窗跳下或拱门急促脚步往 A/B 跑就是最佳摸出时机。",
    "risk": "队友还没动手前就在下水道乱动脚步，极易吃到 CT 拱门烧下水道火白掉半血暴露意图。",
    "retreat": "偷掉 1 名回防 CT 后立刻占住拱门/VIP 口卡死后续路线，绝不贪冲警家送残局。",
    "unconventional": {
      "trigger": "发现对手 CT VIP 或 B 小一听边路爆弹就秒切刀直线回防时，下水道静音单摸收益极高。",
      "cancel": "一旦听到拱门一直有静步架下水或被烧下水道火逼退，立刻改正面补雷同步夹击。",
      "counter": "谨慎的拱门步枪会晚 4 秒回防专架下水道；摸上拱门楼梯时全程预瞄拱门拐角，切忌跑动暴露声音。"
    },
    "utilities": [
      "mirage-t-he-jungle-underpass",
      "mirage-vip-cart-regular-t"
    ],
    "sourceNote": "迷城 T 方下水道单摸变招，核心在「先听队友声音，后上楼梯」。",
    "sources": [
      {
        "label": "bo3.gg Mirage T 下水道单摸思路",
        "url": "https://bo3.gg/games/cs2/maps/mirage"
      }
    ]
  },
  {
    "id": "mir-play-t-unc-roof-fast-a",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · A区",
    "zone": "A区",
    "title": "T 屋顶免跳投跳台烟 + 三明治火快打 A（防 CT 前压）",
    "choice": "不走常规 A1 坡排队扔烟，直接上 T 屋顶用纯左键跳台烟 + 拱门跳投烟 + 屋顶清三明治火快速切开 A 点视野，配合队友灯罩闪打 CT 立足未稳。",
    "info": "上屋顶前先确认中路未被 CT 压穿，听 A1 坡内有无 CT 前压脚步。",
    "risk": "站 T 屋顶扔道具时容易被压出 A1 的 CT 摸到屁股，必须有队友在 A1 口架前压。",
    "retreat": "听到 A1 近点交火立刻切枪帮队友补枪，绝不死捏手里的烟被白切。",
    "unconventional": {
      "trigger": "CT 连续用 A1 坡烟拖住你们 A1 排队扔烟节奏时，改从屋顶起烟直接无视 A1 烟雾。",
      "cancel": "若中路被 CT 强反压穿，切勿再爬屋顶暴露给中路箱后。",
      "counter": "CT 可能从跳台反清 A1 闪白掉出坡队友；屋顶扔完烟火立刻跳下跟进补枪。"
    },
    "utilities": [
      "mirage-a-stairs-troof-t",
      "mirage-a-jungle-smoke-t",
      "mirage-molly-sandwich-troof-t",
      "mirage-flash-ramp-lamp-t"
    ],
    "sourceNote": "围绕本站免跳投纯左键屋顶跳台烟与清三明治火打造。",
    "sources": [
      {
        "label": "nades.ai Mirage 屋顶免跳投跳台烟（459×）",
        "url": "https://nades.ai/zh/mirage"
      }
    ]
  },
  {
    "id": "mir-play-ct-std-connector",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · 拱门",
    "zone": "拱门",
    "title": "CT 拱门步枪标准全能守法（烧下水火 + 炸默认/方块雷）",
    "choice": "开局先在拱门上段兼顾中路与下水道：听到下水道脚步直接退 Jungle 纯左键烧下水道火；T 打 A 时退拱门上段/Jungle 用纯左键炸俄罗斯方块雷、默认防下包火与炸 A 默认雷连续拖延消耗。",
    "info": "听清下水道踩水声、中路凹槽闪声以及 A1 爆弹烟起手数，把「中路还是打 A」第一时间报给 VIP 和 B 区。",
    "risk": "站在拱门下段低头看下水道最容易被中路箱后拉出来直接一发爆头，或吃下水炸拱门雷掉大血。",
    "retreat": "中路被 VIP 烟+拱门烟双封且下水推进时，绝不硬站拱门楼梯，立刻退回跳台或 Jungle 与 A 包形成交叉。",
    "utilities": [
      "mirage-ct-molly-underpass",
      "mirage-molly-adefault-con-ct",
      "mirage-ct-he-adefault-con",
      "mirage-ct-he-tetris-jungle"
    ],
    "sourceNote": "迷城 CT 步枪拱门标准打法，四颗核心道具全为原地左键零暴露投法。",
    "sources": [
      {
        "label": "csnades.gg Mirage 拱门雷火道具",
        "url": "https://csnades.gg/mirage"
      }
    ]
  },
  {
    "id": "mir-play-ct-std-vip-awp",
    "side": "ct",
    "style": "standard",
    "role": "CT 狙击 · VIP",
    "zone": "VIP",
    "title": "CT VIP 大狙开局控中与窗内反清闪轮换",
    "choice": "开局 VIP 右沿快架中路一枪（开完枪立刻缩掩体不贪第二枪）；T 封 VIP 烟后不盲穿，直接窗内蹲下右键跳投反清中路闪掩护拱门/B 小队友，随后灵动转去超市窗或 A 票亭打二次首杀。",
    "info": "开局 5 秒内看清 T 过中路人数、是否秒封 VIP 快烟以及是否有人跳进下水道。",
    "risk": "大狙在 VIP 贪架第二枪最容易被匪家狙反抽或被中路凹槽闪白掉送出 $4750。",
    "retreat": "一旦 VIP 烟落地且听到 B 小/下水推进脚步，立刻撤出 VIP 跳进超市或退 Jungle，绝不留在烟后挨穿。",
    "utilities": [
      "mirage-flash-mid-window-ct",
      "mirage-ct-flash-mid-bshort",
      "mirage-ct-a-palace-smoke"
    ],
    "sourceNote": "迷城 CT 狙击 VIP 标准打法，强调一枪即换位与窗内不露身位反闪。",
    "sources": [
      {
        "label": "nades.ai Mirage VIP 窗反清中路闪（404×）",
        "url": "https://nades.ai/zh/mirage"
      }
    ]
  },
  {
    "id": "mir-play-ct-std-a-anchor",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · A区",
    "zone": "A区",
    "title": "CT A 区稳守（警家 A1 烟 + 跳台反清 A1 闪）",
    "choice": "开局警家纯左键封 A1 坡烟拖慢节奏，随后在三箱、票亭、跳台之间轮换站位；听到 A1 集结脚步用跳台侧纯左键反清 A1 闪打乱推进，或退回票亭保命等拱门/超市队友回防。",
    "info": "盯紧 A1 天空飞出的烟雾颗数——1 颗可能是试探，连飞 3 颗（跳台+拱门+警家）立刻大喊全队回防 A。",
    "risk": "死蹲三明治或火箱极容易吃 T 屋顶三明治火被迫狼狈跑出送头。",
    "retreat": "看到 A1 三烟齐落且自己孤身在包点，绝不混烟硬拼 1 打 4，退警家票亭后配合拱门默认火雷一起打回防。",
    "utilities": [
      "mirage-ct-a-ramp-smoke",
      "mirage-flash-ramp-jungle-ct",
      "mirage-ct-a-palace-smoke",
      "mirage-ct-molly-tetris-triple"
    ],
    "sourceNote": "迷城 A 主守稳健守法，全部纯左键/原地跳投。",
    "sources": [
      {
        "label": "nades.ai Mirage 警家 A1 坡烟与跳台闪",
        "url": "https://nades.ai/zh/mirage"
      }
    ]
  },
  {
    "id": "mir-play-ct-std-b-anchor",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · B区",
    "zone": "B区",
    "title": "CT B 区主守防 Rush（B 包烧二楼火 + 超市窗补二楼烟）",
    "choice": "开局在 B 包木箱角纯左键烧 B 二楼防 Rush 火，火快灭时退至超市窗内纯左键补封 B 二楼烟；在白车、长椅、包点柱与超市之间轮换站位，拖出 15 秒以上就稳赢。",
    "info": "分辨「干冲 B 二楼」与「B 小夹 B」——若二楼静默但 B 小队友报中路封拱门烟，立刻拉进包点架 B 小防背身。",
    "risk": "站在白车顶明架最容易吃 B 二楼蹲投瞬爆闪全白被秒，把整个 B 点拱手送人。",
    "retreat": "若后巷 3 烟落地把超市窗、超市门和 B 小全封死且己方仅 1 人，果断退进超市等 4 名队友齐装打 5v5 回防。",
    "utilities": [
      "mirage-ct-molly-bapts",
      "mirage-ct-smoke-bapts",
      "mirage-ct-flash-mid-bshort",
      "mirage-ct-smoke-catwalk-bshort"
    ],
    "sourceNote": "整合两颗纯左键 B 二楼防 Rush 火与超市窗补烟。",
    "sources": [
      {
        "label": "csnades.gg Mirage CT B 二楼火与烟",
        "url": "https://csnades.gg/mirage"
      }
    ]
  },
  {
    "id": "mir-play-ct-unc-con-mid-aggro",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 步枪 · 拱门",
    "zone": "拱门",
    "title": "CT 拱门吃 B 小 / VIP 反清闪主动前压中路抓人",
    "choice": "和 B 小或 VIP 队友打一声招呼，吃一颗 B 小木箱反清中路闪（或 VIP 窗闪）直接大拉出拱门清中路货车与下水道口，专抓慢摸拿烟的 T。",
    "info": "确认 T 连续两把开局不抢 VIP 快烟、喜欢慢步控中路时果断出击。",
    "risk": "若中路已有 T 提前躲好反闪或匪家斜坡架大狙，大身位追出过远会被一枪带走。",
    "retreat": "清完中路货车和下水口立刻缩回拱门，拿完首杀或确认空点直接转化为重防边路。",
    "unconventional": {
      "trigger": "T 方连续慢控中路且很少在中路箱后留人架反闪时发动。",
      "cancel": "开局 1:48 见到 VIP 快烟落地或下水道已起交火立刻取消。",
      "counter": "T 可能在匪家斜坡架狙；拉出拱门只清中路近点与下水口，绝不露给匪家斜坡。"
    },
    "utilities": [
      "mirage-ct-flash-mid-bshort",
      "mirage-flash-mid-window-ct",
      "mirage-ct-molly-underpass"
    ],
    "sourceNote": "迷城 CT 拱门步枪主动反清打法，抢回迷城中路控制权。",
    "sources": [
      {
        "label": "csnades.gg Mirage B 小反清中路闪",
        "url": "https://csnades.gg/mirage/flashbangs/mid-from-b-short"
      }
    ]
  },
  {
    "id": "mir-play-ct-unc-vip-market-awp",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 狙击 · VIP",
    "zone": "VIP",
    "title": "CT VIP 放中路偷转超市窗 / 远程封 A2 钓鱼狙",
    "choice": "当 T 每把秒扔 VIP 快烟+下水雷针对你时，直接开局不站 VIP：先在超市外远程跳投补一颗 A2 楼烟帮 A 区，自己躲进超市窗或 B 小错位架枪，专抽 T 以为 VIP 没人放心冲 B 小/二楼的首杀。",
    "info": "看中路没开枪但 T 照常交完 VIP 烟和凹槽闪——说明 T 已经白交两颗关键道具。",
    "risk": "放掉 VIP 后必须提前语音通知拱门队友「我不在 VIP、我去超市/B 小」，防止拱门被中路白打侧身。",
    "retreat": "超市窗抽完一枪立刻换位退超市门后，绝不站在窗口硬吃 B 二楼 3 烟或穿烟。",
    "unconventional": {
      "trigger": "对手每把开局精准秒封 VIP 快烟导致你大狙在窗内毫无作为时主动换节奏。",
      "cancel": "拱门队友经济极差无烟火且无人帮看中路时，仍需先在 VIP 拿一眼信息再撤。",
      "counter": "T 方走 B 小推进时会习惯预瞄超市窗；尽量错位架 B 小拱门边缘，拿完一枪即撤。"
    },
    "utilities": [
      "mirage-ct-a-palace-smoke",
      "mirage-ct-smoke-bapts",
      "mirage-flash-mid-window-ct"
    ],
    "sourceNote": "迷城 CT VIP 狙击变招，破解对手开局秒封 VIP 的针对。",
    "sources": [
      {
        "label": "bo3.gg Mirage CT 狙击换位思路",
        "url": "https://bo3.gg/games/cs2/maps/mirage"
      }
    ]
  }
];

const MIRAGE_QUIZZES = [
  {
    "id": "mir-quiz-std-1",
    "side": "t",
    "style": "standard",
    "mode": "单排",
    "title": "想进下水道控中路，但开局没人封 VIP 烟且中路传出大狙声",
    "meta": [
      "1:48",
      "5v5 长枪局",
      "你的位置：匪家中路口",
      "手里：AK + 1 烟 + 1 雷 + 1 闪"
    ],
    "scenario": "你想按习惯进下水道控中路，但队友没人会 VIP 快烟，你刚探中路就听见 CT VIP 大狙空响一枪。你手里有 1 烟 1 雷 1 闪，两个路人在 A1 坡外、两个在 B 后巷。",
    "cue": "已知信息：CT VIP 确定有大狙死架中路，你手里正好有一颗烟。",
    "options": [
      {
        "key": "A",
        "text": "直接大脚步冲出中路跳进下水道，赌 VIP 大狙第二枪打不中",
        "verdict": "high-risk",
        "verdictLabel": "高风险陷阱",
        "analysis": "明知 VIP 有大狙还无烟裸过中路，九成直接白给首杀，连手里的下水炸拱门雷和闪一并送掉。"
      },
      {
        "key": "B",
        "text": "先在匪家安全位用纯左键固定中路烟（或进货车补 VIP 烟）彻底遮死 VIP 视野，再安全滑进下水道配合凹槽闪与下水炸拱门雷推进",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "单排最稳控中处理！匪家固定中路烟零暴露且不挑出生位，封完 VIP 大狙立刻瞎眼，你 0 风险安全进下水道继续掌控中路。"
      },
      {
        "key": "C",
        "text": "直接放弃中路，跑去 A1 坡外跟着路人干拉俄罗斯方块",
        "verdict": "situational",
        "verdictLabel": "浪费控中机会",
        "analysis": "虽然保住命，但白白把中路让给 CT 大狙，CT 轻松掌握你们全队动向并提前重防 A1。"
      }
    ],
    "takeaway": "迷城单排打下水道牢记：没人扔 VIP 快烟就自己用「匪家固定中路烟」，零暴露废掉对面大狙再进洞。",
    "utilities": [
      "mirage-top-mid-regular-t",
      "mirage-vip-cart-regular-t",
      "mirage-t-he-jungle-underpass"
    ]
  },
  {
    "id": "mir-quiz-std-2",
    "side": "t",
    "style": "standard",
    "mode": "双排",
    "title": "你在下水道听到拱门烧下水道火 + B 小飞出反清闪，1:10 怎么决策？",
    "meta": [
      "1:10",
      "5v5 长枪局",
      "你的位置：下水道",
      "双排队友带包在 A1 坡外（有 3 烟）"
    ],
    "scenario": "你和路人控中路时，拱门立刻交出烧下水道火，同时 B 小木箱飞出一颗反清中路闪且 VIP 也有狙声。你的双排队友带着包在 A1 坡外，手里准备好了 A1 一点 3 爆。",
    "cue": "已知信息：CT 在中路投入了 VIP + 拱门 + B 小至少 2–3 人与大量反清道具，A 包与 B 包必然有一侧极度空虚。",
    "options": [
      {
        "key": "A",
        "text": "硬顶着下水道火冲上拱门楼梯跟拱门和 B 小拼枪",
        "verdict": "high-risk",
        "verdictLabel": "以短击长",
        "analysis": "对面中路重兵且手握火焰和反清闪，硬撞拱门楼梯几乎必死，白白送出人数优势。"
      },
      {
        "key": "B",
        "text": "退回下水道底安全保命，立刻报「中路重防 3 人！」，喊双排队友直接在 A1 扔「一点 3 爆」+ 灯罩闪提速打 A，你火灭后摸拱门断回防",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "教科书信息转化！CT 中路投入 3 人说明 A 包最多 1 人守点，A1 一点 3 爆直接把拱门和跳台全隔绝，你留在下水道火灭后正好卡死拱门回防背身！"
      },
      {
        "key": "C",
        "text": "立刻大脚步跑回匪家绕去 B 后巷慢慢重新组织",
        "verdict": "situational",
        "verdictLabel": "节奏太慢",
        "analysis": "绕回 B 后巷耗时 18 秒以上，反而给中路 CT 足够时间回防重整阵型，错过最佳多打少窗口。"
      }
    ],
    "takeaway": "迷城下水道的最大价值不只是「杀穿拱门」，更是「吸走 CT 中路重道具后，瞬间让 A1/B2 队友打空点」。",
    "utilities": [
      "mirage-a-ramp-3exec-t",
      "mirage-flash-ramp-lamp-t",
      "mirage-t-he-jungle-underpass"
    ]
  },
  {
    "id": "mir-quiz-std-3",
    "side": "ct",
    "style": "standard",
    "mode": "单排",
    "title": "你在拱门守中，突然天空飞来 A1 三颗爆弹烟 + 灯罩闪，怎么打价值最大？",
    "meta": [
      "1:16",
      "5v5 长枪局",
      "你的位置：拱门上段",
      "手里：M4 + 1 火 + 1 雷"
    ],
    "scenario": "你作为 CT 拱门步枪刚确认中路无人，突然头顶飞出跳台、拱门、警家三颗标准 A 爆弹烟，A 包主守喊「A1 大部队出来了！」。你人就在拱门上段楼梯角，手里有燃烧弹和手雷。",
    "cue": "已知信息：拱门口已被封烟，A 包主守正在被强压，对手 4 秒内极可能冲默认箱下包。",
    "options": [
      {
        "key": "A",
        "text": "立刻直接混拱门烟冲进包点 1 打 4 帮 A 主守对枪",
        "verdict": "high-risk",
        "verdictLabel": "混烟白给",
        "analysis": "T 进点后至少 2 把枪架死拱门烟边，混烟硬冲几乎瞬间融化，手里的火和雷全白给。"
      },
      {
        "key": "B",
        "text": "站在拱门上段安全位先用纯左键烧 A 默认防下包火，听到下包/进点再补纯左键拱门炸默认雷，拖出 8 秒等 VIP 与 B 区队友赶到警家/拱门同步回防",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "拱门步枪满分处理！两颗纯左键道具零暴露直接把默认箱烧炸成禁区，不仅大概率打残/击杀包匪，更拖出宝贵回防时间让 4–5 名队友齐装同步清点。"
      },
      {
        "key": "C",
        "text": "直接掉头经 VIP 绕去 B 二楼和匪家打超级大绕后",
        "verdict": "situational",
        "verdictLabel": "绕后太慢",
        "analysis": "绕匪家超过 20 秒，等你绕到时队友早死光、C4 都快炸了，浪费手里最致命的拱门断包火雷。"
      }
    ],
    "takeaway": "迷城 CT 拱门手里留有「拱门防下包火 + 炸 A 默认雷」时，烟落绝不混烟送命——站在拱门上段用火雷断包拖时间就是最高贡献。",
    "utilities": [
      "mirage-molly-adefault-con-ct",
      "mirage-ct-he-adefault-con",
      "mirage-ct-he-tetris-jungle"
    ]
  },
  {
    "id": "mir-quiz-std-4",
    "side": "ct",
    "style": "standard",
    "mode": "双排",
    "title": "你在 VIP 拿大狙，1:48 秒吃 VIP 快烟 + 中路烟，B 小双排队友满血有闪",
    "meta": [
      "1:48",
      "5v5 长枪局",
      "你的位置：VIP 窗内（AWP + 1 闪）",
      "双排队友在 B 小木箱后"
    ],
    "scenario": "开局刚架到 VIP 窗口，对面秒落一颗完美的 VIP 快烟把窗口糊死，紧接着中路近点也落了烟，你听到至少 2 个人正往中路货车与下水道跑。",
    "cue": "已知信息：VIP 烟已落，你在窗内无法直架，但手里有 VIP 窗内蹲投反清中路闪，双排队友就在 B 小木箱后。",
    "options": [
      {
        "key": "A",
        "text": "拿着大狙蹲在 VIP 烟里对着中路瞎穿三枪赌运气",
        "verdict": "high-risk",
        "verdictLabel": "暴露白给",
        "analysis": "穿烟开枪立刻暴露你在窗口且是大狙，T 马上预瞄穿回或从下水摸上拱门把你包死。"
      },
      {
        "key": "B",
        "text": "立刻退窗口掩体用蹲下右键跳投扔出 VIP 反清中路闪，让 B 小双排队友同步拉出偷中路，你自己切刀速转超市窗或拱门/票亭找第二条狙线",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "双排 VIP + B 小教科书联动！你零暴露把反清闪送出去帮队友拿中路首杀，同时保住满血大狙迅速换位，对手完全摸不清你的位置。"
      },
      {
        "key": "C",
        "text": "直接从 VIP 窗口跳下中路去拿大狙跟 T 近距离硬拼",
        "verdict": "high-risk",
        "verdictLabel": "极易掉狙",
        "analysis": "跳下 VIP 窗口声音巨大且落点无掩体，面对中路两把 AK 几乎必掉大狙。"
      }
    ],
    "takeaway": "迷城 VIP 大狙吃快烟后的标准动作：不穿烟、窗内蹲投反清闪帮队友、立刻换防超市窗或 A 票亭。",
    "utilities": [
      "mirage-flash-mid-window-ct",
      "mirage-ct-flash-mid-bshort"
    ]
  },
  {
    "id": "mir-quiz-unc-1",
    "side": "t",
    "style": "unconventional",
    "mode": "单排",
    "title": "CT 每把 B 小+VIP 双闪强反中路，路人去中路连送 3 把怎么办？",
    "meta": [
      "1:55 冻结时间",
      "比分 3-6",
      "你的位置：匪家/A1",
      "长枪局"
    ],
    "scenario": "对手 CT 靠拱门+VIP+B 小三人双闪强反中路连拿三分，路人队友不服气每把还硬要去中路拼枪，开局 15 秒就变 3v5。",
    "cue": "已知信息：CT 开局在中路压了 3 个人和大量反清闪，意味着 A 包或 B 包开局最多只留 1 人守点。",
    "options": [
      {
        "key": "A",
        "text": "跟着路人 5 个人一起冲中路跟 CT 双闪硬拼枪法",
        "verdict": "high-risk",
        "verdictLabel": "正中陷阱",
        "analysis": "中路狭窄吃双反清闪极易一波掉三个人，正中对手重中反清的下怀。"
      },
      {
        "key": "B",
        "text": "冻结时间一句话带队：「对面每把 3 人强反中路！这把全不去中路，我直接 A1 一点 3 爆（或后巷 3 爆），五个人抱团提速碾平单防包点！」",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "最干脆的战术惩罚！CT 把 3 个人全砸在空无一人的中路时，你们 5 人靠完整 3 烟+闪直接打穿只有 1 人的 A/B 包点，一举夺回主动权。"
      },
      {
        "key": "C",
        "text": "不管队友，自己一个人静静蹲在 B 二楼等残局",
        "verdict": "situational",
        "verdictLabel": "慢性输局",
        "analysis": "放任队友继续送中路只会陷入无休止的 1v4 残局，主动一句话把全队拉进 3 烟爆弹胜率高得多。"
      }
    ],
    "takeaway": "迷城对手 3 人强反中路时，直接把中路放空给他当空气，用「A1 一点 3 爆」或「B 后巷 3 爆」5 人碾平单守包点。",
    "utilities": [
      "mirage-a-ramp-3exec-t",
      "mirage-b-backalley-3exec-t",
      "mirage-flash-ramp-lamp-t"
    ]
  },
  {
    "id": "mir-quiz-unc-2",
    "side": "t",
    "style": "unconventional",
    "mode": "双排",
    "title": "A1 三烟刚落，2v2 残局你听到 Jungle 躲着满血 CT 且手里有下水雷",
    "meta": [
      "0:45",
      "2v2 残局",
      "你的位置：下水道口（有 1 雷）",
      "队友带包已进 A 包点"
    ],
    "scenario": "A1 队友刚换掉包点 CT 准备下包，你摸到下水道口清晰听到拱门/Jungle 拐角有 CT 切刀切雷准备从拱门烟边偷抓包匪。",
    "cue": "已知信息：CT 确定藏在拱门/Jungle 拐角准备打包匪侧身，你人就在下水道洞口手里还有一颗手雷。",
    "options": [
      {
        "key": "A",
        "text": "直接大脚步从下水道冲上拱门楼梯跟他正面硬对",
        "verdict": "high-risk",
        "verdictLabel": "暴露脚步",
        "analysis": "上拱门楼梯有明显脚步声且你是低打高，对面直接回头预瞄一枪带走你，顺带再杀包匪。"
      },
      {
        "key": "B",
        "text": "立刻在下水道洞口墙角原地跳投炸拱门/Jungle 雷重创甚至直接炸死他，紧接着持枪静步上楼梯收掉残血或卡死拱门保队友安全下包",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "完美的残局道具收割！下水道跳投雷精准落在 Jungle/拱门拐角，既能直接打掉大血量甚至击杀、又彻底打断他偷包匪的 timing，2v2 稳稳拿下。"
      },
      {
        "key": "C",
        "text": "干脆不管他，静步退回中路绕去 B 小打大绕后",
        "verdict": "high-risk",
        "verdictLabel": "卖掉包匪",
        "analysis": "你一走包匪立刻被拱门 CT 偷死变成 1v2 无包绝境。"
      }
    ],
    "takeaway": "残局手里有精准固定雷时别急着硬对低打高——一颗下水跳投炸拱门雷先打残再上，容错率直接拉满。",
    "utilities": [
      "mirage-t-he-jungle-underpass"
    ]
  },
  {
    "id": "mir-quiz-unc-3",
    "side": "ct",
    "style": "unconventional",
    "mode": "单排",
    "title": "CT 半起局（MP9/沙鹰）在迷城怎么一句话喊路人摆阵翻盘？",
    "meta": [
      "1:55 冻结时间",
      "比分 6-8",
      "CT 经济约 $2200 半起局"
    ],
    "scenario": "CT 经济只够起 MP9/沙鹰+半甲+1–2 颗烟火，路人看起来准备像长枪局一样 2A-2中-1B 分散站远点去跟 AK 对枪。",
    "cue": "已知信息：中路和 A 票亭距离极远，MP9 打 AK 几乎零胜率；而 A1 近点（三明治/俄罗斯方块）、B 二楼白车近点与拱门近角极其适合冲锋枪爆发。",
    "options": [
      {
        "key": "A",
        "text": "照常拿把 MP9 蹲在 VIP 窗口跟匪家 AK 对枪",
        "verdict": "high-risk",
        "verdictLabel": "白给送枪",
        "analysis": "VIP 到中路远距离 MP9 面对 AK 几乎必被秒头，半起局毫无翻盘点。"
      },
      {
        "key": "B",
        "text": "开麦一句话喊清：「半起放中路！3A 近点（三明治+包点+拱门近角）2B 近点（白车+超市门）缩着打交叉，谁先来谁收枪！」自己配闪或火打近战",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "迷城单排翻盘率最高的半起阵型！主动放弃远距离中路，把交战压缩到三明治/白车 5 米近战交叉，跳台闪或二楼火一配合经常一波收 3 把 AK。"
      },
      {
        "key": "C",
        "text": "喊 5 个人全部起沙鹰开局冲进 A1 坡硬拼",
        "verdict": "situational",
        "verdictLabel": "低容错赌博",
        "analysis": "T 开局架 A1 坡的 AK 极其容易一穿三直接团灭，不如缩近点等对面踩进交叉网。"
      }
    ],
    "takeaway": "迷城半起局记住：绝不拿冲锋枪去 VIP/中路打远距离，放中路、缩 A1/B2 近点交叉收枪才是翻盘密码。",
    "utilities": [
      "mirage-flash-ramp-jungle-ct",
      "mirage-ct-molly-bapts"
    ]
  },
  {
    "id": "mir-quiz-unc-4",
    "side": "ct",
    "style": "unconventional",
    "mode": "双排",
    "title": "3v3 残局 T 在 A 默认箱刚滴包，你在拱门且手里同时有火和雷",
    "meta": [
      "0:32",
      "3v3 残局",
      "你的位置：拱门上段楼梯角",
      "手里：M4 + 1 火 + 1 雷"
    ],
    "scenario": "A 点响起滴包声（默认箱位置），你在拱门上段，两名队友（含双排队友）正在警家准备 3 秒后同步拉出。你手里完整留着拱门防下包火与拱门炸 A 默认雷。",
    "cue": "已知信息：拱门防下包火与炸 A 默认雷均为零暴露纯左键直扔，且正好覆盖默认下包箱。",
    "options": [
      {
        "key": "A",
        "text": "省下道具自己直接拉出拱门去跟包点 3 个 T 拼枪",
        "verdict": "high-risk",
        "verdictLabel": "孤身送掉",
        "analysis": "护包 T 正架死拱门，单人先拉极易白给变成 2v3 劣势残局。"
      },
      {
        "key": "B",
        "text": "原地连续纯左键先扔拱门炸 A 默认雷打掉包匪大半血（甚至直接炸死），紧接补烧 A 默认火彻底断包，同时喊警家队友同步大拉清点",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "残局艺术！雷+火二连精准砸在默认下包箱，要么直接带走包匪、要么逼迫他断包狼狈逃窜，恰好配合警家队友 3 秒后同步拉平包点，胜率飙升。"
      },
      {
        "key": "C",
        "text": "只扔一颗火然后自己躲在拱门等包下完再慢慢摸",
        "verdict": "situational",
        "verdictLabel": "错过杀机",
        "analysis": "只扔火很多残血 T 会强顶火把包下完；先雷后火连招不仅伤害拉满还能直接打死强下包的包匪。"
      }
    ],
    "takeaway": "拱门上段手里同时有火和雷遇上 A 默认滴包：先雷后火纯左键二连 + 喊警家同步拉，残局杀伤力拉满。",
    "utilities": [
      "mirage-ct-he-adefault-con",
      "mirage-molly-adefault-con-ct"
    ]
  }
];

// Inferno (炼狱小镇): 12 tactics (2 pistol + 4 force + 6 full) + 12 playstyles + 8 quizzes
const INFERNO_TACTICS = [
  {
    "id": "inf-tac-t-banana-control",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "半墙闪 + 车位火标准抢香蕉道默认",
    "subtitle": "小镇 T 方最核心开局 · 拿稳香蕉道后自由决定爆弹打 B 或转夹 A",
    "players": "2–3 人抢香蕉道 / 单排极好用",
    "timing": "长枪局开局（1:55–1:15）",
    "callout": "「开局别闷头撞 CT 雷火！等 3 秒我底部给半墙高爆闪、石阶烧车位火，拿稳香蕉道再决定打 B 还是转 A！」",
    "summary": "炼狱小镇谁控香蕉道谁就掌握半张图主动权。开局先避开 CT 第一波深香蕉雷火，再由香蕉道底部纯左键扔抢半墙闪（15% 职业高频闪）+ 石阶烧车位火逼退 CT，安全站稳石板与车位后即可逼 CT 重 B，为打 B 或转 A 铺路。",
    "roles": [
      {
        "badge": "1",
        "name": "香蕉道闪火道具手",
        "task": "避开开局雷后在香蕉道底部扔抢半墙闪，随后石阶纯左键烧车位火逼退近点 CT。"
      },
      {
        "badge": "2",
        "name": "香蕉道首拉破点",
        "task": "吃 1 号位高爆闪拉出清半墙与车位，站稳车位后架死石板/警家方向。"
      },
      {
        "badge": "3",
        "name": "侧道/二楼默认控图",
        "task": "静音摸进侧道与 A 二楼，听中路与锅炉房动静，准备接应香蕉道转打 A。"
      },
      {
        "badge": "4",
        "name": "中路/下水道架前压",
        "task": "架住中路防 CT A 大反清压出中路，保留下水抢中闪准备打 A。"
      },
      {
        "badge": "5",
        "name": "自由补位/包匪",
        "task": "开局帮香蕉道补枪，1:20 随指挥携包向优势侧靠拢。"
      }
    ],
    "steps": [
      "【1:52 避开开局雷火】香蕉道前 4 秒先在底部木堆后停步，躲开 CT 警家门框消耗雷与深香蕉燃烧弹。",
      "【1:44 半墙闪 + 车位火】1 号位底部纯左键扔抢半墙高爆闪，紧接在石阶纯左键烧车位火，逼出车位架枪 CT。",
      "【1:34 稳控车位】2 号位占稳半墙与车位后不急着干冲 B 点，听 CT 是否补警家半墙火或反清车位闪。",
      "【1:15 转化胜势】若 CT 重兵补满 B 道具，立刻留 1 人车位卡点、其余转侧道与二楼夹 A；若 B 道具交空直接爆弹打 B。"
    ],
    "fallback": "若 CT 开局双人反清车位闪 + 警家烧半墙火强抢香蕉道：切勿顶闪对枪，退回底部架烟 5 秒，由侧道/二楼队友直接提速偷袭空虚的 A 区。",
    "utilities": [
      "inferno-flash-halfwall-banana-t",
      "inferno-molly-car-banana-t",
      "inferno-t-he-firstorange-car",
      "inferno-t-flash-topmid-underpass"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              115,
              675
            ],
            [
              325,
              625
            ],
            [
              455,
              585
            ],
            [
              465,
              485
            ],
            [
              495,
              395
            ]
          ],
          "color": "t",
          "label": "闪火抢香蕉道"
        },
        {
          "pts": [
            [
              115,
              695
            ],
            [
              345,
              765
            ],
            [
              535,
              815
            ],
            [
              715,
              845
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "侧道/二楼默控"
        },
        {
          "pts": [
            [
              345,
              655
            ],
            [
              495,
              655
            ]
          ],
          "color": "t2",
          "dashed": true,
          "label": "中路架前压"
        }
      ],
      "utils": [
        {
          "x": 498,
          "y": 412,
          "type": "flash",
          "label": "半墙高爆闪"
        },
        {
          "x": 488,
          "y": 362,
          "type": "molotov",
          "label": "车位清点火"
        }
      ],
      "markers": [
        {
          "x": 465,
          "y": 515,
          "side": "t",
          "text": "1"
        },
        {
          "x": 495,
          "y": 425,
          "side": "t",
          "text": "2"
        },
        {
          "x": 635,
          "y": 835,
          "side": "t",
          "text": "3"
        },
        {
          "x": 455,
          "y": 655,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Inferno 香蕉道控图指南",
        "url": "https://bo3.gg/games/cs2/maps/inferno"
      },
      {
        "label": "nades.ai Inferno 半墙闪（15%）与车位火（7.5%）",
        "url": "https://nades.ai/zh/inferno"
      }
    ],
    "adaptationNote": "全部采用纯左键道具，重点写明开局先停 4 秒避开 CT 香蕉道消耗雷火以降低单排阵亡率。"
  },
  {
    "id": "inf-tac-t-b-exec",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "棺材烟 + 警家烟 + 三箱/一二箱火雷标准打 B",
    "subtitle": "小镇教科书级 B 区爆弹 · 全套纯静态道具把 B 点清成空房",
    "players": "双排配合最佳 / 单排可扔全套核心烟火",
    "timing": "控下香蕉道后（1:25–0:35）",
    "callout": "「香蕉道拿稳了！我封警家防双架烟、队友封棺材烟，半墙把三箱和一二箱全烧满，再炸一箱雷一波平推 B！」",
    "summary": "抢下香蕉道后，用警家防双架烟（电箱纯左键）与棺材烟（车位左右键跳投）彻底切断 B 点所有远距离支援；紧接着在半墙纯左键连烧三箱火 + 一二箱火、车位补炸一箱雷，把包点死角清干净后轻松下包。",
    "roles": [
      {
        "badge": "1",
        "name": "警家烟 + 清点火手",
        "task": "香蕉道电箱纯左键封警家防双架烟，半墙纯左键烧 B 三箱清点火（4.7% 高频火），跟进补枪。"
      },
      {
        "badge": "2",
        "name": "棺材烟 + 一箱火/雷手",
        "task": "车位左右键跳投封 B 棺材烟，半墙补烧一二箱火或车位纯左键炸一箱雷重创主守。"
      },
      {
        "badge": "3",
        "name": "B 点首出破点",
        "task": "等双烟落位、火雷出手后吃队友过墙闪第一时间拉出清近左沙袋、池子与残血一二箱。"
      },
      {
        "badge": "4",
        "name": "包匪/卡警家烟",
        "task": "跟进在安全位（一二箱或包点中）下包，立刻架死警家烟边与棺材烟边。"
      },
      {
        "badge": "5",
        "name": "中路/侧道断回防",
        "task": "在侧道/中路静音卡住 CT 警家往 A/B 回防线，拖住或偷背身。"
      }
    ],
    "steps": [
      "【1:26 确认道具清空】确认 CT 警家半墙烟/火已散且手头残余不多，1/2 号位在车位与电箱就位。",
      "【1:18 双核心封烟】1 号位电箱纯左键封警家防双架烟，2 号位车位左右键跳投封棺材烟，彻底封死后排支援。",
      "【1:12 火雷清死点】1 号位半墙纯左键烧三箱、2 号位补一二箱火或车位炸一箱雷，逼出全部包点主守 CT。",
      "【1:06 平推下包】3/4 号位拉出收割被火逼出的残血 CT 下包，全员分散卡香蕉道与包点掩体守包。"
    ],
    "fallback": "若双烟刚落地 CT 立刻交反清车位闪+警家补烟拖死入口：切勿硬撞烟雾，留 1 人架烟防混出，其余趁 CT 重防 B 迅速经匪坡转 A。",
    "utilities": [
      "inferno-b-ct-boost-smoke-t",
      "inferno-b-coffins-smoke-t",
      "inferno-molly-newbox-car-t",
      "inferno-molly-oranges-car-t",
      "inferno-t-he-firstorange-car",
      "inferno-t-molly-coffins-halfwall",
      "inferno-t-molly-dark-sandbags"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              485,
              415
            ],
            [
              515,
              315
            ],
            [
              495,
              225
            ]
          ],
          "color": "t",
          "label": "香蕉道爆弹进B"
        },
        {
          "pts": [
            [
              485,
              415
            ],
            [
              545,
              325
            ],
            [
              545,
              245
            ]
          ],
          "color": "t2",
          "label": "清池子/三箱"
        },
        {
          "pts": [
            [
              515,
              725
            ],
            [
              575,
              655
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "中路断回防"
        }
      ],
      "utils": [
        {
          "x": 612,
          "y": 232,
          "type": "smoke",
          "label": "警家防双架烟"
        },
        {
          "x": 572,
          "y": 142,
          "type": "smoke",
          "label": "棺材烟"
        },
        {
          "x": 445,
          "y": 175,
          "type": "molotov",
          "label": "三箱火"
        },
        {
          "x": 445,
          "y": 260,
          "type": "he",
          "label": "一二箱火+雷"
        }
      ],
      "markers": [
        {
          "x": 495,
          "y": 405,
          "side": "t",
          "text": "1"
        },
        {
          "x": 505,
          "y": 355,
          "side": "t",
          "text": "2"
        },
        {
          "x": 535,
          "y": 315,
          "side": "t",
          "text": "3"
        },
        {
          "x": 545,
          "y": 665,
          "side": "t",
          "text": "5"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Inferno B 爆弹道具统计",
        "url": "https://nades.ai/zh/inferno"
      },
      {
        "label": "csnades.gg Inferno 车位炸一箱雷",
        "url": "https://csnades.gg/inferno/hegrenades/first-orange-from-car"
      }
    ],
    "adaptationNote": "整合全部纯左键/左右键跳投静态点位（已全面淘汰 W 跑跳警家烟），单双排失误率极低。"
  },
  {
    "id": "inf-tac-t-a-split-apps",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "侧道/中路双烟 + A 二楼大坑火与阳台闪夹 A",
    "subtitle": "侧道/二楼双线破点 · 烤出大坑再同步阳台+A1 夹击 A 区",
    "players": "双排侧道+二楼极强 / 单排可主控二楼",
    "timing": "长枪局中期（1:30–0:40）",
    "callout": "「中路封 A 长和马棚烟，我二楼纯左键烧大坑再给阳台高爆闪，A1 和二楼一起拉出夹 A！」",
    "summary": "炼狱小镇打 A 最大的拦路虎就是 A 大坑与 A 长链接。利用 A 二楼烧大坑火 + A 二楼出阳台高爆闪（全纯左键），同步配合侧道/中路封出的 A 长链接烟与马棚烟，再由下水道抢中闪护送队友出 A1，瞬间瓦解 A 包防线。",
    "roles": [
      {
        "badge": "1",
        "name": "A 二楼核心",
        "task": "先在 A 二楼木柱纯左键烧大坑清点火烤出死角 CT，紧接栏杆纯左键扔出阳台高爆闪，带队下拉清包点与墓地。"
      },
      {
        "badge": "2",
        "name": "侧道/中路双烟手",
        "task": "侧道墙角纯左键封 A 长链接烟（或中路安全位封 A 马棚烟），切断链接与回防视野，随后在下水道给抢中闪掩护上 A1。"
      },
      {
        "badge": "3",
        "name": "A1/锅炉房破点",
        "task": "借下水道抢中闪与双烟拉进 A1 锅炉房，与 1 号位阳台闪同步出 A1 夹击包点。"
      },
      {
        "badge": "4",
        "name": "A1 补枪/包匪",
        "task": "紧跟 3 号位进 A 包快速下大坑/安全包，下完立刻抢占大坑或二楼守包。"
      },
      {
        "badge": "5",
        "name": "香蕉道单人牵制",
        "task": "在香蕉道造声势拉住 B 点 2 名 CT，A 点开火后卡死匪坡防绕后。"
      }
    ],
    "steps": [
      "【1:38 控侧道进二楼】1 号位静音摸进 A 二楼贴栏杆木柱，2/3/4 号位控住侧道与中路下水道。",
      "【1:26 封 A 长与马棚】2 号位侧道墙角封 A 长链接烟（或中路封马棚烟），彻底隔离 A 大链接协防，并给下水道抢中闪。",
      "【1:18 烤大坑 + 阳台闪】1 号位在 A 二楼纯左键烧 A 大坑清点火逼出死角 CT，紧接栏杆纯左键扔出阳台高爆闪。",
      "【1:14 双线夹平 A 包】1 号位下拉阳台、3/4 号位出 A1 同步清空包点与墓地，立刻下包转占大坑守包。"
    ],
    "fallback": "若 A1 推进时吃到 CT 小坑烧锅炉房火 + 大坑反清 A1 闪：A1 队友切勿踩火硬冲，立刻停步 4 秒等火灭，或让 1 号位二楼先抓完大坑人头再出。",
    "utilities": [
      "inferno-t-molly-pit-apts",
      "inferno-t-flash-balcony-apts",
      "inferno-t-smoke-pit-altmid",
      "inferno-t-smoke-boiler-altmid",
      "inferno-a-long-smoke-t",
      "inferno-t-smoke-arches-altmid",
      "inferno-a-moto-smoke-t",
      "inferno-t-smoke-library-altmid",
      "inferno-t-flash-topmid-underpass"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              515,
              815
            ],
            [
              715,
              845
            ],
            [
              845,
              805
            ],
            [
              825,
              735
            ]
          ],
          "color": "t",
          "label": "二楼火闪下拉"
        },
        {
          "pts": [
            [
              485,
              655
            ],
            [
              635,
              655
            ],
            [
              695,
              705
            ],
            [
              795,
              715
            ]
          ],
          "color": "t2",
          "label": "A1/锅炉房同步出"
        },
        {
          "pts": [
            [
              465,
              515
            ],
            [
              485,
              425
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "香蕉道牵制"
        }
      ],
      "utils": [
        {
          "x": 695,
          "y": 555,
          "type": "smoke",
          "label": "A长链接烟"
        },
        {
          "x": 855,
          "y": 575,
          "type": "smoke",
          "label": "A马棚烟"
        },
        {
          "x": 890,
          "y": 755,
          "type": "molotov",
          "label": "二楼烧大坑火"
        },
        {
          "x": 815,
          "y": 730,
          "type": "flash",
          "label": "二楼阳台闪"
        }
      ],
      "markers": [
        {
          "x": 795,
          "y": 835,
          "side": "t",
          "text": "1"
        },
        {
          "x": 545,
          "y": 785,
          "side": "t",
          "text": "2"
        },
        {
          "x": 655,
          "y": 695,
          "side": "t",
          "text": "3"
        },
        {
          "x": 475,
          "y": 485,
          "side": "t",
          "text": "5"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Inferno 二楼与 A1 夹 A 指南",
        "url": "https://bo3.gg/games/cs2/maps/inferno"
      },
      {
        "label": "tactician.it Inferno 二楼烧大坑火",
        "url": "https://tactician.it/nades/inferno/pit-molly-from-aps-be53dc06"
      }
    ],
    "adaptationNote": "围绕小镇 T 方侧道、二楼推进与三颗纯左键 A/中路道具打造，彻底补齐打 A 手段。"
  },
  {
    "id": "inf-tac-t-banana-fake-a",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "香蕉道重控假 B → 转侧道/二楼打空 A",
    "subtitle": "小镇最经典拉扯战术 · 香蕉道骗出 CT 全部防 B 道具后秒转 A",
    "players": "3-2 分兵拉扯（天梯极易骗走 A 大协防）",
    "timing": "对手 B 点爱堆 3 人重抢香蕉道时（1:45–0:45）",
    "callout": "「香蕉道交半墙闪和车位火把对面 3 个人吸在 B！拿完控制留 1 人断后，带包立刻走侧道和二楼平推空 A！」",
    "summary": "炼狱小镇 CT 警家回防路径长且狭小。开局用半墙闪与车位火拿下香蕉道把 CT 2–3 名主力牢牢按在 B 点，1:05 左右留 1 人车位架反清，其余 4 人迅速携包转回侧道/A 二楼，用 A 长烟 + 二楼大坑火 + 阳台闪轻松打穿最多 2 人的 A 包。",
    "roles": [
      {
        "badge": "1",
        "name": "香蕉道牵制/转点核心",
        "task": "交半墙闪与车位火逼出 CT B 区重道具，确认对面至少 2–3 人在 B 后喊全队转 A，单人留车位断警家回防。"
      },
      {
        "badge": "2",
        "name": "A 二楼先遣/火闪手",
        "task": "全程静音潜伏在侧道/二楼，等香蕉道吸走 A 大协防后立刻烧大坑火 + 扔阳台闪下拉破 A。"
      },
      {
        "badge": "3",
        "name": "中路/A1 带包转点主力",
        "task": "带包从匪坡经下水道/中路封 A 长烟，配合二楼同步进 A 包下包。"
      }
    ],
    "steps": [
      "【1:46 香蕉道大造声势】1 号位配队友交半墙闪与车位火拿下香蕉道，逼出 CT 警家反清闪、半墙火与深香蕉烟。",
      "【1:22 悄然回撤转 A】确认 CT 至少 2–3 人重守 B 后，3 号位带包静步回撤中路与侧道，1 号位留香蕉道持续给压力。",
      "【1:08 侧道封烟 + 二楼起火】3 号位封 A 长链接烟，2 号位二楼烧大坑清点火并给阳台高爆闪。",
      "【1:00 平推空 A】双线清空最多 1–2 人守的 A 包点，1 号位在香蕉道顺势前压偷抓 B 点往警家回防的背身。"
    ],
    "fallback": "若香蕉道 1 号位发现 CT 直接放空 B 区去重防 A：立刻喊「B 空的！」，3 号位带包直接回香蕉道打棺材+警家双烟 B 爆弹。",
    "utilities": [
      "inferno-flash-halfwall-banana-t",
      "inferno-molly-car-banana-t",
      "inferno-a-long-smoke-t",
      "inferno-t-molly-pit-apts",
      "inferno-t-flash-balcony-apts"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              465,
              515
            ],
            [
              495,
              395
            ]
          ],
          "color": "fake",
          "dashed": true,
          "label": "香蕉道重控吸人"
        },
        {
          "pts": [
            [
              465,
              565
            ],
            [
              465,
              655
            ],
            [
              635,
              655
            ],
            [
              765,
              715
            ]
          ],
          "color": "t",
          "label": "转中路A1打空A"
        },
        {
          "pts": [
            [
              535,
              815
            ],
            [
              765,
              845
            ],
            [
              825,
              745
            ]
          ],
          "color": "t2",
          "label": "二楼火闪接应"
        }
      ],
      "utils": [
        {
          "x": 495,
          "y": 395,
          "type": "molotov",
          "label": "香蕉道火闪"
        },
        {
          "x": 695,
          "y": 555,
          "type": "smoke",
          "label": "A长烟"
        },
        {
          "x": 890,
          "y": 755,
          "type": "molotov",
          "label": "大坑火+阳台闪"
        }
      ],
      "markers": [
        {
          "x": 495,
          "y": 425,
          "side": "t",
          "text": "1"
        },
        {
          "x": 795,
          "y": 835,
          "side": "t",
          "text": "2"
        },
        {
          "x": 585,
          "y": 655,
          "side": "t",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Inferno 香蕉道转 A 拉扯思路",
        "url": "https://bo3.gg/games/cs2/maps/inferno"
      }
    ],
    "adaptationNote": "将香蕉道强控与二楼大坑火/阳台闪连成一体，解决单排「香蕉道抢下来却冲不进 B」的僵局。"
  },
  {
    "id": "inf-tac-t-unc-apts-fast-a",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "A 二楼大坑火 + 阳台闪双人速破 A 包",
    "subtitle": "二楼火闪速破 A 点 · 跳过漫长中路拉扯 20 秒撕穿 A 大坑与包点",
    "players": "双排侧道/二楼极爽",
    "timing": "CT 爱重抢香蕉道、A 点只留大坑单守时（1:50–1:25）",
    "callout": "「对面开局 3 人抢香蕉道！走侧道直接速上二楼，我烧大坑接阳台高爆闪，直接跳下来把单守 A 打穿！」",
    "summary": "当 CT 习惯开局 3 人在香蕉道拼雷火时，A 点大概率仅留 1–2 人。开局直冲侧道上 A 二楼，先纯左键烧大坑烤出死角，紧接二楼栏杆纯左键出阳台高爆闪双人强行跳包点，配合下水道队友封马棚/抢中闪一举撕碎 A 区。",
    "roles": [
      {
        "badge": "1",
        "name": "A 二楼火闪手",
        "task": "极速进二楼贴绿箭头木柱纯左键烧大坑，立刻左移栏杆纯左键出阳台闪，背闪下拉清包点。"
      },
      {
        "badge": "2",
        "name": "A 二楼破点首跳",
        "task": "紧贴阳台门框，等大坑火起、阳台闪爆瞬间第一个跳出收割被迫出坑的 CT 与墓地。"
      },
      {
        "badge": "3",
        "name": "下水道/中路接应",
        "task": "在下水道石拱纯左键扔抢中闪牵制 A 大链接，随后补进 A1 接应包匪下包。"
      }
    ],
    "steps": [
      "【1:52 直奔侧道】开局 1/2 号位全速经侧道进 A 二楼，3 号位在下水道就位，香蕉道留 1 人扔假闪即可。",
      "【1:38 烧大坑】1 号位在 A 二楼木柱纯左键烧大坑清点火，逼出 A 大坑死角主守。",
      "【1:35 阳台高爆闪】1 号位立刻补一颗二楼出阳台纯左键高爆闪，白光覆盖包点、墓地与小坑。",
      "【1:32 双人下拉清点】2/1 号位双拉跳出阳台清点，3 号位同步出 A1 下包卡死马棚与链接。"
    ],
    "fallback": "若刚进二楼楼梯就听到 CT 提前摸上二楼走廊卡点：2 号位切勿闷头跑楼梯，先清完二楼走廊再慢转侧道封 A 长烟。",
    "unconventional": {
      "trigger": "CT 连续 2 把开局 3 人在香蕉道疯狂丢火雷闪反抢、导致 A 点开局人手空虚时奇效极佳。",
      "cancel": "开局听到中路被 CT 警家烟封死且 A1/二楼有双人重防脚步声时立刻停步转香蕉道。",
      "counter": "CT 可能在小坑提前烧锅炉房火或藏在阳台下方死角阴人；跳出阳台瞬间 2 号位先看大坑/包点、1 号位立刻扫一眼阳台下方死角。"
    },
    "utilities": [
      "inferno-t-molly-pit-apts",
      "inferno-t-flash-balcony-apts",
      "inferno-t-flash-topmid-underpass",
      "inferno-a-moto-smoke-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              115,
              695
            ],
            [
              465,
              815
            ],
            [
              765,
              845
            ],
            [
              845,
              805
            ],
            [
              815,
              725
            ]
          ],
          "color": "t",
          "label": "速冲二楼火闪破A"
        },
        {
          "pts": [
            [
              465,
              685
            ],
            [
              565,
              665
            ],
            [
              685,
              715
            ]
          ],
          "color": "t2",
          "label": "下水闪进A1"
        }
      ],
      "utils": [
        {
          "x": 890,
          "y": 755,
          "type": "molotov",
          "label": "二楼大坑火"
        },
        {
          "x": 815,
          "y": 730,
          "type": "flash",
          "label": "阳台高爆闪"
        },
        {
          "x": 575,
          "y": 685,
          "type": "flash",
          "label": "下水抢中闪"
        }
      ],
      "markers": [
        {
          "x": 795,
          "y": 835,
          "side": "t",
          "text": "1"
        },
        {
          "x": 845,
          "y": 815,
          "side": "t",
          "text": "2"
        },
        {
          "x": 545,
          "y": 745,
          "side": "t",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Inferno A 二楼出阳台闪",
        "url": "https://csnades.gg/inferno/flashbangs/balcony-from-apts"
      }
    ],
    "adaptationNote": "结合二楼双纯左键道具（大坑火+阳台闪），把侧道/二楼打造成高速撕开 A 点的破局尖刀。"
  },
  {
    "id": "inf-tac-t-unc-fast-banana-rush",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "开局半墙闪 + 一箱雷快提香蕉道强冲 B",
    "subtitle": "打 CT 开局不重防香蕉道 / 经济弱枪局的闪电奇袭",
    "players": "4–5 人抱团提速",
    "timing": "对手 CT 习惯开局只留 1 人单守 B 或经济起半甲时（1:55–1:32）",
    "callout": "「对面开局只放一个人看香蕉道！直接五个人拿最快身位，底部半墙闪一炸就冲车位，炸一箱雷配警家烟一波平推 B！」",
    "summary": "当 CT 放弃开局抢香蕉道、改缩回 B 包点防守时，T 方直接全速提速：底部纯左键扔抢半墙闪直接吃掉车位，顺手在电箱纯左键补警家防双架烟 + 车位炸一箱雷，不给 CT 任何回防时间 20 秒打穿 B 点。",
    "roles": [
      {
        "badge": "1",
        "name": "底部高爆闪/电箱烟手",
        "task": "跟在排头后在底部扔抢半墙闪，冲上石板后第一时间电箱纯左键封警家烟。"
      },
      {
        "badge": "2",
        "name": "车位一箱雷/破点手",
        "task": "最快身位冲上车位清近点，顺手车位炸一箱雷或半墙烧三箱火，立刻强拉进包点。"
      },
      {
        "badge": "3",
        "name": "包匪/补枪",
        "task": "全速紧跟包点清空后立刻下包，全员转守警家烟边与香蕉道。"
      }
    ],
    "steps": [
      "【1:53 极速出坡】全员不停步冲向香蕉道，排头 2 人持枪、后排 1 号位捏好半墙闪。",
      "【1:47 闪吃车位】1 号位底部纯左键扔抢半墙闪，排头瞬间吃掉石板与车位空地。",
      "【1:41 警家烟 + 一箱雷】1 号位电箱秒封警家防双架烟，2 号位车位补炸一箱雷重创主 B。",
      "【1:35 一波淹没 B 点】5 人齐出包点清掉残血主 B 秒下包，CT A 区三人还在路上被迫打绝境回防。"
    ],
    "fallback": "若刚进香蕉道就迎面吃到深香蕉烟 + 警家炸香蕉道雷 + 烧半墙火：前排立刻急停绝不踩火硬撞，全员撤回中路慢打侧道/A 二楼。",
    "unconventional": {
      "trigger": "观察到 CT 连续 2 把开局不交香蕉道雷火、只留 1 人在 B 包死守时，闪电快提胜率极高。",
      "cancel": "开局 1:49 前看到深香蕉火雷齐落，立刻刹停取消快提。",
      "counter": "CT 可能在沙袋或棺材藏冲锋枪/喷子阴人；排头冲出车位时务必先清左侧沙袋死角。"
    },
    "utilities": [
      "inferno-flash-halfwall-banana-t",
      "inferno-b-ct-boost-smoke-t",
      "inferno-t-he-firstorange-car",
      "inferno-molly-newbox-car-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              115,
              675
            ],
            [
              455,
              585
            ],
            [
              495,
              395
            ],
            [
              515,
              235
            ]
          ],
          "color": "t",
          "label": "5人闪击B点"
        }
      ],
      "utils": [
        {
          "x": 498,
          "y": 412,
          "type": "flash",
          "label": "半墙闪"
        },
        {
          "x": 612,
          "y": 232,
          "type": "smoke",
          "label": "警家烟"
        },
        {
          "x": 452,
          "y": 262,
          "type": "he",
          "label": "车位一箱雷"
        }
      ],
      "markers": [
        {
          "x": 475,
          "y": 485,
          "side": "t",
          "text": "1"
        },
        {
          "x": 505,
          "y": 355,
          "side": "t",
          "text": "2"
        },
        {
          "x": 495,
          "y": 425,
          "side": "t",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Inferno 半墙闪（15%）与电箱警家烟",
        "url": "https://nades.ai/zh/inferno"
      }
    ],
    "adaptationNote": "全部使用原地左键道具，提速中途零卡顿，适合单排强起或抓 CT 单 B 破口。"
  },
  {
    "id": "inf-tac-ct-2b-3a-default",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "2 香蕉道雷火闪抢控 + 3A 大/坑稳守默认",
    "subtitle": "炼狱小镇 CT 教科书阵型 · 抢下香蕉道后即刻形成 4A-1B 铁壁",
    "players": "小镇 CT 最稳标准 2B-3A 阵型",
    "timing": "长枪局开局（1:55–1:15）",
    "callout": "「开局 B 侧警家给香蕉道雷、半墙火和反清车位闪把香蕉道控住，我守 A 大配合大坑和小坑稳吃中路与 A1！」",
    "summary": "炼狱小镇 CT 的胜负手：开局 2 人在 B 侧用深香蕉烟/半墙火/警家炸香蕉道雷/反清车位闪夺回香蕉道控制权，拿稳后只需 1 人单守 B；A 区 3 人依托新增的 A 大反清中路闪、警家固定中路烟、大坑反清 A1 闪与小坑烧锅炉房火把中路与 A 包锁得密不透风。",
    "roles": [
      {
        "badge": "1",
        "name": "A 大步枪/中路核心",
        "task": "架住中路与 A 长，T 压中路立刻在 A 大门洞角纯左键扔反清中路闪，或开局用警家中路快烟/固定烟拖延。"
      },
      {
        "badge": "2",
        "name": "A 大坑/小坑主守",
        "task": "在大坑备纯左键反清 A1 闪，在小坑备纯左键烧锅炉房火，专门拖死 A1 与二楼夹 A。"
      },
      {
        "badge": "3",
        "name": "B 香蕉道道具手",
        "task": "开局警家门框纯左键炸香蕉道消耗雷 + 警家烧半墙火 + 警家反清车位闪，帮队友稳抢香蕉道。"
      },
      {
        "badge": "4",
        "name": "B 香蕉道主枪",
        "task": "吃 3 号位反清车位闪抢下车位信息，确认无续推后退回 B 包/棺材单守。"
      },
      {
        "badge": "5",
        "name": "A 包/链接机动位",
        "task": "前期在链接/马棚帮 A 大与二楼补枪，视香蕉道情况随时轮换支援。"
      }
    ],
    "steps": [
      "【1:52 开局抢香蕉道】3 号位好身位扔深香蕉快烟或直接警家门框纯左键炸香蕉道雷 + 烧半墙火，4 号位架车位。",
      "【1:46 中路控信息】1 号位在 A 大架中路（或好身位交中路快烟），发现 T 压中路立即扔 A 大纯左键反清中路闪反抽。",
      "【1:32 收缩 4A-1B】香蕉道确认清空后 3 号位退回警家/链接补防 A 区，形成 1B 稳守 + 4A 铁桶阵。",
      "【1:10 A1/二楼拖延】T 压 A1 锅炉房时由 2 号位交小坑烧锅炉房火 + 大坑反清 A1 闪拖死进攻。"
    ],
    "fallback": "若香蕉道开局抢控阵亡 1 人丢掉控制权：剩下 1 人绝不再去车位硬拼，退回 B 包/棺材补警家半墙烟保命，喊 5 号位第一时间回 B 协防。",
    "utilities": [
      "inferno-ct-he-banana-bsite",
      "inferno-molly-halfwall-ct",
      "inferno-flash-car-ct",
      "inferno-ct-flash-bentrance-ct",
      "inferno-ct-flash-topmid-long",
      "inferno-ct-molly-boiler-minipit",
      "inferno-ct-flash-short-pit",
      "inferno-ct-molly-car-oranges",
      "inferno-ct-smoke-bentrance-moto"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              825,
              365
            ],
            [
              615,
              235
            ],
            [
              515,
              345
            ]
          ],
          "color": "ct",
          "label": "雷火闪抢香蕉道"
        },
        {
          "pts": [
            [
              825,
              395
            ],
            [
              725,
              575
            ],
            [
              675,
              625
            ]
          ],
          "color": "ct2",
          "label": "A大反闪控中"
        },
        {
          "pts": [
            [
              825,
              425
            ],
            [
              845,
              625
            ],
            [
              885,
              745
            ]
          ],
          "color": "ct2",
          "label": "大坑/小坑守A1"
        },
        {
          "pts": [
            [
              515,
              345
            ],
            [
              615,
              235
            ],
            [
              755,
              455
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "控完撤1人帮A"
        }
      ],
      "utils": [
        {
          "x": 485,
          "y": 425,
          "type": "he",
          "label": "香蕉道雷火闪"
        },
        {
          "x": 618,
          "y": 670,
          "type": "flash",
          "label": "A大反中闪"
        },
        {
          "x": 675,
          "y": 725,
          "type": "molotov",
          "label": "锅炉房火+A1闪"
        }
      ],
      "markers": [
        {
          "x": 715,
          "y": 585,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 875,
          "y": 735,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 585,
          "y": 245,
          "side": "ct",
          "text": "3"
        },
        {
          "x": 515,
          "y": 335,
          "side": "ct",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Inferno CT 标准防守站位",
        "url": "https://bo3.gg/games/cs2/maps/inferno"
      },
      {
        "label": "tactician.it Inferno CT A 大/小坑道具",
        "url": "https://tactician.it/nades/inferno/top-mid-flash-from-long-eeeaf6e0"
      }
    ],
    "adaptationNote": "整合四颗小镇 CT A 区/中路纯静态道具，覆盖 A 大步枪、大坑主守与中路/香蕉道狙击的全套实战手牌。"
  },
  {
    "id": "inf-tac-ct-a-lockdown",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "警家中路烟 + A 大反闪 + 小坑锅炉火锁死 A 区",
    "subtitle": "克制 T 侧道/二楼夹 A · 四颗纯静态道具让对手寸步难行",
    "players": "3A 标准防守（双排 A 区极稳）",
    "timing": "对手频繁主攻中路与 A1/二楼时（1:50–0:35）",
    "callout": "「对面老打 A！警家补中路烟拖节奏，我 A 大给反清中路闪架链接，大小坑用锅炉火和 A1 闪把 A1 彻底锁死！」",
    "summary": "针对爱控中路与侧道夹 A 的对手，CT A 区三人构建三道纯静态防线：开局警家固定点补中路烟拖慢中路推进，烟散时 A 大纯左键反清中路闪打退过中敌人，一旦 T 进锅炉房立刻由小坑烧锅炉房火 + 大坑反清 A1 闪彻底拖干时间。",
    "roles": [
      {
        "badge": "1",
        "name": "A 大主防",
        "task": "前期在警家拱墙跳投封中路固定烟（不挑身位），落位 A 大后随时纯左键扔反清中路闪并守死 A 长链接。"
      },
      {
        "badge": "2",
        "name": "小坑/大坑火闪主守",
        "task": "听到锅炉房脚步立刻在小坑纯左键烧锅炉房/A1 口火，火灭前退进大坑备纯左键反清 A1 闪。"
      },
      {
        "badge": "3",
        "name": "A 包/阳台防二楼位",
        "task": "专盯 A 二楼窗口防 T 烧大坑与跳阳台，和 1/2 号位形成三角交叉。"
      }
    ],
    "steps": [
      "【1:52 封中路降速】1 号位在警家贴花坛墙跳投封中路固定烟（好身位可用中路快烟），打乱 T 抢中节奏。",
      "【1:32 A 大反清中路】中路烟快散时 1 号位在 A 大墙角纯左键扔高爆反清中路闪，白掉卡中路/侧道口的 T。",
      "【1:12 小坑烧锅炉房】T 企图经 A1 提速时，2 号位小坑纯左键烧锅炉房/A1 口火直接阻断前进路线。",
      "【0:55 大坑反清 A1 闪】火灭后 T 被迫再推，2 号位在大坑贴石墙纯左键扔反清 A1 闪，配合 1/3 号位交叉收割。"
    ],
    "fallback": "若二楼 T 扔出大坑火把 2 号位逼出大坑：2 号位切勿硬踩火对枪，立刻提前顺阳台下方或包点退进马棚/警家，等 B 区队友回防再打。",
    "utilities": [
      "inferno-ct-smoke-topmid",
      "inferno-ct-flash-topmid-long",
      "inferno-ct-molly-boiler-minipit",
      "inferno-ct-molly-minipit-short",
      "inferno-ct-flash-short-pit"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              845,
              365
            ],
            [
              735,
              555
            ],
            [
              715,
              615
            ]
          ],
          "color": "ct",
          "label": "A大封中+反清闪"
        },
        {
          "pts": [
            [
              865,
              765
            ],
            [
              885,
              735
            ]
          ],
          "color": "ct2",
          "label": "小坑火+大坑闪"
        },
        {
          "pts": [
            [
              815,
              715
            ],
            [
              795,
              755
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "包点盯二楼"
        }
      ],
      "utils": [
        {
          "x": 575,
          "y": 655,
          "type": "smoke",
          "label": "警家中路烟"
        },
        {
          "x": 625,
          "y": 672,
          "type": "flash",
          "label": "A大反中闪"
        },
        {
          "x": 675,
          "y": 725,
          "type": "molotov",
          "label": "锅炉房火"
        },
        {
          "x": 705,
          "y": 715,
          "type": "flash",
          "label": "大坑反A1闪"
        }
      ],
      "markers": [
        {
          "x": 715,
          "y": 605,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 885,
          "y": 745,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 815,
          "y": 725,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Inferno CT 警家中路烟与大坑反清 A1 闪",
        "url": "https://csnades.gg/inferno"
      },
      {
        "label": "tactician.it Inferno CT 小坑烧锅炉房火",
        "url": "https://tactician.it/nades/inferno/boiler-molly-from-mini-pit-dbd03b86"
      }
    ],
    "adaptationNote": "围绕小镇 CT A 大与大坑防线打造的完整 A 区纯静态防守链。"
  },
  {
    "id": "inf-tac-ct-unc-mid-push",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "A 大反清中路闪双人前压中路清侧道",
    "subtitle": "主动反制 T 慢控香蕉道与侧道 · 一波压穿中路直接抄光 T 后路",
    "players": "双排 A 大 + 锅炉房极爽",
    "timing": "对手连续 2 把开局重抢香蕉道、中路几乎无人架枪时（1:44–1:25）",
    "callout": "「对面每把都 3 个人在香蕉道磨蹭！我在 A 大墙角给反清中路闪，你从 A1 同步压出去直接清中路和侧道拿信息！」",
    "summary": "当 T 开局把 3–4 个人全堆在香蕉道抢图、中路只留 1 人慢摸侧道时，CT 两人由 A 大墙角纯左键扔反清中路高爆闪，A1 与 A 大同步双拉压进中路，瞬间吃掉单摸 T 并顺势看清侧道/匪坡，直接锁定 B 区重防。",
    "roles": [
      {
        "badge": "1",
        "name": "A 大反清闪/架枪位",
        "task": "站 A 大门洞右侧墙角纯左键扔反清中路高爆闪，紧接着大拉清中路右侧与侧道口。"
      },
      {
        "badge": "2",
        "name": "A1/锅炉房突击位",
        "task": "提前藏在锅炉房门口，吃 1 号位中路高爆闪拉出清下水道口与侧道，拿完信息立刻撤回。"
      },
      {
        "badge": "3",
        "name": "B 区拖延位",
        "task": "开局用警家半墙火 + 警家炸香蕉道雷拖死香蕉道，为中路前压争取 12 秒黄金窗口。"
      }
    ],
    "steps": [
      "【1:48 听香蕉道交火】确认香蕉道传出明显 3 人以上抢控声，1 号位站 A 大墙角，2 号位贴锅炉房。",
      "【1:40 A 大高爆闪】1 号位纯左键扔出 A 大反清中路高爆闪，覆盖整条中路与侧道入口。",
      "【1:38 双线清中路】1/2 号位借闪双拉清掉中路单摸 T，快速扫一眼侧道与匪坡确认无 A 区集结。",
      "【1:28 信息变现】若确认中路/侧道全空，1 号位留 1 人看 A、其余 4 人立刻经警家与链接全速重防 B 点。"
    ],
    "fallback": "若闪光刚爆发现中路和下水道蹲着 3 把 AK 正准备打 A：1/2 号位绝不恋战，立刻退回 A 大链接与小坑补锅炉房火稳守。",
    "unconventional": {
      "trigger": "T 方连续 2 把把主力全压在香蕉道打默认、中路仅有 1 人断后时收益爆表。",
      "cancel": "开局 1:46 听到下水道抢中闪飞出或侧道传出多人脚步声，立刻取消前压。",
      "counter": "T 方可能在匪坡高台架大狙专抓 CT 压中路；清完中路下水道口即停，切忌追上匪坡送狙。"
    },
    "utilities": [
      "inferno-ct-flash-topmid-long",
      "inferno-ct-molly-boiler-minipit",
      "inferno-ct-he-banana-bsite"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              715,
              585
            ],
            [
              645,
              655
            ],
            [
              535,
              655
            ]
          ],
          "color": "ct",
          "label": "A大借闪压中路"
        },
        {
          "pts": [
            [
              675,
              705
            ],
            [
              595,
              665
            ],
            [
              545,
              755
            ]
          ],
          "color": "ct2",
          "label": "锅炉房清侧道"
        },
        {
          "pts": [
            [
              535,
              655
            ],
            [
              715,
              585
            ],
            [
              825,
              385
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "空则速撤重B"
        }
      ],
      "utils": [
        {
          "x": 618,
          "y": 670,
          "type": "flash",
          "label": "A大反中闪"
        },
        {
          "x": 485,
          "y": 425,
          "type": "he",
          "label": "香蕉道拖延雷"
        }
      ],
      "markers": [
        {
          "x": 705,
          "y": 605,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 665,
          "y": 705,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 575,
          "y": 245,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "tactician.it Inferno CT A 大反清中路闪",
        "url": "https://tactician.it/nades/inferno/top-mid-flash-from-long-eeeaf6e0"
      }
    ],
    "adaptationNote": "围绕 A 大纯左键反清中路闪设计，把 CT A 大从被动守点变成主动抢中路的节奏发动机。"
  },
  {
    "id": "inf-tac-ct-unc-give-banana-3a",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "主动放香蕉道 3A 重防 + B 警家远程火烟拖死 B",
    "subtitle": "克制 T 强抢香蕉道与经济劣势局 · 不送香蕉道首杀把战线拉进 A/B 交叉网",
    "players": "单排经济劣势 / 对手香蕉道极猛时必用",
    "timing": "半起局或对手连抢香蕉道得手时（1:55–0:30）",
    "callout": "「别去香蕉道跟他们换命了！B 警家先扔半墙烟、火和消耗雷远程拖延，我们 3A 近点交叉重防，B 点两人在棺材和警家拖到底！」",
    "summary": "当 T 每把 3 人砸满闪火强抢香蕉道时，硬拼极易开局变 3v5。CT 主动让出香蕉道前段，B 侧两人藏在 B 警家与棺材用纯静态警家深香蕉/半墙烟、警家烧半墙火与警家门框炸香蕉道雷轮番零暴露拖延，A 区 3 人牢牢守死二楼、大坑与链接。",
    "roles": [
      {
        "badge": "1",
        "name": "B 警家远程拖延手",
        "task": "零暴露在 B 警家轮流交深香蕉烟/半墙烟、半墙火与门框炸香蕉道雷，拖出 30 秒绝不露头对枪。"
      },
      {
        "badge": "2",
        "name": "B 棺材/三箱保命位",
        "task": "藏棺材或三箱后不接开局枪，等 T 忍不住顶烟进点时打近距离第一枪即退。"
      },
      {
        "badge": "3",
        "name": "A 大/大坑重防三人",
        "task": "A 大、大坑与包点形成三线交叉，用小坑锅炉火与大坑反清 A1 闪彻底封死任何转 A 尝试。"
      }
    ],
    "steps": [
      "【1:50 放弃香蕉道前段】B 侧两人直接退守警家与棺材，1 号位先交警家深香蕉烟或门框消耗雷拖延节奏。",
      "【1:25 轮番续道具】烟散后 1 号位在警家安全位补烧半墙火 + 警家半墙烟，全程不吃 T 半墙闪与车位火。",
      "【1:05 守株待兔】若 T 失去耐心转头打 A，正面撞上 3 名满编满道具的 A 区 CT 直接被交叉融化。",
      "【0:35 残局拖死】若 T 最后 30 秒被迫硬冲 B，1/2 号位配警家反清车位闪与棺材交叉轻松收割。"
    ],
    "fallback": "若 1 号位道具全部交完 T 仍 5 人齐装推进 B 点：2 号位在包点换掉 1 人即可，1 号位退警家保命等 3 名 A 区队友极速回防。",
    "unconventional": {
      "trigger": "对手连续 3 把抢香蕉道打掉你们首杀，或己方处于半起/弱枪局无力硬刚香蕉道时立即启用。",
      "cancel": "一旦 T 习惯了你不抢香蕉道开始只派 1 人单摸，下回合立刻切回 2B 雷火闪强反打他措手不及。",
      "counter": "T 方拿到香蕉道后会趁机把警家烟和棺材烟封死；2 号位务必在三箱/一二箱与棺材之间每把换位防被一火烧死。"
    },
    "utilities": [
      "inferno-ct-deep-banana-smoke",
      "inferno-ct-half-wall-smoke",
      "inferno-molly-halfwall-ct",
      "inferno-ct-he-banana-bsite",
      "inferno-ct-molly-boiler-minipit"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              825,
              365
            ],
            [
              615,
              225
            ]
          ],
          "color": "ct",
          "label": "警家远程轮番拖B"
        },
        {
          "pts": [
            [
              615,
              225
            ],
            [
              565,
              145
            ]
          ],
          "color": "ct2",
          "label": "棺材保命交叉"
        },
        {
          "pts": [
            [
              845,
              425
            ],
            [
              735,
              585
            ],
            [
              845,
              725
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "3A满编重防"
        }
      ],
      "utils": [
        {
          "x": 465,
          "y": 445,
          "type": "smoke",
          "label": "警家香蕉道烟火雷"
        },
        {
          "x": 675,
          "y": 725,
          "type": "molotov",
          "label": "小坑锅炉火"
        }
      ],
      "markers": [
        {
          "x": 615,
          "y": 235,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 565,
          "y": 145,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 725,
          "y": 585,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Inferno CT 警家半墙烟/火与深香蕉烟",
        "url": "https://nades.ai/zh/inferno"
      }
    ],
    "adaptationNote": "单排止血神器：全套警家零暴露静态烟火雷，不拼开局反应把对手拖急躁。"
  },
  {
    "id": "inf-tac-t-pistol-banana-b-exec",
    "side": "t",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局半墙闪抢香蕉道双烟打 B",
    "subtitle": "3 半甲 + 2 香蕉道具手（$800）· 避开开局雷火 25 秒稳破 B 包",
    "players": "单排可呼 / 5 人抱团极稳",
    "timing": "手枪局开局（$800，1:55–1:20）",
    "callout": "「手枪局先在香蕉道底慢等 5 秒骗掉 CT 雷，然后给半墙闪抢车位，再封警家+棺材双烟直接 5 人一波打 B！」",
    "summary": "炼狱小镇 T 方手枪局最稳健的打 B 节奏。手枪局 CT 极爱在香蕉道开局甩双雷，T 方前排切忌开局硬吃雷——先在木板/底段等 5 秒耗过 CT 道具，再由工具人给纯左键半墙闪抢下车位，随后稳稳铺出警家烟 + 棺材烟配车位炸一箱雷平推 B 点。",
    "roles": [
      {
        "badge": "1",
        "name": "香蕉道破点手（半甲）",
        "task": "买 $650 半甲，先避开开局 CT 炸雷，吃半墙闪瞬间抢下车位并第一身位突入 B 包。"
      },
      {
        "badge": "2",
        "name": "香蕉道二号补枪（半甲）",
        "task": "买 $650 半甲，紧跟 1 号位清沙袋与石板，进 B 包第一时间清理一二箱与水池。"
      },
      {
        "badge": "3",
        "name": "香蕉道三号包匪（半甲）",
        "task": "买 $650 半甲带 C4，进点下朝香蕉道安全包，随后退回喷泉或一二箱交叉守包。"
      },
      {
        "badge": "4",
        "name": "双烟工具人（警家+棺材+闪）",
        "task": "买警家防双架烟（$300）+ 棺材烟（$300）+ 闪（$200），拿下车位后纯左键/静态稳铺 B 区双烟。"
      },
      {
        "badge": "5",
        "name": "抢香蕉雷闪手（HE+双闪）",
        "task": "买 HE（$300）+ 双闪（$400），开局给半墙抢控闪，进点前在车位补纯左键炸一箱雷逼退主守。"
      }
    ],
    "steps": [
      "【买枪分工】1/2/3 号位买半甲（$650），4 号位双烟一闪（$800），5 号位一雷双闪（$700），全员向香蕉道集结。",
      "【1:50 骗雷抢车位】前排在匪坡/香蕉道底默数 4–5 秒避开 CT 开局雷，5 号位随即给纯左键半墙闪助 1/2 号位拿下车位。",
      "【1:36 双烟+一箱雷】确认车位安全后，4 号位依次封死警家烟与棺材烟，5 号位车位纯左键扔炸一箱雷并补进点闪。",
      "【1:28 平推守包】双烟落地全员抱团冲包点清一二箱/三箱，安全下包后交叉死守警家烟边与香蕉道退路。"
    ],
    "fallback": "若 CT 手枪局直接 3 人重压香蕉道且开局连交双雷双闪：前排立刻止损撤回侧道，4 号位留烟带全队经侧道+中路转打空虚的 A 点。",
    "utilities": [
      "inferno-flash-halfwall-banana-t",
      "inferno-b-ct-boost-smoke-t",
      "inferno-b-coffins-smoke-t",
      "inferno-t-he-firstorange-car"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              105,
              675
            ],
            [
              340,
              625
            ],
            [
              472,
              465
            ],
            [
              492,
              325
            ],
            [
              505,
              225
            ]
          ],
          "color": "t",
          "label": "抢香蕉打B"
        },
        {
          "pts": [
            [
              135,
              695
            ],
            [
              365,
              645
            ],
            [
              500,
              480
            ],
            [
              520,
              345
            ]
          ],
          "color": "t2",
          "label": "道具补枪"
        },
        {
          "pts": [
            [
              340,
              625
            ],
            [
              465,
              745
            ],
            [
              565,
              755
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "遇重防转A"
        }
      ],
      "utils": [
        {
          "type": "flash",
          "x": 502,
          "y": 425,
          "label": "半墙闪"
        },
        {
          "type": "smoke",
          "x": 573,
          "y": 138,
          "label": "棺材烟"
        },
        {
          "type": "smoke",
          "x": 628,
          "y": 238,
          "label": "警家烟"
        },
        {
          "type": "he",
          "x": 456,
          "y": 261,
          "label": "一箱雷"
        }
      ],
      "markers": [
        {
          "x": 485,
          "y": 332,
          "text": "1",
          "side": "t"
        },
        {
          "x": 452,
          "y": 468,
          "text": "2",
          "side": "t"
        },
        {
          "x": 418,
          "y": 548,
          "text": "3",
          "side": "t"
        },
        {
          "x": 505,
          "y": 545,
          "text": "4",
          "side": "t"
        },
        {
          "x": 555,
          "y": 755,
          "text": "5",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Inferno 香蕉道与 B 点基础道具",
        "url": "https://nades.ai/zh/inferno/sheets"
      }
    ],
    "adaptationNote": "专门针对天梯手枪局 CT 爱砸香蕉道开局雷的节奏优化：先停 5 秒骗雷再双烟平推，全部纯左键零失误。"
  },
  {
    "id": "inf-tac-ct-pistol-banana-he-stack",
    "side": "ct",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局 3B-2A 香蕉道双雷反清",
    "subtitle": "1 钳子 + 2 半甲 + 双香蕉雷闪（$800）· 炸残半墙直接拿半图控制",
    "players": "单排可呼 / 双排 B 区炸裂",
    "timing": "手枪局开局（$800，1:55–1:15）",
    "callout": "「手枪局 3B-2A！B 区开局直接两颗手雷齐砸香蕉道，吃一颗反车位闪拉出去收残血，A 区两人大坑+马棚保命拖时间！」",
    "summary": "炼狱小镇 CT 手枪局最具统治力的开局策略。开局 3 人冲 B 在 1:47 同步砸出双高爆雷直接炸残甚至炸死抢香蕉道的 T，紧接警家反清车位闪拉出收割拿下香蕉道控制权，随后留 1 人守 B、立刻回撤 2 人形成 4A 重防锁死全场。",
    "roles": [
      {
        "badge": "1",
        "name": "香蕉道一雷手（HE+闪+P250）",
        "task": "买 HE（$300）+ 闪（$200）+ P250/双枪（$300），开局警家门框纯左键砸第一颗香蕉道消耗雷并补反车位闪。"
      },
      {
        "badge": "2",
        "name": "香蕉道二雷手（HE+半防/双闪）",
        "task": "买 HE（$300）+ 双闪（$400），与 1 号位同步倒数甩第二颗香蕉道雷，随后退回棺材补反 B 口闪。"
      },
      {
        "badge": "3",
        "name": "B 区收割/主守（钳子+深烟）",
        "task": "买拆弹器（$400）+ 深香蕉烟（$300），双雷落地后吃 1 号位闪拉出收残血，拿控后留守 B 区。"
      },
      {
        "badge": "4",
        "name": "A 大/马棚协防（半甲）",
        "task": "买 $650 半甲，站 A 大/链接靠掩体只收中路信息，绝不和 T 在中路远距对拼送人头。"
      },
      {
        "badge": "5",
        "name": "A 大坑主守（半甲）",
        "task": "买 $650 半甲，稳站大坑死角保命拖时间，等 B 区反清完立刻回撤支援 A 点。"
      }
    ],
    "steps": [
      "【买枪分工】4/5 号位买半甲（$650），3 号位拆弹器 + 烟（$700），1/2 号位各买手雷 + 闪光（$500–$800）。",
      "【1:47 同步双雷】1/2 号位在 B 警家门框与车位后倒数 3-2-1 同步砸出双高爆雷覆盖香蕉道前段与半墙。",
      "【1:44 反闪拿控】1 号位立刻补警家纯左键反清车位闪，3 号位拉出车位收割残血或确认香蕉道空无一人。",
      "【1:32 极速回防 A】确认拿下香蕉道后立刻封深香蕉烟，留 1 人看 B，1/2 号位马上经警家回撤 A 链接形成 4A 铁桶阵。"
    ],
    "fallback": "若 T 开局根本没抢香蕉道而是直接 5 人提速冲中路/二楼打 A：4/5 号位立刻交闪保命退大坑与书房，B 区 3 人无需清香蕉道全速带钳子警家回防 A。",
    "utilities": [
      "inferno-ct-he-banana-bsite",
      "inferno-flash-car-ct",
      "inferno-ct-deep-banana-smoke",
      "inferno-ct-flash-bentrance-ct"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              845,
              365
            ],
            [
              645,
              290
            ],
            [
              505,
              235
            ],
            [
              485,
              365
            ]
          ],
          "color": "ct",
          "label": "3B双雷反清"
        },
        {
          "pts": [
            [
              845,
              365
            ],
            [
              665,
              260
            ],
            [
              570,
              185
            ]
          ],
          "color": "ct2",
          "label": "棺材补闪"
        },
        {
          "pts": [
            [
              845,
              365
            ],
            [
              815,
              575
            ],
            [
              860,
              735
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "2A保命拖延"
        }
      ],
      "utils": [
        {
          "type": "he",
          "x": 481,
          "y": 460,
          "label": "双香蕉雷"
        },
        {
          "type": "flash",
          "x": 515,
          "y": 372,
          "label": "反车位闪"
        },
        {
          "type": "flash",
          "x": 465,
          "y": 288,
          "label": "反B口闪"
        }
      ],
      "markers": [
        {
          "x": 495,
          "y": 218,
          "text": "1",
          "side": "ct"
        },
        {
          "x": 575,
          "y": 180,
          "text": "2",
          "side": "ct"
        },
        {
          "x": 632,
          "y": 278,
          "text": "3",
          "side": "ct"
        },
        {
          "x": 765,
          "y": 605,
          "text": "4",
          "side": "ct"
        },
        {
          "x": 855,
          "y": 735,
          "text": "5",
          "side": "ct"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Inferno CT 香蕉道雷闪防守",
        "url": "https://nades.ai/zh/inferno/sheets"
      }
    ],
    "adaptationNote": "炼狱小镇手枪局最经典的 3B 开局抢香蕉打法，兼顾 1 钳子保障与双高爆雷威慑，拿控后秒变 4A 重防。"
  }
];

const INFERNO_PLAYSTYLES = [
  {
    "id": "inf-play-t-std-apts",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 二楼",
    "zone": "二楼",
    "title": "T A 二楼标准破点打法（烧大坑火 + 出阳台高爆闪）",
    "choice": "摸清二楼走廊无 CT 前压后，先贴绿箭头木柱纯左键烧 A 大坑清点火把死角 CT 烤出来，紧接栏杆木柱纯左键出阳台高爆闪，背闪下拉配合 A1 队友一举吞掉 A 包点。",
    "info": "上二楼前先静听走廊地板声防 CT 偷摸；烧完大坑后听坑里脚步跑向墓地还是包点，立刻报给 A1 队友。",
    "risk": "最怕没清二楼走廊盲冲被木门/锅炉房侧身打死，或者没烧大坑就裸跳阳台被大坑架死。",
    "retreat": "听到二楼门后有双人架枪或锅炉房交火时，切勿硬闯阳台，先退回侧道楼梯架防反清。",
    "utilities": [
      "inferno-t-molly-pit-apts",
      "inferno-t-flash-balcony-apts",
      "inferno-a-long-smoke-t"
    ],
    "sourceNote": "小镇 T 方二楼标准推进打法，两颗核心道具均为纯左键零跑跳。",
    "sources": [
      {
        "label": "tactician.it Inferno A 二楼烧大坑火",
        "url": "https://tactician.it/nades/inferno/pit-molly-from-aps-be53dc06"
      }
    ]
  },
  {
    "id": "inf-play-t-std-altmid",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 侧道",
    "zone": "侧道",
    "title": "T 侧道控中与 A 长封烟联动（下水抢中闪 + A 长烟）",
    "choice": "控下侧道后先在下水道石拱纯左键扔抢中闪逼退中路与锅炉房架枪，再在侧道墙角纯左键封 A 长链接烟（或中路安全位补马棚烟），掩护自己和队友无压力上 A1 或转二楼。",
    "info": "听中路有没有 CT 警家烟落地、有没有 A 大反清中路闪飞出，判断 CT 在中路和 A 大的兵力投入。",
    "risk": "侧道出中路时最容易被中路大狙或 A 大反清闪抓到侧身，千万别无闪干拉中路空地。",
    "retreat": "吃到 A 大反清中路闪立刻缩回下水道石台阶或退回侧道墙后，绝不盲目硬出中路。",
    "utilities": [
      "inferno-t-flash-topmid-underpass",
      "inferno-a-long-smoke-t",
      "inferno-a-moto-smoke-t"
    ],
    "sourceNote": "小镇 T 方侧道控图打法，全部原地左键直扔。",
    "sources": [
      {
        "label": "csnades.gg Inferno 下水道抢中路闪",
        "url": "https://csnades.gg/inferno/flashbangs/top-mid-from-underpass"
      }
    ]
  },
  {
    "id": "inf-play-t-std-banana",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 香蕉道",
    "zone": "香蕉道",
    "title": "T 香蕉道开局抢控与爆弹执行（半墙闪 + 车位火 + 一箱雷）",
    "choice": "开局停 4 秒避开 CT 雷火，用底部纯左键半墙闪 + 石阶烧车位火拿稳香蕉道；准备打 B 时电箱纯左键封警家烟、半墙烧三箱/一二箱火，车位纯左键补炸一箱雷。",
    "info": "数清 CT 在香蕉道交了几颗火雷闪——若 CT 交完深香蕉烟、半墙火和消耗雷，代表他 B 点前排道具已空。",
    "risk": "开局 1:52 抢跑冲进香蕉道极容易一颗警家消耗雷加半墙火直接残血或白给。",
    "retreat": "半墙吃闪立刻缩回木堆左侧掩体，不要在狭长通道后退挨穿。",
    "utilities": [
      "inferno-flash-halfwall-banana-t",
      "inferno-molly-car-banana-t",
      "inferno-b-ct-boost-smoke-t",
      "inferno-molly-newbox-car-t",
      "inferno-t-he-firstorange-car",
      "inferno-t-molly-coffins-halfwall"
    ],
    "sourceNote": "小镇香蕉道全纯左键抢控与清点标准流程。",
    "sources": [
      {
        "label": "nades.ai Inferno 香蕉道半墙闪（15%）",
        "url": "https://nades.ai/zh/inferno"
      }
    ]
  },
  {
    "id": "inf-play-t-std-mid-a1",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 中路",
    "zone": "中路",
    "title": "T 中路推进 A1 锅炉房与破点节奏",
    "choice": "等侧道队友封完 A 长烟并交下水抢中闪后再压上 A1，进锅炉房前先清右角、听小坑是否烧锅炉房火；等二楼大坑火落地瞬间同步拉出清包点与墓地。",
    "info": "听小坑火声和大坑反清 A1 闪声——听到反闪立刻背身 1 秒再回拉抓切枪 timing。",
    "risk": "中路无 A 长烟直接上 A1 极容易被 A 大链接步枪/大狙直接打死在过道正中。",
    "retreat": "锅炉房口起火立刻退回中路柱后等 6 秒，切忌踩火强行钻出 A1。",
    "utilities": [
      "inferno-a-long-smoke-t",
      "inferno-a-moto-smoke-t",
      "inferno-t-flash-topmid-underpass"
    ],
    "sourceNote": "中路 A1 与侧道/二楼配合的同步破点要点。",
    "sources": [
      {
        "label": "bo3.gg Inferno A1 推进要点",
        "url": "https://bo3.gg/games/cs2/maps/inferno"
      }
    ]
  },
  {
    "id": "inf-play-t-unc-apts-lurk",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · 二楼",
    "zone": "二楼",
    "title": "T A 二楼静音单摸抓回防（队友打 B 时的杀手锏）",
    "choice": "队友 4 人抢香蕉道爆弹打 B 时，你单人静步潜伏在 A 二楼或侧道绝不出声；等 B 点响起双烟与激战 4 秒后，静步摸出阳台或锅炉房偷掉 A 点回防警家的背身。",
    "info": "听到 A 包点或大坑急促切刀脚步往马棚/链接跑，就是最佳出二楼信号。",
    "risk": "队友在 B 还没交火前你就提前在二楼暴露脚步，反而把 CT 吸引留在 A 区。",
    "retreat": "偷到 1 个回防背身或占下空 A 后立刻卡住链接/马棚断回防，若 B 点已下包别盲冲警家送双杀。",
    "unconventional": {
      "trigger": "发现对手 CT A 区一听到 B 点交双烟就立刻 2–3 人全撤警家回防时收益极高。",
      "cancel": "B 点队友刚出车位就被刷屏 2 人时，立刻取消慢摸快速决定保枪或偷 A 包。",
      "counter": "谨慎的主 A 会留在大坑多架 5 秒防二楼单摸；摸出阳台前务必先瞄大坑或用阳台闪试探。"
    },
    "utilities": [
      "inferno-t-flash-balcony-apts",
      "inferno-t-molly-pit-apts"
    ],
    "sourceNote": "小镇 T 方二楼单摸变招，单排极易抓爆 CT 回防链。",
    "sources": [
      {
        "label": "bo3.gg Inferno 二楼单摸节奏",
        "url": "https://bo3.gg/games/cs2/maps/inferno"
      }
    ]
  },
  {
    "id": "inf-play-t-unc-underpass-break",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · 侧道",
    "zone": "侧道",
    "title": "T 侧道下水道瞬闪反抓 CT 压中路",
    "choice": "针对爱用 A 大反清闪前压中路的 CT，提前蹲在侧道下水道口静听脚步，等 CT 刚探出中路立刻石拱纯左键弹一颗抢中闪，闪爆瞬间反拉收割落单前压 CT。",
    "info": "听中路木箱/石板传出 CT 跑动脚步与切闪声。",
    "risk": "若中路同时有 2 名 CT 交叉推进且没白到后面补枪位，孤身拉出会被补死。",
    "retreat": "抽掉前压 CT 立刻退回侧道楼梯保命，手握 5v4 人数优势从容组织打 A 或转 B。",
    "unconventional": {
      "trigger": "CT 连续 2 把开局爱从 A 大/A1 主动压进中路拿信息时，专门设伏反抓。",
      "cancel": "中路超过 1:30 毫无动静说明 CT 缩点没前压，立刻转常规侧道封 A 长烟。",
      "counter": "CT 可能躲在锅炉房台阶背闪；反拉清中路时同步预瞄锅炉房门口。"
    },
    "utilities": [
      "inferno-t-flash-topmid-underpass",
      "inferno-a-long-smoke-t"
    ],
    "sourceNote": "小镇 T 方侧道下水道反制打法，专治爱压中路的激进 CT。",
    "sources": [
      {
        "label": "csnades.gg Inferno 下水道抢中路闪",
        "url": "https://csnades.gg/inferno/flashbangs/top-mid-from-underpass"
      }
    ]
  },
  {
    "id": "inf-play-ct-std-along",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · A大",
    "zone": "A大",
    "title": "CT A 大步枪标准控中与守链接（中路烟 + A 大反中闪）",
    "choice": "好身位开局交中路快烟（身位差则警家拱墙固定跳投封中路烟）降速，落位 A 大后卡链接与马棚交汇位；听到 T 压中路立刻贴 A 大墙角纯左键扔反清中路高爆闪，配合反拉或保命拖延。",
    "info": "看清 T 是否在侧道封 A 长链接烟、是否听到下水道闪和锅炉房脚步，第一时间决定喊大坑交锅炉火。",
    "risk": "站在 A 大明点死架中路极容易吃 T 下水道抢中闪全白被一发带走，丢掉整个链接回防通道。",
    "retreat": "一旦 A 长链接烟落地绝不混烟对枪，退回链接门洞或马棚架烟边，同时提醒大坑队友防 A1/二楼夹击。",
    "utilities": [
      "inferno-mid",
      "inferno-ct-smoke-topmid",
      "inferno-ct-flash-topmid-long",
      "inferno-ct-smoke-bentrance-moto"
    ],
    "sourceNote": "小镇 CT 步枪 A 大标准防守打法，整合纯静态中路烟与反清闪。",
    "sources": [
      {
        "label": "tactician.it Inferno CT A 大反清中路闪",
        "url": "https://tactician.it/nades/inferno/top-mid-flash-from-long-eeeaf6e0"
      }
    ]
  },
  {
    "id": "inf-play-ct-std-mid-banana-awp",
    "side": "ct",
    "style": "standard",
    "role": "CT 狙击 · 中路/香蕉道",
    "zone": "中路",
    "title": "CT 大狙开局中路 / 香蕉道双线偷人与保狙轮换",
    "choice": "根据开局身位灵活二选一：靠 B 身位去香蕉道吃队友警家反清车位闪抽一枪即退警家/棺材；靠 A 身位去中路架匪坡一枪即撤链接/马棚，绝不留原地等第二波道具把狙困死。",
    "info": "开局 5 秒一眼看清香蕉道或中路推进人数，哪怕空一枪活着撤回就是大赚。",
    "risk": "拿大狙在香蕉道车位贪架第二枪最容易吃 T 底部半墙闪+石阶车位火直接送出 $4750。",
    "retreat": "香蕉道见到半墙闪或中路见到 A 长烟落地立刻切刀退至棺材/链接深处，留满血大狙守第二条长线。",
    "utilities": [
      "inferno-flash-car-ct",
      "inferno-ct-he-banana-bsite",
      "inferno-ct-flash-topmid-long",
      "inferno-ct-smoke-topmid"
    ],
    "sourceNote": "小镇 CT 狙击中路/香蕉道防守打法，核心在「一枪即换位、绝不吃火死狙」。",
    "sources": [
      {
        "label": "bo3.gg Inferno CT 狙击位轮换指南",
        "url": "https://bo3.gg/games/cs2/maps/inferno"
      }
    ]
  },
  {
    "id": "inf-play-ct-std-pit",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · A区",
    "zone": "A大",
    "title": "CT 大小坑联防 A1 与二楼（小坑锅炉火 + 大坑反 A1 闪）",
    "choice": "守 A 坑时先在小坑备纯左键烧锅炉房火拖住 A1 提速，再退进大坑利用高低掩体与纯左键反清 A1 闪反复周旋，听到二楼脚步立刻提醒包点队友共同防阳台。",
    "info": "盯紧二楼阳台窗口有没有飞出大坑清点火与阳台高爆闪——见到火立刻提前移位至小坑或墓地防烤死。",
    "risk": "死蹲在大坑最深角听见二楼火才反应过来，极容易半血冲出被阳台+A1 两面扫死。",
    "retreat": "交完锅炉火与反清闪若包点队友已阵亡，退墓地或马棚拖时间等回防，绝不在大坑 1 打 4 硬拼到底。",
    "utilities": [
      "inferno-ct-molly-boiler-minipit",
      "inferno-ct-flash-short-pit"
    ],
    "sourceNote": "整合两颗纯左键大小坑核心防守道具。",
    "sources": [
      {
        "label": "csnades.gg Inferno 大坑反清 A1 闪",
        "url": "https://csnades.gg/inferno/flashbangs/short-from-pit"
      }
    ]
  },
  {
    "id": "inf-play-ct-std-b-banana",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · 香蕉道",
    "zone": "香蕉道",
    "title": "CT 香蕉道警家零暴露拖延套装（雷 + 火 + 烟 + 反车位闪）",
    "choice": "开局先在 B 警家门框纯左键炸香蕉道消耗雷，再衔接警家烧半墙火与警家深香蕉/半墙烟轮番封口；需要反抢时警家纯左键扔反清车位闪帮队友夺回石板。",
    "info": "听香蕉道烟后脚步是撤退转 A 还是蓄力等烟散爆弹，及时决定留 1 人还是 2 人守 B。",
    "risk": "没反清闪自己裸拉石板对枪，极易吃 T 半墙闪全白送掉 B 区大门。",
    "retreat": "道具交空后立刻退进棺材、三箱或警家保命交叉，绝不在车位裸身硬扛 T 爆弹。",
    "utilities": [
      "inferno-ct-he-banana-bsite",
      "inferno-molly-halfwall-ct",
      "inferno-flash-car-ct",
      "inferno-ct-deep-banana-smoke",
      "inferno-ct-half-wall-smoke",
      "inferno-ct-molly-car-oranges"
    ],
    "sourceNote": "小镇 B 区全纯左键/跳投防守工具箱。",
    "sources": [
      {
        "label": "tactician.it Inferno CT 警家门框炸香蕉道雷",
        "url": "https://tactician.it/nades/inferno/banana-he-from-b-site-e6272510"
      }
    ]
  },
  {
    "id": "inf-play-ct-unc-along-mid-aggro",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 步枪 · A大",
    "zone": "A大",
    "title": "CT A 大纯左键反清中路闪主动压中清侧道",
    "choice": "听清 T 主力在香蕉道纠缠超过 10 秒时，自己在 A 大墙角纯左键扔出反清中路高爆闪，直接借闪压出中路清掉单摸侧道/下水道的 T，一举查清 A 侧全空。",
    "info": "确认香蕉道爆发激烈道具交火且中路 10 秒无烟无闪时果断前压。",
    "risk": "若中路其实藏着 2 人静默等打 A，单人压过头会被侧道与匪坡两面夹死。",
    "retreat": "清到下水道口确认无人立刻停步退回链接，把「中路全空」报给全队迅速转重防 B。",
    "unconventional": {
      "trigger": "T 方连续 2 把习惯开局 3–4 人先慢控香蕉道、中路几乎放空时收益极大。",
      "cancel": "开局见到侧道下水道闪或中路多脚步立刻取消前压，退回 A 大常规架枪。",
      "counter": "T 可能在匪坡高台架狙守株待兔；压出中路绝不直视匪坡顶，只清近点与侧道口即撤。"
    },
    "utilities": [
      "inferno-ct-flash-topmid-long",
      "inferno-ct-molly-boiler-minipit"
    ],
    "sourceNote": "小镇 CT A 大主动反中变招，主动抢节奏拿半图信息。",
    "sources": [
      {
        "label": "tactician.it Inferno CT A 大反清中路闪",
        "url": "https://tactician.it/nades/inferno/top-mid-flash-from-long-eeeaf6e0"
      }
    ]
  },
  {
    "id": "inf-play-ct-unc-banana-counter-awp",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 狙击 · 中路/香蕉道",
    "zone": "香蕉道",
    "title": "CT 大狙开局警家反车位闪反抽香蕉道抢点 T",
    "choice": "针对 T 习惯开局 1:48 准时吃半墙闪抢车位的节奏，让队友在 B 警家侧纯左键扔反清车位闪，你提前在石板/警家口架狙，等闪爆瞬间反抽全白冲车位的 T 首杀，一枪得手立刻回退棺材。",
    "info": "观察到 T 连续两把都在 1:45–1:48 准时硬抢香蕉道车位时启用。",
    "risk": "若 T 提前扔深香蕉烟或石阶火落地，拿大狙硬站石板极容易被烧残或穿烟带走。",
    "retreat": "无论打中与否，开完第一枪瞬间切刀退回警家/棺材，绝不贪第二枪。",
    "unconventional": {
      "trigger": "T 方香蕉道抢控节奏固定、前排不躲 CT 警家反清车位闪时一抽一个准。",
      "cancel": "开局 1:50 已看到车位起火或深香蕉被封死，立刻退回棺材取消硬架。",
      "counter": "T 方可能故意晚 3 秒出底部等闪过；若反清闪出去无人露头，2 秒后立刻撤回警家勿站死。"
    },
    "utilities": [
      "inferno-flash-car-ct",
      "inferno-ct-he-banana-bsite",
      "inferno-ct-half-wall-smoke"
    ],
    "sourceNote": "小镇 CT 狙击香蕉道反制打法，配合 8.4% 职业高频警家反车位闪。",
    "sources": [
      {
        "label": "nades.ai Inferno CT 警家反清车位闪（8.4%）",
        "url": "https://nades.ai/zh/inferno"
      }
    ]
  }
];

const INFERNO_QUIZZES = [
  {
    "id": "inf-quiz-std-1",
    "side": "t",
    "style": "standard",
    "mode": "单排",
    "title": "你在 A 二楼准备出阳台打 A，但确定大坑死角藏着满血步枪 CT",
    "meta": [
      "1:15",
      "5v5 长枪局",
      "你的位置：A 二楼走廊",
      "手里：AK + 1 火 + 1 闪（队友在 A1）"
    ],
    "scenario": "中路队友刚把 A 长链接烟封好，准备从 A1 同步拉出。你刚摸到 A 二楼栏杆，清晰听到大坑石墙后有 CT 换弹声，大概率正死架阳台窗口等你跳出去。",
    "cue": "已知信息：大坑死角确定藏人，你手里有火和闪，正好站在 A 二楼木柱栏杆纯静态投掷位。",
    "options": [
      {
        "key": "A",
        "text": "直接从阳台大跳下去落地急停跟大坑 CT 拼谁拉枪快",
        "verdict": "high-risk",
        "verdictLabel": "高风险白给",
        "analysis": "从二楼跳下有落地硬直且空中子弹乱飞，大坑死架 CT 几乎稳稳一梭子收掉你，导致 A1 队友失去二楼协同。"
      },
      {
        "key": "B",
        "text": "先贴绿箭头木柱纯左键烧 A 大坑清点火把他逼出死角，立刻再在栏杆纯左键出阳台高爆闪，闪爆瞬间配合 A1 队友双线收割",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "小镇二楼满分操作！纯左键大坑火零暴露直接把最恶心的死角烤成火海，紧接阳台高爆闪白光包点与墓地，大坑 CT 被迫狼狈跑位瞬间被你和 A1 队友合围收掉。"
      },
      {
        "key": "C",
        "text": "听到大坑有人就直接放弃二楼，一路跑回侧道再去香蕉道",
        "verdict": "situational",
        "verdictLabel": "浪费好局",
        "analysis": "A 长烟已经封好、A1 队友已经就位，你手里现成的大坑火和阳台闪正好天克大坑，扭头就跑白白浪费整套进攻窗口。"
      }
    ],
    "takeaway": "小镇打 A 二楼绝不裸跳阳台和大坑硬拼——「二楼烧大坑火 + 出阳台高爆闪」全纯左键零暴露，先烤后闪稳吃大坑。",
    "utilities": [
      "inferno-t-molly-pit-apts",
      "inferno-t-flash-balcony-apts",
      "inferno-a-long-smoke-t"
    ]
  },
  {
    "id": "inf-quiz-std-2",
    "side": "t",
    "style": "standard",
    "mode": "双排",
    "title": "香蕉道抢完车位，但 CT 连续补警家半墙火 + 警家半墙烟锁死入口",
    "meta": [
      "1:12",
      "5v5 长枪局",
      "你的位置：香蕉道车位",
      "双排队友静摸在侧道/二楼（有烟火）"
    ],
    "scenario": "你们在香蕉道打出漂亮开局，但 CT 警家立刻补出一颗烧半墙火，紧接着又落一颗警家半墙烟，且隐约听到 2–3 名 CT 在 B 包和警家移动。",
    "cue": "已知信息：CT 至少 2–3 人重兵集中在 B 点并用火烟把香蕉道锁死，双排队友正在侧道/二楼随时能发动夹 A。",
    "options": [
      {
        "key": "A",
        "text": "等半墙火刚灭就全员闷头混半墙烟冲进 B 点跟 3 个 CT 拼命",
        "verdict": "high-risk",
        "verdictLabel": "混烟团灭",
        "analysis": "小镇香蕉道窄口混烟是全游戏最惨烈送团灭的方式，棺材+三箱+警家三线穿烟轻松刷屏。"
      },
      {
        "key": "B",
        "text": "你在车位单人卡住香蕉道继续给声音拖住 B 点 CT，立刻喊双排与带包队友转侧道/二楼封 A 长烟 + 烧大坑火直接打穿空虚的 A 点",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "最经典的小镇拉扯！香蕉道抢下来本来就有「吸走 B 区重兵」的巨大价值，留 1 人车位断后、4 人打最多 2 人的 A 包胜率远高于硬撞烟海。"
      },
      {
        "key": "C",
        "text": "所有人立刻全撤退回匪家重新等 20 秒再回香蕉道",
        "verdict": "situational",
        "verdictLabel": "白丢控图",
        "analysis": "车位没人留守的话，CT 烟散后会直接摸回香蕉道反拿信息，而且拖到最后 30 秒再打 B 更容易被残余道具拖死。"
      }
    ],
    "takeaway": "抢下香蕉道后发现 CT 交满重道具死守 B：别头铁混烟，留 1 人车位牵制、带包立刻转侧道/二楼打空 A！",
    "utilities": [
      "inferno-a-long-smoke-t",
      "inferno-t-molly-pit-apts",
      "inferno-t-flash-balcony-apts"
    ]
  },
  {
    "id": "inf-quiz-std-3",
    "side": "ct",
    "style": "standard",
    "mode": "单排",
    "title": "你守 CT A 大，1:30 看到 A 长链接烟落地且锅炉房传来多人脚步",
    "meta": [
      "1:30",
      "5v5 长枪局",
      "你的位置：A 大链接口",
      "手里：M4 + 1 闪（队友在大坑/小坑）"
    ],
    "scenario": "你在 A 大控中，1:30 T 从侧道扔出精准 A 长链接烟彻底封死你的链接视野，同时锅炉房里传出 2–3 个急促脚步声，二楼暂时安静。",
    "cue": "已知信息：T 封掉 A 长烟准备强冲 A1/锅炉房，大坑/小坑队友满血有火有闪。",
    "options": [
      {
        "key": "A",
        "text": "自己立刻强行混 A 长链接烟冲进中路找 T 拼枪",
        "verdict": "high-risk",
        "verdictLabel": "混烟白给",
        "analysis": "侧道和下水道一定有人架死 A 长烟边，混烟硬冲几乎必死，白白让出整个链接回防口。"
      },
      {
        "key": "B",
        "text": "绝不混烟，先在 A 大墙角纯左键扔反清中路闪拖住后排补枪，同时语音喊小坑队友立刻烧锅炉房火、自己退回马棚/链接口保命与大坑打交叉",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "CT A 大步枪教科书处理！反清中路闪延缓 T 中路跟进，小坑锅炉火瞬间阻断 A1 出口，你保住满血守住链接等 B 区队友回防，稳稳接住这波进攻。"
      },
      {
        "key": "C",
        "text": "直接切刀一路跑回 B 警家放弃整个 A 包点",
        "verdict": "situational",
        "verdictLabel": "过度撤退",
        "analysis": "直接把马棚和链接让出去等于卖掉大坑队友，退到马棚/链接深处架住烟边既安全又能随时支援包点。"
      }
    ],
    "takeaway": "守 CT A 大见到 A 长链接烟落地：绝不混烟白给，用反清中路闪 + 喊小坑烧锅炉房火 + 退马棚交叉拖住全队回防。",
    "utilities": [
      "inferno-ct-flash-topmid-long",
      "inferno-ct-molly-boiler-minipit",
      "inferno-ct-flash-short-pit"
    ]
  },
  {
    "id": "inf-quiz-std-4",
    "side": "ct",
    "style": "standard",
    "mode": "双排",
    "title": "你在 CT 警家拿大狙帮抢香蕉道，开局刚抽完一枪就见到半墙闪飞来",
    "meta": [
      "1:46",
      "5v5 长枪局",
      "你的位置：香蕉道石板/警家口（AWP）",
      "双排队友在 B 警家侧有火有烟"
    ],
    "scenario": "你开局靠前身位去香蕉道抽了一枪（未击杀或打残 1 人），刚拉完栓就看见 T 从香蕉道底部抛出一颗高爆半墙闪，紧接着石阶起手车位火。",
    "cue": "已知信息：T 正在发动标准闪火抢香蕉道，你手里拿的是 $4750 大狙，队友在警家手里有半墙火和半墙烟。",
    "options": [
      {
        "key": "A",
        "text": "拿大狙站在石板正中硬顶半墙闪和车位火，非要再补第二枪",
        "verdict": "high-risk",
        "verdictLabel": "必掉大狙",
        "analysis": "半墙闪一爆全白加车位火烧脚，大狙连开镜逃命的机会都没有，开局白送 $4750。"
      },
      {
        "key": "B",
        "text": "开完第一枪立刻背闪切刀退回警家/棺材，喊双排队友在警家安全位补烧半墙火 + 警家半墙烟拖延，你满血拿大狙在棺材/警家架第二条狙线",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "顶级大狙纪律！香蕉道大狙抢开局只打一枪——见反手道具秒撤，队友用零暴露警家火烟接盘，你满血退回棺材继续威慑整片 B 包。"
      },
      {
        "key": "C",
        "text": "直接切手枪硬冲进石阶火里跟对面换命",
        "verdict": "high-risk",
        "verdictLabel": "极其亏本",
        "analysis": "手里握着大狙去跟步枪换命血亏，且就算换掉 1 个也直接把大狙送给对面捡走。"
      }
    ],
    "takeaway": "小镇香蕉道大狙铁律：永远只打第一枪，见到半墙闪或车位火秒切刀退棺材/警家，绝不拿 $4750 赌第二枪。",
    "utilities": [
      "inferno-molly-halfwall-ct",
      "inferno-ct-half-wall-smoke",
      "inferno-flash-car-ct"
    ]
  },
  {
    "id": "inf-quiz-unc-1",
    "side": "t",
    "style": "unconventional",
    "mode": "单排",
    "title": "CT 每把开局 3 人重抢香蕉道砸满火雷，路人还一直去香蕉道送怎么破？",
    "meta": [
      "1:55 冻结时间",
      "比分 4-7",
      "你的位置：侧道/二楼",
      "长枪局"
    ],
    "scenario": "对手 CT 连续三回合开局 3 人砸满香蕉道消耗雷、烧半墙火和反清车位闪，己方路人非要在香蕉道对火，每把开局 10 秒就变 3v5。",
    "cue": "已知信息：CT 开局把 3 人和大量道具全砸在香蕉道，A 区开局最多只剩 2 人（大坑 + A 大）。",
    "options": [
      {
        "key": "A",
        "text": "跟着路人 5 个人一起去香蕉道跟对面雷火拼到底",
        "verdict": "high-risk",
        "verdictLabel": "送团灭",
        "analysis": "5 个人挤在香蕉道窄坡里正好一雷两火全残，白送整回合。"
      },
      {
        "key": "B",
        "text": "冻结时间一句话喊停：「对面每把 3 人重抢香蕉道！这把别进香蕉道送，全员跟我走侧道+二楼，封 A 长烟、我二楼烧大坑接阳台闪直接一波平推 A！」",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "最直接的战术惩戒！CT 在空无一人的香蕉道砸完所有雷火时，你们 5 人靠完整 A 长烟+二楼大坑火+阳台闪直接碾平只有 2 人的 A 区，立刻把对手打散。"
      },
      {
        "key": "C",
        "text": "自己不说话，默默去 A 二楼单人逛街等残局",
        "verdict": "situational",
        "verdictLabel": "错失带动",
        "analysis": "不喊停路人还会继续去香蕉道白给，一句清晰指挥带着全队走侧道打 A 胜率高十倍。"
      }
    ],
    "takeaway": "小镇对手 3 人重压香蕉道时，直接把香蕉道让给对面砸空气，全队走侧道+二楼靠大坑火和阳台闪一波平推 A。",
    "utilities": [
      "inferno-a-long-smoke-t",
      "inferno-t-molly-pit-apts",
      "inferno-t-flash-balcony-apts"
    ]
  },
  {
    "id": "inf-quiz-unc-2",
    "side": "t",
    "style": "unconventional",
    "mode": "双排",
    "title": "打 B 爆弹双烟已落、三箱已烧，但车位发现一箱死角还藏着满血主 B",
    "meta": [
      "1:08",
      "5v5 长枪局",
      "你的位置：香蕉道车位",
      "手里：AK + 1 雷（队友在半墙有 1 火）"
    ],
    "scenario": "警家防双架烟和棺材烟都已经完美封死，队友也烧掉了三箱，但前排探头看到 B 包一箱后方还蹲着一个满血主 B 准备趁你们出点刷屏。",
    "cue": "已知信息：B 点外围支援已被两颗烟切断，唯一威胁就是一箱死角主守，你人就在车位手里有雷、队友半墙有火。",
    "options": [
      {
        "key": "A",
        "text": "不管一箱，直接让前排大脚步硬冲进包点跟他拼抢",
        "verdict": "high-risk",
        "verdictLabel": "白吃刷屏",
        "analysis": "一箱掩体极佳闪身，满血 M4 面对硬冲的 T 极容易一换二甚至三杀。"
      },
      {
        "key": "B",
        "text": "原地贴车位木板角纯左键扔炸一箱雷 + 喊半墙队友补烧一二箱火，直接把他炸残烤出死角瞬间同步拉出收割下包",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "清死点教科书！车位炸一箱雷与半墙一二箱火均为零暴露纯左键，伤害叠加直接打死或逼他狼狈跳出掩体，0 阵亡稳稳拿 B。"
      },
      {
        "key": "C",
        "text": "发现一箱有人就直接放弃两颗已经封好的烟，全员退回转 A",
        "verdict": "situational",
        "verdictLabel": "白白浪费爆弹",
        "analysis": "警家和棺材烟已经落位、点里只剩孤立的一箱 CT，用现成雷火清掉即可稳赢，退走反而错失大好机会。"
      }
    ],
    "takeaway": "打小镇 B 点记住：烟封警家棺材，三箱火+一箱雷火清死点——包点只剩 1 个孤立 CT 时用纯静态雷火零损耗清掉。",
    "utilities": [
      "inferno-t-he-firstorange-car",
      "inferno-molly-oranges-car-t",
      "inferno-b-ct-boost-smoke-t"
    ]
  },
  {
    "id": "inf-quiz-unc-3",
    "side": "ct",
    "style": "unconventional",
    "mode": "单排",
    "title": "CT 半起局（MP9/沙鹰）在炼狱小镇怎么一句话喊路人摆阵翻盘？",
    "meta": [
      "1:55 冻结时间",
      "比分 5-8",
      "CT 经济约 $2200 半起局"
    ],
    "scenario": "CT 经济只够起 MP9/喷子/沙鹰+半甲+少量闪火，路人准备照常规分散站中路和香蕉道远距离跟 AK 硬拼。",
    "cue": "已知信息：小镇 A 二楼阳台下、锅炉房近角与 B 沙袋/一二箱近点是全游戏最适合冲锋枪/喷子近战伏击的地形。",
    "options": [
      {
        "key": "A",
        "text": "拿 MP9 去中路和香蕉道远距离跟对面 AK 点射对枪",
        "verdict": "high-risk",
        "verdictLabel": "白给送经济",
        "analysis": "中路和香蕉道远距离 MP9 面对 AK 几乎必被秒头，毫无翻盘点。"
      },
      {
        "key": "B",
        "text": "开麦简洁喊清：「这把半起别拼远点！3A 缩近角（阳台下+大坑+锅炉房）2B 缩沙袋和一二箱，放前点打近战收枪！」自己买冲锋枪+反清闪守近角",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "小镇半起翻盘率最高的策略！把战场全部压进 5 米近角交叉，大坑反清 A1 闪或警家反车位闪一配合，冲锋枪经常一波收掉 3 把 AK 直接翻盘。"
      },
      {
        "key": "C",
        "text": "喊 5 个人全部起沙鹰开局冲进香蕉道拼命",
        "verdict": "situational",
        "verdictLabel": "低容错赌博",
        "analysis": "香蕉道狭窄极易吃一颗手雷或半墙闪直接全军覆没。"
      }
    ],
    "takeaway": "小镇 CT 半起局就是冲锋枪与喷子的主场——放掉远距离中路与前段香蕉道，全员缩近角交叉收枪翻盘率极高。",
    "utilities": [
      "inferno-ct-flash-short-pit",
      "inferno-flash-car-ct"
    ]
  },
  {
    "id": "inf-quiz-unc-4",
    "side": "ct",
    "style": "unconventional",
    "mode": "双排",
    "title": "3v3 残局 T 刚在 A 包点下包，你和双排队友在警家/马棚准备回防",
    "meta": [
      "0:34",
      "3v3 残局",
      "你的位置：A 大/马棚",
      "队友在链接/小坑外（有闪有钳）"
    ],
    "scenario": "T 刚拿下 A 包点并完成下包，残局 3v3，敌方大概率 1 人在大坑、1 人在二楼或包点、1 人架链接。你在 A 大/马棚，双排队友在链接方向有闪和钳子。",
    "cue": "已知信息：强行单人各自露头去清大坑极易被逐个击破，必须靠双线同步加闪光打乱大坑与包点交叉。",
    "options": [
      {
        "key": "A",
        "text": "自己一个人先从马棚大脚步冲进包点去硬清大坑和二楼",
        "verdict": "high-risk",
        "verdictLabel": "逐个白给",
        "analysis": "大坑+包点+二楼三线交叉专打葫芦娃，一个人先冲必被瞬间融化。"
      },
      {
        "key": "B",
        "text": "先等链接与马棚三名队友 3 秒同步就位，喊「先清包点/链接再合围大坑！」，由大坑/链接同步交反清闪并两面拉出，清完包点立刻 1 人强拆、2 人死架大坑与二楼",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "小镇 A 区回防核心纪律！千万别单人先送给大坑，三人同步吃闪先清包点近点，建立 1 拆 2 架大坑的阵型就能逼迫大坑 CT 自己出来送人头。"
      },
      {
        "key": "C",
        "text": "看到 T 占了大坑直接 3 个人全员保枪放弃 3v3",
        "verdict": "situational",
        "verdictLabel": "过于保守",
        "analysis": "3v3 满血有钳有闪完全有一战之力，直接保枪白白送出关键局分。"
      }
    ],
    "takeaway": "小镇 A 点回防牢记：绝不一个人先去喂大坑——等链接与马棚同步吃闪清包点，1 拆 2 架逼大坑自己露头才是正解。",
    "utilities": [
      "inferno-ct-flash-short-pit",
      "inferno-ct-flash-topmid-long"
    ]
  }
];

for (const m of MAPS) {
  for (const u of m.utilities) {
    if (TIER_OVERRIDES[u.id]) u.tier = TIER_OVERRIDES[u.id];
  }
}

// Nuke (核子危机): 12 tactics (2 pistol + 4 force + 6 full) + 12 playstyles + 8 quizzes
const NUKE_TACTICS = [
  {
    "id": "nuk-tac-t-outside-line-secret",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "外场一线双烟 + 炸红箱雷过点下秘道夹 B",
    "subtitle": "核子 T 方最经典主轴 · 封出外场安全烟墙直下秘道打 B 或回拉正门",
    "players": "单排可呼 / 双排外场配合最稳",
    "timing": "长枪局开局（1:55–1:10）",
    "callout": "「我封外场一线近烟和秘道远烟，顺手黄线角炸红箱雷！烟起直接三个人贴烟下秘道夹 B，大厅两个架铁门听回防！」",
    "summary": "核子危机 T 方最高胜率标准控图。不挑出生位用卡车旁两颗固定原地跳投烟拉起经典外场一线烟墙，切死三楼与车库大狙视线，先用外场黄线角炸红箱雷消耗近点 CT，随后安全过点直下秘道掌控 B 区节奏。",
    "roles": [
      {
        "badge": "1",
        "name": "外场烟墙手",
        "task": "好身位扔外场一线快烟，身位差则站卡车后与卡车旁固定点连扔近烟+秘道远烟，再补黄线角炸红箱雷。"
      },
      {
        "badge": "2",
        "name": "外场破点下秘道",
        "task": "烟起第一时间贴烟边清红箱后与秘道楼梯，快速下到 B 地下双门听动静。"
      },
      {
        "badge": "3",
        "name": "外场补枪/架正门",
        "task": "紧跟 2 号位过外场，防 CT 从正门或车库混烟偷背身，随后同步下秘道。"
      },
      {
        "badge": "4",
        "name": "大厅/奖杯室牵制",
        "task": "在大厅与奖杯室保持脚步压力并防 CT 铁板/黄房前压，随时准备跟进打铁板夹 B。"
      },
      {
        "badge": "5",
        "name": "大厅断回防/包匪",
        "task": "前期架大厅与铁门，确认外场顺利下秘道后带包跟下秘道或从铁板汇合。"
      }
    ],
    "steps": [
      "【1:52 拉起一线烟墙】1 号位站卡车后/卡车旁原地跳投封外场近烟与秘道远烟，彻底隔断车库大狙与三楼视野。",
      "【1:44 炸红箱清近点】1 号位在 Silo 下黄线角纯左键炸红箱雷，重创躲红箱卡过点的外场 CT。",
      "【1:38 三人过点下秘道】2/3 号位借烟墙贴右侧直插秘道楼梯，切忌在烟外空地停留吃穿烟。",
      "【1:18 地下夹 B 或回正门】若 CT 重防铁板，3 人秘道直攻 B 包；若 CT 警家疯狂补防地下，立刻经铁板或回拉正门打空 A。"
    ],
    "fallback": "若刚过外场就被 CT 红箱烧大罐火 + 车库大狙双线重压打停：切勿硬穿烟送人头，退回大罐后与大厅汇合，直接转房顶闪火打 A 或奖杯室抢铁板。",
    "utilities": [
      "nuke-outside-tred-smoke-t",
      "nuke-outside-secret-smoke-t",
      "nuke-t-smoke-ctred-undersilo",
      "nuke-outside-main",
      "nuke-t-he-tred-silo",
      "nuke-t-molly-tred-undersilo",
      "nuke-outside"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              215,
              560
            ],
            [
              365,
              565
            ],
            [
              475,
              685
            ],
            [
              595,
              725
            ],
            [
              695,
              755
            ]
          ],
          "color": "t",
          "label": "贴烟下秘道"
        },
        {
          "pts": [
            [
              215,
              550
            ],
            [
              455,
              550
            ],
            [
              515,
              455
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "大厅牵制铁板"
        }
      ],
      "utils": [
        {
          "x": 570,
          "y": 690,
          "type": "smoke",
          "label": "一线近烟"
        },
        {
          "x": 650,
          "y": 705,
          "type": "smoke",
          "label": "秘道远烟"
        },
        {
          "x": 518,
          "y": 725,
          "type": "he",
          "label": "炸红箱雷"
        }
      ],
      "markers": [
        {
          "x": 430,
          "y": 665,
          "side": "t",
          "text": "1"
        },
        {
          "x": 605,
          "y": 735,
          "side": "t",
          "text": "2"
        },
        {
          "x": 685,
          "y": 755,
          "side": "t",
          "text": "3"
        },
        {
          "x": 475,
          "y": 545,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Nuke T 外场一线烟控图指南",
        "url": "https://bo3.gg/games/cs2/maps/nuke"
      },
      {
        "label": "csnades.gg Nuke 道具库",
        "url": "https://csnades.gg/nuke"
      }
    ],
    "adaptationNote": "围绕核子 T 方外场一线烟墙构建，固定点双烟+黄线雷全部纯静态稳扔。"
  },
  {
    "id": "nuk-tac-t-a-roof-exec",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "房顶天窗闪 + A 后点/横梁双火 + 铁门黄房打 A",
    "subtitle": "核子最狠标准打 A 爆弹 · 天窗火闪把三楼横梁与包点后方全烧白",
    "players": "双排房顶+黄房最爽 / 单排可一人包办房顶火闪",
    "timing": "长枪局 / 强起局（1:42–0:45）",
    "callout": "「先敲玻璃！我在房顶先烧 A 二楼横梁火和后点火，再给天窗高爆闪，黄房和铁门听到闪爆直接一起冲 A！」",
    "summary": "核子打 A 最怕三楼/横梁交叉火力和包点死角架枪。先破掉房顶天窗玻璃，由 1 人站在房顶用纯左键烧 A 二楼横梁火 + 原地跳投烧 A 后点火清空高位与死角，再补房顶天窗高爆进点闪，黄房与铁门双线同步冲点。",
    "roles": [
      {
        "badge": "1",
        "name": "房顶火闪支援手",
        "task": "上 T 房顶先破天窗玻璃，纯左键烧 A 二楼横梁火，再原地跳投补 A 后点火与天窗高爆闪，扔完从天窗或回外场断回防。"
      },
      {
        "badge": "2",
        "name": "铁门破点位",
        "task": "等 CT 开局三楼铁门烟散或直接手雷炸门，闪爆瞬间从铁门直拉包点清近点与黄房顶。"
      },
      {
        "badge": "3",
        "name": "黄房同步破点",
        "task": "先等 CT 三楼黄房防 Rush 火灭，闪爆瞬间出黄房清包点默认箱与正门方向。"
      },
      {
        "badge": "4",
        "name": "黄房包匪/补枪",
        "task": "紧跟 3 号位进 A 包快速在铁门侧/安全位下包，防三楼与正门回防。"
      },
      {
        "badge": "5",
        "name": "外场单人牵制",
        "task": "外场扔车库烟或造脚步防 CT 外场双人秒回三楼，A 点打响后卡正门抓背身。"
      }
    ],
    "steps": [
      "【1:46 骗出 CT A 道具】黄房/铁门轻造脚步骗出 CT 三楼铁门烟与黄房火，1 号位同步爬上 T 房顶破天窗。",
      "【1:32 房顶双火清场】1 号位在通风罩纯左键烧 A 二楼横梁火逼退高位 CT，随后原地跳投补 A 后点/默认火。",
      "【1:26 天窗高爆进点闪】1 号位在房顶原地跳投天窗高爆闪，白掉正门、三楼与包点直架。",
      "【1:22 黄房铁门同步冲】2/3/4 号位背闪双线拉出清空 A 包下包，5 号位在外场卡死正门与车库回防。"
    ],
    "fallback": "若铁门被 CT 三楼炸单摸烟雷 + 铁门烟连环锁死：不要硬挤铁门，改从黄房+正门夹 A，或全员直接转大厅抢铁板下 B。",
    "utilities": [
      "nuke-t-smoke-amain-troof",
      "nuke-t-molly-rafters-troof",
      "nuke-molly-asite-troof-t",
      "nuke-flash-asite-troof-t",
      "nuke-t-flash-hut-lobby",
      "nuke-squeaky",
      "nuke-t-smoke-garage-outside"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              465,
              560
            ],
            [
              520,
              558
            ],
            [
              575,
              540
            ]
          ],
          "color": "t",
          "label": "黄房冲A"
        },
        {
          "pts": [
            [
              465,
              530
            ],
            [
              518,
              495
            ],
            [
              570,
              520
            ]
          ],
          "color": "t2",
          "label": "铁门同步进A"
        },
        {
          "pts": [
            [
              455,
              635
            ],
            [
              575,
              675
            ],
            [
              585,
              622
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "外场断正门"
        }
      ],
      "utils": [
        {
          "x": 620,
          "y": 510,
          "type": "molotov",
          "label": "横梁火"
        },
        {
          "x": 585,
          "y": 488,
          "type": "molotov",
          "label": "A后点火"
        },
        {
          "x": 568,
          "y": 525,
          "type": "flash",
          "label": "天窗闪"
        }
      ],
      "markers": [
        {
          "x": 495,
          "y": 605,
          "side": "t",
          "text": "1"
        },
        {
          "x": 510,
          "y": 500,
          "side": "t",
          "text": "2"
        },
        {
          "x": 505,
          "y": 560,
          "side": "t",
          "text": "3"
        },
        {
          "x": 585,
          "y": 685,
          "side": "t",
          "text": "5"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Nuke 房顶横梁火与后点火",
        "url": "https://csnades.gg/nuke/molotovs/rafters-from-t-roof"
      },
      {
        "label": "nades.ai Nuke 房顶天窗进 A 闪（12%）",
        "url": "https://nades.ai/zh/nuke"
      }
    ],
    "adaptationNote": "全套房顶天窗火闪均为纯静态零跑动，单排一人上房顶即可为队友打出职业级清点爆弹。"
  },
  {
    "id": "nuk-tac-t-outside-garage-split",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "外场封车库烟 + 近正门烟控外场转正门夹 A",
    "subtitle": "克制 CT 外场车库大狙 · 堵死车库视野后正门与黄房双线吞 A",
    "players": "单排极好用（封车库烟即废掉车库大狙）",
    "timing": "长枪局控外场后（1:45–0:55）",
    "callout": "「对面车库架大狙！我先用外场固定点把车库门封死，黄线炸红箱雷压外场，两个人直接贴正门和黄房同步夹 A！」",
    "summary": "当 CT 狙击手每回合死架外场车库门时，常规一线烟有时会被车库侧翼提前抽掉过点人。用外场黄垃圾箱石柱固定点原地跳投直接糊死 CT 车库大门，配合炸红箱雷安全推进至蓝箱与正门，和黄房队友形成经典外场+大厅夹 A。",
    "roles": [
      {
        "badge": "1",
        "name": "外场车库烟/红箱雷",
        "task": "外场黄垃圾箱石柱原地跳投封死车库门，再补黄线角炸红箱雷清近点，带队压进正门外。"
      },
      {
        "badge": "2",
        "name": "正门突击手",
        "task": "车库烟一落立刻借掩体摸到红箱与正门口，准备和黄房同步拉进 A 包清三楼下方与包点。"
      },
      {
        "badge": "3",
        "name": "黄房/大厅破点",
        "task": "配合房顶天窗闪从黄房同步拉出，把 A 点 CT 火力全部吸引到黄房口。"
      },
      {
        "badge": "4",
        "name": "房顶闪/火支援",
        "task": "天窗补横梁火或天窗进 A 闪掩护正门与黄房双线汇合。"
      },
      {
        "badge": "5",
        "name": "秘道防绕后",
        "task": "卡住蓝箱/秘道方向防 CT 从车库烟后绕背身，包下后架死三楼与警家。"
      }
    ],
    "steps": [
      "【1:50 糊死车库大狙】1 号位在黄垃圾箱石柱角原地跳投封死 CT 车库大门，瞬间让车库大狙变瞎子。",
      "【1:42 炸红箱清外场】1 号位补黄线角炸红箱雷，2 号位顺红箱右侧清蓝箱并贴近正门。",
      "【1:26 房顶火闪开路】4 号位从房顶给横梁火与天窗闪，彻底压制三楼与包点架枪位。",
      "【1:22 正门黄房双线夹 A】2 号位进正门、3 号位出黄房同步清空 A 点下包，1/5 号位在外场断车库与警家回防。"
    ],
    "fallback": "若车库烟刚落 CT 立刻从三楼/正门双人前压外场：正门队员立刻退红箱架枪收过路费，大厅 3 人直接顺势快提空虚的铁板打 B。",
    "utilities": [
      "nuke-t-smoke-garage-outside",
      "nuke-t-smoke-garage-undersilo",
      "nuke-t-smoke-heaven-silo",
      "nuke-t-he-tred-silo",
      "nuke-t-molly-hutroof-silo",
      "nuke-outside-tred-smoke-t",
      "nuke-flash-asite-troof-t",
      "nuke-t-molly-rafters-troof"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              220,
              570
            ],
            [
              435,
              675
            ],
            [
              565,
              695
            ],
            [
              585,
              615
            ],
            [
              585,
              550
            ]
          ],
          "color": "t",
          "label": "外场转正门夹A"
        },
        {
          "pts": [
            [
              465,
              560
            ],
            [
              525,
              555
            ],
            [
              575,
              540
            ]
          ],
          "color": "t2",
          "label": "黄房同步夹A"
        }
      ],
      "utils": [
        {
          "x": 715,
          "y": 695,
          "type": "smoke",
          "label": "车库烟"
        },
        {
          "x": 520,
          "y": 720,
          "type": "he",
          "label": "炸红箱雷"
        },
        {
          "x": 575,
          "y": 525,
          "type": "flash",
          "label": "天窗闪"
        }
      ],
      "markers": [
        {
          "x": 420,
          "y": 660,
          "side": "t",
          "text": "1"
        },
        {
          "x": 585,
          "y": 635,
          "side": "t",
          "text": "2"
        },
        {
          "x": 505,
          "y": 560,
          "side": "t",
          "text": "3"
        },
        {
          "x": 495,
          "y": 605,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Nuke T 外场固定点封车库烟",
        "url": "https://csnades.gg/nuke/smokes/garage-from-outside-t-spawn"
      }
    ],
    "adaptationNote": "针对天梯 CT 外场大狙最痛快的克制手段，固定点车库烟+黄线雷无需好身位即可稳封。"
  },
  {
    "id": "nuk-tac-t-ramp-trophy-b",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "奖杯室抢铁板闪 + 烧大箱火强夺铁板打 B",
    "subtitle": "纯左键抢铁板二连 · 逼退铁板大狙与大箱步枪直通 B 包",
    "players": "单排极强（奖杯室纯左键火闪一手包办）",
    "timing": "长枪局 / 强起局（1:48–0:55）",
    "callout": "「别干拉铁板吃狙！我在奖杯室先烧铁板大箱火，再给纯左键高爆抢铁板闪，一起拿完铁板直接下坡打 B！」",
    "summary": "核子铁板是 CT 狙击手最爱的稳健防线。利用奖杯室全纯左键直扔的「烧铁板大箱火」逼出大箱后架枪位，紧接「奖杯室抢铁板自助闪」白掉整个铁板通道与坡顶，拿稳铁板后下斜坡平推 B 包点。",
    "roles": [
      {
        "badge": "1",
        "name": "奖杯室火闪手",
        "task": "等 CT 开局奖杯室防推烟散去后，站奖杯室安全位纯左键先烧铁板大箱火，紧接纯左键给抢铁板自助闪。"
      },
      {
        "badge": "2",
        "name": "铁板首拉破点",
        "task": "背奖杯室自助闪第一时间大拉进铁板清左死角、大箱与坡顶狙击位。"
      },
      {
        "badge": "3",
        "name": "铁板补枪/下坡",
        "task": "跟进补枪并快速架住铁板坡下双门方向，防止 CT 从 B 斜坡反偷。"
      },
      {
        "badge": "4",
        "name": "外场牵制/下秘道",
        "task": "开局在外场交一线烟牵制 CT 外场 2 人，听到铁板拿下立刻加速下秘道夹 B。"
      },
      {
        "badge": "5",
        "name": "大厅断 A 绕后",
        "task": "在大厅防 CT 从黄房/铁门偷奖杯室背身，全队下 B 后守好铁板坡顶。"
      }
    ],
    "steps": [
      "【1:48 确认铁板烟】先在奖杯室听 CT 是否交出铁板封奖杯室防推烟或反清闪，有烟先耐心等散或外场制造压力。",
      "【1:34 纯左键大箱火】1 号位在奖杯室纯左键烧铁板大箱火，把大箱后阴人与坡顶狙逼出掩体。",
      "【1:31 抢铁板自助闪】1 号位紧接纯左键扔出高爆抢铁板闪，2/3 号位同步大拉拿下铁板坡顶。",
      "【1:18 双线下 B 包】若 4 号位已下秘道，铁板+秘道同步双门夹 B；若仅铁板推进，快速清下斜坡直取 B 包下包。"
    ],
    "fallback": "若铁板被 CT 铁板反清奖杯室闪 + 奖杯室防推烟连续锁死：绝不混烟硬送铁板狙，立刻全员借大厅转房顶天窗火闪打空虚的 A 点。",
    "utilities": [
      "nuke-molly-bigbox-trophy-t",
      "nuke-flash-ramp-trophy-t",
      "nuke-outside-tred-smoke-t",
      "nuke-outside-secret-smoke-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              220,
              550
            ],
            [
              455,
              535
            ],
            [
              495,
              455
            ],
            [
              565,
              415
            ],
            [
              575,
              325
            ]
          ],
          "color": "t",
          "label": "奖杯室夺铁板下B"
        },
        {
          "pts": [
            [
              435,
              665
            ],
            [
              595,
              725
            ],
            [
              695,
              755
            ]
          ],
          "color": "t2",
          "dashed": true,
          "label": "外场牵制下秘道"
        }
      ],
      "utils": [
        {
          "x": 555,
          "y": 370,
          "type": "molotov",
          "label": "大箱火"
        },
        {
          "x": 585,
          "y": 350,
          "type": "flash",
          "label": "抢铁板闪"
        },
        {
          "x": 625,
          "y": 700,
          "type": "smoke",
          "label": "外场烟牵制"
        }
      ],
      "markers": [
        {
          "x": 495,
          "y": 455,
          "side": "t",
          "text": "1"
        },
        {
          "x": 545,
          "y": 410,
          "side": "t",
          "text": "2"
        },
        {
          "x": 465,
          "y": 525,
          "side": "t",
          "text": "5"
        },
        {
          "x": 585,
          "y": 720,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Nuke 奖杯室抢铁板闪（5.2%）与大箱火（2.6%）",
        "url": "https://nades.ai/zh/nuke"
      }
    ],
    "adaptationNote": "奖杯室两颗全纯左键免跳投道具直接针对铁板防线，单排控铁板极好上手。"
  },
  {
    "id": "nuk-tac-t-unc-vent-rush-b",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "开局管道快烟 + 铁门爆破速钻通风口直下 B 包",
    "subtitle": "核子最凶快节奏突袭 · 15 秒烟雾掩护直接空降 B 点打懵 CT",
    "players": "5 人抱团冲锋（强起/生态/节奏突变极强）",
    "timing": "开局提速（1:55–1:38）",
    "callout": "「这把打快的！我好身位给管道快烟，直接雷炸铁门全员冲进通风口跳 B，不跟三楼对枪直接落地占 B！」",
    "summary": "当 CT 习惯重兵布防外场与铁板、A 包只放三楼一人看守时，开局匪家管道快烟直接糊住通风口上方视野，配合手雷秒炸铁门全员提速钻管空降 B 包点，直接把 CT 外场双人甩在楼上回防不及。",
    "roles": [
      {
        "badge": "1",
        "name": "管道快烟手",
        "task": "开局直接扔通风口/管道快烟遮蔽三楼视线，随后补进大厅断黄房或跟跳通风口。"
      },
      {
        "badge": "2",
        "name": "炸门首跳尖兵",
        "task": "冲铁门直接手雷炸开铁门（或贴门拉爆），无视三楼直冲通风口钻下 B 点。"
      },
      {
        "badge": "3",
        "name": "管道连跳破点",
        "task": "紧贴 2 号位连续落管，落地第一时间清 B 包暗室与单双门。"
      },
      {
        "badge": "4",
        "name": "包匪速下包",
        "task": "带包落管后秒下 B 包，立刻架死斜坡与单门回防路线。"
      },
      {
        "badge": "5",
        "name": "外场/大厅补闪",
        "task": "外场给一颗红箱快烟制造外场动静，随后补进大厅卡铁板回防。"
      }
    ],
    "steps": [
      "【1:52 管道快烟起手】1 号位在匪家直接扔出管道/通风口快烟，烟雾精准罩住通风口遮蔽三楼枪线。",
      "【1:46 炸门提速】2 号位一颗手雷炸飞铁门，全队切冲锋枪/步枪借管道烟掩护全速钻进通风口。",
      "【1:41 空降占 B】落地后 2/3 号位秒清 B 包点与控制室，4 号位直接下包。",
      "【1:32 关门守包】第一时间拉上 B 单双门，架好通风口、铁板斜坡与双门等楼上 CT 仓促回防。"
    ],
    "fallback": "若开局三楼直接秒交铁门烟 + 炸单摸烟雷把铁门封死打残前排：立刻踩刹车停在大厅，切不可全员钻烟送雷，转奖杯室闪火快提铁板。",
    "unconventional": {
      "trigger": "CT 连续重防外场 2 人且 A 包偏向三楼一人独守、很少开局秒雷炸铁门时奇效显著。",
      "cancel": "铁门刚炸就听见三楼秒落铁门烟与反清 A 闪时立即停步转铁板。",
      "counter": "经验丰富的三楼步枪听到炸门会直接盲扫通风口烟雾并丢三楼炸单摸烟雷；首跳位务必贴烟边快落勿停顿。"
    },
    "utilities": [
      "nuke-vent",
      "nuke-squeaky",
      "nuke-t-red"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              215,
              550
            ],
            [
              455,
              535
            ],
            [
              518,
              495
            ],
            [
              560,
              565
            ]
          ],
          "color": "t",
          "label": "炸铁门速钻管道下B"
        },
        {
          "pts": [
            [
              220,
              570
            ],
            [
              440,
              675
            ],
            [
              545,
              705
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "外场红箱烟佯动"
        }
      ],
      "utils": [
        {
          "x": 555,
          "y": 575,
          "type": "smoke",
          "label": "管道快烟"
        },
        {
          "x": 525,
          "y": 710,
          "type": "smoke",
          "label": "红箱快烟"
        }
      ],
      "markers": [
        {
          "x": 300,
          "y": 555,
          "side": "t",
          "text": "1"
        },
        {
          "x": 515,
          "y": 500,
          "side": "t",
          "text": "2"
        },
        {
          "x": 558,
          "y": 565,
          "side": "t",
          "text": "3"
        },
        {
          "x": 455,
          "y": 665,
          "side": "t",
          "text": "5"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Nuke 管道/通风口快烟",
        "url": "https://nades.ai/zh/nuke"
      }
    ],
    "adaptationNote": "一局奇袭即可打乱 CT 整半场站位，强起买吹风机/MP9 效果极炸。"
  },
  {
    "id": "nuk-tac-t-unc-outside-fake-ramp",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "外场双烟假下秘道吸回防 → 奖杯室闪火快提铁板打空 B",
    "subtitle": "利用外场烟墙调虎离山 · 把铁板协防吸去秘道后直接踏平铁板",
    "players": "单排极强（外场一人演戏，四人稳拿铁板）",
    "timing": "对手铁板习惯一见外场烟就秒下 B 双门补防时（1:50–1:10）",
    "callout": "「对面外场一起烟铁板就下 B 补秘道！我一个人在外场拉一线双烟+炸红箱雷演戏，你们四个静等 6 秒奖杯室火闪直接碾平空铁板！」",
    "summary": "针对天梯最常见习惯：CT 铁板一旦听到外场起一线烟墙就会缩下 B 地下盯秘道。外场单人照常拉齐两颗一线烟并扔炸红箱雷造满声势，4 名队友在奖杯室静音等 6 秒后瞬间大箱火+抢铁板闪强吃空虚铁板，直取 B 包甚至回打空 A。",
    "roles": [
      {
        "badge": "1",
        "name": "外场单人假攻手",
        "task": "外场照常封齐一线近烟与秘道远烟+黄线角炸红箱雷，在烟边开两枪假装下秘道把 CT 铁板/外场全吸住，随后看情况断正门或跟下秘道。"
      },
      {
        "badge": "2",
        "name": "奖杯室火闪手",
        "task": "外场烟起 6 秒后纯左键烧铁板大箱火 + 纯左键抢铁板闪。"
      },
      {
        "badge": "3",
        "name": "铁板双破点",
        "task": "背闪瞬间冲垮铁板，直接控制坡顶与 B 斜坡。"
      },
      {
        "badge": "4",
        "name": "包匪速跟铁板",
        "task": "随 3 号位下 B 安全下包，此时 CT 还在外场与秘道苦等假人。"
      }
    ],
    "steps": [
      "【1:50 外场全套演戏】1 号位在卡车旁拉起经典一线近烟+秘道远烟，再交炸红箱雷，逼 CT 外场大喊「打外场下秘道了！」。",
      "【1:40 奖杯室静音等转防】其余 4 人在奖杯室全程静步不露声，等待 6 秒让 CT 铁板后撤去地下盯秘道。",
      "【1:34 奖杯室火闪提铁板】2 号位纯左键大箱火 + 抢铁板闪瞬间压穿铁板。",
      "【1:22 下 B 顺带夹秘道】占领 B 包下包后，1 号位顺秘道摸下来直接把刚赶来回防的 CT 夹死。"
    ],
    "fallback": "若外场假攻后发现铁板依然重兵未动：1 号位直接真贴烟下秘道，反而变成真的秘道+铁板双线夹 B。",
    "unconventional": {
      "trigger": "前两回合打外场时发现 CT 铁板与三楼回防极快、一见外场烟就放空铁板去蹲秘道时使用。",
      "cancel": "奖杯室刚静音就被 CT 铁板反清奖杯室闪提前摸出来查清人数时立即转真打。",
      "counter": "稳健的 CT 铁板会留 1 人死守坡顶不轻易退地下；2 号位务必先交大箱火+抢铁板闪再拉，绝不干摸。"
    },
    "utilities": [
      "nuke-outside-tred-smoke-t",
      "nuke-outside-secret-smoke-t",
      "nuke-t-he-tred-silo",
      "nuke-molly-bigbox-trophy-t",
      "nuke-flash-ramp-trophy-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              220,
              570
            ],
            [
              435,
              675
            ],
            [
              565,
              705
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "单人外场双烟佯攻"
        },
        {
          "pts": [
            [
              455,
              535
            ],
            [
              495,
              455
            ],
            [
              570,
              390
            ],
            [
              575,
              315
            ]
          ],
          "color": "t",
          "label": "4人火闪快提铁板"
        }
      ],
      "utils": [
        {
          "x": 570,
          "y": 690,
          "type": "smoke",
          "label": "外场佯攻烟"
        },
        {
          "x": 650,
          "y": 705,
          "type": "smoke",
          "label": "秘道佯攻烟"
        },
        {
          "x": 555,
          "y": 370,
          "type": "molotov",
          "label": "铁板大箱火"
        },
        {
          "x": 585,
          "y": 350,
          "type": "flash",
          "label": "抢铁板闪"
        }
      ],
      "markers": [
        {
          "x": 430,
          "y": 665,
          "side": "t",
          "text": "1"
        },
        {
          "x": 495,
          "y": 455,
          "side": "t",
          "text": "2"
        },
        {
          "x": 545,
          "y": 405,
          "side": "t",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Nuke 假外场转铁板思路",
        "url": "https://bo3.gg/games/cs2/maps/nuke"
      }
    ],
    "adaptationNote": "极度适合单排外场控图打法：单人拉齐双烟+雷，就能替队友打开空虚铁板。"
  },
  {
    "id": "nuk-tac-ct-heaven-outside-default",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "三楼步枪控 A + 铁板/外场双狙防线（1三楼-1黄房-1铁板-2外场）",
    "subtitle": "核子 CT 标准黄金阵型 · 三楼步枪与铁板/外场狙击联动防守",
    "players": "标准 5 人默认防守（单排守三楼或铁板极稳）",
    "timing": "长枪局开局默认（1:55–0:45）",
    "callout": "「标准 2A-1 铁板-2 外场！我三楼给铁门烟看黄房，铁板开局封奖杯室防推烟，外场红箱看一线烟有没有下秘道！」",
    "summary": "核子 CT 胜率最高的标准默认防守。三楼步枪包办铁门烟、黄房防 Rush 火与炸单摸烟雷稳守 A 包；铁板用原地跳投奖杯室防推烟与反清闪锁死大厅入口；外场双人用红箱烧大罐火配合车库大狙控住外场并第一时间报清秘道动向。",
    "roles": [
      {
        "badge": "1",
        "name": "三楼步枪主控",
        "task": "开局三楼纯左键封铁门烟，手里留三楼黄房火、炸单摸烟雷与反清 A 闪，一人稳控 A 包高位并随时支援外场。"
      },
      {
        "badge": "2",
        "name": "铁板狙击/主守",
        "task": "开局铁板黄柱电箱角原地跳投封奖杯室防推烟，手里留铁板反清闪守住铁板大箱，听到外场下秘道立刻下 B 斜坡防夹。"
      },
      {
        "badge": "3",
        "name": "外场车库狙击",
        "task": "开局车库/蓝箱架大罐与红箱，若 T 爬大罐立刻用外场红箱烧大罐火逼退，一线烟起及时报清过点人数。"
      },
      {
        "badge": "4",
        "name": "外场正门/红箱协防",
        "task": "和 3 号位形成外场交叉，一线烟起时防正门混烟或听秘道脚步，随时进 A 包补防。"
      },
      {
        "badge": "5",
        "name": "A 包黄房近点",
        "task": "贴黄房/包点近角配合三楼形成上下交叉，听到提速立刻保命退正门或配合三楼反清闪收割。"
      }
    ],
    "steps": [
      "【1:52 三线同步起防】1 号位三楼纯左键封铁门烟，2 号位铁板原地跳投封奖杯室防推烟，3/4 号位落位外场车库与红箱。",
      "【1:40 信息分流】外场看是否起一线烟或爬大罐（爬大罐立刻交红箱烧大罐火）；大厅听黄房/奖杯室脚步。",
      "【1:25 遇打 A 道具链】若 T 砸天窗火闪打 A，1 号位立刻三楼纯左键烧黄房口火 + 反清 A 闪，4 号位从正门包夹。",
      "【1:15 遇下秘道转防 B】外场确认 2 人以上贴烟下秘道，2 号位铁板立刻退 B 斜坡、4 号位顺通风口快速降 B 形成 3 人守 B。"
    ],
    "fallback": "若外场一线烟起且 4 号位在红箱阵亡导致外场失守：3 号位车库大狙绝不硬拼，立刻退回警家/三楼转守 A 与通道，铁板与 A 近点及时下 B 补双门。",
    "utilities": [
      "nuke-ct-squeaky-heaven",
      "nuke-ct-smoke-trophy-ramp",
      "nuke-ct-molly-silo-ctred",
      "nuke-molly-hut-heaven-ct",
      "nuke-ct-flash-asite-heaven",
      "nuke-ct-smoke-silo-ctspawn",
      "nuke-ct-molly-squeaky-heaven"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              825,
              485
            ],
            [
              665,
              485
            ]
          ],
          "color": "ct",
          "label": "三楼稳控A包"
        },
        {
          "pts": [
            [
              825,
              485
            ],
            [
              655,
              445
            ],
            [
              585,
              355
            ]
          ],
          "color": "ct2",
          "label": "铁板封奖杯室"
        },
        {
          "pts": [
            [
              825,
              505
            ],
            [
              735,
              685
            ],
            [
              645,
              705
            ]
          ],
          "color": "ct2",
          "label": "外场车库+红箱"
        }
      ],
      "utils": [
        {
          "x": 510,
          "y": 510,
          "type": "smoke",
          "label": "三楼铁门烟"
        },
        {
          "x": 540,
          "y": 420,
          "type": "smoke",
          "label": "奖杯室烟"
        },
        {
          "x": 495,
          "y": 650,
          "type": "molotov",
          "label": "红箱烧大罐火"
        },
        {
          "x": 555,
          "y": 530,
          "type": "molotov",
          "label": "黄房火"
        }
      ],
      "markers": [
        {
          "x": 655,
          "y": 485,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 585,
          "y": 355,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 725,
          "y": 695,
          "side": "ct",
          "text": "3"
        },
        {
          "x": 615,
          "y": 645,
          "side": "ct",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Nuke CT 铁板封奖杯室烟与烧大罐火",
        "url": "https://csnades.gg/nuke/smokes/trophy-from-ramp"
      }
    ],
    "adaptationNote": "全面覆盖核子 CT 三楼步枪、A 包主防以及铁板/外场狙击的标准联防职责。"
  },
  {
    "id": "nuk-tac-ct-a-utility-lockdown",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "三楼铁门烟 + 黄房火 + 炸单摸烟雷 + 反清 A 闪锁死 A 包",
    "subtitle": "三楼单人 4 颗纯左键道具连招 · 不露头即可彻底打崩 T 方快打 A",
    "players": "单排极强（三楼 1 人全包 4 颗纯左键）",
    "timing": "对手频繁冲黄房/铁门打 A 时（1:50–0:40）",
    "callout": "「对面老冲 A！我三楼有全套纯左键铁门烟、黄房火、炸单摸雷和反清闪，包点队友躲掩体听我闪出收人！」",
    "summary": "围绕三楼步枪打造的一人成军防守体系。全部 4 颗核心道具均在三楼天堂掩体后纯左键零暴露出手：先封铁门烟断侧翼，听黄房冲锋立刻烧黄房口防 Rush 火，遇管道/单摸烟直接炸烟雷破烟，最后反清 A 包闪掩护包点队友收割。",
    "roles": [
      {
        "badge": "1",
        "name": "三楼全道具主守",
        "task": "站三楼天堂依次交出纯左键铁门烟、黄房口防 Rush 火、炸 A 点单摸烟雷与反清 A 包闪，全程不吃天窗闪。"
      },
      {
        "badge": "2",
        "name": "A 包默认/正门收割位",
        "task": "前期在包点默认位补二次铁门烟，等 1 号位黄房火与三楼反清闪出手后第一时间拉出收白人。"
      },
      {
        "badge": "3",
        "name": "外场正门随时协防",
        "task": "听清外场无人下秘道后直接站正门内侧与三楼组成交叉火力。"
      }
    ],
    "steps": [
      "【1:52 封铁门断爆破】1 号位三楼纯左键先封铁门烟，堵死 T 开局炸铁门直拉。",
      "【1:38 黄房起脚步立刻烧火】听到黄房内集中脚步或敲玻璃声，1 号位纯左键直烧黄房出口火把冲锋切两截。",
      "【1:32 遇烟直接炸烟雷】若 T 扔出管道烟或黄房单摸烟，1 号位三楼纯左键砸炸单摸烟雷直接打散烟雾+炸残烟内人。",
      "【1:26 三楼反清闪收割】1 号位补三楼反清 A 包闪，2/3 号位背闪拉出清空包点。"
    ],
    "fallback": "若三楼吃到 T 房顶横梁火被逼离栏杆：绝不踩火硬架，立刻退三楼后楼梯口等火灭，切枪直架铁门与正门通道等队友回防。",
    "utilities": [
      "nuke-ct-squeaky-heaven",
      "nuke-molly-hut-heaven-ct",
      "nuke-ct-molly-asite-heaven",
      "nuke-he-lurkbreak-heaven-ct",
      "nuke-ct-flash-asite-heaven",
      "nuke-ct-flash-asite-ctspawn",
      "nuke-ct-squeaky-default",
      "nuke-ct-smoke-squeaky-ctvent",
      "nuke-ct-molly-squeaky-heaven"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              825,
              485
            ],
            [
              665,
              485
            ]
          ],
          "color": "ct",
          "label": "三楼四连道具"
        },
        {
          "pts": [
            [
              605,
              625
            ],
            [
              585,
              565
            ]
          ],
          "color": "ct2",
          "label": "正门/包点吃闪收割"
        }
      ],
      "utils": [
        {
          "x": 505,
          "y": 510,
          "type": "smoke",
          "label": "三楼铁门烟"
        },
        {
          "x": 548,
          "y": 515,
          "type": "molotov",
          "label": "黄房火"
        },
        {
          "x": 532,
          "y": 542,
          "type": "he",
          "label": "炸单摸烟雷"
        },
        {
          "x": 565,
          "y": 520,
          "type": "flash",
          "label": "三楼反A闪"
        }
      ],
      "markers": [
        {
          "x": 655,
          "y": 485,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 595,
          "y": 565,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 595,
          "y": 625,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Nuke 三楼黄房火与炸烟雷",
        "url": "https://nades.ai/zh/nuke"
      },
      {
        "label": "csnades.gg Nuke 三楼反清 A 包闪",
        "url": "https://csnades.gg/nuke/flashbangs/a-site-from-heaven"
      }
    ],
    "adaptationNote": "围绕核子 CT 三楼道具主控打造，4 颗核心道具全为纯左键零跳投。"
  },
  {
    "id": "nuk-tac-ct-unc-silo-outside-aggro",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "红箱烧大罐火 + 外场大狙双人强反外场抓过点 T",
    "subtitle": "惩治慢控外场与爱爬大罐的 T · 开局直接抢断外场控制权",
    "players": "双排外场狙+步枪极爽",
    "timing": "T 连续 2 回合在卡车/大罐慢扔外场烟或爬大罐时（1:50–1:32）",
    "callout": "「对面每把都爬大罐蹲外场扔烟！我红箱蓝墙角直接跳投烧大罐火逼他下来，车库大狙提前架好大罐底和红箱口直接抽人！」",
    "summary": "当 T 习惯慢控外场、一人爬大罐架三楼或慢拉一线烟时，CT 双人主动出击外场：步枪在蓝墙黄线角原地跳投红箱烧大罐火烤下大罐 T，车库大狙与正门协防提前锁死大罐下方与红箱通道，直接抢下外场首杀并锁死秘道。",
    "roles": [
      {
        "badge": "1",
        "name": "红箱烧大罐火/拉枪",
        "task": "开局直奔外场车库旁蓝墙黄线角原地跳投烧大罐火，扔完迅速落位红箱/蓝箱抓被迫跳罐的 T。"
      },
      {
        "badge": "2",
        "name": "外场车库大狙",
        "task": "架死大罐下沿与匪家卡车过点，烧火瞬间收掉落地或乱跑的 T。"
      },
      {
        "badge": "3",
        "name": "三楼远点补枪",
        "task": "站在三楼外窗观察外场，防止 T 趁外场交火偷偷走正门摸 A。"
      }
    ],
    "steps": [
      "【1:51 抢位外场】1 号位贴蓝墙黄线角，2 号位车库大狙提前开镜架大罐下沿。",
      "【1:46 跳投烧大罐火】1 号位原地跳投把大罐顶部烧成火海，逼迫爬罐 T 掉血跳下。",
      "【1:40 双线收过点】2 号位大狙收割落点或卡车露头 T，1 号位趁机前顶红箱查清外场人数。",
      "【1:30 拿信息速回防】一旦拿到首杀或确认外场空无一人，立刻留 1 人看外场、另一人速回 A/铁板形成 4 人重防。"
    ],
    "fallback": "若刚进蓝墙就看到 T 秒落两颗完美外场一线快烟+黄线角炸红箱雷：立刻取消前压，绝不站在红箱吃雷，退回车库与正门稳守。",
    "unconventional": {
      "trigger": "T 方连续 2 把习惯慢控外场、爬大罐架三楼或慢拉一线烟时收益极高。",
      "cancel": "开局 1:48 已见红箱快烟或外场近烟落地时立即取消前压。",
      "counter": "T 可能在匪家高台架狙反抽红箱；1 号位务必贴紧蓝墙掩体扔完火再探，切勿裸拉空地。"
    },
    "utilities": [
      "nuke-ct-molly-silo-ctred",
      "nuke-ct-molly-topmain-ctred",
      "nuke-ct-squeaky-heaven",
      "nuke-ct-smoke-silo-ctspawn",
      "nuke-ct-he-silo-amain"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              825,
              515
            ],
            [
              735,
              695
            ],
            [
              645,
              710
            ],
            [
              565,
              705
            ]
          ],
          "color": "ct",
          "label": "烧大罐后压红箱"
        },
        {
          "pts": [
            [
              825,
              515
            ],
            [
              725,
              685
            ]
          ],
          "color": "ct2",
          "label": "车库大狙架大罐底"
        }
      ],
      "utils": [
        {
          "x": 495,
          "y": 650,
          "type": "molotov",
          "label": "烧大罐火"
        }
      ],
      "markers": [
        {
          "x": 655,
          "y": 715,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 730,
          "y": 695,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 655,
          "y": 485,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Nuke CT 红箱烧大罐火",
        "url": "https://csnades.gg/nuke/molotovs/silo-from-ct-red"
      }
    ],
    "adaptationNote": "针对核子 CT 外场防守设计，主动用烧大罐火打破被动挨烟局面。"
  },
  {
    "id": "nuk-tac-ct-unc-ramp-flash-push",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "铁板反清奖杯室闪双人强压大厅偷背身",
    "subtitle": "惩治重外场慢控的 T · 铁板反闪直接穿进奖杯室和大厅拿信息",
    "players": "双排铁板+三楼极佳",
    "timing": "T 连续 2 把 4 人重外场或慢打、大厅/奖杯室只留 1 人架枪时（1:42–1:20）",
    "callout": "「对面外场起烟全挤在外面！铁板绿墙给颗纯左键反清奖杯室闪，我直接拉穿奖杯室摸大厅偷屁股！」",
    "summary": "当 T 大部队沉迷外场控图、忽略大厅防反清时，铁板先用纯左键绿墙角反清奖杯室闪白掉整个奖杯室入口，双人（或单人）果断前压清空奖杯室直插大厅，要么白嫖断后背身、要么确认大厅无人立刻把全队调去重防外场和 B 地下。",
    "roles": [
      {
        "badge": "1",
        "name": "铁板反清闪/压前",
        "task": "站铁板后绿墙角纯左键扔出反清奖杯室闪，闪爆瞬间直接拉出清控制室与奖杯室通道。"
      },
      {
        "badge": "2",
        "name": "铁板补枪/架大厅",
        "task": "紧跟 1 号位补枪，清空奖杯室后架住大厅与匪家门口，听清全图动静。"
      },
      {
        "badge": "3",
        "name": "三楼防黄房/接应",
        "task": "在三楼盯紧黄房顶与铁门，一旦奖杯室清空立刻收缩去外场与 B 地下协防。"
      }
    ],
    "steps": [
      "【1:44 听奖杯室静默】确认 T 开局没抢铁板且外场已传来烟雷声。",
      "【1:38 绿墙纯左键反闪】1 号位在铁板绿墙角纯左键扔反清奖杯室/铁板口闪。",
      "【1:36 双人拉穿奖杯室】1/2 号位同步大拉清空奖杯室与控制室，专抓拿着道具看外场的断后 T。",
      "【1:26 拿信息定调】确认大厅空城后立刻退回铁板斜坡或绕外场匪家背身，让队友放心 4 人重守 B/外场。"
    ],
    "fallback": "若准备扔反清闪时奖杯室突然飞出大箱火 + 抢铁板闪：立刻取消前压，直接改扔铁板封奖杯室防推烟锁死通道拖延。",
    "unconventional": {
      "trigger": "T 连续 2 把 4 人重外场拉烟下秘道、奖杯室缺乏架反清队员时发动。",
      "cancel": "听到奖杯室明显 2 人以上脚步或大箱火起手时立刻取消，改封奖杯室烟稳守。",
      "counter": "谨慎的 T 断后位会背闪卡在奖杯室门后墙角；清出控制室时务必逐角预瞄，勿持刀狂奔。"
    },
    "utilities": [
      "nuke-ct-flash-ramp-control",
      "nuke-ct-smoke-trophy-ramp"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              585,
              355
            ],
            [
              565,
              415
            ],
            [
              495,
              455
            ],
            [
              465,
              540
            ]
          ],
          "color": "ct",
          "label": "反闪拉穿奖杯室摸大厅"
        }
      ],
      "utils": [
        {
          "x": 570,
          "y": 385,
          "type": "flash",
          "label": "铁板反清闪"
        },
        {
          "x": 540,
          "y": 420,
          "type": "smoke",
          "label": "备用奖杯室烟"
        }
      ],
      "markers": [
        {
          "x": 585,
          "y": 355,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 565,
          "y": 395,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 655,
          "y": 485,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "tactician.it Nuke CT 铁板反清奖杯室闪",
        "url": "https://tactician.it/nades/nuke/ramp-control-flash-from-ramp-833a440d"
      }
    ],
    "adaptationNote": "针对核子 CT 铁板位设计，将防守反闪转化为拿全图信息的主动武器。"
  },
  {
    "id": "nuk-tac-t-pistol-hut-squeaky-rush",
    "side": "t",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局黄房+铁门高爆闪 5 人提速 A",
    "subtitle": "3 半甲 + 2 闪烟手（$800）· 双口同拍踩高爆闪秒吞 A 包点",
    "players": "单排可呼 / 5 人提速最稳",
    "timing": "手枪局开局（$800，1:55–1:30）",
    "callout": "「手枪局全队进大厅！3 个半甲走黄房和铁门，房顶破玻璃补天窗进 A 闪，大厅顺手弹一颗出黄房闪，同步炸门秒冲 A 包！」",
    "summary": "核子危机 T 方手枪局胜率最高的快提战术。CT 在手枪局通常把重兵分散在外场与铁板，A 包点往往只有 1–2 人。由 1 名房顶工具人打碎天窗并给进 A 高爆闪+正门烟，大厅队友补纯左键出黄房闪，3 名半甲从黄房与铁门双口同步扑出，3 秒即可融化 A 包点并下包。",
    "roles": [
      {
        "badge": "1",
        "name": "黄房破点手（半甲）",
        "task": "买 $650 半甲，抢最前身位贴黄房门，出黄房闪爆开瞬间冲出贴右清大罐后与包点。"
      },
      {
        "badge": "2",
        "name": "铁门破点手（半甲）",
        "task": "买 $650 半甲，直接开铁门与黄房同拍拉出，优先清理蓝房正门与左罐死角。"
      },
      {
        "badge": "3",
        "name": "黄房二号包匪（半甲）",
        "task": "买 $650 半甲带 C4，紧跟 1 号位清完近点后立刻贴近黄房侧下安全包。"
      },
      {
        "badge": "4",
        "name": "大厅出黄房闪/补枪手",
        "task": "买铁门烟（$300）+ 大厅闪（$200）+ P250（$300），站黄柱纯左键弹出黄房高爆闪后跟进补枪。"
      },
      {
        "badge": "5",
        "name": "房顶天窗工具人（正门烟+双闪）",
        "task": "买正门烟（$300）+ 双闪（$400），开局上梯破天窗玻璃，投正门烟与房顶天窗进 A 高爆闪后顺梯绕外场断回防。"
      }
    ],
    "steps": [
      "【买枪分工】1/2/3 号位买半甲（$650），4 号位 1 烟 1 闪 1 把 P250（$800），5 号位 1 烟 2 闪（$700）直奔房顶。",
      "【1:49 破窗铺烟】5 号位上房顶秒打碎天窗玻璃，先扔房顶封 A 正门烟隔断外场/蓝房回防视野。",
      "【1:44 双闪齐爆】4 号位在大厅黄柱纯左键弹出黄房进 A 闪，5 号位同步投天窗进 A 闪；1/2/3 号位黄房+铁门双口同时拉出。",
      "【1:34 下包守包】迅速清完包点与三楼露头 CT 下包，留 1 人卡黄房顶/门内，5 号位外场/房顶听正门回防打背身。"
    ],
    "fallback": "若 CT 开局三楼立刻封铁门烟+反清闪且 A 包站满 3 人硬拖：铁门队员直接顺手破管道，全队顺管跳下 B 包点打时间差下包。",
    "utilities": [
      "nuke-t-flash-hut-lobby",
      "nuke-flash-asite-troof-t",
      "nuke-squeaky",
      "nuke-t-smoke-amain-troof"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              205,
              560
            ],
            [
              450,
              560
            ],
            [
              525,
              558
            ],
            [
              585,
              540
            ]
          ],
          "color": "t",
          "label": "黄房主冲A"
        },
        {
          "pts": [
            [
              205,
              540
            ],
            [
              440,
              520
            ],
            [
              515,
              495
            ],
            [
              575,
              515
            ]
          ],
          "color": "t2",
          "label": "铁门同步出"
        },
        {
          "pts": [
            [
              225,
              585
            ],
            [
              415,
              620
            ],
            [
              510,
              645
            ],
            [
              590,
              685
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "房顶断回防"
        }
      ],
      "utils": [
        {
          "type": "flash",
          "x": 548,
          "y": 572,
          "label": "出黄房闪"
        },
        {
          "type": "flash",
          "x": 589,
          "y": 486,
          "label": "天窗闪"
        },
        {
          "type": "smoke",
          "x": 645,
          "y": 622,
          "label": "正门烟"
        }
      ],
      "markers": [
        {
          "x": 512,
          "y": 565,
          "text": "1",
          "side": "t"
        },
        {
          "x": 495,
          "y": 490,
          "text": "2",
          "side": "t"
        },
        {
          "x": 438,
          "y": 548,
          "text": "3",
          "side": "t"
        },
        {
          "x": 465,
          "y": 618,
          "text": "4",
          "side": "t"
        },
        {
          "x": 412,
          "y": 482,
          "text": "5",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Nuke 房顶与大厅打 A 道具",
        "url": "https://nades.ai/zh/nuke/sheets"
      }
    ],
    "adaptationNote": "核子手枪局最直接的 5 人黄房+铁门夹 A 打法，利用 1 名房顶工具人封正门+给天窗闪，近距离格洛克优势拉满。"
  },
  {
    "id": "nuk-tac-ct-pistol-a-heaven-ramp",
    "side": "ct",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局 3A-1铁板-1外场三楼雷闪守 A",
    "subtitle": "1 钳子 + 3 半甲 + 三楼铁门烟雷闪（$800）· 稳锁黄房铁门快攻",
    "players": "单排默认 / 双排 A 包极稳",
    "timing": "手枪局开局（$800，1:55–1:15）",
    "callout": "「手枪局 3A-1铁板-1外场！三楼直接纯左键封铁门配反清闪，外场只收一线烟和蓝房信息，铁板听奖杯室脚步随时反闪！」",
    "summary": "核子危机 CT 手枪局防黄房/铁门 Rush A 兼顾外场的黄金 3-1-1 阵型。三楼工具人 $800 买齐铁门烟 + 反清 A 包闪 + A 炸烟雷，全部纯左键零失误直接掐断 T 的 A 区提速；A 包双人交叉架黄房，铁板与外场各自保命收信息极速支援。",
    "roles": [
      {
        "badge": "1",
        "name": "三楼全道具主控（烟+闪+雷）",
        "task": "买铁门烟（$300）+ 反清闪（$200）+ HE（$300），开局纯左键无声封铁门，听破门/出黄房立刻补反清闪与炸烟雷。"
      },
      {
        "badge": "2",
        "name": "A 包大罐主守（半甲）",
        "task": "买 $650 半甲，站大罐后/二楼梯下吃三楼反清闪接黄房出点，绝不贴门硬换。"
      },
      {
        "badge": "3",
        "name": "蓝房/正门协防（钳子+烟）",
        "task": "买拆弹器（$400）+ 烟（$300），兼看外场蓝房门与黄房侧面，确保全队必有钳子且秒援 A 包。"
      },
      {
        "badge": "4",
        "name": "铁板单防位（半甲/反清闪）",
        "task": "买 $650 半甲，站绿墙/大箱听奖杯室脚步，防快冲铁板下 B，确认打 A 迅速经管道或三楼支援。"
      },
      {
        "badge": "5",
        "name": "外场信息位（半甲）",
        "task": "买 $650 半甲，站车库/红箱收大罐与红箱视野，不与多人硬拼，确认打 A 立刻由蓝房夹击包点。"
      }
    ],
    "steps": [
      "【买枪分工】2/4/5 号位买半甲（$650），3 号位拆弹器 + 烟（$700），1 号位烟 + 闪 + 手雷（$800）直上三楼。",
      "【1:50 封死铁门】1 号位三楼天堂纯左键封铁门烟阻断直出与偷管，2/3 号位在包点与蓝房形成交叉架黄房口。",
      "【1:42 反闪收割】听见黄房破点或天窗玻璃碎裂，1 号位立刻纯左键扔三楼反清 A 包闪，2/3 号位同步拉出刷屏。",
      "【1:25 上下联防】若 T 强下管道或外场封烟下秘道，4 号位直接退 B 斜坡卡死包点，3 号位带钳子带队有序回防 B。"
    ],
    "fallback": "若 T 开局直接外场起双烟 5 人下秘道打 B：4 号位立刻退守 B 包单门/窗后保命拖延，三楼与外场队友沿铁板+秘道两路包夹回防。",
    "utilities": [
      "nuke-ct-squeaky-heaven",
      "nuke-ct-flash-asite-heaven",
      "nuke-he-lurkbreak-heaven-ct",
      "nuke-ct-flash-ramp-control"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              835,
              485
            ],
            [
              705,
              488
            ],
            [
              662,
              495
            ]
          ],
          "color": "ct",
          "label": "三楼道具主控"
        },
        {
          "pts": [
            [
              835,
              485
            ],
            [
              715,
              585
            ],
            [
              610,
              620
            ]
          ],
          "color": "ct2",
          "label": "蓝房/包点交叉"
        },
        {
          "pts": [
            [
              835,
              485
            ],
            [
              710,
              365
            ],
            [
              585,
              320
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "铁板单防信息"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 508,
          "y": 525,
          "label": "铁门烟"
        },
        {
          "type": "flash",
          "x": 588,
          "y": 510,
          "label": "三楼反清闪"
        },
        {
          "type": "flash",
          "x": 599,
          "y": 364,
          "label": "铁板闪"
        }
      ],
      "markers": [
        {
          "x": 668,
          "y": 495,
          "text": "1",
          "side": "ct"
        },
        {
          "x": 585,
          "y": 578,
          "text": "2",
          "side": "ct"
        },
        {
          "x": 618,
          "y": 642,
          "text": "3",
          "side": "ct"
        },
        {
          "x": 575,
          "y": 302,
          "text": "4",
          "side": "ct"
        },
        {
          "x": 742,
          "y": 690,
          "text": "5",
          "side": "ct"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Nuke CT 三楼与铁板防守道具",
        "url": "https://nades.ai/zh/nuke/sheets"
      }
    ],
    "adaptationNote": "核子 CT 手枪局 3-1-1 实用阵型，三楼全纯左键道具零暴露稳克黄房铁门 Rush，同时保留完整钳子回防链。"
  }
];

const NUKE_PLAYSTYLES = [
  {
    "id": "nuk-play-t-std-outside",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 外场",
    "zone": "外场",
    "title": "T 外场标准主控（一线双烟 / 车库烟 + 黄线角炸红箱雷）",
    "choice": "好身位直接出外场一线快烟，身位差则稳站卡车后/卡车旁原地跳投拉齐近烟+秘道远烟（对面车库架大狙时直接换外场固定点车库烟），进外场前先在 Silo 黄线角纯左键炸红箱雷清近点再下秘道。",
    "info": "听车库大狙有没有开枪、正门有没有前压脚步、以及红箱是否吃到 CT 烧大罐火，据此决定下秘道夹 B 还是回拉正门打 A。",
    "risk": "一线烟没封严留出缝隙直接大步跑过外场，极易被车库或三楼大狙一枪抽死。",
    "retreat": "外场烟快散前若未能下秘道或被双人前压逼退，果断退回大罐与大厅转房顶打 A 或抢铁板，绝不在空旷外场硬对枪。",
    "utilities": [
      "nuke-outside-tred-smoke-t",
      "nuke-outside-secret-smoke-t",
      "nuke-t-smoke-garage-outside",
      "nuke-t-he-tred-silo"
    ],
    "sourceNote": "核子 T 方外场控图标准打法，固定点烟雷全部免身位稳扔。",
    "sources": [
      {
        "label": "csnades.gg Nuke T 外场车库烟与炸红箱雷",
        "url": "https://csnades.gg/nuke"
      }
    ]
  },
  {
    "id": "nuk-play-t-std-roof-a",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · A区",
    "zone": "A区",
    "title": "T 房顶天窗火闪辅助（纯左键横梁火 + 后点火 + 天窗闪）",
    "choice": "队友准备打 A 时主动爬上 T 房顶先破天窗玻璃：站在银色通风罩纯左键烧 A 二楼横梁火，紧接原地跳投补 A 后点火与天窗高爆闪，一人把整个 A 包高位烧空闪白。",
    "info": "从天窗听清包点内有无 CT 交黄房火或铁门烟，及时报给黄房队友踩点冲锋。",
    "risk": "站在房顶太久不防外场，容易被 CT 车库大狙或大罐顶侧身抽掉。",
    "retreat": "扔完火闪立刻下房顶走大厅补枪或跳大罐断外场，切忌在房顶原地发呆。",
    "utilities": [
      "nuke-t-molly-rafters-troof",
      "nuke-molly-asite-troof-t",
      "nuke-flash-asite-troof-t"
    ],
    "sourceNote": "核子单排打 A 最具决定性的辅助打法，全纯静态零跑动。",
    "sources": [
      {
        "label": "csnades.gg Nuke 房顶烧横梁火",
        "url": "https://csnades.gg/nuke/molotovs/rafters-from-t-roof"
      }
    ]
  },
  {
    "id": "nuk-play-t-std-ramp",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 铁板",
    "zone": "铁板",
    "title": "T 奖杯室纯左键抢铁板（大箱火 + 抢铁板自助闪）",
    "choice": "绝不干拉铁板给 CT 狙送头：先在奖杯室确认无 CT 防推烟，随后纯左键烧铁板大箱火逼出掩体，紧接纯左键给高爆抢铁板自助闪直接拉出夺下坡顶。",
    "info": "听清铁板是否交了奖杯室烟或反清闪——CT 交完两颗道具手里就空了，烟散二波抢必拿。",
    "risk": "吃 CT 铁板反清奖杯室闪后傻站门框硬对，极易被大狙直接穿死。",
    "retreat": "听到铁板反清闪声立刻缩回奖杯室门后墙角避闪，等闪完再反手交火闪重抢。",
    "utilities": [
      "nuke-molly-bigbox-trophy-t",
      "nuke-flash-ramp-trophy-t"
    ],
    "sourceNote": "奖杯室两颗全纯左键直扔，单排最稳抢铁板连招。",
    "sources": [
      {
        "label": "nades.ai Nuke 奖杯室抢铁板闪与大箱火",
        "url": "https://nades.ai/zh/nuke"
      }
    ]
  },
  {
    "id": "nuk-play-t-std-secret-b",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 外场 / B区",
    "zone": "外场",
    "title": "T 外场过点下秘道后的 B 地下节奏掌控",
    "choice": "借助一线烟墙下到秘道地下后不要急着开双门送头：先贴双门听清 B 包内脚步与单门动静，若只有 1 人且铁板队友给上压力，立刻双门+铁板同步夹 B；若发现 B 地下蹲了 3 人，直接静音回拉外场正门打空 A。",
    "info": "地下通道脚步声穿透力极强，站在秘道楼梯底就能听清 B 包、单门与通风口落人的全部动静。",
    "risk": "孤身一人直接大步拉开双门撞进 B 包 2 人交叉网，白白浪费外场双烟的巨大优势。",
    "retreat": "听清 B 地下重防立刻沿秘道楼梯静步退回蓝箱/正门，打 A 一打一个准。",
    "utilities": [
      "nuke-outside-secret-smoke-t",
      "nuke-outside-main",
      "nuke-t-smoke-garage-outside"
    ],
    "sourceNote": "核子 T 方外场下秘道打法，下秘道是拿主动权而非盲目送 B。",
    "sources": [
      {
        "label": "bo3.gg Nuke 秘道地下转点原则",
        "url": "https://bo3.gg/games/cs2/maps/nuke"
      }
    ]
  },
  {
    "id": "nuk-play-t-unc-vent-dive",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · A区",
    "zone": "A区",
    "title": "T 管道快烟单摸跳通风口偷 B / 断回防",
    "choice": "队友在外场造大动静时，你用开局管道快烟遮住三楼视野，迅速炸铁门钻进通风口直接落 B 暗室，专偷从铁板下 B 或从警家跑去外场的 CT 背身。",
    "info": "听清 A 包是否只剩三楼 1 人、B 地下有无脚步，落管瞬间先看 B 斜坡再看单门。",
    "risk": "三楼直接用炸单摸烟雷破掉管道烟会让你暴露在半空中无处可躲。",
    "retreat": "若铁门一炸就听到三楼丢烟雷或反清闪，立刻退回大厅转奖杯室，绝不硬跳管。",
    "unconventional": {
      "trigger": "CT 连续 2 把把重兵押在外场，A 包只留三楼一人独守时奇效显著。",
      "cancel": "一旦铁门遭遇三楼铁门烟+炸烟雷拦截立刻停止钻管。",
      "counter": "三楼步枪可能贴栏杆专扫管道烟；进门后走烟雾外沿第一时间入管不停顿。"
    },
    "utilities": [
      "nuke-vent",
      "nuke-squeaky"
    ],
    "sourceNote": "核子单排最经典的节奏突变打法，一局就能逼 CT 回缩重防 A。",
    "sources": [
      {
        "label": "nades.ai Nuke 管道与铁门快烟",
        "url": "https://nades.ai/zh/nuke"
      }
    ]
  },
  {
    "id": "nuk-play-t-unc-outside-lurk-main",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · 外场",
    "zone": "外场",
    "title": "T 外场单人烟后静摸正门偷三楼与回防背身",
    "choice": "队友在铁板或黄房起总攻时，你单人在外场扔一颗车库烟或红箱近烟，自己并不下秘道而是静步贴红箱绕进正门外侧，等 A/B 交火 3 秒后静摸进正门收掉三楼下梯与车库回防背身。",
    "info": "听车库大狙切刀往警家/铁板跑的急促脚步就是正门出击的完美信号。",
    "risk": "过早踩出外场脚步会被正门协防提前架死。",
    "retreat": "摸进正门拿到 1 个回防击杀后立刻卡住正门箱后架警家，绝不贪追警家送残局。",
    "unconventional": {
      "trigger": "发现 CT 外场一听到铁板/黄房打响就全员撤回车库和警家回防时收益拉满。",
      "cancel": "若外场持续有 CT 贴红箱或烧大罐火主动清点，改为正面配合队友夹击。",
      "counter": "谨慎的 CT 会在正门内侧留人防摸；拉进正门先预瞄右侧包点箱和正门死角。"
    },
    "utilities": [
      "nuke-t-smoke-garage-outside",
      "nuke-outside-tred-smoke-t",
      "nuke-t-he-tred-silo"
    ],
    "sourceNote": "核子 T 方外场单摸变招，外场烟既能掩护下秘道也能掩护单摸正门。",
    "sources": [
      {
        "label": "bo3.gg Nuke 外场正门单摸思路",
        "url": "https://bo3.gg/games/cs2/maps/nuke"
      }
    ]
  },
  {
    "id": "nuk-play-ct-std-heaven",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · 三楼",
    "zone": "三楼",
    "title": "CT 三楼步枪标准全能守法（铁门烟 + 黄房火 + 炸烟雷 + 反清闪）",
    "choice": "开局三楼天堂纯左键先封铁门烟断爆破，随后留在三楼高点听黄房与天窗玻璃声；听到黄房提速立刻纯左键烧黄房口火，遇管道/单摸烟直接炸烟雷破烟，再补纯左键反清 A 包闪带包点队友清场。",
    "info": "三楼视野纵览整个 A 包、黄房顶与外场一角，要第一时间向铁板和外场报清黄房玻璃碎裂数与外场一线烟。",
    "risk": "死贴三楼栏杆一动不动极易吃 T 房顶横梁火或天窗高爆闪白掉被黄房秒杀。",
    "retreat": "听到天窗碎裂+火落地立刻退进三楼楼梯拐角避火避闪，切枪架铁门与包点箱后再出来收割。",
    "utilities": [
      "nuke-ct-squeaky-heaven",
      "nuke-molly-hut-heaven-ct",
      "nuke-he-lurkbreak-heaven-ct",
      "nuke-ct-flash-asite-heaven",
      "nuke-ct-molly-squeaky-heaven"
    ],
    "sourceNote": "核子 CT 步枪三楼标准防守打法，四颗核心道具全为纯左键。",
    "sources": [
      {
        "label": "nades.ai Nuke 三楼防守道具",
        "url": "https://nades.ai/zh/nuke"
      }
    ]
  },
  {
    "id": "nuk-play-ct-std-ramp-awp",
    "side": "ct",
    "style": "standard",
    "role": "CT 狙击 · 铁板",
    "zone": "铁板",
    "title": "CT 铁板大狙稳守（奖杯室防推烟 + 绿墙反清闪）",
    "choice": "开局铁板后黄柱电箱原地跳投封奖杯室防推烟拖慢 T 抢铁板节奏，在铁板后大箱、绿墙与斜坡之间轮换架狙；若 T 烟散想抢铁板，先退绿墙纯左键扔反清奖杯室闪再探头抽人。",
    "info": "除了听奖杯室脚步，还要时刻留心外场队友报「下秘道人数」——只要 2 人下秘道，立刻切刀退下 B 斜坡抢占 B 地下狙位。",
    "risk": "死蹲铁板大箱后不换位极易吃 T 奖杯室烧大箱火 + 抢铁板闪直接白给 $4750。",
    "retreat": "吃到大箱火或奖杯室闪瞬间立刻后撤下 B 斜坡，保住满血大狙在 B 双门/暗室打第二条防线。",
    "utilities": [
      "nuke-ct-smoke-trophy-ramp",
      "nuke-ct-flash-ramp-control",
      "nuke-ct-molly-dark-bramp",
      "nuke-ct-he-dark-bramp"
    ],
    "sourceNote": "核子 CT 狙击铁板防守打法，烟闪齐备退守 B 斜坡极稳。",
    "sources": [
      {
        "label": "csnades.gg Nuke CT 铁板封奖杯室烟",
        "url": "https://csnades.gg/nuke/smokes/trophy-from-ramp"
      }
    ]
  },
  {
    "id": "nuk-play-ct-std-outside-awp",
    "side": "ct",
    "style": "standard",
    "role": "CT 狙击 · 外场",
    "zone": "外场",
    "title": "CT 外场大狙控线（车库架过点 + 红箱烧大罐火）",
    "choice": "开局车库门口或蓝箱架 T 匪家卡车过点与大罐顶一枪（开完即缩不贪第二枪）；对面爱爬大罐直接用红箱蓝墙角原地跳投烧大罐火烤退，若 T 拉起外场一线烟墙立刻报人数并转守车库侧翼或警家/正门防夹。",
    "info": "精准报出「一线烟落了、过点至少 X 人往秘道走」比自己拼命穿烟更值钱。",
    "risk": "T 封外场车库烟后还站在烟边硬穿，极易被摸到正门/蓝箱的 T 一枪带走。",
    "retreat": "一旦车库烟或一线双烟彻底隔绝外场视野，果断切刀退警家/三楼或下秘道后方，换一条干净狙线。",
    "utilities": [
      "nuke-ct-molly-silo-ctred",
      "nuke-ct-squeaky-default",
      "nuke-ct-smoke-silo-ctspawn",
      "nuke-ct-he-silo-amain"
    ],
    "sourceNote": "核子 CT 狙击外场防守打法，绝不跟一线烟盲赌。",
    "sources": [
      {
        "label": "csnades.gg Nuke CT 红箱烧大罐火",
        "url": "https://csnades.gg/nuke/molotovs/silo-from-ct-red"
      }
    ]
  },
  {
    "id": "nuk-play-ct-std-asite-default",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · A区",
    "zone": "A区",
    "title": "CT A 包默认位与三楼上下交叉补防",
    "choice": "在 A 包默认箱与黄房侧面轮换，开局三楼烟散后由你在包点默认位纯左键二次补铁门烟，吃到天窗火或闪时第一时间躲进默认箱后听三楼队友反清闪同步拉出收割。",
    "info": "盯紧通风口盖子与黄房门声，第一时间告诉三楼是「假破玻璃」还是「真冲黄房」。",
    "risk": "和三楼站成一条直线被 T 房顶一颗天窗高爆闪同时双白。",
    "retreat": "包点吃双火站不住脚时果断退进正门或钻通风口下 B 保命，等队友合围回防。",
    "utilities": [
      "nuke-ct-squeaky-default",
      "nuke-ct-flash-asite-heaven",
      "nuke-he-lurkbreak-heaven-ct"
    ],
    "sourceNote": "A 包近点与三楼上下呼应的经典双人防守节奏。",
    "sources": [
      {
        "label": "nades.ai Nuke CT A 包默认补铁门烟",
        "url": "https://nades.ai/zh/nuke"
      }
    ]
  },
  {
    "id": "nuk-play-ct-unc-heaven-drop-vent",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 步枪 · 三楼",
    "zone": "三楼",
    "title": "CT 三楼听外场下秘道秒跳通风口抢先包死 B 地下",
    "choice": "外场队友一旦报出「一线烟落、至少 3 人下秘道」，且大厅一片死寂：你在三楼把铁门烟交完后立刻下梯顺通风口 4 秒空降 B 地下，比 T 从秘道跑进双门还快 2 秒，和铁板狙直接在 B 点摆出 3 人口袋阵。",
    "info": "必须先确认大厅与黄房没有 T 埋伏再跳通风口，否则落地瞬间可能被假外场偷空 A。",
    "risk": "误判假外场提前弃 A 跳 B，导致 T 直接走黄房轻松白拿空 A 包。",
    "retreat": "下到 B 发现秘道 8 秒还没开双门，立刻喊铁板看地下、自己沿铁板快跑回 A 补位。",
    "unconventional": {
      "trigger": "外场队友实锤看见或听到 3 名以上 T 冲下秘道楼梯且黄房无任何动静时发动。",
      "cancel": "外场只见烟没见人数或大厅传来敲玻璃声时死守三楼不动。",
      "counter": "T 会在大厅留 1 名断后抓空 A；A 包近点队友应暂留正门听大厅，等 B 地下响枪再全员转下。"
    },
    "utilities": [
      "nuke-ct-squeaky-heaven",
      "nuke-ct-flash-ramp-control",
      "nuke-ct-molly-dark-bramp",
      "nuke-ct-he-dark-bramp"
    ],
    "sourceNote": "核子 CT 三楼速降变招，善用核子上下层极速转点优势。",
    "sources": [
      {
        "label": "bo3.gg Nuke CT 通风口极速转 B 思路",
        "url": "https://bo3.gg/games/cs2/maps/nuke"
      }
    ]
  },
  {
    "id": "nuk-play-ct-unc-ramp-aggressive",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 狙击 · 铁板",
    "zone": "铁板",
    "title": "CT 铁板开局反清闪前顶控制室偷慢控大厅 T",
    "choice": "对手连续两把放空铁板去重打外场时，开局不交奖杯室烟，直接贴铁板绿墙纯左键扔反清奖杯室闪，切步枪/手枪闪身拉穿控制室直看奖杯室与大厅，白嫖信息甚至拿首杀后秒退。",
    "info": "只要清完控制室确认大厅安静，全队立刻安心把兵力倾泻到外场与 B 地下。",
    "risk": "碰巧遇到 T 这把提速奖杯室抢铁板，前顶无掩体容易 1 换 0 送掉铁板。",
    "retreat": "拿完首杀或看到 2 人以上立刻扔烟或退回铁板斜坡保命，绝不恋战追进大厅。",
    "unconventional": {
      "trigger": "T 连续 2 回合完全不抢铁板、专注外场控图时打一次节奏反击。",
      "cancel": "开局 1:48 就听到奖杯室急促脚步声时直接改封奖杯室防推烟稳守。",
      "counter": "T 断后位可能背闪躲奖杯室墙角；只清控制室门口与通道，拿不到人立刻收脚撤回。"
    },
    "utilities": [
      "nuke-ct-flash-ramp-control",
      "nuke-ct-smoke-trophy-ramp"
    ],
    "sourceNote": "核子 CT 铁板主动前压变招，避免每把死蹲大箱被对手摸透。",
    "sources": [
      {
        "label": "tactician.it Nuke 铁板反清闪",
        "url": "https://tactician.it/nades/nuke/ramp-control-flash-from-ramp-833a440d"
      }
    ]
  }
];

const NUKE_QUIZZES = [
  {
    "id": "nuk-quiz-std-1",
    "side": "t",
    "style": "standard",
    "mode": "单排",
    "title": "你想控外场下秘道，但对面大狙每把死架车库，外场身位又差怎么打？",
    "meta": [
      "1:52",
      "5v5 长枪局",
      "你的位置：匪家后排身位（外场）",
      "手里：AK + 1 烟 + 1 雷"
    ],
    "scenario": "这把你想打自己熟悉的外场控图，但出生在匪家后排抢不到快烟身位，且对面 CT 大狙前两回合一直在车库门口架过点，已经连抽了两个路人。",
    "cue": "已知信息：你手里有烟有雷，知道卡车旁固定点一线烟与黄垃圾箱石柱固定点车库烟，均不挑出生位。",
    "options": [
      {
        "key": "A",
        "text": "硬着头皮从大罐侧面干拉跟车库大狙对枪",
        "verdict": "high-risk",
        "verdictLabel": "大概率白给",
        "analysis": "外场开阔地长枪干拉架死点的车库大狙胜率极低，送出首杀整局外场直接瘫痪。"
      },
      {
        "key": "B",
        "text": "在黄垃圾箱石柱原地跳投直接封死车库烟（或配合队友拉卡车旁固定点一线双烟），再补 Silo 黄线角炸红箱雷，零风险安全过点转正门或下秘道",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "标准满分外场控图！不依赖出生位，一颗固定点车库烟直接废掉 $4750 大狙，再靠黄线角炸红箱雷压退近点 CT，把主动权牢牢抓在手里。"
      },
      {
        "key": "C",
        "text": "外场直接不管了，干脆一个人蹲在匪家等队友去冲黄房送完再打残局",
        "verdict": "situational",
        "verdictLabel": "浪费主控位",
        "analysis": "核子完全放弃外场会让 CT 4 人锁死大厅和铁板，T 进攻空间极度窒息。"
      }
    ],
    "takeaway": "核子外场出生位差且对面车库有狙时，用固定点车库烟或卡车旁一线烟 + 黄线角炸红箱雷破局，绝不干拉送狙。",
    "utilities": [
      "nuke-t-smoke-garage-outside",
      "nuke-outside-tred-smoke-t",
      "nuke-t-he-tred-silo"
    ]
  },
  {
    "id": "nuk-quiz-std-2",
    "side": "t",
    "style": "standard",
    "mode": "双排",
    "title": "你们准备打 A，但对面三楼步枪每把都在横梁和包点后点收割黄房队友",
    "meta": [
      "1:42",
      "5v5 长枪局",
      "你的位置：T 房顶（有 1 火 + 1 闪）",
      "双排队友在黄房"
    ],
    "scenario": "前两把路人冲黄房全被三楼横梁上的 CT 居高临下刷屏。这把你提前爬上了 T 房顶并敲碎了天窗玻璃，手里有一颗燃烧弹和一颗闪光弹。",
    "cue": "已知信息：你在房顶通风罩可以用纯左键烧 A 二楼横梁火，还能原地跳投天窗高爆进点闪。",
    "options": [
      {
        "key": "A",
        "text": "直接从天窗洞口跳进 A 包去跟三楼拼枪",
        "verdict": "high-risk",
        "verdictLabel": "落地活靶",
        "analysis": "从天窗直接跳下不仅摔血而且落点极慢，横梁 CT 轻松凌空秒杀。"
      },
      {
        "key": "B",
        "text": "站在银色通风罩先用纯左键烧 A 二楼横梁火逼退高位 CT，紧接原地跳投天窗高爆进点闪，喊黄房和铁门队友背闪瞬间同步拉出清点",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "核子房顶最教科书的联动！横梁火直接把居高临下的三楼步枪逼离枪线，再接天窗高爆闪把正门和包点全白，黄房队友出点极度轻松。"
      },
      {
        "key": "C",
        "text": "把火随便扔进黄房门口帮队友照亮，自己退回匪家架狙",
        "verdict": "high-risk",
        "verdictLabel": "毫无作用",
        "analysis": "烧黄房口反而挡住自己队友冲锋，横梁 CT 毫发无损继续刷屏。"
      }
    ],
    "takeaway": "核子打 A 怕三楼横梁架枪，上房顶破天窗用「纯左键横梁火 + 天窗高爆闪」一套清场最稳。",
    "utilities": [
      "nuke-t-molly-rafters-troof",
      "nuke-flash-asite-troof-t",
      "nuke-molly-asite-troof-t"
    ]
  },
  {
    "id": "nuk-quiz-std-3",
    "side": "ct",
    "style": "standard",
    "mode": "单排",
    "title": "你守 CT 三楼，刚封完铁门烟就听到天窗碎裂 + 黄房密集脚步 + 管道起烟",
    "meta": [
      "1:35",
      "5v5 长枪局",
      "你的位置：三楼天堂（M4 + 1 火 + 1 雷 + 1 闪）",
      "包点有 1 名队友"
    ],
    "scenario": "你开局已在三楼封出铁门烟，突然头顶天窗碎裂、黄房内传来至少 3 人冲锋脚步，紧接着一颗单摸烟/管道烟落在了 A 包中央。",
    "cue": "已知信息：你手里完整握着三楼纯左键黄房火、三楼炸单摸烟雷和三楼反清 A 包闪。",
    "options": [
      {
        "key": "A",
        "text": "直接探出三楼栏杆对着烟雾和黄房口硬扫 30 发",
        "verdict": "high-risk",
        "verdictLabel": "吃闪被秒",
        "analysis": "天窗刚碎紧接着就会落横梁火和天窗闪，探身栏杆大概率吃满白被黄房冲出来直接秒杀，手里三颗神级防守道具全烂在兜里。"
      },
      {
        "key": "B",
        "text": "退三楼掩体后依次纯左键交出黄房口防 Rush 火截断冲锋、炸单摸烟雷轰散包点烟雾，再补一颗三楼反清 A 包闪让包点队友同步清场",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "三楼步枪满分教科书！三颗纯左键道具全程零暴露，火截断黄房、雷炸散烟雾顺带消耗、闪直接送给包点队友收割，单人撑住整条 A 防线。"
      },
      {
        "key": "C",
        "text": "立刻跳下三楼跑去警家和外场等队友全部死完打 3v5 回防",
        "verdict": "situational",
        "verdictLabel": "白送包点",
        "analysis": "手里握满顶级守 A 道具却一枪不开直接弃点，平白把最容易守的 A 包拱手让人。"
      }
    ],
    "takeaway": "核子 CT 三楼手里攥着火雷闪时绝不探栏杆吃天窗闪——掩体后用「黄房火 + 炸烟雷 + 反清 A 闪」纯左键连招锁死 A 包。",
    "utilities": [
      "nuke-molly-hut-heaven-ct",
      "nuke-he-lurkbreak-heaven-ct",
      "nuke-ct-flash-asite-heaven"
    ]
  },
  {
    "id": "nuk-quiz-std-4",
    "side": "ct",
    "style": "standard",
    "mode": "双排",
    "title": "你在 CT 铁板架大狙，外场双排队友报「一线双烟落了，至少 3 人下秘道」",
    "meta": [
      "1:36",
      "5v5 长枪局",
      "你的位置：铁板后大箱（AWP + 1 烟 + 1 闪）",
      "奖杯室目前安静"
    ],
    "scenario": "你在铁板架狙，奖杯室一片安静；外场双排队友清晰报出「一线烟落了，红箱炸雷后听到至少 3 个人冲下秘道楼梯！」。",
    "cue": "已知信息：T 主力已确认下秘道攻 B，如果你继续死蹲铁板坡顶，B 包地下可能被瞬间打穿。",
    "options": [
      {
        "key": "A",
        "text": "继续死死蹲在铁板坡顶大箱后面等奖杯室万一有人来",
        "verdict": "high-risk",
        "verdictLabel": "卖掉 B 包",
        "analysis": "T 主力已经进地下双门准备打 B，你在铁板坡顶根本帮不到 B 包点，等 B 沦陷你从斜坡下去反而被架死。"
      },
      {
        "key": "B",
        "text": "先在黄柱电箱原地跳投封出奖杯室防推烟锁死身后，立刻切刀下 B 斜坡抢占 B 地下狙位（暗室/斜坡底），配合三楼从通风口降下的队友稳吃秘道双门",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "核子铁板大狙的精髓转防！先封奖杯室烟防止大厅断后偷屁股，再第一时间下到 B 地下架死双门，大狙守双门一夫当关。"
      },
      {
        "key": "C",
        "text": "拿着大狙冲进奖杯室一路跑去匪家绕大后",
        "verdict": "high-risk",
        "verdictLabel": "慢如蜗牛",
        "analysis": "绕匪家超过 20 秒，T 早就把 B 包下完关门架死了。"
      }
    ],
    "takeaway": "核子 CT 铁板大狙听到外场确认大部队下秘道：先封奖杯室烟断后，立刻退下 B 斜坡抢占地下狙位。",
    "utilities": [
      "nuke-ct-smoke-trophy-ramp",
      "nuke-ct-flash-ramp-control"
    ]
  },
  {
    "id": "nuk-quiz-unc-1",
    "side": "t",
    "style": "unconventional",
    "mode": "单排",
    "title": "连打两把外场下秘道，对面 CT 现在外场起烟就秒 3 人下地下蹲 B 怎么办？",
    "meta": [
      "1:55 冻结时间",
      "比分 5-4",
      "你的位置：外场主控",
      "长枪局"
    ],
    "scenario": "前两把你们拉外场一线烟下秘道全赢了，但刚输掉的上一把发现：外场刚起烟 5 秒，B 地下就蹲了 3 名 CT（铁板+三楼跳管+外场）。",
    "cue": "已知信息：CT 已经形成了「见外场烟就秒重 B 地下」的条件反射，说明外场起烟 6 秒后铁板或 A 包极其空虚。",
    "options": [
      {
        "key": "A",
        "text": "头铁继续 5 个人拉外场一线烟硬冲 B 双门跟 3 个 CT 硬拼",
        "verdict": "high-risk",
        "verdictLabel": "撞进铁板",
        "analysis": "对面早已在地下双门摆好 3 人交叉网等你钻，头铁重演只会白送一波。"
      },
      {
        "key": "B",
        "text": "你单人在外场照常封一线双烟+炸红箱雷演足下秘道戏码，喊 4 名队友在大厅静音等 6 秒，随即奖杯室火闪踏平空铁板（或房顶闪火打空 A）",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "完美利用对手的条件反射！你单人用两颗固定点外场烟把 CT 3 个人吸去 B 地下发呆，队友 4 人轻松拿下几乎无人防守的铁板或 A 包。"
      },
      {
        "key": "C",
        "text": "外场一根烟都不扔，5 个人干摸黄房碰运气",
        "verdict": "situational",
        "verdictLabel": "错过调动",
        "analysis": "不给外场烟 CT 根本不会离开 A 包与铁板，反而要硬撞 2A 满防线。"
      }
    ],
    "takeaway": "核子 T 外场一旦把对手打出「见烟秒下 B」的习惯，单人拉烟佯攻 + 队友转打空铁板/空 A 是最稳的收割招。",
    "utilities": [
      "nuke-outside-tred-smoke-t",
      "nuke-outside-secret-smoke-t",
      "nuke-molly-bigbox-trophy-t",
      "nuke-flash-ramp-trophy-t"
    ]
  },
  {
    "id": "nuk-quiz-unc-2",
    "side": "t",
    "style": "unconventional",
    "mode": "单排",
    "title": "强起局（$2100 买 MP9/吹风机+护甲+1 烟）怎么一句话带路人打核子？",
    "meta": [
      "1:55 冻结时间",
      "T 经济仅够强起冲锋枪",
      "出生位靠前"
    ],
    "scenario": "T 方输掉手枪局后强起，手里全是冲锋枪和手枪，去外场远距离跟 CT 步枪/大狙对射基本白给。",
    "cue": "已知信息：你有开局管道快烟，冲锋枪在贴脸钻通风口落 B 包近战时爆发力极强。",
    "options": [
      {
        "key": "A",
        "text": "拿把冲锋枪跑去外场跟车库 M4 远距离对点",
        "verdict": "high-risk",
        "verdictLabel": "射程碾压",
        "analysis": "外场动辄 35 米以上交战距离，冲锋枪打 M4 基本零胜率。"
      },
      {
        "key": "B",
        "text": "开麦喊清：「强起别去外场对枪！我给管道快烟，雷炸铁门全员直接钻通风口空降 B 包打贴脸！」",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "核子强起翻盘王牌！管道快烟挡住三楼视线，全员 15 秒空降 B 地下把远距离步枪战压缩成 5 米冲锋枪贴脸战，翻盘率极高。"
      },
      {
        "key": "C",
        "text": "五个人散在地图五个角落各自摸奖",
        "verdict": "high-risk",
        "verdictLabel": "逐个击破",
        "analysis": "强起局分散单打极易被 CT 长枪逐个点名，毫无补枪与下包机会。"
      }
    ],
    "takeaway": "核子 T 强起局绝不在外场打远距离——管道快烟 + 炸铁门全员速钻通风口下 B 打贴脸近战翻盘率最高。",
    "utilities": [
      "nuke-vent",
      "nuke-squeaky"
    ]
  },
  {
    "id": "nuk-quiz-unc-3",
    "side": "ct",
    "style": "unconventional",
    "mode": "双排",
    "title": "对手外场每把先爬大罐架三楼再慢拉一线烟，你外场步枪+大狙怎么惩治？",
    "meta": [
      "1:50",
      "5v5 长枪局",
      "你的位置：外场红箱/蓝墙（M4 + 1 火）",
      "双排队友在车库架大狙"
    ],
    "scenario": "对手 T 步枪手连着两回合都慢悠悠爬上大罐顶架三楼与蓝箱，掩护队友慢拉外场一线烟。你们双排正好守外场。",
    "cue": "已知信息：你在车库旁蓝墙黄线角有原地跳投「红箱烧大罐火」，车库双排队友手里有满血大狙。",
    "options": [
      {
        "key": "A",
        "text": "大步拉出红箱直接抬头去跟大罐顶的 AK 对枪",
        "verdict": "high-risk",
        "verdictLabel": "低打高吃亏",
        "analysis": "大罐顶居高临下头位极小且往往有匪家队友补架，裸拉对枪非常吃亏。"
      },
      {
        "key": "B",
        "text": "躲蓝墙黄线角原地跳投红箱烧大罐火把罐顶烧成火海，车库大狙双排队友提前瞄好大罐下方和撤退路线，直接收掉跳罐或慌乱过点的 T",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "极爽的定点惩治！零暴露一颗火直接废掉大罐制高点，还把对手逼进车库大狙的准星里，一局就把对面打得不敢再爬罐。"
      },
      {
        "key": "C",
        "text": "直接放掉整个外场退回车库里面藏起来",
        "verdict": "situational",
        "verdictLabel": "过于被动",
        "analysis": "白送外场控制权给对面免费下秘道，浪费手里针对大罐的绝杀火。"
      }
    ],
    "takeaway": "核子 CT 遇 T 爱爬大罐控外场：躲蓝墙原地跳投烧大罐火 + 车库大狙架落点，零风险收首杀。",
    "utilities": [
      "nuke-ct-molly-silo-ctred"
    ]
  },
  {
    "id": "nuk-quiz-unc-4",
    "side": "ct",
    "style": "unconventional",
    "mode": "单排",
    "title": "1:35 外场起烟但红箱队友只听到 1 个脚步，你在铁板怎么判断是否前压大厅？",
    "meta": [
      "1:35",
      "5v5 长枪局",
      "你的位置：铁板绿墙后（M4 + 1 闪 + 1 烟）",
      "奖杯室 15 秒无任何声音"
    ],
    "scenario": "外场起了两颗一线烟，但外场队友说「红箱附近只听到一个人丢雷开枪，感觉不像五个人」。你守铁板，奖杯室开了 20 秒连一根针掉地都听不见。",
    "cue": "已知信息：对方大概率在外场单人演戏，或在准备集结黄房/铁板慢摸；你手里有绿墙纯左键反清奖杯室闪。",
    "options": [
      {
        "key": "A",
        "text": "直接不管铁板，立刻切刀退下 B 地下双门死蹲",
        "verdict": "high-risk",
        "verdictLabel": "中假打圈套",
        "analysis": "外场已经提醒只有 1 人动静，立刻弃铁板下地下正好落入 T 假外场转铁板的圈套。"
      },
      {
        "key": "B",
        "text": "站铁板绿墙角纯左键给一颗反清奖杯室闪，闪身快清控制室和奖杯室门口查清人数——若发现 T 正静音蹲奖杯室立刻打乱并回撤封奖杯室烟拖延；若空城立刻大喊全队重防外场/B",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "单排铁板最值钱的信息侦察！一颗零暴露反清闪直接拆穿「真外场还是假外场转铁板」，哪怕撞上静音集结也能靠手里的奖杯室防推烟全身而退。"
      },
      {
        "key": "C",
        "text": "静步走去黄房敲门看里面有没有人",
        "verdict": "high-risk",
        "verdictLabel": "路线暴露",
        "analysis": "裸身不带闪穿过奖杯室极易被蹲在门后的断后 T 免费白嫖。"
      }
    ],
    "takeaway": "核子外场起烟但人数存疑时，铁板用一颗绿墙反清闪查清奖杯室，瞬间拆穿假打并掌握全图兵力。",
    "utilities": [
      "nuke-ct-flash-ramp-control",
      "nuke-ct-smoke-trophy-ramp"
    ]
  }
];

// Cache (死城之谜): 12 tactics (2 pistol + 4 force + 6 full) + 12 playstyles + 8 quizzes
const CACHE_TACTICS = [
  {
    "id": "cac-tac-t-mid-highway-default",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "车库白箱烟 + 烧沙袋火 + Z 侧烟标准控中默认",
    "subtitle": "死城 T 方控图生命线 · 拿下中路后自由转白箱夹 A 或钻通风口夹 B",
    "players": "单排可呼 / 双排中路最稳",
    "timing": "长枪局开局（1:55–1:15）",
    "callout": "「先等 CT 中路车库烟散！我车库原地跳投封警家白箱烟、纯左键烧沙袋火，再补 Z 侧烟拿死中路，拿完看哪边薄就夹哪！」",
    "summary": "死城之谜是典型的中路主导地图。用 T 车库固定点白箱（Highway）烟切断 A 侧协防大狙，纯左键车库烧沙袋火烤死近点阴人 CT，再配合车库纯左键 Z 侧烟（或 Z 字快烟）阻断连接直架，稳稳拿下中路主权后无缝转白箱夹 A 或 Z 字/通风口夹 B。",
    "roles": [
      {
        "badge": "1",
        "name": "中路烟火主控",
        "task": "车库原地跳投封警家白箱烟，纯左键烧中路沙袋火清近点，再按需补车库纯左键 Z 侧烟稳控中路。"
      },
      {
        "badge": "2",
        "name": "中路破点/进通风口",
        "task": "沙袋火起手同步拉出清中路近点与双架位，迅速控下通风口与中路箱后。"
      },
      {
        "badge": "3",
        "name": "A 厅/铁门默认架前压",
        "task": "在 A 厅外架防 CT 白墙反清闪前压，手里留 04 墙角双烟随时响应白箱夹 A。"
      },
      {
        "badge": "4",
        "name": "B 厅/太阳房默认牵制",
        "task": "在太阳房听 B 厅与剧毒动静，保留树位烟与爆头火准备配合通风口/Z 字夹 B。"
      },
      {
        "badge": "5",
        "name": "车库补枪/防双架",
        "task": "开局车库架防 CT 中路双架与混烟，1:20 前随中路方向汇合夹击。"
      }
    ],
    "steps": [
      "【1:52 避开 CT 车库烟】若 CT 开局扔中路车库快烟或连接烧双架火，先耐心等 6 秒防白吃道具，3/4 号位架稳边路。",
      "【1:40 白箱烟 + 沙袋火】1 号位在车库原地跳投封警家白箱（Highway）烟，随即贴车库门框纯左键烧中路沙袋火。",
      "【1:32 Z 侧烟稳占中路】1 号位补车库门框纯左键中路 Z 侧烟挡住连接大狙，2 号位安全压进通风口与白箱烟边。",
      "【1:15 选边双线夹击】若 CT 重防 A 点，2 号位进通风口配合太阳房夹 B；若 CT 重防 B/Z 字，直接穿白箱烟配 A 厅夹 A。"
    ],
    "fallback": "若中路被 CT 连接双架火 + B 厅口烟 + Z 字大狙三人重控：绝不硬冲中路送首杀，保留车库 1 人佯动，其余 4 人迅速集结 A 外 04 墙角双烟打 A 或太阳房全套爆弹打 B。",
    "utilities": [
      "cache-highway-smoke-t",
      "cache-t-molly-sandbags-garage",
      "cache-t-smoke-leftmid-garage",
      "cache-t-smoke-rightmid-garage",
      "cache-connector",
      "cache-boost"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              895,
              580
            ],
            [
              725,
              555
            ],
            [
              565,
              540
            ],
            [
              445,
              545
            ],
            [
              375,
              445
            ]
          ],
          "color": "t",
          "label": "控中压白箱/通风口"
        },
        {
          "pts": [
            [
              895,
              555
            ],
            [
              665,
              425
            ],
            [
              545,
              290
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "A厅默认架前压"
        },
        {
          "pts": [
            [
              895,
              605
            ],
            [
              695,
              765
            ],
            [
              525,
              835
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "太阳房默认牵制"
        }
      ],
      "utils": [
        {
          "x": 388,
          "y": 438,
          "type": "smoke",
          "label": "白箱烟"
        },
        {
          "x": 455,
          "y": 565,
          "type": "molotov",
          "label": "沙袋火"
        },
        {
          "x": 365,
          "y": 555,
          "type": "smoke",
          "label": "Z侧烟"
        }
      ],
      "markers": [
        {
          "x": 565,
          "y": 540,
          "side": "t",
          "text": "1"
        },
        {
          "x": 475,
          "y": 530,
          "side": "t",
          "text": "2"
        },
        {
          "x": 545,
          "y": 295,
          "side": "t",
          "text": "3"
        },
        {
          "x": 525,
          "y": 835,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Cache T 车库沙袋火与中路烟",
        "url": "https://csnades.gg/cache/smokes/left-mid-from-garage"
      }
    ],
    "adaptationNote": "围绕死城 T 方中路控图构建，车库沙袋火与 Z 侧烟均为纯左键零跳投。"
  },
  {
    "id": "cac-tac-t-a-04-exec",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "A 外 04 墙角双烟 + 铁门外叉车烟 + 03 墙闪标准打 A",
    "subtitle": "一人不动脚封跳台+包后点双烟 · 配纯左键叉车烟与高爆闪平推 A 包",
    "players": "单排极强（04 墙角一位多用 + 铁门纯左键叉车烟）",
    "timing": "长枪局 / 强起局（1:42–0:40）",
    "callout": "「别干拉 A 厅吃白墙闪！我在 04 墙角连封跳台和包后双烟，铁门外补叉车烟，03 墙给高爆进点闪一起冲 A！」",
    "summary": "死城打 A 最怕叉车、跳台（卡车）与包点后方形成三点交叉。先骗出 CT 开局卡车/包点 A 厅烟后，由 1 人站 A 外「04 墙角」不动脚连封跳台与包后双烟，队友在铁门外蓝砖角纯左键补叉车烟，再配 03 墙高爆进点闪，A 厅+铁门双线平推包点。",
    "roles": [
      {
        "badge": "1",
        "name": "04 墙角双烟+03 闪手",
        "task": "站 A 外 04 墙角用「一位多用」连扔 A 跳台 + A 包后点双烟，再移动两步贴 03 墙原地跳投高爆进点闪掩护队友冲点。"
      },
      {
        "badge": "2",
        "name": "铁门叉车烟/突击",
        "task": "在铁门外蓝砖墙角纯左键直扔叉车烟封死叉车与红箱缝，闪爆瞬间开门冲出铁门清 NBK 与包点。"
      },
      {
        "badge": "3",
        "name": "A 厅首拉破点",
        "task": "背 03 墙高爆闪冲出 A 厅清死角与红箱，配合铁门夹死包点 CT。"
      },
      {
        "badge": "4",
        "name": "A 厅包匪/补枪",
        "task": "紧跟 3 号位进点，注意规避卡车炸 A 默认雷，优先下包点安全位或红箱侧。"
      },
      {
        "badge": "5",
        "name": "中路断白箱回防",
        "task": "前期在中路控车库防前压，A 点打响后封白箱烟或直接卡白箱抓 B/中路回防。"
      }
    ],
    "steps": [
      "【1:46 骗出 A 厅烟】先在 A 厅轻露脚步等 CT 卡车/包点 A 厅烟散，切勿混烟硬冲吃 A 包白墙反清闪。",
      "【1:32 三烟齐落锁 A】1 号位在 04 墙角连封跳台+包后双烟，2 号位铁门外蓝砖角纯左键封叉车烟。",
      "【1:25 03 墙高爆闪】1 号位在 03 墙原地跳投 A 点高爆进点闪，全白包点、NBK 与叉车补枪位。",
      "【1:22 双线平推下包】A 厅+铁门同步拉出清空包点下包，5 号位在中路卡死白箱回防路线。"
    ],
    "fallback": "若 04 墙角刚起烟就遇到 CT 白墙反清 A 厅闪 + 卡车炸默认雷打停前排：先退 A 厅外 4 秒等反闪完再二次补 03 墙闪，或中路带队直转 B。",
    "utilities": [
      "cache-a-04-multi-exec-t",
      "cache-t-smoke-forklift-squeaky",
      "cache-t-smoke-nbk-outamain",
      "cache-flash-asite-along-t",
      "cache-highway-smoke-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              885,
              550
            ],
            [
              665,
              385
            ],
            [
              515,
              290
            ],
            [
              365,
              285
            ]
          ],
          "color": "t",
          "label": "A厅主攻进A"
        },
        {
          "pts": [
            [
              545,
              245
            ],
            [
              440,
              225
            ],
            [
              345,
              255
            ]
          ],
          "color": "t2",
          "label": "铁门叉车烟同步出"
        },
        {
          "pts": [
            [
              565,
              540
            ],
            [
              425,
              475
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "中路断白箱"
        }
      ],
      "utils": [
        {
          "x": 350,
          "y": 300,
          "type": "smoke",
          "label": "04跳台+包后双烟"
        },
        {
          "x": 395,
          "y": 355,
          "type": "smoke",
          "label": "叉车烟"
        },
        {
          "x": 330,
          "y": 260,
          "type": "flash",
          "label": "03墙进点闪"
        }
      ],
      "markers": [
        {
          "x": 545,
          "y": 310,
          "side": "t",
          "text": "1"
        },
        {
          "x": 465,
          "y": 225,
          "side": "t",
          "text": "2"
        },
        {
          "x": 495,
          "y": 290,
          "side": "t",
          "text": "3"
        },
        {
          "x": 485,
          "y": 530,
          "side": "t",
          "text": "5"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Cache 铁门外纯左键叉车烟",
        "url": "https://csnades.gg/cache/smokes/forklift-from-outside-squeaky"
      },
      {
        "label": "nades.ai Cache A 04 墙角双烟与 03 墙闪",
        "url": "https://nades.ai/zh/cache"
      }
    ],
    "adaptationNote": "围绕本站专属「A 外 04 墙角一位多用双烟」+ 铁门纯左键叉车烟打造，单排也能拉出完整三烟打 A。"
  },
  {
    "id": "cac-tac-t-b-sunroom-exec",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "B 二楼烟 + 太阳房树位烟 + 爆头火/后点雷 + 高爆闪打 B",
    "subtitle": "死城最稳纯静态 B 区四件套 · 零跑跳把 B 二楼、树位与爆头位全封烧干净",
    "players": "单排极强（太阳房 1 人全包树位烟+火+雷+闪）",
    "timing": "长枪局 / 强起局（1:42–0:45）",
    "callout": "「别干冲 B 厅！垃圾箱封二楼烟，我在太阳房全纯静态给树位烟、烧爆头火、炸后点雷加高爆闪，一起拉穿剧毒冲 B！」",
    "summary": "死城打 B 最怕二楼架高点、树位大狙抽人与爆头位铁头娃。用垃圾箱原地跳投封死 B 二楼烟，太阳房一人包办纯左键树位烟、纯左键爆头火、纯左键炸 B 包后点雷与原地跳投 B 点高爆闪，直接把整个 B 包点清成空房。",
    "roles": [
      {
        "badge": "1",
        "name": "太阳房全道具手",
        "task": "站太阳房依次交纯左键树位烟、纯左键爆头火、纯左键后点雷与原地跳投 B 点高爆进点闪，随后补防剧毒或跟进守包。"
      },
      {
        "badge": "2",
        "name": "垃圾箱二楼烟/清剧毒",
        "task": "在垃圾箱绿门原地跳投封死 B 二楼烟，随即清剧毒（规避 CT 三箱炸剧毒雷）准备拉出夹 B。"
      },
      {
        "badge": "3",
        "name": "B 厅首拉破点",
        "task": "背太阳房高爆闪第一时间冲出 B 厅清白箱、三箱与死角。"
      },
      {
        "badge": "4",
        "name": "B 厅包匪/补枪",
        "task": "紧跟 3 号位进 B 快速在三箱/默认安全位下包，转卡树位烟边与二楼下。"
      },
      {
        "badge": "5",
        "name": "中路断连接回防",
        "task": "在中路车库/Z 侧架死连接防 CT 秒回防，听到 B 点下包再决定静摸 Z 字偷背身。"
      }
    ],
    "steps": [
      "【1:46 避开 CT 剧毒雷】先停 2 秒确认 CT 连接封 B 厅口烟与 B 三箱炸剧毒雷是否交出，切勿全队扎堆剧毒吃满雷。",
      "【1:34 双烟锁二楼与树位】2 号位垃圾箱跳投封 B 二楼烟，1 号位太阳房纯左键封树位烟，切断所有回防与高点视线。",
      "【1:26 太阳房火雷闪三连】1 号位太阳房纯左键烧爆头火 + 炸 B 包后点雷，紧接原地跳投 B 点高爆进点闪。",
      "【1:22 双线平推占 B】3/4 号位出 B 厅、2 号位出剧毒同步清点下包，卡死树位烟与二楼洞口。"
    ],
    "fallback": "若 B 厅被 CT 连接 B 厅口烟 + 三箱炸剧毒雷连环堵死：切勿混烟进 B 厅，留 1 人在太阳房断后，其余 4 人直接转中路/A 厅打空 A。",
    "utilities": [
      "cache-b-heaven-smoke-t",
      "cache-b-tree-smoke-t",
      "cache-molly-headshot-sunroom-t",
      "cache-t-molly-newbox-sunroom",
      "cache-t-molly-backsite-sunroom",
      "cache-t-he-backsite-sunroom",
      "cache-flash-bsite-sunroom-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              895,
              600
            ],
            [
              685,
              765
            ],
            [
              555,
              775
            ],
            [
              385,
              815
            ]
          ],
          "color": "t",
          "label": "B厅主攻平推B"
        },
        {
          "pts": [
            [
              545,
              765
            ],
            [
              455,
              705
            ],
            [
              375,
              775
            ]
          ],
          "color": "t2",
          "label": "剧毒同步出"
        },
        {
          "pts": [
            [
              565,
              540
            ],
            [
              385,
              555
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "中路断连接"
        }
      ],
      "utils": [
        {
          "x": 302,
          "y": 725,
          "type": "smoke",
          "label": "B二楼烟"
        },
        {
          "x": 250,
          "y": 732,
          "type": "smoke",
          "label": "树位烟"
        },
        {
          "x": 322,
          "y": 815,
          "type": "molotov",
          "label": "爆头火+后点雷"
        },
        {
          "x": 360,
          "y": 785,
          "type": "flash",
          "label": "太阳房进点闪"
        }
      ],
      "markers": [
        {
          "x": 515,
          "y": 840,
          "side": "t",
          "text": "1"
        },
        {
          "x": 585,
          "y": 735,
          "side": "t",
          "text": "2"
        },
        {
          "x": 495,
          "y": 785,
          "side": "t",
          "text": "3"
        },
        {
          "x": 485,
          "y": 540,
          "side": "t",
          "text": "5"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Cache 太阳房爆头火（4.9%）与高爆闪（5.4%）",
        "url": "https://nades.ai/zh/cache"
      },
      {
        "label": "csnades.gg Cache 太阳房炸后点雷与二楼烟",
        "url": "https://csnades.gg/cache"
      }
    ],
    "adaptationNote": "死城最完整的一套纯静态 B 爆弹，太阳房一人包办树位烟+爆头火+后点雷+进点闪。"
  },
  {
    "id": "cac-tac-t-mid-b-split",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "中路白箱烟控通风口 + 太阳房火闪双线夹 B（3-2 夹击）",
    "subtitle": "死城最难防的中 B 联动 · 通风口直插剧毒配太阳房火闪瓦解 B 防线",
    "players": "双排中路+太阳房极强",
    "timing": "长枪局控下中路后（1:40–0:50）",
    "callout": "「白箱烟和沙袋火封好了！中路三个直接钻通风口进剧毒，太阳房两个给树位烟和进点闪同步夹 B！」",
    "summary": "当 CT 习惯在 B 包三箱和二楼死守 B 厅通道时，从 B 厅正面强攻伤亡极大。中路封白箱烟+烧沙袋火安全拿下中路后，2–3 人直接钻通风口直插剧毒与 B 厅形成双线夹击，太阳房补树位烟、爆头火与高爆闪一举冲垮 B 包。",
    "roles": [
      {
        "badge": "1",
        "name": "中路控图/钻通风口",
        "task": "车库封白箱烟+纯左键烧沙袋火控下中路，迅速打爆通风口铁网跳进剧毒与 B 厅同步拉出。"
      },
      {
        "badge": "2",
        "name": "中路架 Z 字/跟进剧毒",
        "task": "中路先补 Z 侧烟或架死连接防 CT 偷背身，随后跟进通风口/Z 字形成夹击。"
      },
      {
        "badge": "3",
        "name": "太阳房烟火闪手",
        "task": "听中路进通风口瞬间立刻交太阳房纯左键树位烟、爆头火与高爆进点闪。"
      },
      {
        "badge": "4",
        "name": "B 厅主攻/包匪",
        "task": "与剧毒队友同步出 B 厅清包点下包，迅速控住剧毒与树位交叉。"
      },
      {
        "badge": "5",
        "name": "车库断白箱/A 绕后",
        "task": "在中路后段架死白箱烟边，B 点打响后防 A 厅与连接回防。"
      }
    ],
    "steps": [
      "【1:46 中路控图起烟火】1 号位在车库封白箱烟 + 纯左键烧沙袋火，2 号位补车库纯左键 Z 侧烟防连接狙。",
      "【1:34 钻通风口进剧毒】1/2 号位迅速打掉通风口跳入剧毒，彻底绕开 B 厅窄口与连接 B 厅烟。",
      "【1:26 太阳房同步火闪】3 号位在太阳房交树位烟 + 爆头火 + B 点高爆闪压制三箱与包点。",
      "【1:22 剧毒 B 厅双线夹 B】剧毒与 B 厅同步拉出包夹 B 点，快速下包并由通风口与 B 厅交叉守包。"
    ],
    "fallback": "若中路刚打通风口就遭遇 Z 字 CT 重防反扑：1/2 号位立刻改借白箱烟反穿白箱，直接联合 A 厅队友夹空 A。",
    "utilities": [
      "cache-highway-smoke-t",
      "cache-t-molly-sandbags-garage",
      "cache-t-smoke-leftmid-garage",
      "cache-b-tree-smoke-t",
      "cache-flash-bsite-sunroom-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              565,
              540
            ],
            [
              455,
              555
            ],
            [
              455,
              705
            ],
            [
              375,
              785
            ]
          ],
          "color": "t",
          "label": "中路钻通风口进剧毒夹B"
        },
        {
          "pts": [
            [
              555,
              775
            ],
            [
              395,
              815
            ]
          ],
          "color": "t2",
          "label": "B厅同步出"
        },
        {
          "pts": [
            [
              565,
              540
            ],
            [
              425,
              455
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "车库架白箱"
        }
      ],
      "utils": [
        {
          "x": 388,
          "y": 438,
          "type": "smoke",
          "label": "白箱烟"
        },
        {
          "x": 360,
          "y": 555,
          "type": "smoke",
          "label": "Z侧烟"
        },
        {
          "x": 250,
          "y": 732,
          "type": "smoke",
          "label": "树位烟"
        },
        {
          "x": 355,
          "y": 790,
          "type": "flash",
          "label": "太阳房进点闪"
        }
      ],
      "markers": [
        {
          "x": 455,
          "y": 625,
          "side": "t",
          "text": "1"
        },
        {
          "x": 475,
          "y": 545,
          "side": "t",
          "text": "2"
        },
        {
          "x": 515,
          "y": 840,
          "side": "t",
          "text": "3"
        },
        {
          "x": 535,
          "y": 775,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Cache 中路转通风口夹 B 思路",
        "url": "https://bo3.gg/games/cs2/maps/cache"
      }
    ],
    "adaptationNote": "围绕死城 T 方中路控图与通风口路线构建，控中后直接由通风口撕碎 B 防线。"
  },
  {
    "id": "cac-tac-t-unc-boost-mid-a",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "中路双架快烟 + 白箱烟快压中路夹 A（打懵单守连接）",
    "subtitle": "出其不意快节奏抢中 · 封死连接与白箱后直接上白箱偷 A 侧身",
    "players": "双排/五排快攻极强",
    "timing": "开局提速或 CT 习惯放中路慢防时（1:55–1:25）",
    "callout": "「对面中路防守薄！好身位给 Z 字快烟，我车库直接烧沙袋火、封白箱烟，三个人直压白箱，A 厅两个给 03 墙闪同步夹 A！」",
    "summary": "当 CT 习惯只在连接放 1 人、中路前期偏保守时，开局用 Z 字快烟（或车库 Z 侧烟）遮死连接狙击，同步烧沙袋火让三名队员极速冲过中路直上白箱，在 A 厅 03 墙高爆闪与叉车烟的掩护下双线夹穿 A 点。",
    "roles": [
      {
        "badge": "1",
        "name": "中路快烟/沙袋火",
        "task": "开局好身位扔 Z 字快烟（或车库纯左键 Z 侧烟），迅速烧沙袋火并带队冲白箱压进 A 包。"
      },
      {
        "badge": "2",
        "name": "白箱破点尖兵",
        "task": "借 Z 字烟无视连接直奔白箱与叉车背后，专偷架死 A 厅的 CT 侧身。"
      },
      {
        "badge": "3",
        "name": "A 厅/铁门叉车烟",
        "task": "铁门外纯左键封叉车烟 + 03 墙进点闪，听到中路踏上白箱瞬间双线出 A 厅。"
      },
      {
        "badge": "4",
        "name": "A 厅包匪",
        "task": "跟进进 A 包安全下包，防警家与 Z 字回防。"
      }
    ],
    "steps": [
      "【1:52 Z 字快烟隔断连接】1 号位开局扔 Z 字快烟遮蔽连接狙位，迅速冲入车库烧沙袋火。",
      "【1:40 三人极速上白箱】1/2 号位直接冲过中路直插白箱通道，把 A 点 CT 逼成背腹受敌。",
      "【1:32 A 厅叉车烟+03 闪】3 号位铁门外补叉车烟与 03 墙高爆闪同步拉出 A 厅。",
      "【1:26 白箱 A 厅合围占 A】双线全歼 A 包 CT 下包，留人卡紧白箱与警家。"
    ],
    "fallback": "若开局中路直接吃到 CT 中路车库快烟 + 连接烧双架火：绝不硬穿车库烟，立刻原地停步改走 A 外 04 墙角双烟纯打 A。",
    "unconventional": {
      "trigger": "CT 连续 2 把开局不给中路车库烟、只放 1 名步枪在连接慢架中路时收益极高。",
      "cancel": "开局 1:48 见到 CT 车库快烟或中路明显双人交叉时立刻刹车改打标准默认。",
      "counter": "CT 可能从 Z 字烟边混烟偷中路背身；压白箱时留 1 人回头架 3 秒 Z 字烟边。"
    },
    "utilities": [
      "cache-connector",
      "cache-t-molly-sandbags-garage",
      "cache-t-smoke-leftmid-garage",
      "cache-t-smoke-forklift-squeaky",
      "cache-flash-asite-along-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              895,
              580
            ],
            [
              565,
              540
            ],
            [
              435,
              515
            ],
            [
              385,
              415
            ],
            [
              345,
              315
            ]
          ],
          "color": "t",
          "label": "极速穿中上白箱夹A"
        },
        {
          "pts": [
            [
              545,
              290
            ],
            [
              365,
              285
            ]
          ],
          "color": "t2",
          "label": "A厅同步夹击"
        }
      ],
      "utils": [
        {
          "x": 315,
          "y": 565,
          "type": "smoke",
          "label": "Z字快烟"
        },
        {
          "x": 455,
          "y": 565,
          "type": "molotov",
          "label": "沙袋火"
        },
        {
          "x": 395,
          "y": 355,
          "type": "smoke",
          "label": "叉车烟"
        },
        {
          "x": 330,
          "y": 260,
          "type": "flash",
          "label": "03墙闪"
        }
      ],
      "markers": [
        {
          "x": 545,
          "y": 540,
          "side": "t",
          "text": "1"
        },
        {
          "x": 415,
          "y": 465,
          "side": "t",
          "text": "2"
        },
        {
          "x": 485,
          "y": 290,
          "side": "t",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Cache Z 字快烟与 03 墙闪",
        "url": "https://nades.ai/zh/cache"
      }
    ],
    "adaptationNote": "极度适合单双排中路打节奏突袭，一波快压白箱直接撕碎死城 CT 阵型。"
  },
  {
    "id": "cac-tac-t-unc-a-fake-b",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "A 外 04 双烟假爆 A 吸走连接 → 4 人太阳房树位烟闪打空 B",
    "subtitle": "利用「一位多用」单人演足打 A 全套戏 · 轻松平推单守 B 包",
    "players": "单排极强（1 人 04 墙角封双烟演戏）",
    "timing": "CT 连接/B 协防一见 A 爆弹就秒回白箱支援时（1:42–0:50）",
    "callout": "「对面一见 A 烟连接就秒跑！我一个人在 A 外 04 墙角连扔跳台+包后双烟加 03 墙闪演打 A，你们四个太阳房树位烟加闪直接踏平空 B！」",
    "summary": "死城 A/B 之间靠连接和白箱极易快速转点，天梯 CT 习惯见 A 双烟秒撤连接。由 1 名假爆手站 A 外 04 墙角用「一位多用」封出跳台与包后双烟、补 03 墙高爆闪并在 A 厅开两枪演戏，4 名队友静音蹲太阳房与 B 厅，等 5 秒直接树位烟+爆头火+高爆闪平推单防 B 点。",
    "roles": [
      {
        "badge": "1",
        "name": "A 外单人假爆手",
        "task": "站 A 外 04 墙角连扔双烟+03 墙闪并在 A 厅造开枪声势，吸干 CT 连接与 B 协防后架死白箱断回防。"
      },
      {
        "badge": "2",
        "name": "太阳房树位烟/火/闪",
        "task": "听 A 烟落地 5 秒后交纯左键树位烟、爆头火与 B 点高爆闪。"
      },
      {
        "badge": "3",
        "name": "B 厅双破点",
        "task": "背闪瞬间冲垮仅剩 1 人的 B 包点。"
      },
      {
        "badge": "4",
        "name": "B 厅包匪",
        "task": "快速进 B 下包，和队友卡死树位与二楼。"
      }
    ],
    "steps": [
      "【1:44 全队分兵】1 号位带双烟+闪进 A 外 04 墙角，其余 4 人静音集结太阳房与 B 厅外。",
      "【1:34 A 外单人假爆】1 号位不动脚扔出 04 双烟+03 墙闪，A 厅露脚步点两枪逼 CT A 主守大喊「全打 A 了！」。",
      "【1:28 太阳房真打 B】2 号位等待 5 秒后在太阳房交树位烟 + 爆头火 + B 点高爆闪，3/4 号位直冲空虚 B 点。",
      "【1:18 单人断回防】1 号位在 A 厅/车库截杀从白箱折返 B 点的回防 CT。"
    ],
    "fallback": "若 A 外假爆后发现 A 点居然空城或仅 1 人被闪白：1 号位直接单杀进 A 拿点，喊队友改借连接/车库转 A。",
    "unconventional": {
      "trigger": "前两回合打 A 时发现 CT 连接与 B 点协防一见 A 烟就秒回白箱时发动。",
      "cancel": "B 厅外还没动手就吃到 CT B 厅口烟与剧毒雷、确认 B 点重防时立刻改为真打 A。",
      "counter": "冷静的 B 主守会等见到包匪才动；B 厅 4 人冲点务必给全树位烟+爆头火+高爆闪确保 0 换 1。"
    },
    "utilities": [
      "cache-a-04-multi-exec-t",
      "cache-flash-asite-along-t",
      "cache-b-tree-smoke-t",
      "cache-molly-headshot-sunroom-t",
      "cache-flash-bsite-sunroom-t"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              545,
              310
            ],
            [
              465,
              290
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "单人04双烟假打A"
        },
        {
          "pts": [
            [
              685,
              765
            ],
            [
              555,
              775
            ],
            [
              385,
              815
            ]
          ],
          "color": "t",
          "label": "4人真打空B"
        }
      ],
      "utils": [
        {
          "x": 350,
          "y": 300,
          "type": "smoke",
          "label": "04假打双烟"
        },
        {
          "x": 250,
          "y": 732,
          "type": "smoke",
          "label": "树位烟"
        },
        {
          "x": 322,
          "y": 815,
          "type": "molotov",
          "label": "爆头火"
        },
        {
          "x": 355,
          "y": 790,
          "type": "flash",
          "label": "太阳房进点闪"
        }
      ],
      "markers": [
        {
          "x": 545,
          "y": 310,
          "side": "t",
          "text": "1"
        },
        {
          "x": 515,
          "y": 840,
          "side": "t",
          "text": "2"
        },
        {
          "x": 515,
          "y": 780,
          "side": "t",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Cache 04 墙角一位多用与太阳房爆弹",
        "url": "https://nades.ai/zh/cache"
      }
    ],
    "adaptationNote": "善用「一位多用」单人双烟演戏，是死城单排最省队友配合的高胜率假打。"
  },
  {
    "id": "cac-tac-ct-mid-a-default",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "车库快烟 + 连接烧双架火 + A 厅轮流补烟标准防守（2A-1中-2B）",
    "subtitle": "死城 CT 黄金防守框架 · 中路/连接与 A 点双核联防",
    "players": "标准 5 人默认防守（单排守中路或 A 点极稳）",
    "timing": "长枪局开局默认（1:55–0:45）",
    "callout": "「标准 2A-1 中-2B！我开局车库快烟加连接烧双架火控死中路，A 点卡车和包点轮流封 A 厅烟，B 点三箱留剧毒雷！」",
    "summary": "死城 CT 最扎实的标准防线。中路开局用警家车库快烟阻断 T 车库直架，落位连接后用原地跳投连接烧双架位火断绝双架偷人，并随时用连接封 B 厅口烟支援 B 点；A 点双人用卡车与包点两颗纯左键 A 厅烟轮番封死 A 厅，配白墙反清闪与卡车默认雷稳守包点。",
    "roles": [
      {
        "badge": "1",
        "name": "中路/连接主控",
        "task": "好身位出警家车库快烟，落位连接栏杆用原地跳投烧中路双架火，听 B 厅大动静时直接连接栏杆跳投封 B 厅口烟支援。"
      },
      {
        "badge": "2",
        "name": "A 点卡车/跳台狙击",
        "task": "开局卡车纯左键封 A 厅烟，在白箱、卡车与叉车轮换架狙，手里留卡车纯左键炸 A 默认下包雷断包。"
      },
      {
        "badge": "3",
        "name": "A 包/白墙步枪",
        "task": "等卡车 A 厅烟散后在 A 包石墙角纯左键二次补 A 厅门烟，手里留白墙反清 A 厅闪随时打反击。"
      },
      {
        "badge": "4",
        "name": "B 包三箱主守",
        "task": "在 B 三箱/爆头位稳守 B 厅，听到剧毒/B 厅脚步原地跳投三箱炸剧毒雷重创推进 T。"
      },
      {
        "badge": "5",
        "name": "B 二楼/树位协防",
        "task": "二楼与树位轮换架 B 厅与剧毒，若中路吃重压立刻快速拉进连接协助守中。"
      }
    ],
    "steps": [
      "【1:52 三路同步封烟】1 号位好身位封中路车库快烟（或落位连接直接烧双架火），2 号位卡车纯左键封 A 厅烟，4/5 号位落位 B 包。",
      "【1:38 连接控中兼顾 B 厅】1 号位在连接栏杆听中路与通风口脚步，若 B 厅起提速立刻原地跳投连接封 B 厅口烟。",
      "【1:26 A 点二次续烟】A 厅第一颗烟散后 3 号位在包点石墙角纯左键补第二颗 A 厅门烟，把 A 厅拖干 35 秒。",
      "【1:15 道具断包等回防】A 点遇强攻用白墙反清闪+卡车默认雷拖延，B 点遇强攻用三箱炸剧毒雷+树位/二楼交叉等中路回防。"
    ],
    "fallback": "若中路被 T 白箱烟+Z 侧烟双封且通风口被敲开：1 号位绝不硬站连接吃两面夹击，立刻喊清「中路失守进通风口」，退警家/白箱或树位保命协同夹防。",
    "utilities": [
      "cache-garage",
      "cache-ct-molly-boost-connector",
      "cache-ct-a-main-truck",
      "cache-ct-a-main-quad",
      "cache-ct-b-halls-connector",
      "cache-ct-smoke-garage-highway"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              95,
              470
            ],
            [
              265,
              555
            ],
            [
              325,
              555
            ]
          ],
          "color": "ct",
          "label": "连接控中烧双架"
        },
        {
          "pts": [
            [
              95,
              450
            ],
            [
              235,
              365
            ],
            [
              315,
              295
            ]
          ],
          "color": "ct2",
          "label": "A点双烟轮防"
        },
        {
          "pts": [
            [
              95,
              505
            ],
            [
              225,
              730
            ],
            [
              325,
              815
            ]
          ],
          "color": "ct2",
          "label": "B点三箱+二楼"
        }
      ],
      "utils": [
        {
          "x": 527,
          "y": 536,
          "type": "smoke",
          "label": "车库快烟"
        },
        {
          "x": 510,
          "y": 478,
          "type": "molotov",
          "label": "双架位火"
        },
        {
          "x": 465,
          "y": 275,
          "type": "smoke",
          "label": "A厅双烟"
        },
        {
          "x": 532,
          "y": 646,
          "type": "smoke",
          "label": "B厅口烟"
        }
      ],
      "markers": [
        {
          "x": 325,
          "y": 555,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 295,
          "y": 385,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 335,
          "y": 275,
          "side": "ct",
          "text": "3"
        },
        {
          "x": 340,
          "y": 820,
          "side": "ct",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Cache CT 连接火烟与 A 厅补烟",
        "url": "https://csnades.gg/cache"
      }
    ],
    "adaptationNote": "覆盖死城 CT 中路（步枪/狙击）、A 点与 B 区五个位置的完整防守协同。"
  },
  {
    "id": "cac-tac-ct-a-b-delay",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "A 厅双烟 + 卡车默认雷 + 连接 B 厅烟/剧毒雷全图拖延",
    "subtitle": "零暴露纯静态道具防守链 · 把 T 进攻时间活生生拖进最后 25 秒",
    "players": "单排极强（每路均有安全位纯静态烟雷）",
    "timing": "对手节奏偏慢或连打爆弹时（1:50–0:35）",
    "callout": "「别跟对面拼枪！A 厅卡车和包点连封两颗烟留默认雷，我连接给 B 厅口烟，B 三箱炸剧毒雷把时间拖干！」",
    "summary": "面对枪法凶悍但进攻节奏偏慢的对手，CT 无需冒险前压对枪：A 点双烟连封 36 秒+卡车纯左键炸默认雷断包，中路连接远程跳投 B 厅口烟堵死车库后院进 B 厅通道，B 三箱跳投炸剧毒雷重创摸点 T，让对手在满屏烟雷里耗尽时间。",
    "roles": [
      {
        "badge": "1",
        "name": "连接远程支援手",
        "task": "站连接栏杆先烧双架火防快抢，紧接跳投封 B 厅口烟切断 T 转 B 路线，随时支援白箱或树位。"
      },
      {
        "badge": "2",
        "name": "A 卡车烟雷位",
        "task": "卡车纯左键封第一颗 A 厅烟，烟散后留卡车纯左键炸 A 默认雷在 T 下包瞬间直接炸飞包匪。"
      },
      {
        "badge": "3",
        "name": "A 包补烟/反闪位",
        "task": "包点石墙角纯左键续封第二颗 A 厅烟，白墙反清闪保命拖时间。"
      },
      {
        "badge": "4",
        "name": "B 三箱剧毒雷主守",
        "task": "听到 B 厅或剧毒摸点立刻在三箱原地跳投炸剧毒雷打残前排，绝不盲目拉出对枪。"
      }
    ],
    "steps": [
      "【1:52 A 厅+B 厅双封】2 号位卡车封 A 厅烟，1 号位连接跳投封 B 厅口烟，瞬间把两边进攻通道堵死。",
      "【1:34 A 厅续第二烟】3 号位在包点石墙角纯左键无缝续封第二颗 A 厅门烟。",
      "【1:20 雷防下包与剧毒】B 剧毒响动由 4 号位三箱炸剧毒雷重创；A 点遇下包由 2 号位卡车纯左键炸 A 默认雷。",
      "【0:35 逼迫仓促冲点】对手拖到 30 秒内被迫无道具硬冲，CT 全员依托掩体交叉稳稳收割。"
    ],
    "fallback": "若 T 见两边全烟直接 4 人强冲中路抢连接：1 号位立刻撤退警家，2 号位白箱+5 号位二楼/树位迅速包抄中路。",
    "utilities": [
      "cache-ct-a-main-truck",
      "cache-ct-a-main-quad",
      "cache-ct-smoke-amain-ct",
      "cache-ct-he-adefault-truck",
      "cache-ct-b-halls-connector",
      "cache-ct-smoke-bmain-headshot",
      "cache-ct-molly-bmain-default",
      "cache-ct-flash-bmain-rafters",
      "cache-ct-he-bhalls-rafters",
      "cache-ct-he-checkers-bsite",
      "cache-ct-molly-adefault-truck",
      "cache-ct-molly-bheaven-ct"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              325,
              555
            ],
            [
              295,
              425
            ]
          ],
          "color": "ct",
          "label": "连接远程封B厅后援白箱"
        },
        {
          "pts": [
            [
              315,
              320
            ],
            [
              335,
              275
            ]
          ],
          "color": "ct2",
          "label": "A厅双烟+默认雷"
        }
      ],
      "utils": [
        {
          "x": 460,
          "y": 275,
          "type": "smoke",
          "label": "A厅双烟"
        },
        {
          "x": 318,
          "y": 318,
          "type": "he",
          "label": "炸A默认雷"
        },
        {
          "x": 532,
          "y": 646,
          "type": "smoke",
          "label": "连接B厅烟"
        },
        {
          "x": 438,
          "y": 715,
          "type": "he",
          "label": "三箱剧毒雷"
        }
      ],
      "markers": [
        {
          "x": 325,
          "y": 555,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 295,
          "y": 385,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 335,
          "y": 275,
          "side": "ct",
          "text": "3"
        },
        {
          "x": 345,
          "y": 815,
          "side": "ct",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "tactician.it Cache CT 卡车默认雷与三箱剧毒雷",
        "url": "https://tactician.it/nades/cache/a-default-he-from-truck-2f5a98b1"
      }
    ],
    "adaptationNote": "全部纯静态零跑动，极适合单排克制对面枪法猛但爱拖时间打爆弹的阵容。"
  },
  {
    "id": "cac-tac-ct-unc-amain-flash-push",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "A 包白墙反清 A 厅闪双人强清 A 厅抢外场信息",
    "subtitle": "专抓 04 墙角慢切烟的 T · 一颗零暴露纯左键闪直接清空整条 A 厅",
    "players": "双排 A 点步枪+狙击最爽",
    "timing": "T 连续 2 把在 A 外 04 墙角慢排爆弹、没人架反清闪时（1:48–1:25）",
    "callout": "「对面每把都蹲 A 厅外排 04 烟！我在 A 包白墙后给纯左键反清 A 厅闪，你直接大拉进 A 厅把手里拿烟的抓死！」",
    "summary": "当 T 习惯在 A 厅外 04 墙角慢集结扔双烟时，CT 双人主动出击抢下 A 厅控制权：1 号位在 A 包白墙后纯左键扔零暴露反清 A 厅闪，2 号位贴近红箱/叉车背闪瞬间大拉冲进 A 厅，拿首杀或确认空点后瞬间将 4 名队友调防中路与 B。",
    "roles": [
      {
        "badge": "1",
        "name": "白墙反清闪/补枪",
        "task": "躲 A 包白墙后纯左键直扔反清 A 厅高爆闪，闪爆后立刻跟进架铁门防止侧面偷袭。"
      },
      {
        "badge": "2",
        "name": "A 厅突击收割位",
        "task": "贴红箱近角背闪第一时间大拉进 A 厅清空近点与 04 墙角。"
      },
      {
        "badge": "3",
        "name": "白箱/连接协防",
        "task": "一旦 A 厅清空确认无大部队，迅速向中路与 B 收缩压缩 T 进攻空间。"
      }
    ],
    "steps": [
      "【1:46 听 A 厅切烟声】2 号位贴红箱听 A 厅与铁门外动静，1 号位落位 A 包白墙后备闪。",
      "【1:40 白墙纯左键反闪】1 号位纯左键扔出 A 厅门口高爆闪，全白 A 厅内与 04 墙角 T。",
      "【1:38 双人清穿 A 厅】2 号位秒拉进 A 厅抓掉拿烟位，1 号位架紧铁门防夹。",
      "【1:26 留 1 人听回防】确认清空后切忌盲追匪家，留 1 人卡 A 厅外，另一人立刻转中路或 B 点。"
    ],
    "fallback": "若刚准备扔闪就看到天空飞来 04 跳台/包后双烟与 03 墙闪：立刻取消前压，退回卡车与白箱改用卡车默认雷打拖延回防。",
    "unconventional": {
      "trigger": "T 连续 2 回合在 A 外慢集结排双烟、不提前在 A 厅口架反闪时奇效显著。",
      "cancel": "开局 1:48 见到 03 墙闪或铁门已秒开时立即取消前压。",
      "counter": "T 可能在 A 厅内左侧箱后背闪专蹲反清；2 号位进 A 厅先清左近角再看 04 墙角。"
    },
    "utilities": [
      "cache-ct-flash-amain-asite",
      "cache-ct-flash-amain-quad",
      "cache-ct-he-adefault-truck",
      "cache-ct-a-main-quad"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              340,
              275
            ],
            [
              455,
              285
            ],
            [
              545,
              295
            ]
          ],
          "color": "ct",
          "label": "借白墙反闪强清A厅"
        }
      ],
      "utils": [
        {
          "x": 465,
          "y": 255,
          "type": "flash",
          "label": "白墙反清A厅闪"
        }
      ],
      "markers": [
        {
          "x": 335,
          "y": 270,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 395,
          "y": 295,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 325,
          "y": 420,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "tactician.it Cache CT 白墙反清 A 厅闪",
        "url": "https://tactician.it/nades/cache/a-main-flash-from-a-site-8bc5f7d1"
      }
    ],
    "adaptationNote": "围绕死城 CT A 点白墙反清闪设计，零暴露纯左键闪抢出整条 A 厅的信息优势。"
  },
  {
    "id": "cac-tac-ct-unc-connector-mid-retake",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "连接烧双架火 + 白箱/连接双人强反中路锁死车库",
    "subtitle": "惩治死城 T 控中单核 · 双人前后夹中路把车库控图手直接打熄火",
    "players": "双排中路+A 白箱极爽",
    "timing": "T 依赖中路 1–2 人慢扔白箱烟与沙袋火、车库缺乏保护时（1:50–1:28）",
    "callout": "「对面全靠中路带节奏！我连接先跳投烧双架位火防偷，白箱狙直接架车库门，你贴沙袋近角一起反清中路！」",
    "summary": "死城只要把 T 的中路控图手按死在车库里，T 的双线夹击就会全面瘫痪。CT 连接位开局跳投烧中路双架位火断掉双架，白箱狙击卡住车库大门，中路步枪借车库快烟提前抢占沙袋近角反伏击，双人直接锁死中路通道。",
    "roles": [
      {
        "badge": "1",
        "name": "连接烧双架火/控中",
        "task": "开局车库快烟掩护队友抢沙袋，随即站连接栏杆右角原地跳投烧双架位火，架死通风口与中路通道。"
      },
      {
        "badge": "2",
        "name": "白箱大狙",
        "task": "在白箱高角提前架死车库门与双架位，专抽从车库切烟出来的 T。"
      },
      {
        "badge": "3",
        "name": "沙袋前顶伏击位",
        "task": "借车库快烟掩护无声摸进中路沙袋躲藏，等 T 没烧沙袋火直接过中时一波收 2 个背身。"
      }
    ],
    "steps": [
      "【1:52 车库快烟掩护进沙袋】1 号位扔车库快烟遮住 T 车库视野，3 号位乘烟无声藏进中路沙袋。",
      "【1:46 连接跳投双架火】1 号位落位连接栏杆右角原地跳投烧中路双架位火，断绝 T 双架偷白箱。",
      "【1:38 三角锁死车库口】2 号位白箱大狙、1 号位连接步枪与 3 号位沙袋近点形成三重交叉。",
      "【1:28 拿首杀立刻转防】沙袋位拿完首杀立刻烟雾掩护退连接或通风口，绝不贪杀留原地吃车库沙袋火。"
    ],
    "fallback": "若 T 车库开局直接纯左键烧沙袋火：3 号位听见起火立刻顺通风口退进剧毒保命，切忌硬吃满火送头。",
    "unconventional": {
      "trigger": "T 连续 2 把中路慢摸不烧沙袋火、喜欢直接车库扔白箱烟后大步进中路时奇效极大。",
      "cancel": "对方每把开局必烧车库沙袋火时切勿藏沙袋，改由连接+白箱远距离双架。",
      "counter": "一旦 T 学会车库纯左键烧沙袋火，沙袋伏击会变成活靶；只作为单局惊喜，拿完一分立刻换位。"
    },
    "utilities": [
      "cache-garage",
      "cache-ct-molly-boost-connector",
      "cache-ct-b-halls-connector"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              325,
              555
            ],
            [
              445,
              565
            ]
          ],
          "color": "ct",
          "label": "借车库烟抢沙袋"
        },
        {
          "pts": [
            [
              295,
              420
            ],
            [
              385,
              445
            ]
          ],
          "color": "ct2",
          "label": "白箱狙架车库"
        }
      ],
      "utils": [
        {
          "x": 527,
          "y": 536,
          "type": "smoke",
          "label": "车库快烟"
        },
        {
          "x": 510,
          "y": 478,
          "type": "molotov",
          "label": "连接双架火"
        }
      ],
      "markers": [
        {
          "x": 325,
          "y": 555,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 380,
          "y": 440,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 450,
          "y": 570,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Cache CT 连接烧双架位火",
        "url": "https://csnades.gg/cache/molotovs/boost-from-connector"
      }
    ],
    "adaptationNote": "围绕死城 CT 中路连接烧双架火与白箱大狙协同，主动抢占中路节奏。"
  },
  {
    "id": "cac-tac-t-pistol-b-sunroom-push",
    "side": "t",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局太阳房双烟闪 4B1 中强攻 B",
    "subtitle": "3 半甲 + 1 太阳房双烟闪手 + 1 中路牵制（$800）· 封树位二楼直接冲 B",
    "players": "单排可呼 / 5 人提速极稳",
    "timing": "手枪局开局（$800，1:55–1:25）",
    "callout": "「手枪局 4 人打 B、1 人中路牵制！太阳房直接封树位+二楼双烟配高爆进点闪，三个半甲同步出 B 厅冲爆头位！」",
    "summary": "死城之谜 T 方手枪局胜率最高的 B 点提速。由 1 名太阳房道具手 $800 买齐树位烟 + B 二楼烟 + 高爆进点闪，直接封死 B 点最烦人的二楼高台与树位回防；3 名半甲格洛克紧跟闪光从 B 厅与太阳房双口突入，中路 1 人牵制连接并防抄后。",
    "roles": [
      {
        "badge": "1",
        "name": "B 厅破点手（半甲）",
        "task": "买 $650 半甲，进点闪爆开瞬间第一身位冲出 B 厅，贴右直清爆头位与三箱近点。"
      },
      {
        "badge": "2",
        "name": "B 厅二号补枪（半甲）",
        "task": "买 $650 半甲，紧跟 1 号位拉大枪线，负责清 B 包后点木箱与剧毒出口。"
      },
      {
        "badge": "3",
        "name": "太阳房切入包匪（半甲）",
        "task": "买 $650 半甲带 C4，跟随道具手进太阳房，闪光落地后直接跳窗进点下包。"
      },
      {
        "badge": "4",
        "name": "太阳房双烟一闪手",
        "task": "买树位烟（$300）+ B 二楼烟（$300）+ B 进点闪（$200），站栅栏/垃圾箱封双烟并甩高爆闪。"
      },
      {
        "badge": "5",
        "name": "中路车库牵制手（半甲/雷）",
        "task": "买半甲（$650）或 P250+闪，开局在车库造声势牵制 CT 连接与白箱，确认下包后钻通风口/断后。"
      }
    ],
    "steps": [
      "【买枪分工】1/2/3 号位买半甲（$650），4 号位双烟一闪（$800），5 号位买半甲（$650）走中路车库牵制。",
      "【1:48 铺 B 双烟】4 号位先在垃圾箱绿门跳投封 B 二楼烟，进太阳房栅栏纯左键封 B 树位烟，1/2 号位 B 厅静步待命。",
      "【1:41 高爆进点】4 号位太阳房栏杆投出 B 点高爆进点闪，1/2 号位出 B 厅、3 号位出太阳房同步清爆头与后点。",
      "【1:30 下包守包】清点后立刻下朝 B 厅/太阳房包，留人交叉卡剧毒与二楼烟边，5 号位在中路抓连接回防背身。"
    ],
    "fallback": "若 CT 开局直接在 B 厅口砸二楼雷+瞬爆闪重防：切勿硬顶 B 厅，全队立刻撤出 B 厅借 5 号位中路信息转夹 A 厅。",
    "utilities": [
      "cache-b-tree-smoke-t",
      "cache-b-heaven-smoke-t",
      "cache-flash-bsite-sunroom-t",
      "cache-t-he-backsite-sunroom"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              900,
              580
            ],
            [
              725,
              765
            ],
            [
              565,
              778
            ],
            [
              415,
              815
            ]
          ],
          "color": "t",
          "label": "B厅半甲主攻"
        },
        {
          "pts": [
            [
              880,
              610
            ],
            [
              710,
              815
            ],
            [
              515,
              845
            ],
            [
              375,
              845
            ]
          ],
          "color": "t2",
          "label": "太阳房烟闪"
        },
        {
          "pts": [
            [
              870,
              560
            ],
            [
              685,
              550
            ],
            [
              555,
              545
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "中路牵制断后"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 245,
          "y": 742,
          "label": "树位烟"
        },
        {
          "type": "smoke",
          "x": 315,
          "y": 705,
          "label": "二楼烟"
        },
        {
          "type": "flash",
          "x": 385,
          "y": 795,
          "label": "进B闪"
        },
        {
          "type": "he",
          "x": 315,
          "y": 858,
          "label": "后点雷"
        }
      ],
      "markers": [
        {
          "x": 515,
          "y": 778,
          "text": "1",
          "side": "t"
        },
        {
          "x": 578,
          "y": 765,
          "text": "2",
          "side": "t"
        },
        {
          "x": 515,
          "y": 855,
          "text": "3",
          "side": "t"
        },
        {
          "x": 618,
          "y": 825,
          "text": "4",
          "side": "t"
        },
        {
          "x": 555,
          "y": 545,
          "text": "5",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Cache 太阳房与 B 点进点道具",
        "url": "https://nades.ai/zh/cache/sheets"
      }
    ],
    "adaptationNote": "死城手枪局经典 4B1 中打法，1 个 $800 工具人搞定树位+二楼双烟加进点闪，单排 5 秒内即可完成分工。"
  },
  {
    "id": "cac-tac-ct-pistol-b-rafters-he-flash",
    "side": "ct",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局 2A-1中-2B 二楼同点雷闪守 B",
    "subtitle": "1 钳子 + 3 半甲 + B 二楼同点雷闪（$800）· 稳吃 B 厅提速兼顾 A 厅",
    "players": "单排默认 / 双排 B 区极强",
    "timing": "手枪局开局（$800，1:55–1:15）",
    "callout": "「手枪局 2A-1中-2B，B 二楼开局备好同点炸 B 厅雷加瞬爆闪，听见大脚步直接连扔雷闪，中路和 A 点保命交叉！」",
    "summary": "死城之谜 CT 手枪局攻守兼备的 2-1-2 标准防守。B 二楼道具手站在绿门角不动脚即可纯左键连扔炸 B 厅雷与反清 B 厅瞬爆闪，配合爆头位半甲主守直接瓦解 Rush B；连接 1 人盯中路兼极速补双边，A 区双人卡白墙与叉车稳守 A 厅。",
    "roles": [
      {
        "badge": "1",
        "name": "B 二楼道具手（烟+雷+闪）",
        "task": "买烟（$300）+ HE（$300）+ 闪（$200），站 B 二楼绿门角听脚步纯左键连扔炸 B 厅雷 + 反清 B 厅闪。"
      },
      {
        "badge": "2",
        "name": "B 包爆头位主守（半甲）",
        "task": "买 $650 半甲，站爆头位或三箱接 1 号位雷闪收割残血，打完两枪立刻换位防补枪。"
      },
      {
        "badge": "3",
        "name": "中路连接轮换（钳子+烟）",
        "task": "买拆弹器（$400）+ 烟（$300），开局盯中路与通风口声响，哪边遇重兵 3 秒带钳子补防。"
      },
      {
        "badge": "4",
        "name": "A 包白墙/Quad 主守（半甲）",
        "task": "买 $650 半甲，靠白墙与 Quad 掩体收 A 厅与铁门信息，与 5 号位拉交叉火力。"
      },
      {
        "badge": "5",
        "name": "A 点卡车/白箱协防（半甲）",
        "task": "买 $650 半甲，远距 USP 架 A 厅出口或协助中路白箱交叉，绝不近身硬吃格洛克。"
      }
    ],
    "steps": [
      "【买枪分工】2/4/5 号位买半甲（$650），3 号位拆弹器 + 烟（$700），1 号位烟 + 手雷 + 闪（$800）上 B 二楼。",
      "【1:49 B 厅雷闪反制】听见 B 厅大脚步，1 号位站 B 二楼绿门角不动脚纯左键先砸炸 B 厅雷、紧接甩反清 B 厅瞬爆闪。",
      "【1:43 爆头位收割】2 号位吃闪后拉出收割被炸残致盲的前排，顺手补爆头位纯左键 B 厅烟拖死后续推进。",
      "【1:25 同步回防】若 T 强攻 A 厅或中路夹 A，4/5 号位保命拖延，3 号位带钳子协同 B 二楼队友由警家与白箱双线回防。"
    ],
    "fallback": "若 T 开局直接双烟封中路白箱+连接 5 人强冲中路：3 号位切勿在连接干拉，退回树位或警家报点，A/B 边路夹击中路过点 T。",
    "utilities": [
      "cache-ct-smoke-bmain-headshot",
      "cache-ct-flash-bmain-rafters",
      "cache-ct-he-bhalls-rafters",
      "cache-ct-flash-amain-asite"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              88,
              468
            ],
            [
              210,
              685
            ],
            [
              335,
              750
            ]
          ],
          "color": "ct",
          "label": "B二楼同点雷闪"
        },
        {
          "pts": [
            [
              88,
              468
            ],
            [
              225,
              535
            ],
            [
              315,
              555
            ]
          ],
          "color": "ct2",
          "label": "连接控中/补防"
        },
        {
          "pts": [
            [
              88,
              468
            ],
            [
              225,
              345
            ],
            [
              340,
              285
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "A包交叉防守"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 463,
          "y": 818,
          "label": "爆头B厅烟"
        },
        {
          "type": "flash",
          "x": 512,
          "y": 745,
          "label": "二楼B厅闪"
        },
        {
          "type": "he",
          "x": 565,
          "y": 788,
          "label": "二楼B厅雷"
        },
        {
          "type": "flash",
          "x": 476,
          "y": 251,
          "label": "反A厅闪"
        }
      ],
      "markers": [
        {
          "x": 338,
          "y": 745,
          "text": "1",
          "side": "ct"
        },
        {
          "x": 338,
          "y": 855,
          "text": "2",
          "side": "ct"
        },
        {
          "x": 315,
          "y": 555,
          "text": "3",
          "side": "ct"
        },
        {
          "x": 345,
          "y": 280,
          "text": "4",
          "side": "ct"
        },
        {
          "x": 315,
          "y": 385,
          "text": "5",
          "side": "ct"
        }
      ]
    },
    "sources": [
      {
        "label": "tactician.it Cache B 二楼同点雷闪道具",
        "url": "https://tactician.it"
      }
    ],
    "adaptationNote": "复用本站死城 CT B 二楼绿门角纯左键同点雷闪，1 钳 3 甲 1 工具人配装严谨，单排即可把 B 厅防成铁板。"
  }
];

const CACHE_PLAYSTYLES = [
  {
    "id": "cac-play-t-std-mid",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 中路",
    "zone": "中路",
    "title": "T 中路车库标准主控（白箱烟 + 烧沙袋火 + Z 侧烟）",
    "choice": "等 CT 开局车库烟散后，先在车库原地跳投封警家白箱烟挡住 A 侧狙，紧接贴门框纯左键烧中路沙袋火清掉近点阴人，再视情况补车库纯左键 Z 侧烟（或 Z 字快烟）安全占下通风口与中路箱。",
    "info": "听清连接有没有交双架火或 B 厅口烟、白箱有没有狙击开镜声，控下中路立刻指挥全队转白箱夹 A 或钻通风口夹 B。",
    "risk": "不烧沙袋直接冲中路最容易被沙袋阴人一梭子刷掉两个人。",
    "retreat": "若连接+白箱双人重架中路，切勿车库硬对，留一颗烟雾假控后带队转 A 外 04 双烟或太阳房打 B。",
    "utilities": [
      "cache-highway-smoke-t",
      "cache-t-molly-sandbags-garage",
      "cache-t-smoke-leftmid-garage",
      "cache-connector"
    ],
    "sourceNote": "死城 T 方中路标准控图打法，沙袋火与 Z 侧烟全为纯左键免跳投。",
    "sources": [
      {
        "label": "csnades.gg Cache 车库沙袋火与 Z 侧烟",
        "url": "https://csnades.gg/cache"
      }
    ]
  },
  {
    "id": "cac-play-t-std-a-exec",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · A点",
    "zone": "A点",
    "title": "T A 外一人包办双烟（04 墙角一位多用 + 铁门叉车烟 + 03 墙闪）",
    "choice": "单排打 A 直接站 A 外 04 墙角不动脚封齐跳台与包后双烟，再由铁门外蓝砖角纯左键补叉车烟，03 墙原地跳投高爆闪带队平推 A 包。",
    "info": "进 A 厅前先听 CT 卡车/包点是否已交两颗 A 厅烟，等烟散 3 秒再交全套爆弹效果最好。",
    "risk": "全队扎堆 A 厅口吃 CT 白墙反清 A 厅闪极易一波全白被刷。",
    "retreat": "吃反清闪瞬间贴 A 厅门框后撤避闪，绝不盲目硬冲叉车枪线。",
    "utilities": [
      "cache-a-04-multi-exec-t",
      "cache-t-smoke-forklift-squeaky",
      "cache-flash-asite-along-t"
    ],
    "sourceNote": "围绕本站专属「04 墙角一位多用双烟」+ 纯左键叉车烟打造。",
    "sources": [
      {
        "label": "csnades.gg Cache 铁门外叉车烟",
        "url": "https://csnades.gg/cache/smokes/forklift-from-outside-squeaky"
      }
    ]
  },
  {
    "id": "cac-play-t-std-b-sunroom",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · B区",
    "zone": "B区",
    "title": "T 太阳房全能打 B 四件套（树位烟 + 爆头火 + 后点雷 + 高爆闪）",
    "choice": "站太阳房安全位全纯静态依次给出树位烟（纯左键）、爆头火（纯左键）、炸 B 包后点雷（纯左键）和 B 点高爆进点闪（原地跳投），队友只需垃圾箱补颗二楼烟即可平推 B 包。",
    "info": "进太阳房前先听 CT 是否交了三箱炸剧毒雷与连接 B 厅口烟，避开伤害再起爆弹。",
    "risk": "太阳房窗口直架容易被 B 二楼大狙提前抽死，扔道具务必贴安全掩体角。",
    "retreat": "若 B 厅队友冲点遇阻阵亡，切勿一个人跳出太阳房送命，退回 B 厅外保枪或转中路。",
    "utilities": [
      "cache-b-tree-smoke-t",
      "cache-molly-headshot-sunroom-t",
      "cache-t-he-backsite-sunroom",
      "cache-flash-bsite-sunroom-t",
      "cache-b-heaven-smoke-t"
    ],
    "sourceNote": "死城单排最省心的 B 区爆弹打法，全纯静态零跑跳。",
    "sources": [
      {
        "label": "nades.ai Cache 太阳房爆头火与高爆闪",
        "url": "https://nades.ai/zh/cache"
      }
    ]
  },
  {
    "id": "cac-play-t-std-mid-vent",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 中路",
    "zone": "中路",
    "title": "T 控中后钻通风口联动剧毒夹 B",
    "choice": "车库白箱烟+沙袋火控下中路后，不要一直站在空旷中路发呆——看准 Z 侧烟掩护迅速敲掉通风口滑入剧毒，与 B 厅/太阳房队友同时包夹 B 包。",
    "info": "进通风口前听清剧毒里有没有 CT 提前蹲伏或丢三箱剧毒雷。",
    "risk": "未封白箱烟或 Z 侧烟就直接打通风口，极易在弯腰进管瞬间被侧身秒杀。",
    "retreat": "滑进剧毒发现 B 重防 3 人立刻静音原地断后，喊 B 厅队友快速转打空 A。",
    "utilities": [
      "cache-highway-smoke-t",
      "cache-t-smoke-leftmid-garage",
      "cache-t-molly-sandbags-garage"
    ],
    "sourceNote": "死城 T 方中路钻通风口夹 B 打法，通风口是撕开死城 B 防线的最快捷径。",
    "sources": [
      {
        "label": "bo3.gg Cache 中路通风口联动思路",
        "url": "https://bo3.gg/games/cs2/maps/cache"
      }
    ]
  },
  {
    "id": "cac-play-t-unc-mid-lurk",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · 中路",
    "zone": "中路",
    "title": "T 中路单人断连接/白箱回防（队友打 A/B 时的背身收割）",
    "choice": "队友准备在 A 厅或 B 厅总攻时，你单人在车库封白箱烟或静音摸进中路箱后不开枪；等包点交火 3 秒后静步压上白箱或连接口，专门收割切刀回防的 CT 侧身。",
    "info": "听清连接铁皮声和白箱脚步方向，就是摸出偷背身的黄金窗口。",
    "risk": "队友还没打响就过早开枪暴露中路位置，会被连接和白箱瞬间包饺子。",
    "retreat": "偷掉 1 名回防 CT 后立刻占死白箱或连接口打残局，切忌盲追警家。",
    "unconventional": {
      "trigger": "CT 习惯一听边路响烟就立刻撤空连接去回防时收益极高。",
      "cancel": "一旦发现 CT 中路持续烧双架火或双人架车库，立刻改跟大部队正面夹击。",
      "counter": "稳健的连接 CT 会多架 4 秒防单摸；摸白箱与连接时全程静步逐角预瞄。"
    },
    "utilities": [
      "cache-highway-smoke-t",
      "cache-t-smoke-leftmid-garage"
    ],
    "sourceNote": "死城 T 方中路单摸变招，核心是等边路交火再露身。",
    "sources": [
      {
        "label": "bo3.gg Cache 中路单摸断回防",
        "url": "https://bo3.gg/games/cs2/maps/cache"
      }
    ]
  },
  {
    "id": "cac-play-t-unc-fast-b-main",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · B区",
    "zone": "B区",
    "title": "T 树位快烟 + B 厅快烟提速强冲 B",
    "choice": "出生位好时直接扔出树位快烟（或 B 厅快烟）切死树位狙击，配合垃圾箱二楼烟与太阳房高爆闪 18 秒直接冲进 B 包，专打慢节奏习惯开局空 B 帮中路的 CT。",
    "info": "冲 B 厅前听第一拍有没有 CT 三箱炸剧毒雷，若炸剧毒直接避开剧毒纯冲 B 厅正面。",
    "risk": "如果 CT 开局直接连接封 B 厅口烟会把快冲切成两截。",
    "retreat": "撞上连接 B 厅口烟切勿硬穿，立刻停太阳房改走标准慢爆弹或转中路。",
    "unconventional": {
      "trigger": "CT 习惯开局 1 人守 B、另一人先帮中路防双架时快提 B 极其致命。",
      "cancel": "开局 1:48 见到连接 B 厅口烟落地立刻刹车转默认。",
      "counter": "CT B 三箱可能提前掐好剧毒雷与燃烧弹；冲锋队形拉出 B 厅不要挤成一团。"
    },
    "utilities": [
      "cache-tree-room",
      "cache-b-main",
      "cache-b-heaven-smoke-t",
      "cache-flash-bsite-sunroom-t"
    ],
    "sourceNote": "适合强起或节奏突变，快烟与太阳房闪完美衔接。",
    "sources": [
      {
        "label": "setpos.gg Cache B 厅与树位快烟",
        "url": "https://setpos.gg/zh/cache/cheat-sheet/b-main"
      }
    ]
  },
  {
    "id": "cac-play-ct-std-mid-rifle",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · 中路",
    "zone": "中路",
    "title": "CT 连接步枪标准控中（车库快烟 + 烧双架火 + B 厅口烟）",
    "choice": "好身位出警家车库快烟挡住车库直架，落位连接栏杆用原地跳投烧中路双架位火断掉双架偷人；在连接与 Z 字灵活架通风口和车库，听到 B 厅起提速立刻在连接栏杆原地跳投封 B 厅口烟远程救火。",
    "info": "听清车库扔白箱烟声、沙袋起火声与通风口敲铁网声，第一时间决定支援白箱 A 还是树位 B。",
    "risk": "站死连接正中央不换位极易吃 T Z 字快烟或被双架一枪穿死。",
    "retreat": "中路吃到白箱+Z 侧双烟且听见通风口破裂时，绝不硬站连接门口，果断退警家或白箱/树位协同守包。",
    "utilities": [
      "cache-garage",
      "cache-ct-molly-boost-connector",
      "cache-ct-b-halls-connector",
      "cache-ct-smoke-garage-highway"
    ],
    "sourceNote": "死城 CT 步枪中路标准打法，连接一人即可兼顾中路与 B 厅烟。",
    "sources": [
      {
        "label": "csnades.gg Cache CT 连接双架火与 B 厅口烟",
        "url": "https://csnades.gg/cache"
      }
    ]
  },
  {
    "id": "cac-play-ct-std-mid-awp",
    "side": "ct",
    "style": "standard",
    "role": "CT 狙击 · 中路",
    "zone": "中路",
    "title": "CT 中路/白箱大狙灵活控中与瞬转 A/B",
    "choice": "开局在 Z 字连接或白箱（Highway）架车库一枪（开完即缩不贪第二枪），配连接烧双架火防头顶偷人；若 T 封 Z 字烟或白箱烟，切刀 3 秒转去卡车/A 包或 B 二楼打第二条狙线。",
    "info": "开局 5 秒内看清 T 过车库人数以及是否起白箱烟，直接决定全队 A/B 兵力倾斜。",
    "risk": "中路烟落还架着大狙硬穿车库，最容易被静摸通风口或沙袋的步枪贴脸白吃。",
    "retreat": "Z 字烟或白箱烟一落地立刻收镜退警家/卡车/树位换位，绝不和烟雾较劲。",
    "utilities": [
      "cache-garage",
      "cache-ct-molly-boost-connector",
      "cache-ct-a-main-truck",
      "cache-ct-smoke-garage-highway"
    ],
    "sourceNote": "死城 CT 狙击中路防守打法，强调一枪即换位与快速转防 A/B。",
    "sources": [
      {
        "label": "csnades.gg Cache CT 车库快烟与双架火",
        "url": "https://csnades.gg/cache"
      }
    ]
  },
  {
    "id": "cac-play-ct-std-a-awp",
    "side": "ct",
    "style": "standard",
    "role": "CT 狙击 · A点",
    "zone": "A点",
    "title": "CT A 点大狙稳守（卡车封 A 厅烟 + 炸默认雷 + 白墙反清闪）",
    "choice": "开局卡车位纯左键封 A 厅烟拖慢节奏，在卡车、白箱、叉车与 A 包之间轮换找首杀；若 T 强爆 A 进点下包，退卡车纯左键砸炸 A 默认下包雷，或配白墙纯左键反清 A 厅闪反打。",
    "info": "盯紧天空飞出的 04 双烟与铁门声音，A 厅+铁门同时动立刻呼唤中路白箱协防。",
    "risk": "死蹲叉车被一颗铁门外纯左键叉车烟封死视野还硬穿，极易被铁门摸出来偷侧身。",
    "retreat": "看到 04 双烟+叉车烟齐落时立刻保狙退卡车后或警家，用卡车默认雷拖时间等队友齐装回防。",
    "utilities": [
      "cache-ct-a-main-truck",
      "cache-ct-he-adefault-truck",
      "cache-ct-a-main-quad",
      "cache-ct-flash-amain-asite",
      "cache-ct-molly-adefault-truck"
    ],
    "sourceNote": "死城 CT 狙击 A 点防守打法，全套纯左键零跳投极稳。",
    "sources": [
      {
        "label": "tactician.it Cache CT 卡车炸默认雷与白墙反清闪",
        "url": "https://tactician.it/nades/cache/a-default-he-from-truck-2f5a98b1"
      }
    ]
  },
  {
    "id": "cac-play-ct-std-b-anchor",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · B区",
    "zone": "B区",
    "title": "CT B 点稳守（三箱炸剧毒雷 + 吃连接 B 厅烟拖延）",
    "choice": "在 B 三箱、爆头位与二楼之间轮换，前期配合连接队友的 B 厅口烟拖住 B 厅节奏；一旦听见剧毒或 B 厅摸近脚步，站在三箱原地跳投炸剧毒雷消耗血量，稳拖到中路从树位/二楼赶到。",
    "info": "注意听太阳房窗外扔道具声与头顶通风口铁网声——若通风口碎了，立刻回头架剧毒防夹。",
    "risk": "站死爆头位不换位极易吃太阳房纯左键爆头火 + 后点雷直接被烤死。",
    "retreat": "看到二楼烟+树位烟+爆头火全套砸下时，果断退树位或二楼保命等队友合围回防。",
    "utilities": [
      "cache-ct-he-checkers-bsite",
      "cache-ct-b-halls-connector",
      "cache-ct-molly-bheaven-ct"
    ],
    "sourceNote": "B 主守牢记不贪枪、善用三箱炸剧毒雷与连接支援烟拖时间。",
    "sources": [
      {
        "label": "tactician.it Cache CT 三箱炸剧毒雷",
        "url": "https://tactician.it/nades/cache/checkers-he-from-b-site-e8d31059"
      }
    ]
  },
  {
    "id": "cac-play-ct-unc-a-whitewall-push",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 狙击 · A点",
    "zone": "A点",
    "title": "CT A 点白墙反清闪主动前压 A 厅抓排烟位",
    "choice": "对手连着两把蹲在 A 外 04 墙角慢排爆弹时，先躲 A 包白墙后纯左键扔出反清 A 厅高爆闪，闪爆瞬间直接拉进 A 厅抓掉手里拿着烟雾弹的 T，拿完首杀或确认空点立刻缩回重防中 B。",
    "info": "只要清穿 A 厅确认外面无人，立刻语音喊白箱/中路收缩保 B，整局防守压力减半。",
    "risk": "若对面正好安排了架反清的步枪蹲在 A 厅箱后，单人硬拉过深容易送掉大狙。",
    "retreat": "拉出只看 A 厅门口和 04 墙角，一枪抽完或没看到人立刻撤回包点，绝不追出匪家。",
    "unconventional": {
      "trigger": "T 连续 2 把慢控 A 厅排 04 双烟、且开局很少先给 03 墙闪时出击。",
      "cancel": "开局 1:48 已听见铁门声或 03 墙闪声时立刻取消前压。",
      "counter": "谨慎的 T 会在 A 厅左死角背闪；建议双排由步枪吃你的白墙闪进门、你大狙在后架补枪。"
    },
    "utilities": [
      "cache-ct-flash-amain-asite",
      "cache-ct-a-main-quad"
    ],
    "sourceNote": "死城 CT A 点白墙反清变招，主动抢出整条 A 厅信息。",
    "sources": [
      {
        "label": "tactician.it Cache CT 白墙反清 A 厅闪",
        "url": "https://tactician.it/nades/cache/a-main-flash-from-a-site-8bc5f7d1"
      }
    ]
  },
  {
    "id": "cac-play-ct-unc-mid-sandbag-trap",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 步枪 · 中路",
    "zone": "中路",
    "title": "CT 借车库快烟无声抢占沙袋反伏击中路",
    "choice": "开局吃警家车库快烟掩护，在烟雾落地前无声溜进中路沙袋躲藏，等 T 没烧沙袋火直接过中路时出其不意打背身刷屏。",
    "info": "沙袋里能把车库、双架位和白箱门口的脚步听得一清二楚。",
    "risk": "若对方习惯开局车库纯左键烧沙袋火，藏沙袋会被瞬间烤熟。",
    "retreat": "听到火瓶拉环声立刻沿通风口滑进剧毒逃生，拿完 1–2 个击杀同样果断退通风口或连接。",
    "unconventional": {
      "trigger": "T 前两回合中路从不烧沙袋火、喜欢烟散直接大步进中路时奇效炸裂。",
      "cancel": "只要对手上一把烧过沙袋火就绝不再蹲沙袋。",
      "counter": "T 若给车库纯左键烧沙袋火会直接瓦解伏击；仅做 1 回合奇招，打完马上换回连接稳守。"
    },
    "utilities": [
      "cache-garage",
      "cache-ct-molly-boost-connector"
    ],
    "sourceNote": "死城 CT 中路沙袋奇袭打法，车库烟掩护进沙袋是天梯最高效奇袭之一。",
    "sources": [
      {
        "label": "nades.ai Cache CT 车库快烟",
        "url": "https://nades.ai/zh/cache"
      }
    ]
  }
];

const CACHE_QUIZZES = [
  {
    "id": "cac-quiz-std-1",
    "side": "t",
    "style": "standard",
    "mode": "单排",
    "title": "你打死城 T 中路，刚出车库就被对面沙袋阴人和白箱大狙连抽两把怎么办？",
    "meta": [
      "1:46",
      "5v5 长枪局",
      "你的位置：中路车库",
      "手里：AK + 1 烟 + 1 火"
    ],
    "scenario": "前两回合你们刚出车库就被白箱大狙抽掉一个，紧接着藏在沙袋里的 CT 步枪又拉出来补掉两个，中路完全控不下来。",
    "cue": "已知信息：你在车库有原地跳投「白箱（Highway）烟」，以及车库门框纯左键「烧沙袋火」。",
    "options": [
      {
        "key": "A",
        "text": "继续不交道具干拉车库门，靠提前枪硬拼白箱大狙和沙袋",
        "verdict": "high-risk",
        "verdictLabel": "正面送分",
        "analysis": "同时暴露给远点白箱狙和近点沙袋交叉，干拉几乎必送首杀。"
      },
      {
        "key": "B",
        "text": "先在车库原地跳投封死警家白箱烟挡住大狙，紧接贴车库门框纯左键烧中路沙袋火把阴人烤出来，和队友稳稳接管中路与通风口",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "死城 T 中路最标准的破局两板斧！一颗白箱烟废掉远点狙、一颗纯左键沙袋火烤死近点阴人，中路瞬间变 T 后花园。"
      },
      {
        "key": "C",
        "text": "直接全员放弃中路，每把盲冲 B 厅拼枪",
        "verdict": "situational",
        "verdictLabel": "丢掉地图主权",
        "analysis": "完全放弃中路会让 CT 中路自由人迅速包夹两边，进攻极其被动。"
      }
    ],
    "takeaway": "死城 T 控中路绝不干拉车库：先车库跳投封白箱烟，再纯左键烧沙袋火，白箱狙与沙袋阴人一网打尽。",
    "utilities": [
      "cache-highway-smoke-t",
      "cache-t-molly-sandbags-garage",
      "cache-t-smoke-leftmid-garage"
    ]
  },
  {
    "id": "cac-quiz-std-2",
    "side": "t",
    "style": "standard",
    "mode": "单排",
    "title": "单排打死城 B 区，路人不会封树位烟也清不掉爆头位铁头娃，你怎么破局？",
    "meta": [
      "1:38",
      "5v5 长枪局",
      "你的位置：太阳房（AK + 烟 + 火 + 闪）",
      "队友在 B 厅准备进点"
    ],
    "scenario": "全队集结打 B，但路人只会冲 B 厅不会扔任何 B 道具，前两把每次出 B 厅都被爆头位和树位大狙刷屏。",
    "cue": "已知信息：你人在太阳房，掌握全纯静态的太阳房树位烟（纯左键）、烧爆头火（纯左键）与 B 点高爆进点闪（原地跳投）。",
    "options": [
      {
        "key": "A",
        "text": "直接从太阳房窗口跳进包点当敢死队",
        "verdict": "high-risk",
        "verdictLabel": "凌空被秒",
        "analysis": "跳出太阳房窗口落点完全暴露在爆头位、二楼和树位三重枪线下，几乎零换一。"
      },
      {
        "key": "B",
        "text": "让队友在 B 厅停 4 秒，你在太阳房依次纯左键封树位烟、纯左键烧爆头火，再给一颗原地跳投 B 点高爆进点闪喊队友冲点",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "死城单排最爽的一人成军打 B 套装！纯左键遮死树位大狙、烧跑爆头铁头娃，再一闪白全包点，路人闭着眼冲 B 厅都能赢。"
      },
      {
        "key": "C",
        "text": "只扔一颗高爆闪就喊队友无烟冲锋",
        "verdict": "situational",
        "verdictLabel": "漏点严重",
        "analysis": "树位大狙和爆头位没被烟火处理掉，哪怕背闪也随时能反杀前排。"
      }
    ],
    "takeaway": "死城单排打 B 站进太阳房一人包办「纯左键树位烟 + 纯左键爆头火 + 跳投进点闪」，零跑跳直接帮队友把 B 清空。",
    "utilities": [
      "cache-b-tree-smoke-t",
      "cache-molly-headshot-sunroom-t",
      "cache-flash-bsite-sunroom-t",
      "cache-t-he-backsite-sunroom"
    ]
  },
  {
    "id": "cac-quiz-std-3",
    "side": "ct",
    "style": "standard",
    "mode": "单排",
    "title": "你守 CT 连接（中路），中路安静但 B 点队友突然急喊「B 厅大部队脚步！」",
    "meta": [
      "1:36",
      "5v5 长枪局",
      "你的位置：连接栏杆（M4 + 1 烟 + 1 火）",
      "中路无脚步"
    ],
    "scenario": "开局你在连接控中，中路一片安静没有车库脚步，突然 B 点队友在语音里大喊「至少 4 个脚步在车库后院进 B 厅了，快来帮！」。",
    "cue": "已知信息：你人就在连接栏杆，手里的烟可以直接原地跳投封死「B 厅口（挡车库后院通 B 厅的门）」。",
    "options": [
      {
        "key": "A",
        "text": "不管 B 厅直接切刀跑去中路车库绕大后",
        "verdict": "high-risk",
        "verdictLabel": "卖掉 B 点",
        "analysis": "绕车库太慢，等你绕到 B 点两个队友已经被 5 个人平推光了。"
      },
      {
        "key": "B",
        "text": "先在连接栏杆原地跳投封出「连接 B 厅口烟」立刻帮 B 队友切开推进队伍、拖延时间，同时自己快步经警家/树位赶去 B 协防",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "死城连接步枪的顶级大局观！不需跑到位就能 2 秒内把烟送去 B 厅口把 T 阵型一分为二，紧接着自己火速到树位补防，把 B 守得稳如磐石。"
      },
      {
        "key": "C",
        "text": "原地不动死蹲在连接门口等 T 主动来找你",
        "verdict": "high-risk",
        "verdictLabel": "放任 B 沦陷",
        "analysis": "明知主力在 B 厅却既不给烟也不补防，等于坐视 B 包点白白丢掉。"
      }
    ],
    "takeaway": "死城 CT 守连接时手里留烟的巨大价值：听见 B 厅提速立刻原地跳投「连接 B 厅口烟」远程截断，再速转树位补防。",
    "utilities": [
      "cache-ct-b-halls-connector",
      "cache-ct-molly-boost-connector"
    ]
  },
  {
    "id": "cac-quiz-std-4",
    "side": "ct",
    "style": "standard",
    "mode": "双排",
    "title": "你在 A 点卡车架狙，T 04 双烟 + 叉车烟齐落，A 包响起默认位滴包声",
    "meta": [
      "0:48",
      "4v4 长枪局",
      "你的位置：A 卡车后掩体（AWP + 1 雷）",
      "中路和 B 队友 5 秒后到白箱/警家"
    ],
    "scenario": "T 交出全套 A 爆弹把跳台、包后与叉车全封死，你安全退在卡车位保住了大狙，此时包点响起清晰的默认箱滴包声，队友正在赶来警家与白箱。",
    "cue": "已知信息：你在卡车位有零暴露纯左键「卡车炸 A 默认下包雷」，队友 5 秒内即到回防位。",
    "options": [
      {
        "key": "A",
        "text": "扛着大狙直接混跳台烟冲进包点盲狙包匪",
        "verdict": "high-risk",
        "verdictLabel": "白送大狙",
        "analysis": "混烟冲包点面对 3 把架烟 AK 几乎瞬间融化，白给大狙且彻底崩掉回防。"
      },
      {
        "key": "B",
        "text": "在卡车后零暴露纯左键扔出「卡车炸 A 默认雷」重创甚至直接炸死包匪，顺势拖出 5 秒等白箱与警家队友到齐后同步清点回防",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "死城 A 狙满分残局处理！零暴露一颗精准手雷直砸默认下包位，打断下包或炸残包匪的同时保住满血大狙，等队友到齐形成 4v4 必胜回防。"
      },
      {
        "key": "C",
        "text": "直接切刀跑去 B 点保狙不打回防了",
        "verdict": "situational",
        "verdictLabel": "过早放弃",
        "analysis": "4v4 且手里有精准断包雷、队友 5 秒即到，完全是高胜率回防局。"
      }
    ],
    "takeaway": "死城 CT A 点卡车保住大狙并留有「卡车炸 A 默认雷」时，绝不混烟白给——听到滴包直接纯左键炸包匪、等队友齐装回防。",
    "utilities": [
      "cache-ct-he-adefault-truck",
      "cache-ct-a-main-truck"
    ]
  },
  {
    "id": "cac-quiz-unc-1",
    "side": "t",
    "style": "unconventional",
    "mode": "单排",
    "title": "你们连打两把 A 爆弹，对面连接和 B 协防现在一见 A 烟就秒回白箱，怎么反制？",
    "meta": [
      "1:55 冻结时间",
      "比分 7-6",
      "你的位置：A 外 04 墙角",
      "长枪局"
    ],
    "scenario": "前两把打 A 非常凶，刚刚那把发现 04 双烟刚落地，对面连接步枪和 B 二楼就已经秒跑回白箱，4 个人把 A 点守得水泄不通。",
    "cue": "已知信息：你可以在 A 外 04 墙角一人不动脚扔出跳台+包后双烟加 03 墙闪，4 名队友可静音集结太阳房/B 厅。",
    "options": [
      {
        "key": "A",
        "text": "继续 5 个人硬冲 4 人重防的 A 包点",
        "verdict": "high-risk",
        "verdictLabel": "撞上重兵",
        "analysis": "明知对面见烟秒 4 人回 A 还硬冲，正面交换极其吃亏。"
      },
      {
        "key": "B",
        "text": "你一人在 04 墙角扔双烟+03 墙闪演足打 A 戏码把连接与 B 协防全吸走，4 名队友等 5 秒在太阳房交树位烟+爆头火+闪直接碾平单守 B 点",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "单人一位多用双烟的最大战术红利！用 1 个人的道具换掉对面 3 个人的站位，4 人太阳房打单守 B 几乎白送一分。"
      },
      {
        "key": "C",
        "text": "完全不扔任何 A 烟，5 个人静音干摸 B 厅",
        "verdict": "situational",
        "verdictLabel": "缺少调动",
        "analysis": "不给 A 烟 CT 的连接和 B 二楼都会乖乖待在原位，B 厅反倒要硬啃满编 2B+1 连接。"
      }
    ],
    "takeaway": "死城利用「04 墙角一位多用双烟」单人演假打 A，把连接和 B 协防吸去白箱后 4 人平推单守 B，胜率极高。",
    "utilities": [
      "cache-a-04-multi-exec-t",
      "cache-flash-asite-along-t",
      "cache-b-tree-smoke-t",
      "cache-flash-bsite-sunroom-t"
    ]
  },
  {
    "id": "cac-quiz-unc-2",
    "side": "t",
    "style": "unconventional",
    "mode": "双排",
    "title": "中路刚拿下并钻进通风口，却听见 B 点至少 3 个人在剧毒外架枪怎么办？",
    "meta": [
      "1:18",
      "5v5 长枪局",
      "你的位置：通风口内",
      "太阳房队友尚未暴露全队人数"
    ],
    "scenario": "你和双排队友借白箱烟与沙袋火稳稳拿下中路并进了通风口，落地前听到 B 点至少 3 个脚步在剧毒外和三箱来回移动。",
    "cue": "已知信息：CT 至少 3 人在 B 点严阵以待，这意味着 A 点最多只有 1–2 人且白箱后方极其空虚。",
    "options": [
      {
        "key": "A",
        "text": "明知剧毒外面架了 3 把枪还硬跳出去 2 打 3",
        "verdict": "high-risk",
        "verdictLabel": "白送双杀",
        "analysis": "通风口出口狭窄，硬出撞进 3 人交叉枪网必死无疑。"
      },
      {
        "key": "B",
        "text": "立刻在通风口/剧毒口静音原地停住牵制住 B 3 人，语音通知太阳房与车库队友立刻经中路白箱+A 厅合围空虚的 A 点，等 A 响枪你再从剧毒偷 B 回防背身",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "顶级的控中信息转化！听出 B 点重兵就绝不硬撞，用你自己在通风口的存在感把 3 名 CT 死死钉在 B 点，队友 3 打 1 轻松拿 A，你再从剧毒收割回防。"
      },
      {
        "key": "C",
        "text": "大步退回通风口爬回中路，一路暴露脚步跑去 A 厅",
        "verdict": "situational",
        "verdictLabel": "暴露转点",
        "analysis": "爬回中路声音大且耗时，反而让 B 点 3 名 CT 瞬间放心转回 A。"
      }
    ],
    "takeaway": "死城钻进通风口听出 B 重防 3 人时，原地静音钉住他们，立刻调队友打空 A 才是赢局关键。",
    "utilities": [
      "cache-highway-smoke-t",
      "cache-a-04-multi-exec-t",
      "cache-t-smoke-forklift-squeaky"
    ]
  },
  {
    "id": "cac-quiz-unc-3",
    "side": "ct",
    "style": "unconventional",
    "mode": "双排",
    "title": "对手 T 连续两把在 A 外 04 墙角慢磨叽排双烟，你和队友守 A 怎么出奇制胜？",
    "meta": [
      "1:46",
      "5v5 长枪局",
      "你的位置：A 包白墙后（有 1 闪）",
      "双排队友贴红箱近角"
    ],
    "scenario": "对手 T 特别喜欢每回合开局慢悠悠走到 A 外 04 墙角瞄点扔跳台+包后双烟，前排几乎没人架反清闪。",
    "cue": "已知信息：你在 A 包白墙后有零暴露纯左键「白墙反清 A 厅闪」，双排队友就在红箱近角随时可拉。",
    "options": [
      {
        "key": "A",
        "text": "老老实实蹲在包点等对面把跳台、包后和叉车三颗烟全扔齐再 2 打 5",
        "verdict": "situational",
        "verdictLabel": "被动挨打",
        "analysis": "明知对面拿烟排点不架反闪还坐以待毙，平白把最容易拿首杀的机会拱手让人。"
      },
      {
        "key": "B",
        "text": "你躲 A 包白墙后纯左键给反清 A 厅闪，双排队友背闪秒拉进 A 厅直接把手里正捏着烟的 T 抓死，拿完首杀立刻缩回包点并调兵重防中 B",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "极其痛快的反制！纯左键白墙闪零暴露、高爆无预警，专抓排烟位拿首杀，一局就把对手的 A 爆弹节奏打碎。"
      },
      {
        "key": "C",
        "text": "不给闪光，两个人直接大脚步干冲出 A 厅跟对面硬对",
        "verdict": "high-risk",
        "verdictLabel": "风险极高",
        "analysis": "脚步声提前暴露，对面随时切枪架死 A 厅门洞一穿二。"
      }
    ],
    "takeaway": "死城 CT 见 T 爱在 A 厅外慢排 04 双烟：白墙纯左键反清 A 厅闪 + 队友秒拉，专治排烟不架枪。",
    "utilities": [
      "cache-ct-flash-amain-asite",
      "cache-ct-a-main-quad"
    ]
  },
  {
    "id": "cac-quiz-unc-4",
    "side": "ct",
    "style": "unconventional",
    "mode": "单排",
    "title": "CT 半起局（MP9/沙鹰 + 1 烟 1 雷）在死城怎么摆阵最容易翻盘收枪？",
    "meta": [
      "1:55 冻结时间",
      "CT 经济约 $2300 半起局",
      "你的位置：中路/B 三箱"
    ],
    "scenario": "CT 输掉长枪局后只能半起冲锋枪和沙鹰，照常规去白箱和连接远距离跟 AK 对枪几乎毫无胜算。",
    "cue": "已知信息：死城 A 厅近角（白墙/红箱）、B 剧毒/三箱近点与中路沙袋都是冲锋枪近战天堂，且你手里有车库快烟或三箱炸剧毒雷。",
    "options": [
      {
        "key": "A",
        "text": "拿把 MP9 站白箱和连接远点跟车库 AK 远距离对点",
        "verdict": "high-risk",
        "verdictLabel": "被远距点死",
        "analysis": "中路与白箱距离极远，冲锋枪打 AK 几乎零容错。"
      },
      {
        "key": "B",
        "text": "开麦一句话摆近点交叉：「半起别对远点！2 人缩 A 近点配白墙反清闪、3 人重 B 剧毒/三箱配三箱炸剧毒雷，或借车库烟偷藏沙袋打近战收 AK！」",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "死城半起翻盘黄金法则！主动放弃远距白箱/连接，把交火全部压缩在白墙闪、沙袋伏击和剧毒雷 5 米近战交叉，冲锋枪一波收 3 把 AK 极易翻盘。"
      },
      {
        "key": "C",
        "text": "5 个人开局全部冲进 A 厅跟匪家 AK 硬对",
        "verdict": "high-risk",
        "verdictLabel": "极易团灭",
        "analysis": "A 厅外长廊 AK 火力碾压，无闪前冲极易被一穿三。"
      }
    ],
    "takeaway": "死城 CT 半起局避开远距白箱/连接：缩白墙反闪、剧毒雷或车库烟藏沙袋打贴脸交叉，翻盘率最高。",
    "utilities": [
      "cache-ct-flash-amain-asite",
      "cache-ct-he-checkers-bsite",
      "cache-garage"
    ]
  }
];

// Overpass (死亡游乐园): 12 tactics (2 pistol + 4 force + 6 full) + 12 playstyles + 8 quizzes
const OVERPASS_TACTICS = [
  {
    "id": "ovp-tac-t-toilets-a-default",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "厕所烟 + 香蕉道高爆闪与车头火控厕所默认",
    "subtitle": "游乐园 T 方控图核心 · 拿下厕所与 A 中后自由压 A 或经下水道转夹 B",
    "players": "单排可呼 / 双排厕所+下水道最稳",
    "timing": "长枪局开局（1:55–1:15）",
    "callout": "「先别干拉游乐场吃反闪！我喷泉坡顶封厕所烟，抢下厕所后香蕉道给车头火和高爆闪试探 A 点，看哪边人少就打哪！」",
    "summary": "死亡游乐园 T 方最稳健的控图起点。利用喷泉坡顶原地跳投封厕所烟隔绝厕所内 CT 架枪与大狙，安全拿下游乐场、A 大入口与厕所后，用香蕉道同站位高爆出 A 闪与烧 A 车头火施压 A 包，随时决定全套爆弹打 A 或经下水道转打 B。",
    "roles": [
      {
        "badge": "1",
        "name": "厕所控图手",
        "task": "开局在喷泉坡顶原地跳投封厕所烟，安全抢进厕所与香蕉道，保留香蕉道出 A 闪与车头火施压 A 点。"
      },
      {
        "badge": "2",
        "name": "A 大架枪/协防",
        "task": "清下喷泉与游乐场后拉向 A 大口架防 CT 前压，手里留 A 垃圾箱烟与银行烟随时转真打 A。"
      },
      {
        "badge": "3",
        "name": "连接/下水道控图",
        "task": "在游乐场与连接楼梯间听 CT 厕所/水下脚步，一旦决定转 B 立刻带队抢占水下。"
      },
      {
        "badge": "4",
        "name": "怪物洞外静音牵制",
        "task": "在怪物洞外架防 CT 反清怪物洞，手里留纯左键出洞闪随时响应打 B。"
      },
      {
        "badge": "5",
        "name": "自由人/补枪",
        "task": "开局帮 1 号位架防 CT 厕所石柱反清喷泉闪，1:20 前随进攻方向汇合。"
      }
    ],
    "steps": [
      "【1:52 避开 CT 喷泉烟闪】开局先停 2 秒防 CT A 中封喷泉坡烟与厕所石柱反清喷泉闪，切勿全员挤在游乐场楼梯吃满白。",
      "【1:42 喷泉坡顶封厕所烟】1 号位原地跳投封出厕所烟，2/5 号位同步推进清下气球区、A 大入口与厕所外侧。",
      "【1:28 香蕉道施压 A 包】1 号位在香蕉道给车头火与高爆出 A 闪逼出 CT A 点道具，摸清 A 点守军人数。",
      "【1:12 决定真打 A 或转 B】若 CT 3 人重 A，3/4 号位立刻在水下准备 B 二楼+B 桥双烟转打空 B；若 A 点薄弱直接补垃圾箱+银行烟平推 A。"
    ],
    "fallback": "若游乐场遭遇 CT 喷泉坡烟 + 厕所反清闪双人强压：切勿混烟硬冲厕所，立刻留 1 人架游乐场，其余 4 人迅速走连接下水直接打 B。",
    "utilities": [
      "overpass-toilets",
      "overpass-flash-asite-banana-t",
      "overpass-molly-truck-banana-t",
      "overpass-bins",
      "overpass-bank",
      "overpass-t-flash-along-playground",
      "overpass-t-flash-uppertoilet-long",
      "overpass-t-molly-adefault-divider"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              740,
              910
            ],
            [
              565,
              815
            ],
            [
              445,
              725
            ],
            [
              395,
              515
            ],
            [
              445,
              425
            ],
            [
              495,
              345
            ]
          ],
          "color": "t",
          "label": "封厕所烟抢香蕉道"
        },
        {
          "pts": [
            [
              445,
              725
            ],
            [
              255,
              635
            ],
            [
              235,
              445
            ]
          ],
          "color": "t2",
          "label": "A大架前压"
        },
        {
          "pts": [
            [
              740,
              910
            ],
            [
              685,
              725
            ],
            [
              665,
              535
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "水下牵制"
        }
      ],
      "utils": [
        {
          "x": 445,
          "y": 420,
          "type": "smoke",
          "label": "厕所烟"
        },
        {
          "x": 480,
          "y": 210,
          "type": "flash",
          "label": "香蕉道出A闪"
        },
        {
          "x": 535,
          "y": 190,
          "type": "molotov",
          "label": "A车头火"
        }
      ],
      "markers": [
        {
          "x": 455,
          "y": 465,
          "side": "t",
          "text": "1"
        },
        {
          "x": 245,
          "y": 515,
          "side": "t",
          "text": "2"
        },
        {
          "x": 555,
          "y": 535,
          "side": "t",
          "text": "3"
        },
        {
          "x": 825,
          "y": 565,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Overpass T 厕所控图默认",
        "url": "https://bo3.gg/games/cs2/maps/overpass"
      },
      {
        "label": "nades.ai Overpass 厕所烟与香蕉道火闪",
        "url": "https://nades.ai/zh/overpass"
      }
    ],
    "adaptationNote": "围绕游乐园 T 方厕所控图与 A/B 核心烟构建，全部纯静态零跑动。"
  },
  {
    "id": "ovp-tac-t-a-bins-bank-exec",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "垃圾箱烟 + 银行烟 + 香蕉道高爆闪/车头火标准打 A",
    "subtitle": "游乐园最稳标准打 A 爆弹 · 彻底封死银行与垃圾箱交叉火力",
    "players": "双排 A 大+香蕉道极强 / 单排可全包 A 大双烟",
    "timing": "长枪局控下厕所与 A 大后（1:35–0:40）",
    "callout": "「厕所和 A 大拿稳了！我在 A 大把垃圾箱和银行两颗烟全封上，香蕉道给车头火和高爆出 A 闪，双线平推 A 包下包！」",
    "summary": "游乐园打 A 最怕银行大狙、垃圾箱死角和车头近点交叉。拿稳厕所与 A 大后，由 A 大队友依次封出垃圾箱烟与纯左键银行烟屏蔽后场狙击，香蕉道队友同站位交出烧 A 车头火 + 出 A 高爆闪，A 大与香蕉道双线同步合围 A 包。",
    "roles": [
      {
        "badge": "1",
        "name": "A 大双烟手",
        "task": "在 A 大安全位原地跳投封垃圾箱（Bins）烟 + 纯左键封银行（Bank）烟，封完迅速跟进 A 大清包点左侧。"
      },
      {
        "badge": "2",
        "name": "香蕉道火闪/突击",
        "task": "在厕所/香蕉道同站位原地跳投烧 A 车头火逼退车头 CT，再补高爆出 A 闪带队拉出清包点与警家楼梯。"
      },
      {
        "badge": "3",
        "name": "香蕉道首拉破点",
        "task": "背香蕉道高爆闪第一时间拉出厕所清空包点默认箱与车头残血。"
      },
      {
        "badge": "4",
        "name": "包匪跟进下包",
        "task": "随 2/3 号位安全进 A 包下大包或车头侧包，转守厕所与 A 大。"
      },
      {
        "badge": "5",
        "name": "连接/水下断回防",
        "task": "卡住连接楼梯与下水道防 B 点 CT 从连接绕厕所偷背身。"
      }
    ],
    "steps": [
      "【1:38 控图就位】先用厕所烟拿稳厕所与 A 大，1 号位站定 A 大，2/3 号位进香蕉道掩体。",
      "【1:26 A 大双烟遮后场】1 号位封出垃圾箱烟与纯左键银行烟，彻底遮蔽银行与警家回防狙线。",
      "【1:20 香蕉道火闪清车头】2 号位同站位连续原地跳投烧 A 车头火 + 高爆出 A 闪（6.7% 职业高频闪）。",
      "【1:16 双线合围下包】A 大与香蕉道同步拉出清包点下包，5 号位卡死连接楼梯防偷背身。"
    ],
    "fallback": "若香蕉道冲出时吃到 CT 银行后回防 A 包闪打掉前排：先缩回厕所和车头掩体防银行穿烟，迅速清完补枪位再稳步下包。",
    "utilities": [
      "overpass-bins",
      "overpass-t-smoke-dumpster-divider",
      "overpass-bank",
      "overpass-t-smoke-truck-divider",
      "overpass-molly-truck-banana-t",
      "overpass-flash-asite-banana-t",
      "overpass-toilets",
      "overpass-t-flash-along-playground",
      "overpass-t-molly-adefault-divider"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              235,
              535
            ],
            [
              245,
              335
            ],
            [
              345,
              225
            ],
            [
              465,
              205
            ]
          ],
          "color": "t",
          "label": "A大双烟推进"
        },
        {
          "pts": [
            [
              425,
              445
            ],
            [
              495,
              345
            ],
            [
              500,
              235
            ]
          ],
          "color": "t2",
          "label": "香蕉道火闪夹A"
        },
        {
          "pts": [
            [
              555,
              535
            ],
            [
              545,
              435
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "连接断回防"
        }
      ],
      "utils": [
        {
          "x": 388,
          "y": 195,
          "type": "smoke",
          "label": "垃圾箱烟"
        },
        {
          "x": 455,
          "y": 135,
          "type": "smoke",
          "label": "银行烟"
        },
        {
          "x": 535,
          "y": 195,
          "type": "molotov",
          "label": "A车头火"
        },
        {
          "x": 480,
          "y": 215,
          "type": "flash",
          "label": "香蕉道出A闪"
        }
      ],
      "markers": [
        {
          "x": 245,
          "y": 395,
          "side": "t",
          "text": "1"
        },
        {
          "x": 490,
          "y": 355,
          "side": "t",
          "text": "2"
        },
        {
          "x": 495,
          "y": 300,
          "side": "t",
          "text": "3"
        },
        {
          "x": 555,
          "y": 515,
          "side": "t",
          "text": "5"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Overpass 垃圾箱/银行烟与香蕉道出 A 闪（6.7%）",
        "url": "https://nades.ai/zh/overpass"
      }
    ],
    "adaptationNote": "A 大双烟与香蕉道火闪全为纯静态稳扔，单排也能轻松带队平推 A 包。"
  },
  {
    "id": "ovp-tac-t-b-heaven-bridge-exec",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "B 二楼烟 + 水下 B 桥烟 + 油桶火 + B 柱/怪物洞双闪打 B",
    "subtitle": "游乐园教科书级打 B 全套 · 全部纯左键零跳投把 B 包清成空城",
    "players": "单排极强（水下 1 人可包办核心烟火闪）",
    "timing": "长枪局 / 强起局（1:42–0:40）",
    "callout": "「等怪物洞烟和短管火完！水下纯左键把 B 二楼烟、B 桥烟和油桶火全给上，再接 B 柱闪和怪物洞出洞闪双线平推 B！」",
    "summary": "游乐园最经典的 B 区爆弹——全套 5 颗道具 100% 都是原地左键直扔！水下贴暗洞铁栅栏纯左键封 B 桥烟、短管下纯左键封 B 二楼烟彻底断绝警家与二楼狙击，红柱纯左键烧油桶火烤死阴人，紧接红柱进 B 柱高爆闪 + 怪物洞外出洞闪，短管与怪物洞双线平推占 B。",
    "roles": [
      {
        "badge": "1",
        "name": "水下 B 桥烟 + 油桶火/B 柱闪",
        "task": "水下暗洞铁栅栏纯左键封 B 桥烟，移步红柱纯左键烧油桶火并补进 B 柱高爆闪，一人把 B 包全清干净。"
      },
      {
        "badge": "2",
        "name": "短管 B 二楼烟/突击",
        "task": "在短管下纯左键封死 B 二楼（Heaven）烟，借 1 号位 B 柱闪第一时间冲短管清毒坑与柱后。"
      },
      {
        "badge": "3",
        "name": "怪物洞高爆闪/首出",
        "task": "等 CT 警家怪物洞烟快散，在怪物洞外纯左键扔出洞高爆闪，白掉怪物洞口与 B 柱后同步强冲包点。"
      },
      {
        "badge": "4",
        "name": "怪物洞包匪/补枪",
        "task": "紧跟 3 号位出洞直接包点柱后下安全包，下完卡水下与怪物洞交叉。"
      },
      {
        "badge": "5",
        "name": "连接/厕所防绕后",
        "task": "在连接或喷泉造轻微声响牵制 A 点，B 点打响后卡死连接楼梯防 A 回防。"
      }
    ],
    "steps": [
      "【1:46 骗出 CT 怪物洞烟与短管火】前期先避开 CT 开局怪物洞快烟、短管口防 Rush 火与炸短管雷，水下静候道具耗尽。",
      "【1:32 双纯左键烟锁死 B 后场】2 号位短管下纯左键封 B 二楼烟，1 号位水下暗洞纯左键封 B 桥烟，警家与二楼彻底失明。",
      "【1:25 油桶火 + 双高爆闪】1 号位水下红柱纯左键烧油桶火 + 进 B 柱闪，3 号位怪物洞外同步扔纯左键出洞闪。",
      "【1:22 短管怪物洞双线吞 B】短管与怪物洞同时拉出清柱后、毒坑与工地，快速下包后转守二楼烟边与水下。"
    ],
    "fallback": "若水下推进时吃到 CT B 包反清短管闪 + 炸短管消耗雷打残两人：切忌继续硬挤短管，立刻保留怪物洞 1 人断后，其余人经连接直转游乐场打空 A。",
    "utilities": [
      "overpass-heaven",
      "overpass-t-smoke-bridge-water",
      "overpass-t-smoke-barrels-water",
      "overpass-t-molly-barrels-water",
      "overpass-t-flash-pillar-water",
      "overpass-t-flash-water-alley",
      "overpass-t-flash-monster-out",
      "overpass-t-molly-pit-water"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              740,
              910
            ],
            [
              665,
              535
            ],
            [
              660,
              425
            ],
            [
              705,
              345
            ]
          ],
          "color": "t",
          "label": "水下短管双烟火闪进B"
        },
        {
          "pts": [
            [
              740,
              910
            ],
            [
              835,
              625
            ],
            [
              825,
              445
            ],
            [
              765,
              355
            ]
          ],
          "color": "t2",
          "label": "怪物洞出洞闪同步冲"
        },
        {
          "pts": [
            [
              555,
              535
            ],
            [
              535,
              425
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "连接牵制断回防"
        }
      ],
      "utils": [
        {
          "x": 730,
          "y": 265,
          "type": "smoke",
          "label": "B二楼烟"
        },
        {
          "x": 655,
          "y": 330,
          "type": "smoke",
          "label": "水下B桥烟"
        },
        {
          "x": 705,
          "y": 305,
          "type": "molotov",
          "label": "油桶火"
        },
        {
          "x": 745,
          "y": 355,
          "type": "flash",
          "label": "B柱闪"
        },
        {
          "x": 798,
          "y": 420,
          "type": "flash",
          "label": "怪物洞出洞闪"
        }
      ],
      "markers": [
        {
          "x": 665,
          "y": 515,
          "side": "t",
          "text": "1"
        },
        {
          "x": 660,
          "y": 445,
          "side": "t",
          "text": "2"
        },
        {
          "x": 835,
          "y": 525,
          "side": "t",
          "text": "3"
        },
        {
          "x": 555,
          "y": 525,
          "side": "t",
          "text": "5"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Overpass T 水下纯左键封 B 桥烟",
        "url": "https://csnades.gg/overpass/smokes/bridge-from-water"
      },
      {
        "label": "csnades.gg Overpass 水下油桶火/B 柱闪与怪物洞出洞闪",
        "url": "https://csnades.gg/overpass"
      }
    ],
    "adaptationNote": "全套 5 颗核心打 B 道具全部原地左键零跳投，极适合天梯单双排无缝衔接。"
  },
  {
    "id": "ovp-tac-t-water-monster-split",
    "side": "t",
    "style": "standard",
    "roundType": "full",
    "title": "控厕所转水下油桶火 + 怪物洞闪慢夹 B（二次节奏）",
    "subtitle": "克制 CT 开局交光 B 防守道具 · 1:00 后二波水下+怪物洞必破 B",
    "players": "双排厕所转水下极强",
    "timing": "长枪局中后期二次发力（1:15–0:35）",
    "callout": "「先控 30 秒厕所把 CT 拉回 A！1:05 准时经连接汇合水下，二楼烟+B 桥烟+油桶火+出洞闪二波总攻拿下 B！」",
    "summary": "游乐园 CT 开局常在 B 砸完怪物洞烟、短管火和炸短管雷。前期先由 3 人用厕所烟控住游乐场与厕所把 CT 警家协防吸向 A 点，1:05 左右经连接静步滑下水下，趁 CT B 点道具告罄时交出全套纯左键水下烟火闪+怪物洞出洞闪一举拿下 B 包。",
    "roles": [
      {
        "badge": "1",
        "name": "厕所转水下指挥",
        "task": "前期封厕所烟造足控 A 假象，1:05 准时沿连接静步下水，纯左键补 B 桥烟+油桶火带队总攻 B。"
      },
      {
        "badge": "2",
        "name": "短管 B 二楼烟/破点",
        "task": "中期稳控水下防止 CT 前压，1:00 交纯左键 B 二楼烟并随 B 柱闪冲上短管。"
      },
      {
        "badge": "3",
        "name": "怪物洞外潜伏/出洞闪",
        "task": "前期在怪物洞外静音等待 CT 两颗怪物洞烟散尽，总攻瞬间纯左键出洞闪领衔破点。"
      },
      {
        "badge": "4",
        "name": "怪物洞包匪",
        "task": "跟进出洞直接下包，确保 B 沦陷时 A 点 CT 还在银行发呆。"
      },
      {
        "badge": "5",
        "name": "厕所/游乐场断回防",
        "task": "留在厕所外侧再补一颗香蕉道闪延缓 A 点回防，随后偷连接/警家背身。"
      }
    ],
    "steps": [
      "【1:45 控厕所吸走 A 兵力】1 号位封厕所烟，3 人在游乐场与厕所制造压迫感，逼 CT 警家与连接支援 A。",
      "【1:12 经连接静步下水】确认 CT B 点前期烟火已耗尽，1/2 号位经连接无声落位水下红柱与暗洞。",
      "【1:00 纯左键全套打 B】B 二楼烟、水下 B 桥烟、油桶火与 B 柱/怪物洞双闪同步出手。",
      "【0:54 双线秒拿 B 包】短管与怪物洞同时冲垮孤立的 B 点守军下包，5 号位在连接断死 A 点回防。"
    ],
    "fallback": "若连接下水时发现 CT 恰好留人在下水道架连接楼梯：立刻清掉连接位，转而利用人数优势直接从厕所回攻 A 点。",
    "utilities": [
      "overpass-toilets",
      "overpass-t-smoke-bridge-water",
      "overpass-heaven",
      "overpass-t-molly-barrels-water",
      "overpass-t-flash-monster-out",
      "overpass-t-molly-pit-water"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              445,
              465
            ],
            [
              555,
              535
            ],
            [
              665,
              515
            ],
            [
              660,
              420
            ],
            [
              705,
              345
            ]
          ],
          "color": "t",
          "label": "厕所经连接转水下夹B"
        },
        {
          "pts": [
            [
              835,
              525
            ],
            [
              815,
              405
            ],
            [
              765,
              355
            ]
          ],
          "color": "t2",
          "label": "怪物洞潜伏同步出"
        }
      ],
      "utils": [
        {
          "x": 445,
          "y": 420,
          "type": "smoke",
          "label": "前期厕所烟"
        },
        {
          "x": 655,
          "y": 330,
          "type": "smoke",
          "label": "B桥烟"
        },
        {
          "x": 730,
          "y": 265,
          "type": "smoke",
          "label": "B二楼烟"
        },
        {
          "x": 705,
          "y": 305,
          "type": "molotov",
          "label": "油桶火"
        },
        {
          "x": 798,
          "y": 420,
          "type": "flash",
          "label": "出洞闪"
        }
      ],
      "markers": [
        {
          "x": 565,
          "y": 520,
          "side": "t",
          "text": "1"
        },
        {
          "x": 665,
          "y": 485,
          "side": "t",
          "text": "2"
        },
        {
          "x": 835,
          "y": 515,
          "side": "t",
          "text": "3"
        },
        {
          "x": 445,
          "y": 455,
          "side": "t",
          "text": "5"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Overpass 控厕所转水下夹 B 节奏",
        "url": "https://bo3.gg/games/cs2/maps/overpass"
      }
    ],
    "adaptationNote": "结合游乐园 T 方厕所控图与水下/怪物洞核心道具，把单排最怕的 B 开局烟火彻底绕开。"
  },
  {
    "id": "ovp-tac-t-unc-fast-monster-b",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "开局怪物洞高爆出洞闪 + 水下 B 桥烟快提 B 包",
    "subtitle": "惩治省道具或慢封怪物洞烟的 CT · 15 秒贴脸闪出怪物洞打崩 B",
    "players": "5 人抱团提速（强起/手枪/打乱节奏极强）",
    "timing": "开局极速提 B（1:55–1:38）",
    "callout": "「对面怪物洞烟封得慢！开局四个人直接冲怪物洞，我洞外给纯左键高爆出洞闪直接踩脸冲 B，水下一个人补 B 桥烟和 B 柱闪！」",
    "summary": "当 CT B 主守习惯省开局怪物洞快烟、靠油桶位慢补烟或优先炸短管雷时，T 4 人开局直奔怪物洞，借助纯左键怪物洞外高爆出洞闪瞬间白掉怪物洞口与 B 柱大狙，水下 1 人同步补纯左键 B 桥烟切断警家，15 秒直接踏平 B 包。",
    "roles": [
      {
        "badge": "1",
        "name": "怪物洞出洞闪手",
        "task": "跟紧怪物洞先锋在洞外纯左键直扔出洞高爆闪，闪爆后立刻跟进补枪清毒坑与柱后。"
      },
      {
        "badge": "2",
        "name": "怪物洞首冲破点",
        "task": "开局第一身位贴右壁狂奔，吃出洞闪瞬间大拉清空怪物洞口、油桶与 B 柱。"
      },
      {
        "badge": "3",
        "name": "怪物洞包匪",
        "task": "紧随 2 号位秒冲柱后下包，切忌停在怪物洞内堵住队友。"
      },
      {
        "badge": "4",
        "name": "水下 B 桥烟/短管补枪",
        "task": "直奔水下暗洞纯左键封死 B 桥烟，随后压短管包夹油桶与毒坑。"
      }
    ],
    "steps": [
      "【1:52 极速抢冲怪物洞】4 人满速冲入怪物洞，4 号位直奔水下暗洞准备封 B 桥烟。",
      "【1:46 纯左键出洞高爆闪】1 号位在怪物洞外纯左键扔出高爆出洞闪，全白怪物洞直架狙与 B 柱。",
      "【1:43 全员踏出洞口占 B】2/3 号位背闪冲穿怪物洞，4 号位 B 桥烟落地遮住警家并同步冲上短管。",
      "【1:35 秒下包卡死回防】下完柱后安全包立刻退守怪物洞、水下与毒坑交叉枪线。"
    ],
    "fallback": "若开局 1:48 怪物洞口已经秒落 CT 警家怪物洞快烟且传出反清闪声：前排立刻踩刹车勿混烟白给，全员秒转水下慢控短管或回游乐场打 A。",
    "unconventional": {
      "trigger": "CT 连续两把开局没有秒落怪物洞快烟、或者习惯把重心押在短管雷火时效果爆炸。",
      "cancel": "开局 1:48 见到完美怪物洞快烟糊死洞口时立刻停步转水下。",
      "counter": "经验丰富的怪物洞狙击可能会站 B 柱侧背闪反清；出洞第一枪先预瞄 B 柱右侧与毒坑。"
    },
    "utilities": [
      "overpass-t-flash-monster-out",
      "overpass-t-smoke-bridge-water",
      "overpass-t-flash-pillar-water",
      "overpass-t-molly-pit-water"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              745,
              915
            ],
            [
              845,
              625
            ],
            [
              820,
              415
            ],
            [
              750,
              350
            ]
          ],
          "color": "t",
          "label": "4人闪出怪物洞快提B"
        },
        {
          "pts": [
            [
              735,
              910
            ],
            [
              665,
              535
            ],
            [
              660,
              425
            ],
            [
              705,
              355
            ]
          ],
          "color": "t2",
          "label": "水下B桥烟冲短管"
        }
      ],
      "utils": [
        {
          "x": 798,
          "y": 420,
          "type": "flash",
          "label": "出洞高爆闪"
        },
        {
          "x": 655,
          "y": 330,
          "type": "smoke",
          "label": "水下B桥烟"
        },
        {
          "x": 745,
          "y": 355,
          "type": "flash",
          "label": "B柱闪"
        }
      ],
      "markers": [
        {
          "x": 835,
          "y": 545,
          "side": "t",
          "text": "1"
        },
        {
          "x": 820,
          "y": 445,
          "side": "t",
          "text": "2"
        },
        {
          "x": 665,
          "y": 510,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Overpass T 怪物洞出洞闪",
        "url": "https://csnades.gg/overpass/flashbangs/monster-from-outside-monster"
      }
    ],
    "adaptationNote": "强起买吹风机/MP9 极佳，全纯左键零跳投配合快冲极其干脆。"
  },
  {
    "id": "ovp-tac-t-unc-toilets-fake-b",
    "side": "t",
    "style": "unconventional",
    "roundType": "force",
    "title": "厕所烟 + 香蕉道火闪假打 A 吸回防 → 4 人水下双烟闪打空 B",
    "subtitle": "游乐园最致命声东击西 · 把 B 二楼协防吸回警家后 4 人轻松吞 B",
    "players": "单排极强（厕所 1 人演戏，4 人水下全纯左键打 B）",
    "timing": "CT B 区一见 A 点起烟火就秒回警家支援 A 时（1:38–0:50）",
    "callout": "「对面一听 A 点交火 B 二楼就秒回防！我一个人在厕所封烟再给香蕉道火闪演打 A，你们四个水下静等 5 秒直接二楼+B 桥双烟闪踏平空 B！」",
    "summary": "游乐园从 B 警家回防 A 极快，很多 CT 见 A 烟火就提前把 B 二楼/短管撤回警家。1 名假打手单人封厕所烟、摸到香蕉道交出烧 A 车头火 + 出 A 高爆闪演足总攻 A 戏码，4 名队友静音潜伏水下与怪物洞，5 秒后纯左键全套打 B 轻松吃掉单守 B 包。",
    "roles": [
      {
        "badge": "1",
        "name": "厕所/香蕉道假打手",
        "task": "喷泉坡顶封厕所烟，摸进香蕉道交车头火+高爆出 A 闪并开两枪吸引警家回防，随后在连接/厕所断 A 回防。"
      },
      {
        "badge": "2",
        "name": "水下 B 桥烟 + 油桶火",
        "task": "听香蕉道火闪响起 5 秒后纯左键封 B 桥烟、烧油桶火并补 B 柱闪。"
      },
      {
        "badge": "3",
        "name": "短管二楼烟/突击",
        "task": "短管下纯左键封 B 二楼烟，同步冲短管吞掉孤立 B 主守。"
      },
      {
        "badge": "4",
        "name": "怪物洞出洞闪/包匪",
        "task": "怪物洞外纯左键出洞闪带包冲出快速下包。"
      }
    ],
    "steps": [
      "【1:44 分兵落位】1 号位单人带烟火闪走游乐场/厕所，其余 4 人静音落位水下与怪物洞外。",
      "【1:32 香蕉道单人演戏】1 号位先封厕所烟，摸进香蕉道交车头火 + 高爆出 A 闪，在厕所口点射两枪迫使 CT 调兵回 A。",
      "【1:26 水下 4 人真总攻】等待 5 秒确认 B 二楼转走，水下全套纯左键 B 二楼烟 + B 桥烟 + 油桶火 + 双闪平推空 B。",
      "【1:16 厕所单人偷背身】1 号位在连接楼梯与厕所卡死往回跑的 CT 警家回防。"
    ],
    "fallback": "若香蕉道演戏后发现 A 点居然只剩 1 人且被打残：1 号位直接单杀进 A，水下队友顺连接 8 秒转 A 下包。",
    "unconventional": {
      "trigger": "发现对手 CT B 区协防（尤其二楼/短管位）一听 A 点起烟火就秒回警家时收益拉满。",
      "cancel": "一旦水下队友在水下被 CT 炸短管雷+反清闪提前暴露人数，立刻改真打 A。",
      "counter": "沉稳的 B 主守会死卡怪物洞不动；水下 4 人总攻务必给齐双烟一火双闪确保零损突破。"
    },
    "utilities": [
      "overpass-toilets",
      "overpass-molly-truck-banana-t",
      "overpass-flash-asite-banana-t",
      "overpass-t-smoke-bridge-water",
      "overpass-heaven",
      "overpass-t-flash-along-playground",
      "overpass-t-molly-adefault-divider"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              445,
              725
            ],
            [
              445,
              425
            ],
            [
              495,
              335
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "单人厕所香蕉道佯攻A"
        },
        {
          "pts": [
            [
              665,
              515
            ],
            [
              660,
              425
            ],
            [
              705,
              345
            ]
          ],
          "color": "t",
          "label": "水下真打空B"
        },
        {
          "pts": [
            [
              835,
              525
            ],
            [
              815,
              405
            ],
            [
              765,
              355
            ]
          ],
          "color": "t2",
          "label": "怪物洞同步出"
        }
      ],
      "utils": [
        {
          "x": 445,
          "y": 420,
          "type": "smoke",
          "label": "厕所佯攻烟"
        },
        {
          "x": 535,
          "y": 195,
          "type": "molotov",
          "label": "车头佯攻火"
        },
        {
          "x": 655,
          "y": 330,
          "type": "smoke",
          "label": "B桥真攻烟"
        },
        {
          "x": 730,
          "y": 265,
          "type": "smoke",
          "label": "B二楼真攻烟"
        }
      ],
      "markers": [
        {
          "x": 475,
          "y": 385,
          "side": "t",
          "text": "1"
        },
        {
          "x": 665,
          "y": 510,
          "side": "t",
          "text": "2"
        },
        {
          "x": 835,
          "y": 515,
          "side": "t",
          "text": "4"
        }
      ]
    },
    "sources": [
      {
        "label": "bo3.gg Overpass 假 A 转 B 经典思路",
        "url": "https://bo3.gg/games/cs2/maps/overpass"
      }
    ],
    "adaptationNote": "围绕游乐园 T 方厕所假攻与水下纯左键打 B 构建，单排即可带起全队节奏。"
  },
  {
    "id": "ovp-tac-ct-b-monster-lockdown",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "怪物洞双烟 + 短管雷火 + B 包双反清闪锁死 B 区",
    "subtitle": "游乐园 CT B 区铁桶防线 · 怪物洞双烟与短管雷火联防",
    "players": "双排守 B 极稳 / 单排守怪物洞一手遮天",
    "timing": "长枪局标准防守（1:55–0:35）",
    "callout": "「B 点包在我身上！开局警家固定点封怪物洞烟，油桶位续第二烟加反清怪物洞闪，短管队友炸雷烧火把 B 锁死！」",
    "summary": "围绕游乐园 CT B 区怪物洞与短管打造的铁桶防线。开局好身位用怪物洞快烟、身位差用警家固定点怪物洞烟零失误封死洞口，第一颗烟快散时退油桶位原地跳投无缝续封第二颗怪物洞烟；短管协防交出短管口防 Rush 火与炸短管雷，配合 B 包走道反清怪物洞闪与石柱反清短管闪，将 B 点打造成禁区。",
    "roles": [
      {
        "badge": "1",
        "name": "怪物洞主守",
        "task": "开局警家固定点封怪物洞烟（好身位用快烟），烟快散时在 B 包油桶位续封第二颗怪物洞烟，手里留 B 包走道纯左键反清怪物洞闪专抓出洞 T。"
      },
      {
        "badge": "2",
        "name": "短管/水下协防",
        "task": "开局 B 侧右键跳投烧短管出口防 Rush 火 + 原地跳投炸短管消耗雷，手里留 B 包石柱反清短管闪控死水下。"
      },
      {
        "badge": "3",
        "name": "二楼/警家机动支援",
        "task": "在警家/B 二楼灵活架短管与怪物洞，一旦确定 B 区安静 5 秒内即可支援 A 点。"
      }
    ],
    "steps": [
      "【1:52 怪物洞首烟+短管雷火】1 号位警家封怪物洞烟，2 号位 B 侧交短管防 Rush 火与炸短管消耗雷，直接把 T 快攻 B 扼杀在摇篮里。",
      "【1:34 油桶无缝续第二烟】第一颗怪物洞烟散前 2 秒，1 号位退 B 包油桶位原地跳投无缝补第二颗怪物洞烟，硬拖 36 秒。",
      "【1:20 听出洞/短管给反清闪】听见怪物洞冲锋由 1 号位在 B 包走道纯左键扔反清怪物洞闪；听见短管动静由 2 号位石柱反清短管闪。",
      "【0:45 保命等 A 支援】若 T 砸出全套二楼烟+B 桥烟+油桶火，绝不硬吃火海，退二楼/毒坑保命等 3 号位与 A 点合围回防。"
    ],
    "fallback": "若 T 提前在水下偷掉 2 号位短管防守：1 号位绝不死蹲油桶被短管打侧身，立刻后撤至二楼或警家门洞架死包点等全队回防。",
    "utilities": [
      "overpass-ct-monster-ctspawn",
      "overpass-ct-monster-barrels",
      "overpass-monster",
      "overpass-ct-flash-monster-bsite",
      "overpass-ct-flash-connector-graffiti",
      "overpass-he-pipe-ct",
      "overpass-ct-he-water",
      "overpass-molly-short-ct",
      "overpass-ct-smoke-watertunnel-ctspawn",
      "overpass-ct-molly-water-bentry"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              565,
              165
            ],
            [
              685,
              255
            ],
            [
              715,
              315
            ]
          ],
          "color": "ct",
          "label": "怪物洞双烟+反清闪"
        },
        {
          "pts": [
            [
              565,
              165
            ],
            [
              645,
              285
            ],
            [
              695,
              365
            ]
          ],
          "color": "ct2",
          "label": "短管雷火+反清闪"
        }
      ],
      "utils": [
        {
          "x": 805,
          "y": 405,
          "type": "smoke",
          "label": "怪物洞双烟"
        },
        {
          "x": 785,
          "y": 375,
          "type": "flash",
          "label": "反清怪物洞闪"
        },
        {
          "x": 660,
          "y": 450,
          "type": "molotov",
          "label": "短管防Rush火"
        },
        {
          "x": 675,
          "y": 505,
          "type": "he",
          "label": "炸短管雷"
        }
      ],
      "markers": [
        {
          "x": 710,
          "y": 315,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 720,
          "y": 370,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 730,
          "y": 255,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Overpass CT 警家/油桶怪物洞烟与短管雷火",
        "url": "https://nades.ai/zh/overpass"
      },
      {
        "label": "tactician.it Overpass B 包反清怪物洞闪",
        "url": "https://tactician.it/nades/overpass/monster-flash-from-b-site-0f5e6f4a"
      }
    ],
    "adaptationNote": "全面覆盖游乐园 CT B 区怪物洞与短管防守道具，全部纯静态稳扔。"
  },
  {
    "id": "ovp-tac-ct-a-toilets-b-balanced",
    "side": "ct",
    "style": "standard",
    "roundType": "full",
    "title": "A 中喷泉坡烟 + 厕所反清闪与 B 怪物洞烟双线控图（3A-2B）",
    "subtitle": "补齐游乐园 CT A 区主动控图 · 不把厕所拱手相让的标准 3A-2B",
    "players": "标准 5 人默认防守",
    "timing": "长枪局默认（1:55–0:45）",
    "callout": "「打 3A-2B 控厕所！A 中先封喷泉坡烟、厕所石柱留反清喷泉闪拖住游乐场，B 点怪物洞双烟配短管雷稳守！」",
    "summary": "游乐园 CT 如果放弃厕所退守包点，很容易被 T 轻松控图双线打 A/B。由 A 中步枪原地跳投封死喷泉坡烟，厕所队员用石柱原地跳投反清喷泉/阶梯闪把 T 挡在游乐场外；同时 B 点依靠怪物洞双烟+短管雷火稳住，实现前后呼应的高级防守。",
    "roles": [
      {
        "badge": "1",
        "name": "B 怪物洞主守",
        "task": "怪物洞双烟 + B 包走道反清怪物洞闪稳守 B 主通道，听清水下与怪物洞动静第一时间给 A 报信。"
      },
      {
        "badge": "2",
        "name": "B 短管协防",
        "task": "短管火雷与石柱反清闪锁死短管，确认 B 无动静可压连接帮看水下。"
      },
      {
        "badge": "3",
        "name": "A 中/厕所控图手",
        "task": "开局踩排水栅栏原地跳投封喷泉坡烟切断游乐场视野，手里留厕所石柱反清喷泉闪控住厕所。"
      },
      {
        "badge": "4",
        "name": "A 大/气球架枪",
        "task": "配合喷泉坡烟在 A 大长廊卡位收过点，拿完信息或首杀立刻退回垃圾箱。"
      },
      {
        "badge": "5",
        "name": "A 包/银行回防位",
        "task": "站在银行/车头稳守 A 包，手里留银行后原地跳投回防 A 包闪随时救场。"
      }
    ],
    "steps": [
      "【1:52 双线起烟抢地盘】3 号位 A 中跳投封喷泉坡烟，1 号位警家封怪物洞烟，2 号位短管交火雷。",
      "【1:38 厕所闪控住中盘】3 号位在厕所入口石柱原地跳投反清喷泉闪，配合 4 号位把 T 牢牢压在游乐场后方。",
      "【1:22 A 遇重压稳撤包点】一旦 T 交出厕所烟与香蕉道车头火强攻 A，3/4 号位立刻退回垃圾箱与银行保命，5 号位留银行后回防闪。",
      "【1:10 信息联动重防】任一边确认主力现身，另一边机动位经警家 6 秒内火速支援。"
    ],
    "fallback": "若 3 号位在厕所交火失利：4 号位 A 大切勿恋战，立刻撤回车头/垃圾箱，B 边机动位经警家提速补防 A。",
    "utilities": [
      "overpass-ct-smoke-tramp-amain",
      "overpass-ct-flash-tstairs-divider",
      "overpass-ct-flash-asite-backa",
      "overpass-ct-monster-ctspawn",
      "overpass-ct-smoke-monster-bank",
      "overpass-he-pipe-ct"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              565,
              165
            ],
            [
              475,
              295
            ],
            [
              425,
              445
            ]
          ],
          "color": "ct",
          "label": "A中封喷泉烟控厕所"
        },
        {
          "pts": [
            [
              565,
              165
            ],
            [
              705,
              315
            ]
          ],
          "color": "ct2",
          "label": "怪物洞双烟守B"
        }
      ],
      "utils": [
        {
          "x": 455,
          "y": 645,
          "type": "smoke",
          "label": "喷泉坡烟"
        },
        {
          "x": 435,
          "y": 585,
          "type": "flash",
          "label": "反清喷泉闪"
        },
        {
          "x": 465,
          "y": 175,
          "type": "flash",
          "label": "银行回防闪"
        },
        {
          "x": 805,
          "y": 405,
          "type": "smoke",
          "label": "怪物洞烟"
        }
      ],
      "markers": [
        {
          "x": 710,
          "y": 315,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 720,
          "y": 370,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 425,
          "y": 455,
          "side": "ct",
          "text": "3"
        },
        {
          "x": 465,
          "y": 135,
          "side": "ct",
          "text": "5"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Overpass CT A 中喷泉坡烟与厕所反清闪",
        "url": "https://csnades.gg/overpass/smokes/t-ramp-from-a-main"
      }
    ],
    "adaptationNote": "补齐游乐园 CT A 区/厕所防守手段，与 B 区怪物洞防线形成前后呼应。"
  },
  {
    "id": "ovp-tac-ct-unc-toilets-fountain-push",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "厕所石柱反清喷泉闪双人前压游乐场抢 A 信息",
    "subtitle": "惩治慢控厕所或重水下的 T · 开局直接压穿气球区锁死 A 线",
    "players": "双排厕所+A 大极爽",
    "timing": "T 连续 2 把慢摸游乐场或重兵打水下、不架厕所反闪时（1:48–1:30）",
    "callout": "「对面每把都慢摸游乐场！我厕所石柱给原地跳投反清喷泉闪，两个一起拉出气球区清游乐场，清完空城直接 4 人重 B！」",
    "summary": "当 T 习惯开局在喷泉坡顶慢瞄厕所烟或把大部队压在水下时，CT A 区两人直接发动厕所反清：1 号位在厕所石柱原地跳投反清喷泉/阶梯闪全白游乐场，2 号位同步大拉气球区与喷泉，专抓手里拿着烟的 T，确认空城后瞬间释放 4 人重守 B 点。",
    "roles": [
      {
        "badge": "1",
        "name": "厕所反清闪/补枪",
        "task": "贴厕所入口左侧石柱原地跳投扔反清喷泉闪，扔完立刻前压气球区帮 2 号位补枪。"
      },
      {
        "badge": "2",
        "name": "气球/A 大突击位",
        "task": "提前贴近气球口，吃闪爆瞬间拉出清游乐场阶梯与喷泉。"
      },
      {
        "badge": "3",
        "name": "B 怪物洞主守",
        "task": "一旦 A 队友确认游乐场空无一人，立刻大喊水下与怪物洞高度警戒，准备接 4 人重防。"
      }
    ],
    "steps": [
      "【1:50 极速到位厕所】1/2 号位满速冲到厕所出口与气球区，切忌提前踩漏脚步。",
      "【1:44 石柱跳投反清闪】1 号位贴厕所左侧石柱原地跳投反清喷泉/阶梯闪，高空凌空爆闪。",
      "【1:42 双人速清游乐场】2 号位秒拉清喷泉与楼梯，专抓正在瞄厕所烟的 T。",
      "【1:32 拿信息立刻缩防】清完游乐场绝不硬冲匪家楼梯，留 1 人听游乐场，另一人速转连接/B 支援怪物洞。"
    ],
    "fallback": "若冲到厕所就听到喷泉坡顶秒落厕所烟且大量脚步冲来：立刻取消前压，原地补一颗喷泉坡烟拖延后退守 A 包。",
    "unconventional": {
      "trigger": "T 连续 2 回合在喷泉慢瞄厕所烟或把 4 人重兵押在 B 水下/怪物洞时收益拉满。",
      "cancel": "开局 1:48 见到厕所烟已落或听到 A 大明显大部队脚步时立即取消。",
      "counter": "T 可能在游乐场楼梯下架反清；2 号位拉出只清喷泉与气球角，绝不无闪硬冲匪家楼梯。"
    },
    "utilities": [
      "overpass-ct-flash-tstairs-divider",
      "overpass-ct-smoke-tramp-amain"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              425,
              455
            ],
            [
              435,
              585
            ],
            [
              445,
              715
            ]
          ],
          "color": "ct",
          "label": "借反清闪压游乐场"
        }
      ],
      "utils": [
        {
          "x": 445,
          "y": 645,
          "type": "flash",
          "label": "厕所反清喷泉闪"
        }
      ],
      "markers": [
        {
          "x": 425,
          "y": 465,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 385,
          "y": 545,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 710,
          "y": 315,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "csnades.gg Overpass CT 厕所反清喷泉闪",
        "url": "https://csnades.gg/overpass/flashbangs/t-stairs-from-divider"
      }
    ],
    "adaptationNote": "A 区拿完游乐场信息后，B 区怪物洞防线立刻能得到 3–4 人重防支援。"
  },
  {
    "id": "ovp-tac-ct-unc-monster-flash-crunch",
    "side": "ct",
    "style": "unconventional",
    "roundType": "force",
    "title": "B 包反清怪物洞闪 + 短管炸雷强反水下与怪物洞",
    "subtitle": "专治慢控水下和蹲怪物洞的 T · 主动双反清直接把 B 通道清穿",
    "players": "双排守 B 极爽（怪物洞+短管）",
    "timing": "T 连续 2 把等怪物洞烟散后慢排水下双烟/怪物洞闪时（1:44–1:24）",
    "callout": "「对面每把等烟散才在水下慢排 B 桥烟！我短管先炸雷再给石柱反清短管闪，你吃 B 包走道反清怪物洞闪直接把水下和怪物洞一起清穿！」",
    "summary": "当 T 习惯慢控水下、等 CT 开局烟灭后再排 B 二楼与 B 桥烟时，CT B 双人主动发起连环反清：短管先砸炸短管消耗雷 + 石柱反清短管闪清穿水下，怪物洞同步给 B 包走道纯左键反清怪物洞闪探出洞口，直接把水下与怪物洞变成 CT 控图区。",
    "roles": [
      {
        "badge": "1",
        "name": "怪物洞反清闪/收割",
        "task": "站 B 包走道纯左键扔反清怪物洞闪，闪爆瞬间闪身拉出清怪物洞口与暗角，拿首杀立刻缩回。"
      },
      {
        "badge": "2",
        "name": "短管雷闪反清手",
        "task": "开局炸短管消耗雷后接石柱反清短管闪，压下短管清穿水下暗洞与红柱。"
      },
      {
        "badge": "3",
        "name": "警家/二楼后手架枪",
        "task": "在二楼高点架短管与怪物洞，确保双人前压若失手仍能保住 B 包。"
      }
    ],
    "steps": [
      "【1:46 短管雷先消耗】2 号位先交 B 侧炸短管消耗雷，打乱水下摸点 T 血量。",
      "【1:38 双反清闪同步出手】1 号位在 B 包走道纯左键给反清怪物洞闪，2 号位同步在石柱给反清短管闪。",
      "【1:35 双线清穿怪物洞与水下】1 号位清怪物洞口、2 号位压进水下红柱清暗洞，专抓正切烟的 T。",
      "【1:26 留 1 人看水下、全队重 A】一旦确认 B 水下/怪物洞空城，立刻让 2 号位快速经连接上 A 形成 4 人重 A。"
    ],
    "fallback": "若短管雷刚炸就听到水下与怪物洞 4 人同时强提速：立刻取消前压，1 号位油桶补怪物洞烟、2 号位烧短管防 Rush 火转回铁桶阵。",
    "unconventional": {
      "trigger": "T 连续 2 把习惯慢控水下、等 CT 第一颗烟散才排 B 爆弹时奇效极大。",
      "cancel": "开局 1:48 已听见怪物洞满速大脚步冲锋时绝不前压，直接改封怪物洞烟稳守。",
      "counter": "T 可能在怪物洞外架大狙反抽洞口；1 号位务必先出 B 包走道纯左键反清闪再露身，绝不干拉。"
    },
    "utilities": [
      "overpass-ct-flash-monster-bsite",
      "overpass-he-pipe-ct",
      "overpass-ct-he-condoor",
      "overpass-ct-flash-pipe-bsite",
      "overpass-ct-monster-barrels",
      "overpass-ct-flash-botcon-construction"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              715,
              345
            ],
            [
              805,
              415
            ],
            [
              835,
              515
            ]
          ],
          "color": "ct",
          "label": "反清闪压怪物洞"
        },
        {
          "pts": [
            [
              700,
              385
            ],
            [
              660,
              445
            ],
            [
              665,
              525
            ]
          ],
          "color": "ct2",
          "label": "短管雷闪反清水下"
        }
      ],
      "utils": [
        {
          "x": 785,
          "y": 375,
          "type": "flash",
          "label": "反清怪物洞闪"
        },
        {
          "x": 675,
          "y": 505,
          "type": "he",
          "label": "炸短管雷"
        },
        {
          "x": 620,
          "y": 485,
          "type": "flash",
          "label": "反清短管闪"
        }
      ],
      "markers": [
        {
          "x": 735,
          "y": 355,
          "side": "ct",
          "text": "1"
        },
        {
          "x": 695,
          "y": 395,
          "side": "ct",
          "text": "2"
        },
        {
          "x": 730,
          "y": 255,
          "side": "ct",
          "text": "3"
        }
      ]
    },
    "sources": [
      {
        "label": "tactician.it Overpass B 包反清怪物洞闪与短管闪",
        "url": "https://tactician.it/nades/overpass/monster-flash-from-b-site-0f5e6f4a"
      }
    ],
    "adaptationNote": "围绕游乐园 CT 怪物洞与短管反清双闪+短管雷打造，主动撕碎 T 水下慢控。"
  },
  {
    "id": "ovp-tac-t-pistol-monster-water-rush",
    "side": "t",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局水下+怪物洞双线烟闪快提 B",
    "subtitle": "3 半甲 + 2 烟闪手（$800）· 封 B 二楼/B 桥双口同步碾压 B 包",
    "players": "单排可呼 / 5 人提速最稳",
    "timing": "手枪局开局（$800，1:55–1:25）",
    "callout": "「手枪局 2 怪物洞 3 下水直接夹 B！水下封 B 二楼+B 桥配 B 柱闪，怪物洞给出洞高爆闪，倒数 3-2-1 双口一起冲！」",
    "summary": "死亡游乐园 T 方手枪局冲击力最强的双线打 B。只靠单线冲怪物洞很容易被 CT 一颗烟/雷拖死，拆成 2 怪物洞 + 3 水下同步推进：水下工具人纯左键封死 B 二楼与 B 桥、顺手甩 B 柱闪，怪物洞同步给纯左键出洞闪，彻底撕碎 CT B 区交叉火力。",
    "roles": [
      {
        "badge": "1",
        "name": "怪物洞一号破点（半甲）",
        "task": "买 $650 半甲，等出洞高爆闪爆开瞬间直接冲出怪物洞，优先清理水池与 B 柱近角。"
      },
      {
        "badge": "2",
        "name": "怪物洞道具手（双闪+P250）",
        "task": "买双闪（$400）+ P250（$300），洞外纯左键甩怪物洞高爆出洞闪，随后紧跟 1 号位补枪。"
      },
      {
        "badge": "3",
        "name": "水下短管破点（半甲）",
        "task": "买 $650 半甲，抢先跳水清短管近点，等 B 二楼烟落且 B 柱闪爆开同步拉出短管夹 B。"
      },
      {
        "badge": "4",
        "name": "水下双烟一闪手",
        "task": "买 B 二楼烟（$300）+ B 桥烟（$300）+ B 柱闪（$200），全程纯左键零失误铺齐 B 点双烟并补进点闪。"
      },
      {
        "badge": "5",
        "name": "水下二号包匪（半甲）",
        "task": "买 $650 半甲带 C4，紧跟 3 号位出短管清毒坑与油桶，迅速贴柱下安全包并架短管/工地。"
      }
    ],
    "steps": [
      "【买枪分工】1/3/5 号位买半甲（$650），4 号位双烟一闪（$800）走水下，2 号位双闪 + P250（$700）走怪物洞。",
      "【1:49 双线铺烟】4 号位下水立刻纯左键封 B 二楼烟与 B 桥烟，1/2 号位静音贴近怪物洞口避开开局烟雷。",
      "【1:42 双口齐闪】倒数 3-2-1，2 号位给怪物洞纯左键出洞闪、4 号位给水下进 B 柱闪，怪物洞与短管两路同时涌入包点。",
      "【1:32 下包守包】优先清理油桶与毒坑下包，留人卡短管、工地与怪物洞口交叉架枪，利用近距火力压制 CT 回防。"
    ],
    "fallback": "若 CT 开局怪物洞封烟+短管炸高伤雷硬堵：怪物洞 2 人先不强出，水下 3 人立刻从连接上楼梯配合游乐场转攻空虚的 A 点。",
    "utilities": [
      "overpass-heaven",
      "overpass-t-flash-monster-out",
      "overpass-t-flash-pillar-water",
      "overpass-t-smoke-bridge-water"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              745,
              920
            ],
            [
              835,
              745
            ],
            [
              838,
              540
            ],
            [
              775,
              405
            ]
          ],
          "color": "t",
          "label": "怪物洞冲B"
        },
        {
          "pts": [
            [
              720,
              905
            ],
            [
              685,
              690
            ],
            [
              665,
              515
            ],
            [
              668,
              415
            ],
            [
              712,
              345
            ]
          ],
          "color": "t2",
          "label": "水下短管夹B"
        },
        {
          "pts": [
            [
              665,
              515
            ],
            [
              555,
              520
            ],
            [
              455,
              485
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "遇重防转A"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 735,
          "y": 260,
          "label": "B二楼烟"
        },
        {
          "type": "smoke",
          "x": 658,
          "y": 332,
          "label": "B桥烟"
        },
        {
          "type": "flash",
          "x": 742,
          "y": 368,
          "label": "B柱闪"
        },
        {
          "type": "flash",
          "x": 815,
          "y": 465,
          "label": "出洞闪"
        }
      ],
      "markers": [
        {
          "x": 845,
          "y": 565,
          "text": "1",
          "side": "t"
        },
        {
          "x": 805,
          "y": 638,
          "text": "2",
          "side": "t"
        },
        {
          "x": 665,
          "y": 515,
          "text": "3",
          "side": "t"
        },
        {
          "x": 688,
          "y": 598,
          "text": "4",
          "side": "t"
        },
        {
          "x": 482,
          "y": 685,
          "text": "5",
          "side": "t"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Overpass 水下与怪物洞打 B 道具",
        "url": "https://nades.ai/zh/overpass/sheets"
      }
    ],
    "adaptationNote": "游乐园手枪局经典水下+怪物洞 3-2 夹 B，B 二楼烟、B 桥烟、B 柱闪与出洞闪全部纯左键零跑跳，执行率极高。"
  },
  {
    "id": "ovp-tac-ct-pistol-b-pipe-he-flash",
    "side": "ct",
    "style": "pistol",
    "roundType": "pistol",
    "title": "手枪局 3B-2A 怪物洞烟 + 短管雷反清",
    "subtitle": "1 钳子 + 3 半甲 + 怪物洞烟/短管雷闪（$800）· 锁死游乐园快 B",
    "players": "单排默认 / 双排 B 区铁桶",
    "timing": "手枪局开局（$800，1:55–1:15）",
    "callout": "「手枪局 3B-2A！B 区开局警家直接封怪物洞，短管口一颗炸雷配反清闪全白水下，A 区两人站厕所与银行保命收信息！」",
    "summary": "死亡游乐园 CT 手枪局防 Rush B 胜率最高的 3B-2A 铁桶阵。B 区开局直接封死怪物洞口、并用 B 侧炸短管消耗雷痛击抢水下 T，配合包点纯左键反清怪物洞闪与反清短管闪收割残血；A 区 2 人站中远距离用 USP 稳控厕所与 A 大，随时准备回防。",
    "roles": [
      {
        "badge": "1",
        "name": "B 包全道具主守（烟+雷+闪）",
        "task": "买怪物洞烟（$300）+ 短管雷（$300）+ 反清闪（$200），开局警家固定点封怪物洞，就位后补炸短管雷与反清闪。"
      },
      {
        "badge": "2",
        "name": "B 二楼/走道主枪（半甲）",
        "task": "买 $650 半甲，站 B 二楼或走道架怪物洞与短管交叉，利用高低差 USP 远距爆头。"
      },
      {
        "badge": "3",
        "name": "B 桥/短管协防（钳子+闪）",
        "task": "买拆弹器（$400）+ 反清闪（$200），卡 B 桥/工地盯短管与连接脚步，保证手枪局必有钳子。"
      },
      {
        "badge": "4",
        "name": "厕所信息位（半甲）",
        "task": "买 $650 半甲，站厕所与分岔收喷泉/A 大声音，遇重兵打 A 第一时间报点并保命后撤。"
      },
      {
        "badge": "5",
        "name": "A 包/银行主守（半甲）",
        "task": "买 $650 半甲，远距架 A 大与香蕉道，绝不近身硬拼，拖到 B 区 3 人 5 秒经警家满编回防。"
      }
    ],
    "steps": [
      "【买枪分工】2/4/5 号位买半甲（$650），3 号位拆弹器 + 闪（$600），1 号位烟 + 手雷 + 闪（$800）。",
      "【1:51 封洞炸管】1 号位警家固定点秒封怪物洞烟（有好身位可直接怪物洞快烟），到 B 侧顺手甩短管消耗雷砸残抢水 T。",
      "【1:42 交叉反清】若 T 顶烟冲怪物洞，1 号位纯左键补 B 包反清怪物洞闪让 2 号位二楼收割；若抢短管，3 号位补反清短管闪。",
      "【1:25 极速回防 A】确认 T 转向 A 区后，留 1 人断连接，3 号位带钳子率 B 区 2 人从警家 5 秒内同步夹击 A 包点。"
    ],
    "fallback": "若开局 B 区零声音且厕所 4 号位听见游乐场 4 人以上推进：3 号位立刻带钳子从连接/警家提早补 A，B 区留 2 人守 10 秒再视包点落位全员回防。",
    "utilities": [
      "overpass-ct-monster-ctspawn",
      "overpass-he-pipe-ct",
      "overpass-ct-flash-monster-bsite",
      "overpass-ct-flash-pipe-bsite"
    ],
    "radar": {
      "routes": [
        {
          "pts": [
            [
              565,
              165
            ],
            [
              685,
              240
            ],
            [
              725,
              325
            ]
          ],
          "color": "ct",
          "label": "3B烟雷铁桶"
        },
        {
          "pts": [
            [
              565,
              165
            ],
            [
              625,
              290
            ],
            [
              635,
              385
            ]
          ],
          "color": "ct2",
          "label": "短管桥位协防"
        },
        {
          "pts": [
            [
              565,
              165
            ],
            [
              475,
              210
            ],
            [
              425,
              415
            ]
          ],
          "color": "alt",
          "dashed": true,
          "label": "2A厕所/银行"
        }
      ],
      "utils": [
        {
          "type": "smoke",
          "x": 828,
          "y": 422,
          "label": "怪物洞烟"
        },
        {
          "type": "flash",
          "x": 805,
          "y": 342,
          "label": "反怪物闪"
        },
        {
          "type": "he",
          "x": 691,
          "y": 520,
          "label": "短管雷"
        },
        {
          "type": "flash",
          "x": 615,
          "y": 478,
          "label": "反短管闪"
        }
      ],
      "markers": [
        {
          "x": 735,
          "y": 278,
          "text": "1",
          "side": "ct"
        },
        {
          "x": 702,
          "y": 375,
          "text": "2",
          "side": "ct"
        },
        {
          "x": 628,
          "y": 342,
          "text": "3",
          "side": "ct"
        },
        {
          "x": 465,
          "y": 238,
          "text": "4",
          "side": "ct"
        },
        {
          "x": 418,
          "y": 425,
          "text": "5",
          "side": "ct"
        }
      ]
    },
    "sources": [
      {
        "label": "nades.ai Overpass CT 怪物洞与短管防守道具",
        "url": "https://nades.ai/zh/overpass/sheets"
      }
    ],
    "adaptationNote": "游乐园 CT 手枪局 3B-2A 高胜率配置，兼顾 1 钳子回防保障与怪物洞烟 + 短管高爆雷双保险。"
  }
];

const OVERPASS_PLAYSTYLES = [
  {
    "id": "ovp-play-t-std-toilets",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 厕所",
    "zone": "厕所",
    "title": "T 厕所标准控图（喷泉坡顶厕所烟 + 香蕉道火闪）",
    "choice": "开局避开 CT 喷泉坡烟与厕所反清闪后，在喷泉坡顶原地跳投封厕所烟安全接管厕所与气球区；落位香蕉道后视敌情交同站位烧 A 车头火 + 高爆出 A 闪，压迫 A 点后灵活决定转打 A 或经连接下水打 B。",
    "info": "听清厕所内有没有 CT 退防脚步、银行有没有大狙开镜，以及下水道连接有没有 CT 前顶。",
    "risk": "开局闷头冲进游乐场楼梯极易吃 CT 厕所石柱反清喷泉闪全白被双人收割。",
    "retreat": "若 CT 3 人重控厕所与 A 大，绝不硬送人头，留一颗烟雾拖住后直接经连接滑进水下打空 B。",
    "utilities": [
      "overpass-toilets",
      "overpass-flash-asite-banana-t",
      "overpass-molly-truck-banana-t",
      "overpass-t-flash-along-playground",
      "overpass-t-molly-adefault-divider"
    ],
    "sourceNote": "游乐园 T 方厕所控图打法，全部纯静态稳扔。",
    "sources": [
      {
        "label": "nades.ai Overpass 厕所控图烟与香蕉道火闪",
        "url": "https://nades.ai/zh/overpass"
      }
    ]
  },
  {
    "id": "ovp-play-t-std-a-core",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · A区",
    "zone": "A区",
    "title": "T A 区核心爆弹（垃圾箱烟 + 纯左键银行烟 + 车头火闪）",
    "choice": "控下 A 大与厕所后，A 大原地跳投封垃圾箱烟 + 纯左键封银行烟切断后场狙击，香蕉道同站位补烧 A 车头火与高爆出 A 闪，双线夹击下包后卡死银行烟与厕所。",
    "info": "看银行后有没有飞出 CT 回防 A 包闪，提防银行烟散后双人强反。",
    "risk": "漏封银行烟冲 A 包极易被银行大狙架死包点连穿两人。",
    "retreat": "若 A 大先减员或吃满银行回防闪，立刻缩回厕所掩体重组，绝不无掩体强下包。",
    "utilities": [
      "overpass-bins",
      "overpass-bank",
      "overpass-molly-truck-banana-t",
      "overpass-flash-asite-banana-t",
      "overpass-t-flash-along-playground",
      "overpass-t-molly-adefault-divider"
    ],
    "sourceNote": "游乐园 T 方 A 区核心烟打法，A 大两颗核心烟轻松记牢。",
    "sources": [
      {
        "label": "nades.ai Overpass 垃圾箱烟与银行烟",
        "url": "https://nades.ai/zh/overpass"
      }
    ]
  },
  {
    "id": "ovp-play-t-std-b-core",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · B区",
    "zone": "B区",
    "title": "T B 区全纯左键核心爆弹（二楼烟 + B 桥烟 + 油桶火 + B 柱闪）",
    "choice": "游乐园打 B 最顺手的纯左键连招：短管下纯左键封 B 二楼烟，水下暗洞铁栅栏纯左键封 B 桥烟，水下红柱纯左键连交烧油桶火 + 进 B 柱高爆闪，零跳投直接帮队友平推 B 包。",
    "info": "进水下前先听 3 秒防 CT 开局炸短管消耗雷与短管防 Rush 火，听完道具落定再站点起爆弹。",
    "risk": "水下刚架好道具就吃到 CT B 包石柱反清短管闪被强清，务必让队友在红柱侧帮架水下。",
    "retreat": "听到石柱反清短管闪立刻背身躲红柱后，绝不傻站水下空地吃白。",
    "utilities": [
      "overpass-heaven",
      "overpass-t-smoke-bridge-water",
      "overpass-t-molly-barrels-water",
      "overpass-t-flash-pillar-water",
      "overpass-t-molly-pit-water"
    ],
    "sourceNote": "游乐园 T 方 B 区核心道具打法，四颗全纯左键零跳投。",
    "sources": [
      {
        "label": "csnades.gg Overpass T 水下 B 桥烟与油桶火",
        "url": "https://csnades.gg/overpass/smokes/bridge-from-water"
      }
    ]
  },
  {
    "id": "ovp-play-t-std-monster-entry",
    "side": "t",
    "style": "standard",
    "role": "T 步枪 · 怪物洞",
    "zone": "怪物洞",
    "title": "T 怪物洞外高爆出洞闪破点与骗烟节奏",
    "choice": "前期先在怪物洞外静音听 CT 警家怪物洞烟与油桶续烟，绝不盲目混烟送狙；等第二颗烟散或配合水下双烟时，在怪物洞外纯左键扔出洞高爆闪同步拉出，直接白掉洞口直架狙与 B 柱。",
    "info": "盯紧洞口烟数量——如果 CT 连续交出两颗怪物洞烟，说明怪物洞主守手里没烟了，二波闪出必破。",
    "risk": "混怪物洞烟冲出来面对 CT 大狙和油桶交叉几乎零换一。",
    "retreat": "听到 CT B 包走道反清怪物洞闪声立刻背身退回怪物洞拐角避闪。",
    "utilities": [
      "overpass-t-flash-monster-out",
      "overpass-t-smoke-bridge-water",
      "overpass-t-molly-pit-water"
    ],
    "sourceNote": "纯左键怪物洞出洞闪配合水下短管双线同步效果最佳。",
    "sources": [
      {
        "label": "csnades.gg Overpass 怪物洞出洞闪",
        "url": "https://csnades.gg/overpass/flashbangs/monster-from-outside-monster"
      }
    ]
  },
  {
    "id": "ovp-play-t-unc-connector-lurk",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · 厕所",
    "zone": "厕所",
    "title": "T 连接/下水道单人静摸断 A/B 双向回防",
    "choice": "队友准备总攻 A 包或 B 包时，你单人静步占住连接楼梯（上可偷厕所/香蕉道，下可偷水下/短管）；等包点打响 3 秒后静摸出厕所或短管，专门收割从另半区跑来回防的 CT 侧身。",
    "info": "连接门开关声与头顶厕所/水下脚步清晰无比，站在连接中段可掌握半张地图信息。",
    "risk": "连接门打开时声音极大，未确认厕所安全就开门极易被厕所内步枪直接穿门秒杀。",
    "retreat": "拿到 1 个回防击杀立刻锁死连接或顺势退回包点帮守包，切忌恋战追警家。",
    "unconventional": {
      "trigger": "发现对手 CT 习惯通过连接与厕所快速跨区回防时单摸连接收益极大。",
      "cancel": "开局听见 CT 强压连接下水查人时立刻切枪架连接门反打或退回游乐场。",
      "counter": "警觉的 CT 会留人架连接门；开门前先静听 3 秒确认无近点脚步再摸出。"
    },
    "utilities": [
      "overpass-toilets",
      "overpass-t-smoke-bridge-water"
    ],
    "sourceNote": "游乐园 T 方厕所/连接单摸变招，连接是游乐园最致命的单摸轴心。",
    "sources": [
      {
        "label": "bo3.gg Overpass 连接单摸控制思路",
        "url": "https://bo3.gg/games/cs2/maps/overpass"
      }
    ]
  },
  {
    "id": "ovp-play-t-unc-fast-a-long",
    "side": "t",
    "style": "unconventional",
    "role": "T 步枪 · A区",
    "zone": "A区",
    "title": "T A 大快封垃圾箱+银行双烟突袭（绕过重兵厕所）",
    "choice": "当 CT 连续用喷泉坡烟 + 厕所反清闪把游乐场/厕所守成铁板时，改由 4 人开局贴左侧直冲 A 大，秒封垃圾箱烟与纯左键银行烟直接强冲 A 包后点，彻底绕开 CT 厕所重防。",
    "info": "冲 A 大前留 1 人在喷泉给假脚步吸住厕所反清闪。",
    "risk": "A 大长廊极其狭长，若遇 CT 大狙刚好直架 A 大需要提前闪光或双人同拉换枪。",
    "retreat": "A 大口若被大狙连抽或吃到银行闪立刻停步，改借喷泉转水下打空 B。",
    "unconventional": {
      "trigger": "CT 连续 2 把用厕所反清闪重压游乐场、A 大只留垃圾箱单人远架时出奇制胜。",
      "cancel": "A 大口刚露头就见 CT 喷泉烟+双人重卡 A 大时迅速转水下。",
      "counter": "银行后 CT 会随时甩出回防 A 包闪；进包点第一时间抢下车头与银行掩体。"
    },
    "utilities": [
      "overpass-bins",
      "overpass-bank",
      "overpass-flash-asite-banana-t",
      "overpass-t-flash-along-playground",
      "overpass-t-molly-adefault-divider"
    ],
    "sourceNote": "游乐园 T 方 A 大提速打法，避实击虚绕开厕所重防。",
    "sources": [
      {
        "label": "nades.ai Overpass A 大双烟",
        "url": "https://nades.ai/zh/overpass"
      }
    ]
  },
  {
    "id": "ovp-play-ct-std-monster-rifle",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · 怪物洞",
    "zone": "怪物洞",
    "title": "CT 怪物洞步枪标准双烟铁桶守法（警家烟 + 油桶续烟 + 反清闪）",
    "choice": "开局好身位用怪物洞快烟（身位差用警家固定点怪物洞烟）第一时间锁死洞口，第一颗烟快散时退 B 包油桶位原地跳投无缝续第二颗怪物洞烟；手里死捏 B 包走道纯左键反清怪物洞闪，听见出洞冲锋立刻闪白收割。",
    "info": "听清怪物洞外脚步人数、水下有没有扔 B 桥烟/油桶火声，只要 T 进水下排道具立刻喊短管队友与警家协防。",
    "risk": "死蹲油桶位一动不动极易吃 T 水下纯左键烧油桶火被烤死，或吃出洞闪被瞬秒。",
    "retreat": "看到 B 二楼烟+B 桥烟+油桶火全套砸下立刻撤出油桶退二楼或毒坑掩体，保命等 A 区队友回防。",
    "utilities": [
      "overpass-ct-monster-ctspawn",
      "overpass-ct-monster-barrels",
      "overpass-monster",
      "overpass-ct-flash-monster-bsite"
    ],
    "sourceNote": "游乐园 CT 步枪怪物洞防守打法，双烟+反清闪零漏洞。",
    "sources": [
      {
        "label": "nades.ai Overpass CT 警家与油桶怪物洞烟",
        "url": "https://nades.ai/zh/overpass"
      }
    ]
  },
  {
    "id": "ovp-play-ct-std-monster-awp",
    "side": "ct",
    "style": "standard",
    "role": "CT 狙击 · 怪物洞",
    "zone": "怪物洞",
    "title": "CT 怪物洞大狙稳健抽人与 B 柱/二楼轮换",
    "choice": "开局不封洞烟时可在毒坑、B 柱侧或 B 二楼直架怪物洞一枪（开完即缩绝不贪第二枪）；拿完首杀或对面起反清节奏时，直接补警家/油桶怪物洞烟 + B 包走道反清闪，随时换去二楼或警家门洞打第二条狙线。",
    "info": "开局 5 秒内看清怪物洞是否有人满速前冲，并结合短管雷伤害判断对手是否全员重 B。",
    "risk": "开局大狙明站怪物洞正对面最容易吃 T 怪物洞外纯左键出洞高爆闪直接白给 $4750。",
    "retreat": "听到洞外高爆闪或水下 B 桥烟落立刻收镜退二楼/警家，大狙留在二楼防下包比死在油桶值钱十倍。",
    "utilities": [
      "overpass-ct-monster-ctspawn",
      "overpass-ct-monster-barrels",
      "overpass-ct-flash-monster-bsite",
      "overpass-he-pipe-ct"
    ],
    "sourceNote": "游乐园 CT 狙击怪物洞防守打法，核心是抽一枪就换位、绝不硬吃出洞闪。",
    "sources": [
      {
        "label": "tactician.it Overpass B 包反清怪物洞闪",
        "url": "https://tactician.it/nades/overpass/monster-flash-from-b-site-0f5e6f4a"
      }
    ]
  },
  {
    "id": "ovp-play-ct-std-b-short",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · 水下 / 短管",
    "zone": "水下",
    "title": "CT B 短管雷火闪全套阻断水下（炸短管雷 + 防 Rush 火 + 石柱闪）",
    "choice": "开局 B 侧右键跳投烧短管出口防 Rush 火，接原地跳投炸短管消耗雷打掉水下前排大半血；随后贴 B 包石柱留反清短管闪，和怪物洞队友形成水下+洞口双核铁闸。",
    "info": "听水下踩水声和连接楼梯脚步，一旦水下静默超过 25 秒可压进短管帮队友偷连接信息。",
    "risk": "在 B 桥/短管口站得太靠前会被水下红柱闪白后瞬间秒杀。",
    "retreat": "吃到水下 B 桥烟 + B 柱闪瞬间缩回水池后或二楼下，与怪物洞队友交叉架住包点。",
    "utilities": [
      "overpass-molly-short-ct",
      "overpass-he-pipe-ct",
      "overpass-ct-flash-pipe-bsite",
      "overpass-ct-smoke-watertunnel-ctspawn",
      "overpass-ct-molly-water-bentry",
      "overpass-ct-flash-botcon-construction"
    ],
    "sourceNote": "B 短管三件套全纯静态，直接废掉 T 开局水下提速。",
    "sources": [
      {
        "label": "nades.ai Overpass CT 炸短管雷（8.1%）与短管火（3.7%）",
        "url": "https://nades.ai/zh/overpass"
      }
    ]
  },
  {
    "id": "ovp-play-ct-std-a-toilets",
    "side": "ct",
    "style": "standard",
    "role": "CT 步枪 · 厕所 / A区",
    "zone": "厕所",
    "title": "CT A 中/厕所控图防守（喷泉坡烟 + 厕所反清闪 + 银行回防闪）",
    "choice": "开局 A 中踩排水栅栏原地跳投封喷泉坡烟把 T 挡在游乐场外，手里留厕所石柱原地跳投反清喷泉闪掌控厕所；若 T 砸出全套打 A 爆弹，有序撤回银行角留银行后原地跳投回防 A 包闪接应 B 区队友。",
    "info": "盯紧游乐场是否飞出厕所烟和 A 大双烟，第一时间判断是「控厕所默认」还是「全员打 A」。",
    "risk": "厕所里硬扛 T 厕所烟+香蕉道车头火容易被 A 大和香蕉道夹死。",
    "retreat": "厕所失守后立刻退守车头/银行保命，等 B 区队友从警家到位配合银行回防闪一举清点。",
    "utilities": [
      "overpass-ct-smoke-tramp-amain",
      "overpass-ct-flash-tstairs-divider",
      "overpass-ct-flash-asite-backa"
    ],
    "sourceNote": "补齐游乐园 CT A 区/厕所道具防守体系，全部纯静态跳投。",
    "sources": [
      {
        "label": "csnades.gg Overpass CT A 中喷泉坡烟与厕所反清闪",
        "url": "https://csnades.gg/overpass/smokes/t-ramp-from-a-main"
      }
    ]
  },
  {
    "id": "ovp-play-ct-unc-monster-repeek",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 狙击 · 怪物洞",
    "zone": "怪物洞",
    "title": "CT 怪物洞烟散前夕主动走道反清闪前探偷拿首杀",
    "choice": "第一颗怪物洞烟即将散去前 2 秒，T 往往贴着烟后准备切闪或等烟散干拉；你主动站在 B 包走道纯左键甩一颗反清怪物洞闪，闪爆瞬间直接拉出洞口把烟后慢等的 T 抽死，立刻缩回油桶续第二颗烟。",
    "info": "只要洞口拉出去看到空无一人，立刻大喊短管与警家放心重防 A 区。",
    "risk": "若对方正好提早架好大狙在怪物洞深处，没给闪就干探极其危险。",
    "retreat": "拿完一枪立刻缩回油桶或二楼补第二颗怪物洞烟，绝不追进怪物洞外空地。",
    "unconventional": {
      "trigger": "T 连续 2 把习惯乖乖蹲在怪物洞烟后等烟散再慢慢打 B 时奇效显著。",
      "cancel": "听到洞外已经传来出洞闪爆音或大量脚步时取消探头，直接油桶续第二颗怪物洞烟。",
      "counter": "T 可能会在怪物洞拐角背闪架反清；出闪瞬间只晃看洞口近段，打完一枪即收。"
    },
    "utilities": [
      "overpass-ct-flash-monster-bsite",
      "overpass-ct-monster-barrels"
    ],
    "sourceNote": "游乐园 CT 怪物洞反清变招，化守为攻抢出关键首杀与信息。",
    "sources": [
      {
        "label": "tactician.it Overpass B 包反清怪物洞闪",
        "url": "https://tactician.it/nades/overpass/monster-flash-from-b-site-0f5e6f4a"
      }
    ]
  },
  {
    "id": "ovp-play-ct-unc-b-heaven-bait",
    "side": "ct",
    "style": "unconventional",
    "role": "CT 步枪 · 怪物洞",
    "zone": "怪物洞",
    "title": "CT 主动放空油桶藏毒坑/柱后反抓 T 爆弹进点",
    "choice": "对面连续用纯左键水下油桶火+怪物洞闪把油桶位烤得站不住时，开局只封警家怪物洞烟，随后不蹲油桶而是悄悄藏进毒坑或 B 柱死角躲过所有水下油桶火与出洞闪；等 T 以为包点清空冲出来下包瞬间拉出打侧身双杀。",
    "info": "毒坑与柱后能把短管上梯、怪物洞冲出和包点滴包声听得一清二楚。",
    "risk": "孤身藏毒坑没有退路，如果漏枪未能一换二就会直接掉点。",
    "retreat": "打完 1–2 个侧身立刻跳出掩体往二楼下或警家门靠拢，把残局交给赶到的队友收尾。",
    "unconventional": {
      "trigger": "T 每把打 B 必烧水下油桶火且进点极少清毒坑死角时使用，往往直接一波打碎对面经济。",
      "cancel": "对方上一把刚清过毒坑或丢雷炸毒坑时立刻换回二楼/油桶常规站位。",
      "counter": "谨慎的短管 T 会先预瞄毒坑；务必背身藏到 T 开始冲包点或滴包再拉出。"
    },
    "utilities": [
      "overpass-ct-monster-ctspawn",
      "overpass-ct-flash-monster-bsite"
    ],
    "sourceNote": "游乐园 CT 怪物洞/二楼博弈打法，破解对手固定油桶火的心理博弈。",
    "sources": [
      {
        "label": "bo3.gg Overpass B 包非常规站位思路",
        "url": "https://bo3.gg/games/cs2/maps/overpass"
      }
    ]
  }
];

const OVERPASS_QUIZZES = [
  {
    "id": "ovp-quiz-std-1",
    "side": "t",
    "style": "standard",
    "mode": "单排",
    "title": "单排打游乐园 B 区，水下和怪物洞站好了位但路人没人会封 B 桥烟怎么打？",
    "meta": [
      "1:34",
      "5v5 长枪局",
      "你的位置：水下（AK + 烟 + 火 + 闪）",
      "队友已封 B 二楼烟"
    ],
    "scenario": "全队准备打 B，队友刚在短管下封好了 B 二楼烟，但没人会封 B 桥（警家通道）烟，前两把每次冲包点都被警家门洞和油桶的 CT 交叉刷屏。",
    "cue": "已知信息：你人在水下，手里有烟、火、闪，且水下暗洞铁栅栏纯左键封 B 桥烟、红柱纯左键烧油桶火和进 B 柱闪全是纯左键免跳投。",
    "options": [
      {
        "key": "A",
        "text": "不管 B 桥和油桶了，直接提着 AK 冲上短管跟警家和油桶硬对",
        "verdict": "high-risk",
        "verdictLabel": "交叉白给",
        "analysis": "B 桥警家侧与油桶形成经典交叉火力，不封 B 桥烟冲短管几乎瞬间融化。"
      },
      {
        "key": "B",
        "text": "先贴水下暗洞铁栅栏纯左键封死 B 桥烟切断警家，再移步水下红柱纯左键烧油桶火 + 进 B 柱高爆闪，喊短管和怪物洞队友瞬间双线平推 B 包",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "游乐园打 B 教科书满分操作！三颗全纯左键零跳投直接把警家封死、油桶烤空、B 柱全白，单排一人就能把 B 爆弹抬到职业级水准。"
      },
      {
        "key": "C",
        "text": "干脆放弃打 B，自己一个人从水下慢慢爬回匪家转 A 大",
        "verdict": "situational",
        "verdictLabel": "白废时机",
        "analysis": "队友 B 二楼烟已经落地且大部队全在水下/怪物洞，直接补齐 B 桥烟+油桶火胜率极高。"
      }
    ],
    "takeaway": "游乐园打 B 只封二楼烟不够——水下暗洞纯左键补上「B 桥烟 + 红柱油桶火 + B 柱闪」，警家与油桶一起废掉。",
    "utilities": [
      "overpass-t-smoke-bridge-water",
      "overpass-t-molly-barrels-water",
      "overpass-t-flash-pillar-water",
      "overpass-heaven"
    ]
  },
  {
    "id": "ovp-quiz-std-2",
    "side": "t",
    "style": "standard",
    "mode": "双排",
    "title": "你们控下了厕所和 A 大准备打 A，但对面大狙每把都在银行和车头轮流抽人",
    "meta": [
      "1:24",
      "5v5 长枪局",
      "你的位置：A 大（有 1 烟）",
      "双排队友在香蕉道（有 1 火 + 1 闪）"
    ],
    "scenario": "你们已经用厕所烟稳稳拿下了厕所和 A 大，正准备总攻 A 包。前两把进攻 A 包全被银行大狙和车头步枪各换两个打崩。",
    "cue": "已知信息：你在 A 大会纯左键银行烟（或跳投垃圾箱烟），双排队友在香蕉道会同站位烧 A 车头火 + 高爆出 A 闪。",
    "options": [
      {
        "key": "A",
        "text": "A 大直接拉出去先跟银行大狙远距离拼一枪",
        "verdict": "high-risk",
        "verdictLabel": "极易掉人",
        "analysis": "A 大明拉架死点的银行大狙极度吃亏，掉首杀整个打 A 节奏直接碎裂。"
      },
      {
        "key": "B",
        "text": "你在 A 大先纯左键封银行烟（队友补垃圾箱烟）彻底屏蔽大狙，双排队友紧接香蕉道烧 A 车头火 + 高爆出 A 闪，A 大与香蕉道同步夹击清包点下包",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "最稳的标准打 A 协同！银行烟废大狙、车头火烤退近点、香蕉道高爆闪一举清场，双线同步推进基本无伤占点。"
      },
      {
        "key": "C",
        "text": "把所有烟火省下来等进了包点下完包再用",
        "verdict": "high-risk",
        "verdictLabel": "进不去点",
        "analysis": "不交道具把银行狙和车头清掉，根本活不到下包那一刻。"
      }
    ],
    "takeaway": "游乐园打 A 别跟银行大狙和车头硬对：A 大银行/垃圾箱烟 + 香蕉道车头火与高爆闪同步开路最稳。",
    "utilities": [
      "overpass-bank",
      "overpass-bins",
      "overpass-molly-truck-banana-t",
      "overpass-flash-asite-banana-t"
    ]
  },
  {
    "id": "ovp-quiz-std-3",
    "side": "ct",
    "style": "standard",
    "mode": "单排",
    "title": "你守 CT 怪物洞，开局警家封了怪物洞烟，1:36 烟快散且水下传来扔烟声",
    "meta": [
      "1:36",
      "5v5 长枪局",
      "你的位置：B 包油桶附近（M4 + 1 烟 + 1 闪）",
      "短管队友刚交完雷火"
    ],
    "scenario": "你作为 CT 怪物洞主守，开局用警家固定点封了第一颗怪物洞烟。现在烟还有 2 秒就散，你听见怪物洞里有人蹲着等烟散，同时水下传来拉环扔二楼烟的声音。",
    "cue": "已知信息：你手里还有一颗烟（可在油桶位无缝续封第二颗怪物洞烟）和一颗闪（B 包走道纯左键反清怪物洞闪）。",
    "options": [
      {
        "key": "A",
        "text": "站油桶前面一动不动等烟散跟怪物洞和短管同时硬对枪",
        "verdict": "high-risk",
        "verdictLabel": "双线夹死",
        "analysis": "水下马上落油桶火+二楼烟，怪物洞紧接出洞闪，站在油桶明架瞬间就会被火烤闪白双线秒杀。"
      },
      {
        "key": "B",
        "text": "立刻在油桶位原地跳投无缝续封第二颗怪物洞烟拖住洞口，紧接着离开油桶退向 B 包走道/二楼下捏好反清怪物洞闪，报清「水下+怪物洞打 B」等 A 区队友 6 秒到警家合围",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "怪物洞主守满分教科书！续上第二颗烟直接掐死怪物洞和短管的同步性，同时提前离开油桶完美躲掉即将落地的水下油桶火，保命捏反清闪等来队友稳守 B 包。"
      },
      {
        "key": "C",
        "text": "直接切刀弃 B 跑去警家让短管队友一个人 1 打 5",
        "verdict": "situational",
        "verdictLabel": "浪费烟闪",
        "analysis": "手里握着第二颗怪物洞烟和反清闪却直接放点，不仅卖掉短管队友，还让 T 免费下包。"
      }
    ],
    "takeaway": "游乐园 CT 怪物洞主守在第一颗烟快散且听见水下起烟时：油桶无缝续第二烟 + 立刻离开油桶防油桶火 + 留走道反清闪等支援。",
    "utilities": [
      "overpass-ct-monster-barrels",
      "overpass-ct-flash-monster-bsite",
      "overpass-ct-monster-ctspawn"
    ]
  },
  {
    "id": "ovp-quiz-std-4",
    "side": "ct",
    "style": "standard",
    "mode": "双排",
    "title": "A 点队友喊「喷泉和厕所大量脚步」，你守 B 怪物洞且洞口和水下安静 25 秒",
    "meta": [
      "1:28",
      "5v5 长枪局",
      "你的位置：B 包二楼/油桶（AWP）",
      "B 短管与怪物洞均无任何声音"
    ],
    "scenario": "A 点双排队友交完喷泉坡烟和厕所反清闪后急报「厕所至少 3 个脚步在压，快交垃圾箱烟和银行烟了！」。你守 B 怪物洞，短管队友也报水下安静了 25 秒。",
    "cue": "已知信息：游乐园从 B 警家跑回 A 银行/垃圾箱只需 7 秒，而短管队友可单人留 B 听水下与怪物洞。",
    "options": [
      {
        "key": "A",
        "text": "死守在 B 油桶一动不动，非要看到 A 包下包才肯动",
        "verdict": "high-risk",
        "verdictLabel": "回防太晚",
        "analysis": "等 A 包下完包银行和厕所全被占死，拿大狙去打 3v5 残局极难翻盘。"
      },
      {
        "key": "B",
        "text": "立刻先在油桶位补一颗怪物洞烟帮短管队友减轻压力，自己扛狙切刀 7 秒直奔警家/银行接应 A 点，配合银行后回防闪直接打碎 T 的 A 爆弹",
        "verdict": "best",
        "verdictLabel": "首选稳妥",
        "analysis": "游乐园大狙的顶级游走意识！先给短管队友留颗怪物洞烟断后，自己 7 秒极速到位银行用大狙接管 A 包，直接把 T 的进攻按死在包点外。"
      },
      {
        "key": "C",
        "text": "扛着大狙大步冲进怪物洞去绕匪家大后",
        "verdict": "high-risk",
        "verdictLabel": "掉狙慢回",
        "analysis": "绕匪家花 20 秒且可能撞上怪物洞断后步枪送大狙，远不如 7 秒走警家稳妥。"
      }
    ],
    "takeaway": "游乐园 CT 怪物洞大狙听到 A 点真主力压进时：留一颗油桶怪物洞烟给 B 队友，立刻 7 秒经警家速援银行接管 A 包。",
    "utilities": [
      "overpass-ct-monster-barrels",
      "overpass-ct-flash-asite-backa"
    ]
  },
  {
    "id": "ovp-quiz-unc-1",
    "side": "t",
    "style": "unconventional",
    "mode": "单排",
    "title": "对手 CT 开局每把把怪物洞烟 + 短管火雷全砸光，你们怎么专门惩治这种防守？",
    "meta": [
      "1:55 冻结时间",
      "比分 4-6",
      "你的位置：厕所/游乐场",
      "长枪局"
    ],
    "scenario": "前两把开局冲 B 全撞上 CT 的怪物洞快烟、短管防 Rush 火和炸短管雷，还没见到人全队就先掉了一半血。",
    "cue": "已知信息：CT 在前 15 秒就把 B 点几乎所有防 Rush 道具全交光了，到了 1:05 之后他们手里全是空的。",
    "options": [
      {
        "key": "A",
        "text": "开局继续 5 个人闷头冲进怪物洞烟和短管火里硬拼",
        "verdict": "high-risk",
        "verdictLabel": "白吃满道具",
        "analysis": "拿肉身去硬吃对手 100% 必交的开局雷火烟，还没开枪就先残血掉人。"
      },
      {
        "key": "B",
        "text": "开局全员不进 B 雷火区：先用厕所烟控 35 秒厕所吸走 CT 警家协防，1:08 经连接静步下水，趁 CT B 点烟火雷全空时全套纯左键二楼烟+B 桥烟+油桶火+出洞闪一举吞 B",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "游乐园打 B 最高级的节奏拆解！完美白嫖掉 CT 开局所有 B 道具，等到 1:05 二次发力时 CT 既没烟又没火，B 包门户大开。"
      },
      {
        "key": "C",
        "text": "全队直接在匪家挂机 1 分钟，等到最后 30 秒再冲怪物洞",
        "verdict": "situational",
        "verdictLabel": "丢掉控图",
        "analysis": "挂机 1 分钟不给 A 压力会让 CT 3 人压出来把游乐场和水下全控死，先控厕所再转水下主动权大得多。"
      }
    ],
    "takeaway": "游乐园遇 CT 开局砸光 B 道具：绝不硬冲头 15 秒，先控厕所 30 秒吸兵力，1:05 经连接转水下全纯左键二波总攻必破 B。",
    "utilities": [
      "overpass-toilets",
      "overpass-t-smoke-bridge-water",
      "overpass-heaven",
      "overpass-t-molly-barrels-water",
      "overpass-t-flash-monster-out"
    ]
  },
  {
    "id": "ovp-quiz-unc-2",
    "side": "t",
    "style": "unconventional",
    "mode": "单排",
    "title": "强起局（吹风机/MP9 + 1 烟 1 闪），而且发现对面 CT B 点喜欢慢封怪物洞烟",
    "meta": [
      "1:55 冻结时间",
      "T 经济强起冲锋枪",
      "上一把 CT 直到 1:42 才补怪物洞烟"
    ],
    "scenario": "T 方输手枪局后强起冲锋枪，发现对面守 B 的 CT 不会警家开局快烟、总是走到油桶才慢封怪物洞烟。",
    "cue": "已知信息：你有纯左键怪物洞外出洞高爆闪和纯左键水下 B 桥烟，冲锋枪在 B 包近战极强。",
    "options": [
      {
        "key": "A",
        "text": "拿冲锋枪去 A 大长廊跟 CT M4 远距离对点",
        "verdict": "high-risk",
        "verdictLabel": "射程惨败",
        "analysis": "A 大长廊 40 米对射冲锋枪面对步枪毫无胜算。"
      },
      {
        "key": "B",
        "text": "开麦一句话喊提速：「对面怪物洞烟慢！4 人满速冲怪物洞，我洞外给纯左键高爆出洞闪直接踩脸冲 B，1 人水下纯左键补 B 桥烟，15 秒拿下 B 包！」",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "完美抓死对手慢封烟漏洞！出洞高爆闪直接白掉正在瞄油桶烟的 CT，全员 15 秒用冲锋枪近战碾平 B 包，强起翻盘极爽。"
      },
      {
        "key": "C",
        "text": "五个人静步慢慢摸到 0:30 再随便选个点冲",
        "verdict": "situational",
        "verdictLabel": "错失良机",
        "analysis": "慢打正好让 CT 把烟火全铺好、架死远点，白白错过强起近战冲锋窗口。"
      }
    ],
    "takeaway": "游乐园抓到 CT 怪物洞烟慢时，强起局直接「怪物洞出洞高爆闪 + 水下 B 桥烟」15 秒快提 B 包翻盘率极高。",
    "utilities": [
      "overpass-t-flash-monster-out",
      "overpass-t-smoke-bridge-water"
    ]
  },
  {
    "id": "ovp-quiz-unc-3",
    "side": "ct",
    "style": "unconventional",
    "mode": "双排",
    "title": "对手 T 每把开局都等怪物洞烟散再慢摸，且水下总在 1:35 才开始排 B 桥烟",
    "meta": [
      "1:42",
      "5v5 长枪局",
      "你的位置：B 包走道（有 1 闪）",
      "双排短管队友在石柱（有 1 雷 + 1 闪）"
    ],
    "scenario": "对手 T 特别有耐心，每回合开局乖乖躲在怪物洞烟后和水下暗洞等你们道具散，1:35 后才用全套油桶火+B 桥烟平推 B 包，已经连丢两分。",
    "cue": "已知信息：你手里有 B 包走道纯左键反清怪物洞闪，双排队友有炸短管雷与石柱反清短管闪。",
    "options": [
      {
        "key": "A",
        "text": "继续老老实实躲在油桶和二楼等着 1:35 再吃一次满套火烟闪",
        "verdict": "situational",
        "verdictLabel": "坐以待毙",
        "analysis": "明知对面 1:35 要按部就班砸全套清点道具还原地不动，只能继续被动挨烤。"
      },
      {
        "key": "B",
        "text": "1:38 主动出击反打节奏：双排队友先砸短管雷接石柱反清短管闪压进水下抓排烟手，你同步给 B 包走道纯左键反清怪物洞闪探清洞口，直接把 T 的排烟手抓死在水下和洞口",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "顶级的反节奏教学！趁 T 手里正捏着 B 桥烟和油桶火毫无防备时双反清闪主动清穿，直接拿首杀打崩对面整局计划。"
      },
      {
        "key": "C",
        "text": "开局 1:50 直接 5 个人全部冲出怪物洞硬拼",
        "verdict": "high-risk",
        "verdictLabel": "赌博白给",
        "analysis": "开局直接无闪全员冲怪物洞容易撞进匪家大狙枪线被穿串。"
      }
    ],
    "takeaway": "游乐园 CT 遇对手习惯 1:35 慢排 B 水下道具时：1:38 主动用「短管雷闪 + 走道反清怪物洞闪」双线反清，专抓切烟人。",
    "utilities": [
      "overpass-ct-flash-monster-bsite",
      "overpass-he-pipe-ct",
      "overpass-ct-flash-pipe-bsite"
    ]
  },
  {
    "id": "ovp-quiz-unc-4",
    "side": "ct",
    "style": "unconventional",
    "mode": "单排",
    "title": "你守 A 中/厕所，对面 T 连续 3 把开局 4 人重水下慢打 B，游乐场没人架反闪",
    "meta": [
      "1:46",
      "5v5 长枪局",
      "你的位置：厕所入口左侧石柱（M4 + 1 闪）",
      "游乐场 10 秒零声音"
    ],
    "scenario": "对手 T 连续三把都把 4 个人押在 B 水下和怪物洞，只偶尔派 1 个人在游乐场慢溜达。你守厕所，手里有一颗闪光弹。",
    "cue": "已知信息：你在厕所入口左侧石柱有原地跳投「反清喷泉/阶梯闪」，能高空凌空白掉整个游乐场。",
    "options": [
      {
        "key": "A",
        "text": "自己一个人继续在厕所和 A 包发呆 1 分钟，等 B 队友 2 打 4 死完再慢慢回防",
        "verdict": "high-risk",
        "verdictLabel": "白白坐牢",
        "analysis": "对面根本不打 A，你蹲在 A 包不拿信息等于让 B 队友每把硬扛 2 打 4。"
      },
      {
        "key": "B",
        "text": "1:44 贴厕所入口左侧石柱原地跳投反清喷泉闪，闪爆后快速清穿气球区与喷泉——确认游乐场空城立刻留 1 人听 A、自己火速经警家/连接增援 B 区摆出 3–4 人重防",
        "verdict": "best",
        "verdictLabel": "首选高胜率",
        "analysis": "游乐园 CT 赢下半场的钥匙！用一颗零暴露石柱反清闪 5 秒拿到游乐场空城信息，立刻把兵力倾泻回 B 点和连接，彻底锁死对面打 B 战术。"
      },
      {
        "key": "C",
        "text": "不扔闪光直接大步冲出厕所跑去匪家找人",
        "verdict": "high-risk",
        "verdictLabel": "送单摸位",
        "analysis": "无闪干冲极易送给对面留在游乐场架反清的断后步枪。"
      }
    ],
    "takeaway": "游乐园 CT 见游乐场长期静默：贴厕所石柱跳投反清喷泉闪快速查清 A 线，确认空城立刻调兵重防 B 点。",
    "utilities": [
      "overpass-ct-flash-tstairs-divider",
      "overpass-ct-smoke-tramp-amain"
    ]
  }
];

const ROUTE_COLORS = {
  "t": "#f59e0b",
  "t2": "#fb923c",
  "ct": "#38bdf8",
  "ct2": "#60a5fa",
  "alt": "#34d399",
  "fake": "#f472b6"
};

const ANCIENT_ZONE_WATERMARKS = [
  {
    "x": 310,
    "y": 228,
    "text": "A点"
  },
  {
    "x": 194,
    "y": 204,
    "text": "大殿"
  },
  {
    "x": 314,
    "y": 440,
    "text": "甜甜圈"
  },
  {
    "x": 486,
    "y": 336,
    "text": "红屋"
  },
  {
    "x": 492,
    "y": 496,
    "text": "中路"
  },
  {
    "x": 658,
    "y": 522,
    "text": "黑屋"
  },
  {
    "x": 768,
    "y": 406,
    "text": "B点"
  },
  {
    "x": 806,
    "y": 562,
    "text": "B坡"
  },
  {
    "x": 518,
    "y": 132,
    "text": "警家"
  },
  {
    "x": 494,
    "y": 888,
    "text": "匪家"
  }
];

const DUST2_ZONE_WATERMARKS = [
  {
    "x": 208,
    "y": 145,
    "text": "B点"
  },
  {
    "x": 292,
    "y": 232,
    "text": "B门"
  },
  {
    "x": 165,
    "y": 465,
    "text": "B洞"
  },
  {
    "x": 365,
    "y": 428,
    "text": "下B洞"
  },
  {
    "x": 460,
    "y": 345,
    "text": "中门"
  },
  {
    "x": 486,
    "y": 446,
    "text": "XBOX"
  },
  {
    "x": 472,
    "y": 575,
    "text": "中路"
  },
  {
    "x": 598,
    "y": 215,
    "text": "警家"
  },
  {
    "x": 642,
    "y": 345,
    "text": "A小"
  },
  {
    "x": 810,
    "y": 175,
    "text": "A点"
  },
  {
    "x": 878,
    "y": 470,
    "text": "A大"
  },
  {
    "x": 398,
    "y": 918,
    "text": "匪家"
  }
];

const ANUBIS_ZONE_WATERMARKS = [
  {
    "x": 428,
    "y": 232,
    "text": "警家"
  },
  {
    "x": 755,
    "y": 255,
    "text": "A点"
  },
  {
    "x": 635,
    "y": 255,
    "text": "天堂"
  },
  {
    "x": 778,
    "y": 455,
    "text": "A大"
  },
  {
    "x": 542,
    "y": 405,
    "text": "中门"
  },
  {
    "x": 538,
    "y": 515,
    "text": "中路"
  },
  {
    "x": 605,
    "y": 618,
    "text": "水下"
  },
  {
    "x": 422,
    "y": 585,
    "text": "连接"
  },
  {
    "x": 388,
    "y": 405,
    "text": "神庙"
  },
  {
    "x": 326,
    "y": 506,
    "text": "B点"
  },
  {
    "x": 245,
    "y": 695,
    "text": "废墟"
  },
  {
    "x": 472,
    "y": 922,
    "text": "匪家"
  }
];

const MIRAGE_ZONE_WATERMARKS = [
  {
    "x": 232,
    "y": 295,
    "text": "B点"
  },
  {
    "x": 495,
    "y": 225,
    "text": "B二楼"
  },
  {
    "x": 258,
    "y": 430,
    "text": "超市"
  },
  {
    "x": 425,
    "y": 365,
    "text": "B小"
  },
  {
    "x": 412,
    "y": 478,
    "text": "VIP"
  },
  {
    "x": 458,
    "y": 420,
    "text": "下水道"
  },
  {
    "x": 575,
    "y": 475,
    "text": "中路"
  },
  {
    "x": 495,
    "y": 575,
    "text": "拱门"
  },
  {
    "x": 558,
    "y": 660,
    "text": "跳台"
  },
  {
    "x": 555,
    "y": 788,
    "text": "A点"
  },
  {
    "x": 675,
    "y": 725,
    "text": "A1坡"
  },
  {
    "x": 755,
    "y": 785,
    "text": "A2楼"
  },
  {
    "x": 315,
    "y": 718,
    "text": "警家"
  },
  {
    "x": 878,
    "y": 365,
    "text": "匪家"
  }
];

const INFERNO_ZONE_WATERMARKS = [
  {
    "x": 495,
    "y": 225,
    "text": "B点"
  },
  {
    "x": 585,
    "y": 145,
    "text": "棺材"
  },
  {
    "x": 472,
    "y": 465,
    "text": "香蕉道"
  },
  {
    "x": 845,
    "y": 365,
    "text": "警家"
  },
  {
    "x": 845,
    "y": 575,
    "text": "马棚"
  },
  {
    "x": 725,
    "y": 575,
    "text": "A大"
  },
  {
    "x": 565,
    "y": 655,
    "text": "中路"
  },
  {
    "x": 525,
    "y": 815,
    "text": "侧道"
  },
  {
    "x": 665,
    "y": 705,
    "text": "A1/锅炉"
  },
  {
    "x": 765,
    "y": 835,
    "text": "A二楼"
  },
  {
    "x": 815,
    "y": 715,
    "text": "A点"
  },
  {
    "x": 895,
    "y": 755,
    "text": "大坑"
  },
  {
    "x": 105,
    "y": 675,
    "text": "匪家"
  }
];

const NUKE_ZONE_WATERMARKS = [
  {
    "x": 205,
    "y": 560,
    "text": "匪家"
  },
  {
    "x": 470,
    "y": 560,
    "text": "大厅"
  },
  {
    "x": 525,
    "y": 558,
    "text": "黄房"
  },
  {
    "x": 520,
    "y": 495,
    "text": "铁门"
  },
  {
    "x": 582,
    "y": 535,
    "text": "A点"
  },
  {
    "x": 655,
    "y": 485,
    "text": "三楼"
  },
  {
    "x": 585,
    "y": 622,
    "text": "正门"
  },
  {
    "x": 485,
    "y": 465,
    "text": "奖杯室"
  },
  {
    "x": 580,
    "y": 355,
    "text": "铁板"
  },
  {
    "x": 495,
    "y": 650,
    "text": "大罐"
  },
  {
    "x": 595,
    "y": 715,
    "text": "外场"
  },
  {
    "x": 730,
    "y": 695,
    "text": "车库"
  },
  {
    "x": 695,
    "y": 755,
    "text": "秘道"
  },
  {
    "x": 835,
    "y": 485,
    "text": "警家"
  }
];

const CACHE_ZONE_WATERMARKS = [
  {
    "x": 88,
    "y": 468,
    "text": "警家"
  },
  {
    "x": 900,
    "y": 580,
    "text": "匪家"
  },
  {
    "x": 318,
    "y": 285,
    "text": "A点"
  },
  {
    "x": 390,
    "y": 355,
    "text": "叉车"
  },
  {
    "x": 295,
    "y": 415,
    "text": "白箱"
  },
  {
    "x": 485,
    "y": 290,
    "text": "A厅"
  },
  {
    "x": 430,
    "y": 225,
    "text": "铁门"
  },
  {
    "x": 560,
    "y": 540,
    "text": "车库"
  },
  {
    "x": 435,
    "y": 555,
    "text": "中路"
  },
  {
    "x": 315,
    "y": 560,
    "text": "连接"
  },
  {
    "x": 245,
    "y": 730,
    "text": "树位"
  },
  {
    "x": 342,
    "y": 825,
    "text": "B点"
  },
  {
    "x": 455,
    "y": 705,
    "text": "剧毒"
  },
  {
    "x": 555,
    "y": 775,
    "text": "B厅"
  },
  {
    "x": 515,
    "y": 840,
    "text": "太阳房"
  }
];

const OVERPASS_ZONE_WATERMARKS = [
  {
    "x": 745,
    "y": 920,
    "text": "匪家"
  },
  {
    "x": 445,
    "y": 725,
    "text": "喷泉"
  },
  {
    "x": 235,
    "y": 540,
    "text": "A大"
  },
  {
    "x": 395,
    "y": 445,
    "text": "厕所"
  },
  {
    "x": 495,
    "y": 365,
    "text": "香蕉道"
  },
  {
    "x": 495,
    "y": 205,
    "text": "A点"
  },
  {
    "x": 445,
    "y": 85,
    "text": "银行"
  },
  {
    "x": 565,
    "y": 165,
    "text": "警家"
  },
  {
    "x": 555,
    "y": 520,
    "text": "连接"
  },
  {
    "x": 665,
    "y": 510,
    "text": "水下"
  },
  {
    "x": 660,
    "y": 435,
    "text": "短管"
  },
  {
    "x": 835,
    "y": 540,
    "text": "怪物洞"
  },
  {
    "x": 715,
    "y": 345,
    "text": "B点"
  },
  {
    "x": 735,
    "y": 255,
    "text": "B二楼"
  }
];

const PLAYBOOK_MAPS = {
  ancient: {
    slug: "ancient", zh: "远古遗迹", en: "Ancient",
    radar: "assets/radars/ancient.svg",
    tactics: ANCIENT_TACTICS, playstyles: ANCIENT_PLAYSTYLES, quizzes: ANCIENT_QUIZZES,
    watermarks: ANCIENT_ZONE_WATERMARKS,
    tacticSub: "按手枪 / 强起非常规 / 全枪三类分流 · 基于远古遗迹雷达标注路线与分工 · 点击卡片查看完整执行",
    playSub: "覆盖中路 / 黑屋 / B 坡 / 甜甜圈 / A 区全位置 · 选择 / 信息 / 风险 / 撤退",
    zoneChips: [{"key":"all","label":"全位置"},{"key":"中路","label":"中路"},{"key":"黑屋","label":"黑屋"},{"key":"B坡","label":"B 坡"},{"key":"甜甜圈","label":"甜甜圈狙"},{"key":"A区","label":"A 轮换狙"}]
  },
  dust2: {
    slug: "dust2", zh: "炙热沙城 II", en: "Dust II",
    radar: "assets/radars/dust2.svg",
    tactics: DUST2_TACTICS, playstyles: DUST2_PLAYSTYLES, quizzes: DUST2_QUIZZES,
    watermarks: DUST2_ZONE_WATERMARKS,
    tacticSub: "按手枪 / 强起非常规 / 全枪三类分流 · 基于炙热沙城 II雷达标注路线与分工 · 点击卡片查看完整执行",
    playSub: "覆盖 B 洞 / 中路 / A 大 / A 小 / B 区全位置 · 选择 / 信息 / 风险 / 撤退",
    zoneChips: [{"key":"all","label":"全位置"},{"key":"B洞","label":"B 洞"},{"key":"中路","label":"中路"},{"key":"A大","label":"A 大"},{"key":"A小","label":"A 小"},{"key":"B区","label":"B 区"}]
  },
  anubis: {
    slug: "anubis", zh: "阿努比斯", en: "Anubis",
    radar: "assets/radars/anubis.svg",
    tactics: ANUBIS_TACTICS, playstyles: ANUBIS_PLAYSTYLES, quizzes: ANUBIS_QUIZZES,
    watermarks: ANUBIS_ZONE_WATERMARKS,
    tacticSub: "按手枪 / 强起非常规 / 全枪三类分流 · 基于阿努比斯雷达标注路线与分工 · 点击卡片查看完整执行",
    playSub: "覆盖中路 / 水下 / B 区 / A 区全位置 · 选择 / 信息 / 风险 / 撤退",
    zoneChips: [{"key":"all","label":"全位置"},{"key":"中路","label":"中路"},{"key":"水下","label":"水下"},{"key":"B区","label":"B 区"},{"key":"A区","label":"A 区"}]
  },
  mirage: {
    slug: "mirage", zh: "荒漠迷城", en: "Mirage",
    radar: "assets/radars/mirage.svg",
    tactics: MIRAGE_TACTICS, playstyles: MIRAGE_PLAYSTYLES, quizzes: MIRAGE_QUIZZES,
    watermarks: MIRAGE_ZONE_WATERMARKS,
    tacticSub: "按手枪 / 强起非常规 / 全枪三类分流 · 基于荒漠迷城雷达标注路线与分工 · 点击卡片查看完整执行",
    playSub: "覆盖下水道 / 中路 / 拱门 / VIP / A 区 / B 区全位置 · 选择 / 信息 / 风险 / 撤退",
    zoneChips: [{"key":"all","label":"全位置"},{"key":"下水道","label":"下水道"},{"key":"中路","label":"中路"},{"key":"拱门","label":"拱门"},{"key":"VIP","label":"VIP 狙"},{"key":"A区","label":"A 区"},{"key":"B区","label":"B 区"}]
  },
  inferno: {
    slug: "inferno", zh: "炼狱小镇", en: "Inferno",
    radar: "assets/radars/inferno.svg",
    tactics: INFERNO_TACTICS, playstyles: INFERNO_PLAYSTYLES, quizzes: INFERNO_QUIZZES,
    watermarks: INFERNO_ZONE_WATERMARKS,
    tacticSub: "按手枪 / 强起非常规 / 全枪三类分流 · 基于炼狱小镇雷达标注路线与分工 · 点击卡片查看完整执行",
    playSub: "覆盖二楼 / 侧道 / A 大 / 中路 / 香蕉道全位置 · 选择 / 信息 / 风险 / 撤退",
    zoneChips: [{"key":"all","label":"全位置"},{"key":"二楼","label":"二楼"},{"key":"侧道","label":"侧道"},{"key":"A大","label":"A 大"},{"key":"中路","label":"中路"},{"key":"香蕉道","label":"香蕉道"}]
  },
  nuke: {
    slug: "nuke", zh: "核子危机", en: "Nuke",
    radar: "assets/radars/nuke.svg",
    tactics: NUKE_TACTICS, playstyles: NUKE_PLAYSTYLES, quizzes: NUKE_QUIZZES,
    watermarks: NUKE_ZONE_WATERMARKS,
    tacticSub: "按手枪 / 强起非常规 / 全枪三类分流 · 基于核子危机雷达标注路线与分工 · 点击卡片查看完整执行",
    playSub: "覆盖外场 / 三楼 / 铁板 / A 区全位置 · 选择 / 信息 / 风险 / 撤退",
    zoneChips: [{"key":"all","label":"全位置"},{"key":"外场","label":"外场"},{"key":"三楼","label":"三楼"},{"key":"铁板","label":"铁板"},{"key":"A区","label":"A 区"}]
  },
  cache: {
    slug: "cache", zh: "死城之谜", en: "Cache",
    radar: "assets/radars/cache.svg",
    tactics: CACHE_TACTICS, playstyles: CACHE_PLAYSTYLES, quizzes: CACHE_QUIZZES,
    watermarks: CACHE_ZONE_WATERMARKS,
    tacticSub: "按手枪 / 强起非常规 / 全枪三类分流 · 基于死城之谜雷达标注路线与分工 · 点击卡片查看完整执行",
    playSub: "覆盖中路 / A 点 / B 区全位置 · 选择 / 信息 / 风险 / 撤退",
    zoneChips: [{"key":"all","label":"全位置"},{"key":"中路","label":"中路"},{"key":"A点","label":"A 点"},{"key":"B区","label":"B 区"}]
  },
  overpass: {
    slug: "overpass", zh: "死亡游乐园", en: "Overpass",
    radar: "assets/radars/overpass.png",
    tactics: OVERPASS_TACTICS, playstyles: OVERPASS_PLAYSTYLES, quizzes: OVERPASS_QUIZZES,
    watermarks: OVERPASS_ZONE_WATERMARKS,
    tacticSub: "按手枪 / 强起非常规 / 全枪三类分流 · 基于死亡游乐园雷达标注路线与分工 · 点击卡片查看完整执行",
    playSub: "覆盖怪物洞 / 厕所 / 水下 / A 区 / B 区全位置 · 选择 / 信息 / 风险 / 撤退",
    zoneChips: [{"key":"all","label":"全位置"},{"key":"怪物洞","label":"怪物洞"},{"key":"厕所","label":"厕所"},{"key":"A区","label":"A 区"},{"key":"B区","label":"B 区"},{"key":"水下","label":"水下"}]
  }
};
