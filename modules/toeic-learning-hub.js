window.TOEIC_LEARNING_HUB = {
  grammarTopics: [
    {
      id: "sentence-core",
      level: "basic",
      title: "词性与句子骨架",
      parts: ["5", "6"],
      score: "400–600",
      summary: "先找主词与主要动词，再用空格位置判断要放名词、动词、形容词或副词。",
      rule: "S + V；S + V + O；S + linking verb + C",
      examples: [
        { en: "The revised schedule is available online.", zh: "修订后的时程可在在线查看。", note: "available 是主词补语。" },
        { en: "The committee carefully reviewed the proposal.", zh: "委员会仔细审查了提案。", note: "carefully 修饰动词 reviewed。" }
      ],
      pitfalls: ["冠词后通常接名词或形容词加名词。", "空格前后都有完整子句时，通常不是再补一个主要动词。"],
      matchTags: ["word-form", "noun", "verb", "adjective", "adverb"],
      matchCategories: ["词性", "词性判断", "名词", "动词", "形容词", "副词"]
    },
    {
      id: "subject-verb",
      level: "basic",
      title: "主词与动词一致",
      parts: ["5"],
      score: "400–600",
      summary: "真正主词可能被介词片语或关系子句隔开；动词要和核心主词一致。",
      rule: "Singular subject + singular verb；plural subject + plural verb",
      examples: [
        { en: "Each of the applicants is required to submit a résumé.", zh: "每位申请人都必须提交履历。", note: "核心主词 Each 是单数。" },
        { en: "The reports on the desk belong to Ms. Chen.", zh: "桌上的报告属于陈女士。", note: "核心主词 reports 是复数。" }
      ],
      pitfalls: ["of 后面的名词不一定是真正主词。", "Each、Every、Neither 通常视为单数。"],
      matchTags: ["subject-verb"],
      matchCategories: ["主动词一致", "主词动词一致", "be动词"]
    },
    {
      id: "tense-timeline",
      level: "basic",
      title: "时态与时间线索",
      parts: ["5", "6"],
      score: "500–700",
      summary: "用 by、since、before、already、next week 等时间线索建立事件先后，再选时态。",
      rule: "since + 过去时间 → present perfect；by + 未来时间 → future perfect",
      examples: [
        { en: "The team has completed three tests since Monday.", zh: "团队自周一起已完成三次测试。", note: "since 连接过去起点与现在。" },
        { en: "By Friday, the technician will have installed the new system.", zh: "技术人员将在周五前完成新系统安装。", note: "by Friday 对应未来完成式。" }
      ],
      pitfalls: ["by 不等于一定用完成式，仍要先判断参照时间。", "时间副词子句谈未来时，常用现在式代替 will。"],
      matchTags: ["tense", "present-perfect", "past-perfect", "future-perfect", "time-clause"],
      matchCategories: ["时态", "动词时态", "完成式", "未来完成式", "过去完成式"]
    },
    {
      id: "active-passive",
      level: "basic",
      title: "主动与被动语态",
      parts: ["5", "6"],
      score: "500–700",
      summary: "先问主词是执行动作，还是承受动作；被动语态必须保留 be + p.p. 结构。",
      rule: "active: S + V + O；passive: S + be + p.p. (+ by O)",
      examples: [
        { en: "The invoice was sent to the client yesterday.", zh: "发票昨天已寄给客户。", note: "invoice 承受寄送动作。" },
        { en: "The finance team sent the invoice yesterday.", zh: "财务团队昨天寄出了发票。", note: "finance team 执行动作。" }
      ],
      pitfalls: ["只有过去分词不等于完整被动，通常还需要 be。", "不及物动词通常不能直接改成被动。"],
      matchTags: ["passive", "past-participle"],
      matchCategories: ["被动语态", "分词", "分词形容词"]
    },
    {
      id: "pronouns-determiners",
      level: "basic",
      title: "代名词、限定词与数量词",
      parts: ["5", "6"],
      score: "400–650",
      summary: "看后面有没有名词、指涉对象是单数或复数，以及可数或不可数。",
      rule: "determiner + noun；pronoun 直接取代 noun phrase",
      examples: [
        { en: "Some employees work remotely, while others use the main office.", zh: "有些员工远端工作，另一些使用总公司。", note: "others 不再接名词。" },
        { en: "Each department has its own budget.", zh: "每个部门都有自己的预算。", note: "Each 与 its 都是单数。" }
      ],
      pitfalls: ["another 接单数名词；other 可接复数或不可数名词。", "few / a few 与 little / a little 的可数性不同。"],
      matchTags: ["quantifier", "pronoun"],
      matchCategories: ["代名词", "数量词", "限定词", "所有格", "代名词指涉"]
    },
    {
      id: "adjective-adverb",
      level: "basic",
      title: "形容词与副词位置",
      parts: ["5", "6"],
      score: "400–650",
      summary: "形容词修饰名词或作补语；副词修饰动词、形容词、副词或整句。",
      rule: "adjective + noun；linking verb + adjective；adverb + verb/adjective",
      examples: [
        { en: "The new scanner is highly efficient.", zh: "新扫描器效率很高。", note: "highly 修饰 efficient。" },
        { en: "The manager gave a clear explanation.", zh: "经理给了清楚的说明。", note: "clear 修饰名词 explanation。" }
      ],
      pitfalls: ["be、seem、become、remain 后常接形容词补语。", "friendly、costly、timely 虽以 -ly 结尾，常是形容词。"],
      matchTags: ["adjective", "adverb", "word-form"],
      matchCategories: ["形容词", "副词", "副词位置", "形容词补语", "语意副词"]
    },
    {
      id: "prepositions",
      level: "basic",
      title: "介词与片语介词",
      parts: ["5", "6"],
      score: "450–700",
      summary: "介词后接名词片语或 V-ing；先判断时间、地点、原因、让步或固定搭配。",
      rule: "preposition + noun / pronoun / V-ing",
      examples: [
        { en: "The report must be submitted by noon.", zh: "报告必须在中午前提交。", note: "by 表示截止点。" },
        { en: "Despite the delay, the store opened on time.", zh: "尽管延误，商店仍准时开门。", note: "despite 后接名词片语。" }
      ],
      pitfalls: ["during 后接名词；while 后接子句。", "because of 后接名词片语；because 后接完整子句。"],
      matchTags: ["preposition", "be-adj-prep", "despite", "concession"],
      matchCategories: ["介词", "片语介词", "时间介词", "介词搭配", "让步介词"]
    },
    {
      id: "connectors",
      level: "basic",
      title: "连接词与连接副词",
      parts: ["5", "6"],
      score: "500–700",
      summary: "先看空格两侧是否为完整子句，再依因果、转折、时间或条件选连接方式。",
      rule: "conjunction + clause；sentence; conjunctive adverb, sentence",
      examples: [
        { en: "The morning session is full, but seats remain in the afternoon.", zh: "上午场已满，但下午场仍有座位。", note: "but 连接两个对等子句。" },
        { en: "The morning session is full; however, seats remain in the afternoon.", zh: "上午场已满；不过，下午场仍有座位。", note: "however 前常用分号。" }
      ],
      pitfalls: ["连接副词不能只用逗号连接两个独立子句。", "unless 已含 if not 的否定概念。"],
      matchTags: ["connector", "conjunction", "transition", "contrast", "unless"],
      matchCategories: ["连接词", "连接副词", "时间连接词", "语意连接词", "相关连接词"]
    },
    {
      id: "gerund-infinitive",
      level: "basic",
      title: "动名词与不定词",
      parts: ["5", "6"],
      score: "500–750",
      summary: "依前方动词、形容词或句型决定接 V-ing、to V 或原形动词。",
      rule: "avoid/consider + V-ing；plan/decide + to V；make/let + O + V",
      examples: [
        { en: "The company plans to expand the pilot program.", zh: "公司计划扩大试办计划。", note: "plan 后接 to V。" },
        { en: "Please avoid sharing your password.", zh: "请避免分享密码。", note: "avoid 后接 V-ing。" }
      ],
      pitfalls: ["介词 to 后接 V-ing，例如 look forward to meeting。", "助动词后接原形，不接 to V。"],
      matchTags: ["gerund", "to-infinitive", "infinitive", "verb-pattern", "verb-form"],
      matchCategories: ["动名词", "不定词", "动词型态", "动词原形"]
    },
    {
      id: "comparison",
      level: "basic",
      title: "比较级、最高级与倍数",
      parts: ["5", "6"],
      score: "500–700",
      summary: "看到 than、of all、the two、as...as 等线索，先确认比较范围再选形式。",
      rule: "comparative + than；the + superlative；as + adjective/adverb + as",
      examples: [
        { en: "The updated application runs more smoothly than the previous version.", zh: "更新后的应用程序比前一版运作更顺畅。", note: "修饰 runs 要用副词比较级。" },
        { en: "This is the most efficient model in the series.", zh: "这是该系列中效率最高的型号。", note: "在完整范围中用最高级。" }
      ],
      pitfalls: ["两者比较常用比较级，不用最高级。", "比较对象必须对等，避免拿 company 和 sales 比。"],
      matchTags: ["comparative", "comparison"],
      matchCategories: ["比较级", "最高级", "比较结构", "比较与推论"]
    },
    {
      id: "relative-clauses",
      level: "advanced",
      title: "关系子句与关系词缺口",
      parts: ["5", "6"],
      score: "700–900",
      summary: "先找先行词，再检查关系子句缺主词、受词、所有格、时间或地点。",
      rule: "person: who/whom/whose；thing: which/that；place: where",
      examples: [
        { en: "The consultant who led the workshop will return next month.", zh: "主持工作坊的顾问下月会再来。", note: "子句缺主词，用 who。" },
        { en: "The office in which the records are stored is locked.", zh: "存放记录的办公室已上锁。", note: "介词后用 which。" }
      ],
      pitfalls: ["地点先行词不代表一定用 where，仍要看子句缺什么。", "whose 后面要接名词，表示所有关系。"],
      matchTags: ["relative-clause", "whose", "prep-relative", "where"],
      matchCategories: ["关系子句", "关系代名词", "介词关系代名词", "关系副词", "whose"]
    },
    {
      id: "noun-clauses",
      level: "advanced",
      title: "名词子句与间接问句",
      parts: ["5", "6"],
      score: "700–900",
      summary: "名词子句可以当主词、受词或补语；间接问句维持陈述句语序。",
      rule: "verb + whether/if/wh-word + S + V",
      examples: [
        { en: "Please confirm whether the client has approved the draft.", zh: "请确认客户是否已核准草稿。", note: "whether 子句作 confirm 的受词。" },
        { en: "We do not know when the shipment will arrive.", zh: "我们不知道货物何时会抵达。", note: "间接问句不用 will the shipment。" }
      ],
      pitfalls: ["间接问句不使用疑问句倒装。", "whether 可直接接 or not，正式文体通常比 if 更稳妥。"],
      matchTags: ["noun-clause", "whether"],
      matchCategories: ["名词子句", "同位语"]
    },
    {
      id: "participle-clauses",
      level: "advanced",
      title: "分词构句与分词形容词",
      parts: ["5", "6"],
      score: "700–900",
      summary: "分词构句的逻辑主词要和主句主词一致；主动用 V-ing，被动用 p.p.。",
      rule: "V-ing..., S + V；p.p...., S + V；having p.p...., S + V",
      examples: [
        { en: "Having reviewed the figures, the analyst revised the forecast.", zh: "审阅数据后，分析师修改了预测。", note: "review 发生在 revise 之前。" },
        { en: "Located near the airport, the hotel attracts business travelers.", zh: "饭店位于机场附近，因此吸引商务旅客。", note: "hotel 被 located。" }
      ],
      pitfalls: ["分词片语的执行者不能无故换成别人。", "人感到 excited；事物令人 exciting。"],
      matchTags: ["participle-clause", "participle", "present-participle", "past-participle", "perfect-participle"],
      matchCategories: ["分词构句", "分词", "分词片语", "分词形容词"]
    },
    {
      id: "conditionals-subjunctive",
      level: "advanced",
      title: "条件句与假设语气",
      parts: ["5", "6"],
      score: "750–950",
      summary: "分清真实条件、与现在相反、与过去相反，以及 suggest/recommend 后的原形假设语气。",
      rule: "If + past, would + V；If + had p.p., would have p.p.；recommend that S + V",
      examples: [
        { en: "If the system were more reliable, we would expand the pilot.", zh: "如果系统更可靠，我们就会扩大试办。", note: "与现在事实相反。" },
        { en: "The consultant recommended that the policy be revised.", zh: "顾问建议修订该政策。", note: "recommend 后用原形 be。" }
      ],
      pitfalls: ["条件子句内通常不直接用 would。", "正式假设语气中，所有主词都可用 were。"],
      matchTags: ["subjunctive", "condition", "past-unreal", "mandative-subjunctive"],
      matchCategories: ["假设语气", "条件句", "倒装假设", "倒装条件"]
    },
    {
      id: "inversion",
      level: "advanced",
      title: "否定与限制语置首倒装",
      parts: ["5"],
      score: "800–950",
      summary: "先还原正常语序；有 be 或助动词就直接搬移，一般动词才补 do/does/did。",
      rule: "Negative/restrictive phrase + auxiliary/be + S + main verb",
      examples: [
        { en: "Not until the final inspection was the building open to the public.", zh: "直到最终检查完成，建筑才对外开放。", note: "空格后已有 the building，不能再补 it。" },
        { en: "Rarely do we receive so many applications.", zh: "我们很少收到这么多申请。", note: "一般动词 receive 需要 do-support。" }
      ],
      pitfalls: ["空格后已有主词时，不能再补代名词造成双主词。", "Only 后接单一名词不一定倒装；置首的是限制副词片语才会触发。"],
      matchTags: ["inversion", "negative-fronting", "restrictive-fronting", "do-support", "be-inversion", "conditional-inversion"],
      matchCategories: ["倒装句", "倒装", "倒装条件", "倒装假设"]
    },
    {
      id: "parallelism",
      level: "advanced",
      title: "平行结构与相关连接词",
      parts: ["5", "6"],
      score: "700–900",
      summary: "and、or、but、both...and、not only...but also 两侧的词性与结构要对称。",
      rule: "A and B；both A and B；not only A but also B",
      examples: [
        { en: "The role requires planning projects, tracking costs, and reporting results.", zh: "此职务需要规划专案、追踪成本并报告成果。", note: "三项都用 V-ing。" },
        { en: "The update is both faster and more secure.", zh: "此次更新速度更快，也更安全。", note: "both 两侧都是形容词比较概念。" }
      ],
      pitfalls: ["不要混用 to V、V-ing 与完整子句。", "not only 置于句首时，前半句可能需要倒装。"],
      matchTags: ["parallelism", "not-only"],
      matchCategories: ["平行结构", "相关连接词"]
    },
    {
      id: "reduced-clauses",
      level: "advanced",
      title: "关系子句与副词子句省略",
      parts: ["5", "6"],
      score: "800–950",
      summary: "关系代名词加 be 可省略；副词子句省略时，从属子句与主句通常要有相同主词。",
      rule: "noun + (who/which is) V-ing/p.p.；when/while + V-ing/p.p.",
      examples: [
        { en: "Employees working remotely must use the secure portal.", zh: "远端工作的员工必须使用安全入口网站。", note: "working = who are working。" },
        { en: "When completed, the form should be sent to Human Resources.", zh: "表格填妥后应送交人资部。", note: "when it is completed 的省略。" }
      ],
      pitfalls: ["省略后仍要能找回合理主词。", "主动关系用 V-ing，被动关系用 p.p.。"],
      matchTags: ["reduced-clause", "participle-clause"],
      matchCategories: ["省略关系子句", "省略副词子句"]
    },
    {
      id: "logical-concession",
      level: "advanced",
      title: "让步、对比与篇章逻辑",
      parts: ["5", "6"],
      score: "700–900",
      summary: "高分题常同时测句法与语意；先判断后方结构，再判断因果、让步、例外或转折。",
      rule: "although + clause；despite + noun/V-ing；however links sentences",
      examples: [
        { en: "Although demand increased, the company did not raise prices.", zh: "虽然需求增加，公司并未调高价格。", note: "although 后接完整子句。" },
        { en: "Despite receiving more orders, the factory met every deadline.", zh: "尽管接到更多订单，工厂仍达成每个期限。", note: "despite 后接 V-ing。" }
      ],
      pitfalls: ["although 与 but 不在同一组主从句中重复使用。", "however 是连接副词，标点不能照连接词处理。"],
      matchTags: ["concession", "contrast", "transition", "logic", "unless"],
      matchCategories: ["让步连接词", "让步介词", "让步逻辑", "语意连接词", "例外条件"]
    }
  ],
  collocationCategories: {
    meetings: "会议与专案",
    operations: "营运与行政",
    hr: "人资与职涯",
    finance: "财务与采购",
    customer: "顾客服务",
    travel: "差旅与交通"
  },
  collocations: [
    { phrase: "schedule a meeting", zh: "安排会议", category: "meetings", pattern: "verb + noun", parts: ["3", "5", "7"], example: "We scheduled a meeting with the regional managers." },
    { phrase: "attend a meeting", zh: "出席会议", category: "meetings", pattern: "verb + noun", parts: ["2", "3", "5"], example: "All department heads must attend the meeting." },
    { phrase: "hold a meeting", zh: "举行会议", category: "meetings", pattern: "verb + noun", parts: ["4", "5", "7"], example: "The committee will hold a meeting on Thursday." },
    { phrase: "take minutes", zh: "做会议记录", category: "meetings", pattern: "verb + noun", parts: ["3", "5"], example: "Ms. Lin volunteered to take minutes during the meeting." },
    { phrase: "reach an agreement", zh: "达成协议", category: "meetings", pattern: "verb + noun", parts: ["3", "5", "7"], example: "The two companies reached an agreement yesterday." },
    { phrase: "make a decision", zh: "做出决定", category: "meetings", pattern: "verb + noun", parts: ["2", "3", "5"], example: "The board will make a final decision next week." },
    { phrase: "give a presentation", zh: "进行简报", category: "meetings", pattern: "verb + noun", parts: ["3", "4", "5"], example: "The analyst will give a presentation on sales trends." },
    { phrase: "meet a deadline", zh: "如期完成；赶上期限", category: "meetings", pattern: "verb + noun", parts: ["3", "5", "7"], example: "The design team worked late to meet the deadline." },

    { phrase: "place an order", zh: "下订单", category: "operations", pattern: "verb + noun", parts: ["2", "3", "5", "7"], example: "Customers can place an order through the mobile app." },
    { phrase: "process an order", zh: "处理订单", category: "operations", pattern: "verb + noun", parts: ["3", "5", "7"], example: "The warehouse processed the order this morning." },
    { phrase: "cancel an order", zh: "取消订单", category: "operations", pattern: "verb + noun", parts: ["2", "5", "7"], example: "Contact customer service to cancel an order." },
    { phrase: "conduct an inspection", zh: "进行检查", category: "operations", pattern: "verb + noun", parts: ["4", "5", "7"], example: "A safety officer will conduct an inspection on Monday." },
    { phrase: "perform maintenance", zh: "执行维护", category: "operations", pattern: "verb + noun", parts: ["4", "5", "7"], example: "Technicians perform maintenance every three months." },
    { phrase: "file a report", zh: "提交；建档报告", category: "operations", pattern: "verb + noun", parts: ["3", "5", "7"], example: "Employees must file a report after a safety incident." },
    { phrase: "reduce costs", zh: "降低成本", category: "operations", pattern: "verb + noun", parts: ["4", "5", "7"], example: "The automated system should reduce operating costs." },
    { phrase: "increase efficiency", zh: "提升效率", category: "operations", pattern: "verb + noun", parts: ["4", "5", "7"], example: "The new workflow increased production efficiency." },

    { phrase: "apply for a position", zh: "应征职位", category: "hr", pattern: "verb + preposition + noun", parts: ["3", "5", "7"], example: "Candidates may apply for the position online." },
    { phrase: "meet the qualifications", zh: "符合资格", category: "hr", pattern: "verb + noun", parts: ["5", "7"], example: "Applicants must meet the qualifications listed in the notice." },
    { phrase: "gain experience", zh: "累积经验", category: "hr", pattern: "verb + noun", parts: ["3", "5", "7"], example: "The internship helps students gain practical experience." },
    { phrase: "submit an application", zh: "提交申请", category: "hr", pattern: "verb + noun", parts: ["4", "5", "7"], example: "Submit an application before the end of the month." },
    { phrase: "conduct an interview", zh: "进行面试", category: "hr", pattern: "verb + noun", parts: ["3", "5", "7"], example: "The hiring manager will conduct the interview." },
    { phrase: "hire additional staff", zh: "增聘人员", category: "hr", pattern: "verb + noun", parts: ["3", "5", "7"], example: "The branch plans to hire additional staff for the summer." },
    { phrase: "attend a training session", zh: "参加培训课程", category: "hr", pattern: "verb + noun", parts: ["2", "4", "5"], example: "New employees must attend a training session." },
    { phrase: "take leave", zh: "请假", category: "hr", pattern: "verb + noun", parts: ["2", "3", "5"], example: "Staff members should notify their manager before taking leave." },

    { phrase: "issue an invoice", zh: "开立发票", category: "finance", pattern: "verb + noun", parts: ["3", "5", "7"], example: "The supplier will issue an invoice after delivery." },
    { phrase: "make a payment", zh: "付款", category: "finance", pattern: "verb + noun", parts: ["2", "5", "7"], example: "Customers can make a payment by credit card." },
    { phrase: "submit an expense report", zh: "提交费用报告", category: "finance", pattern: "verb + noun", parts: ["3", "5", "7"], example: "Submit an expense report within ten business days." },
    { phrase: "receive a refund", zh: "收到退款", category: "finance", pattern: "verb + noun", parts: ["2", "5", "7"], example: "You will receive a refund within one week." },
    { phrase: "annual budget", zh: "年度预算", category: "finance", pattern: "adjective + noun", parts: ["4", "5", "7"], example: "The committee approved the annual budget." },
    { phrase: "sales figures", zh: "销售数据", category: "finance", pattern: "noun + noun", parts: ["3", "5", "7"], example: "The analyst reviewed the quarterly sales figures." },
    { phrase: "offer a discount", zh: "提供折扣", category: "finance", pattern: "verb + noun", parts: ["3", "5", "7"], example: "The store offers a discount to members." },
    { phrase: "cover the cost", zh: "负担费用", category: "finance", pattern: "verb + noun", parts: ["3", "5", "7"], example: "The company will cover the cost of transportation." },

    { phrase: "handle a complaint", zh: "处理客诉", category: "customer", pattern: "verb + noun", parts: ["2", "3", "5"], example: "The supervisor handled the complaint professionally." },
    { phrase: "provide assistance", zh: "提供协助", category: "customer", pattern: "verb + noun", parts: ["2", "4", "5"], example: "Staff members are available to provide assistance." },
    { phrase: "confirm a reservation", zh: "确认预约", category: "customer", pattern: "verb + noun", parts: ["2", "3", "7"], example: "Please call the restaurant to confirm your reservation." },
    { phrase: "respond to an inquiry", zh: "回复询问", category: "customer", pattern: "verb + preposition + noun", parts: ["3", "5", "7"], example: "Our support team responds to inquiries within one day." },
    { phrase: "request a replacement", zh: "要求更换品", category: "customer", pattern: "verb + noun", parts: ["2", "3", "7"], example: "The customer requested a replacement for the damaged unit." },
    { phrase: "return an item", zh: "退回商品", category: "customer", pattern: "verb + noun", parts: ["2", "5", "7"], example: "Use the original packaging to return an item." },
    { phrase: "customer satisfaction", zh: "顾客满意度", category: "customer", pattern: "noun + noun", parts: ["4", "5", "7"], example: "The survey measures customer satisfaction." },
    { phrase: "service charge", zh: "服务费", category: "customer", pattern: "noun + noun", parts: ["3", "5", "7"], example: "A ten-percent service charge is included in the bill." },

    { phrase: "book a flight", zh: "预订航班", category: "travel", pattern: "verb + noun", parts: ["2", "3", "5"], example: "The assistant booked a flight for the sales director." },
    { phrase: "catch a train", zh: "赶上火车；搭火车", category: "travel", pattern: "verb + noun", parts: ["2", "3", "5"], example: "We need to leave now to catch the train." },
    { phrase: "boarding pass", zh: "登机证", category: "travel", pattern: "noun + noun", parts: ["2", "4", "7"], example: "Passengers should show their boarding pass at the gate." },
    { phrase: "departure time", zh: "出发时间", category: "travel", pattern: "noun + noun", parts: ["2", "4", "7"], example: "Check the departure time before leaving the hotel." },
    { phrase: "check in", zh: "报到；办理入住", category: "travel", pattern: "phrasal verb", parts: ["2", "3", "4"], example: "Conference attendees can check in at the lobby kiosk." },
    { phrase: "baggage claim", zh: "行李提领区", category: "travel", pattern: "noun + noun", parts: ["2", "4", "7"], example: "Meet the driver outside the baggage claim area." },
    { phrase: "travel itinerary", zh: "旅行行程表", category: "travel", pattern: "noun + noun", parts: ["3", "5", "7"], example: "The updated travel itinerary was sent by email." },
    { phrase: "arrange transportation", zh: "安排交通", category: "travel", pattern: "verb + noun", parts: ["2", "3", "5"], example: "The hotel can arrange transportation to the airport." }
  ],
  resources: [
    {
      title: "Writing Guide with Handbook",
      provider: "OpenStax",
      access: "开放授权",
      license: "CC BY-NC-SA 4.0",
      topic: "完整英文写作与语法手册",
      description: "可查句子结构、动词、代名词、标点与常见句病；适合系统化复习。",
      url: "https://openstax.org/books/writing-guide/pages/handbook"
    },
    {
      title: "English Grammar Collection",
      provider: "LibreTexts",
      access: "开放授权",
      license: "CC BY-NC-SA 4.0（除非个别页面另注）",
      topic: "时态与平行结构互动教材",
      description: "收录 verb tenses、tense consistency 与 parallel structure 等互动资源。",
      url: "https://studio.libretexts.org/collection/29190?page=1"
    },
    {
      title: "LearnEnglish Grammar",
      provider: "British Council",
      access: "免费教材",
      license: "网站内容保留著作权",
      topic: "A1–C1 分级语法与互动练习",
      description: "依 A1–A2、B1–B2、C1 分级，提供说明、例句与互动练习。",
      url: "https://learnenglish.britishcouncil.org/free-resources/grammar"
    },
    {
      title: "English Example Sentences",
      provider: "Tatoeba",
      access: "开放语料",
      license: "文字默认 CC BY 2.0 FR；个别内容可能另有授权",
      topic: "例句与翻译语料",
      description: "适合查单词和搭配词在句子中的用法；使用或再散布前应核对个别句子授权与质量。",
      url: "https://tatoeba.org/en/"
    },
    {
      title: "Pronunciation List of English Words",
      provider: "Wiktionary",
      access: "开放资源",
      license: "CC BY-SA / GFDL；音频授权依文件页",
      topic: "常用字 IPA 与发音音频",
      description: "整理常用英文单词的 IPA 与音频，可与本站 KK／IPA 显示交叉查核。",
      url: "https://en.wiktionary.org/wiki/Appendix:Pronunciation_list_of_English_words"
    },
    {
      title: "TOEIC Test Preparation Materials",
      provider: "ETS",
      access: "官方免费样题",
      license: "ETS 保留著作权，仅链接官方页面",
      topic: "题型说明、手册与官方 sample test",
      description: "用来核对正式考试结构与官方示例；本站不复制或导入未授权试题。",
      url: "https://www.in.ets.org/toeic/resources/prepare.html"
    }
  ]
};
