(() => {
  const records = [
    [
      "P7-R60-Q1",
      "Northgate Medical Supply seeks a Customer Training Specialist to teach clinic staff how to use our inventory software.",
      "Job Posting｜第 1 句",
      "目的意图",
      [
        "正解：职务核心是教诊所人员操作库存软件。",
        "每月两次是出差频率，不是配送医疗用品。",
        "pharmacy assistants 出现在 Amira 的旧工作坊经验中，不是此职务要聘用的人。",
        "职缺没有提到设计认证考试。"
      ]
    ],
    [
      "P7-R60-Q2",
      "Applicants should submit a resume and a sample training outline by September 8.",
      "Job Posting｜最后一句",
      "条件例外",
      [
        "正解：履历与训练大纲范例都是明列的申请文件。",
        "职缺没有要求只有两位诊所推荐人。",
        "Amira 的认证课程是个人行程，不是申请附件。",
        "医疗用品型录不是职缺要求的资料。"
      ]
    ],
    [
      "P7-R60-Q3",
      "I can travel regularly, but I would prefer to avoid overnight trips until November because I am completing a local certification program.",
      "E-mail｜最后一句",
      "条件例外",
      [
        "正解：完成本地认证课程使她在 11 月前想避免过夜出差。",
        "她目前就在向诊所接待员说明订购流程，并非不会解释。",
        "她附上去年设计的工作坊大纲，并非没有设计经验。",
        "她表示可以固定出差，只对过夜出差有暂时限制。"
      ]
    ],
    [
      "P7-R60-Q4",
      "In my current role, I create short videos that explain ordering procedures to clinic receptionists.",
      "E-mail｜第 2 句",
      "跨文件推论",
      [
        "正解：向诊所接待员解释订购流程，直接符合向非技术对象说明流程的要求。",
        "她明确想在 11 月前避免过夜出差，因此没有证明立即完全符合。",
        "文件没有任何医疗设备维修经验。",
        "职缺与信件都没有要求她聘任委员会。"
      ]
    ],
    [
      "P7-R61-Q1",
      "My AeroBrew stopped pumping water after eight months.",
      "Online Chat｜Customer 第 1 句",
      "目的意图",
      [
        "正解：顾客直接回报咖啡机停止抽水。",
        "顾客仍保有收据，并没有遗失。",
        "顾客说只在家中使用，并非商业用途。",
        "她提到依手册清洁，没有说手册遗失。"
      ]
    ],
    [
      "P7-R61-Q2",
      "Damage caused by improper cleaning, commercial use, or unauthorized repairs is not covered.",
      "Warranty Card｜第 2 句",
      "条件例外",
      [
        "正解：未授权维修造成的损坏被明确列为不保固。",
        "正常家用下的 pump failure 是保固涵盖项目。",
        "electrical defects 明列为保固项目。",
        "购买证明是申请服务所需资料，不是排除保固的原因。"
      ]
    ],
    [
      "P7-R61-Q3",
      "Vinegar cleaning is allowed if the instructions in the manual were followed.",
      "Online Chat｜Agent 第 1 句",
      "条件例外",
      [
        "正解：依手册操作的醋液清洁被允许，因此可继续申请。",
        "保固是一年，不是八个月。",
        "商业用途造成的损坏反而不保固。",
        "客服下一句要求序号照片，序号并非可选。"
      ]
    ],
    [
      "P7-R61-Q4",
      "Please send a photo of the serial number, and we can begin the service request.",
      "Online Chat｜Agent 最后一句",
      "流程顺序",
      [
        "正解：下一步是传送产品序号照片。",
        "顾客已说是家用，不需要商业用户名单。",
        "未授权维修可能影响保固，客服没有要求外部维修发票。",
        "清洁液收据不在申请资料要求中。"
      ]
    ],
    [
      "P7-R62-Q1",
      "9:30-10:15 Keynote: Designing Services for Older Customers",
      "Conference Agenda｜9:30 场次",
      "数据判读",
      [
        "正解：议程明列主题为为年长顾客设计服务。",
        "训练员工给清楚指示是 Breakout B。",
        "衡量顾客信任是 11:30 的 panel discussion。",
        "无障碍支付工具是 Breakout A。"
      ]
    ],
    [
      "P7-R62-Q2",
      "Owen: Breakout B seems more useful. It focuses on staff communication, and the keynote should cover the broader design issues anyway.",
      "Text Message｜Owen 回复",
      "跨文件推论",
      [
        "正解：Breakout B 的员工沟通重点正好对应 Rina 的问题。",
        "Breakout sessions 在 10:30，并不是 registration 前唯一场次。",
        "无障碍支付软件是 Breakout A，而且银行已经具备。",
        "Breakout B 没有取代 keynote；Owen 反而说 keynote 会处理更广的设计议题。"
      ]
    ],
    [
      "P7-R62-Q3",
      "Our bank already has accessible payment software, but our branch staff still struggle to explain digital services clearly.",
      "Text Message｜Rina 第 2 句",
      "条件例外",
      [
        "正解：银行已具备无障碍支付软件，因此较不需要 Accessible Payment Tools。",
        "员工说明数位服务仍有困难，所以这项训练正有需要。",
        "keynote 会谈较广泛的设计问题，没有证据显示不需要。",
        "文件没有说她不需要 panel discussion。"
      ]
    ],
    [
      "P7-R62-Q4",
      "11:30-12:15 Panel Discussion: Measuring Customer Trust",
      "Conference Agenda｜最后一列",
      "数据判读",
      [
        "正解：Panel Discussion 在 11:30 开始。",
        "9:00 是报到与咖啡时间。",
        "10:15 是 keynote 结束时间。",
        "10:30 是两个 breakout sessions 的开始时间。"
      ]
    ],
    [
      "P7-R63-Q1",
      "The subscription begins on July 1 and includes unlimited online training but does not include on-site workshops.",
      "Invoice Note｜第 2 句",
      "条件例外",
      [
        "正解：订阅明确包含不限次数的在线训练。",
        "同一句明确排除到场工作坊。",
        "文件没有硬体更换服务。",
        "文件没有三个月免费顾问服务。"
      ]
    ],
    [
      "P7-R63-Q2",
      "Please replace cost center 41-A with 47-C before we process payment.",
      "E-mail｜第 2 句",
      "流程顺序",
      [
        "正解：Keiko 要求把 cost center 从 41-A 改为 47-C。",
        "订阅开始日仍为 7 月 1 日。",
        "三个使用部门没有要求变更。",
        "付款期限仍为三十天。"
      ]
    ],
    [
      "P7-R63-Q3",
      "Also, our Customer Support team would like to schedule online training during the second week of July.",
      "E-mail｜第 3 句",
      "数据判读",
      [
        "正解：Customer Support 希望在 7 月第二周安排训练。",
        "订阅 7 月 1 日才开始，文件没有说要在此之前。",
        "三十天是付款期限，不是训练日期。",
        "文件没有提供订阅结束日期。"
      ]
    ],
    [
      "P7-R63-Q4",
      "Please replace cost center 41-A with 47-C before we process payment.",
      "E-mail｜第 2 句的 before 条件",
      "跨文件推论",
      [
        "正解：要先更正 cost center 才处理付款，表示付款尚未完成。",
        "信中只询问在线训练是否需预约，没有因无法训练而拒付。",
        "before we process payment 排除已付款后才更正。",
        "Invoice Note 明确说不含到场工作坊，没有额外工作坊费。"
      ]
    ],
    [
      "P7-R64-Q1",
      "The city of Brookmere has started a pilot program that allows residents to report damaged sidewalks through a mobile app.",
      "Article｜第 1 句",
      "目的意图",
      [
        "正解：App 让居民回报损坏的人行道。",
        "这是市府道路回报，不是公寓维修排程。",
        "文章没有工程费付款功能。",
        "试办计划由市府启动，不是让居民投票。"
      ]
    ],
    [
      "P7-R64-Q2",
      "City engineers review submissions every morning and assign repair crews based on safety risk rather than the order in which reports are received.",
      "Article｜第 3 句",
      "条件例外",
      [
        "正解：维修队依安全风险分派。",
        "原文明确说不是依回报顺序。",
        "公寓大小不是分派标准。",
        "居民会员资格没有出现在文件中。"
      ]
    ],
    [
      "P7-R64-Q3",
      "I understand emergencies come first, but the app should explain why some reviewed reports do not yet have repair dates.",
      "Resident Comment｜最后一句",
      "语气立场",
      [
        "正解：居民希望 App 解释为何已审查案件仍没有维修日期。",
        "他没有反对照片要求。",
        "他没有质疑 location marker 的准确度。",
        "他接受紧急案件优先，重点不是批评紧急反应速度。"
      ]
    ],
    [
      "P7-R64-Q4",
      "By Tuesday afternoon, the report was marked as reviewed, but the repair date was listed as \"pending.\"",
      "Resident Comment｜第 2 句",
      "跨文件推论",
      [
        "正解：案件已审查，但日期仍是 pending，表示尚未排定。",
        "App 接受并审查了回报，没有证据显示缺照片。",
        "日期 pending 不能推论它是最高风险案件。",
        "居民在 Monday evening 提交，Tuesday afternoon 是状态更新时间。"
      ]
    ],
    [
      "P7-R65-Q1",
      "All employees who handle customer records must complete the refresher this week.",
      "Memo｜第 1 句",
      "条件例外",
      [
        "正解：处理顾客记录的员工必须完成复训。",
        "协调员负责名单，但参训对象不限协调员。",
        "一月完成同课程者反而不必重上。",
        "Room 204 只是其中一个场次地点。"
      ]
    ],
    [
      "P7-R65-Q2",
      "Online attendance is available only for employees working remotely on the day of the session.",
      "Memo｜第 2 句",
      "条件例外",
      [
        "正解：当天远端工作的员工才可在线参加。",
        "个人偏好 Tuesday morning 不符合 only 的限制。",
        "Room 118 是实体场次，并非在线资格。",
        "是否错过一月稽核不是在线参加条件。"
      ]
    ],
    [
      "P7-R65-Q3",
      "Coordinators should send attendance lists by Friday afternoon.",
      "Memo｜第 3 句",
      "流程顺序",
      [
        "正解：星期五下午前要送出出席名单。",
        "顾客记录不应作为这项作业的附件。",
        "文件没有要求房间预约表。",
        "文件没有要求在线会议密码。"
      ]
    ],
    [
      "P7-R65-Q4",
      "Employees who completed the same refresher during the January audit do not need to attend again, but their names should still be included on the list with the note \"completed in January.\"",
      "Memo｜最后一句",
      "条件例外",
      [
        "正解：仍要列名，并注记 completed in January。",
        "他们不需要再参加，因此不必改成在线。",
        "原文要求保留名单记录，不是删除。",
        "原文没有指定他们参加 Wednesday 场次。"
      ]
    ],
    [
      "P7-R66-Q1",
      "The Harbor Museum will begin timed-entry reservations for weekend visitors on June 1.",
      "Notice｜第 1 句",
      "数据判读",
      [
        "正解：6 月 1 日开始周末访客的分时预约。",
        "校车时间由教育办公室审查，但不是所有学校的新制度。",
        "非会员没有免费入场信息。",
        "新制度针对周末，不是只限平日。"
      ]
    ],
    [
      "P7-R66-Q2",
      "Please explain that groups of fifteen or more should use the group request form instead.",
      "E-mail｜第 2 句",
      "条件例外",
      [
        "正解：十五人以上学校团体要改用 group request form。",
        "此团体流程取代一般 timed-entry 订票，不是以非会员身份预约。",
        "教育办公室会指定抵达时间，并非中午后任意入场。",
        "文件是在回答周六团体，没有禁止周六参观。"
      ]
    ],
    [
      "P7-R66-Q3",
      "The education office will assign arrival times after reviewing bus schedules.",
      "E-mail｜最后一句",
      "流程顺序",
      [
        "正解：教育办公室审查校车时程后分配抵达时间。",
        "老师提交需求，但不自行分配时间。",
        "会员办公室只与一般会员提早订票有关。",
        "周末散客不负责学校团体安排。"
      ]
    ],
    [
      "P7-R66-Q4",
      "Requests should include the school name, grade level, number of students, number of adults, and whether the group plans to attend a workshop.",
      "Form Instructions｜第 2 句",
      "条件例外",
      [
        "正解：是否参加 workshop 是表单明列栏位。",
        "不需要列出所有博物馆会员姓名。",
        "抵达时间由教育办公室之后分配，不是申请者先填精确时段。",
        "表单要求学生与成人人数，不是非会员清单。"
      ]
    ],
    [
      "P7-R67-Q1",
      "The NomaDesk Flex Chair includes adjustable armrests, a breathable back panel, and a five-year frame warranty.",
      "Product Page｜第 1 句",
      "目的意图",
      [
        "正解：adjustable armrests 是产品页明列功能。",
        "保固是五年 frame warranty，不是十年布料保固。",
        "产品页没有充电埠。",
        "组装不需工具，且没有要求专业安装。"
      ]
    ],
    [
      "P7-R67-Q2",
      "However, our office ordered twelve chairs in gray, and two arrived in blue.",
      "Customer Review｜第 2 句",
      "跨文件推论",
      [
        "正解：两张椅子送成蓝色，与订购的灰色不符。",
        "顾客说组装容易，且产品页说不需工具。",
        "十二张达十张门槛，符合免运。",
        "五年 frame warranty 没有过期信息。"
      ]
    ],
    [
      "P7-R67-Q3",
      "Customers should provide the order number and a photograph of the item received.",
      "Return Policy｜第 2 句",
      "条件例外",
      [
        "正解：颜色错误回报需要订单号码与收到商品的照片。",
        "维修发票与保固卡不是颜色错误所需资料。",
        "政策没有要求司机姓名。",
        "办公室员工清单与退换货无关。"
      ]
    ],
    [
      "P7-R67-Q4",
      "Replacement items are shipped without additional delivery charges once the error is confirmed.",
      "Return Policy｜最后一句",
      "条件例外",
      [
        "正解：错误确认后，替换品不收额外运费。",
        "十二张订单原本也达到免运门槛，不会因此加收替换运费。",
        "组装时间与替换运费无关。",
        "不需要再买十张椅子。"
      ]
    ],
    [
      "P7-R68-Q1",
      "The test is intended to reduce lines during the busiest lunch period.",
      "Internal Post｜最后一句",
      "目的意图",
      [
        "正解：预订系统试办目的是缩短午餐尖峰排队。",
        "调查只有 18% 认为菜色是主要问题，不是先扩充菜色。",
        "取餐时段仍为 noon 到 1 P.M.，不是关闭餐厅。",
        "系统通过公司 App 使用，不是取代 App。"
      ]
    ],
    [
      "P7-R68-Q2",
      "Employees may order meals through the company app before 10 A.M. and pick them up between noon and 1 P.M.",
      "Internal Post｜第 2 句",
      "流程顺序",
      [
        "正解：员工必须在上午 10 点前预订。",
        "中午到 1 点是取餐时间，不是下单时间。",
        "8 月 16 日是试办结束日，不是预订时间。",
        "预订并不限星期一。"
      ]
    ],
    [
      "P7-R68-Q3",
      "Please encourage your teams to use the pre-order feature, especially on Tuesdays and Thursdays.",
      "Manager Message｜第 1 句",
      "数据判读",
      [
        "正解：主管特别要求星期二、四提高参与。",
        "文件没有特别要求星期一、五。",
        "公司餐厅试办是工作日情境，没有周末重点。",
        "8 月 16 日后是否续办要看试办参与，并非每天都已确定。"
      ]
    ],
    [
      "P7-R68-Q4",
      "Employees who forget to pre-order may still buy lunch in person, but regular lines may remain long.",
      "Manager Message｜最后一句",
      "条件例外",
      [
        "正解：忘记预订仍可现场购买。",
        "文件没有禁止进入餐厅。",
        "不需要等到 8 月 16 日。",
        "是否收到问卷不是现场购买条件。"
      ]
    ],
    [
      "P7-R69-Q1",
      "Lumen Transit will add real-time crowding information to its train app next month.",
      "Press Release｜第 1 句",
      "目的意图",
      [
        "正解：新功能是即时车厢拥挤信息。",
        "文件没有行动票券退款功能。",
        "FAQ 明确说不辨识乘客姓名。",
        "Jordan 提到轮椅空间，但不是维修预约。"
      ]
    ],
    [
      "P7-R69-Q2",
      "No. The system estimates crowding levels and does not collect names, ticket numbers, or phone locations.",
      "FAQ｜回答",
      "条件例外",
      [
        "正解：FAQ 强调系统不辨识个别乘客，也不收集个人识别资料。",
        "原文明确说不收集 phone locations。",
        "ticket numbers 也不会被收集或显示。",
        "功能供乘客使用，没有只限轮椅用户。"
      ]
    ],
    [
      "P7-R69-Q3",
      "I use a wheelchair and usually board the first car because it has a wider space near the door. Will the new crowding feature show information for each car separately, or only for the whole train?",
      "Customer E-mail｜第 1–2 句",
      "跨文件推论",
      [
        "正解：Jordan 需要选择有较宽轮椅空间且不拥挤的车厢。",
        "他没有要维修 weight sensor。",
        "他没有遗失票号；FAQ 只是说系统不收集票号。",
        "寄件对象是 Lumen Transit Support，Jordan 是顾客。"
      ]
    ],
    [
      "P7-R69-Q4",
      "No. The system estimates crowding levels and does not collect names, ticket numbers, or phone locations.",
      "FAQ｜回答中的资料排除项目",
      "条件例外",
      [
        "正解：乘客手机位置明确不会被收集。",
        "Press Release 明确说使用 weight sensors。",
        "Press Release 明确说使用 recent boarding data。",
        "车厢拥挤程度是系统要产生的估计结果，不是被排除的信息。"
      ]
    ],
    [
      "P7-R70-Q1",
      "Volunteers will remove litter from sidewalks, plant flowers near storefronts, and report damaged street signs.",
      "Newsletter｜第 2 句",
      "目的意图",
      [
        "正解：回报损坏路牌是活动工作之一。",
        "活动与图书馆电脑维修无关。",
        "书店只是参与企业，没有送书到学校。",
        "文件说种花与捡垃圾，没有粉刷全部店面。"
      ]
    ],
    [
      "P7-R70-Q2",
      "Tools and gloves will be provided, but volunteers should bring refillable water bottles.",
      "Volunteer Sign-up Note｜第 1 句",
      "条件例外",
      [
        "正解：志工要自行带可重复装水的水瓶。",
        "工具和手套由主办单位提供。",
        "志工只需回报损坏路牌，不需自带维修工具。",
        "网站名单由主办单位刊登，不是志工携带的物品。"
      ]
    ],
    [
      "P7-R70-Q3",
      "The planting team will leave first because flowers must be placed before temperatures rise.\n\nE-mail\n\nTo: District Office\nFrom: May Chen, Owner of Chen Books\n\nI have two employees available for the clean-up event, and I can join after opening the store at 9 A.M.",
      "Sign-up Note 最后一句＋E-mail 第 1 句",
      "跨文件推论",
      [
        "正解：种植队先出发，而 May 要开店后、9 点才加入，因此可能错过。",
        "文件没有说花会晚送。",
        "图书馆后方 8:30 开始报到，没有中午开馆信息。",
        "活动邀请志工种花，没有只限 district staff。"
      ]
    ],
    [
      "P7-R70-Q4",
      "We would still like Chen Books to be included on the website if our three volunteers are accepted.",
      "E-mail｜最后一句",
      "目的意图",
      [
        "正解：May 希望 Chen Books 能列在商业区网站。",
        "她没有要求把报到地点移到书店。",
        "她询问是否仍可捡垃圾或回报路牌，不是要员工修完所有路牌。",
        "她没有要求活动延到中午。"
      ]
    ]
  ];

  const bankById = new Map(window.BUILTIN_BANK.map((question) => [question.id, question]));
  let applied = 0;
  records.forEach(([id, evidence, evidenceLocation, literacySkill, choiceNotes]) => {
    const question = bankById.get(id);
    if (!question) return;
    question.evidence = evidence;
    question.evidenceLocation = evidenceLocation;
    question.literacySkill = literacySkill;
    question.choiceNotes = choiceNotes;
    question.tags = [...new Set([...(question.tags || []), "literacy-core", "human-reviewed", "v3.1-annotated"])];
    question.annotationNote = "Human-reviewed against the exact existing passage for v3.1.0.";
    applied += 1;
  });

  window.TOEIC_V31_ANNOTATION_COUNT = applied;
})();
