(() => {
  const sourceNote = "Original TOEIC-style Part 3/4 simulation set for v4.2. Official directions informed the delivery format only; no official question text or audio was copied.";
  const groups = [
    {
      groupId: "P3-G22", part: "3", difficulty: "600", category: "智慧访客通行",
      audioText: "W: The visitor badges for tomorrow's supplier tour still show the old entrance.\nM: That's because the lobby scanners were moved while the security desk is being renovated. Guests should use the east entrance this week.\nW: I already sent the itinerary. Should I send a corrected version?\nM: Yes, and please add the temporary access code. It expires at noon, just after the tour ends.",
      audioTranslation: "女：明天供应商参访使用的访客证仍显示旧入口。\n男：那是因为保全柜台整修期间，大厅的扫描器已经移走。本周访客应使用东侧入口。\n女：我已经寄出行程了。我应该寄一份修正版吗？\n男：要，也请加上临时通行码。它会在中午失效，正好是参访结束之后。",
      tags: ["listening", "conversation", "security", "visitors"],
      questions: [
        {
          id: "P3-G22-Q1", prompt: "Why should the visitors use the east entrance?",
          choices: ["The supplier tour will begin there", "The lobby scanners have been relocated", "The old entrance is reserved for employees", "The itinerary lists the wrong building"], answer: 1,
          explanation: "男士指出大厅扫描器因保全柜台整修而移走，因此访客本周要改走东侧入口。选项 A 把集合地点与入口原因混为一谈。",
          translation: "访客为何应使用东侧入口？", tags: ["reason", "detail"]
        },
        {
          id: "P3-G22-Q2", prompt: "What will the woman probably do next?",
          choices: ["Print new employee badges", "Move the security scanners", "Send an updated itinerary", "Extend the supplier tour"], answer: 2,
          explanation: "女士询问是否寄送修正版行程，男士回答 Yes，并要求加入通行码；因此她接下来最可能寄出更新后的行程。",
          translation: "女士接下来最可能做什么？", tags: ["next-action", "inference"]
        },
        {
          id: "P3-G22-Q3", prompt: "What is indicated about the temporary access code?",
          choices: ["It can be used for one week", "It will be printed on each badge", "It was created by a supplier", "It remains valid until after the tour"], answer: 3,
          explanation: "男士说通行码在中午失效，而中午是在参访结束之后，因此可推知参访期间都能使用。",
          translation: "关于临时通行码可得知什么？", tags: ["inference", "time"]
        }
      ]
    },
    {
      groupId: "P3-G23", part: "3", difficulty: "800", category: "混合会议字幕",
      audioText: "M: Have we confirmed live captions for Friday's product demonstration? Two clients will join from overseas.\nW: The captioning vendor is available, but its quote covers English only. One client requested Japanese translation.\nM: Our Tokyo office has an interpreter on staff. Could she join remotely for the question-and-answer session?\nW: I'll ask her. If she is available, we can keep the vendor for the main presentation and avoid changing the schedule.",
      audioTranslation: "男：我们确认星期五产品展示的即时字幕了吗？有两位客户会从海外连接。\n女：字幕厂商有空，但报价只包含英文。其中一位客户要求日文翻译。\n男：东京办公室有一位专职口译员。她可以远端加入问答时间吗？\n女：我会问她。如果她有空，我们就能保留厂商负责主要简报，也不必变更时程。",
      tags: ["listening", "conversation", "hybrid-event", "accessibility"],
      questions: [
        {
          id: "P3-G23-Q1", prompt: "What problem do the speakers discuss?",
          choices: ["A demonstration has been canceled", "A quote does not include a needed language", "Two clients cannot join the meeting", "The Tokyo office changed its schedule"], answer: 1,
          explanation: "字幕厂商的报价只含英文，但客户需要日文翻译；核心问题是报价未涵盖所需语言。",
          translation: "说话者在讨论什么问题？", tags: ["problem", "paraphrase"]
        },
        {
          id: "P3-G23-Q2", prompt: "Why does the man mention the Tokyo office?",
          choices: ["It employs an interpreter", "It designed the new product", "It will host the demonstration", "It received a lower vendor quote"], answer: 0,
          explanation: "男士提到东京办公室有专职口译员，目的是提出日文翻译的替代解决方案。",
          translation: "男士为何提到东京办公室？", tags: ["speaker-intent", "solution"]
        },
        {
          id: "P3-G23-Q3", prompt: "What does the woman imply about the schedule?",
          choices: ["It has already been sent to the vendor", "It includes a second demonstration", "It can remain unchanged if the interpreter is free", "It must be shortened for overseas clients"], answer: 2,
          explanation: "女士说若口译员有空，就能 avoid changing the schedule，意即目前时程可维持不变。",
          translation: "女士对时程有何暗示？", tags: ["inference", "condition"]
        }
      ]
    },
    {
      groupId: "P4-G19", part: "4", difficulty: "600", category: "行李追踪更新",
      audioText: "Speaker: Travelers arriving on Flight 482 should collect checked luggage at Carousel Six. Because one scanning station is being repaired, the airline's mobile app may show a baggage update several minutes late. Please rely on the display above the carousel for the most current information. Oversized items, including bicycles and musical instruments, will be delivered to the service counter beside Carousel Eight. Keep your baggage receipt until you have collected all of your items.",
      audioTranslation: "播音员：搭乘 482 航班抵达的旅客，请到第六号行李转盘领取托运行李。由于一座扫描站正在维修，航空公司的行动应用程序可能会延迟数分钟显示行李更新。最新信息请以转盘上方的显示器为准。自行车和乐器等超大型物品将送至第八号转盘旁的服务柜台。在领齐所有物品前，请保留行李收据。",
      tags: ["listening", "talk", "airport", "mobile-app"],
      questions: [
        {
          id: "P4-G19-Q1", prompt: "What is the purpose of the announcement?",
          choices: ["To explain where passengers should collect baggage", "To advertise an airline mobile application", "To report a change in a flight's departure time", "To request volunteers at a service counter"], answer: 0,
          explanation: "公告主要告知 482 航班旅客一般行李与大型物品的领取位置，并提醒信息来源与收据保留。",
          translation: "这则公告的目的是什么？", tags: ["purpose"]
        },
        {
          id: "P4-G19-Q2", prompt: "Why might information in the mobile app be delayed?",
          choices: ["A flight arrived early", "A scanning station is under repair", "The carousel display is being replaced", "The service counter has moved"], answer: 1,
          explanation: "原文直接指出 Because one scanning station is being repaired，行动应用程序的更新可能延迟。",
          translation: "为何行动应用程序中的信息可能延迟？", tags: ["reason", "detail"]
        },
        {
          id: "P4-G19-Q3", prompt: "Where should a passenger collect a bicycle?",
          choices: ["At Carousel Six", "Above the carousel display", "At the counter beside Carousel Eight", "At the scanning station"], answer: 2,
          explanation: "公告把 bicycles 列为 oversized items，并说这类物品会送到第八号转盘旁的服务柜台。",
          translation: "旅客应到哪里领取自行车？", tags: ["location", "detail"]
        }
      ]
    },
    {
      groupId: "P4-G20", part: "4", difficulty: "800", category: "门市太阳能维护",
      audioText: "Speaker: Good morning, store managers. The energy-monitoring portal will be offline tonight from nine until midnight while technicians recalibrate the rooftop solar meters. This work will not interrupt electricity in any store. However, automated energy reports scheduled during that period will be generated tomorrow morning instead. Managers do not need to submit manual readings unless an alert remains visible after the portal returns. A short guide to the updated dashboard will be posted in the operations library on Friday.",
      audioTranslation: "播音员：各位门市经理早安。今晚九点到午夜，技术人员将重新校准屋顶太阳能电表，因此能源监控平台会暂时离线。这项工作不会中断任何门市的供电。不过，原订在该时段产生的自动能源报告将改于明早产生。除非平台恢复后警示仍显示，否则经理不必提交人工读数。更新版仪表板的简短指南将于星期五上传至营运数据库。",
      tags: ["listening", "talk", "energy", "maintenance"],
      questions: [
        {
          id: "P4-G20-Q1", prompt: "Why will the monitoring portal be unavailable?",
          choices: ["New stores are being added", "Solar meters are being recalibrated", "Managers are entering manual readings", "The operations library is moving"], answer: 1,
          explanation: "公告说技术人员重新校准屋顶太阳能电表，因此监控平台于晚间暂停服务。",
          translation: "监控平台为何会无法使用？", tags: ["reason"]
        },
        {
          id: "P4-G20-Q2", prompt: "What will happen to reports scheduled during the maintenance period?",
          choices: ["They will be canceled", "They will require manager approval", "They will be produced the next morning", "They will be sent to technicians"], answer: 2,
          explanation: "原文说该时段的自动报告 will be generated tomorrow morning instead，答案是隔天早上产生。",
          translation: "原订在维护期间产生的报告会如何处理？", tags: ["sequence", "detail"]
        },
        {
          id: "P4-G20-Q3", prompt: "Under what condition should managers submit manual readings?",
          choices: ["If a store loses electricity", "If a report arrives before midnight", "If the updated guide is unavailable", "If an alert remains after the portal is restored"], answer: 3,
          explanation: "公告明确限定 unless an alert remains visible after the portal returns；只有平台恢复后警示仍存在，才需提交人工读数。",
          translation: "在什么情况下经理应提交人工读数？", tags: ["condition", "detail"]
        }
      ]
    }
  ];

  window.BUILTIN_BANK.push(...groups.flatMap(group => group.questions.map(question => ({
    id: question.id,
    part: group.part,
    difficulty: group.difficulty,
    category: group.category,
    prompt: question.prompt,
    choices: question.choices,
    answer: question.answer,
    explanation: question.explanation,
    translation: question.translation,
    passage: "",
    audioText: group.audioText,
    audioTranslation: group.audioTranslation,
    groupId: group.groupId,
    tags: [...group.tags, ...(question.tags || [])],
    sourceNote
  }))));
})();
