(() => {
  const provenance = {
    sourceType: "original",
    sourceLabel: "本站原创模拟",
    sourceProvider: "TOEIC Question Ocean",
    sourceDetail: "本站依托业职场情境与题型结构自行撰写，未复制 ETS、abceed 或猎顿英语题文。"
  };
  const sourceNote = "Original TOEIC-style simulation items for v4.3. External platforms were reviewed only for study workflows; no third-party item text was copied.";
  const items = [
    {
      id: "P5-321", part: "5", difficulty: "600", category: "条件连接词",
      prompt: "Employees may access the research database remotely _____ they complete the new security training.",
      choices: ["provided that", "despite", "in addition to", "otherwise"], answer: 0,
      explanation: "provided that 后接完整子句，表示「条件是、只要」。despite 后面须接名词或动名词，不能直接接 they complete。",
      translation: "员工只要完成新的资安训练，就可以远端存取研究数据库。",
      tags: ["condition", "conjunction", "security"]
    },
    {
      id: "P5-322", part: "5", difficulty: "800", category: "分词构句",
      prompt: "_____ of the revised reporting requirement, the regional offices updated their templates before Friday.",
      choices: ["Having informed", "Having been informed", "To inform", "Informing"], answer: 1,
      explanation: "各地办公室是「被通知」新规定，且通知先于更新范本，因此使用完成式被动分词构句 Having been informed。",
      translation: "各地办公室在得知修订后的报告规定后，于星期五前更新了范本。",
      tags: ["participle-clause", "passive", "sequence"]
    },
    {
      id: "P5-323", part: "5", difficulty: "600", category: "词性",
      prompt: "The audit team reviewed each automated recommendation _____ before approving the final report.",
      choices: ["independence", "independent", "independently", "depending"], answer: 2,
      explanation: "空格修饰动词 reviewed，应使用副词 independently，表示每项建议都经过独立审查。",
      translation: "稽核团队在核准最终报告前，逐一独立审查每项自动化建议。",
      tags: ["word-form", "adverb", "ai-governance"]
    },
    {
      id: "P5-324", part: "5", difficulty: "800", category: "主动词一致",
      prompt: "Neither the raw sensor data nor the summary generated from it _____ sufficient for the safety review.",
      choices: ["are", "were", "have been", "is"], answer: 3,
      explanation: "neither A nor B 的动词通常与较近主词一致；较近的 summary 是单数，因此使用 is。",
      translation: "原始感测资料和由它产生的摘要，都不足以用于安全审查。",
      tags: ["subject-verb-agreement", "neither-nor", "data"]
    }
  ].map(item => ({ ...item, passage: "", audioText: "", ...provenance, sourceNote }));

  const readingGroups = [
    {
      groupId: "P7-R77", difficulty: "800", category: "双篇阅读・AI 采购",
      passage: `DOCUMENT 1 — PROCUREMENT NOTICE\n\nBeginning September 1, departments requesting generative-AI services must attach a risk summary to the purchase request. The summary should identify the types of company data the service will process and state whether a human reviewer can override its output. Requests involving customer records will also require approval from the privacy office. Existing subscriptions may continue until renewal, when the same review will apply.\n\nDOCUMENT 2 — E-MAIL\n\nFrom: Mina Cho, Marketing Operations\nTo: Privacy Office\nSubject: Translation subscription\n\nOur translation platform renews on August 28. The vendor recently added an optional generative feature, but our team has not enabled it. We use the platform only for public product descriptions and manually approve every translation. Please let me know whether the new risk-summary form is required for this renewal.`,
      questions: [
        {
          id: "P7-R77-Q1", prompt: "According to Document 1, what must a risk summary describe?",
          choices: ["The vendor's annual revenue", "The data processed by the service", "The number of competing products", "The department's training schedule"], answer: 1,
          explanation: "采购通知明确要求风险摘要指出服务会处理哪些公司资料，并说明人工覆核能力。",
          translation: "根据文件一，风险摘要必须说明什么？",
          evidence: "The summary should identify the types of company data the service will process",
          evidenceLocation: "文件一第 2 句｜风险摘要内容",
          answerAudit: "The data processed by the service",
          choiceNotes: ["文件未要求财务资料。", "正确，直接改写 types of company data。", "没有比较竞品。", "没有要求训练时程。"],
          tags: ["reading", "evidence", "data-governance", "literacy-core", "human-reviewed"]
        },
        {
          id: "P7-R77-Q2", prompt: "Why does Ms. Cho most likely contact the privacy office?",
          choices: ["To request access to customer records", "To report an incorrect translation", "To determine whether a new form applies", "To cancel the platform immediately"], answer: 2,
          explanation: "邮件最后直接询问此次续约是否需要新的风险摘要表，因此目的在确认新规是否适用。",
          translation: "Cho 女士最可能为何联络隐私办公室？",
          evidence: "Please let me know whether the new risk-summary form is required for this renewal.",
          evidenceLocation: "文件二最后一句｜联络目的",
          answerAudit: "To determine whether a new form applies",
          choiceNotes: ["她说使用公开产品说明，未提客户资料。", "未回报翻译错误。", "正确，对应邮件最后一句。", "她在询问规定，不是立即取消。"],
          tags: ["reading", "purpose", "cross-document", "literacy-core", "human-reviewed"]
        },
        {
          id: "P7-R77-Q3", prompt: "What is suggested about the translation platform?",
          choices: ["Its renewal occurs before the new policy begins", "It cannot process public information", "Its generative feature is mandatory", "It has already been approved by the privacy office"], answer: 0,
          explanation: "平台 8 月 28 日续约，新规 9 月 1 日生效；跨文件比对可知续约早于新政策开始。",
          translation: "关于该翻译平台，可推知什么？",
          evidence: "Our translation platform renews on August 28.",
          evidenceLocation: "文件一第 1 句 + 文件二第 2 句｜日期交叉推论",
          answerAudit: "Its renewal occurs before the new policy begins",
          choiceNotes: ["正确，需要跨文件比较日期。", "邮件说它用于公开产品说明。", "生成式功能是 optional，且尚未启用。", "邮件正在询问，不能推定已核准。"],
          tags: ["reading", "date-inference", "cross-document", "literacy-core", "human-reviewed"]
        }
      ]
    },
    {
      groupId: "P7-R78", difficulty: "800", category: "双篇阅读・碳排资料",
      passage: `DOCUMENT 1 — FACILITY BULLETIN\n\nThe Riverside distribution center will test battery-powered delivery carts from October 6 through October 31. During the trial, charging electricity will be measured separately from the building's regular use. Supervisors should upload weekly distance totals every Monday. The sustainability team will compare energy use per kilometer with the center's current diesel carts before deciding whether to expand the program.\n\nDOCUMENT 2 — MESSAGE THREAD\n\nAri: Monday's distance report shows only 420 kilometers, but the route dashboard shows 510.\nLeah: The report excludes the two carts assigned to driver training. Their chargers are connected to the regular building meter, not the trial meter.\nAri: Then the energy-per-kilometer result could look worse than it really is.\nLeah: Agreed. I'll add the training distance in a separate note and flag the meter setup for the sustainability team.`,
      questions: [
        {
          id: "P7-R78-Q1", prompt: "What will the sustainability team use to evaluate the trial?",
          choices: ["The number of new delivery routes", "Energy consumption per kilometer", "Weekly driver attendance", "The price of the building meter"], answer: 1,
          explanation: "公告说团队会比较 energy use per kilometer，再决定是否扩大计划。",
          translation: "永续团队会用什么评估试行计划？",
          evidence: "The sustainability team will compare energy use per kilometer",
          evidenceLocation: "文件一最后一句｜评估指标",
          answerAudit: "Energy consumption per kilometer",
          choiceNotes: ["没有以路线数量评估。", "正确，为公告的直接证据。", "未提驾驶出席率。", "未比较电表价格。"],
          tags: ["reading", "metric", "evidence", "literacy-core", "human-reviewed"]
        },
        {
          id: "P7-R78-Q2", prompt: "Why do the two distance totals differ?",
          choices: ["Some training carts were omitted from the report", "The route dashboard stopped working", "A supervisor uploaded the report late", "Diesel carts used the same chargers"], answer: 0,
          explanation: "Leah 说报告排除了两台用于驾驶训练的推车，因此报告里程低于路线仪表板。",
          translation: "两个里程总数为何不同？",
          evidence: "The report excludes the two carts assigned to driver training.",
          evidenceLocation: "文件二 Leah 第 1 则消息｜数据差异原因",
          answerAudit: "Some training carts were omitted from the report",
          choiceNotes: ["正确，直接说明 90 公里的落差来源。", "仪表板有数据，未说故障。", "问题是遗漏，不是迟交。", "柴油车并未使用充电器。"],
          tags: ["reading", "cause", "data-quality", "literacy-core", "human-reviewed"]
        },
        {
          id: "P7-R78-Q3", prompt: "What concern does Ari express?",
          choices: ["The trial will end earlier than planned", "The carts cannot complete their routes", "The comparison may unfairly disadvantage the battery carts", "The weekly reports contain private driver information"], answer: 2,
          explanation: "部分训练里程未纳入分母，但其用电也未由试行电表正确对应，Ari 担心每公里能耗结果看起来比实际差，会对电动推车不利。",
          translation: "Ari 表达了什么疑虑？",
          evidence: "Then the energy-per-kilometer result could look worse than it really is.",
          evidenceLocation: "文件二 Ari 第 2 则消息｜数据偏差推论",
          answerAudit: "The comparison may unfairly disadvantage the battery carts",
          choiceNotes: ["未提提前结束。", "没有说推车无法完成路线。", "正确，将 look worse 改写成 unfairly disadvantage。", "未涉及个资。"],
          tags: ["reading", "inference", "data-literacy", "literacy-core", "human-reviewed"]
        }
      ]
    }
  ];

  readingGroups.forEach(group => group.questions.forEach(question => items.push({
    ...question,
    part: "7",
    difficulty: group.difficulty,
    category: group.category,
    passage: group.passage,
    audioText: "",
    groupId: group.groupId,
    literacySkill: "跨文件推论与数据判读",
    ...provenance,
    sourceNote
  })));

  window.BUILTIN_BANK.push(...items);
})();
