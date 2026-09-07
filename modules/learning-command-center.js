(function(){
  function percent(stat){
    return stat && stat.total ? Math.round(stat.correct / stat.total * 100) : 0;
  }

  function weakestStrategy(performance){
    const strategies = Object.values(performance?.strategies || {})
      .filter(stat => stat.total >= 3)
      .sort((a, b) => percent(a) - percent(b) || b.total - a.total);
    return strategies[0] || null;
  }

  function weakestCategory(performance){
    const categories = Object.entries(performance?.categories || {})
      .filter(([, stat]) => stat.total >= 3)
      .sort((a, b) => percent(a[1]) - percent(b[1]) || b[1].total - a[1].total);
    if (!categories[0]) return null;
    return { name: categories[0][0], ...categories[0][1] };
  }

  function buildStudyMissions(input){
    const missions = [];
    const strategy = weakestStrategy(input.performance);
    const category = weakestCategory(input.performance);

    if (input.dueCount > 0) {
      missions.push({
        tone: "urgent",
        title: "先清今日到期复习",
        detail: `${input.dueCount} 题已到复习日，先用间隔复习把记忆拉回来。`,
        cta: "开始复习",
        action: "dueReview"
      });
    }

    if (strategy) {
      missions.push({
        tone: "primary",
        title: `补强技巧：${strategy.title}`,
        detail: `目前 ${percent(strategy)}%（${strategy.correct}/${strategy.total}），建议做一回合技巧专练。`,
        cta: "看技巧分析",
        action: "analytics"
      });
    } else if (category) {
      missions.push({
        tone: "primary",
        title: `补强考点：${category.name}`,
        detail: `目前 ${percent(category)}%（${category.correct}/${category.total}），适合安排 10 题同类型练习。`,
        cta: "看弱点分析",
        action: "analytics"
      });
    }

    if (input.wrongCount >= 8) {
      missions.push({
        tone: "warning",
        title: "错题本需要整理",
        detail: `目前累积 ${input.wrongCount} 题，建议先重练错题再增加新题量。`,
        cta: "打开错题本",
        action: "wrongBook"
      });
    }

    if (input.vocabCount < 20) {
      missions.push({
        tone: "calm",
        title: "建立高频单词基底",
        detail: "从题库单词库挑 10 个高出现率单词加入个人单词本。",
        cta: "看题库单词",
        action: "autoVocab"
      });
    }

    if (input.qualityCount > 0) {
      missions.push({
        tone: "admin",
        title: "处理题目质量伫列",
        detail: `${input.qualityCount} 笔质量标记正在追踪，可复查争议或停用题。`,
        cta: "进入后台",
        action: "quality"
      });
    }

    if (!missions.length) {
      missions.push({
        tone: "primary",
        title: "今天先完成一回合练习",
        detail: `目前题库 ${input.bankCount} 题，建议先做 20 题混合练习累积分析资料。`,
        cta: "设置练习",
        action: "practice"
      });
    }

    missions.push({
      tone: "roadmap",
      title: "本周产品化目标",
      detail: "完成 3 回合练习、1 次错题复习、1 次单词复习，让弱点分析更可靠。",
      cta: "查看总览",
      action: "home"
    });

    return missions.slice(0, 4);
  }

  window.TOEIC_LEARNING_COMMAND_CENTER = {
    buildStudyMissions
  };
})();
