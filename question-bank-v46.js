(() => {
  const provenance = {
    sourceType: "original",
    sourceLabel: "本站原创模拟",
    sourceProvider: "TOEIC Question Ocean",
    sourceDetail: "依 TOEIC 公开题型结构自行撰写，未复制外部付费或未授权题目。"
  };
  const sourceNote = "Original v4.6 Part 7 document-literacy items. Every answer, evidence span, and distractor was manually checked.";

  const correctedGroups = [
    {
      ids: ["P7-R35-Q5", "P7-R35-Q6"],
      groupId: "P7-R93",
      category: "单篇阅读・场地进场规则",
      literacySkill: "时间条件",
      passage: `RIVERFRONT EXHIBITION CENTER
DELIVERY ACCESS NOTICE

Delivery vehicles may enter Gate 4 only during their reserved thirty-minute time slot. Drivers must first check in at the access desk, which opens at 8:15 A.M., and show both a photo ID and the delivery reference number. Vehicles arriving more than fifteen minutes after their reserved time may be directed to the public waiting area. Safety vests are required inside the loading bay.`,
      questions: [
        {
          prompt: "What must drivers do before entering the loading bay?",
          choices: ["Check in at the access desk", "Pay a parking charge", "Call the exhibition organizer", "Unload in the public waiting area"],
          answer: 0,
          explanation: "公告明确要求司机先到 access desk 报到，再进入装卸区。",
          translation: "司机进入装卸区前必须做什么？",
          evidence: "Drivers must first check in at the access desk",
          evidenceLocation: "进场公告第二句",
          answerAudit: "Check in at the access desk",
          choiceNotes: ["正确，first 表示必要的前置步骤。", "公告未提停车费。", "不需要先致电主办人。", "waiting area 只给严重迟到的车辆。"]
        },
        {
          prompt: "A driver has an 8:30 A.M. reservation. What is indicated about the driver's arrival at 8:20 A.M.?",
          choices: ["The driver can check in before the reserved time", "The driver must wait until the next day", "The driver is already considered late", "The driver may enter without identification"],
          answer: 0,
          explanation: "access desk 8:15 开门，8:20 已可报到，也早于 8:30 的预约时间。",
          translation: "预约 8:30 的司机若于 8:20 抵达，可推知什么？",
          evidence: "the access desk, which opens at 8:15 A.M.",
          evidenceLocation: "进场公告第二句",
          answerAudit: "The driver can check in before the reserved time",
          choiceNotes: ["正确，柜台已开放且尚未到预约时间。", "没有隔日限制。", "8:20 早于 8:30。", "仍须出示照片证件。"]
        }
      ]
    },
    {
      ids: ["P7-R36-Q5", "P7-R36-Q6"],
      groupId: "P7-R94",
      category: "单篇阅读・通勤票更新",
      literacySkill: "规则判读",
      passage: `METROLINK COMMUTER PASS UPDATE

Beginning September 1, the combined commuter pass will be accepted on city buses and regional trains. Current pass holders do not need a replacement card, but monthly passes must be renewed by August 28 to remain active on the first day of the new program. Airport express services and reserved-seat trains are not included. Employers enrolled in the transit-benefit program will receive updated payroll instructions separately.`,
      questions: [
        {
          prompt: "What are current pass holders advised to do?",
          choices: ["Renew by August 28", "Request a replacement card", "Reserve a seat on every train", "Contact their employer before each trip"],
          answer: 0,
          explanation: "现有持卡人不必换卡，但须在 8 月 28 日前续期。",
          translation: "现有通勤票持有人被建议做什么？",
          evidence: "monthly passes must be renewed by August 28",
          evidenceLocation: "更新公告第二句",
          answerAudit: "Renew by August 28",
          choiceNotes: ["正确，这是保持 9 月 1 日有效的期限。", "公告明说不必换卡。", "划位列车不包含在方案内。", "雇主只会另收薪资作业说明。"]
        },
        {
          prompt: "Which service is NOT covered by the combined pass?",
          choices: ["The airport express", "A city bus", "A regional train", "A regular local route"],
          answer: 0,
          explanation: "公告列明 airport express services 不适用合并通勤票。",
          translation: "哪一项服务不包含在合并通勤票内？",
          evidence: "Airport express services and reserved-seat trains are not included.",
          evidenceLocation: "更新公告第三句",
          answerAudit: "The airport express",
          choiceNotes: ["正确，明列排除。", "city buses 可使用。", "regional trains 可使用。", "一般市区路线属公车服务。"]
        }
      ]
    },
    {
      ids: ["P7-R43-Q6", "P7-R43-Q7"],
      groupId: "P7-R95",
      category: "单篇阅读・维修估价",
      literacySkill: "费用条件",
      passage: `NORTHLINE EQUIPMENT REPAIR
ESTIMATE #Q-184

Inspection fee: $45
Replacement sensor: $120
Labor: $80

If the repair is approved within seven calendar days, the inspection fee will be credited toward the final bill. The sensor is not currently in stock and is expected to arrive within three business days. Work will begin after both approval and part delivery are confirmed.`,
      questions: [
        {
          prompt: "Under what condition will the customer receive a $45 credit?",
          choices: ["The repair is approved within seven days", "The sensor arrives late", "Labor takes more than three days", "The estimate is paid in cash"],
          answer: 0,
          explanation: "七个日历日内核准维修，45 美元检查费才会折抵最终账单。",
          translation: "顾客在什么条件下可获得 45 美元折抵？",
          evidence: "If the repair is approved within seven calendar days, the inspection fee will be credited",
          evidenceLocation: "估价单费用表后第一句",
          answerAudit: "The repair is approved within seven days",
          choiceNotes: ["正确，是折抵的明确条件。", "零件到货时间不影响折抵。", "没有工时折抵规则。", "付款方式未被提及。"]
        },
        {
          prompt: "Why will the repair not begin immediately?",
          choices: ["A required part is unavailable", "The inspection has been canceled", "The customer rejected the estimate", "The labor charge has not been calculated"],
          answer: 0,
          explanation: "替换感应器目前缺货，须等待到货并取得核准后才能施工。",
          translation: "为什么维修不会立刻开始？",
          evidence: "The sensor is not currently in stock",
          evidenceLocation: "估价单倒数第二句",
          answerAudit: "A required part is unavailable",
          choiceNotes: ["正确，感应器缺货。", "检查费已列入估价。", "尚待核准，不等于已拒绝。", "人工费已列为 80 美元。"]
        }
      ]
    },
    {
      ids: ["P7-R46-Q5", "P7-R46-Q6"],
      groupId: "P7-R96",
      category: "单篇阅读・培训先修",
      literacySkill: "流程排序",
      passage: `DATA REPORTING WORKSHOPS

Foundation Dashboard Skills
Tuesday, 9:00 A.M.-11:00 A.M.

Advanced Forecast Design
Tuesday, 1:30 P.M.-4:00 P.M.

Employees may register for either workshop, but Advanced Forecast Design requires completion of the foundation workshop or equivalent training. Participants should bring a company laptop with the current analytics software installed. Registration closes at noon on Monday.`,
      questions: [
        {
          prompt: "Who may register for the afternoon workshop?",
          choices: ["An employee with equivalent prior training", "Any visitor with a personal tablet", "Only employees who attend on Monday", "A participant without analytics software"],
          answer: 0,
          explanation: "进阶课要求完成基础课或具备同等训练，因此有同等背景的员工符合资格。",
          translation: "谁可以报名下午的工作坊？",
          evidence: "requires completion of the foundation workshop or equivalent training",
          evidenceLocation: "课程表后第一句",
          answerAudit: "An employee with equivalent prior training",
          choiceNotes: ["正确，符合 equivalent training 条件。", "课程对象为员工且需公司笔电。", "星期一只是截止日。", "参加者须安装分析软件。"]
        },
        {
          prompt: "What should participants do before attending?",
          choices: ["Install the current analytics software", "Submit a forecast by Tuesday morning", "Borrow a laptop from the instructor", "Complete registration on Tuesday afternoon"],
          answer: 0,
          explanation: "参加者必须携带已安装最新版分析软件的公司笔电。",
          translation: "参加者在出席前应做什么？",
          evidence: "bring a company laptop with the current analytics software installed",
          evidenceLocation: "课程表后第二句",
          answerAudit: "Install the current analytics software",
          choiceNotes: ["正确，installed 是明确准备要求。", "没有预交预测报告。", "需自行带公司笔电。", "报名星期一中午截止。"]
        }
      ]
    },
    {
      ids: ["P7-R48-Q6", "P7-R48-Q7"],
      groupId: "P7-R97",
      category: "单篇阅读・企业退货",
      literacySkill: "例外条款",
      passage: `BRIGHTDESK BUSINESS RETURNS

Unopened standard products may be returned within fourteen days of delivery. Before shipping a return, customers must request a return authorization number through the business portal. Custom-printed products and assembled furniture are not returnable unless they arrived damaged. Approved refunds are issued to the original payment method after warehouse inspection.`,
      questions: [
        {
          prompt: "Which item can normally be returned?",
          choices: ["An unopened standard product delivered ten days ago", "An undamaged custom-printed sign", "An assembled desk with no defect", "A standard product delivered one month ago"],
          answer: 0,
          explanation: "未拆封的一般商品在送达十四天内可退货，十天前送达符合条件。",
          translation: "哪一项商品通常可以退货？",
          evidence: "Unopened standard products may be returned within fourteen days of delivery.",
          evidenceLocation: "退货政策第一句",
          answerAudit: "An unopened standard product delivered ten days ago",
          choiceNotes: ["正确，同时符合未拆封、一般商品与十四天期限。", "客制印刷品无损时不可退。", "已组装家具无损时不可退。", "一个月已超过期限。"]
        },
        {
          prompt: "What must a customer obtain before sending a return?",
          choices: ["A return authorization number", "A warehouse inspection report", "A new payment method", "An assembly certificate"],
          answer: 0,
          explanation: "寄回商品前须先通过企业入口网站取得退货授权号码。",
          translation: "顾客寄出退货商品前必须取得什么？",
          evidence: "customers must request a return authorization number",
          evidenceLocation: "退货政策第二句",
          answerAudit: "A return authorization number",
          choiceNotes: ["正确，是寄回前置程序。", "仓库检查在收到退货后进行。", "退款回原付款方式。", "政策未提组装证明。"]
        }
      ]
    }
  ];

  correctedGroups.forEach((group) => {
    group.ids.forEach((id, index) => {
      const question = window.BUILTIN_BANK.find((entry) => entry.id === id);
      if (!question) return;
      Object.assign(question, group.questions[index], {
        part: "7",
        difficulty: "800",
        category: group.category,
        passage: group.passage,
        audioText: "",
        groupId: group.groupId,
        literacySkill: group.literacySkill,
        formatType: "part7-reading-comprehension",
        structureCorrected: true,
        tags: ["part7", "single-passage", "literacy-core", "human-reviewed", "group-size-corrected"],
        ...provenance,
        sourceNote
      });
    });
  });

  const readingGroups = [
    {
      groupId: "P7-R98",
      category: "双篇阅读・铁路时刻",
      literacySkill: "时刻表推论",
      tags: ["double-passage", "timetable", "data-literacy"],
      passage: `DOCUMENT 1 - WEEKDAY TRAINS: EASTPORT TO GLENDALE

Train E12 | Departs 7:10 | Arrives 8:05 | Express | Platform 3
Train L18 | Departs 7:35 | Arrives 8:50 | Local | Platform 1
Train E20 | Departs 8:15 | Arrives 9:10 | Express | Platform 3

DOCUMENT 2 - MESSAGE

From: Dana Hart
To: Workshop Team
Time: 6:45 A.M.

I originally booked Train L18, but workshop check-in closes at 8:40. I have changed to the earlier express and will meet the venue assistant near the Glendale ticket gates. Please keep my 9:00 presentation slot.`,
      questions: [
        {
          id: "P7-R98-Q1",
          prompt: "Why did Ms. Hart change trains?",
          choices: ["Her original train would arrive after check-in closes", "Her presentation was moved to another day", "The local train no longer stops at Glendale", "The venue assistant requested a later arrival"],
          answer: 0,
          explanation: "L18 于 8:50 抵达，但报到 8:40 截止，因此必须改搭早班车。",
          translation: "Hart 女士为什么改搭其他列车？",
          evidence: "I originally booked Train L18, but workshop check-in closes at 8:40.",
          evidenceLocation: "文件 1 的 L18 列与文件 2 第一段",
          answerAudit: "Her original train would arrive after check-in closes",
          choiceNotes: ["正确，需跨文件比较 8:50 与 8:40。", "简报仍为 9:00。", "L18 仍抵达 Glendale。", "她改搭较早而非较晚的车。"]
        },
        {
          id: "P7-R98-Q2",
          prompt: "Which train will Ms. Hart most likely take?",
          choices: ["E12", "L18", "E20", "No listed train"],
          answer: 0,
          explanation: "她改搭 earlier express；表中只有 E12 是比 L18 更早的快车。",
          translation: "Hart 女士最可能搭哪班车？",
          evidence: "I have changed to the earlier express",
          evidenceLocation: "文件 2 第一段，对照文件 1",
          answerAudit: "E12",
          choiceNotes: ["正确，7:10 出发且为 Express。", "这是原本会迟到的车。", "E20 比 L18 更晚。", "时刻表已有符合条件的 E12。"]
        },
        {
          id: "P7-R98-Q3",
          prompt: "Where should the venue assistant meet Ms. Hart?",
          choices: ["Near the Glendale ticket gates", "On Platform 1 at Eastport", "At the workshop check-in desk", "Inside Train E20"],
          answer: 0,
          explanation: "消息直接指定在 Glendale ticket gates 附近会合。",
          translation: "场地方助理应在哪里与 Hart 女士会合？",
          evidence: "will meet the venue assistant near the Glendale ticket gates",
          evidenceLocation: "文件 2 第二句",
          answerAudit: "Near the Glendale ticket gates",
          choiceNotes: ["正确，消息明示。", "Platform 1 是 L18 的出发月台。", "她会先在车站会合。", "她搭乘的是 E12。"]
        },
        {
          id: "P7-R98-Q4",
          prompt: "From which platform will Ms. Hart's train depart?",
          choices: ["Platform 3", "Platform 1", "Platform 2", "The platform is not listed"],
          answer: 0,
          explanation: "确定她搭 E12 后，从时刻表可知出发月台是 3。",
          translation: "Hart 女士的列车从哪个月台出发？",
          evidence: "Train E12 | Departs 7:10 | Arrives 8:05 | Express | Platform 3",
          evidenceLocation: "文件 1 第一列",
          answerAudit: "Platform 3",
          choiceNotes: ["正确，E12 的月台。", "Platform 1 属于 L18。", "表中无 Platform 2。", "时刻表明确列出。"]
        }
      ]
    },
    {
      groupId: "P7-R99",
      category: "三篇阅读・服务账单",
      literacySkill: "账单计算",
      tags: ["triple-passage", "invoice", "calculation", "data-literacy"],
      passage: `DOCUMENT 1 - INVOICE #C-771

Monthly platform plan: $240
Four additional user seats: $60
Priority support: $40
Service subtotal: $340
Reliability credit: -$34
Amount due: $306

DOCUMENT 2 - RELIABILITY POLICY

When a single verified outage exceeds two continuous hours, customers receive a credit equal to 10 percent of that month's service subtotal. Credits appear automatically on the next invoice.

DOCUMENT 3 - E-MAIL

From: Accounts Team
To: Morgan Lee

The monitoring report confirms that your workspace was unavailable for two hours and eighteen minutes on May 6. No action is required to receive the applicable credit. Please contact us only if the amount does not appear on invoice #C-771.`,
      questions: [
        {
          id: "P7-R99-Q1",
          prompt: "Why was a $34 credit applied?",
          choices: ["A verified outage lasted more than two hours", "Four user seats were removed", "Priority support was canceled", "The invoice was paid early"],
          answer: 0,
          explanation: "停机 2 小时 18 分，超过政策门槛；340 美元的 10% 正好是 34 美元。",
          translation: "为什么账单套用了 34 美元折抵？",
          evidence: "The monitoring report confirms that your workspace was unavailable for two hours and eighteen minutes on May 6.",
          evidenceLocation: "文件 2 与文件 3",
          answerAudit: "A verified outage lasted more than two hours",
          choiceNotes: ["正确，时间与折抵比例都吻合。", "账单是增加四席。", "priority support 仍收 40 美元。", "政策与提早付款无关。"]
        },
        {
          id: "P7-R99-Q2",
          prompt: "How much did the four additional seats cost per seat?",
          choices: ["$15", "$10", "$34", "$60"],
          answer: 0,
          explanation: "四个席位共 60 美元，60 ÷ 4 = 15。",
          translation: "四个额外使用席位每席多少钱？",
          evidence: "Four additional user seats: $60",
          evidenceLocation: "文件 1 第二列",
          answerAudit: "$15",
          choiceNotes: ["正确，60 除以 4。", "不是账单列出的单价。", "34 是服务折抵。", "60 是四席总价。"]
        },
        {
          id: "P7-R99-Q3",
          prompt: "What should Mr. Lee do to receive the credit?",
          choices: ["Nothing", "Submit an outage report", "Cancel priority support", "Pay a separate processing fee"],
          answer: 0,
          explanation: "信中明说 No action is required，折抵会自动出现在账单。",
          translation: "Lee 先生要如何取得折抵？",
          evidence: "No action is required to receive the applicable credit.",
          evidenceLocation: "文件 3 第二句",
          answerAudit: "Nothing",
          choiceNotes: ["正确，系统自动套用。", "监控报告已确认事故。", "与支援方案无关。", "没有处理费。"]
        },
        {
          id: "P7-R99-Q4",
          prompt: "What was the amount due before the reliability credit?",
          choices: ["$340", "$306", "$300", "$374"],
          answer: 0,
          explanation: "折抵前金额就是 service subtotal 340 美元。",
          translation: "可靠度折抵前的应付金额是多少？",
          evidence: "Service subtotal: $340",
          evidenceLocation: "文件 1 费用摘要",
          answerAudit: "$340",
          choiceNotes: ["正确，是折抵前小计。", "306 是折抵后应付额。", "只含平台与席位。", "是把折抵误加回两次的陷阱。"]
        }
      ]
    },
    {
      groupId: "P7-R100",
      category: "双篇阅读・服务图表",
      literacySkill: "趋势与异常",
      tags: ["double-passage", "chart", "trend", "data-literacy"],
      passage: `DOCUMENT 1 - 2026 CUSTOMER SUPPORT REPORT

Quarter | Requests | Self-service resolution | Average first response
Q1 | 1,200 | 82% | 5.8 hours
Q2 | 1,400 | 85% | 5.1 hours
Q3 | 1,650 | 88% | 4.6 hours
Q4 | 1,800 | 90% | 4.9 hours

DOCUMENT 2 - MANAGER'S NOTE

The holiday product launch caused the expected rise in fourth-quarter requests. Although the knowledge center handled a record share of cases, first-response time increased slightly for requests that still reached an agent. Next quarter, we will revise the launch guides and schedule two additional agents during release weeks.`,
      questions: [
        {
          id: "P7-R100-Q1",
          prompt: "What trend continued throughout all four quarters?",
          choices: ["The self-service resolution rate increased", "The number of requests decreased", "First-response time fell every quarter", "The support team added two agents each quarter"],
          answer: 0,
          explanation: "自助解决率由 82%、85%、88% 到 90%，每季持续上升。",
          translation: "哪一项趋势贯穿四个季度？",
          evidence: `Q1 | 1,200 | 82% | 5.8 hours
Q2 | 1,400 | 85% | 5.1 hours
Q3 | 1,650 | 88% | 4.6 hours
Q4 | 1,800 | 90% | 4.9 hours`,
          evidenceLocation: "文件 1 自助解决率栏",
          answerAudit: "The self-service resolution rate increased",
          choiceNotes: ["正确，每季上升。", "requests 每季增加。", "Q4 回应时间由 4.6 升到 4.9。", "增派两人是下一季计划。"]
        },
        {
          id: "P7-R100-Q2",
          prompt: "What was unusual about Q4 compared with Q3?",
          choices: ["Average first response became slower", "Fewer requests were received", "Self-service resolution declined", "The product launch was canceled"],
          answer: 0,
          explanation: "Q4 首次回应时间 4.9 小时，高于 Q3 的 4.6 小时，表示稍微变慢。",
          translation: "与 Q3 相比，Q4 有什么异常？",
          evidence: "Q4 | 1,800 | 90% | 4.9 hours",
          evidenceLocation: "文件 1 最后两列",
          answerAudit: "Average first response became slower",
          choiceNotes: ["正确，数值增加代表等待更久。", "requests 从 1,650 增至 1,800。", "自助率从 88% 升至 90%。", "备注说产品已推出。"]
        },
        {
          id: "P7-R100-Q3",
          prompt: "What most likely contributed to the Q4 response-time change?",
          choices: ["More launch-related requests reached agents", "The knowledge center was unavailable", "Two agents left during Q3", "Customers stopped using self-service tools"],
          answer: 0,
          explanation: "节庆产品上市提高请求量，即使自助率最高，进入人工的案件仍造成回应稍慢。",
          translation: "什么最可能造成 Q4 回应时间的变化？",
          evidence: "The holiday product launch caused the expected rise in fourth-quarter requests.",
          evidenceLocation: "文件 2 第一、二句",
          answerAudit: "More launch-related requests reached agents",
          choiceNotes: ["正确，结合请求量与管理者说明。", "知识中心处理比例创新高。", "未提离职。", "自助使用率上升。"]
        },
        {
          id: "P7-R100-Q4",
          prompt: "What will the support team do during future release weeks?",
          choices: ["Assign two more agents", "Close the knowledge center", "Limit customer requests", "Stop publishing launch guides"],
          answer: 0,
          explanation: "管理者计划在 release weeks 安排两名额外客服人员。",
          translation: "支援团队未来在产品发布周会做什么？",
          evidence: "schedule two additional agents during release weeks",
          evidenceLocation: "文件 2 最后一句",
          answerAudit: "Assign two more agents",
          choiceNotes: ["正确，直接同义改写。", "反而要改善知识内容。", "没有要限制请求。", "将修订而非停止指南。"]
        }
      ]
    },
    {
      groupId: "P7-R101",
      category: "三篇阅读・库存订单",
      literacySkill: "跨文件核对",
      tags: ["triple-passage", "inventory", "order", "data-literacy"],
      passage: `DOCUMENT 1 - PRODUCT AVAILABILITY

Display Stand E: 12 in stock
Display Stand S: 5 in stock
Display Stand P: Out of stock; restock expected Friday

Substitutions require customer approval before shipment.

DOCUMENT 2 - PACKING SLIP #8842

Requested: 6 Display Stand S
Packed: 5 Display Stand S, 1 Display Stand E
Ship date: Thursday

DOCUMENT 3 - CUSTOMER E-MAIL

The shipment notice lists one Stand E, but I approved six Stand S units for the new branch. All six displays must match before installation on Monday. Please replace the substituted item and confirm whether the correct stand can arrive in time.`,
      questions: [
        {
          id: "P7-R101-Q1",
          prompt: "What problem does the customer mention?",
          choices: ["An unapproved substitute was packed", "The order contains only five items", "Installation was moved to Thursday", "All Stand S units are out of stock"],
          answer: 0,
          explanation: "装箱单把一个 S 型号换成 E，但政策要求出货前取得顾客同意。",
          translation: "顾客提到什么问题？",
          evidence: "The shipment notice lists one Stand E, but I approved six Stand S units for the new branch.",
          evidenceLocation: "文件 1 规则与文件 2",
          answerAudit: "An unapproved substitute was packed",
          choiceNotes: ["正确，跨文件可确认未经核准替换。", "总数仍是六件。", "星期一才安装。", "S 有五件库存。"]
        },
        {
          id: "P7-R101-Q2",
          prompt: "Why does the customer need six units of the same model?",
          choices: ["The displays must match", "Stand E cannot be assembled", "The branch opens on Thursday", "The order qualifies for a discount"],
          answer: 0,
          explanation: "顾客明说六个展示架在星期一安装前必须一致。",
          translation: "顾客为什么需要六个相同型号？",
          evidence: "All six displays must match before installation on Monday.",
          evidenceLocation: "文件 3 第二句",
          answerAudit: "The displays must match",
          choiceNotes: ["正确，直接明示。", "没有组装问题。", "星期四是出货日。", "未提折扣。"]
        },
        {
          id: "P7-R101-Q3",
          prompt: "Which company rule was not followed?",
          choices: ["Obtaining approval for a substitution", "Shipping only on Fridays", "Keeping twelve Stand E units", "Installing products before delivery"],
          answer: 0,
          explanation: "替代品须在出货前取得顾客同意，但信中显示顾客只核准六个 S。",
          translation: "公司没有遵守哪一项规则？",
          evidence: "Substitutions require customer approval before shipment.",
          evidenceLocation: "文件 1 最后一行",
          answerAudit: "Obtaining approval for a substitution",
          choiceNotes: ["正确，E 型替代未获准。", "没有只能周五出货的规则。", "这是库存数量不是规则。", "安装由顾客于周一进行。"]
        },
        {
          id: "P7-R101-Q4",
          prompt: "What will the supplier most likely need to confirm?",
          choices: ["Whether another Stand S can arrive by Monday", "Whether Stand P can be delivered Thursday", "Whether the customer wants fewer displays", "Whether installation can begin without any stands"],
          answer: 0,
          explanation: "顾客要求更换错误型号，并确认正确的 S 是否能在周一前到达。",
          translation: "供应商最可能需要确认什么？",
          evidence: "confirm whether the correct stand can arrive in time",
          evidenceLocation: "文件 3 最后一句",
          answerAudit: "Whether another Stand S can arrive by Monday",
          choiceNotes: ["正确，correct stand 指 S，期限来自 Monday installation。", "P 型与订单无关。", "顾客需要完整六个。", "顾客明确需要展示架。"]
        }
      ]
    },
    {
      groupId: "P7-R102",
      category: "双篇阅读・会议议程",
      literacySkill: "名额与时间",
      tags: ["double-passage", "schedule", "registration", "data-literacy"],
      passage: `DOCUMENT 1 - INNOVATION FORUM

9:00 | Opening remarks | Hall A | No registration
10:00 | Responsible Data Use | Room B | Capacity 80
10:00 | Customer Journey Lab | Room C | Capacity 45
11:30 | Automation Demonstration | Hall A | Advance registration required

Registration for individual sessions closes at 5:00 P.M. the previous day.

DOCUMENT 2 - MESSAGE

8:30 A.M. - Leo: My confirmation lists the Customer Journey Lab, but I also joined the waiting list for the automation demonstration.
8:32 A.M. - Mina: A place just opened in the demonstration. I transferred your registration and sent a new confirmation. Please arrive at Hall A ten minutes early because unclaimed seats will be released.`,
      questions: [
        {
          id: "P7-R102-Q1",
          prompt: "Which session was on Leo's original confirmation?",
          choices: ["Customer Journey Lab", "Responsible Data Use", "Automation Demonstration", "Opening remarks"],
          answer: 0,
          explanation: "Leo 的消息直接说原确认信列的是 Customer Journey Lab。",
          translation: "Leo 原本的确认信列出哪一场活动？",
          evidence: "My confirmation lists the Customer Journey Lab",
          evidenceLocation: "文件 2 Leo 的消息",
          answerAudit: "Customer Journey Lab",
          choiceNotes: ["正确，消息明示。", "同时段但不同教室。", "这是候补后转入的场次。", "开幕不需报名。"]
        },
        {
          id: "P7-R102-Q2",
          prompt: "What did Mina do for Leo?",
          choices: ["Moved him into the demonstration", "Registered him for two 10:00 sessions", "Changed the opening location", "Extended the registration deadline"],
          answer: 0,
          explanation: "有空位后，Mina 把 Leo 的报名转到 automation demonstration。",
          translation: "Mina 为 Leo 做了什么？",
          evidence: "I transferred your registration and sent a new confirmation.",
          evidenceLocation: "文件 2 Mina 的消息",
          answerAudit: "Moved him into the demonstration",
          choiceNotes: ["正确，transferred registration 的同义改写。", "她是转移而非保留两场。", "地点未变。", "截止时间未更改。"]
        },
        {
          id: "P7-R102-Q3",
          prompt: "At what time should Leo arrive at Hall A for the demonstration?",
          choices: ["11:20 A.M.", "11:30 A.M.", "10:50 A.M.", "8:20 A.M."],
          answer: 0,
          explanation: "示范 11:30 开始，要求提早十分钟，因此应于 11:20 抵达。",
          translation: "Leo 应于何时抵达 Hall A 参加示范？",
          evidence: "Please arrive at Hall A ten minutes early because unclaimed seats will be released.",
          evidenceLocation: "文件 1 议程与文件 2 最后一句",
          answerAudit: "11:20 A.M.",
          choiceNotes: ["正确，11:30 减 10 分钟。", "这是开始时间。", "与示范时间不符。", "是消息时间减十分钟的陷阱。"]
        },
        {
          id: "P7-R102-Q4",
          prompt: "Why should Leo arrive early?",
          choices: ["His seat could be given to someone else", "Hall A closes at 11:20", "He must pay at the entrance", "The demonstration begins before 11:30"],
          answer: 0,
          explanation: "未报到的座位会被释出，因此 Leo 应提早抵达。",
          translation: "Leo 为什么要提早抵达？",
          evidence: "unclaimed seats will be released",
          evidenceLocation: "文件 2 最后一句",
          answerAudit: "His seat could be given to someone else",
          choiceNotes: ["正确，released 表示会让给其他人。", "未提场地关闭。", "未提费用。", "议程仍是 11:30 开始。"]
        }
      ]
    },
    {
      groupId: "P7-R103",
      category: "三篇阅读・差旅报支",
      literacySkill: "政策与金额",
      tags: ["triple-passage", "expense", "policy", "calculation", "data-literacy"],
      passage: `DOCUMENT 1 - TRAVEL EXPENSE POLICY

Meals are reimbursed up to $45 per traveler per day. Airport-to-hotel taxi fares are eligible when accompanied by a receipt. Software subscriptions must be charged to the employee's project budget rather than the travel account.

DOCUMENT 2 - CLAIM #T-206

Dinner: $52
Airport-to-hotel taxi: $38 | Receipt attached
One-month transcription subscription: $29
Claim total: $119

DOCUMENT 3 - MANAGER'S NOTE

Please reduce the dinner request to the daily limit and move the transcription charge to project A17. The taxi documentation is complete, so that item can remain on the travel claim.`,
      questions: [
        {
          id: "P7-R103-Q1",
          prompt: "How much of the dinner expense can be reimbursed?",
          choices: ["$45", "$52", "$38", "$7"],
          answer: 0,
          explanation: "餐费虽为 52 美元，但每日上限是 45 美元。",
          translation: "晚餐费可报支多少？",
          evidence: "Meals are reimbursed up to $45 per traveler per day.",
          evidenceLocation: "文件 1 第一条",
          answerAudit: "$45",
          choiceNotes: ["正确，受每日上限限制。", "52 是实际支出。", "38 是计程车费。", "7 是超额部分。"]
        },
        {
          id: "P7-R103-Q2",
          prompt: "Which item can remain on the travel claim without adjustment?",
          choices: ["The taxi fare", "The dinner expense", "The transcription subscription", "All three items"],
          answer: 0,
          explanation: "计程车有收据且符合机场到旅馆用途，管理者也确认资料完整。",
          translation: "哪一项可不调整而保留在差旅报支中？",
          evidence: "The taxi documentation is complete, so that item can remain",
          evidenceLocation: "文件 3 第二句",
          answerAudit: "The taxi fare",
          choiceNotes: ["正确，符合政策且文件齐全。", "晚餐须降至 45。", "订阅须移到专案预算。", "两项需调整。"]
        },
        {
          id: "P7-R103-Q3",
          prompt: "Where should the transcription subscription be charged?",
          choices: ["Project A17", "The travel account", "The taxi provider", "The meal allowance"],
          answer: 0,
          explanation: "政策要求软件订阅走专案预算，管理者指定移到 A17。",
          translation: "转录软件订阅应计入哪里？",
          evidence: "move the transcription charge to project A17",
          evidenceLocation: "文件 3 第一、二句",
          answerAudit: "Project A17",
          choiceNotes: ["正确，管理者明确指定。", "政策排除 travel account。", "与计程车供应商无关。", "不是餐费。"]
        },
        {
          id: "P7-R103-Q4",
          prompt: "What will be the revised travel-claim total?",
          choices: ["$83", "$90", "$112", "$74"],
          answer: 0,
          explanation: "保留餐费 45 与计程车 38，移除订阅 29，因此新总额为 83。",
          translation: "调整后的差旅报支总额是多少？",
          evidence: "Please reduce the dinner request to the daily limit and move the transcription charge to project A17.",
          evidenceLocation: "文件 1 至文件 3 综合计算",
          answerAudit: "$83",
          choiceNotes: ["正确，45 + 38。", "52 + 38，未套餐费上限。", "119 - 7，只调整餐费却未移除订阅。", "45 + 29，错误保留订阅而移除计程车。"]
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
