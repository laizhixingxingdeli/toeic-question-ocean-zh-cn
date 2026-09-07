(() => {
  const sourceNote = "Original Part 1 simulation item written for an AI-generated workplace image created for this project.";
  const items = [
    {
      id: "P1-013",
      image: "assets/part1/ev-charging-ai-v4.jpg",
      choices: [
        "A charging cable is being connected to a vehicle.",
        "The windshield is being washed.",
        "A mechanic is replacing a tire.",
        "Some boxes are being unloaded from the trunk."
      ],
      answer: 0,
      explanation: "男子正把充电接头插入车身后侧的充电口。画面中没有清洗挡风玻璃、更换轮胎或从行李厢卸货。",
      answerTranslation: "一条充电线正被接上车辆。",
      difficulty: "600",
      skillTags: ["detail-observation", "technology-context"]
    },
    {
      id: "P1-014",
      image: "assets/part1/housekeeping-ai-v4.jpg",
      choices: [
        "A bed is being moved through the hallway.",
        "A housekeeper is folding towels beside a cart.",
        "The cart has been loaded with cardboard boxes.",
        "Someone is vacuuming the carpet."
      ],
      answer: 1,
      explanation: "房务人员站在工作推车旁折叠白色毛巾。走廊上没有搬床、纸箱或吸尘作业。",
      answerTranslation: "一名房务人员正在推车旁折叠毛巾。",
      difficulty: "400",
      skillTags: ["detail-observation", "workplace-context"]
    },
    {
      id: "P1-015",
      image: "assets/part1/high-shelf-ai-v4.jpg",
      choices: [
        "The storage shelves are completely empty.",
        "A ladder has been folded against a wall.",
        "A worker is placing a box on a high shelf.",
        "Some boxes are being carried outdoors."
      ],
      answer: 2,
      explanation: "工作人员站在梯子上，双手正把纸箱放到较高的货架。货架并非空的，梯子也没有收起。",
      answerTranslation: "一名工作人员正在把箱子放上高处的架子。",
      difficulty: "600",
      skillTags: ["detail-observation", "spatial-relation"]
    },
    {
      id: "P1-016",
      image: "assets/part1/transit-map-ai-v4.jpg",
      choices: [
        "Passengers are boarding a train.",
        "A traveler is buying a ticket from a machine.",
        "The transit shelter is completely empty.",
        "Two commuters are comparing transit maps."
      ],
      answer: 3,
      explanation: "两名通勤者手持纸本路线图，旁边也有大型路线图，显示他们正在比对交通信息；画面没有列车或售票机。",
      answerTranslation: "两名通勤者正在比较交通路线图。",
      difficulty: "600",
      skillTags: ["visual-literacy", "context-evidence"]
    },
    {
      id: "P1-017",
      image: "assets/part1/window-measure-ai-v4.jpg",
      choices: [
        "A worker is measuring the width of a window frame.",
        "Some curtains are being hung.",
        "The glass is being cleaned.",
        "The window frame is being painted."
      ],
      answer: 0,
      explanation: "工作人员将卷尺水平拉过窗框，正在量测宽度。画面中没有窗帘、清洁工具或油漆刷。",
      answerTranslation: "一名工作人员正在测量窗框的宽度。",
      difficulty: "600",
      skillTags: ["detail-observation", "tool-purpose"]
    },
    {
      id: "P1-018",
      image: "assets/part1/cafe-chairs-ai-v4.jpg",
      choices: [
        "Customers are being served at the tables.",
        "The tables have been covered with tablecloths.",
        "Several chairs have been stacked beside cafe tables.",
        "The awning has been folded above the entrance."
      ],
      answer: 2,
      explanation: "数张椅子整齐堆叠在咖啡馆桌子旁。桌面没有桌巾或顾客，遮阳棚则是展开状态。",
      answerTranslation: "几张椅子堆叠在咖啡馆桌子旁。",
      difficulty: "800",
      skillTags: ["visual-literacy", "object-state"]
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
