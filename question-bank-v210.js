(() => {
  const sourceNote = "Original advanced inversion simulation item for v2.10.0.";
  const corrections = {
    "P5-027": {
      explanation: "先还原为 If we had known about the road closure。省略 if 后，将 had 移到主词 we 前面，形成 Had we known；这是与过去事实相反的条件倒装。",
      tags: ["inversion", "conditional-inversion", "past-unreal"]
    },
    "P5-073": {
      answer: 1,
      explanation: "先还原正常语序：The building was open to the public only after the final inspection。Not until 置首后，主句的 be 动词移到主词前，成为 was the building open。空格后已经有主词 the building，因此 was it 会形成 it the building 的双主词错误。",
      tags: ["reading", "grammar", "inversion", "negative-fronting", "be-inversion"]
    },
    "P5-085": {
      explanation: "先还原为 The error disappeared only after the software was updated。disappear 是一般动词，Only after 置首后要补 did 并把 disappeared 还原成 disappear：did the error disappear。",
      tags: ["reading", "grammar", "inversion", "restrictive-fronting", "do-support"]
    },
    "P5-122": {
      explanation: "正常语序是 We rarely receive such a large number of applicants。receive 是一般动词，Rarely 置首后使用 do-support：do we receive；不能写 we receive，因为主句必须部分倒装。",
      tags: ["reading", "grammar", "inversion", "negative-fronting", "do-support"]
    },
    "P5-125": {
      explanation: "Had the invoice been submitted earlier 等于 If the invoice had been submitted earlier。省略 if 后将 had 移到主词前；主句描述与过去事实相反的结果，因此用 would have been processed。",
      tags: ["subjunctive", "inversion", "conditional-inversion", "past-unreal"]
    },
    "P5-127": {
      explanation: "正常语序是 The manual is so detailed that ...。将 So + 形容词置首强调时，be 动词移到主词前：So detailed is the manual that ...。",
      tags: ["inversion", "so-that", "be-inversion"]
    },
    "P5-139": {
      explanation: "正常语序是 We rarely receive such a detailed response。receive 是一般动词，Rarely 置首后要补 do 并放在主词 we 前：do we receive。",
      tags: ["inversion", "adverb", "negative-fronting", "do-support"]
    },
    "P5-244": {
      explanation: "Should you need technical assistance 等于 If you should need technical assistance。条件句省略 if 后，把助动词 should 移到主词 you 前；Were 与 Had 都不符合 need 的动词结构。",
      tags: ["part5", "inversion", "condition", "conditional-inversion"]
    }
  };

  Object.entries(corrections).forEach(([id, patch]) => {
    const question = window.BUILTIN_BANK.find((item) => item.id === id);
    if (!question) return;
    const mergedTags = [...new Set([...(question.tags || []), ...(patch.tags || [])])];
    Object.assign(question, patch, { tags: mergedTags });
  });

  const items = [
    {
      id: "P5-261",
      prompt: "Not until the quarterly audit _____ the discrepancy visible to management.",
      choices: ["did", "was", "was it", "it was"],
      answer: 1,
      explanation: "正常语序是 The discrepancy was not visible to management until the quarterly audit。visible 是形容词，主要动词是 was；Not until 置首后直接倒装为 was the discrepancy visible。空格后已有主词，不能再加入 it。",
      translation: "直到季度稽核时，管理阶层才看出这项差异。",
      tags: ["negative-fronting", "be-inversion"]
    },
    {
      id: "P5-262",
      prompt: "Not until the finance team compared both invoices _____ they discover the duplicate charge.",
      choices: ["did", "were", "had", "do"],
      answer: 0,
      explanation: "正常语序是 They did not discover the duplicate charge until ...。discover 是一般动词，Not until 置首后补过去式助动词 did，并使用原形 discover。",
      translation: "直到财务团队比对两张发票后，他们才发现重复收费。",
      tags: ["negative-fronting", "do-support"]
    },
    {
      id: "P5-263",
      prompt: "Only after the vendor sent the replacement parts _____ the machine resume production.",
      choices: ["was", "had", "did", "has"],
      answer: 2,
      explanation: "正常语序是 The machine resumed production only after ...。resume 是一般动词；Only after 置首后使用 did + 主词 + 原形动词：did the machine resume。",
      translation: "直到供应商寄出替换零件后，机器才恢复生产。",
      tags: ["restrictive-fronting", "do-support"]
    },
    {
      id: "P5-264",
      prompt: "Only when the backup server came online _____ the team able to restore the archived files.",
      choices: ["did", "was", "had", "could"],
      answer: 1,
      explanation: "正常语序是 The team was able to restore ... only when ...。be able to 的主要动词是 was；Only when 置首后直接倒装为 was the team able。",
      translation: "只有在备援服务器上线后，团队才能还原封存文件。",
      tags: ["restrictive-fronting", "be-inversion", "technology"]
    },
    {
      id: "P5-265",
      prompt: "Never before _____ the committee received so many proposals in a single week.",
      choices: ["did", "has", "was", "is"],
      answer: 1,
      explanation: "received 在此是过去分词；搭配 Never before 表示截至现在的经验，使用现在完成式。Never 置首后将 has 移到主词前：has the committee received。",
      translation: "该委员会从未在一周内收到这么多提案。",
      tags: ["negative-fronting", "auxiliary-inversion", "present-perfect"]
    },
    {
      id: "P5-266",
      prompt: "Seldom _____ employees need to contact support after completing the guided installation.",
      choices: ["are", "have", "do", "did"],
      answer: 2,
      explanation: "正常语序是 Employees seldom need to contact support。need 是一般动词且描述一般情况；Seldom 置首后补 do：do employees need。",
      translation: "员工完成引导式安装后，很少需要联络技术支援。",
      tags: ["negative-fronting", "do-support", "technology"]
    },
    {
      id: "P5-267",
      prompt: "Rarely _____ the loading area this quiet during regular business hours.",
      choices: ["does", "is", "has", "can"],
      answer: 1,
      explanation: "this quiet 是形容词补语，句子的主要动词是 is。Rarely 置首后直接将 be 动词放在主词前：is the loading area this quiet。",
      translation: "正常营业时间内，装卸区很少如此安静。",
      tags: ["negative-fronting", "be-inversion"]
    },
    {
      id: "P5-268",
      prompt: "Under no circumstances _____ visitors enter the clean room without an authorized badge.",
      choices: ["are", "have", "may", "did"],
      answer: 2,
      explanation: "Under no circumstances 是否定限制片语，置首后主句部分倒装。原句已有情态动词 may，直接移到主词 visitors 前：may visitors enter。",
      translation: "访客在任何情况下都不得未持授权识别证进入无尘室。",
      tags: ["negative-fronting", "modal-inversion", "policy"]
    },
    {
      id: "P5-269",
      prompt: "Little _____ the project manager know that the vendor had already shipped the revised samples.",
      choices: ["was", "did", "had", "has"],
      answer: 1,
      explanation: "Little 在此表示「完全没料到」，具有否定语意。know 是一般动词，Little 置首后补过去式助动词 did：Little did the project manager know。",
      translation: "专案经理完全不知道供应商早已寄出修订样品。",
      tags: ["negative-fronting", "do-support", "past-tense"]
    },
    {
      id: "P5-270",
      prompt: "No sooner _____ the contract been signed than the legal department requested an amendment.",
      choices: ["was", "did", "had", "has"],
      answer: 2,
      explanation: "固定句型是 No sooner had + 主词 + 过去分词 + than ...，表示前一动作刚完成，下一动作立刻发生。been signed 已是完成式被动，因此选 had。",
      translation: "合约才刚签署，法务部门就要求修订。",
      tags: ["negative-fronting", "past-perfect", "no-sooner"]
    },
    {
      id: "P5-271",
      prompt: "Hardly _____ the webinar begun when the connection failed.",
      choices: ["did", "was", "had", "has"],
      answer: 2,
      explanation: "固定句型是 Hardly had + 主词 + 过去分词 + when ...。begun 是 begin 的过去分词，因此使用 had the webinar begun。",
      translation: "网络研讨会才刚开始，连接就中断了。",
      tags: ["negative-fronting", "past-perfect", "hardly-when", "technology"]
    },
    {
      id: "P5-272",
      prompt: "Not only _____ the update improve security, but it also reduced loading times.",
      choices: ["was", "did", "had", "has"],
      answer: 1,
      explanation: "Not only 置于句首且修饰主要子句时要部分倒装。improve 是原形，后文 reduced 显示过去时间，因此使用 did the update improve。",
      translation: "这次更新不仅提升安全性，也缩短了载入时间。",
      tags: ["negative-fronting", "do-support", "not-only", "technology"]
    },
    {
      id: "P5-273",
      prompt: "At no time _____ customer records accessible from the public network.",
      choices: ["did", "were", "had", "have"],
      answer: 1,
      explanation: "accessible 是形容词补语，主要动词是 were。At no time 置首后将 be 动词移到主词 customer records 前：were customer records accessible。",
      translation: "客户资料从未能通过公共网络存取。",
      tags: ["negative-fronting", "be-inversion", "security"]
    },
    {
      id: "P5-274",
      prompt: "Only then _____ the finance team understand why the totals did not match.",
      choices: ["was", "had", "did", "has"],
      answer: 2,
      explanation: "understand 是一般动词，Only then 置首后要部分倒装。句意描述过去事件，因此补 did，并保留原形 understand。",
      translation: "直到那时，财务团队才明白总额为何不一致。",
      tags: ["restrictive-fronting", "do-support"]
    },
    {
      id: "P5-275",
      prompt: "On no account _____ confidential files be sent through a personal e-mail account.",
      choices: ["did", "are", "should", "have"],
      answer: 2,
      explanation: "On no account 表示「绝不」，置首后要倒装。句中已有被动原形 be sent，前面需接情态动词 should：should confidential files be sent。",
      translation: "机密文件绝不可通过私人电子邮件账号寄送。",
      tags: ["negative-fronting", "modal-inversion", "security", "policy"]
    },
    {
      id: "P5-276",
      prompt: "Nowhere else _____ customers obtain the same repair service on weekends.",
      choices: ["are", "can", "has", "did"],
      answer: 1,
      explanation: "Nowhere else 具有否定限制语意，置首后要部分倒装。原句的情态动词 can 移到主词 customers 前：can customers obtain。",
      translation: "顾客在其他任何地方都无法于周末取得同样的维修服务。",
      tags: ["negative-fronting", "modal-inversion", "service"]
    },
    {
      id: "P5-277",
      prompt: "So effective _____ the revised schedule that all delayed inspections were completed by Friday.",
      choices: ["did", "was", "had", "it was"],
      answer: 1,
      explanation: "正常语序是 The revised schedule was so effective that ...。So + 形容词置首强调时，将 be 动词移到主词前：So effective was the revised schedule。",
      translation: "修订后的时程非常有效，使所有延误的检查都在周五前完成。",
      tags: ["so-that", "be-inversion", "emphatic-inversion"]
    },
    {
      id: "P5-278",
      prompt: "Such _____ the demand for the workshop that a second session was added.",
      choices: ["did", "had", "was", "it was"],
      answer: 2,
      explanation: "正常语序是 The demand for the workshop was such that ...。Such 置首强调时，be 动词移到主词前：Such was the demand。",
      translation: "工作坊需求如此热烈，因此加开了第二场。",
      tags: ["such-that", "be-inversion", "emphatic-inversion"]
    },
    {
      id: "P5-279",
      prompt: "Neither _____ the supplier issue a refund, nor did it offer a replacement.",
      choices: ["was", "has", "did", "had"],
      answer: 2,
      explanation: "Neither 置首表示两项否定时，第一个子句要倒装。issue 是原形且后半句使用 did，故为 Neither did the supplier issue ... nor did it offer ...。",
      translation: "供应商既未退款，也未提供替换品。",
      tags: ["negative-fronting", "do-support", "neither-nor"]
    },
    {
      id: "P5-280",
      prompt: "The first quotation did not include installation, and neither _____ the revised quotation.",
      choices: ["was", "did", "has", "had"],
      answer: 1,
      explanation: "neither 表示后者也同样不包含。前句使用 did not include，后句省略重复动词 include，保留倒装结构 neither did the revised quotation。",
      translation: "第一份报价未包含安装费，修订后的报价也没有。",
      tags: ["negative-agreement", "do-support", "neither"]
    },
    {
      id: "P5-281",
      prompt: "The original estimate has not been approved, nor _____ the revised budget.",
      choices: ["is", "does", "has", "did"],
      answer: 2,
      explanation: "前句使用现在完成式 has not been approved。nor 连接相同否定情况时要倒装，并沿用助动词 has：nor has the revised budget。",
      translation: "原始估价尚未核准，修订后的预算也尚未核准。",
      tags: ["negative-agreement", "auxiliary-inversion", "nor"]
    },
    {
      id: "P5-282",
      prompt: "_____ you require a printed receipt, select that option before submitting the form.",
      choices: ["Had", "Would", "Should", "Were"],
      answer: 2,
      explanation: "Should you require ... 等于 If you should require ...。条件句省略 if 后，将 should 移到主词 you 前；这是正式商务用语。",
      translation: "如果您需要纸本收据，请在送出表单前选取该选项。",
      tags: ["conditional-inversion", "should-inversion", "formal-register"]
    },
    {
      id: "P5-283",
      prompt: "_____ the supplier to miss the second deadline, the contract would automatically be reviewed.",
      choices: ["Should", "Had", "Were", "Would"],
      answer: 2,
      explanation: "Were the supplier to miss ... 等于 If the supplier were to miss ...，表示较不可能的未来假设。Were + 主词 + to V 是正式条件倒装。",
      translation: "若供应商再次错过期限，合约将自动进入审查。",
      tags: ["conditional-inversion", "were-to", "future-hypothetical"]
    },
    {
      id: "P5-284",
      prompt: "_____ the maintenance team known about the voltage issue, it would have tested the circuit first.",
      choices: ["Were", "Should", "Had", "Did"],
      answer: 2,
      explanation: "Had the maintenance team known ... 等于 If the maintenance team had known ...。这是与过去事实相反的条件句，省略 if 后将 had 移到主词前。",
      translation: "如果维修团队早知道电压问题，就会先测试电路。",
      tags: ["conditional-inversion", "past-unreal", "had-inversion"]
    }
  ];

  window.BUILTIN_BANK.push(...items.map((item) => ({
    ...item,
    part: "5",
    difficulty: "800",
    category: "倒装句",
    passage: "",
    audioText: "",
    tags: ["part5", "grammar", "inversion", ...item.tags],
    sourceNote
  })));
})();
