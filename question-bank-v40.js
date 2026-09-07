(() => {
  const sourceNote = "Original TOEIC-style Part 2 simulation item. Public official samples were used only to study format and pacing; no official item text was copied.";
  const items = [
    {
      id: "P2-087", difficulty: "600", category: "人物辨识", audioSpeaker: "female",
      audioText: "Who approved the revised travel policy?",
      choices: ["The trip takes about three hours.", "Ms. Delgado said she would.", "It is available on the intranet."], answer: 1,
      explanation: "Who 询问核准者；Ms. Delgado said she would 省略 approve it，是自然的人物回答。",
      answerTranslation: "Delgado 女士说她会核准。", tags: ["listening","part2","who","elliptical-response"]
    },
    {
      id: "P2-088", difficulty: "600", category: "原因辨识", audioSpeaker: "male",
      audioText: "Why hasn't the courier arrived yet?",
      choices: ["At the reception desk.", "Two large envelopes.", "The highway is closed for repairs."], answer: 2,
      explanation: "Why hasn't...? 询问尚未抵达的原因；道路施工封闭可合理解释延误。",
      answerTranslation: "高速公路因维修而封闭。", tags: ["listening","part2","why","delay"]
    },
    {
      id: "P2-089", difficulty: "400", category: "地点辨识", audioSpeaker: "female",
      audioText: "Where should I store the replacement filters?",
      choices: ["On the shelf beside the maintenance office.", "They were replaced yesterday.", "The air conditioner is quieter now."], answer: 0,
      explanation: "Where 询问存放地点；on the shelf... 提供明确位置。",
      answerTranslation: "放在维修办公室旁的架子上。", tags: ["listening","part2","where","maintenance"]
    },
    {
      id: "P2-090", difficulty: "400", category: "请求回应", audioSpeaker: "male",
      audioText: "Could you send me the revised seating chart?",
      choices: ["The auditorium seats two hundred.", "I'll attach it to an email now.", "No, the meeting starts at nine."], answer: 1,
      explanation: "Could you...? 是请求；I'll attach it... 表示立刻配合。",
      answerTranslation: "我现在就把它附在电子邮件里。", tags: ["listening","part2","request","future-action"]
    },
    {
      id: "P2-091", difficulty: "600", category: "否定问句", audioSpeaker: "female",
      audioText: "Isn't the copier warranty still valid?",
      choices: ["The copies are on my desk.", "A technician fixed the scanner.", "No, it expired last month."], answer: 2,
      explanation: "否定问句是在确认保固状态；No, it expired... 直接修正原先假设。",
      answerTranslation: "不，保固上个月到期了。", tags: ["listening","part2","negative-question","warranty"]
    },
    {
      id: "P2-092", difficulty: "400", category: "频率辨识", audioSpeaker: "male",
      audioText: "How often are the laboratory scales recalibrated?",
      choices: ["Every six months.", "By a certified technician.", "In the equipment cabinet."], answer: 0,
      explanation: "How often 询问频率；every six months 是频率回答。",
      answerTranslation: "每六个月一次。", tags: ["listening","part2","frequency","laboratory"]
    },
    {
      id: "P2-093", difficulty: "600", category: "选择辨识", audioSpeaker: "female",
      audioText: "Which loading dock is the produce shipment going to?",
      choices: ["About forty crates.", "The one behind Warehouse B.", "It arrived before sunrise."], answer: 1,
      explanation: "Which 询问特定码头；the one behind Warehouse B 指出选定地点。",
      answerTranslation: "B 仓库后方的那个码头。", tags: ["listening","part2","which","shipping"]
    },
    {
      id: "P2-094", difficulty: "400", category: "时间辨识", audioSpeaker: "male",
      audioText: "When will the auditors meet with the finance team?",
      choices: ["In the finance director's office.", "They reviewed the annual report.", "Right after lunch."], answer: 2,
      explanation: "When 询问时间；right after lunch 提供明确时段。",
      answerTranslation: "午餐后立刻。", tags: ["listening","part2","when","audit"]
    },
    {
      id: "P2-095", difficulty: "600", category: "陈述回应", audioSpeaker: "female",
      audioText: "The east entrance will be closed during the renovation.",
      choices: ["Then I'll use the parking-garage entrance.", "The contractor submitted an estimate.", "It closes at seven on weekdays."], answer: 0,
      explanation: "对入口封闭的陈述，改走停车场入口是最合理的后续回应。",
      answerTranslation: "那我会改走停车场入口。", tags: ["listening","part2","statement","next-action"]
    },
    {
      id: "P2-096", difficulty: "600", category: "委婉请求", audioSpeaker: "male",
      audioText: "Would you mind checking these sales figures again?",
      choices: ["Sales increased in the northern region.", "Sure, which quarter should I start with?", "The figures are printed in blue."], answer: 1,
      explanation: "Would you mind...? 是委婉请求；Sure... 接受并确认工作范围。",
      answerTranslation: "当然，要从哪一季开始？", tags: ["listening","part2","request","indirect-response"]
    },
    {
      id: "P2-097", difficulty: "800", category: "提议判断", audioSpeaker: "female",
      audioText: "Should we postpone the software demonstration?",
      choices: ["The software license is renewable.", "It was demonstrated in the lobby.", "Let's wait for the client's reply first."], answer: 2,
      explanation: "Should we...? 提出决策；先等客户回复是保留式、但自然的间接回答。",
      answerTranslation: "我们先等客户回复吧。", tags: ["listening","part2","suggestion","indirect-response"]
    },
    {
      id: "P2-098", difficulty: "400", category: "期间辨识", audioSpeaker: "male",
      audioText: "How long is the conference room reserved for?",
      choices: ["Until four thirty.", "For the regional managers.", "On the twelfth floor."], answer: 0,
      explanation: "How long 询问持续时间；until four thirty 表示预约到何时。",
      answerTranslation: "到四点半。", tags: ["listening","part2","duration","reservation"]
    },
    {
      id: "P2-099", difficulty: "400", category: "时间辨识", audioSpeaker: "female",
      audioText: "What time does the airport shuttle leave?",
      choices: ["From the main hotel entrance.", "It holds twelve passengers.", "At a quarter past six."], answer: 2,
      explanation: "What time 询问时刻；at a quarter past six 表示六点十五分。",
      answerTranslation: "六点十五分。", tags: ["listening","part2","time","transportation"]
    },
    {
      id: "P2-100", difficulty: "600", category: "人物辨识", audioSpeaker: "male",
      audioText: "Who's giving the orientation to the new interns?",
      choices: ["The session lasts all morning.", "Daniel from human resources is.", "In the training suite."], answer: 1,
      explanation: "Who's giving...? 询问负责人；Daniel... is 省略 giving the orientation。",
      answerTranslation: "人力资源部的 Daniel。", tags: ["listening","part2","who","orientation"]
    },
    {
      id: "P2-101", difficulty: "600", category: "提议回应", audioSpeaker: "female",
      audioText: "Why don't we move tomorrow's training session online?",
      choices: ["That would solve the room shortage.", "The training manual is on my desk.", "Because the network was upgraded."], answer: 0,
      explanation: "Why don't we...? 是提议而非问原因；That would solve... 表示赞成。",
      answerTranslation: "那样就能解决教室不足的问题。", tags: ["listening","part2","suggestion","function-over-keyword"]
    },
    {
      id: "P2-102", difficulty: "800", category: "否定完成问句", audioSpeaker: "male",
      audioText: "Haven't the revised invoices been sent to the clients?",
      choices: ["The clients requested itemized bills.", "They're still waiting for the director's signature.", "We sent three sales representatives."], answer: 1,
      explanation: "问发票是否已寄出；still waiting for... 间接表示尚未寄出并说明原因。",
      answerTranslation: "它们还在等主管签名。", tags: ["listening","part2","negative-question","status"]
    },
    {
      id: "P2-103", difficulty: "400", category: "地点辨识", audioSpeaker: "female",
      audioText: "Where did you put the inspection forms?",
      choices: ["The inspection took two hours.", "I filled out all six forms.", "In the top drawer of the filing cabinet."], answer: 2,
      explanation: "Where 询问表单位置；in the top drawer... 提供具体地点。",
      answerTranslation: "在文件柜最上层的抽屉里。", tags: ["listening","part2","where","documents"]
    },
    {
      id: "P2-104", difficulty: "600", category: "许可请求", audioSpeaker: "male",
      audioText: "Can I borrow the barcode scanner for a few minutes?",
      choices: ["As soon as I finish this inventory check.", "The barcodes were printed yesterday.", "It takes only a few minutes."], answer: 0,
      explanation: "Can I borrow...? 是许可请求；as soon as... 表示稍后可以借，是自然间接回答。",
      answerTranslation: "等我完成这次库存检查就可以。", tags: ["listening","part2","permission","indirect-response"]
    },
    {
      id: "P2-105", difficulty: "800", category: "陈述推论", audioSpeaker: "female",
      audioText: "The data migration will take two hours longer than expected.",
      choices: ["The database contains customer records.", "It was expected by the technical team.", "Then let's notify the evening-shift staff."], answer: 2,
      explanation: "移转延长会影响晚班；通知晚班员工是最合理的情境反应。",
      answerTranslation: "那我们通知晚班员工吧。", tags: ["listening","part2","statement","inference"]
    },
    {
      id: "P2-106", difficulty: "600", category: "数量辨识", audioSpeaker: "male",
      audioText: "How many candidates have confirmed their interview times?",
      choices: ["The interviews begin on Monday.", "Six have confirmed so far.", "In the human resources office."], answer: 1,
      explanation: "How many 询问数量；six have confirmed 提供人数。",
      answerTranslation: "目前有六位已确认。", tags: ["listening","part2","quantity","recruiting"]
    }
  ];

  window.BUILTIN_BANK.push(...items.map(item=>({
    ...item,
    part: "2",
    prompt: "Choose the best response.",
    translation: "请选出最佳回应。",
    passage: "",
    sourceNote
  })));
})();
