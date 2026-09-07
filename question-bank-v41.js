(() => {
  const sourceNote = "Original TOEIC-style Part 3/4 simulation set for v4.1. Official directions informed structure only; no official question text or audio was copied.";
  const sharedTabletAudio = {
    audioText: "M: Did the security update finish on the reception tablets?\nW: Not yet. The network team found a compatibility issue with the older models.\nM: We have visitors arriving at nine tomorrow. Can we use the backup login page?\nW: Yes, but I will ask the team to test it again this afternoon.",
    audioTranslation: "男：接待平板的资安更新完成了吗？\n女：还没有。网络团队发现旧机型有相容性问题。\n男：明天九点有访客到。可以用备用登录页吗？\n女：可以，但我会请团队今天下午再测一次。"
  };
  const groups = [
    {
      groupId: "P3-G18", part: "3", difficulty: "800", category: "接待系统更新",
      ...sharedTabletAudio,
      tags: ["listening", "conversation", "security", "technology"],
      questions: [
        {
          id: "P3-G18-Q2", prompt: "What temporary solution does the man suggest?",
          choices: ["Printing visitor badges in advance", "Replacing all of the tablets", "Using a backup login page", "Canceling tomorrow's appointments"], answer: 2,
          explanation: "男方问 Can we use the backup login page?，所以暂时方案是使用备用登录页。",
          translation: "男方提出哪一项暂时解决方案？", tags: ["solution"]
        },
        {
          id: "P3-G18-Q3", prompt: "Why do the tablets need to be ready by tomorrow morning?",
          choices: ["A network audit will begin", "Visitors are expected at nine", "A delivery will be checked in", "The office will close at noon"], answer: 1,
          explanation: "男方说 visitors arriving at nine tomorrow，接待系统必须在访客抵达前可用。",
          translation: "为什么平板必须在明早前准备好？", tags: ["reason", "time"]
        }
      ]
    },
    {
      groupId: "P3-G19", part: "3", difficulty: "800", category: "AI 会议逐字稿",
      audioText: "W: Did you enable automatic transcription for tomorrow's client briefing?\nM: Not yet. The legal department says we need each guest's consent before recording.\nW: Then I'll add a consent notice to the invitation and ask the account manager to confirm with the guests.\nM: Good. Once she replies, I can set the assistant to delete the recording after thirty days.",
      audioTranslation: "女：你启用明天客户简报的自动逐字稿了吗？\n男：还没有。法务部门说录音前必须取得每位来宾的同意。\n女：那我会在邀请函加入同意通知，并请客户经理向来宾确认。\n男：很好。她回复后，我就能设置助理在三十天后删除录音。",
      tags: ["listening", "conversation", "ai", "privacy"],
      questions: [
        {
          id: "P3-G19-Q1", prompt: "Why has automatic transcription not been enabled?",
          choices: ["The briefing was postponed", "Guest consent is still required", "The assistant needs an update", "The invitation has already been sent"], answer: 1,
          explanation: "男方说法务要求 recording 前取得 each guest's consent，因此尚未启用。",
          translation: "为什么尚未启用自动逐字稿？", tags: ["reason"]
        },
        {
          id: "P3-G19-Q2", prompt: "What will the woman do?",
          choices: ["Replace the meeting assistant", "Shorten the client briefing", "Revise the invitation and contact an account manager", "Delete an earlier recording"], answer: 2,
          explanation: "女方会 add a consent notice，并 ask the account manager to confirm。",
          translation: "女方将会做什么？", tags: ["next-action"]
        },
        {
          id: "P3-G19-Q3", prompt: "What will happen after the account manager replies?",
          choices: ["A deletion schedule will be configured", "The briefing will move to another room", "The legal department will send invoices", "Guests will receive new devices"], answer: 0,
          explanation: "男方说 Once she replies，就设置录音在三十天后自动删除。",
          translation: "客户经理回复后会发生什么事？", tags: ["sequence", "inference"]
        }
      ]
    },
    {
      groupId: "P3-G20", part: "3", difficulty: "600", category: "电动车充电设备",
      audioText: "M: The facilities dashboard shows that two chargers in the parking garage are offline.\nW: The contractor found water damage in the control cabinet. A replacement part will arrive Thursday morning.\nM: Our finance workshop starts at ten that day, and several visitors said they will drive electric cars.\nW: I'll reserve four spaces at the public charging lot across the street and include a map in the reminder.",
      audioTranslation: "男：设施仪表板显示停车场有两座充电器离线。\n女：承包商在控制箱发现水损，替换零件星期四早上会到。\n男：我们的财务工作坊那天十点开始，而且几位访客说会开电动车。\n女：我会预订街对面公共充电站的四个车位，并在提醒信中附上地图。",
      tags: ["listening", "conversation", "facilities", "sustainability"],
      questions: [
        {
          id: "P3-G20-Q1", prompt: "What problem are the speakers discussing?",
          choices: ["Two vehicle chargers are not working", "A workshop room is unavailable", "A contractor sent the wrong invoice", "Visitors cannot find the parking garage"], answer: 0,
          explanation: "开头指出 two chargers ... are offline，主问题是两座充电器故障。",
          translation: "说话者正在讨论什么问题？", tags: ["problem"]
        },
        {
          id: "P3-G20-Q2", prompt: "Why is the man concerned about Thursday morning?",
          choices: ["A repair estimate is due", "The parking garage will close", "Workshop visitors may need charging", "The dashboard will be replaced"], answer: 2,
          explanation: "工作坊周四十点开始，且多位访客会开电动车，因此他担心充电需求。",
          translation: "男方为什么担心星期四早上？", tags: ["reason", "inference"]
        },
        {
          id: "P3-G20-Q3", prompt: "What will the woman probably do next?",
          choices: ["Cancel the finance workshop", "Inspect the control cabinet", "Order two electric cars", "Arrange spaces at another charging lot"], answer: 3,
          explanation: "女方说会 reserve four spaces at the public charging lot，表示将安排替代充电车位。",
          translation: "女方接下来可能会做什么？", tags: ["next-action"]
        }
      ]
    },
    {
      groupId: "P3-G21", part: "3", difficulty: "800", category: "无密码登录",
      audioText: "W: Are the warehouse tablets ready for passkey sign-in?\nM: The pilot worked on the newer devices, but twelve older scanners cannot install the security update.\nW: The leased replacements are scheduled to arrive Tuesday. What should the night shift use until then?\nM: I'll issue temporary security keys and leave a sign-out sheet with the supervisor.",
      audioTranslation: "女：仓库平板已准备好使用通行金钥登录了吗？\n男：新装置的试行成功了，但十二台旧扫描器无法安装安全更新。\n女：租用的替换设备预定星期二抵达。在那之前夜班该用什么？\n男：我会发放临时安全金钥，并把领用表交给主管。",
      tags: ["listening", "conversation", "cybersecurity", "warehouse"],
      questions: [
        {
          id: "P3-G21-Q1", prompt: "What problem does the man mention?",
          choices: ["New tablets were delivered late", "Some scanners cannot install an update", "The night supervisor lost a form", "The pilot program was canceled"], answer: 1,
          explanation: "男方说 twelve older scanners cannot install the security update。",
          translation: "男方提到什么问题？", tags: ["problem"]
        },
        {
          id: "P3-G21-Q2", prompt: "What is expected to happen on Tuesday?",
          choices: ["A supervisor will start the night shift", "A pilot report will be published", "Replacement devices will arrive", "Employees will return security keys"], answer: 2,
          explanation: "女方说 leased replacements are scheduled to arrive Tuesday。",
          translation: "星期二预计会发生什么事？", tags: ["time", "detail"]
        },
        {
          id: "P3-G21-Q3", prompt: "What will the man provide?",
          choices: ["Temporary security keys", "New warehouse shelves", "A software training video", "Printed delivery labels"], answer: 0,
          explanation: "男方明确说 I'll issue temporary security keys。",
          translation: "男方将提供什么？", tags: ["next-action"]
        }
      ]
    },
    {
      groupId: "P4-G16", part: "4", difficulty: "800", category: "仓储无人机公告",
      audioText: "Speaker: Attention, distribution staff. Starting Monday, small indoor drones will scan shelf labels after the warehouse closes. Please keep the main aisles clear by eight thirty P.M. During the first week, technicians will be on site to monitor each flight. If a drone stops unexpectedly, do not move it. Submit an incident through the operations app. Manual cycle counts will continue in the refrigerated zone until its safety test is complete.",
      audioTranslation: "请配送中心员工注意。从星期一起，小型室内无人机会在仓库关闭后扫描货架标签。请在晚上八点半前保持主要走道畅通。第一周会有技术人员在场监控每次飞行。若无人机意外停止，请勿移动它，并通过营运应用程序回报事件。冷藏区在安全测试完成前仍会采人工盘点。",
      tags: ["listening", "talk", "warehouse", "automation"],
      questions: [
        {
          id: "P4-G16-Q1", prompt: "What is the purpose of the announcement?",
          choices: ["To recruit warehouse technicians", "To explain a new inventory procedure", "To announce an earlier closing time", "To report missing shelf labels"], answer: 1,
          explanation: "公告说明无人机扫描货架标签的新流程及员工应配合事项。",
          translation: "这则公告的目的是什么？", tags: ["purpose"]
        },
        {
          id: "P4-G16-Q2", prompt: "By what time should the main aisles be clear?",
          choices: ["By 8:30 P.M.", "By 9:00 A.M.", "Before Monday noon", "After the first week"], answer: 0,
          explanation: "讲者要求 keep the main aisles clear by eight thirty P.M.。",
          translation: "主要走道应在几点前净空？", tags: ["time"]
        },
        {
          id: "P4-G16-Q3", prompt: "Where will manual cycle counts continue?",
          choices: ["In the loading area", "Along the main aisles", "Near the operations office", "In the refrigerated zone"], answer: 3,
          explanation: "最后一句指出 Manual cycle counts will continue in the refrigerated zone。",
          translation: "哪里仍会继续人工盘点？", tags: ["location", "detail"]
        }
      ]
    },
    {
      groupId: "P4-G17", part: "4", difficulty: "600", category: "循环包装计划",
      audioText: "Speaker: This message is for suppliers enrolled in our reusable-packaging program. Beginning August first, eligible deliveries should arrive in the blue tracking totes. Scan the barcode on each tote when it is received, and return the empty container within ten business days. Report damaged containers through the supplier portal rather than sending them back. A packaging discount will appear on the invoice following each completed return.",
      audioTranslation: "这则消息提供给参加可重复使用包装计划的供应商。自八月一日起，符合资格的货物应使用蓝色追踪箱配送。收到时请扫描每个箱子的条码，并在十个工作天内归还空箱。损坏的容器请通过供应商入口网站回报，不要寄回。每次完成归还后，包装折扣会显示在下一张发票上。",
      tags: ["listening", "talk", "suppliers", "sustainability"],
      questions: [
        {
          id: "P4-G17-Q1", prompt: "Who is the message intended for?",
          choices: ["Customers awaiting refunds", "Drivers applying for jobs", "Suppliers in a packaging program", "Employees ordering office furniture"], answer: 2,
          explanation: "开头明确说 This message is for suppliers enrolled in our reusable-packaging program。",
          translation: "这则消息是提供给谁的？", tags: ["audience"]
        },
        {
          id: "P4-G17-Q2", prompt: "What must be done within ten business days?",
          choices: ["An invoice must be paid", "An empty tote must be returned", "A barcode must be replaced", "A delivery route must be approved"], answer: 1,
          explanation: "讲者要求 return the empty container within ten business days。",
          translation: "十个工作天内必须完成什么？", tags: ["deadline", "detail"]
        },
        {
          id: "P4-G17-Q3", prompt: "What benefit is mentioned?",
          choices: ["A discount on a following invoice", "Free delivery on weekends", "A longer return period", "Priority access to new products"], answer: 0,
          explanation: "完成归还后，packaging discount 会出现在下一张发票。",
          translation: "讲者提到什么好处？", tags: ["benefit"]
        }
      ]
    },
    {
      groupId: "P4-G18", part: "4", difficulty: "600", category: "交通应用程序更新",
      audioText: "Speaker: Please note that the MetroLink mobile ticketing app will be unavailable this Sunday from one to four A.M. while we install a security upgrade. Ticket kiosks at all stations will remain in service. Tickets purchased before the outage and saved on a device can still be displayed to station staff. Monthly-pass users do not need to take any action. When the updated app returns on Monday, it will also provide alerts when a train's departure platform changes.",
      audioTranslation: "请注意，MetroLink 行动购票应用程序将于本周日上午一点至四点因安装安全更新而无法使用。所有车站的售票机仍会运作。中断前购买并存储在装置上的车票仍可出示给站务人员。月票用户无须采取任何行动。更新后的应用程序星期一恢复时，也会提供列车出发月台变更通知。",
      tags: ["listening", "talk", "transportation", "mobile-app"],
      questions: [
        {
          id: "P4-G18-Q1", prompt: "Why will the mobile app be unavailable?",
          choices: ["Station staff will receive training", "Ticket prices are changing", "A new rail line is opening", "A security upgrade will be installed"], answer: 3,
          explanation: "讲者说 app 暂停是 while we install a security upgrade。",
          translation: "行动应用程序为什么会暂停服务？", tags: ["reason"]
        },
        {
          id: "P4-G18-Q2", prompt: "How can passengers buy tickets during the outage?",
          choices: ["From station staff", "At station kiosks", "On the updated app", "By calling customer service"], answer: 1,
          explanation: "公告指出 Ticket kiosks at all stations will remain in service。",
          translation: "系统中断期间乘客如何购票？", tags: ["solution", "detail"]
        },
        {
          id: "P4-G18-Q3", prompt: "What feature will the updated app provide?",
          choices: ["Automatic monthly-pass renewal", "Live station video", "Departure-platform change alerts", "Discounts for early trains"], answer: 2,
          explanation: "最后提到新版会提供 alerts when a train's departure platform changes。",
          translation: "更新后的应用程序会提供什么功能？", tags: ["feature", "detail"]
        }
      ]
    }
  ];

  window.BUILTIN_BANK.push(...groups.flatMap(group => group.questions.map(question => ({
    id: question.id,
    part: group.part,
    difficulty: group.difficulty,
    category: group.category,
    prompt: question.prompt,
    choices: question.choices,
    answer: question.answer,
    explanation: question.explanation,
    translation: question.translation,
    passage: "",
    audioText: group.audioText,
    audioTranslation: group.audioTranslation,
    groupId: group.groupId,
    tags: [...group.tags, ...(question.tags || [])],
    sourceNote
  }))));
})();
