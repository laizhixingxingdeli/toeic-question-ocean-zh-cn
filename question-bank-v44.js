(() => {
  const provenance = {
    sourceType: "original",
    sourceLabel: "本站原创模拟",
    sourceProvider: "TOEIC Question Ocean",
    sourceDetail: "本站依托业职场情境与题型结构自行撰写，未复制 ETS、abceed 或猎顿英语题文。"
  };
  const sourceNote = "Original high-difficulty TOEIC-style simulation items for v4.4. No third-party question text, audio, answer, or explanation was copied.";

  ["P1-017", "P1-022", "P1-025"].forEach((id) => {
    const question = window.BUILTIN_BANK.find((item) => item.id === id);
    if (question) {
      question.difficulty = "800";
      question.tags = [...new Set([...(question.tags || []), "detail-discrimination", "visual-precision"])];
    }
  });

  const part2 = [
    {
      id: "P2-107", part: "2", difficulty: "800", category: "否定问句",
      audioSpeaker: "female",
      audioText: "Didn't the supplier agree to cover the rush fee?",
      choices: ["Only if we ordered before noon.", "At the loading dock.", "The invoice was printed yesterday."], answer: 0,
      explanation: "否定问句询问供应商是否同意负担急件费；Only if... 说明该承诺附带的条件，是最切合的回应。",
      answerTranslation: "只有在我们中午前下单的情况下。",
      translation: "供应商不是同意负担急件费吗？",
      tags: ["listening", "part2", "negative-question", "condition"]
    },
    {
      id: "P2-108", part: "2", difficulty: "800", category: "人物与职责",
      audioSpeaker: "male",
      audioText: "Who's taking minutes while Lena presents the quarterly forecast?",
      choices: ["The forecast was revised twice.", "I can, unless Martin has already volunteered.", "In the main conference room."], answer: 1,
      explanation: "Who's taking minutes 询问由谁记录会议内容；I can 直接承接工作，unless 子句补充可能已有志愿者。",
      answerTranslation: "我可以，除非 Martin 已经自愿了。",
      translation: "Lena 报告季度预测时，谁要做会议记录？",
      tags: ["listening", "part2", "who-question", "work-assignment"]
    },
    {
      id: "P2-109", part: "2", difficulty: "800", category: "陈述推论",
      audioSpeaker: "female",
      audioText: "The backup server still hasn't synchronized with the billing system.",
      choices: ["The invoice includes tax.", "I'll postpone the switchover, then.", "It is stored in the supply cabinet."], answer: 1,
      explanation: "备援服务器尚未同步，合理后续是延后系统切换；then 表示根据前述状况采取决定。",
      answerTranslation: "那我就延后系统切换。",
      translation: "备援服务器仍未与计费系统同步。",
      tags: ["listening", "part2", "statement", "inference", "technology"]
    }
  ].map((item) => ({...item, prompt:"Choose the best response.", passage:"", ...provenance, sourceNote}));

  const listeningGroups = [
    {
      groupId: "P3-G24", part: "3", difficulty: "800", category: "资安试行评估",
      audioText: "W: The phishing-simulation report says the finance team clicked fewer test links this month, but more employees entered passwords after clicking. M: So the click rate improved, but the risky behavior became more serious. Should we still end the pilot on Friday? W: Not yet. The report covers only two weeks, and several new hires have not taken the security workshop. M: I'll extend the pilot through the workshop next Wednesday and ask the analyst to separate new-hire results.",
      audioTranslation: "女：网络钓鱼模拟报告显示，财务团队本月点击测试链接的人变少，但点击后输入密码的员工变多。男：所以点击率改善了，但高风险行为更严重。我们仍要在星期五结束试行吗？女：先不要。报告只涵盖两周，而且几位新进员工尚未参加资安课程。男：我会把试行延长到下周三的课程结束，并请分析师把新进员工的结果分开。",
      tags: ["listening", "conversation", "cybersecurity", "data-literacy"],
      questions: [
        {
          id: "P3-G24-Q1", prompt: "What concern does the man express about the report?",
          choices: ["It excludes the finance team", "A less frequent action now has more serious consequences", "The workshop results were published too early", "The analyst used last month's click rate"], answer: 1,
          explanation: "男士对比「点击较少」与「输入密码较多」，指出发生次数下降，但实际风险更严重。",
          translation: "男士对报告表达什么疑虑？", tags: ["inference", "contrast"]
        },
        {
          id: "P3-G24-Q2", prompt: "Why does the woman recommend continuing the pilot?",
          choices: ["The observation period is limited", "The finance team requested another report", "The analyst missed Friday's deadline", "The workshop has been canceled"], answer: 0,
          explanation: "女士说报告 only covers two weeks，且新进员工尚未受训，因此目前资料不足以结束试行。",
          translation: "女士为何建议继续试行？", tags: ["reason", "sampling"]
        },
        {
          id: "P3-G24-Q3", prompt: "What will the man most likely ask the analyst to do?",
          choices: ["Remove all password data", "Compare two finance systems", "Report new employees as a separate group", "Schedule the security workshop"], answer: 2,
          explanation: "男士明说 ask the analyst to separate new-hire results，也就是将新进员工独立呈现。",
          translation: "男士最可能请分析师做什么？", tags: ["next-action", "paraphrase"]
        }
      ]
    },
    {
      groupId: "P4-G21", part: "4", difficulty: "800", category: "接驳路线公告",
      audioText: "Speaker: Attention, visitors to the Harbor Design Fair. Because the pedestrian tunnel beneath Central Avenue is closed for an inspection, the west entrance cannot be reached from the Metro station by the usual route. Complimentary shuttle buses will leave the station's north exit every twelve minutes and stop beside Hall C. The digital map in yesterday's confirmation e-mail still shows the tunnel route, so please disregard it. Visitors who already have printed tickets may board the shuttle without checking in at the information desk.",
      audioTranslation: "播音员：前往港湾设计展的访客请注意。由于中央大道下方的行人隧道因检查而关闭，无法再由地铁站沿平常路线前往西侧入口。免费接驳车每十二分钟从车站北侧出口发车，停靠在 C 展馆旁。昨日确认邮件中的电子地图仍显示隧道路线，请忽略该地图。已持有纸本门票的访客可直接搭乘接驳车，不必先到服务台报到。",
      tags: ["listening", "talk", "event", "route-change"],
      questions: [
        {
          id: "P4-G21-Q1", prompt: "Why has the usual walking route changed?",
          choices: ["A fair has moved to another hall", "A tunnel is being inspected", "The Metro station is closing early", "Central Avenue is hosting a parade"], answer: 1,
          explanation: "公告指出 pedestrian tunnel ... is closed for an inspection，因此原步行路线无法使用。",
          translation: "平常的步行路线为何改变？", tags: ["reason", "detail"]
        },
        {
          id: "P4-G21-Q2", prompt: "What are visitors told to disregard?",
          choices: ["A printed ticket", "A sign beside Hall C", "A map in a confirmation e-mail", "A notice at the north exit"], answer: 2,
          explanation: "昨日确认邮件的电子地图仍显示已封闭的隧道路线，公告明确要求 disregard it。",
          translation: "访客被告知应忽略什么？", tags: ["instruction", "reference"]
        },
        {
          id: "P4-G21-Q3", prompt: "What is indicated about visitors with printed tickets?",
          choices: ["They may board the shuttle directly", "They must use the west entrance", "They receive priority seating in Hall C", "They should exchange them at the station"], answer: 0,
          explanation: "最后一句说持纸本票者可直接搭接驳车，不必先到服务台报到。",
          translation: "关于持有纸本门票的访客，可得知什么？", tags: ["condition", "inference"]
        }
      ]
    }
  ];

  const part5 = [
    {
      id: "P5-325", part: "5", difficulty: "800", category: "假设语气倒装",
      prompt: "_____ the vendor disclosed the licensing restriction earlier, the committee would have selected a different platform.",
      choices: ["Had", "Did", "Were", "Should"], answer: 0,
      explanation: "这是与过去事实相反的第三类条件句倒装：Had + 主词 + 过去分词，相当于 If the vendor had disclosed。",
      translation: "如果供应商早一点揭露授权限制，委员会就会选择不同的平台。",
      tags: ["inversion", "conditional", "past-unreal"]
    },
    {
      id: "P5-326", part: "5", difficulty: "800", category: "平行结构",
      prompt: "The revised checklist is intended not only to identify missing permits but also to _____ whether each permit remains valid.",
      choices: ["verification", "verified", "verify", "verifying"], answer: 2,
      explanation: "not only to identify ... but also to verify 应维持不定词平行；第二个 to 可保留，空格填原形 verify。",
      translation: "修订后的清单不仅用于找出缺少的许可证，也用于确认每张许可证是否仍有效。",
      tags: ["parallelism", "infinitive", "compliance"]
    },
    {
      id: "P5-327", part: "5", difficulty: "800", category: "主动词一致",
      prompt: "The revised reimbursement policy, together with its supporting examples, _____ available on the employee portal.",
      choices: ["are", "were", "have been", "is"], answer: 3,
      explanation: "together with its supporting examples 是插入补充语，不改变主词；真正主词 policy 为单数，故用 is。",
      translation: "修订后的报销政策及其补充范例可在员工入口网站查看。",
      tags: ["subject-verb-agreement", "together-with", "policy"]
    },
    {
      id: "P5-328", part: "5", difficulty: "800", category: "要求类假设语气",
      prompt: "The compliance officer recommended that a copy of every approval record _____ for at least five years.",
      choices: ["is retained", "be retained", "was retaining", "has retained"], answer: 1,
      explanation: "recommend that 后的名词子句使用原形假设语气；record 是被保留，因此用被动原形 be retained。",
      translation: "法遵主管建议每份核准记录的副本至少保留五年。",
      tags: ["subjunctive", "passive", "retention"]
    }
  ].map((item) => ({...item, passage:"", audioText:"", ...provenance, sourceNote}));

  const part6Group = {
    groupId: "P6-G28", part: "6", difficulty: "800", category: "资料保留政策",
    passage: `INTERNAL NOTICE

Last quarter, the records team tested automatic deletion for files that had reached the end of their retention period. The pilot reduced storage costs, but one folder subject to a legal hold was mistakenly placed in the deletion queue. _____ (1) Accordingly, automatic deletion will remain disabled while the team adds a second verification step.

During the next trial, the system will generate a review list rather than delete files immediately. _____ (2) Department managers will have two business days to report any exception. To make those reviews more _____ (3), each entry will display the policy that determines its proposed deletion date. If the next trial produces no unresolved exceptions, a broader launch _____ (4) for October.`,
    tags: ["part6", "records-management", "legal-hold", "governance"],
    questions: [
      {
        id: "P6-G28-Q1", prompt: "Select the best sentence for blank (1).",
        choices: ["The team therefore paused the process before any files were removed.", "Storage prices are listed on the vendor's public website.", "Several departments requested larger filing cabinets.", "The legal office moved to another floor."], answer: 0,
        explanation: "前句指出受法律保留的文件夹被错列入删除伫列，后句以 Accordingly 说停用自动删除；暂停程序最能衔接因果。",
        translation: "选出最适合填入第 (1) 空格的句子。"
      },
      {
        id: "P6-G28-Q2", prompt: "Select the best sentence for blank (2).",
        choices: ["The list will then be sent to the relevant department managers.", "The files were printed in alphabetical order.", "The vendor has opened a new regional office.", "The launch event attracted several reporters."], answer: 0,
        explanation: "下一句说部门主管有两个工作天回报例外，因此前句必须先交代审查清单会送交这些主管。",
        translation: "选出最适合填入第 (2) 空格的句子。"
      },
      {
        id: "P6-G28-Q3", prompt: "Choose the best word for blank (3).",
        choices: ["inform", "information", "informative", "informatively"], answer: 2,
        explanation: "make + 受词 + 形容词，空格作 reviews 的受词补语，应用 informative 表示「更具信息性」。",
        translation: "选出最适合填入第 (3) 空格的字。"
      },
      {
        id: "P6-G28-Q4", prompt: "Choose the best phrase for blank (4).",
        choices: ["will schedule", "has scheduled", "will be scheduled", "scheduling"], answer: 2,
        explanation: "launch 是被安排，且条件成立后属未来结果，应用未来被动 will be scheduled。",
        translation: "选出最适合填入第 (4) 空格的片语。"
      }
    ]
  };

  const readingGroups = [
    {
      groupId: "P7-R79", difficulty: "800", category: "三篇阅读・场馆整修",
      passage: `DOCUMENT 1 — FACILITY NOTICE

The North Annex will be closed from August 12 through August 16 while its ventilation controls are replaced. Evening workshops normally held there will move to the Harbor Room, except for the August 14 tax seminar, which will be streamed online only. Desk reservations that extend past 6:00 P.M. will be shortened automatically, and fees for the canceled hours will be returned.

DOCUMENT 2 — PROGRAM SCHEDULE

August 13, 6:30 P.M. — Resume Clinic — North Annex
August 14, 7:00 P.M. — Small-Business Tax Seminar — North Annex
August 16, 6:00 P.M. — Founder Networking Session — North Annex

DOCUMENT 3 — E-MAIL

From: Dana Wu
To: Member Services
Subject: August 14 reservation

I reserved a desk in the North Annex from 5:00 to 8:00 P.M. on August 14 so I could finish a client proposal and then attend the tax seminar. I understand that the building work affects the evening, but I am unsure whether the desk area closes before 6:00. Please confirm how much of my reservation remains and where I should go for the seminar.`,
      questions: [
        {
          id: "P7-R79-Q1", prompt: "Which event will not be held in person?",
          choices: ["The Resume Clinic", "The tax seminar", "The networking session", "The ventilation inspection"], answer: 1,
          explanation: "文件一说 8 月 14 日税务讲座 streamed online only，其他晚间活动改到 Harbor Room。",
          translation: "哪一项活动不会以实体方式举行？",
          evidence: "except for the August 14 tax seminar, which will be streamed online only.",
          evidenceLocation: "文件一第 2 句｜例外活动",
          answerAudit: "The tax seminar",
          choiceNotes: ["一般晚间活动移至 Harbor Room。", "正确，唯一改为仅在线直播的活动。", "一般晚间活动移至 Harbor Room。", "这是工程，不是课程表中的活动。"],
          tags: ["reading", "exception", "cross-document", "literacy-core", "human-reviewed"]
        },
        {
          id: "P7-R79-Q2", prompt: "What will most likely happen to Ms. Wu's desk reservation?",
          choices: ["It will be moved to the Harbor Room", "It will remain unchanged until 8:00 P.M.", "It will end at 6:00 P.M. with a partial refund", "It will be canceled for the entire day"], answer: 2,
          explanation: "她的预约从 5 点到 8 点，文件一说超过 6 点的预约会自动缩短，取消时数退款，因此保留 5 至 6 点并退部分费用。",
          translation: "Wu 女士的座位预约最可能会如何处理？",
          evidence: "Desk reservations that extend past 6:00 P.M. will be shortened automatically, and fees for the canceled hours will be returned.",
          evidenceLocation: "文件一最后一句 + 文件三预约时段｜跨文件推论",
          answerAudit: "It will end at 6:00 P.M. with a partial refund",
          choiceNotes: ["Harbor Room 是晚间活动地点，不是座位预约替代区。", "与 6 点后自动缩短的规定冲突。", "正确，结合规定与 5 至 8 点预约。", "规定只取消 6 点后时段。"],
          tags: ["reading", "time", "condition", "cross-document", "literacy-core", "human-reviewed"]
        },
        {
          id: "P7-R79-Q3", prompt: "Why did Ms. Wu write the e-mail?",
          choices: ["To request a ventilation repair", "To clarify how the closure affects two plans", "To register for the Resume Clinic", "To complain about a missing refund"], answer: 1,
          explanation: "她同时询问座位预约保留多久，以及讲座改到哪里，目的是确认关闭措施如何影响工作与参加讲座两项安排。",
          translation: "Wu 女士为何写这封邮件？",
          evidence: "Please confirm how much of my reservation remains and where I should go for the seminar.",
          evidenceLocation: "文件三最后一句｜邮件目的",
          answerAudit: "To clarify how the closure affects two plans",
          choiceNotes: ["她没有要求维修。", "正确，两项计划是座位工作与参加讲座。", "她询问的是税务讲座。", "她尚在确认规则，未说退款遗失。"],
          tags: ["reading", "purpose", "multiple-intents", "literacy-core", "human-reviewed"]
        }
      ]
    },
    {
      groupId: "P7-R80", difficulty: "800", category: "三篇阅读・供应商绩效",
      passage: `DOCUMENT 1 — PILOT TERMS

BrightRoute will receive the full monthly service fee if at least 96 percent of scheduled deliveries arrive within the promised two-hour window. If performance is between 92 and 95.9 percent, the client receives a 10 percent credit. Performance below 92 percent results in a 20 percent credit. Deliveries delayed by a documented building evacuation are excluded from the calculation.

DOCUMENT 2 — JUNE DASHBOARD

Scheduled deliveries: 250
Within promised window: 237
Late deliveries: 13
Late because of documented building evacuation: 5
Invoice issued: Full monthly fee

DOCUMENT 3 — MESSAGE

Nora: The invoice does not show a service credit, but the dashboard's first percentage is only 94.8.
Eli: That figure uses all 250 deliveries. The contract says to remove documented evacuation delays from the calculation.
Nora: Right. I'll add a note showing the adjusted calculation before approving the invoice.`,
      questions: [
        {
          id: "P7-R80-Q1", prompt: "According to Document 1, when is a delivery excluded from the performance calculation?",
          choices: ["When it arrives outside business hours", "When an evacuation caused a documented delay", "When the customer changes the address", "When the invoice has already been issued"], answer: 1,
          explanation: "试行条款最后一句明定，由有记录的建筑疏散造成的延误不纳入计算。",
          translation: "根据文件一，什么情况下配送不纳入绩效计算？",
          evidence: "Deliveries delayed by a documented building evacuation are excluded from the calculation.",
          evidenceLocation: "文件一最后一句｜排除条件",
          answerAudit: "When an evacuation caused a documented delay",
          choiceNotes: ["条款未排除营业时间外配送。", "正确，直接改写排除条件。", "未提地址变更。", "是否开立发票与排除条件无关。"],
          tags: ["reading", "condition", "exception", "literacy-core", "human-reviewed"]
        },
        {
          id: "P7-R80-Q2", prompt: "What adjusted performance rate should Nora add to her note?",
          choices: ["92.8 percent", "94.8 percent", "96.7 percent", "98.0 percent"], answer: 2,
          explanation: "排除 5 件疏散延误后，分母为 245；合格件数仍为 237，237 ÷ 245 约为 96.7%。",
          translation: "Nora 应在注记中加入多少调整后绩效率？",
          evidence: "The contract says to remove documented evacuation delays from the calculation.",
          evidenceLocation: "文件二数据 + 文件三 Eli 消息｜计算推论",
          answerAudit: "96.7 percent",
          choiceNotes: ["这不是依条款调整后的比率。", "这是 237 ÷ 250 的未调整比率。", "正确，237 ÷ (250 - 5) 约为 96.7%。", "无法由文件数据得出。"],
          tags: ["reading", "calculation", "data-literacy", "cross-document", "literacy-core", "human-reviewed"]
        },
        {
          id: "P7-R80-Q3", prompt: "What is suggested about the June invoice?",
          choices: ["It correctly charges the full monthly fee", "It should include a 20 percent credit", "It covers fewer than 200 deliveries", "It was issued before the dashboard was prepared"], answer: 0,
          explanation: "调整后绩效约 96.7%，达到至少 96% 的全额费用门槛，因此未列折抵的全额发票正确。",
          translation: "关于六月发票，可推知什么？",
          evidence: "BrightRoute will receive the full monthly service fee if at least 96 percent of scheduled deliveries arrive within the promised two-hour window.",
          evidenceLocation: "文件一门槛 + 文件二数据｜跨文件结论",
          answerAudit: "It correctly charges the full monthly fee",
          choiceNotes: ["正确，调整后 96.7% 达到全额门槛。", "20% 折抵只适用低于 92%。", "文件显示 250 件。", "文件未提供两者制作先后。"],
          tags: ["reading", "inference", "calculation", "cross-document", "literacy-core", "human-reviewed"]
        }
      ]
    }
  ];

  const items = [...part2, ...part5];

  listeningGroups.forEach((group) => group.questions.forEach((question) => items.push({
    ...question,
    part: group.part,
    difficulty: group.difficulty,
    category: group.category,
    passage: "",
    audioText: group.audioText,
    audioTranslation: group.audioTranslation,
    groupId: group.groupId,
    tags: [...group.tags, ...(question.tags || [])],
    ...provenance,
    sourceNote
  })));

  part6Group.questions.forEach((question) => items.push({
    ...question,
    part: part6Group.part,
    difficulty: part6Group.difficulty,
    category: part6Group.category,
    passage: part6Group.passage,
    audioText: "",
    groupId: part6Group.groupId,
    tags: [...part6Group.tags, ...(question.tags || [])],
    ...provenance,
    sourceNote
  }));

  readingGroups.forEach((group) => group.questions.forEach((question) => items.push({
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
