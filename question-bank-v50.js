(() => {
  const provenance = {
    sourceType: "original",
    sourceLabel: "本站原创模拟",
    sourceProvider: "TOEIC Question Ocean",
    sourceDetail: "参考 TOEIC 公开题型与免费练习页的情境分类自行撰写，未复制外部题干或选项。"
  };
  const sourceNote = "Original v5.0 Part 6 and Part 7 guided sets. Answers, evidence, and distractors were manually reviewed.";

  const part6Groups = [
    {
      groupId: "P6-G36",
      category: "会议记录工具试行",
      tags: ["part6", "technology", "pilot-program", "sentence-insertion", "v5-guide-set"],
      passage: `To: Project Coordinators
From: Digital Workplace Team
Subject: Meeting-Notes Pilot

Next month, twelve project teams will test a tool that creates draft meeting notes. The pilot is intended to (1) _____ whether the tool can reduce routine administrative work without omitting important decisions. Team leaders must review every draft (2) _____ it is shared with participants. (3) _____ For that reason, confidential client names should not be entered during the trial. At the end of each week, participants will complete a short survey and provide (4) _____ on any corrections they made.`,
      questions: [
        {
          id: "P6-G36-Q1",
          prompt: "Choose the best word for blank (1).",
          choices: ["evaluate", "evaluation", "evaluated", "evaluator"],
          answer: 0,
          explanation: "is intended to 后接原形动词，evaluate 表示评估工具是否能达成目的。",
          translation: "此试行旨在评估该工具能否减少例行行政工作。"
        },
        {
          id: "P6-G36-Q2",
          prompt: "Choose the best word for blank (2).",
          choices: ["before", "during", "despite", "unless"],
          answer: 0,
          explanation: "草稿必须先经主管检查，之后才能分享；before 符合流程顺序。",
          translation: "每份草稿在分享给与会者前都必须由团队主管审阅。"
        },
        {
          id: "P6-G36-Q3",
          prompt: "Choose the best sentence for blank (3).",
          choices: [
            "The trial version stores its files on a temporary external server.",
            "Several teams moved their weekly meetings to Friday afternoon.",
            "The company cafeteria now accepts mobile payments.",
            "Printed agendas will remain available beside each conference room."
          ],
          answer: 0,
          explanation: "后句 For that reason 警告不可输入客户姓名，必须承接资料暂存于外部服务器的风险。",
          translation: "试用版本会将文件存储在临时的外部服务器上。"
        },
        {
          id: "P6-G36-Q4",
          prompt: "Choose the best word for blank (4).",
          choices: ["feedback", "permission", "attendance", "equipment"],
          answer: 0,
          explanation: "provide feedback on corrections 是自然搭配，表示针对修改内容提供回馈。",
          translation: "参与者每周将针对所做的修正提供回馈。"
        }
      ]
    },
    {
      groupId: "P6-G37",
      category: "循环包材回收通知",
      tags: ["part6", "sustainability", "logistics", "sentence-insertion", "v5-guide-set"],
      passage: `REUSABLE SHIPPING CONTAINER NOTICE

Beginning September 1, selected orders will arrive in reusable insulated containers. After unpacking an order, customers should remove the delivery label and place the empty container in the building lobby. Containers must be (1) _____ within seven days so that they can be cleaned and used again. (2) _____, a replacement fee may be added to the customer's next invoice. (3) _____ Customers can scan the code on the container to see the next scheduled collection time. Questions about a missed pickup should be reported (4) _____ through the support portal.`,
      questions: [
        {
          id: "P6-G37-Q1",
          prompt: "Choose the best word for blank (1).",
          choices: ["returned", "returning", "returns", "return"],
          answer: 0,
          explanation: "Containers 是被归还的物品，must be 后接过去分词 returned。",
          translation: "容器必须在七天内归还。"
        },
        {
          id: "P6-G37-Q2",
          prompt: "Choose the best word for blank (2).",
          choices: ["Otherwise", "Similarly", "Meanwhile", "For example"],
          answer: 0,
          explanation: "前句提出七天内归还的条件，后句说明不照做的结果，因此用 Otherwise。",
          translation: "否则，顾客下张发票可能会被加收替换费。"
        },
        {
          id: "P6-G37-Q3",
          prompt: "Choose the best sentence for blank (3).",
          choices: [
            "Pickup vehicles visit each participating building twice a week.",
            "Insulated bags are available in three additional colors.",
            "The accounting office closes at 4:30 on Fridays.",
            "Customers may include promotional samples in the containers."
          ],
          answer: 0,
          explanation: "后句提到查看 next scheduled collection time，前面必须先交代回收车定期到访。",
          translation: "回收车每周会到各参与大楼两次。"
        },
        {
          id: "P6-G37-Q4",
          prompt: "Choose the best word for blank (4).",
          choices: ["promptly", "prompt", "promptness", "prompted"],
          answer: 0,
          explanation: "空格修饰 reported，应使用副词 promptly。",
          translation: "未成功取件的问题应立即通过支援入口回报。"
        }
      ]
    },
    {
      groupId: "P6-G38",
      category: "客服时段调整",
      tags: ["part6", "customer-service", "staffing", "sentence-insertion", "v5-guide-set"],
      passage: `INTERNAL MEMORANDUM

Call volume has increased sharply between 7:00 and 9:00 A.M. since the company expanded same-day delivery. To serve customers more (1) _____, the support center will begin an early shift on Monday. The change is temporary (2) _____ management needs four weeks of call data before approving a permanent schedule. (3) _____ Employees assigned to the early shift will finish at 3:30 P.M. rather than 5:30 P.M. Anyone who cannot work the revised hours should (4) _____ a scheduling request by Wednesday.`,
      questions: [
        {
          id: "P6-G38-Q1",
          prompt: "Choose the best word for blank (1).",
          choices: ["consistently", "consistent", "consistency", "consist"],
          answer: 0,
          explanation: "修饰动词 serve 应使用副词 consistently，表示稳定一致地提供服务。",
          translation: "为了更稳定地服务顾客，客服中心将新增早班。"
        },
        {
          id: "P6-G38-Q2",
          prompt: "Choose the best word for blank (2).",
          choices: ["because", "although", "unless", "whereas"],
          answer: 0,
          explanation: "后半句说明调整暂时性的原因，因此选 because。",
          translation: "这项变动是暂时的，因为管理层需要四周的通话资料。"
        },
        {
          id: "P6-G38-Q3",
          prompt: "Choose the best sentence for blank (3).",
          choices: [
            "Supervisors will rotate the assignment so that no employee works every early shift.",
            "The delivery fleet recently added two electric vans.",
            "Customer invoices are printed at a separate facility.",
            "The annual picnic has been postponed because of rain."
          ],
          answer: 0,
          explanation: "前后都在说明早班安排；A 交代轮替方式，并自然衔接早班员工的下班时间。",
          translation: "主管将轮替安排，因此不会有员工必须负责每一个早班。"
        },
        {
          id: "P6-G38-Q4",
          prompt: "Choose the best word for blank (4).",
          choices: ["submit", "submitted", "submission", "submitting"],
          answer: 0,
          explanation: "should 后接原形动词 submit；submit a request 是固定搭配。",
          translation: "无法配合新时段者应在星期三前提出排班申请。"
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
        tags: ["part6", "human-reviewed", ...group.tags],
        ...provenance,
        sourceNote
      });
    });
  });

  const readingGroups = [
    {
      groupId: "P7-R108",
      category: "双篇阅读・智慧门禁",
      literacySkill: "流程与例外",
      tags: ["part7", "double-passage", "technology", "policy", "v5-guide-set"],
      passage: `DOCUMENT 1 - SMART ACCESS PILOT

From August 5 through August 30, employees on floors 8-12 may use a mobile access pass instead of a plastic badge. To join the pilot, install the SecureEntry app and complete identity verification before August 2. The mobile pass works at office entrances and shared meeting rooms, but it cannot be used for the parking garage. Participants should keep their plastic badge during the pilot. A help desk will operate in the main lobby from 8:00 to 10:00 A.M. on August 5 and 6.

DOCUMENT 2 - MESSAGE

From: Priya
To: Facilities Support
Date: August 7

The mobile pass opens the tenth-floor office door, but the reader outside Conference Room 10B displays "pass not recognized." I have a client presentation there at 11:00 tomorrow. I will be working from home this afternoon, so I cannot visit the lobby help desk today. Is there another way to have the room access checked?`,
      questions: [
        {
          id: "P7-R108-Q1",
          prompt: "What are pilot participants advised to keep?",
          choices: ["Their plastic badge", "A printed identity form", "A parking receipt", "A meeting-room key"],
          answer: 0,
          explanation: "公告明确要求参与者在试行期间保留塑胶识别证。",
          translation: "试行参与者被建议保留什么？",
          evidence: "Participants should keep their plastic badge during the pilot.",
          evidenceLocation: "文件 1 第四句",
          answerAudit: "Their plastic badge",
          choiceNotes: ["正确，原文明确指出。", "没有要求列印表格。", "停车场不支援行动通行证。", "文章未提实体房间钥匙。"]
        },
        {
          id: "P7-R108-Q2",
          prompt: "Why does Priya contact Facilities Support?",
          choices: ["A meeting-room reader rejects her pass", "She cannot complete identity verification", "She lost her plastic badge", "The parking gate charged her twice"],
          answer: 0,
          explanation: "Priya 的通行证可开办公室门，但 Conference Room 10B 的读取器不接受。",
          translation: "Priya 为什么联络设施支援？",
          evidence: "the reader outside Conference Room 10B displays \"pass not recognized.\"",
          evidenceLocation: "文件 2 第一、二句",
          answerAudit: "A meeting-room reader rejects her pass",
          choiceNotes: ["正确，问题发生在会议室读取器。", "她已能开办公室门，表示已完成设置。", "未提遗失识别证。", "她没有谈到停车费。"]
        },
        {
          id: "P7-R108-Q3",
          prompt: "What is suggested about Priya?",
          choices: ["She works on an eligible floor", "She joined the pilot after August 30", "She needs garage access for a client", "She can visit the help desk this afternoon"],
          answer: 0,
          explanation: "行动通行证成功开启十楼办公室，而试行只开放 8-12 楼，据此可推知她在符合资格的楼层工作。",
          translation: "关于 Priya，可以推知什么？",
          evidence: "The mobile pass opens the tenth-floor office door",
          evidenceLocation: "文件 2 第一个子句，搭配文件 1 第一段",
          answerAudit: "She works on an eligible floor",
          choiceNotes: ["正确，十楼在 8-12 楼范围内。", "消息日期仍在试行期间。", "她要使用会议室，不是停车场。", "她明说下午无法到大厅。"]
        },
        {
          id: "P7-R108-Q4",
          prompt: "What will Priya most likely need before 11:00 tomorrow?",
          choices: ["An alternative support arrangement", "A replacement parking permit", "A new client presentation", "Approval to work on another floor"],
          answer: 0,
          explanation: "她无法到大厅服务台，且隔天 11 点前需要会议室权限，因此最可能需要其他支援方式。",
          translation: "Priya 在明天十一点前最可能需要什么？",
          evidence: "Is there another way to have the room access checked?",
          evidenceLocation: "文件 2 最后一句",
          answerAudit: "An alternative support arrangement",
          choiceNotes: ["正确，是跨文件整合后的下一步。", "问题不在停车场。", "简报已排定。", "问题是会议室权限，不是楼层工作核准。"]
        }
      ]
    },
    {
      groupId: "P7-R109",
      category: "三篇阅读・充电费报销",
      literacySkill: "计算与跨文件核对",
      tags: ["part7", "triple-passage", "reimbursement", "calculation", "data-literacy", "v5-guide-set"],
      passage: `DOCUMENT 1 - TRAVEL POLICY EXCERPT

Employees using a rental electric vehicle for approved business travel may claim public charging fees. Submit an itemized receipt showing the charging date, energy used, and total paid. Hotel parking fees are reimbursable, but valet service and idle-time penalties are not. Claims must be filed within ten business days after the trip ends.

DOCUMENT 2 - RECEIPT

GreenRoute Charging
Date: November 14
Energy: 32 kWh at $0.42 per kWh ........ $13.44
Idle-time fee .......................... $6.00
Tax ................................... $1.08
Total paid ............................ $20.52

DOCUMENT 3 - E-MAIL

From: Marcus Lee
To: Travel Accounting
Date: November 18

My client visit ended on November 15. I attached the GreenRoute receipt and a $24 self-parking receipt from my hotel. Please let me know if the charging receipt contains everything required. I have not included the $12 valet charge from the first evening.`,
      questions: [
        {
          id: "P7-R109-Q1",
          prompt: "Which charge on the GreenRoute receipt is not reimbursable?",
          choices: ["The idle-time fee", "The energy charge", "The tax", "The full charging session"],
          answer: 0,
          explanation: "政策明列 idle-time penalties 不予报销。",
          translation: "GreenRoute 收据上的哪一笔费用不可报销？",
          evidence: "valet service and idle-time penalties are not",
          evidenceLocation: "文件 1 第三句",
          answerAudit: "The idle-time fee",
          choiceNotes: ["正确，政策直接排除。", "核准出差的充电费可报销。", "未将充电税排除。", "只有闲置费被排除，不是整笔。"]
        },
        {
          id: "P7-R109-Q2",
          prompt: "How much in parking-related expenses did Marcus omit?",
          choices: ["$12", "$24", "$18", "$36"],
          answer: 0,
          explanation: "邮件明说未包含第一晚的 12 美元代客泊车费。",
          translation: "Marcus 省略了多少停车相关费用？",
          evidence: "I have not included the $12 valet charge",
          evidenceLocation: "文件 3 最后一句",
          answerAudit: "$12",
          choiceNotes: ["正确，是未申报的 valet charge。", "24 美元自助停车已附收据。", "混入了 idle-time fee。", "是两笔停车费相加。"]
        },
        {
          id: "P7-R109-Q3",
          prompt: "What required information appears on the charging receipt?",
          choices: ["The date, energy used, and total paid", "The rental agreement number", "The business purpose of the trip", "The vehicle's return location"],
          answer: 0,
          explanation: "收据同时列出 11 月 14 日、32 kWh 与总额 20.52 美元，符合政策三项要求。",
          translation: "充电收据包含哪些必要信息？",
          evidence: "Date: November 14\nEnergy: 32 kWh",
          evidenceLocation: "文件 2",
          answerAudit: "The date, energy used, and total paid",
          choiceNotes: ["正确，三项皆可在收据找到。", "政策未要求租车合约号码。", "收据本身未列出差目的。", "政策未要求还车地点。"]
        },
        {
          id: "P7-R109-Q4",
          prompt: "By when should Marcus file the claim?",
          choices: ["Within ten business days after November 15", "Before the charging date", "Exactly on November 18", "Within ten calendar days after November 14"],
          answer: 0,
          explanation: "出差于 11 月 15 日结束，政策要求在行程结束后十个工作天内申报。",
          translation: "Marcus 最晚应在何时前提出申请？",
          evidence: "Claims must be filed within ten business days after the trip ends.",
          evidenceLocation: "文件 1 最后一句，搭配文件 3 第二句",
          answerAudit: "Within ten business days after November 15",
          choiceNotes: ["正确，起算点是出差结束日。", "不可能在费用发生前。", "11 月 18 日是寄信日，不是唯一截止日。", "政策是工作天，且由旅程结束日起算。"]
        }
      ]
    },
    {
      groupId: "P7-R110",
      category: "双篇阅读・翻译工具试办",
      literacySkill: "数据与决策",
      tags: ["part7", "double-passage", "technology", "table", "inference", "data-literacy", "v5-guide-set"],
      passage: `DOCUMENT 1 - PILOT RESULTS

Department | Documents tested | Accepted without revision | Average minutes saved per document
Sales | 40 | 26 | 8
Legal | 25 | 8 | 4
Customer Support | 60 | 45 | 11
Product | 35 | 21 | 7

Note: A document was "accepted without revision" only when a bilingual reviewer made no wording changes.

DOCUMENT 2 - MESSAGE CHAIN

09:10 - Hana: The translation pilot ends Friday. Which team should receive the first ten full licenses?
09:14 - Omar: Customer Support had the strongest acceptance rate and saved the most time per document.
09:18 - Hana: Agreed. Legal should continue with reviewer-only access because contract wording still required frequent changes.
09:22 - Omar: I will ask IT to activate the ten licenses on Monday and schedule a two-week follow-up review.`,
      questions: [
        {
          id: "P7-R110-Q1",
          prompt: "Which department tested the most documents?",
          choices: ["Customer Support", "Sales", "Product", "Legal"],
          answer: 0,
          explanation: "Customer Support 测试 60 份，高于其他部门。",
          translation: "哪个部门测试最多文件？",
          evidence: "Customer Support | 60 | 45 | 11",
          evidenceLocation: "文件 1 Customer Support 列",
          answerAudit: "Customer Support",
          choiceNotes: ["正确，共 60 份。", "Sales 为 40 份。", "Product 为 35 份。", "Legal 为 25 份。"]
        },
        {
          id: "P7-R110-Q2",
          prompt: "What percentage of Customer Support documents were accepted without revision?",
          choices: ["75%", "60%", "45%", "80%"],
          answer: 0,
          explanation: "45 ÷ 60 = 0.75，因此接受率为 75%。",
          translation: "客服部门文件未经修改即接受的比例是多少？",
          evidence: "Customer Support | 60 | 45 | 11",
          evidenceLocation: "文件 1 Customer Support 列",
          answerAudit: "75%",
          choiceNotes: ["正确，45 除以 60。", "把文件数误当百分比。", "只取 accepted 数字。", "不是表中数据的正确比率。"]
        },
        {
          id: "P7-R110-Q3",
          prompt: "Why will Legal receive reviewer-only access?",
          choices: ["Its documents often needed wording changes", "It tested more documents than Support", "It saved eleven minutes per document", "It requested fewer than ten licenses"],
          answer: 0,
          explanation: "消息说合约措辞仍经常需要修改，且表格显示免修改接受率最低。",
          translation: "法务部为何只获得审阅者权限？",
          evidence: "contract wording still required frequent changes",
          evidenceLocation: "文件 2 09:18",
          answerAudit: "Its documents often needed wording changes",
          choiceNotes: ["正确，消息直接说明。", "Legal 测试数最少。", "11 分钟是客服部门。", "未提 Legal 申请数量。"]
        },
        {
          id: "P7-R110-Q4",
          prompt: "What will most likely happen on Monday?",
          choices: ["Customer Support licenses will be activated", "The pilot results will be deleted", "Legal will receive ten full licenses", "All reviewers will stop checking translations"],
          answer: 0,
          explanation: "双方同意先把十套完整授权给客服，Omar 表示周一请 IT 启用。",
          translation: "星期一最可能发生什么？",
          evidence: "activate the ten licenses on Monday",
          evidenceLocation: "文件 2 09:22，搭配 09:14-09:18",
          answerAudit: "Customer Support licenses will be activated",
          choiceNotes: ["正确，跨消息整合可得。", "未提删除结果。", "Legal 仅保留 reviewer-only。", "仍会进行两周后检讨。"]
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
