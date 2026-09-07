window.TOEIC_APP_SHELL = {
  version: "5.2.0",
  release: {
    title: "加密跨装置同步",
    summary: "收藏、错题、单词、复习排程、历史成绩与逐题详解可加密上云，通过同步代码在手机、平板与电脑预览后合并或覆盖。",
    badges: ["v5.2.0", "1,443 题", "跨装置同步", "装置端加密"]
  },
  viewTitles: {
    homeView: "托业题海学习仪表板",
    setupView: "建立练习",
    part5GuideView: "Part 5 范本详解",
    readingExerciseGuideView: "Part 6／7 全题详解",
    sprintView: "五天冲刺工作台",
    practiceView: "作答练习",
    resultView: "成绩报告",
    wrongView: "错题本",
    vocabView: "个人单词本",
    autoVocabView: "托业学习区",
    vocabReviewView: "单词复习",
    strategyView: "答题技巧专区",
    readingView: "阅读素养专区",
    historyView: "历史成绩",
    analyticsView: "弱点分析",
    storageView: "存储中心",
    bankView: "题库管理"
  },
  partModules: [
    {
      part: "1",
      label: "图片描述",
      description: "观察人物动作、物品位置与场景状态，搭配语音叙述。",
      focus: "先看主体正在做什么，再排除照片中不存在的物件与动作。"
    },
    {
      part: "2",
      label: "应答",
      description: "疑问词、提议、否定问句与自然回应。",
      focus: "先抓第一个疑问词，再排除语意太直译的陷阱。"
    },
    {
      part: "3",
      label: "对话",
      description: "职场与生活情境对话，搭配语音朗读。",
      focus: "先读题干定位人物、地点、下一步行动。"
    },
    {
      part: "4",
      label: "独白",
      description: "公告、语音留言与公共广播。",
      focus: "锁定目的、对象、时间数字与要求动作。"
    },
    {
      part: "5",
      label: "单句填空",
      description: "语法、词性、介词与商务词汇。",
      focus: "用空格前后结构快速判断词性与搭配。"
    },
    {
      part: "6",
      label: "短文填空",
      description: "电子邮件、公告与备忘录克漏字。",
      focus: "先看句内语法，再回到上下文补语气与衔接。"
    },
    {
      part: "7",
      label: "阅读理解",
      description: "Email、广告、通知、职缺与双篇／三篇阅读。",
      focus: "先定位题目问法，再回文件交叉比对。"
    }
  ],
  readingIntroduction: {
    title: "READING TEST",
    english: "In the Reading test, you will read a variety of texts and answer several different types of reading comprehension questions. The entire Reading test will last 75 minutes. There are three parts, and directions are given for each part. You are encouraged to answer as many questions as possible within the time allowed. You must mark your answers on the separate answer sheet. Do not write your answers in your test book.",
    chinese: "阅读测验共 75 分钟，包含 Part 5、6、7。请在时间内尽可能完成题目；正式纸笔测验须将答案划记在答案卡上。"
  },
  listeningIntroduction: {
    title: "LISTENING TEST",
    english: "In the Listening test, you will be asked to demonstrate how well you understand spoken English. The entire Listening test will last approximately 45 minutes. There are four parts, and directions are given for each part. You must mark your answers on the separate answer sheet. Do not write your answers in your test book.",
    chinese: "听力测验约 45 分钟，包含 Part 1–4。各 Part 会先宣告作答指示；正式纸笔测验须将答案划记在答案卡上。"
  },
  partDirections: {
    "1": {
      title: "PART 1 照片描述",
      english: "For each question in this part, you will hear four statements about a picture in your test book. When you hear the statements, you must select the one statement that best describes what you see in the picture. Then find the number of the question on your answer sheet and mark your answer. The statements will not be printed in your test book and will be spoken only one time.",
      chinese: "每张照片会播放四个叙述，选出最符合图片的一项。正式测验不印出叙述且只播放一次。",
      metrics: ["四个叙述", "图片判读", "只播放 1 次"]
    },
    "2": {
      title: "PART 2 应答问题",
      english: "You will hear a question or statement and three responses spoken in English. They will not be printed in your test book and will be spoken only one time. Select the best response to the question or statement and mark the letter (A), (B), or (C) on your answer sheet.",
      chinese: "每题先播放问题或陈述，再播放三个回应。正式测验不印出内容且只播放一次。",
      metrics: ["问题或陈述", "三个回应", "只播放 1 次"]
    },
    "3": {
      title: "PART 3 简短对话",
      english: "You will hear some conversations between two or more people. You will be asked to answer three questions about what the speakers say in each conversation. Select the best response to each question and mark the letter (A), (B), (C), or (D) on your answer sheet. The conversations will not be printed in your test book and will be spoken only one time.",
      chinese: "每段对话搭配三题。正式测验不印逐字稿且只播放一次；播放前先读完三题题干与选项。",
      metrics: ["每段 3 题", "四选一", "只播放 1 次"]
    },
    "4": {
      title: "PART 4 简短独白",
      english: "You will hear some talks given by a single speaker. You will be asked to answer three questions about what the speaker says in each talk. Select the best response to each question and mark the letter (A), (B), (C), or (D) on your answer sheet. The talks will not be printed in your test book and will be spoken only one time.",
      chinese: "每段独白搭配三题。正式测验不印逐字稿且只播放一次；先定位目的、对象、时间与下一步。",
      metrics: ["每段 3 题", "单一说话者", "只播放 1 次"]
    },
    "5": {
      title: "PART 5 句子填空",
      english: "A word or phrase is missing in each of the sentences below. Four answer choices are given below each sentence. Select the best answer to complete the sentence. Then mark the letter (A), (B), (C), or (D) on your answer sheet.",
      chinese: "每题有一个单词或片语空格。先判断句子结构与词性，再用语意及搭配确认答案。",
      metrics: ["单句填空", "四选一", "先结构后语意"]
    },
    "6": {
      title: "PART 6 段落填空",
      english: "Read the texts that follow. A word, phrase, or sentence is missing in parts of each text. Four answer choices for each question are given below the text. Select the best answer to complete the text. Then mark the letter (A), (B), (C), or (D) on your answer sheet.",
      chinese: "阅读完整文章后补入单词、片语或句子。除句内语法外，也要检查前后文逻辑与语气。",
      metrics: ["完整文章", "字词或句子插入", "检查上下文"]
    },
    "7": {
      title: "PART 7 阅读测验",
      english: "In this part you will read a selection of texts, such as magazine and newspaper articles, e-mails, and instant messages. Each text or set of texts is followed by several questions. Select the best answer for each question and mark the letter (A), (B), (C), or (D) on your answer sheet.",
      chinese: "阅读文章、电子邮件、即时消息等单篇或多篇文件。先读题干，再回原文定位并交叉核对证据。",
      metrics: ["单篇／双篇／三篇", "四选一", "回原文找证据"]
    }
  },
  storageContracts: [
    { area: "Cookie", owner: "dailyGoal", description: "每日目标与最后访问日期" },
    { area: "Local Storage", owner: "learningState", description: "题库、错题、成绩、逐题解析、单词、质量标记" },
    { area: "Session Storage", owner: "scratchpad", description: "单一分页的暂存笔记" },
    { area: "Cloud Sync", owner: "encryptedLearningState", description: "装置端加密后的跨装置收藏与学习记录" }
  ]
};
