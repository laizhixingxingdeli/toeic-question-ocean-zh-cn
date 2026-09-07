(() => {
  const sourceNote = "Original Part 1 simulation item written for an AI-generated workplace image created for this project.";
  const items = [
    {
      id: "P1-009",
      image: "assets/part1/reception-ai-v3.jpg",
      choices: [
        "A visitor is signing a form.",
        "A woman is speaking on the phone at a reception desk.",
        "Some chairs are being carried through the lobby.",
        "A computer is being packed into a box."
      ],
      answer: 1,
      explanation: "女子坐在接待柜台后方，手持电话听筒交谈；画面中没有访客填表、搬运椅子或装箱电脑。",
      answerTranslation: "一名女子正在接待柜台讲电话。",
      difficulty: "400"
    },
    {
      id: "P1-010",
      image: "assets/part1/solar-ai-v3.jpg",
      choices: [
        "A technician is inspecting a row of solar panels.",
        "The panels are covered with snow.",
        "A worker is painting the roof.",
        "Some equipment is being loaded into a truck."
      ],
      answer: 0,
      explanation: "技术人员跪在太阳能板旁，正使用仪表检查设备；屋顶上没有积雪、油漆作业或卡车。",
      answerTranslation: "一名技术人员正在检查一排太阳能板。",
      difficulty: "600"
    },
    {
      id: "P1-011",
      image: "assets/part1/barcode-ai-v3.jpg",
      choices: [
        "A worker is stacking some empty pallets.",
        "A package is being wrapped with a ribbon.",
        "A worker is scanning a label on a package.",
        "Some boxes are displayed in a refrigerator."
      ],
      answer: 2,
      explanation: "物流人员手持扫描器，对准工作桌上纸箱的标签；画面中没有栈板、缎带或冷藏展示柜。",
      answerTranslation: "一名工作人员正在扫描包裹上的标签。",
      difficulty: "400"
    },
    {
      id: "P1-012",
      image: "assets/part1/plants-ai-v3.jpg",
      choices: [
        "Some furniture is being polished.",
        "A tree is being planted outdoors.",
        "Several people are waiting for an elevator.",
        "A woman is watering potted plants in a lobby."
      ],
      answer: 3,
      explanation: "女子在室内大厅使用浇水壶照顾一排盆栽；她没有擦拭家具、在户外种树或等候电梯。",
      answerTranslation: "一名女子正在大厅里为盆栽浇水。",
      difficulty: "400"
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
    tags: ["part1", "photo-description", "listening", "ai-generated"],
    sourceNote
  })));
})();
