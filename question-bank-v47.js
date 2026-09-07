(() => {
  const provenance = {
    sourceType: "original",
    sourceLabel: "本站原创模拟",
    sourceProvider: "TOEIC Question Ocean",
    sourceDetail: "依 TOEIC 公开题型结构自行撰写，未复制外部付费或未授权题目。"
  };
  const sourceNote = "Original v4.7 Part 6 and Part 7 items. Answers, evidence spans, and distractors were manually reviewed.";

  const part6Groups = [
    {
      groupId: "P6-G34",
      category: "合约续约通知",
      tags: ["part6", "contract", "compliance", "sentence-insertion"],
      passage: `To: Procurement Team
From: Contract Compliance
Subject: Supplier Renewal Checks

Before extending any supplier agreement, procurement staff must verify that the vendor has (1) _____ all required insurance certificates. If a certificate is due to expire within sixty days, the vendor should submit an updated copy (2) _____ the renewal is approved. (3) _____ This additional review prevents a contract from being extended while essential coverage is inactive. Staff members who identify a discrepancy should record it in the contract portal and (4) _____ the legal team immediately.`,
      questions: [
        {
          id: "P6-G34-Q1",
          prompt: "Choose the best word for blank (1).",
          choices: ["submit", "submitted", "submission", "submitting"],
          answer: 1,
          explanation: "has 后接过去分词形成现在完成式，因此选 submitted。",
          translation: "采购人员必须确认供应商已提交所有必要的保险证明。"
        },
        {
          id: "P6-G34-Q2",
          prompt: "Choose the best word for blank (2).",
          choices: ["before", "despite", "unless", "whereas"],
          answer: 0,
          explanation: "更新证明必须在续约获准之前提交，before 最符合流程顺序。",
          translation: "若证明即将到期，供应商应在续约获准前提交更新版本。"
        },
        {
          id: "P6-G34-Q3",
          prompt: "Choose the best sentence for blank (3).",
          choices: [
            "The compliance analyst must then compare the new policy dates with the proposed contract term.",
            "The office cafeteria introduced a seasonal menu last week.",
            "Most suppliers deliver paper invoices by regular mail.",
            "The legal team has moved to another floor of the building."
          ],
          answer: 0,
          explanation: "前句要求新保单，后句以 This additional review 承接日期比对作业，只有 A 能形成完整指涉。",
          translation: "接着，法遵分析师必须将新保单日期与预定合约期间进行比对。"
        },
        {
          id: "P6-G34-Q4",
          prompt: "Choose the best word for blank (4).",
          choices: ["notify", "notice", "notification", "notified"],
          answer: 0,
          explanation: "and 连接 record 与原形动词 notify，形成平行结构。",
          translation: "发现差异的人员应记录问题并立即通知法务团队。"
        }
      ]
    },
    {
      groupId: "P6-G35",
      category: "设备维护备忘录",
      tags: ["part6", "maintenance", "operations", "sentence-insertion"],
      passage: `FACILITIES MEMORANDUM

Technicians have observed irregular temperature readings from the east-wing cooling unit. The unit will be temporarily (1) _____ on Thursday evening so that its sensors can be inspected. Although the backup unit can support the current workload, engineers recommend moving nonurgent batch jobs to after midnight, (2) _____ demand is normally lowest. (3) _____ Supervisors should therefore confirm that every team has (4) _____ the revised processing schedule before 3:00 P.M. on Thursday.`,
      questions: [
        {
          id: "P6-G35-Q1",
          prompt: "Choose the best phrase for blank (1).",
          choices: ["shut down", "looked after", "turned over", "brought forward"],
          answer: 0,
          explanation: "设备为接受检查而暂时停机，be shut down 是正确被动搭配。",
          translation: "该设备将于周四晚间暂时关闭，以便检查感应器。"
        },
        {
          id: "P6-G35-Q2",
          prompt: "Choose the best word for blank (2).",
          choices: ["when", "although", "because of", "until"],
          answer: 0,
          explanation: "空格后是完整子句 demand is normally lowest，when 表示需求最低的时间。",
          translation: "工程师建议将非紧急批次工作移到午夜后，也就是需求通常最低的时段。"
        },
        {
          id: "P6-G35-Q3",
          prompt: "Choose the best sentence for blank (3).",
          choices: [
            "No customer-facing interruption is expected, but processing may take slightly longer during the inspection.",
            "The company picnic will be held beside the west parking area.",
            "Several employees have requested larger computer monitors.",
            "The supplier's annual report was published in three languages."
          ],
          answer: 0,
          explanation: "文章主轴是冷却设备检查及作业排程；A 同时交代不影响客户与处理可能变慢，能衔接后句的 therefore。",
          translation: "预计不会中断客户服务，但检查期间的处理时间可能稍微延长。"
        },
        {
          id: "P6-G35-Q4",
          prompt: "Choose the best word for blank (4).",
          choices: ["received", "receiving", "receipt", "receptive"],
          answer: 0,
          explanation: "has 后接过去分词 received；receive the revised schedule 表示收到修订后的排程。",
          translation: "主管应确认每个团队都已收到修订后的处理排程。"
        }
      ]
    }
  ];

  part6Groups.forEach((group) => {
    group.questions.forEach((question) => {
      window.BUILTIN_BANK.push({
        ...question,
        part: "6",
        difficulty: "800",
        category: group.category,
        passage: group.passage,
        audioText: "",
        groupId: group.groupId,
        formatType: "part6-text-completion",
        tags: group.tags,
        ...provenance,
        sourceNote
      });
    });
  });

  const readingGroups = [
    {
      groupId: "P7-R104",
      category: "双篇阅读・服务合约",
      literacySkill: "期限与费用",
      tags: ["double-passage", "contract", "calculation", "data-literacy"],
      passage: `DOCUMENT 1 - FACILITY MONITORING AGREEMENT

Contract term: July 1-June 30
Annual base fee: $14,400, billed in four equal quarterly payments
Renewal: The agreement renews automatically for twelve months unless either party provides written notice at least forty-five days before June 30.
Additional locations: $250 per location per month, beginning with the first full month after activation
Support: Requests received during business hours receive a response within four business hours. After-hours emergency service is billed separately.

DOCUMENT 2 - E-MAIL

Date: May 20
From: Elena Ruiz
To: Facility Monitoring Services

We plan to continue the agreement for another year. Two new branches are scheduled for activation on July 15. Please confirm when charges for those locations will begin and whether the base service will remain on the quarterly billing schedule.`,
      questions: [
        {
          id: "P7-R104-Q1",
          prompt: "What will most likely happen to the agreement on July 1?",
          choices: ["It will renew for another year", "It will end because notice was sent", "It will change to monthly base billing", "It will cover only one new branch"],
          answer: 0,
          explanation: "邮件明确表示将继续一年，且没有提出终止通知，因此合约会自动续约十二个月。",
          translation: "7 月 1 日合约最可能会发生什么？",
          evidence: "We plan to continue the agreement for another year.",
          evidenceLocation: "文件 2 第一段",
          answerAudit: "It will renew for another year",
          choiceNotes: ["正确，邮件与自动续约条款一致。", "邮件不是终止通知。", "基础费仍按季计费。", "邮件列出两个新分点。"]
        },
        {
          id: "P7-R104-Q2",
          prompt: "How much is each quarterly base payment?",
          choices: ["$3,600", "$1,200", "$14,400", "$4,100"],
          answer: 0,
          explanation: "年度基础费 14,400 美元分成四期，14,400 ÷ 4 = 3,600。",
          translation: "每季基础费应支付多少？",
          evidence: "Annual base fee: $14,400, billed in four equal quarterly payments",
          evidenceLocation: "文件 1 第二列",
          answerAudit: "$3,600",
          choiceNotes: ["正确，年度费用除以四。", "是误除以十二的月均数。", "这是全年费用。", "错把两个分点的一个月费用加进季费。"]
        },
        {
          id: "P7-R104-Q3",
          prompt: "When will charges for the two new branches begin?",
          choices: ["In August", "On July 1", "On July 15", "In September"],
          answer: 0,
          explanation: "分点 7 月 15 日启用，费用从启用后第一个完整月份开始，因此是 8 月。",
          translation: "两个新分点将从何时开始收费？",
          evidence: "Additional locations: $250 per location per month, beginning with the first full month after activation",
          evidenceLocation: "文件 1 Additional locations 条款",
          answerAudit: "In August",
          choiceNotes: ["正确，8 月是启用后第一个完整月份。", "早于启用日。", "启用当月不是完整月份。", "晚了一个月。"]
        },
        {
          id: "P7-R104-Q4",
          prompt: "Which service may result in an additional charge?",
          choices: ["Emergency support outside business hours", "A response within four business hours", "Quarterly base billing", "Automatic contract renewal"],
          answer: 0,
          explanation: "条款明确表示非营业时间的紧急服务另行计费。",
          translation: "哪项服务可能产生额外费用？",
          evidence: "After-hours emergency service is billed separately.",
          evidenceLocation: "文件 1 Support 条款",
          answerAudit: "Emergency support outside business hours",
          choiceNotes: ["正确，billed separately 即另行收费。", "是正常服务承诺。", "只是付款频率。", "续约本身未列额外费用。"]
        }
      ]
    },
    {
      groupId: "P7-R105",
      category: "双篇阅读・补助表单",
      literacySkill: "表单与政策",
      tags: ["double-passage", "form", "policy", "calculation", "data-literacy"],
      passage: `DOCUMENT 1 - PROFESSIONAL DEVELOPMENT REQUEST

Employee: Sana Ko
Employment status: Full-time, 14 months
Course: Advanced Spreadsheet Automation
Course dates: September 12-13
Request submitted: August 20
Manager preapproval: Yes
Tuition: $420
Required certification exam: $80
Travel: $60

DOCUMENT 2 - REIMBURSEMENT POLICY

Full-time employees with at least six months of service may request reimbursement for preapproved, job-related courses. Tuition and required examination fees are covered up to $600 per calendar year. Travel costs are not covered. Requests must be submitted at least ten business days before a course begins. Proof of successful completion is due within thirty days after the course ends.`,
      questions: [
        {
          id: "P7-R105-Q1",
          prompt: "How much of Ms. Ko's listed expenses is eligible for reimbursement?",
          choices: ["$500", "$560", "$420", "$600"],
          answer: 0,
          explanation: "可补助学费 420 与必要考试费 80，共 500；交通费不包含。",
          translation: "Ko 女士列出的费用中有多少符合补助资格？",
          evidence: "Tuition and required examination fees are covered up to $600 per calendar year.",
          evidenceLocation: "文件 2 第二句，对照文件 1 费用",
          answerAudit: "$500",
          choiceNotes: ["正确，420 + 80。", "包含了不补助的交通费。", "漏算必要考试费。", "600 是上限而非实际费用。"]
        },
        {
          id: "P7-R105-Q2",
          prompt: "Why is the $60 expense not eligible?",
          choices: ["It is a travel cost", "It exceeds the annual limit", "It lacks manager approval", "It is an optional exam fee"],
          answer: 0,
          explanation: "政策直接排除 travel costs。",
          translation: "为什么 60 美元的费用不符合补助资格？",
          evidence: "Travel costs are not covered.",
          evidenceLocation: "文件 2 第三句",
          answerAudit: "It is a travel cost",
          choiceNotes: ["正确，60 美元列为 Travel。", "合格费用未超过 600。", "表单显示已预先核准。", "60 美元不是考试费。"]
        },
        {
          id: "P7-R105-Q3",
          prompt: "Which eligibility requirement has Ms. Ko clearly satisfied?",
          choices: ["She has worked full-time for more than six months", "She has already completed the course", "She submitted proof within thirty days", "She has used no reimbursement this year"],
          answer: 0,
          explanation: "表单显示全职 14 个月，超过政策要求的六个月。",
          translation: "Ko 女士明确符合哪一项资格要求？",
          evidence: "Employment status: Full-time, 14 months",
          evidenceLocation: "文件 1 第二列",
          answerAudit: "She has worked full-time for more than six months",
          choiceNotes: ["正确，14 个月超过六个月。", "课程尚未开始。", "完课证明要在课后提交。", "文件未提供年度既有补助记录。"]
        },
        {
          id: "P7-R105-Q4",
          prompt: "What must Ms. Ko provide after the course?",
          choices: ["Evidence that she completed it successfully", "A new manager preapproval", "A receipt for daily travel", "A second employment application"],
          answer: 0,
          explanation: "课程结束后三十天内须提交成功完成课程的证明。",
          translation: "Ko 女士在课程结束后必须提供什么？",
          evidence: "Proof of successful completion is due within thirty days after the course ends.",
          evidenceLocation: "文件 2 最后一句",
          answerAudit: "Evidence that she completed it successfully",
          choiceNotes: ["正确，是 proof of successful completion 的改写。", "已取得预先核准。", "交通费不补助。", "与就业申请无关。"]
        }
      ]
    },
    {
      groupId: "P7-R106",
      category: "双篇阅读・日历协调",
      literacySkill: "时间冲突",
      tags: ["double-passage", "calendar", "message-chain", "data-literacy"],
      passage: `DOCUMENT 1 - DIEGO'S CALENDAR

Monday
9:00-10:00 | Product review | Room 2
11:00-11:45 | Client call | Remote
2:00-3:00 | Equipment demonstration | Lab

Tuesday
9:30-10:30 | Budget briefing | Room 4
1:00-2:00 | Vendor interview | Room 2
3:30-4:15 | Sprint review | Remote

DOCUMENT 2 - MESSAGE CHAIN

Carla, 10:12 A.M.: The client cannot join Monday's call and proposed Tuesday at 1:00. The call is remote, so Room 2 is not the issue, but I noticed your vendor interview.
Diego, 10:16 A.M.: I can join the client at 2:30 Tuesday. I need to leave at 3:00 to prepare for the sprint review.
Carla, 10:19 A.M.: Confirmed. I moved the client call to Tuesday at 2:30 and shortened it to thirty minutes.`,
      questions: [
        {
          id: "P7-R106-Q1",
          prompt: "Why could Diego not accept the client's proposed time?",
          choices: ["He had a vendor interview", "Room 2 was unavailable for remote calls", "He was demonstrating equipment", "The sprint review began at 1:00"],
          answer: 0,
          explanation: "客户提议周二 1:00，正好与 Diego 的 vendor interview 重叠。",
          translation: "Diego 为什么不能接受客户原先提议的时间？",
          evidence: "1:00-2:00 | Vendor interview | Room 2",
          evidenceLocation: "文件 1 Tuesday 行程",
          answerAudit: "He had a vendor interview",
          choiceNotes: ["正确，与 1:00 客户提议冲突。", "消息明说教室不是问题。", "设备示范在周一。", "Sprint review 是 3:30。"]
        },
        {
          id: "P7-R106-Q2",
          prompt: "When will the rescheduled client call end?",
          choices: ["3:00 P.M.", "2:30 P.M.", "3:30 P.M.", "4:15 P.M."],
          answer: 0,
          explanation: "电话改到 2:30，并缩短为三十分钟，因此 3:00 结束。",
          translation: "改期后的客户电话将于何时结束？",
          evidence: "I moved the client call to Tuesday at 2:30 and shortened it to thirty minutes.",
          evidenceLocation: "文件 2 Carla 最后一则消息",
          answerAudit: "3:00 P.M.",
          choiceNotes: ["正确，2:30 加 30 分钟。", "这是开始时间。", "这是 sprint review 开始时间。", "这是 sprint review 结束时间。"]
        },
        {
          id: "P7-R106-Q3",
          prompt: "What will Diego do immediately after the client call?",
          choices: ["Prepare for the sprint review", "Attend the budget briefing", "Interview a vendor", "Go to the equipment lab"],
          answer: 0,
          explanation: "Diego 说 3:00 必须离开去准备 3:30 的 sprint review。",
          translation: "客户电话结束后，Diego 会立刻做什么？",
          evidence: "I need to leave at 3:00 to prepare for the sprint review.",
          evidenceLocation: "文件 2 Diego 的消息",
          answerAudit: "Prepare for the sprint review",
          choiceNotes: ["正确，消息直接说明。", "预算简报在上午。", "供应商面谈在 1:00。", "设备示范在周一。"]
        },
        {
          id: "P7-R106-Q4",
          prompt: "What is indicated about the client call?",
          choices: ["It does not require a meeting room", "It must last forty-five minutes", "It will take place on Monday", "It has been canceled"],
          answer: 0,
          explanation: "日历与消息都标示为 remote，因此不需要会议室。",
          translation: "关于客户电话，可得知什么？",
          evidence: "The call is remote, so Room 2 is not the issue",
          evidenceLocation: "文件 2 Carla 第一则消息",
          answerAudit: "It does not require a meeting room",
          choiceNotes: ["正确，remote 不占用 Room 2。", "新时段缩短为 30 分钟。", "已改到周二。", "电话只是改期。"]
        }
      ]
    },
    {
      groupId: "P7-R107",
      category: "双篇阅读・行销图表",
      literacySkill: "复合图表",
      tags: ["double-passage", "chart", "calculation", "trend", "data-literacy"],
      passage: `DOCUMENT 1 - FIRST-QUARTER LEAD REPORT

Channel | January | February | March | Conversion rate
Search advertising | 420 | 460 | 510 | 12%
Webinars | 180 | 240 | 210 | 18%
Referral partners | 260 | 255 | 300 | 15%
E-mail campaigns | 310 | 295 | 280 | 9%

DOCUMENT 2 - MARKETING NOTE

The March search campaign produced our highest monthly lead count, but webinars continued to deliver the strongest conversion rate. Partner leads also recovered after a slight February decline. For the next quarter, we will move part of the e-mail campaign budget to webinars and test a new information kit for referral partners.`,
      questions: [
        {
          id: "P7-R107-Q1",
          prompt: "Which channel generated the most leads in March?",
          choices: ["Search advertising", "Referral partners", "E-mail campaigns", "Webinars"],
          answer: 0,
          explanation: "3 月 Search advertising 为 510，超过其他三个管道。",
          translation: "哪个管道在三月带来最多潜在客户？",
          evidence: "Search advertising | 420 | 460 | 510 | 12%",
          evidenceLocation: "文件 1 Search advertising 列",
          answerAudit: "Search advertising",
          choiceNotes: ["正确，3 月为 510。", "3 月为 300。", "3 月为 280。", "3 月为 210。"]
        },
        {
          id: "P7-R107-Q2",
          prompt: "How many first-quarter leads came from referral partners?",
          choices: ["815", "300", "775", "1,390"],
          answer: 0,
          explanation: "Referral partners 三个月合计 260 + 255 + 300 = 815。",
          translation: "第一季由推荐合作伙伴带来多少潜在客户？",
          evidence: "Referral partners | 260 | 255 | 300 | 15%",
          evidenceLocation: "文件 1 Referral partners 列",
          answerAudit: "815",
          choiceNotes: ["正确，三个月总和。", "只有三月数字。", "漏算或误算的干扰值。", "是 Search advertising 的季度总数。"]
        },
        {
          id: "P7-R107-Q3",
          prompt: "Why will some e-mail campaign funds be moved to webinars?",
          choices: ["Webinars convert a higher share of leads", "E-mail campaigns produced no March leads", "Webinars had the highest March lead count", "Referral partners are being discontinued"],
          answer: 0,
          explanation: "Webinars 的转换率 18% 为最高，高于 e-mail 的 9%，所以调整预算。",
          translation: "为什么部分电子邮件行销预算将移到网络研讨会？",
          evidence: "webinars continued to deliver the strongest conversion rate",
          evidenceLocation: "文件 2 第一、二句",
          answerAudit: "Webinars convert a higher share of leads",
          choiceNotes: ["正确，strongest conversion rate 的同义改写。", "E-mail 三月仍有 280。", "最高三月 leads 是 Search。", "合作伙伴仍会测试新资料包。"]
        },
        {
          id: "P7-R107-Q4",
          prompt: "What will be tested for referral partners?",
          choices: ["A new information kit", "A higher conversion fee", "A replacement search platform", "A shorter webinar"],
          answer: 0,
          explanation: "行销备注明确表示下一季将为 referral partners 测试新的 information kit。",
          translation: "推荐合作伙伴将测试什么？",
          evidence: "test a new information kit for referral partners",
          evidenceLocation: "文件 2 最后一句",
          answerAudit: "A new information kit",
          choiceNotes: ["正确，原文直接对应。", "未提转换费。", "Search 平台不会被替换。", "Webinar 长度未提。"]
        }
      ]
    }
  ];

  readingGroups.forEach((group) => {
    group.questions.forEach((question) => {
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
        tags: ["part7", "literacy-core", "human-reviewed", ...group.tags],
        ...provenance,
        sourceNote
      });
    });
  });
})();
