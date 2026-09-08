(() => {
  const provenance = {
    sourceType: "original",
    sourceLabel: "本站原创模拟",
    sourceProvider: "TOEIC Question Ocean",
    sourceDetail: "依据 TOEIC Part 5 高频句型与商务情境自行撰写，未复制外部题干或选项。"
  };
  const sourceNote = "Original v5.1 Part 5 gap-filling set. Questions were manually reviewed for answer uniqueness, grammar focus, and TOEIC 600-800 difficulty.";

  const questions = [
    // Articles: a / an / the (15)
    {
      id: "P5-329", difficulty: "600", category: "冠词", grammarTopic: "articles", grammarSubtopic: "a-an-the",
      prompt: "The company hired _____ experienced consultant to review the contract.",
      choices: ["a", "an", "the", "some"], answer: 1,
      explanation: "experienced 以元音音素开头，单数可数名词 consultant 前使用 an。",
      translation: "公司聘请了一位经验丰富的顾问来审查合同。", tags: ["articles", "a-an"]
    },
    {
      id: "P5-330", difficulty: "600", category: "冠词", grammarTopic: "articles", grammarSubtopic: "a-an-the",
      prompt: "Please place the signed form in _____ envelope provided by Human Resources.",
      choices: ["a", "an", "the", "some"], answer: 2,
      explanation: "provided by Human Resources 限定了具体的信封，因此使用定冠词 the。",
      translation: "请将签署好的表格放入人力资源部提供的那个信封中。", tags: ["articles", "the-specific"]
    },
    {
      id: "P5-331", difficulty: "400", category: "冠词", grammarTopic: "articles", grammarSubtopic: "a-an-the",
      prompt: "We are looking for _____ candidate with logistics experience.",
      choices: ["a", "an", "the", "any"], answer: 0,
      explanation: "candidate 是单数可数名词，且此处表示任意一位符合条件的候选人，使用 a。",
      translation: "我们正在寻找一位有物流经验的候选人。", tags: ["articles", "a-an"]
    },
    {
      id: "P5-332", difficulty: "600", category: "冠词", grammarTopic: "articles", grammarSubtopic: "a-an-the",
      prompt: "_____ information on the revised schedule will be sent by e-mail.",
      choices: ["A", "An", "The", "Many"], answer: 2,
      explanation: "information 是不可数名词；on the revised schedule 指向特定信息，因此使用 The。",
      translation: "修订后日程的相关信息将通过电子邮件发送。", tags: ["articles", "the-specific", "uncountable"]
    },
    {
      id: "P5-333", difficulty: "600", category: "冠词", grammarTopic: "articles", grammarSubtopic: "a-an-the",
      prompt: "Our branch opened _____ office in Singapore last year.",
      choices: ["a", "an", "the", "one"], answer: 1,
      explanation: "office 以元音音素开头，且首次提到一个办公室，使用 an。",
      translation: "我们的分公司去年在新加坡开设了一个办公室。", tags: ["articles", "a-an"]
    },
    {
      id: "P5-334", difficulty: "400", category: "冠词", grammarTopic: "articles", grammarSubtopic: "a-an-the",
      prompt: "Please contact _____ receptionist at the front desk when you arrive.",
      choices: ["a", "an", "the", "some"], answer: 2,
      explanation: "at the front desk 指向接待台的特定接待员，因此使用 the。",
      translation: "到达后请联系前台的接待员。", tags: ["articles", "the-specific"]
    },
    {
      id: "P5-335", difficulty: "600", category: "冠词", grammarTopic: "articles", grammarSubtopic: "zero-article",
      prompt: "Ms. Ortiz was promoted to _____ director of operations.",
      choices: ["a", "an", "the", "—"], answer: 3,
      explanation: "在 promoted to 后表示担任职位时，director of operations 前通常不用冠词。",
      translation: "Ortiz 女士被提升为运营总监。", tags: ["articles", "zero-article", "job-title"]
    },
    {
      id: "P5-336", difficulty: "400", category: "冠词", grammarTopic: "articles", grammarSubtopic: "a-an-the",
      prompt: "The company ordered _____ new printer for the accounting department.",
      choices: ["a", "an", "the", "every"], answer: 0,
      explanation: "new 以辅音音素开头，printer 是首次提到的单数可数名词，因此使用 a。",
      translation: "公司为会计部门订购了一台新打印机。", tags: ["articles", "a-an"]
    },
    {
      id: "P5-337", difficulty: "600", category: "冠词", grammarTopic: "articles", grammarSubtopic: "a-an-the",
      prompt: "Employees must wear _____ identification badge in restricted areas.",
      choices: ["a", "an", "the", "some"], answer: 1,
      explanation: "identification 以元音音素开头，单数可数名词 badge 前使用 an。",
      translation: "员工在限制区域必须佩戴识别证。", tags: ["articles", "a-an"]
    },
    {
      id: "P5-338", difficulty: "600", category: "冠词", grammarTopic: "articles", grammarSubtopic: "a-an-the",
      prompt: "The meeting will be held in _____ conference room next to reception.",
      choices: ["a", "an", "the", "any"], answer: 2,
      explanation: "next to reception 指明了会议室的位置，表示特定会议室，使用 the。",
      translation: "会议将在接待处旁边的会议室举行。", tags: ["articles", "the-specific"]
    },
    {
      id: "P5-339", difficulty: "400", category: "冠词", grammarTopic: "articles", grammarSubtopic: "a-an-the",
      prompt: "We need to find _____ solution before Friday.",
      choices: ["a", "an", "the", "much"], answer: 0,
      explanation: "solution 是单数可数名词，此处表示需要找到一个解决方案，使用 a。",
      translation: "我们需要在星期五前找到一个解决方案。", tags: ["articles", "a-an"]
    },
    {
      id: "P5-340", difficulty: "600", category: "冠词", grammarTopic: "articles", grammarSubtopic: "the-specific",
      prompt: "_____ equipment in the laboratory is inspected monthly.",
      choices: ["A", "An", "The", "Several"], answer: 2,
      explanation: "in the laboratory 限定了实验室中的特定设备，equipment 前使用 The。",
      translation: "实验室里的设备每月接受检查。", tags: ["articles", "the-specific", "uncountable"]
    },
    {
      id: "P5-341", difficulty: "400", category: "冠词", grammarTopic: "articles", grammarSubtopic: "a-an-the",
      prompt: "He submitted _____ application for the internship.",
      choices: ["a", "an", "the", "those"], answer: 1,
      explanation: "application 以元音音素开头，且是首次提到的单数可数名词，使用 an。",
      translation: "他提交了一份实习申请。", tags: ["articles", "a-an"]
    },
    {
      id: "P5-342", difficulty: "600", category: "冠词", grammarTopic: "articles", grammarSubtopic: "a-an-the",
      prompt: "The CEO will give _____ keynote address at noon.",
      choices: ["a", "an", "the", "some"], answer: 0,
      explanation: "keynote 以辅音音素开头，keynote address 是首次提到的单数可数名词片语，使用 a。",
      translation: "首席执行官将在中午发表主题演讲。", tags: ["articles", "a-an"]
    },
    {
      id: "P5-343", difficulty: "600", category: "冠词", grammarTopic: "articles", grammarSubtopic: "the-specific",
      prompt: "We stayed at _____ hotel recommended by the client.",
      choices: ["a", "an", "the", "any"], answer: 2,
      explanation: "recommended by the client 指明了具体是哪家酒店，因此使用 the。",
      translation: "我们住在客户推荐的那家酒店。", tags: ["articles", "the-specific"]
    },

    // Simple present / simple past (15)
    {
      id: "P5-344", difficulty: "400", category: "一般现在时", grammarTopic: "verb-tenses", grammarSubtopic: "simple-present",
      prompt: "The accounting department _____ monthly reports on the first business day.",
      choices: ["prepare", "prepares", "prepared", "is preparing"], answer: 1,
      explanation: "on the first business day 表示固定例行工作，主语 department 为单数，因此使用一般现在时 prepares。",
      translation: "会计部门在每个月第一个工作日编制月度报告。", tags: ["simple-present", "subject-verb"]
    },
    {
      id: "P5-345", difficulty: "400", category: "一般现在时", grammarTopic: "verb-tenses", grammarSubtopic: "simple-present",
      prompt: "Our customer-service team _____ to requests within one business day.",
      choices: ["respond", "responds", "responded", "is responding"], answer: 1,
      explanation: "within one business day 描述团队的惯常服务标准，team 为单数，使用 responds。",
      translation: "我们的客户服务团队会在一个工作日内回复请求。", tags: ["simple-present", "respond-to"]
    },
    {
      id: "P5-346", difficulty: "400", category: "一般现在时", grammarTopic: "verb-tenses", grammarSubtopic: "simple-present",
      prompt: "The train to downtown _____ at 7:15 every morning.",
      choices: ["leave", "leaves", "left", "is leaving"], answer: 1,
      explanation: "every morning 表示固定时刻表，单数主语 train 搭配 leaves。",
      translation: "开往市中心的列车每天早上七点十五分发车。", tags: ["simple-present", "schedule"]
    },
    {
      id: "P5-347", difficulty: "400", category: "一般现在时", grammarTopic: "verb-tenses", grammarSubtopic: "simple-present",
      prompt: "The warehouse usually _____ deliveries before noon.",
      choices: ["receive", "receives", "received", "is receiving"], answer: 1,
      explanation: "usually 表示通常发生的动作，主语 warehouse 为单数，使用 receives。",
      translation: "仓库通常在中午前接收货物。", tags: ["simple-present", "frequency-adverb"]
    },
    {
      id: "P5-348", difficulty: "600", category: "一般现在时", grammarTopic: "verb-tenses", grammarSubtopic: "simple-present",
      prompt: "This software _____ with most current browsers.",
      choices: ["work", "works", "worked", "is working"], answer: 1,
      explanation: "句子描述软件的稳定特性，使用一般现在时；software 为单数，故选 works。",
      translation: "这款软件兼容大多数当前浏览器。", tags: ["simple-present", "subject-verb"]
    },
    {
      id: "P5-349", difficulty: "400", category: "一般过去时", grammarTopic: "verb-tenses", grammarSubtopic: "simple-past",
      prompt: "The manager _____ the revised budget yesterday.",
      choices: ["approve", "approves", "approved", "has approved"], answer: 2,
      explanation: "yesterday 明确表示过去时间，使用一般过去时 approved。",
      translation: "经理昨天批准了修订后的预算。", tags: ["simple-past", "time-marker"]
    },
    {
      id: "P5-350", difficulty: "400", category: "一般过去时", grammarTopic: "verb-tenses", grammarSubtopic: "simple-past",
      prompt: "The company _____ its Osaka office in 2022.",
      choices: ["opens", "opened", "has opened", "is opening"], answer: 1,
      explanation: "in 2022 是已经结束的过去时间，使用一般过去时 opened。",
      translation: "公司在 2022 年开设了大阪办公室。", tags: ["simple-past", "time-marker"]
    },
    {
      id: "P5-351", difficulty: "400", category: "一般过去时", grammarTopic: "verb-tenses", grammarSubtopic: "simple-past",
      prompt: "We _____ the invoice to the supplier last Friday.",
      choices: ["send", "sent", "have sent", "are sending"], answer: 1,
      explanation: "last Friday 指过去已完成的动作，send 的过去式是 sent。",
      translation: "我们上周五把发票寄给了供应商。", tags: ["simple-past", "irregular-verb"]
    },
    {
      id: "P5-352", difficulty: "400", category: "一般过去时", grammarTopic: "verb-tenses", grammarSubtopic: "simple-past",
      prompt: "The technician _____ the faulty scanner this morning.",
      choices: ["repair", "repairs", "repaired", "has repair"], answer: 2,
      explanation: "this morning 在此指已经完成的维修事件，使用一般过去时 repaired。",
      translation: "技术员今天早上修好了故障扫描仪。", tags: ["simple-past", "time-marker"]
    },
    {
      id: "P5-353", difficulty: "400", category: "一般过去时", grammarTopic: "verb-tenses", grammarSubtopic: "simple-past",
      prompt: "The seminar _____ at 4 P.M. yesterday.",
      choices: ["end", "ends", "ended", "has ended"], answer: 2,
      explanation: "yesterday 要求使用一般过去时，end 的过去式为 ended。",
      translation: "研讨会昨天下午四点结束。", tags: ["simple-past", "time-marker"]
    },
    {
      id: "P5-354", difficulty: "600", category: "一般过去时", grammarTopic: "verb-tenses", grammarSubtopic: "simple-past",
      prompt: "Sales _____ sharply after the promotion launched last month.",
      choices: ["increase", "increases", "increased", "have increasing"], answer: 2,
      explanation: "last month 指过去的完整时间段，使用一般过去时 increased。",
      translation: "促销活动上个月推出后，销售额大幅增加。", tags: ["simple-past", "time-marker"]
    },
    {
      id: "P5-355", difficulty: "400", category: "一般过去时", grammarTopic: "verb-tenses", grammarSubtopic: "simple-past",
      prompt: "Ms. Lee _____ the client at the trade show two days ago.",
      choices: ["meet", "meets", "met", "has met"], answer: 2,
      explanation: "two days ago 是明确的过去时间，meet 的过去式为 met。",
      translation: "Lee 女士两天前在贸易展会上见到了客户。", tags: ["simple-past", "irregular-verb"]
    },
    {
      id: "P5-356", difficulty: "400", category: "一般现在时", grammarTopic: "verb-tenses", grammarSubtopic: "simple-present",
      prompt: "The receptionist _____ all visitors to sign in before entering the lab.",
      choices: ["ask", "asks", "asked", "is asking"], answer: 1,
      explanation: "句子描述接待员的常规工作要求，使用一般现在时；receptionist 为单数，故选 asks。",
      translation: "接待员要求所有访客进入实验室前登记。", tags: ["simple-present", "verb-pattern"]
    },
    {
      id: "P5-357", difficulty: "400", category: "一般过去时", grammarTopic: "verb-tenses", grammarSubtopic: "simple-past",
      prompt: "Our delivery driver _____ the package to the wrong address last Tuesday.",
      choices: ["send", "sends", "sent", "has sent"], answer: 2,
      explanation: "last Tuesday 是明确的过去时间，send 的过去式为 sent。",
      translation: "我们的送货司机上周二把包裹送到了错误的地址。", tags: ["simple-past", "irregular-verb"]
    },
    {
      id: "P5-358", difficulty: "400", category: "一般现在时", grammarTopic: "verb-tenses", grammarSubtopic: "simple-present",
      prompt: "The quarterly meeting _____ on the third floor every Monday.",
      choices: ["takes place", "took place", "is taking", "has taken"], answer: 0,
      explanation: "every Monday 表示固定安排，使用一般现在时 takes place。",
      translation: "季度会议每周一在三楼举行。", tags: ["simple-present", "schedule", "phrasal-verb"]
    },

    // Basic modal verbs (10)
    {
      id: "P5-359", difficulty: "400", category: "情态动词", grammarTopic: "modal-verbs", grammarSubtopic: "must-should-can-may",
      prompt: "All visitors _____ wear safety glasses in the production area.",
      choices: ["must", "may", "would", "could"], answer: 0,
      explanation: "生产区域的安全规定表达强制要求，使用 must。",
      translation: "所有访客在生产区域必须佩戴安全眼镜。", tags: ["modal", "must"]
    },
    {
      id: "P5-360", difficulty: "600", category: "情态动词", grammarTopic: "modal-verbs", grammarSubtopic: "must-should-can-may",
      prompt: "Employees _____ submit travel receipts within ten days to avoid payment delays.",
      choices: ["should", "can", "might", "would"], answer: 0,
      explanation: "句子给出避免延迟的建议，使用 should 表示‘应该’。",
      translation: "员工应该在十天内提交差旅收据，以避免付款延迟。", tags: ["modal", "should"]
    },
    {
      id: "P5-361", difficulty: "400", category: "情态动词", grammarTopic: "modal-verbs", grammarSubtopic: "must-should-can-may",
      prompt: "The conference room can _____ through the online calendar.",
      choices: ["be reserved", "reserved", "reserving", "to reserve"], answer: 0,
      explanation: "can 后接动词原形；会议室是被预订的对象，因此使用 be reserved。",
      translation: "会议室可以通过在线日历预订。", tags: ["modal", "can", "passive"]
    },
    {
      id: "P5-362", difficulty: "400", category: "情态动词", grammarTopic: "modal-verbs", grammarSubtopic: "must-should-can-may",
      prompt: "You _____ contact IT if the password-reset link does not work.",
      choices: ["should", "can", "might", "would"], answer: 0,
      explanation: "if 条件句后给出处理建议，使用 should 表示‘应该联系 IT’。",
      translation: "如果密码重置链接不起作用，你应该联系 IT 部门。", tags: ["modal", "should"]
    },
    {
      id: "P5-363", difficulty: "600", category: "情态动词", grammarTopic: "modal-verbs", grammarSubtopic: "must-should-can-may",
      prompt: "The shipment _____ arrive by Thursday if there are no customs delays.",
      choices: ["may", "must", "should have", "would have"], answer: 0,
      explanation: "if 条件句表示可能性，may arrive 表示‘可能到达’。",
      translation: "如果没有海关延误，货物可能会在星期四前到达。", tags: ["modal", "may"]
    },
    {
      id: "P5-364", difficulty: "400", category: "情态动词", grammarTopic: "modal-verbs", grammarSubtopic: "must-should-can-may",
      prompt: "Staff members _____ not enter the storage area without authorization.",
      choices: ["must", "can", "would", "might"], answer: 0,
      explanation: "must not 表示严格禁止，符合未经授权不得进入的规定。",
      translation: "未经授权，员工不得进入储藏区。", tags: ["modal", "must-not"]
    },
    {
      id: "P5-365", difficulty: "600", category: "情态动词", grammarTopic: "modal-verbs", grammarSubtopic: "must-should-can-may",
      prompt: "The service desk _____ resolve the issue remotely, but it needs access to your computer.",
      choices: ["may", "must", "should have", "would have"], answer: 0,
      explanation: "may resolve 表示客服有可能远程解决问题，后接动词原形 resolve。",
      translation: "服务台可能可以远程解决问题，但需要访问你的电脑。", tags: ["modal", "may"]
    },
    {
      id: "P5-366", difficulty: "600", category: "情态动词", grammarTopic: "modal-verbs", grammarSubtopic: "modal-passive",
      prompt: "All invoices _____ approved by a department manager before payment.",
      choices: ["must be", "must to be", "must", "must being"], answer: 0,
      explanation: "发票是被批准的对象，情态动词后的被动结构为 must be approved。",
      translation: "所有发票在付款前必须由部门经理批准。", tags: ["modal", "must", "passive"]
    },
    {
      id: "P5-367", difficulty: "400", category: "情态动词", grammarTopic: "modal-verbs", grammarSubtopic: "need-not",
      prompt: "Guests _____ bring printed tickets; digital tickets are accepted.",
      choices: ["need not", "must not", "could not", "would not"], answer: 0,
      explanation: "数字票也被接受，因此客人没有必要携带打印票，使用 need not。",
      translation: "客人不必携带打印票；电子票也可以接受。", tags: ["modal", "need-not"]
    },
    {
      id: "P5-368", difficulty: "600", category: "情态动词", grammarTopic: "modal-verbs", grammarSubtopic: "must-should-can-may",
      prompt: "The new system _____ reduce processing time once all staff members are trained.",
      choices: ["should", "must have", "can have", "would have"], answer: 0,
      explanation: "once 从句描述培训完成后的合理预期，should reduce 表示‘应该会减少’。",
      translation: "所有员工接受培训后，新系统应该会缩短处理时间。", tags: ["modal", "should"]
    },

    // Countable / uncountable nouns (10)
    {
      id: "P5-369", difficulty: "400", category: "可数与不可数名词", grammarTopic: "countability", grammarSubtopic: "uncountable-nouns",
      prompt: "The office needs additional _____ before the new branch opens.",
      choices: ["equipment", "equipments", "an equipment", "equip"], answer: 0,
      explanation: "equipment 是不可数名词，不能加复数 -s，也不能直接用 an。",
      translation: "新分公司开业前，办公室需要额外的设备。", tags: ["countability", "uncountable", "equipment"]
    },
    {
      id: "P5-370", difficulty: "400", category: "可数与不可数名词", grammarTopic: "countability", grammarSubtopic: "uncountable-nouns",
      prompt: "We received useful _____ from customers after the trial.",
      choices: ["feedback", "feedbacks", "a feedback", "feedbacking"], answer: 0,
      explanation: "feedback 在此表示总体意见，是不可数名词，使用单数形式 feedback。",
      translation: "试用后，我们收到了客户有用的反馈。", tags: ["countability", "uncountable", "feedback"]
    },
    {
      id: "P5-371", difficulty: "400", category: "可数与不可数名词", grammarTopic: "countability", grammarSubtopic: "uncountable-nouns",
      prompt: "The consultant gave us valuable _____ about negotiating with suppliers.",
      choices: ["advice", "advices", "an advice", "advise"], answer: 0,
      explanation: "advice 是不可数名词，表示一条或多条建议时仍不加 -s；advise 是动词。",
      translation: "顾问就如何与供应商谈判给了我们宝贵的建议。", tags: ["countability", "uncountable", "advice"]
    },
    {
      id: "P5-372", difficulty: "400", category: "可数与不可数名词", grammarTopic: "countability", grammarSubtopic: "uncountable-nouns",
      prompt: "There is not much _____ left in the printer.",
      choices: ["ink", "inks", "an ink", "inked"], answer: 0,
      explanation: "much 后接不可数名词；ink 在此表示打印机中的墨水总量。",
      translation: "打印机里剩下的墨水不多了。", tags: ["countability", "uncountable", "much"]
    },
    {
      id: "P5-373", difficulty: "400", category: "可数与不可数名词", grammarTopic: "countability", grammarSubtopic: "uncountable-nouns",
      prompt: "The company purchased new _____ for the meeting rooms.",
      choices: ["furniture", "furnitures", "a furniture", "furnish"], answer: 0,
      explanation: "furniture 是不可数名词，表示家具总称时不加 -s，也不能用 a。",
      translation: "公司为会议室购买了新家具。", tags: ["countability", "uncountable", "furniture"]
    },
    {
      id: "P5-374", difficulty: "600", category: "可数与不可数名词", grammarTopic: "countability", grammarSubtopic: "uncountable-nouns",
      prompt: "The laboratory has all the _____ needed for the inspection.",
      choices: ["equipment", "equipments", "equip", "equipped"], answer: 0,
      explanation: "all the 后可接不可数名词 equipment；此处指检查所需的全部设备。",
      translation: "实验室拥有检查所需的全部设备。", tags: ["countability", "uncountable", "equipment"]
    },
    {
      id: "P5-375", difficulty: "400", category: "可数与不可数名词", grammarTopic: "countability", grammarSubtopic: "uncountable-nouns",
      prompt: "How much _____ did the airline allow each passenger to check?",
      choices: ["luggage", "luggages", "a luggage", "luggage pieces"], answer: 0,
      explanation: "How much 后接不可数名词；luggage 表示行李总量。",
      translation: "航空公司允许每位乘客托运多少行李？", tags: ["countability", "uncountable", "luggage"]
    },
    {
      id: "P5-376", difficulty: "400", category: "可数与不可数名词", grammarTopic: "countability", grammarSubtopic: "uncountable-nouns",
      prompt: "The manager requested more _____ before approving the proposal.",
      choices: ["information", "informations", "an information", "informative"], answer: 0,
      explanation: "information 是不可数名词，more 后直接使用 information。",
      translation: "经理在批准提案前要求提供更多信息。", tags: ["countability", "uncountable", "information"]
    },
    {
      id: "P5-377", difficulty: "600", category: "可数与不可数名词", grammarTopic: "countability", grammarSubtopic: "uncountable-nouns",
      prompt: "The research team made significant _____ during the first quarter.",
      choices: ["progress", "progresses", "a progress", "progressive"], answer: 0,
      explanation: "progress 在此表示整体进展，是不可数名词，significant 后用 progress。",
      translation: "研究团队在第一季度取得了显著进展。", tags: ["countability", "uncountable", "progress"]
    },
    {
      id: "P5-378", difficulty: "400", category: "可数与不可数名词", grammarTopic: "countability", grammarSubtopic: "countable-plural",
      prompt: "We need two additional _____ for tomorrow's training session.",
      choices: ["chair", "chairs", "chairing", "furniture"], answer: 1,
      explanation: "two 修饰可数名词复数，故使用 chairs；furniture 是不可数名词。",
      translation: "我们需要为明天的培训再准备两把椅子。", tags: ["countability", "countable", "plural"]
    },

    // as ... as (6)
    {
      id: "P5-379", difficulty: "600", category: "同级比较", grammarTopic: "comparisons", grammarSubtopic: "as-adjective-as",
      prompt: "The new delivery service is as _____ as the previous one.",
      choices: ["reliable", "reliably", "reliability", "more reliable"], answer: 0,
      explanation: "be 动词后需要形容词，as + adjective + as 构成同级比较，故选 reliable。",
      translation: "新的配送服务和之前的一样可靠。", tags: ["as-as", "adjective"]
    },
    {
      id: "P5-380", difficulty: "600", category: "同级比较", grammarTopic: "comparisons", grammarSubtopic: "as-adverb-as",
      prompt: "The updated scanner works as _____ as the older model.",
      choices: ["efficient", "efficiently", "efficiency", "more efficient"], answer: 1,
      explanation: "空格修饰动词 works，需要副词；as efficiently as 表示‘一样高效地’。",
      translation: "更新后的扫描仪运行得和旧型号一样高效。", tags: ["as-as", "adverb"]
    },
    {
      id: "P5-381", difficulty: "600", category: "同级比较", grammarTopic: "comparisons", grammarSubtopic: "not-as-as",
      prompt: "This year's safety training was not as _____ as last year's.",
      choices: ["length", "lengthy", "lengthily", "lengthen"], answer: 1,
      explanation: "was 后需要形容词，not as + adjective + as 表示‘不如……’。",
      translation: "今年的安全培训没有去年的那么长。", tags: ["as-as", "not-as-as"]
    },
    {
      id: "P5-382", difficulty: "600", category: "同级比较", grammarTopic: "comparisons", grammarSubtopic: "twice-as-as",
      prompt: "The east warehouse is twice as _____ as the west warehouse.",
      choices: ["large", "largely", "larger", "largest"], answer: 0,
      explanation: "twice as + 原级形容词 + as 是固定结构，因此使用 large 而不是比较级。",
      translation: "东仓库是西仓库的两倍大。", tags: ["as-as", "twice-as"]
    },
    {
      id: "P5-383", difficulty: "600", category: "同级比较", grammarTopic: "comparisons", grammarSubtopic: "as-adjective-as",
      prompt: "The revised form is just as _____ to complete as the original.",
      choices: ["easy", "easily", "easier", "ease"], answer: 0,
      explanation: "is 后需要形容词，just as easy to complete as 表示‘完成起来同样容易’。",
      translation: "修订后的表格和原版一样容易填写。", tags: ["as-as", "adjective"]
    },
    {
      id: "P5-384", difficulty: "600", category: "同级比较", grammarTopic: "comparisons", grammarSubtopic: "as-adverb-as",
      prompt: "Our support team handled the complaint as _____ as possible.",
      choices: ["quick", "quickly", "quicker", "quickness"], answer: 1,
      explanation: "修饰 handled 需要副词，as quickly as possible 是固定比较结构。",
      translation: "我们的支持团队尽可能迅速地处理了投诉。", tags: ["as-as", "adverb"]
    },

    // Superlatives (5)
    {
      id: "P5-385", difficulty: "600", category: "最高级", grammarTopic: "comparisons", grammarSubtopic: "superlative",
      prompt: "Of all regional offices, the Seoul branch has the _____ sales volume.",
      choices: ["high", "higher", "highest", "highly"], answer: 2,
      explanation: "Of all 表示三者以上范围，sales volume 前需要最高级 highest。",
      translation: "在所有地区办公室中，首尔分公司的销售额最高。", tags: ["superlative"]
    },
    {
      id: "P5-386", difficulty: "600", category: "最高级", grammarTopic: "comparisons", grammarSubtopic: "superlative",
      prompt: "This is the _____ efficient way to process returns.",
      choices: ["more", "most", "much", "very"], answer: 1,
      explanation: "the 后且在多个方式中比较，使用最高级 most efficient。",
      translation: "这是处理退货最高效的方法。", tags: ["superlative", "most"]
    },
    {
      id: "P5-387", difficulty: "600", category: "最高级", grammarTopic: "comparisons", grammarSubtopic: "superlative-irregular",
      prompt: "Ms. Chen was the _____ candidate in the final interview round.",
      choices: ["good", "better", "best", "well"], answer: 2,
      explanation: "在最终面试轮次的所有候选人中进行比较，good 的最高级为 best。",
      translation: "Chen 女士是最终面试轮次中最优秀的候选人。", tags: ["superlative", "irregular"]
    },
    {
      id: "P5-388", difficulty: "600", category: "最高级", grammarTopic: "comparisons", grammarSubtopic: "superlative",
      prompt: "The new loading dock is the _____ of the three facilities.",
      choices: ["large", "larger", "largest", "largely"], answer: 2,
      explanation: "of the three facilities 明确表示三者比较，使用最高级 largest。",
      translation: "新的装卸码头是三个设施中最大的。", tags: ["superlative"]
    },
    {
      id: "P5-389", difficulty: "600", category: "最高级", grammarTopic: "comparisons", grammarSubtopic: "superlative",
      prompt: "The July schedule created the _____ disruption for customers.",
      choices: ["little", "less", "least", "fewest"], answer: 2,
      explanation: "disruption 在此为不可数名词，三种日程中影响最小用 the least。",
      translation: "七月的日程对客户造成的干扰最小。", tags: ["superlative", "least"]
    },

    // make + object + bare infinitive (5)
    {
      id: "P5-390", difficulty: "600", category: "使役动词", grammarTopic: "verb-patterns", grammarSubtopic: "make-object-bare-infinitive",
      prompt: "The new software made employees _____ their passwords every 90 days.",
      choices: ["change", "to change", "changed", "changing"], answer: 0,
      explanation: "make + 宾语 + 动词原形，故选 change，不加 to。",
      translation: "新软件让员工每 90 天更改一次密码。", tags: ["make-object-verb", "bare-infinitive"]
    },
    {
      id: "P5-391", difficulty: "600", category: "使役动词", grammarTopic: "verb-patterns", grammarSubtopic: "make-object-bare-infinitive",
      prompt: "The updated checklist makes technicians _____ each connection twice.",
      choices: ["inspect", "to inspect", "inspected", "inspecting"], answer: 0,
      explanation: "make + technicians + 动词原形，使用 inspect。",
      translation: "更新后的检查清单要求技术员把每个连接检查两遍。", tags: ["make-object-verb", "bare-infinitive"]
    },
    {
      id: "P5-392", difficulty: "600", category: "使役动词", grammarTopic: "verb-patterns", grammarSubtopic: "make-object-bare-infinitive",
      prompt: "The delay made us _____ the client about the revised arrival time.",
      choices: ["contact", "to contact", "contacted", "contacting"], answer: 0,
      explanation: "make + us + 动词原形，故使用 contact。",
      translation: "延误使我们不得不联系客户说明修订后的到达时间。", tags: ["make-object-verb", "bare-infinitive"]
    },
    {
      id: "P5-393", difficulty: "600", category: "使役动词", grammarTopic: "verb-patterns", grammarSubtopic: "make-object-bare-infinitive",
      prompt: "The training video made new hires _____ the safety procedure more clearly.",
      choices: ["understand", "to understand", "understood", "understanding"], answer: 0,
      explanation: "make + new hires + 动词原形，使用 understand。",
      translation: "培训视频让新员工更清楚地理解了安全流程。", tags: ["make-object-verb", "bare-infinitive"]
    },
    {
      id: "P5-394", difficulty: "600", category: "使役动词", grammarTopic: "verb-patterns", grammarSubtopic: "make-object-bare-infinitive",
      prompt: "Higher shipping costs made the company _____ its delivery policy.",
      choices: ["revise", "to revise", "revised", "revising"], answer: 0,
      explanation: "make + the company + 动词原形，故选 revise。",
      translation: "更高的运输成本迫使公司修订配送政策。", tags: ["make-object-verb", "bare-infinitive"]
    },

    // there be / it is + adjective + to V (8)
    {
      id: "P5-395", difficulty: "400", category: "特殊句型", grammarTopic: "special-structures", grammarSubtopic: "there-be",
      prompt: "_____ several open positions in the marketing department this month.",
      choices: ["There is", "There are", "It is", "It are"], answer: 1,
      explanation: "several open positions 是复数名词，there be 结构使用 There are。",
      translation: "本月市场部有几个空缺职位。", tags: ["there-be", "subject-verb"]
    },
    {
      id: "P5-396", difficulty: "400", category: "特殊句型", grammarTopic: "special-structures", grammarSubtopic: "there-be",
      prompt: "_____ an error in the total shown on the invoice.",
      choices: ["There are", "There is", "It are", "They is"], answer: 1,
      explanation: "an error 是单数名词，there be 结构使用 There is。",
      translation: "发票显示的总额有一处错误。", tags: ["there-be", "subject-verb"]
    },
    {
      id: "P5-397", difficulty: "400", category: "特殊句型", grammarTopic: "special-structures", grammarSubtopic: "there-be",
      prompt: "_____ two elevators available on the north side of the building.",
      choices: ["There is", "There are", "It is", "It are"], answer: 1,
      explanation: "two elevators 是复数名词，使用 There are。",
      translation: "大楼北侧有两部电梯可用。", tags: ["there-be", "subject-verb"]
    },
    {
      id: "P5-398", difficulty: "600", category: "特殊句型", grammarTopic: "special-structures", grammarSubtopic: "there-be-future",
      prompt: "_____ a brief orientation before the workshop begins.",
      choices: ["There will be", "There will", "It will be", "There is be"], answer: 0,
      explanation: "表示将来会有某事，使用 there will be + 单数名词。",
      translation: "研讨会开始前将有一个简短的说明会。", tags: ["there-be", "future"]
    },
    {
      id: "P5-399", difficulty: "400", category: "特殊句型", grammarTopic: "special-structures", grammarSubtopic: "it-is-adjective-to-v",
      prompt: "_____ important to back up the database before installing the update.",
      choices: ["It is", "There is", "They are", "It are"], answer: 0,
      explanation: "It is + adjective + to V 是形式主语结构，表示‘做某事很重要’。",
      translation: "安装更新前备份数据库很重要。", tags: ["it-is-adj-to-v", "dummy-it"]
    },
    {
      id: "P5-400", difficulty: "600", category: "特殊句型", grammarTopic: "special-structures", grammarSubtopic: "it-is-adjective-to-v",
      prompt: "_____ difficult to predict demand during the holiday season.",
      choices: ["It is", "There are", "They is", "It are"], answer: 0,
      explanation: "It is + difficult + to predict 构成形式主语句型。",
      translation: "很难预测假日期间的需求。", tags: ["it-is-adj-to-v", "dummy-it"]
    },
    {
      id: "P5-401", difficulty: "600", category: "特殊句型", grammarTopic: "special-structures", grammarSubtopic: "it-is-adjective-to-v",
      prompt: "_____ necessary for all applicants to provide two references.",
      choices: ["It is", "There are", "They is", "It are"], answer: 0,
      explanation: "It is necessary for + 人 + to V 表示‘某人做某事是必要的’。",
      translation: "所有申请人都必须提供两位推荐人。", tags: ["it-is-adj-to-v", "dummy-it"]
    },
    {
      id: "P5-402", difficulty: "400", category: "特殊句型", grammarTopic: "special-structures", grammarSubtopic: "it-is-adjective-to-v",
      prompt: "_____ easy to access the archived files through the new portal.",
      choices: ["It is", "There are", "They is", "It are"], answer: 0,
      explanation: "It is easy to + 动词原形构成评价做某事难易程度的句型。",
      translation: "通过新入口访问归档文件很容易。", tags: ["it-is-adj-to-v", "dummy-it"]
    },

    // too ... to / enough (8)
    {
      id: "P5-403", difficulty: "600", category: "too与enough", grammarTopic: "special-structures", grammarSubtopic: "too-adjective-to-v",
      prompt: "The package was too large _____ fit in the locker.",
      choices: ["to", "for", "that", "as"], answer: 0,
      explanation: "too + adjective + to V 表示‘太……而不能……’，使用 to。",
      translation: "包裹太大，无法放进储物柜。", tags: ["too-to"]
    },
    {
      id: "P5-404", difficulty: "600", category: "too与enough", grammarTopic: "special-structures", grammarSubtopic: "enough-noun-to-v",
      prompt: "We did not have enough time _____ test the backup system.",
      choices: ["to", "for", "that", "as"], answer: 0,
      explanation: "enough + 名词 + to V 表示‘有足够的时间做某事’，使用 to。",
      translation: "我们没有足够的时间测试备份系统。", tags: ["enough-to"]
    },
    {
      id: "P5-405", difficulty: "600", category: "too与enough", grammarTopic: "special-structures", grammarSubtopic: "adjective-enough-to-v",
      prompt: "The instructions are clear enough _____ follow without assistance.",
      choices: ["to", "for", "that", "as"], answer: 0,
      explanation: "形容词 + enough + to V 表示‘足够……可以做某事’，使用 to。",
      translation: "说明足够清楚，可以在没有帮助的情况下遵循。", tags: ["enough-to"]
    },
    {
      id: "P5-406", difficulty: "600", category: "too与enough", grammarTopic: "special-structures", grammarSubtopic: "adjective-enough-to-v",
      prompt: "The conference room is not large enough _____ accommodate 80 people.",
      choices: ["to", "for", "that", "as"], answer: 0,
      explanation: "large enough to accommodate 是形容词 + enough + to V 结构。",
      translation: "会议室不够大，无法容纳 80 人。", tags: ["enough-to", "not-enough"]
    },
    {
      id: "P5-407", difficulty: "600", category: "too与enough", grammarTopic: "special-structures", grammarSubtopic: "too-adjective-to-v",
      prompt: "The replacement parts were too expensive _____ purchase within the current budget.",
      choices: ["to", "for", "that", "as"], answer: 0,
      explanation: "too + expensive + to purchase 表示价格太高而无法购买，使用 to。",
      translation: "替换零件太贵，现有预算买不起。", tags: ["too-to"]
    },
    {
      id: "P5-408", difficulty: "600", category: "too与enough", grammarTopic: "special-structures", grammarSubtopic: "too-adjective-for-object-to-v",
      prompt: "The boxes were too heavy for one employee _____ lift.",
      choices: ["lift", "lifting", "to lift", "lifted"], answer: 2,
      explanation: "too + adjective + for + 人 + to V 表示‘对某人来说太……而无法……’，使用 to lift。",
      translation: "这些箱子太重，一个员工搬不动。", tags: ["too-to", "for-to"]
    },
    {
      id: "P5-409", difficulty: "400", category: "too与enough", grammarTopic: "special-structures", grammarSubtopic: "enough-noun-for",
      prompt: "We have enough chairs _____ all participants.",
      choices: ["for", "to", "that", "as"], answer: 0,
      explanation: "enough + 名词 + for + 人表示‘有足够的某物给某人’，故选 for。",
      translation: "我们有足够的椅子供所有参与者使用。", tags: ["enough", "for"]
    },
    {
      id: "P5-410", difficulty: "400", category: "too与enough", grammarTopic: "special-structures", grammarSubtopic: "adjective-enough-to-v",
      prompt: "The report is short enough _____ read during the break.",
      choices: ["to", "for", "that", "as"], answer: 0,
      explanation: "short enough to read 表示‘短到足以在休息时间读完’，使用 to。",
      translation: "这份报告足够短，可以在休息时间读完。", tags: ["enough-to"]
    },

    // Transitive / intransitive verbs and commonly confused words (18)
    {
      id: "P5-411", difficulty: "600", category: "及物与不及物动词", grammarTopic: "verb-usage", grammarSubtopic: "transitive-discuss",
      prompt: "The committee will discuss _____ at tomorrow's meeting.",
      choices: ["the proposed schedule", "about the proposed schedule", "to the proposed schedule", "with the proposed schedule"], answer: 0,
      explanation: "discuss 是及物动词，后面直接接宾语，不使用 discuss about。",
      translation: "委员会将在明天的会议上讨论拟议的日程。", tags: ["transitive", "discuss"]
    },
    {
      id: "P5-412", difficulty: "400", category: "及物与不及物动词", grammarTopic: "verb-usage", grammarSubtopic: "transitive-attend",
      prompt: "All new employees must attend _____ before starting work.",
      choices: ["the orientation session", "to the orientation session", "at the orientation session", "with the orientation session"], answer: 0,
      explanation: "attend 是及物动词，直接接活动或会议名词，不用 attend to 表示参加。",
      translation: "所有新员工开始工作前必须参加入职说明会。", tags: ["transitive", "attend"]
    },
    {
      id: "P5-413", difficulty: "400", category: "及物与不及物动词", grammarTopic: "verb-usage", grammarSubtopic: "transitive-enter",
      prompt: "Please enter _____ through the east gate.",
      choices: ["the building", "to the building", "at the building", "into to the building"], answer: 0,
      explanation: "enter 是及物动词，后面直接接地点名词，不说 enter to the building。",
      translation: "请从东门进入大楼。", tags: ["transitive", "enter"]
    },
    {
      id: "P5-414", difficulty: "400", category: "及物与不及物动词", grammarTopic: "verb-usage", grammarSubtopic: "transitive-reach",
      prompt: "We reached _____ before the meeting began.",
      choices: ["an agreement", "to an agreement", "at an agreement", "with an agreement"], answer: 0,
      explanation: "reach 是及物动词，表示达成时直接接 agreement，不加介词。",
      translation: "会议开始前我们达成了协议。", tags: ["transitive", "reach"]
    },
    {
      id: "P5-415", difficulty: "400", category: "及物与不及物动词", grammarTopic: "verb-usage", grammarSubtopic: "intransitive-arrive",
      prompt: "The train arrived _____ ten minutes late.",
      choices: ["at the station", "the station", "to the station", "the station at"], answer: 0,
      explanation: "arrive 是不及物动词，到达小地点时使用 arrive at。",
      translation: "列车晚了十分钟到达车站。", tags: ["intransitive", "arrive-at"]
    },
    {
      id: "P5-416", difficulty: "600", category: "易混词", grammarTopic: "verb-usage", grammarSubtopic: "rise-raise",
      prompt: "Higher demand caused prices to _____ rapidly.",
      choices: ["rise", "raise", "arise", "arouse"], answer: 0,
      explanation: "prices 自己上升，使用不及物动词 rise；raise 需要宾语。",
      translation: "需求增加导致价格迅速上涨。", tags: ["rise-raise", "intransitive"]
    },
    {
      id: "P5-417", difficulty: "600", category: "易混词", grammarTopic: "verb-usage", grammarSubtopic: "rise-raise",
      prompt: "The supplier will _____ prices next quarter.",
      choices: ["rise", "raise", "arise", "arouse"], answer: 1,
      explanation: "supplier 主动提高 prices，需要及物动词 raise；rise 不能直接带宾语。",
      translation: "供应商将在下季度提高价格。", tags: ["rise-raise", "transitive"]
    },
    {
      id: "P5-418", difficulty: "600", category: "易混词", grammarTopic: "verb-usage", grammarSubtopic: "affect-effect",
      prompt: "The new policy may _____ customer satisfaction.",
      choices: ["affect", "effect", "affects", "effective"], answer: 0,
      explanation: "may 后接动词原形；affect 作动词表示‘影响’，可直接接 customer satisfaction。",
      translation: "新政策可能会影响客户满意度。", tags: ["affect-effect", "transitive"]
    },
    {
      id: "P5-419", difficulty: "600", category: "易混词", grammarTopic: "verb-usage", grammarSubtopic: "affect-effect",
      prompt: "The delay had a negative _____ on customer satisfaction.",
      choices: ["affect", "effect", "affecting", "effective"], answer: 1,
      explanation: "a negative 后需要名词，have an effect on 是‘对……有影响’的固定搭配。",
      translation: "这次延误对客户满意度产生了负面影响。", tags: ["affect-effect", "noun"]
    },
    {
      id: "P5-420", difficulty: "400", category: "及物与不及物动词", grammarTopic: "verb-usage", grammarSubtopic: "respond-to",
      prompt: "Please respond _____ the customer's inquiry within one day.",
      choices: ["to", "the", "at", "with"], answer: 0,
      explanation: "respond 是不及物动词，表示回复某事时使用 respond to。",
      translation: "请在一天内回复客户的询问。", tags: ["intransitive", "respond-to"]
    },
    {
      id: "P5-421", difficulty: "400", category: "及物与不及物动词", grammarTopic: "verb-usage", grammarSubtopic: "transitive-answer",
      prompt: "The support agent answered _____ immediately.",
      choices: ["the question", "to the question", "at the question", "with the question"], answer: 0,
      explanation: "answer 作‘回答’时是及物动词，直接接 the question，不加介词。",
      translation: "客服人员立即回答了这个问题。", tags: ["transitive", "answer"]
    },
    {
      id: "P5-422", difficulty: "600", category: "易混词", grammarTopic: "verb-usage", grammarSubtopic: "rise-raise",
      prompt: "Sales have been _____ since the campaign began.",
      choices: ["rising", "raising", "arising", "arousing"], answer: 0,
      explanation: "sales 自己上升，使用不及物动词 rise 的现在分词 rising。",
      translation: "自活动开始以来，销售额一直在上升。", tags: ["rise-raise", "intransitive", "present-perfect-progressive"]
    },
    {
      id: "P5-423", difficulty: "800", category: "易混词", grammarTopic: "verb-usage", grammarSubtopic: "lie-lay",
      prompt: "The manager asked the assistant to _____ the package on the table.",
      choices: ["lie", "lay", "laid", "lain"], answer: 1,
      explanation: "package 是被放置的宾语，to 后用及物动词 lay 的原形；lie 不能直接带宾语。",
      translation: "经理让助理把包裹放在桌上。", tags: ["lie-lay", "transitive"]
    },
    {
      id: "P5-424", difficulty: "800", category: "易混词", grammarTopic: "verb-usage", grammarSubtopic: "lie-lay",
      prompt: "The equipment has been _____ on the shelf since Monday.",
      choices: ["lying", "laying", "lay", "lies"], answer: 0,
      explanation: "equipment 自己处于平放状态，不带宾语，使用不及物动词 lie 的现在分词 lying。",
      translation: "设备从星期一以来一直放在架子上。", tags: ["lie-lay", "intransitive"]
    },
    {
      id: "P5-425", difficulty: "600", category: "易混词", grammarTopic: "word-choice", grammarSubtopic: "economic-economical",
      prompt: "The purchasing team selected an _____ packaging option to reduce costs.",
      choices: ["economic", "economical", "economy", "economically"], answer: 1,
      explanation: "economical 表示‘节省成本的、经济实惠的’，修饰 packaging option；economic 多指经济领域。",
      translation: "采购团队选择了一种经济实惠的包装方案来降低成本。", tags: ["economic-economical", "adjective"]
    },
    {
      id: "P5-426", difficulty: "600", category: "易混词", grammarTopic: "word-choice", grammarSubtopic: "economic-economical",
      prompt: "The report examines the _____ impact of the new trade agreement.",
      choices: ["economic", "economical", "economy", "economically"], answer: 0,
      explanation: "economic 表示‘经济方面的’，修饰 impact；economical 表示节省资源或费用。",
      translation: "报告分析了新贸易协议的经济影响。", tags: ["economic-economical", "adjective"]
    },
    {
      id: "P5-427", difficulty: "600", category: "易混词", grammarTopic: "word-choice", grammarSubtopic: "late-lately",
      prompt: "The company has _____ expanded its customer-support hours to include weekends.",
      choices: ["late", "lately", "latest", "lateness"], answer: 1,
      explanation: "has expanded 需要时间副词 lately，表示‘最近’；late 表示迟到或晚。",
      translation: "公司最近延长了客户支持时间，包含周末时段。", tags: ["late-lately", "adverb"]
    },
    {
      id: "P5-428", difficulty: "600", category: "易混词", grammarTopic: "word-choice", grammarSubtopic: "hard-hardly",
      prompt: "The technician worked _____ to restore the network before noon.",
      choices: ["hard", "hardly", "hardness", "harderly"], answer: 0,
      explanation: "worked 需要表示‘努力地’的副词 hard；hardly 表示‘几乎不’，意思相反。",
      translation: "技术员努力工作，以便在中午前恢复网络。", tags: ["hard-hardly", "adverb"]
    }
  ];

  questions.forEach((question) => {
    window.BUILTIN_BANK.push({
      ...question,
      part: "5",
      passage: "",
      audioText: "",
      formatType: "part5-sentence-completion",
      ...provenance,
      sourceNote
    });
  });
})();
