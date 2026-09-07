(() => {
  const pexelsSourceNote = "Original Part 1 simulation item written for a locally stored Pexels-licensed photograph.";
  const generatedSourceNote = "Original Part 1 simulation item written for an AI-generated workplace image created for this project.";
  const items = [
    {
      id: "P1-001",
      image: "assets/part1/meeting-ai-v2.jpg",
      imageAlt: "Part 1 question photograph.",
      imageOrigin: "ai-generated",
      imageGenerator: "OpenAI",
      choices: [
        "A woman is writing on a whiteboard.",
        "Several people are gathered around a conference table.",
        "Some office chairs are being stacked.",
        "A man is repairing a computer."
      ],
      answer: 1,
      explanation: "照片中有数人坐在会议桌旁，桌上放着笔电、文件与平板，因此 gathered around a conference table 最符合画面。",
      answerTranslation: "几个人正聚在会议桌旁。",
      difficulty: "400"
    },
    {
      id: "P1-002",
      image: "assets/part1/warehouse.jpg",
      imageAlt: "Part 1 question photograph.",
      imageCredit: "Tiger Lily",
      imageSource: "https://www.pexels.com/photo/men-working-in-a-warehouse-4481260/",
      choices: [
        "Workers are standing between shelves of boxes.",
        "Boxes are being loaded onto a delivery truck.",
        "The warehouse shelves are completely empty.",
        "A worker is climbing a ladder."
      ],
      answer: 0,
      explanation: "照片从上方拍摄，数名工作人员站在堆放箱子的仓库货架之间；没有卡车、空货架或梯子。",
      answerTranslation: "工作人员正站在堆放箱子的货架之间。",
      difficulty: "400"
    },
    {
      id: "P1-003",
      image: "assets/part1/airport.jpg",
      imageAlt: "Part 1 question photograph.",
      imageCredit: "Magic K",
      imageSource: "https://www.pexels.com/photo/busy-people-on-the-airport-terminal-6726195/",
      choices: [
        "Passengers are boarding a bus outdoors.",
        "The terminal seats have all been removed.",
        "Travelers are waiting in an airport terminal with luggage.",
        "A pilot is checking an aircraft engine."
      ],
      answer: 2,
      explanation: "画面是机场候机区，多位旅客在座位与大型窗户附近等候，并带着行李。",
      answerTranslation: "旅客带着行李在机场航厦内等候。",
      difficulty: "400"
    },
    {
      id: "P1-004",
      image: "assets/part1/construction.jpg",
      imageAlt: "Part 1 question photograph.",
      imageCredit: "Pexels User",
      imageSource: "https://www.pexels.com/photo/workers-at-work-on-street-9258891/",
      choices: [
        "Customers are entering a supermarket.",
        "The workers are painting the side of a building.",
        "Several bicycles are parked beside the road.",
        "Construction workers are standing behind a roadside barrier."
      ],
      answer: 3,
      explanation: "照片中的工人穿着安全背心与安全帽，站在道路施工围栏后方。",
      answerTranslation: "施工人员正站在路边的施工围栏后方。",
      difficulty: "600"
    },
    {
      id: "P1-005",
      image: "assets/part1/restaurant-ai-v2.jpg",
      imageAlt: "Part 1 question photograph.",
      imageOrigin: "ai-generated",
      imageGenerator: "OpenAI",
      choices: [
        "The dining room is being swept.",
        "A server is carrying a tray of food.",
        "Customers are reading menus at an empty table.",
        "A chef is washing dishes in a kitchen."
      ],
      answer: 1,
      explanation: "画面中央的餐厅服务人员正端着放有多份餐点的托盘。",
      answerTranslation: "一名服务人员正端着一盘食物。",
      difficulty: "400"
    },
    {
      id: "P1-006",
      image: "assets/part1/printer-ai-v2.jpg",
      imageAlt: "Part 1 question photograph.",
      imageOrigin: "ai-generated",
      imageGenerator: "OpenAI",
      choices: [
        "A man is operating an office printer.",
        "A man is carrying a stack of folders.",
        "The printer is being moved through a doorway.",
        "Some documents are being posted on a wall."
      ],
      answer: 0,
      explanation: "男子站在完整入镜的办公室影印机旁，手指正操作控制面板；他没有搬文件或移动机器。",
      answerTranslation: "一名男子正在操作办公室打印机。",
      difficulty: "400"
    },
    {
      id: "P1-007",
      image: "assets/part1/delivery.jpg",
      imageAlt: "Part 1 question photograph.",
      imageCredit: "Artem Podrez",
      imageSource: "https://www.pexels.com/photo/man-stacking-boxes-in-a-van-5025665/",
      choices: [
        "A vehicle is being washed.",
        "The boxes have been placed beside the road.",
        "A worker is placing a box inside a van.",
        "A customer is signing for a package."
      ],
      answer: 2,
      explanation: "工作人员手上拿着纸箱，正面向已堆放许多箱子的厢型车内部。",
      answerTranslation: "一名工作人员正把箱子放进厢型车里。",
      difficulty: "400"
    },
    {
      id: "P1-008",
      image: "assets/part1/station.jpg",
      imageAlt: "Part 1 question photograph.",
      imageCredit: "ready made",
      imageSource: "https://www.pexels.com/photo/people-at-the-train-station-3921540/",
      choices: [
        "The railway tracks are being repaired.",
        "A train is crossing a bridge.",
        "Every platform is completely empty.",
        "Passengers are waiting on a train platform."
      ],
      answer: 3,
      explanation: "照片中可见多名乘客分散在车站月台上等候；铁轨没有施工，也没有列车过桥。",
      answerTranslation: "乘客们正在火车月台上等候。",
      difficulty: "400"
    }
  ];

  window.BUILTIN_BANK.push(...items.map((item) => {
    const isGenerated = item.imageOrigin === "ai-generated";
    return {
      ...item,
      part: "1",
      category: "图片描述",
      prompt: "Look at the picture and select the sentence that best describes it.",
      translation: "请看图片，选出最符合画面的叙述。",
      passage: "",
      audioText: item.choices.map((choice, index) => `${String.fromCharCode(65 + index)}. ${choice}`).join(" "),
      audioTranslation: item.answerTranslation,
      imageLicense: isGenerated ? "本专案原创模拟素材" : "Pexels License",
      imageLicenseUrl: isGenerated ? "" : "https://www.pexels.com/legal-pages/license/",
      tags: ["part1", "photo-description", "listening", isGenerated ? "ai-generated" : "pexels-license"],
      sourceNote: isGenerated ? generatedSourceNote : pexelsSourceNote
    };
  }));
})();
