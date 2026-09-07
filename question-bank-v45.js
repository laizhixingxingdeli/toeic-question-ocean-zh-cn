(() => {
  const provenance = {
    sourceType: "original",
    sourceLabel: "本站原创模拟",
    sourceProvider: "TOEIC Question Ocean",
    sourceDetail: "本站依托业职场文件与题型结构自行撰写；参考公开题型版面，但未复制任何外部题文、选项或解析。"
  };
  const sourceNote = "Original TOEIC-style Part 6 and Part 7 items for v4.5. Public examples informed format boundaries only; all text and answers are original.";

  const splitPart6Groups = {
    "P6-G16": { idPrefix: "P6-G16-Q", groupId: "P6-G29", category: "系统维护通知" },
    "P6-G17": { idPrefix: "P6-G17-Q", groupId: "P6-G30", category: "产品保固信件" },
    "P6-G18": { idPrefix: "P6-G18-Q", groupId: "P6-G31", category: "人力资源公告" }
  };

  Object.entries(splitPart6Groups).forEach(([legacyGroup, correction]) => {
    window.BUILTIN_BANK
      .filter((question) => question.groupId === legacyGroup && question.id.startsWith(correction.idPrefix))
      .forEach((question) => {
        question.groupId = correction.groupId;
        question.category = correction.category;
        question.formatType = "part6-text-completion";
      });
  });

  const movedReadingGroups = {
    "P6-G20": { groupId: "P7-R81", category: "单篇阅读・工作站政策" },
    "P6-G21": { groupId: "P7-R82", category: "单篇阅读・订单延误" },
    "P6-G22": { groupId: "P7-R83", category: "单篇阅读・商务论坛" },
    "P6-G23": { groupId: "P7-R84", category: "单篇阅读・费用流程" },
    "P6-G24": { groupId: "P7-R85", category: "单篇阅读・产品更新" },
    "P6-G25": { groupId: "P7-R86", category: "单篇阅读・营运研究" },
    "P6-G26": { groupId: "P7-R87", category: "单篇阅读・课程公告" },
    "P6-G27": { groupId: "P7-R88", category: "单篇阅读・无障碍设计" }
  };

  Object.entries(movedReadingGroups).forEach(([legacyGroup, correction]) => {
    window.BUILTIN_BANK
      .filter((question) => question.groupId === legacyGroup)
      .forEach((question) => {
        question.part = "7";
        question.groupId = correction.groupId;
        question.category = correction.category;
        question.formatType = "part7-reading-comprehension";
        question.correctedFromPart = "6";
        question.tags = [...new Set([
          ...(question.tags || []).filter((tag) => !/^part-?6$/i.test(String(tag))),
          "part7", "single-passage", "classification-corrected"
        ])];
      });
  });

  const part6Groups = [
    {
      groupId: "P6-G32",
      category: "培训课程邮件",
      passage: `To: Project Leads
From: Learning and Development
Subject: Responsible Automation Workshops

Next month, we will offer several workshops for employees who are (1) _____ in managing automated workplace tools. The sessions will help participants (2) _____ a stronger understanding of approval limits, data handling, and human review. (3) _____, each workshop includes a short case study based on a realistic customer request. (4) _____ Registration closes five business days before each session.`,
      tags: ["part6", "training", "automation-governance"],
      questions: [
        {
          id: "P6-G32-Q1", prompt: "Choose the best word for blank (1).",
          choices: ["interest", "interests", "interested", "interesting"], answer: 2,
          explanation: "be interested in 是固定搭配，表示员工「对管理自动化工具有兴趣」。interesting 用来形容事物令人感兴趣。",
          translation: "选出最适合第 (1) 空格的字。"
        },
        {
          id: "P6-G32-Q2", prompt: "Choose the best word for blank (2).",
          choices: ["develop", "raise", "open", "complete"], answer: 0,
          explanation: "develop an understanding 是自然搭配，表示培养或加深理解；其余动词不与 understanding 形成合适语意。",
          translation: "选出最适合第 (2) 空格的字。"
        },
        {
          id: "P6-G32-Q3", prompt: "Choose the best phrase for blank (3).",
          choices: ["In addition", "Even so", "For example", "On the contrary"], answer: 0,
          explanation: "前句列出课程目的，后句再补充每堂课都有案例，因此使用表示追加信息的 In addition。",
          translation: "选出最适合第 (3) 空格的片语。"
        },
        {
          id: "P6-G32-Q4", prompt: "Choose the best sentence for blank (4).",
          choices: [
            "Employees should select the session most relevant to their current responsibilities.",
            "The former office cafeteria was renovated last winter.",
            "All customer requests were approved without review.",
            "The instructor has canceled every workshop this year."
          ], answer: 0,
          explanation: "前文介绍多场工作坊，后文接续报名期限；建议员工依职责选场次，最能衔接课程选择与报名。",
          translation: "选出最适合第 (4) 空格的句子。"
        }
      ]
    },
    {
      groupId: "P6-G33",
      category: "服务持续性公告",
      passage: `SERVICE CONTINUITY UPDATE

Following a review of last month's payment outage, the operations team has (1) _____ a revised recovery procedure. The backup environment will now be tested every Wednesday (2) _____ transaction volume is normally lower at that time. (3) _____ Before each test begins, store managers will receive a notice identifying which reports may be delayed. Managers should download any urgent reports (4) _____ the maintenance window opens.`,
      tags: ["part6", "business-continuity", "payment-system"],
      questions: [
        {
          id: "P6-G33-Q1", prompt: "Choose the best word for blank (1).",
          choices: ["adopted", "adopting", "adoption", "adoptable"], answer: 0,
          explanation: "has 后需接过去分词形成现在完成式，故选 adopted，表示团队已采用修订程序。",
          translation: "选出最适合第 (1) 空格的字。"
        },
        {
          id: "P6-G33-Q2", prompt: "Choose the best word for blank (2).",
          choices: ["because", "unless", "despite", "whereas"], answer: 0,
          explanation: "后半句「该时段交易量通常较低」是选在星期三测试的原因，因此使用 because。",
          translation: "选出最适合第 (2) 空格的字。"
        },
        {
          id: "P6-G33-Q3", prompt: "Choose the best sentence for blank (3).",
          choices: [
            "This schedule is intended to reduce disruption while still verifying that recovery tools work.",
            "Several stores have requested new exterior signs.",
            "The accounting department will recruit interns next spring.",
            "Customers can exchange unopened products within thirty days."
          ], answer: 0,
          explanation: "前文说明低流量时段测试，后文交代测试前通知；此句总结新时程兼顾降低干扰与验证复原工具，逻辑完整。",
          translation: "选出最适合第 (3) 空格的句子。"
        },
        {
          id: "P6-G33-Q4", prompt: "Choose the best word for blank (4).",
          choices: ["before", "during", "although", "beside"], answer: 0,
          explanation: "急用报表应在维护时段开始前下载，因此选 before。",
          translation: "选出最适合第 (4) 空格的字。"
        }
      ]
    }
  ];

  part6Groups.forEach((group) => group.questions.forEach((question) => {
    window.BUILTIN_BANK.push({
      ...question,
      part: "6",
      difficulty: "800",
      category: group.category,
      passage: group.passage,
      audioText: "",
      groupId: group.groupId,
      formatType: "part6-text-completion",
      tags: [...group.tags, ...(question.tags || [])],
      ...provenance,
      sourceNote
    });
  }));

  const readingGroups = [
    {
      groupId: "P7-R89",
      category: "消息串・设备安装",
      passage: `TEXT MESSAGE CHAIN

11:42 — Nina: The technician's train was delayed, so she will reach Fairview Station at 3:20.
11:47 — Omar: Our client walkthrough begins at 4:00. Will that leave enough setup time?
11:51 — Nina: She tested the display unit at our branch yesterday. At the site, she only needs to connect it and verify the network.
12:08 — Omar: That should still work. Which entrance should I ask her to use?
12:10 — Nina: The loading entrance is locked during construction. Please meet her in the west lobby after she goes through security.
12:14 — Omar: Understood. I will send her a visitor pass and wait near the security desk.`,
      literacySkill: "目的意图",
      tags: ["part7", "message-chain", "inference", "literacy-core", "human-reviewed"],
      questions: [
        {
          id: "P7-R89-Q1", prompt: "What is suggested about the technician?",
          choices: ["She is traveling to Fairview by train", "She works for the client", "She canceled the equipment test", "She will arrive after the walkthrough"], answer: 0,
          explanation: "Nina 说技术人员的火车延误，并给出抵达 Fairview Station 的时间，可推知她正搭火车前往。",
          translation: "关于技术人员，可推知什么？",
          evidence: "The technician's train was delayed, so she will reach Fairview Station at 3:20.",
          evidenceLocation: "消息串 11:42｜交通与抵达时间",
          answerAudit: "She is traveling to Fairview by train",
          choiceNotes: ["正确，由 train delayed 与 station arrival 推知。", "未说她受雇于客户。", "她昨天已完成测试，没有取消。", "她 3:20 抵达，导航 4:00 开始。"]
        },
        {
          id: "P7-R89-Q2", prompt: "At 12:08, what does Omar mean when he writes, “That should still work”?",
          choices: ["There should be enough time to set up before the walkthrough", "The loading entrance will reopen before 4:00", "The client has agreed to delay the walkthrough", "The technician can complete the work without a network"], answer: 0,
          explanation: "技术人员只需连接设备并确认网络，因此 Omar 认为 3:20 抵达后到 4:00 前仍有足够准备时间。",
          translation: "12:08 时，Omar 写「那应该仍可行」是什么意思？",
          evidence: "At the site, she only needs to connect it and verify the network.",
          evidenceLocation: "消息串 11:51–12:08｜语意承接",
          answerAudit: "There should be enough time to set up before the walkthrough",
          choiceNotes: ["正确，回应前文的剩余安装工作。", "下一则消息反而说入口上锁。", "没有延后导航。", "原文说仍需确认网络。"]
        },
        {
          id: "P7-R89-Q3", prompt: "Why does Nina mention the loading entrance?",
          choices: ["To explain why the technician should use another entrance", "To request a construction delivery", "To identify where the display was tested", "To ask Omar to unlock the equipment"], answer: 0,
          explanation: "装卸入口施工期间上锁，因此 Nina 指示改在西侧大厅会合。",
          translation: "Nina 为何提到装卸入口？",
          evidence: "The loading entrance is locked during construction. Please meet her in the west lobby",
          evidenceLocation: "消息串 12:10｜路线变更原因",
          answerAudit: "To explain why the technician should use another entrance",
          choiceNotes: ["正确，locked 说明改走 west lobby 的原因。", "未要求工程配送。", "设备在分公司测试。", "没有要求解锁设备。"]
        }
      ]
    },
    {
      groupId: "P7-R90",
      category: "公告规范・展示栏",
      passage: `COMMUNITY INNOVATION HUB — DISPLAY BOARD POLICY

Local nonprofit groups may use the lobby display board at no charge for up to three weeks. Commercial advertisements and notices promoting political candidates are not accepted. [1]

Notices must be printed on A4 paper, show the first and last display dates, and receive staff approval before posting. [2] Materials that are handwritten or larger than the permitted size will be returned. [3]

Bring the final printed notice to the reception desk between 9 A.M. and 5 P.M. Staff will send an approval decision by e-mail within two business days. [4] Approved notices will be posted by a hub employee.`,
      literacySkill: "条件例外",
      tags: ["part7", "policy", "sentence-insertion", "literacy-core", "human-reviewed"],
      questions: [
        {
          id: "P7-R90-Q1", prompt: "What is indicated about the display board?",
          choices: ["Eligible groups may use it without paying", "Any business may advertise for three weeks", "Notices remain posted indefinitely", "It is located outside the building"], answer: 0,
          explanation: "公告第一句指出符合资格的在地非营利团体可免费使用展示栏，最长三周。",
          translation: "关于展示栏，文中指出什么？",
          evidence: "Local nonprofit groups may use the lobby display board at no charge for up to three weeks.",
          evidenceLocation: "第一段第 1 句｜费用与期限",
          answerAudit: "Eligible groups may use it without paying",
          choiceNotes: ["正确，at no charge 表示免费。", "商业广告不被接受。", "最长三周，不是无限期。", "展示栏位于 lobby。"]
        },
        {
          id: "P7-R90-Q2", prompt: "What is NOT a stated requirement for a notice?",
          choices: ["It must fit a specified paper size", "It must show display dates", "It must be approved before posting", "It must be signed by the group's director"], answer: 3,
          explanation: "公告要求 A4、标示起讫日期及事前核准，但没有要求团体主管签名。",
          translation: "哪一项不是公告明列的通知要求？",
          evidence: "Notices must be printed on A4 paper, show the first and last display dates, and receive staff approval before posting.",
          evidenceLocation: "第二段第 1 句｜三项明列要求",
          answerAudit: "It must be signed by the group's director",
          choiceNotes: ["A4 是明列要求。", "起讫日期是明列要求。", "张贴前核准是明列要求。", "正确，文中没有主管签名规定。"]
        },
        {
          id: "P7-R90-Q3", prompt: "What should an applicant bring to the reception desk?",
          choices: ["The final printed notice", "A handwritten draft", "A commercial advertising fee", "An e-mail from a political candidate"], answer: 0,
          explanation: "第三段开头直接要求 Bring the final printed notice to the reception desk。",
          translation: "申请人应将什么带到服务台？",
          evidence: "Bring the final printed notice to the reception desk",
          evidenceLocation: "第三段第 1 句｜提交物",
          answerAudit: "The final printed notice",
          choiceNotes: ["正确，直接对应原文。", "手写材料会被退回。", "符合资格者免费，且不接受商业广告。", "政治候选人宣传不被接受。"]
        },
        {
          id: "P7-R90-Q4", prompt: "In which position marked [1], [2], [3], or [4] does the following sentence best belong? “A contact name and telephone number must also appear at the bottom.”",
          choices: ["[1]", "[2]", "[3]", "[4]"], answer: 1,
          explanation: "该句补充通知版面必须包含的信息，最适合接在列举 A4、展示日期与核准要求之后，也就是 [2]。",
          translation: "此句最适合放在 [1]、[2]、[3]、[4] 哪个位置？",
          evidence: "Notices must be printed on A4 paper, show the first and last display dates, and receive staff approval before posting.",
          evidenceLocation: "第二段第 1 句后｜同类版面要求",
          answerAudit: "[2]",
          choiceNotes: ["[1] 位于资格限制后，尚未进入通知格式。", "正确，与其他通知内容与格式要求并列。", "[3] 位于不合规材料处理后，衔接较弱。", "[4] 位于审核时程后，主题已转为处理流程。"]
        }
      ]
    },
    {
      groupId: "P7-R91",
      category: "三篇阅读・隔音板订单",
      passage: `DOCUMENT 1 — PRODUCT PAGE

QuietForm Interiors offers peel-and-place color samples for its acoustic wall panels. Samples are larger than standard paint chips and use the same fabric as the finished panels. Because screen colors may vary, customers are advised to order samples in several adjacent tones before selecting a panel color. Standard panel orders ship in three to five business days; express orders arrive within two business days.

DOCUMENT 2 — ORDER SUMMARY #5821

Customer: Lena Ortiz
Samples: Fog Gray, Harbor Blue, Moss Green — $0.00
Acoustic panels: Harbor Blue — 3 boxes — $180.00
Express shipping — $18.00
Total — $198.00

DOCUMENT 3 — E-MAIL

From: Lena Ortiz
To: QuietForm Customer Care
Subject: Order #5821

My order arrived this morning, but the three panel boxes are Fog Gray rather than Harbor Blue. The packing slip lists Harbor Blue, so the label and contents do not match. Please send the color I ordered and include two additional samples close to Harbor Blue. I like that shade, but I would like to compare nearby tones before installing the panels in our conference room.`,
      literacySkill: "跨文件推论",
      tags: ["part7", "triple-passage", "order", "data-literacy", "literacy-core", "human-reviewed"],
      questions: [
        {
          id: "P7-R91-Q1", prompt: "In Document 1, the word “adjacent” is closest in meaning to",
          choices: ["nearby", "expensive", "popular", "upper"], answer: 0,
          explanation: "adjacent tones 指色彩相近、彼此邻近的色调，最接近 nearby。",
          translation: "文件一的 adjacent 最接近哪个意思？",
          evidence: "customers are advised to order samples in several adjacent tones",
          evidenceLocation: "文件一第 3 句｜上下文词义",
          answerAudit: "nearby",
          choiceNotes: ["正确，指相近色调。", "未涉及价格。", "未涉及受欢迎程度。", "不是位置较高。"]
        },
        {
          id: "P7-R91-Q2", prompt: "What are customers advised to do?",
          choices: ["Compare samples in similar colors", "Install samples as permanent panels", "Judge colors only from a computer screen", "Pay for each fabric sample"], answer: 0,
          explanation: "产品页因屏幕颜色可能有差异，建议先订购数个相近色调的样品比较。",
          translation: "顾客被建议做什么？",
          evidence: "Because screen colors may vary, customers are advised to order samples in several adjacent tones",
          evidenceLocation: "文件一第 3 句｜购买建议",
          answerAudit: "Compare samples in similar colors",
          choiceNotes: ["正确，order samples in adjacent tones 的改写。", "样品不是永久墙板。", "原文正因屏幕色差而建议看实体样品。", "订单摘要显示样品为免费。"]
        },
        {
          id: "P7-R91-Q3", prompt: "What is most likely true about order #5821?",
          choices: ["It was scheduled to arrive within two business days", "It contained four boxes of panels", "It received free standard shipping", "It did not include any samples"], answer: 0,
          explanation: "订单选择 express shipping，而产品页说 express orders 两个工作天内抵达。",
          translation: "关于第 5821 号订单，最可能为真的是什么？",
          evidence: "Express shipping — $18.00",
          evidenceLocation: "文件一配送说明 + 文件二运送方式｜跨文件推论",
          answerAudit: "It was scheduled to arrive within two business days",
          choiceNotes: ["正确，express 对应两个工作天内。", "订单是三箱。", "快捷运送收费 18 美元。", "订单包含三个色样。"]
        },
        {
          id: "P7-R91-Q4", prompt: "Which color does Ms. Ortiz indicate that she prefers?",
          choices: ["Fog Gray", "Harbor Blue", "Moss Green", "No particular color"], answer: 1,
          explanation: "她要求补寄原订的 Harbor Blue，并明说 I like that shade。",
          translation: "Ortiz 女士表示她偏好哪个颜色？",
          evidence: "Please send the color I ordered and include two additional samples close to Harbor Blue. I like that shade",
          evidenceLocation: "文件三最后两句｜偏好",
          answerAudit: "Harbor Blue",
          choiceNotes: ["Fog Gray 是误收到的颜色。", "正确，that shade 指 Harbor Blue。", "Moss Green 只是样品之一。", "她明确表示偏好。"]
        },
        {
          id: "P7-R91-Q5", prompt: "What problem does Ms. Ortiz mention?",
          choices: ["She received panels in the wrong color", "She was charged twice for shipping", "The samples were smaller than advertised", "The order arrived after the installation"], answer: 0,
          explanation: "她订 Harbor Blue，收到的三箱却是 Fog Gray，属于寄错颜色。",
          translation: "Ortiz 女士提到什么问题？",
          evidence: "the three panel boxes are Fog Gray rather than Harbor Blue.",
          evidenceLocation: "文件三第 1 句｜订单问题",
          answerAudit: "She received panels in the wrong color",
          choiceNotes: ["正确，直接对应 Fog Gray rather than Harbor Blue。", "未提重复收费。", "未抱怨样品尺寸。", "未说安装已发生。"]
        }
      ]
    },
    {
      groupId: "P7-R92",
      category: "双篇阅读・电话语音服务",
      passage: `DOCUMENT 1 — CLEARLINE VOICE STUDIO

Give callers a polished first impression with a professionally recorded telephone greeting. Our services include professional voice talent, customized on-hold messages, script editing, and multilingual production. Visit our online portfolio to compare voices, speaking styles, and accents. Send an inquiry with your contact information and project requirements, and a representative will respond within one business day with scheduling options and an estimate.

DOCUMENT 2 — E-MAIL

From: Priya Raman, Director, Harbor Health Clinic
To: ClearLine Voice Studio
Subject: Bilingual telephone greeting

I saw your listing in the Westside Business Newsletter and am interested in a new greeting for my clinic. I already have a finalized script, so I need recording rather than writing assistance. The greeting should be recorded by one calm, neutral-sounding voice in both English and Mandarin. We do not need an on-hold message at this time. Please call me between 1:00 and 4:00 P.M. to discuss available speakers and your production schedule.`,
      literacySkill: "跨文件推论",
      tags: ["part7", "double-passage", "service-ad", "email", "literacy-core", "human-reviewed"],
      questions: [
        {
          id: "P7-R92-Q1", prompt: "According to Document 1, why should customers visit the studio's online portfolio?",
          choices: ["To compare voice samples", "To pay an outstanding invoice", "To download recording equipment", "To submit a medical script"], answer: 0,
          explanation: "服务页说可在 online portfolio 比较 voices、speaking styles 和 accents。",
          translation: "根据文件一，顾客为何应浏览在线作品集？",
          evidence: "Visit our online portfolio to compare voices, speaking styles, and accents.",
          evidenceLocation: "文件一第 3 句｜网站用途",
          answerAudit: "To compare voice samples",
          choiceNotes: ["正确，作品集用于比较声音与风格。", "未提在线付款。", "不提供设备下载。", "作品集不是提交稿件的地方。"]
        },
        {
          id: "P7-R92-Q2", prompt: "What is suggested about ClearLine Voice Studio?",
          choices: ["It advertises in a local business publication", "It operates a medical clinic", "It provides only English recordings", "It requires customers to write new scripts"], answer: 0,
          explanation: "Raman 女士说在 Westside Business Newsletter 看见 listing，可推知工作室在地方商业刊物刊登信息。",
          translation: "关于 ClearLine Voice Studio，可推知什么？",
          evidence: "I saw your listing in the Westside Business Newsletter",
          evidenceLocation: "文件二第 1 句｜来源推论",
          answerAudit: "It advertises in a local business publication",
          choiceNotes: ["正确，newsletter listing 支持此推论。", "诊所是客户的机构。", "服务包含 multilingual production。", "也提供 script editing，但客户可自备定稿。"]
        },
        {
          id: "P7-R92-Q3", prompt: "Who most likely is Ms. Raman?",
          choices: ["A health-clinic manager", "A professional actor", "A newsletter editor", "A recording-equipment salesperson"], answer: 0,
          explanation: "寄件者署名 Director, Harbor Health Clinic，最可能是诊所管理者。",
          translation: "Raman 女士最可能是谁？",
          evidence: "From: Priya Raman, Director, Harbor Health Clinic",
          evidenceLocation: "文件二寄件者栏｜身份",
          answerAudit: "A health-clinic manager",
          choiceNotes: ["正确，Director of a clinic 对应管理者。", "她是委托录音的客户。", "她只是从 newsletter 看见广告。", "未销售设备。"]
        },
        {
          id: "P7-R92-Q4", prompt: "Which service does Ms. Raman NOT request?",
          choices: ["Professional voice talent", "Multilingual production", "Script editing", "A recorded telephone greeting"], answer: 2,
          explanation: "她已有 finalized script，明说需要录音而非 writing assistance，因此不需要 script editing。",
          translation: "Raman 女士没有要求哪项服务？",
          evidence: "I already have a finalized script, so I need recording rather than writing assistance.",
          evidenceLocation: "文件二第 2 句｜排除服务",
          answerAudit: "Script editing",
          choiceNotes: ["她需要一位配音者。", "她要求英文与中文。", "正确，她不需要写稿协助。", "电话问候语是主要需求。"]
        },
        {
          id: "P7-R92-Q5", prompt: "What will most likely happen within one business day?",
          choices: ["Ms. Raman will hear from a studio representative", "The final greeting will be broadcast", "A clinic employee will edit the newsletter", "Recording equipment will be delivered"], answer: 0,
          explanation: "服务页承诺收到询问后，一个工作天内由代表回复时程与估价。",
          translation: "一个工作天内最可能发生什么？",
          evidence: "a representative will respond within one business day",
          evidenceLocation: "文件一最后一句｜回复时程",
          answerAudit: "Ms. Raman will hear from a studio representative",
          choiceNotes: ["正确，对应服务承诺。", "一天内只承诺回复，非完成制作。", "与 newsletter 编辑无关。", "服务不涉及配送设备。"]
        }
      ]
    }
  ];

  readingGroups.forEach((group) => group.questions.forEach((question) => {
    window.BUILTIN_BANK.push({
      ...question,
      part: "7",
      difficulty: "800",
      category: group.category,
      passage: group.passage,
      audioText: "",
      groupId: group.groupId,
      literacySkill: group.literacySkill,
      formatType: "part7-reading-comprehension",
      tags: [...group.tags, ...(question.tags || [])],
      ...provenance,
      sourceNote
    });
  }));

  window.BUILTIN_BANK.forEach((question) => {
    if (question.part === "6") question.formatType = "part6-text-completion";
    if (question.part === "7") question.formatType = "part7-reading-comprehension";
  });
})();
