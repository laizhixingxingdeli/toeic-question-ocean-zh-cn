(() => {
  const VALID_TYPES = new Set(["original", "official", "licensed", "external", "user"]);
  const DEFAULT_ORIGINAL = {
    type: "original",
    label: "本站原创模拟",
    provider: "TOEIC Question Ocean",
    url: "",
    detail: "题文、选项与解析由本站自行撰写；外部资料仅用于核对题型与作答节奏。"
  };

  const clean = (value, max = 500) => String(value ?? "").trim().slice(0, max);
  const httpsUrl = (value) => {
    const url = clean(value, 500);
    return /^https:\/\//i.test(url) ? url : "";
  };

  function resolve(question = {}) {
    const type = VALID_TYPES.has(question.sourceType) ? question.sourceType : "";
    if (type === "user") {
      const declared = clean(question.sourceLabel, 80);
      return {
        type: "user",
        label: declared && declared !== "个人导入" ? `个人导入 · ${declared}` : "个人导入",
        provider: "用户",
        url: "",
        detail: clean(question.sourceDetail, 500) || "此题由用户导入，来源文字未经本站授权验证。"
      };
    }
    if (type) {
      return {
        type,
        label: clean(question.sourceLabel, 80) || DEFAULT_ORIGINAL.label,
        provider: clean(question.sourceProvider, 80) || (type === "original" ? DEFAULT_ORIGINAL.provider : "外部来源"),
        url: httpsUrl(question.sourceUrl),
        detail: clean(question.sourceDetail || question.sourceNote, 500) || DEFAULT_ORIGINAL.detail
      };
    }
    return { ...DEFAULT_ORIGINAL };
  }

  window.TOEIC_QUESTION_PROVENANCE = { version: "1.0", validTypes: [...VALID_TYPES], resolve };
})();
