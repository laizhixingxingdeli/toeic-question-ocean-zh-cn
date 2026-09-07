(() => {
  const sourceNote = "Original Part 1 simulation item written for an AI-generated workplace image created for this project.";
  const items = [
    {
      id: "P1-019",
      image: "assets/part1/access-badge-ai-v5.jpg",
      choices: [
        "A receptionist is arranging flowers on a counter.",
        "A woman is tapping an access card on a turnstile reader.",
        "The glass doors are being cleaned.",
        "Some luggage is being carried through the lobby."
      ],
      answer: 1,
      explanation: "女子将门禁卡靠近旋转闸门的读卡区。她没有整理花卉、清洁玻璃门或搬运行李。",
      answerTranslation: "一名女子正在旋转闸门的读卡机上感应门禁卡。",
      difficulty: "600",
      skillTags: ["detail-observation", "tool-purpose", "technology-context"]
    },
    {
      id: "P1-020",
      image: "assets/part1/package-tape-ai-v5.jpg",
      choices: [
        "The worker is scanning a shipping label.",
        "Several boxes are being placed on a shelf.",
        "A worker is sealing a package with tape.",
        "Packing material is being removed from a box."
      ],
      answer: 2,
      explanation: "工作人员正用胶带台沿着纸箱顶部封箱；他没有扫描标签、把箱子上架或取出包材。",
      answerTranslation: "一名工作人员正在用胶带封住包裹。",
      difficulty: "400",
      skillTags: ["detail-observation", "tool-purpose"]
    },
    {
      id: "P1-021",
      image: "assets/part1/thermostat-ai-v5.jpg",
      choices: [
        "A worker is adjusting a wall-mounted thermostat.",
        "A picture is being hung in a hallway.",
        "The wall is being painted.",
        "Some wiring is being removed from the ceiling."
      ],
      answer: 0,
      explanation: "工作人员伸手按下墙上的恒温器控制面板。画面没有挂画、油漆或拆除天花板线路。",
      answerTranslation: "一名工作人员正在调整壁挂式恒温器。",
      difficulty: "600",
      skillTags: ["detail-observation", "tool-purpose", "workplace-context"]
    },
    {
      id: "P1-022",
      image: "assets/part1/training-room-ai-v5.jpg",
      choices: [
        "The chairs have been stacked beside the wall.",
        "Several people are watching a presentation.",
        "Tables are arranged around the edge of the room.",
        "Rows of chairs are facing a presentation screen."
      ],
      answer: 3,
      explanation: "空教室中的椅子分列成数排，全部朝向前方的简报幕。椅子没有堆叠，现场也没有人或桌子。",
      answerTranslation: "一排排椅子面向简报幕。",
      difficulty: "600",
      skillTags: ["visual-literacy", "spatial-relation", "object-state"]
    },
    {
      id: "P1-023",
      image: "assets/part1/bicycle-lock-ai-v5.jpg",
      choices: [
        "A bicycle is being loaded onto a vehicle.",
        "A commuter is fastening a bicycle to a rack.",
        "The bicycle's rear tire is being replaced.",
        "Several cyclists are riding past an office."
      ],
      answer: 1,
      explanation: "通勤者将锁具环绕自行车车架与停车架，正在固定自行车；画面没有车辆、换胎或其他骑士。",
      answerTranslation: "一名通勤者正在把自行车锁在停车架上。",
      difficulty: "600",
      skillTags: ["detail-observation", "tool-purpose", "spatial-relation"]
    },
    {
      id: "P1-024",
      image: "assets/part1/library-cart-ai-v5.jpg",
      choices: [
        "A librarian is placing a book on a rolling cart.",
        "Books are being packed into cardboard boxes.",
        "A customer is reading at a table.",
        "The shelves are being moved across the room."
      ],
      answer: 0,
      explanation: "图书馆员双手拿着书，正将它放到有轮子的书车上；画面没有纸箱、阅读桌或移动书架。",
      answerTranslation: "一名图书馆员正在把书放到推车上。",
      difficulty: "400",
      skillTags: ["detail-observation", "workplace-context"]
    },
    {
      id: "P1-025",
      image: "assets/part1/cable-coil-ai-v5.jpg",
      choices: [
        "A technician is carrying a speaker onto a stage.",
        "The floor is being cleaned with a machine.",
        "A cable is being connected to a wall outlet.",
        "A technician is coiling an electrical cable."
      ],
      answer: 3,
      explanation: "技术人员双手整理多圈电缆，正在将它卷收。电缆没有接到插座，也没有人搬喇叭或清洁地面。",
      answerTranslation: "一名技术人员正在卷收电缆。",
      difficulty: "600",
      skillTags: ["detail-observation", "tool-purpose", "object-state"]
    }
  ];

  window.BUILTIN_BANK.push(...items.map((item) => ({
    ...item,
    part: "1",
    category: "图片描述",
    prompt: "Look at the picture and select the sentence that best describes it.",
    translation: "请看图片，选出最符合画面的叙述。",
    passage: "",
    audioText: item.choices.map((choice, index) => `${String.fromCharCode(65 + index)}. ${choice}`).join(" "),
    audioTranslation: item.answerTranslation,
    imageAlt: "Part 1 question photograph.",
    imageOrigin: "ai-generated",
    imageGenerator: "OpenAI",
    imageLicense: "本专案原创模拟素材",
    imageLicenseUrl: "",
    tags: ["part1", "photo-description", "listening", "ai-generated", ...(item.skillTags || [])],
    sourceNote
  })));
})();
