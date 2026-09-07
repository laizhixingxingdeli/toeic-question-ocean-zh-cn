window.TOEIC_FIVE_DAY_SPRINT = {
  version: "0.2",
  handbookUrl: "./data/toeic-five-day-handbook-v0.1.json",
  errorTags: [
    { id: "V", label: "单词", detail: "不知道字义、片语或同义改写" },
    { id: "G", label: "语法", detail: "词性、时态、语态或句型判断错误" },
    { id: "L", label: "听辨", detail: "没听到、数字混淆或连音误判" },
    { id: "P", label: "定位", detail: "找错证据句或跨文件关系" },
    { id: "T", label: "陷阱", detail: "同字干扰、范围偷换或过度推论" },
    { id: "C", label: "节奏", detail: "时间不足、跳题或操作失误" }
  ],
  sources: [
    {
      id: "ets",
      name: "ETS 官方资源",
      role: "校准基准",
      ratio: 50,
      url: "https://www.ets.org/toeic/test-takers/prepare.html",
      uses: ["完整模考", "熟悉正式题型", "校准难度与出题语感"],
      note: "最后一天优先使用；网站只链接官方资源，不重制官方题目。"
    },
    {
      id: "abceed",
      name: "abceed",
      role: "智慧刷题",
      ratio: 30,
      url: "https://www.abceed.com/",
      uses: ["Part 2／5 短题", "AI 推荐与分数预测", "倍速、区间重播与跟读"],
      note: "把外部错题回填本站的主要错因，避免只累积点题量。"
    },
    {
      id: "xdf",
      name: "新东方英语",
      role: "中文补强",
      ratio: 20,
      url: "https://yingyu.xdf.cn/",
      uses: ["Part 5 语法查漏", "商务词汇", "专项讲解"],
      note: "部分 TOEIC 内容年代较早；使用前确认新版、新题型及所在地区可用性。"
    }
  ],
  days: [
    {
      day: 1,
      title: "Part 5 + Part 1",
      goal: "用短题找出主要弱点，建立六类错因基准。",
      tasks: ["abceed 做 20-30 题 Part 5 诊断", "补词性、主被动与连接词", "练 Part 1 常见动作与位置表达"],
      cardCategories: ["总策略", "Part 5 词性", "Part 5 动词", "Part 5 连接词", "Part 1"]
    },
    {
      day: 2,
      title: "Part 2 + Part 6",
      goal: "建立问句功能判断，并练段落连贯。",
      tasks: ["Part 2 直接回答与间接回答各一轮", "用重播确认没听到或听到不懂", "Part 6 练转折、结果与补充"],
      cardCategories: ["Part 2", "Part 6"]
    },
    {
      day: 3,
      title: "Part 3 / 4",
      goal: "只预读选项差异，抓转折、原因与下一步。",
      tasks: ["abceed 练对话与独白弱项", "每组只记一个主要错因", "整理同义改写，不抄整段逐字稿"],
      cardCategories: ["Part 3/4", "同义改写"]
    },
    {
      day: 4,
      title: "Part 7",
      goal: "把时间留给证据定位与跨文件推论。",
      tasks: ["先辨识文件格式与关系", "每题标记答案证据句", "NOT／EXCEPT 最后做，卡住先跳"],
      cardCategories: ["Part 7 文件", "同义改写"]
    },
    {
      day: 5,
      title: "完整模考",
      goal: "只校正正式节奏，不再大量碰新题。",
      tasks: ["用 ETS 官方素材完成不中断模考", "依 V／G／L／P／T／C 压缩错题", "停止新增方法，保持睡眠"],
      cardCategories: ["总策略", "固定搭配", "易混字"]
    }
  ]
};
