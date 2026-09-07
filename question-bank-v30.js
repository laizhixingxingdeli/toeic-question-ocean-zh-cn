(() => {
  const grammarSource = "Original advanced grammar simulation item for v3.0.0.";
  const grammarItems = [
    {
      id: "P5-285",
      category: "省略关系子句",
      prompt: "Employees _____ at remote construction sites must complete the safety module before arrival.",
      choices: ["worked", "working", "work", "to work"],
      answer: 1,
      explanation: "working at remote construction sites 是 who work at remote construction sites 的省略形式。employees 主动在工地工作，因此使用现在分词 working。",
      translation: "在偏远工地工作的员工必须在抵达前完成安全课程。",
      tags: ["reduced-clause", "present-participle"]
    },
    {
      id: "P5-286",
      category: "省略关系子句",
      prompt: "The mobile application, _____ in March, now supports biometric sign-in.",
      choices: ["launching", "launched", "launch", "to launch"],
      answer: 1,
      explanation: "launched in March 省略了 which was launched in March。application 是被推出，使用过去分词 launched。",
      translation: "这款于三月推出的行动应用程序现在支援生物辨识登录。",
      tags: ["reduced-clause", "past-participle", "technology"]
    },
    {
      id: "P5-287",
      category: "省略副词子句",
      prompt: "Once _____ by the legal department, the agreement will be sent to the client.",
      choices: ["approval", "approving", "approved", "approve"],
      answer: 2,
      explanation: "Once approved 省略了 Once it is approved。agreement 与 approve 是被动关系，因此用过去分词 approved。",
      translation: "协议一经法务部核准，就会寄给客户。",
      tags: ["reduced-clause", "past-participle", "passive"]
    },
    {
      id: "P5-288",
      category: "分词片语",
      prompt: "_____ within walking distance of the convention center, the hotel is popular with exhibitors.",
      choices: ["Locating", "Located", "To locate", "Location"],
      answer: 1,
      explanation: "the hotel is located... 为被动状态，句首省略主词与 be 动词后使用 Located。",
      translation: "这家饭店位于会议中心步行可达之处，因此很受参展商欢迎。",
      tags: ["reduced-clause", "past-participle", "location"]
    },
    {
      id: "P5-289",
      category: "省略关系子句",
      prompt: "Customers _____ to participate in the beta test will receive setup instructions by e-mail.",
      choices: ["invite", "inviting", "invited", "invitation"],
      answer: 2,
      explanation: "invited to participate 省略了 who are invited to participate。customers 是被邀请的对象，因此用过去分词 invited。",
      translation: "受邀参加测试版试用的顾客将通过电子邮件收到设置说明。",
      tags: ["reduced-clause", "past-participle", "technology"]
    },
    {
      id: "P5-290",
      category: "省略副词子句",
      prompt: "While _____ the replacement battery, the technician noticed a damaged connector.",
      choices: ["installing", "installed", "installation", "installs"],
      answer: 0,
      explanation: "While installing 省略了 While the technician was installing。technician 主动安装电池，因此用现在分词 installing。",
      translation: "技术人员安装替换电池时，注意到一个受损的接头。",
      tags: ["reduced-clause", "present-participle"]
    },
    {
      id: "P5-291",
      category: "省略副词子句",
      prompt: "Unless _____ otherwise in writing, all quotations remain valid for thirty days.",
      choices: ["state", "stating", "stated", "statement"],
      answer: 2,
      explanation: "Unless stated otherwise 省略了 Unless it is stated otherwise，是正式商务文件常见的被动省略句。",
      translation: "除非另有书面说明，所有报价的有效期均为三十天。",
      tags: ["reduced-clause", "past-participle", "formal-register"]
    },
    {
      id: "P5-292",
      category: "省略关系子句",
      prompt: "The files _____ in the encrypted folder can be accessed only by project leaders.",
      choices: ["storing", "stored", "store", "to store"],
      answer: 1,
      explanation: "stored in the encrypted folder 省略了 that are stored...。files 是被存储，因此使用过去分词 stored。",
      translation: "存储在加密文件夹中的文件只有专案主管可以存取。",
      tags: ["reduced-clause", "past-participle", "security"]
    },
    {
      id: "P5-293",
      category: "省略副词子句",
      prompt: "When _____ on a tablet, the dashboard automatically rearranges its panels.",
      choices: ["viewing", "viewed", "views", "to view"],
      answer: 1,
      explanation: "When viewed on a tablet 省略了 When it is viewed on a tablet。dashboard 是被观看，使用过去分词 viewed。",
      translation: "仪表板在平板上检视时，会自动重新排列面板。",
      tags: ["reduced-clause", "past-participle", "technology"]
    },
    {
      id: "P5-294",
      category: "假设语气",
      prompt: "The auditor recommended that each branch _____ its access records every quarter.",
      choices: ["reviews", "reviewed", "review", "reviewing"],
      answer: 2,
      explanation: "recommend that + 主词 + 原形动词是要求／建议类假设语气，因此使用 review，不随主词 each branch 加 -s。",
      translation: "稽核员建议每间分公司每季检查其存取记录。",
      tags: ["subjunctive", "mandative-subjunctive"]
    },
    {
      id: "P5-295",
      category: "假设语气",
      prompt: "It is essential that backup copies _____ in a location separate from the main server.",
      choices: ["are stored", "be stored", "stored", "will store"],
      answer: 1,
      explanation: "It is essential that... 后使用原形假设语气；copies 与 store 是被动关系，所以用 be stored。",
      translation: "备份副本必须存放在与主服务器不同的位置。",
      tags: ["subjunctive", "passive", "technology"]
    },
    {
      id: "P5-296",
      category: "假设语气",
      prompt: "Ms. Ahmed requested that the vendor _____ the delivery schedule before noon.",
      choices: ["revises", "revised", "revise", "will revise"],
      answer: 2,
      explanation: "request that + 主词 + 原形动词，表示正式要求，因此使用 revise。",
      translation: "Ahmed 女士要求供应商在中午前修订交货时程。",
      tags: ["subjunctive", "mandative-subjunctive"]
    },
    {
      id: "P5-297",
      category: "假设语气",
      prompt: "It is vital that every access request _____ by two supervisors.",
      choices: ["approves", "be approved", "is approving", "approved"],
      answer: 1,
      explanation: "It is vital that... 后用原形假设语气；request 是被核准，故为 be approved。",
      translation: "每项存取申请都必须由两名主管核准。",
      tags: ["subjunctive", "passive", "security"]
    },
    {
      id: "P5-298",
      category: "假设语气",
      prompt: "The consultant suggested that the launch date _____ until the security review was complete.",
      choices: ["postponed", "be postponed", "is postponed", "postponing"],
      answer: 1,
      explanation: "suggest that... 采原形假设语气；launch date 与 postpone 是被动关系，因此使用 be postponed。",
      translation: "顾问建议将上线日期延后到安全审查完成后。",
      tags: ["subjunctive", "passive", "security"]
    },
    {
      id: "P5-299",
      category: "假设语气",
      prompt: "The policy requires that no visitor _____ unattended in the laboratory.",
      choices: ["remains", "remain", "remained", "remaining"],
      answer: 1,
      explanation: "require that + 主词 + 原形动词，因此 no visitor 后仍使用 remain。",
      translation: "政策要求任何访客都不得在实验室内无人陪同。",
      tags: ["subjunctive", "mandative-subjunctive", "policy"]
    },
    {
      id: "P5-300",
      category: "假设语气",
      prompt: "If the prototype _____ more reliable, the company would demonstrate it at the trade fair.",
      choices: ["is", "were", "has been", "will be"],
      answer: 1,
      explanation: "主句 would demonstrate 表示与现在情况相反或可能性低的假设；be 动词正式使用 were。",
      translation: "如果这个原型更可靠，公司就会在商展中展示它。",
      tags: ["subjunctive", "present-unreal"]
    },
    {
      id: "P5-301",
      category: "假设语气",
      prompt: "The manager asked that the confidential draft _____ after the meeting.",
      choices: ["destroyed", "be destroyed", "is destroyed", "destroys"],
      answer: 1,
      explanation: "ask that... 表正式要求，后接原形假设语气；draft 是被销毁，故选 be destroyed。",
      translation: "经理要求会议结束后销毁机密草稿。",
      tags: ["subjunctive", "passive", "security"]
    },
    {
      id: "P5-302",
      category: "假设语气",
      prompt: "It was proposed that the unused office _____ into a customer training room.",
      choices: ["convert", "be converted", "converted", "is converting"],
      answer: 1,
      explanation: "It was proposed that... 后采原形假设语气；office 是被改建，因此用 be converted。",
      translation: "有人提议将闲置办公室改建成顾客培训室。",
      tags: ["subjunctive", "passive", "proposal"]
    },
    {
      id: "P5-303",
      category: "分词构句",
      prompt: "_____ the revised budget, the committee approved the project without further discussion.",
      choices: ["Reviewing", "Having reviewed", "Reviewed", "To reviewing"],
      answer: 1,
      explanation: "先审阅预算，之后才核准专案。Having + p.p. 表示分词构句的动作早于主句，因此选 Having reviewed。",
      translation: "审阅修订后的预算后，委员会未再讨论便核准了专案。",
      tags: ["participle-clause", "perfect-participle"]
    },
    {
      id: "P5-304",
      category: "分词构句",
      prompt: "Not _____ the building's access code, the courier called the reception desk.",
      choices: ["known", "knowing", "know", "to know"],
      answer: 1,
      explanation: "courier 主动知道／不知道密码，否定分词构句用 Not knowing。",
      translation: "由于不知道大楼门禁密码，快递员打电话给接待柜台。",
      tags: ["participle-clause", "present-participle", "cause"]
    },
    {
      id: "P5-305",
      category: "分词构句",
      prompt: "_____ for high-volume transactions, the new payment system can process requests within seconds.",
      choices: ["Designing", "Designed", "Having designed", "Design"],
      answer: 1,
      explanation: "payment system 是被设计来处理大量交易，使用过去分词 Designed 作被动分词构句。",
      translation: "这套新付款系统专为大量交易设计，可在数秒内处理请求。",
      tags: ["participle-clause", "past-participle", "technology"]
    },
    {
      id: "P5-306",
      category: "分词构句",
      prompt: "_____ with the previous model, the updated scanner uses considerably less power.",
      choices: ["Comparing", "Compared", "Compare", "Having compare"],
      answer: 1,
      explanation: "Compared with... 是固定的被动分词片语，表示「与……相比」。scanner 是被拿来比较的对象。",
      translation: "与前一款相比，更新后的扫描器耗电量明显较低。",
      tags: ["participle-clause", "past-participle", "comparison"]
    },
    {
      id: "P5-307",
      category: "分词构句",
      prompt: "_____ the encrypted portal, employees can submit expense documents from any branch.",
      choices: ["Used", "Using", "Use", "Having used"],
      answer: 1,
      explanation: "employees 主动使用 portal，且使用与提交同时发生，因此用现在分词 Using。",
      translation: "员工可使用加密入口网站，从任何分公司提交费用文件。",
      tags: ["participle-clause", "present-participle", "technology"]
    },
    {
      id: "P5-308",
      category: "分词构句",
      prompt: "_____ of the route change in advance, the driver avoided the closed bridge.",
      choices: ["Having been notified", "Notifying", "Having notified", "To notify"],
      answer: 0,
      explanation: "driver 先被通知，之后避开封闭桥梁。用 Having been + p.p. 同时表达先发生与被动。",
      translation: "司机事先收到路线变更通知，因此避开了封闭的桥梁。",
      tags: ["participle-clause", "perfect-participle", "passive"]
    },
    {
      id: "P5-309",
      category: "分词构句",
      prompt: "_____ with an unexpected shortage, the manufacturer contacted two alternative suppliers.",
      choices: ["Facing", "Faced", "Having face", "To facing"],
      answer: 1,
      explanation: "be faced with 是「面临」的固定结构，省略 be 后成为 Faced with...。",
      translation: "面临突发短缺，制造商联络了两家替代供应商。",
      tags: ["participle-clause", "past-participle", "collocation"]
    },
    {
      id: "P5-310",
      category: "分词构句",
      prompt: "_____ on three years of usage data, the forecast predicts a steady increase in demand.",
      choices: ["Basing", "Based", "Having base", "To base"],
      answer: 1,
      explanation: "the forecast is based on data，省略 be 动词后使用 Based on...。forecast 与 base 是被动关系。",
      translation: "这项预测以三年的使用资料为基础，预计需求将稳定成长。",
      tags: ["participle-clause", "past-participle", "data"]
    },
    {
      id: "P5-311",
      category: "分词构句",
      prompt: "_____ all required safety checks, the engineers authorized the system restart.",
      choices: ["Completed", "Completing", "Having completed", "To completing"],
      answer: 2,
      explanation: "工程师先完成检查，才授权重新启动。Having completed 清楚表示先后顺序。",
      translation: "完成所有必要的安全检查后，工程师核准重新启动系统。",
      tags: ["participle-clause", "perfect-participle", "sequence"]
    },
    {
      id: "P5-312",
      category: "平行结构",
      prompt: "The new routing system will not only reduce delivery time but also _____ fuel efficiency.",
      choices: ["improving", "improvement", "improve", "improved"],
      answer: 2,
      explanation: "not only reduce... but also improve... 要保持原形动词平行，因此选 improve。",
      translation: "新的路线系统不仅会缩短配送时间，也会提高燃油效率。",
      tags: ["parallelism", "not-only"]
    },
    {
      id: "P5-313",
      category: "平行结构",
      prompt: "The coordinator is responsible for scheduling interviews, monitoring attendance, and _____ final reports.",
      choices: ["prepare", "prepared", "preparing", "preparation"],
      answer: 2,
      explanation: "介词 for 后的三项工作为 scheduling、monitoring、preparing，必须保持 V-ing 平行。",
      translation: "协调员负责安排面试、追踪出席情况及准备最终报告。",
      tags: ["parallelism", "gerund"]
    },
    {
      id: "P5-314",
      category: "平行结构",
      prompt: "The revised dashboard is both accurate and _____ to interpret.",
      choices: ["easily", "ease", "easy", "easier"],
      answer: 2,
      explanation: "both A and B 连接相同语法角色；accurate 是形容词，因此 B 也用形容词 easy。",
      translation: "修订后的仪表板既准确又容易解读。",
      tags: ["parallelism", "correlative-conjunction"]
    },
    {
      id: "P5-315",
      category: "平行结构",
      prompt: "Applicants may either upload the certificate online or _____ a printed copy in person.",
      choices: ["submitting", "submitted", "submit", "submission"],
      answer: 2,
      explanation: "either upload... or submit... 连接两个原形动词，故使用 submit。",
      translation: "申请人可以在在线上传证书，或亲自提交纸本。",
      tags: ["parallelism", "either-or"]
    },
    {
      id: "P5-316",
      category: "平行结构",
      prompt: "The initiative aims to shorten waiting times, reduce paperwork, and _____ customer satisfaction.",
      choices: ["improves", "improved", "improving", "improve"],
      answer: 3,
      explanation: "aims to 后接三个平行原形动词：shorten、reduce、improve。",
      translation: "这项计划旨在缩短等候时间、减少文书作业并提高顾客满意度。",
      tags: ["parallelism", "infinitive"]
    },
    {
      id: "P5-317",
      category: "平行结构",
      prompt: "The new approval process is faster than the previous one and _____ to audit.",
      choices: ["easily", "easiest", "easier", "ease"],
      answer: 2,
      explanation: "faster 与 easier 都是比较级形容词，平行描述 new approval process。",
      translation: "新的核准流程比旧流程更快，也更容易稽核。",
      tags: ["parallelism", "comparative"]
    },
    {
      id: "P5-318",
      category: "平行结构",
      prompt: "The board will decide whether the company renews the lease or _____ to a smaller office.",
      choices: ["relocating", "relocated", "relocates", "relocation"],
      answer: 2,
      explanation: "whether A or B 连接两个子句；前半是 the company renews，后半省略相同主词后仍需第三人称单数 relocates。",
      translation: "董事会将决定公司要续租，还是搬到较小的办公室。",
      tags: ["parallelism", "whether-or"]
    },
    {
      id: "P5-319",
      category: "平行结构",
      prompt: "The role requires preparing budgets, negotiating contracts, and _____ vendor performance.",
      choices: ["evaluate", "evaluating", "evaluated", "evaluation"],
      answer: 1,
      explanation: "requires 后列举三项工作，preparing、negotiating、evaluating 必须保持 V-ing 平行。",
      translation: "这个职位需要编制预算、洽谈合约及评估供应商表现。",
      tags: ["parallelism", "gerund"]
    },
    {
      id: "P5-320",
      category: "平行结构",
      prompt: "The report was praised for its clear organization, concise language, and _____ recommendations.",
      choices: ["practically", "practice", "practical", "practiced"],
      answer: 2,
      explanation: "clear、concise、practical 都是形容词，分别修饰 organization、language、recommendations，形成平行名词片语。",
      translation: "这份报告因组织清楚、语言精简及建议实用而受到肯定。",
      tags: ["parallelism", "adjective"]
    }
  ];

  window.BUILTIN_BANK.push(...grammarItems.map((item) => ({
    ...item,
    part: "5",
    difficulty: "800",
    passage: "",
    audioText: "",
    tags: ["part5", "grammar", "advanced-grammar", ...item.tags],
    answerAudit: item.choices[item.answer],
    sourceNote: grammarSource
  })));

  const readingSource = "Original evidence-annotated reading literacy simulation set for v3.0.0.";
  const pushReadingSet = ({ groupId, category, skill, passage, items, tags = [] }) => {
    window.BUILTIN_BANK.push(...items.map((item, index) => ({
      ...item,
      id: `${groupId}-Q${index + 1}`,
      part: "7",
      difficulty: item.difficulty || "800",
      category,
      passage,
      audioText: "",
      translation: item.translation || "请依据文件中的明确线索选出最佳答案。",
      tags: ["part7", "reading", "literacy-core", "human-reviewed", skill, ...tags, ...(item.tags || [])],
      groupId,
      literacySkill: skill,
      answerAudit: item.choices[item.answer],
      sourceNote: readingSource
    })));
  };

  pushReadingSet({
    groupId: "P7-R71",
    category: "政策公告",
    skill: "条件例外",
    tags: ["policy", "condition", "exception"],
    passage: `Hybrid Work Access Policy

Employees may work from a branch other than their assigned office up to six days per month. They must reserve a workstation by 4 P.M. on the previous business day. Same-day reservations are permitted only when a manager confirms that the visit is related to an urgent client request. Staff attending scheduled training do not need to use the workstation system; the Learning Department reserves seats for them automatically. However, anyone extending a training visit for personal work must book the additional time separately.`,
    items: [
      {
        prompt: "What is the maximum number of days an employee may normally work from another branch each month?",
        choices: ["Four days", "Six days", "Eight days", "Ten days"],
        answer: 1,
        explanation: "政策第一句直接规定每月上限为 six days。",
        evidence: "Employees may work from a branch other than their assigned office up to six days per month.",
        evidenceLocation: "第 1 句｜一般规则",
        choiceNotes: ["把预约截止时间 4 P.M. 误当成天数。", "正解：up to six days 明确给出每月上限。", "文件没有八天的规定。", "文件没有十天的规定。"]
      },
      {
        prompt: "Under what condition is a same-day workstation reservation allowed?",
        choices: ["The employee is attending scheduled training", "The branch has more than six empty desks", "A manager confirms an urgent client-related visit", "The employee arrives before 4 P.M."],
        answer: 2,
        explanation: "only when 引出唯一允许当日预约的条件：主管确认是紧急客户需求。",
        evidence: "Same-day reservations are permitted only when a manager confirms that the visit is related to an urgent client request.",
        evidenceLocation: "第 3 句｜only when 限制条件",
        choiceNotes: ["训练人员根本不必使用预约系统，不是当日预约条件。", "文件没有以空桌数作为条件。", "正解：主管确认且与紧急客户需求有关。", "4 P.M. 是前一个工作日的截止时间，不是到访当天。"]
      },
      {
        prompt: "Who does NOT need to reserve a workstation through the system?",
        choices: ["Staff attending scheduled training", "Employees working on urgent client requests", "Managers visiting another branch", "Anyone staying after a training session"],
        answer: 0,
        explanation: "scheduled training 是明确例外，座位由 Learning Department 自动保留。",
        evidence: "Staff attending scheduled training do not need to use the workstation system; the Learning Department reserves seats for them automatically.",
        evidenceLocation: "第 4 句｜例外规则",
        choiceNotes: ["正解：训练座位由 Learning Department 自动预留。", "紧急客户需求只是可能允许当日预约，仍需预约。", "文件没有给主管一般豁免。", "延长停留做个人工作时反而必须另外预约。"]
      },
      {
        prompt: "What must an employee do when staying after training to complete personal work?",
        choices: ["Ask the Learning Department to extend the seat automatically", "Use any unoccupied desk without a reservation", "Wait until the following month", "Reserve the additional work time separately"],
        answer: 3,
        explanation: "最后一句用 However 限缩前述训练例外；延长时间做个人工作要另外预约。",
        evidence: "However, anyone extending a training visit for personal work must book the additional time separately.",
        evidenceLocation: "第 5 句｜However 例外的例外",
        choiceNotes: ["自动预留只涵盖 scheduled training。", "文件明确要求 separately book。", "文件没有要求等到下个月。", "正解：额外个人工作时间必须另外预约。"]
      }
    ]
  });

  pushReadingSet({
    groupId: "P7-R72",
    category: "作业流程",
    skill: "流程顺序",
    tags: ["process", "sequence", "technology"],
    passage: `Device Return Procedure

Before returning a company laptop, employees should upload active project files to the secure transfer folder. Next, they must submit the online return form; the system then creates a tracking label. The laptop and its power adapter should be placed in the reusable shipping sleeve, but external keyboards should remain at the employee's office. After the courier scans the label, the employee receives an automatic receipt. IT will close the equipment record only after confirming that the device starts normally and that no accessories are missing.`,
    items: [
      {
        prompt: "What should employees do first before returning a laptop?",
        choices: ["Upload active project files", "Print the courier receipt", "Remove the tracking label", "Send the keyboard to IT"],
        answer: 0,
        explanation: "Before returning... 的第一个动作是上传进行中的专案文件。",
        evidence: "Before returning a company laptop, employees should upload active project files to the secure transfer folder.",
        evidenceLocation: "第 1 句｜流程起点",
        choiceNotes: ["正解：这是文件列出的第一个动作。", "收据在快递扫描标签后才自动产生。", "标签需要贴在退回物品上，不是移除。", "外接键盘应留在办公室。"]
      },
      {
        prompt: "What happens immediately after the online return form is submitted?",
        choices: ["IT closes the equipment record", "A courier receipt is e-mailed", "The system creates a tracking label", "The laptop is tested automatically"],
        answer: 2,
        explanation: "分号后的 then 清楚指出送出表单后，系统产生追踪标签。",
        evidence: "Next, they must submit the online return form; the system then creates a tracking label.",
        evidenceLocation: "第 2 句｜then 下一步",
        choiceNotes: ["IT 要等装置检查完成才关闭记录。", "收据要等快递扫描标签。", "正解：表单送出后系统建立 tracking label。", "装置测试由 IT 后续确认，不是自动立即发生。"]
      },
      {
        prompt: "Which item should remain at the employee's office?",
        choices: ["The laptop", "The external keyboard", "The power adapter", "The reusable shipping sleeve"],
        answer: 1,
        explanation: "but 后指出例外：external keyboards 应留在办公室。",
        evidence: "The laptop and its power adapter should be placed in the reusable shipping sleeve, but external keyboards should remain at the employee's office.",
        evidenceLocation: "第 3 句｜but 转折例外",
        choiceNotes: ["笔电要放进寄送袋退回。", "正解：外接键盘留在员工办公室。", "电源转接器要与笔电一起退回。", "寄送袋用来装笔电与转接器。"]
      },
      {
        prompt: "When will IT close the equipment record?",
        choices: ["As soon as the return form is submitted", "When the courier collects the shipping sleeve", "After the employee receives a receipt", "After the device and accessories pass IT's checks"],
        answer: 3,
        explanation: "only after 表示关闭记录前必须确认装置可启动且配件无缺。",
        evidence: "IT will close the equipment record only after confirming that the device starts normally and that no accessories are missing.",
        evidenceLocation: "第 5 句｜only after 完成条件",
        choiceNotes: ["表单只会触发追踪标签。", "快递收件仍早于 IT 检查。", "自动收据只证明快递已扫描。", "正解：装置与配件都通过 IT 确认后才结案。"]
      }
    ]
  });

  pushReadingSet({
    groupId: "P7-R73",
    category: "双篇阅读",
    skill: "跨文件推论",
    tags: ["double-passage", "cross-reference", "inference"],
    passage: `BUILDING NOTICE

Greenline Tower will test emergency power on September 12 from 7 to 9 A.M. Elevators will operate one at a time, and tenants are asked to postpone nonessential deliveries until after 9:30. The loading dock will remain open for urgent medical and food shipments.

E-MAIL
From: Lena Cho, Brightwell Events
To: Setup Crew
Subject: September 12 Delivery

Our stage equipment is scheduled to arrive at Greenline Tower at 8 A.M. on September 12. The cases are heavy and require two elevator trips. Since the client rehearsal does not begin until 1 P.M., I have asked the carrier to move delivery to 10 A.M. Please update the setup crew's arrival from 8:30 to 10:30.`,
    items: [
      {
        prompt: "Why did Ms. Cho ask the carrier to change the delivery time?",
        choices: ["The loading dock will be completely closed", "The rehearsal was moved to another day", "Elevator service will be limited during the original delivery time", "The carrier cannot transport heavy cases before noon"],
        answer: 2,
        explanation: "公告说 7–9 点电梯一次只运行一部；邮件说器材很重且需两趟电梯，因此改到 10 点。",
        evidence: "Elevators will operate one at a time, and tenants are asked to postpone nonessential deliveries until after 9:30.",
        evidenceLocation: "公告第 2 句 + 邮件第 2 句｜跨文件因果",
        choiceNotes: ["loading dock 仍为紧急货物开放，没有完全关闭。", "彩排仍是当天下午 1 点。", "正解：原订 8 点落在电梯限制期间，重型器材需两趟。", "文件没有说承运商上午不能载重物。"]
      },
      {
        prompt: "At what time should the setup crew now arrive?",
        choices: ["10:30 A.M.", "8:30 A.M.", "9:30 A.M.", "1:00 P.M."],
        answer: 0,
        explanation: "邮件最后一句直接把工作人员抵达时间从 8:30 改为 10:30。",
        evidence: "Please update the setup crew's arrival from 8:30 to 10:30.",
        evidenceLocation: "邮件最后一句｜更新后时间",
        choiceNotes: ["正解：新抵达时间是 10:30。", "8:30 是原本时间。", "9:30 是大楼建议非必要配送之后的时间点，不是工作人员时间。", "1:00 是客户彩排开始时间。"]
      },
      {
        prompt: "Which delivery may still use the loading dock during the power test?",
        choices: ["Stage lighting for an afternoon rehearsal", "Office chairs for a new tenant", "Printed programs for an event", "Food needed for an urgent shipment"],
        answer: 3,
        explanation: "公告只保留 urgent medical and food shipments 在测试期间使用装卸区。",
        evidence: "The loading dock will remain open for urgent medical and food shipments.",
        evidenceLocation: "公告第 3 句｜允许的例外",
        choiceNotes: ["舞台器材属非必要配送，已被改期。", "一般办公家具不在例外内。", "印刷品不属医疗或食品紧急货运。", "正解：紧急食品货运明确被允许。"]
      },
      {
        prompt: "What will most likely happen before the setup crew arrives?",
        choices: ["The client rehearsal will finish", "The stage equipment will be delivered", "The emergency power test will begin again", "The loading dock will close for the day"],
        answer: 1,
        explanation: "器材改到 10 点送达，工作人员改到 10:30，因此器材预计先到。",
        evidence: "Since the client rehearsal does not begin until 1 P.M., I have asked the carrier to move delivery to 10 A.M.",
        evidenceLocation: "邮件第 3 句 + 最后一句｜时间交叉推论",
        choiceNotes: ["彩排 1 点才开始，不会在 10:30 前结束。", "正解：器材 10:00、工作人员 10:30，器材先到。", "电力测试 9 点结束，没有再次开始的信息。", "装卸区没有全天关闭。"]
      }
    ]
  });

  pushReadingSet({
    groupId: "P7-R74",
    category: "数据报告",
    skill: "数据判读",
    tags: ["data", "report", "inference"],
    passage: `Customer Support Pilot Report

Channel | Average wait before pilot | Average wait after pilot | Satisfaction after pilot
Phone | 8 min | 6 min | 82%
Live chat | 5 min | 2 min | 91%
E-mail | 14 hr | 9 hr | 88%

The pilot added two chat agents between noon and 3 P.M., while staffing for phone and e-mail remained unchanged. Although e-mail response time improved, survey comments show that customers still disliked not knowing when an agent had begun reviewing their message. The team therefore recommends adding a visible "under review" status before hiring more e-mail staff.`,
    items: [
      {
        prompt: "Which channel had the shortest average wait after the pilot?",
        choices: ["Phone", "Live chat", "E-mail", "Phone and e-mail were equal"],
        answer: 1,
        explanation: "表格 after pilot 栏位中，live chat 为 2 分钟，短于 phone 的 6 分钟与 e-mail 的 9 小时。",
        evidence: "Live chat | 5 min | 2 min | 91%",
        evidenceLocation: "表格 Live chat 列｜after pilot 栏",
        choiceNotes: ["Phone 是 6 分钟。", "正解：Live chat 为 2 分钟，是最短等待时间。", "E-mail 是 9 小时。", "Phone 与 e-mail 不相等。"]
      },
      {
        prompt: "What staffing change was made during the pilot?",
        choices: ["Phone staffing doubled all day", "E-mail agents worked overnight", "One agent moved from phone to e-mail", "Two chat agents were added during a three-hour period"],
        answer: 3,
        explanation: "文字说 noon 到 3 P.M. 增加两名 chat agents，其他通路人力不变。",
        evidence: "The pilot added two chat agents between noon and 3 P.M., while staffing for phone and e-mail remained unchanged.",
        evidenceLocation: "表格后第 1 句｜人力变动",
        choiceNotes: ["电话人力保持不变。", "文件没有夜班信息。", "没有跨通路调动人员。", "正解：中午到下午 3 点增加两名聊天客服。"]
      },
      {
        prompt: "What continued to bother e-mail customers?",
        choices: ["They could not tell when review of a message had started", "They had to pay for each reply", "They could not attach documents", "Their messages were transferred to live chat"],
        answer: 0,
        explanation: "survey comments 指出顾客不喜欢无法知道客服何时开始检视消息。",
        evidence: "Although e-mail response time improved, survey comments show that customers still disliked not knowing when an agent had begun reviewing their message.",
        evidenceLocation: "表格后第 2 句｜Although 让步后问题",
        choiceNotes: ["正解：缺少消息已开始审阅的可见状态。", "文件没有收费问题。", "文件没有附件限制。", "文件没有自动转到 live chat。"]
      },
      {
        prompt: "What does the team recommend doing before increasing e-mail staffing?",
        choices: ["Reducing the number of e-mail requests", "Matching the phone team's schedule", "Adding a visible message-status indicator", "Removing the satisfaction survey"],
        answer: 2,
        explanation: "therefore 后提出建议：先新增可见的 under review 状态，再考虑增聘。",
        evidence: "The team therefore recommends adding a visible \"under review\" status before hiring more e-mail staff.",
        evidenceLocation: "最后一句｜therefore 建议",
        choiceNotes: ["没有建议减少请求。", "没有要求比照电话排班。", "正解：先增加可见的 under review 状态。", "调查提供了重要线索，没有要移除。"]
      }
    ]
  });

  pushReadingSet({
    groupId: "P7-R75",
    category: "内部信件",
    skill: "目的意图",
    tags: ["email", "purpose", "security"],
    passage: `E-MAIL
From: Information Security
To: All Employees
Subject: Security Simulation Follow-up

Last Tuesday's simulated phishing message was opened by 38% of staff, but only 7% entered information on the practice page. The exercise was not designed to identify individuals; department-level results will be used to plan short workshops. Managers will receive a topic summary, not employee names. Because several staff members reported the message only after asking a colleague, the first workshop will focus on how to use the reporting button immediately, even when a message merely seems unusual.`,
    items: [
      {
        prompt: "What is the main purpose of the e-mail?",
        choices: ["To announce disciplinary action against employees", "To request names of staff who opened a message", "To explain simulation results and the planned follow-up", "To advertise a new external security service"],
        answer: 2,
        explanation: "信件同时说明演练结果、资料使用方式与接下来的短讲主题。",
        evidence: "The exercise was not designed to identify individuals; department-level results will be used to plan short workshops.",
        evidenceLocation: "第 2 句｜演练目的与后续",
        choiceNotes: ["信件强调不识别个人，并非处分。", "主管不会收到员工姓名。", "正解：说明结果并安排后续工作坊。", "这是内部演练追踪，不是服务广告。"]
      },
      {
        prompt: "Why will managers not receive employee names?",
        choices: ["The names were deleted accidentally", "The exercise focuses on department-level learning rather than individuals", "Only seven employees opened the message", "Managers already know who participated"],
        answer: 1,
        explanation: "文件明说演练不是为了识别个人，而是用部门层级结果规划课程。",
        evidence: "Managers will receive a topic summary, not employee names.",
        evidenceLocation: "第 3 句，并回扣第 2 句｜隐私边界",
        choiceNotes: ["没有资料误删。", "正解：用途是部门层级学习，不做个人点名。", "7% 是输入资料的比例，不是七名员工。", "文件没有说主管已知道姓名。"]
      },
      {
        prompt: "What will the first workshop emphasize?",
        choices: ["Creating more convincing practice messages", "Comparing results among individual employees", "Waiting for a colleague before taking action", "Reporting suspicious messages immediately"],
        answer: 3,
        explanation: "最后一句指出课程要训练员工即使只是觉得可疑，也立即使用 reporting button。",
        evidence: "Because several staff members reported the message only after asking a colleague, the first workshop will focus on how to use the reporting button immediately, even when a message merely seems unusual.",
        evidenceLocation: "最后一句｜Because 原因 + focus 结果",
        choiceNotes: ["工作坊不是教人制作钓鱼邮件。", "信件避免个人比较。", "等同事确认正是要改善的延迟行为。", "正解：觉得可疑就立即回报。"]
      },
      {
        prompt: "What percentage of staff entered information on the practice page?",
        choices: ["7%", "31%", "38%", "45%"],
        answer: 0,
        explanation: "第一句对比 38% 开信与 only 7% 输入资料。",
        evidence: "Last Tuesday's simulated phishing message was opened by 38% of staff, but only 7% entered information on the practice page.",
        evidenceLocation: "第 1 句｜but 对比后数字",
        choiceNotes: ["正解：only 7% entered information。", "31% 是自行相减得到的数字，文件没有把它当答案。", "38% 是开启消息的比例。", "45% 未出现在文件中。"]
      }
    ]
  });

  pushReadingSet({
    groupId: "P7-R76",
    category: "立场声明",
    skill: "语气立场",
    tags: ["article", "stance", "condition"],
    passage: `Community Mobility Update

The city plans to replace ten curbside parking spaces near Central Market with a two-month delivery zone pilot. Shop owners initially objected because customers often use those spaces for brief visits. After the city agreed to keep the zone open to private vehicles after 6 P.M. and to publish weekly usage data, the market association supported the trial. Its statement emphasized that support is temporary and depends on whether delivery vehicles stop blocking the bicycle lane. If the data show little improvement, the association will request that the former parking arrangement be restored.`,
    items: [
      {
        prompt: "Why did shop owners initially oppose the pilot?",
        choices: ["The trial would last more than a year", "Delivery vehicles were banned from the market", "Weekly data would reveal store revenue", "Customers use the affected spaces for short visits"],
        answer: 3,
        explanation: "第二句以 because 说明反对原因：顾客常用这些停车位短暂到店。",
        evidence: "Shop owners initially objected because customers often use those spaces for brief visits.",
        evidenceLocation: "第 2 句｜because 直接原因",
        choiceNotes: ["试行只有两个月。", "计划是设置配送区，不是禁止配送车。", "公布的是 usage data，不是店家营收。", "正解：顾客会使用被替换的车位短暂停留。"]
      },
      {
        prompt: "What change helped the market association support the trial?",
        choices: ["Private vehicles may use the zone after 6 P.M.", "The city reduced the pilot to one week", "Ten new parking spaces will be built", "Delivery vehicles may block the bicycle lane"],
        answer: 0,
        explanation: "After the city agreed... 说明支持前的让步之一是晚间 6 点后开放私人车辆。",
        evidence: "After the city agreed to keep the zone open to private vehicles after 6 P.M. and to publish weekly usage data, the market association supported the trial.",
        evidenceLocation: "第 3 句｜After 让步条件",
        choiceNotes: ["正解：6 P.M. 后私人车辆仍可使用。", "试行仍是两个月。", "没有新建停车位。", "是否停止阻塞自行车道是评估条件，不是允许阻塞。"]
      },
      {
        prompt: "How would the association's current position best be described?",
        choices: ["Permanent and enthusiastic approval", "Complete opposition without conditions", "Temporary support that depends on results", "Indifference to how the zone is used"],
        answer: 2,
        explanation: "statement emphasized temporary and depends on，显示是有条件、暂时性的支持。",
        evidence: "Its statement emphasized that support is temporary and depends on whether delivery vehicles stop blocking the bicycle lane.",
        evidenceLocation: "第 4 句｜temporary + depends on",
        choiceNotes: ["temporary 明确排除永久支持。", "协会已支持试行，并非完全反对。", "正解：支持是暂时且取决于成效。", "协会非常在意自行车道是否被阻塞。"]
      },
      {
        prompt: "What will the association request if the pilot shows little improvement?",
        choices: ["A longer delivery-zone trial", "A return to the previous parking arrangement", "A ban on private vehicles after 6 P.M.", "The cancellation of weekly reports"],
        answer: 1,
        explanation: "最后一句为明确条件结果：改善不多就要求恢复原停车安排。",
        evidence: "If the data show little improvement, the association will request that the former parking arrangement be restored.",
        evidenceLocation: "最后一句｜If 条件结果",
        choiceNotes: ["文件没有要求延长成效不佳的试行。", "正解：要求恢复原本停车安排。", "目前协议反而允许 6 P.M. 后私人车辆使用。", "协会依赖每周资料判断，不会取消报告。"]
      }
    ]
  });
})();
