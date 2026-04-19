const form = document.getElementById("positioningForm");
const resultCard = document.getElementById("resultCard");
const scoreOrbit = document.getElementById("scoreOrbit");
const scoreValue = document.getElementById("scoreValue");
const bandLabel = document.getElementById("bandLabel");
const resultTitle = document.getElementById("resultTitle");
const resultSummary = document.getElementById("resultSummary");
const routeText = document.getElementById("routeText");
const styleText = document.getElementById("styleText");
const sprintText = document.getElementById("sprintText");
const steadyText = document.getElementById("steadyText");
const safeText = document.getElementById("safeText");
const actionList = document.getElementById("actionList");
const riskText = document.getElementById("riskText");
const profileTags = document.getElementById("profileTags");
const copySummaryBtn = document.getElementById("copySummaryBtn");
const resetBtn = document.getElementById("resetBtn");

const metricElements = {
  foundation: {
    value: document.getElementById("foundationValue"),
    bar: document.getElementById("foundationBar")
  },
  hard: {
    value: document.getElementById("hardValue"),
    bar: document.getElementById("hardBar")
  },
  experience: {
    value: document.getElementById("experienceValue"),
    bar: document.getElementById("experienceBar")
  },
  strategy: {
    value: document.getElementById("strategyValue"),
    bar: document.getElementById("strategyBar")
  }
};

const fieldScoreMap = {
  schoolLevel: { "985": 18, "211": 14, doubleTop: 11, double: 8 },
  rankLevel: { top1: 32, top3: 28, top5: 24, top10: 20, top15: 15, top20: 10, top30: 6 },
  gpaTrend: { up: 4, stable: 2, down: -2 },
  disciplineHeat: { ultra: -5, hot: -3, normal: 0, niche: 2 },
  goalType: { academic: 0, professional: 2, mixed: 1, phd: 1 },
  regionPreference: { core: -4, east: -2, provincial: 0, flexible: 2 },
  englishLevel: { cet4: 2, cet6_500: 7, cet6_550: 11, ielts: 13, excellent: 15 },
  baseCourseLevel: { weak: 2, medium: 6, good: 10, strong: 13 },
  interviewLevel: { weak: 1, medium: 5, good: 9, strong: 12 },
  materialReady: { none: 0, basic: 4, most: 7, full: 10 },
  researchLevel: { none: 0, course: 4, assist: 8, main: 12, strong: 15 },
  paperLevel: { none: 0, draft: 3, patent: 5, core: 7, top: 10 },
  competitionLevel: { none: 0, campus: 2, provincial: 5, national: 8, top: 10 },
  projectLevel: { none: 0, basic: 3, solid: 6, deep: 9 },
  internshipLevel: { none: 0, short: 2, relevant: 4, strong: 6 },
  awardLevel: { none: 0, school: 2, provincial: 4, national: 6 },
  mentorConnection: { none: 0, browse: 1, contact: 3, positive: 5 },
  crossMajor: { no: 0, adjacent: -3, large: -7 },
  riskPreference: { rush: 0, balanced: 2, safe: 1 },
  campaignStage: { early: 0, camp: 2, pretuimian: 2, final: 1 }
};

const labels = {
  schoolLevel: {
    "985": "985 背景",
    "211": "211 背景",
    doubleTop: "双非强校背景",
    double: "普通双非背景"
  },
  rankLevel: {
    top1: "排名前 1%",
    top3: "排名前 3%",
    top5: "排名前 5%",
    top10: "排名前 10%",
    top15: "排名前 15%",
    top20: "排名前 20%",
    top30: "排名前 30%"
  },
  disciplineHeat: {
    ultra: "顶流热门方向",
    hot: "热门方向",
    normal: "常规方向",
    niche: "细分方向"
  },
  regionPreference: {
    core: "目标地区极卷",
    east: "东部强校集中区",
    provincial: "区域核心城市",
    flexible: "地区灵活"
  },
  goalType: {
    academic: "学硕导向",
    professional: "专硕导向",
    mixed: "学硕专硕都接受",
    phd: "可接受直博"
  },
  englishLevel: {
    cet4: "英语偏弱",
    cet6_500: "英语基础达标",
    cet6_550: "英语竞争力较好",
    ielts: "有国际语言成绩",
    excellent: "英语成绩突出"
  },
  researchLevel: {
    none: "科研薄弱",
    course: "有基础实验",
    assist: "有科研参与",
    main: "有科研主导部分",
    strong: "科研积累较强"
  },
  crossMajor: {
    no: "专业路径连贯",
    adjacent: "相近跨专业",
    large: "大跨度跨专业"
  }
};

const allScoreFields = Object.keys(fieldScoreMap);
const defaultValues = Object.fromEntries(new FormData(form).entries());

const metricGroups = {
  foundation: ["schoolLevel", "rankLevel", "gpaTrend", "awardLevel"],
  hard: ["englishLevel", "baseCourseLevel", "interviewLevel", "materialReady"],
  experience: ["researchLevel", "paperLevel", "competitionLevel", "projectLevel", "internshipLevel"],
  strategy: ["disciplineHeat", "goalType", "regionPreference", "mentorConnection", "crossMajor", "riskPreference", "campaignStage"]
};

const bandConfig = [
  {
    min: 86,
    key: "s",
    label: "S 档",
    title: "强竞争型选手",
    summary: "你的画像已经具备冲击高难度项目的底气，下一步更关键的是缩小目标池、强化材料锋利度，并把每一段经历讲到足够深。"
  },
  {
    min: 74,
    key: "a",
    label: "A 档",
    title: "中上竞争型选手",
    summary: "你的整体画像具备较强竞争力，适合优先冲夏令营和中上层项目，同时把材料深度和叙事完整度继续往上提。"
  },
  {
    min: 62,
    key: "b",
    label: "B 档",
    title: "稳扎稳打型选手",
    summary: "你已经具备可投基础，但更适合用策略换结果。院校池怎么分层、项目怎么讲、什么时候补短板，都会直接影响最终去向。"
  },
  {
    min: 50,
    key: "c",
    label: "C 档",
    title: "需要补强型选手",
    summary: "当前不建议一开始就全力冲高。先把硬指标、材料成熟度和叙事逻辑补到可稳定投递的状态，再考虑局部突破。"
  },
  {
    min: 0,
    key: "d",
    label: "D 档",
    title: "基础重建型选手",
    summary: "你当前更需要先稳住基本盘，补齐关键短板，再逐步扩大投递范围。现在拼的不是海投，而是先形成一套能打的申请材料。"
  }
];

const recommendationMap = {
  "985": [
    { min: 86, sprint: "C9 / 华五 / 顶尖实验室强项目", steady: "中上 985 王牌方向 / 顶尖组导师", safe: "中坚 985 一般方向 / 强 211 王牌专业" },
    { min: 74, sprint: "中坚 985 热门方向 / 强势夏令营", steady: "中坚 985 一般方向 / 头部 211", safe: "强 211 / 本校王牌 / 区域强校" },
    { min: 62, sprint: "部分 985 匹配方向 / 冷门组别", steady: "强 211 / 行业特色强校", safe: "本校优势方向 / 对口专硕" },
    { min: 0, sprint: "谨慎冲少量 985 项目", steady: "强 211 / 本校保底", safe: "本校方向 / 专硕 / 区域院校" }
  ],
  "211": [
    { min: 86, sprint: "中坚 985 热门项目 / 强实验室", steady: "中坚 985 一般方向 / 强 211 王牌组", safe: "强 211 / 本校王牌 / 行业强校" },
    { min: 74, sprint: "中坚 985 匹配方向 / 热门夏令营", steady: "强 211 王牌专业 / 985 一般方向", safe: "中坚 211 / 本校优势项目 / 区域强校" },
    { min: 62, sprint: "少量 985 冷门或匹配方向", steady: "中坚 211 / 行业特色强校", safe: "本校 / 区域 211 / 对口专硕" },
    { min: 0, sprint: "谨慎冲少量热点项目", steady: "本校 / 区域强校", safe: "本校保底 / 对口专硕 / 校内强组" }
  ],
  doubleTop: [
    { min: 86, sprint: "强 211 热门方向 / 新型研究院", steady: "211 优势专业 / 行业特色强校", safe: "本校王牌 / 区域强校 / 对口专硕" },
    { min: 74, sprint: "211 匹配方向 / 研究院项目", steady: "行业特色强校 / 双非头部学院", safe: "本校 / 对口专硕 / 合作院校" },
    { min: 62, sprint: "少量 211 机会项目", steady: "行业特色院校 / 双非强专业", safe: "本校优势方向 / 区域院校" },
    { min: 0, sprint: "谨慎冲少量 211 项目", steady: "本校 / 区域强校", safe: "本校保底 / 就业导向项目" }
  ],
  double: [
    { min: 86, sprint: "强 211 匹配方向 / 少量研究院项目", steady: "行业特色强校 / 区域强校", safe: "本校王牌 / 对口专硕 / 区域院校" },
    { min: 74, sprint: "211 少量匹配机会", steady: "行业特色强校 / 区域核心院校", safe: "本校 / 对口专硕 / 合作院校" },
    { min: 62, sprint: "少量边缘冲刺项目", steady: "双非强专业 / 区域院校", safe: "本校优势方向 / 稳妥专硕" },
    { min: 0, sprint: "少量试投", steady: "本校 / 区域院校", safe: "本校保底 / 就业导向项目 / 稳妥专硕" }
  ]
};

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function normalize(value, min, max) {
  if (max === min) {
    return 1;
  }

  return (value - min) / (max - min);
}

function getGroupRange(keys) {
  return keys.reduce((range, key) => {
    const values = Object.values(fieldScoreMap[key]);
    return {
      min: range.min + Math.min(...values),
      max: range.max + Math.max(...values)
    };
  }, { min: 0, max: 0 });
}

function getFieldScore(field, value) {
  return fieldScoreMap[field][value];
}

function sumScores(values, keys) {
  return keys.reduce((sum, key) => sum + getFieldScore(key, values[key]), 0);
}

function getBand(score) {
  return bandConfig.find((item) => score >= item.min);
}

function getRecommendation(values, score) {
  const pressure =
    Math.abs(getFieldScore("disciplineHeat", values.disciplineHeat)) +
    Math.abs(getFieldScore("regionPreference", values.regionPreference)) +
    Math.abs(getFieldScore("crossMajor", values.crossMajor));
  const adjustedScore = clamp(score - pressure * 0.9, 18, 99);
  return recommendationMap[values.schoolLevel].find((item) => adjustedScore >= item.min);
}

function getMetricScore(values, metricKey) {
  const keys = metricGroups[metricKey];
  const raw = sumScores(values, keys);
  const range = getGroupRange(keys);
  return Math.round(normalize(raw, range.min, range.max) * 100);
}

function getOverallScore(values) {
  const raw = sumScores(values, allScoreFields);
  const range = getGroupRange(allScoreFields);
  return clamp(Math.round(normalize(raw, range.min, range.max) * 81 + 18), 18, 99);
}

function buildTags(values, score) {
  const tags = [
    labels.schoolLevel[values.schoolLevel],
    labels.rankLevel[values.rankLevel],
    labels.disciplineHeat[values.disciplineHeat],
    labels.regionPreference[values.regionPreference],
    labels.goalType[values.goalType],
    labels.englishLevel[values.englishLevel],
    labels.researchLevel[values.researchLevel],
    labels.crossMajor[values.crossMajor]
  ];

  tags.push(score >= 76 ? "适合夏令营主投" : "建议预推免同步发力");
  return tags;
}

function buildWeaknesses(values) {
  const weaknesses = [];

  if (["top15", "top20", "top30"].includes(values.rankLevel)) {
    weaknesses.push("排名竞争力偏弱");
  }

  if (["cet4", "cet6_500"].includes(values.englishLevel)) {
    weaknesses.push("英语成绩不够亮眼");
  }

  if (["weak", "medium"].includes(values.baseCourseLevel)) {
    weaknesses.push("专业基础储备有限");
  }

  if (["weak", "medium"].includes(values.interviewLevel)) {
    weaknesses.push("面试表达稳定性不足");
  }

  if (["none", "course"].includes(values.researchLevel)) {
    weaknesses.push("科研经历偏薄");
  }

  if (values.researchLevel !== "none" && values.paperLevel === "none") {
    weaknesses.push("科研成果尚未转成明确产出");
  }

  if (["none", "basic"].includes(values.materialReady)) {
    weaknesses.push("材料成熟度偏低");
  }

  if (values.mentorConnection === "none" && values.riskPreference !== "safe") {
    weaknesses.push("导师联系推进较慢");
  }

  if (values.crossMajor === "large") {
    weaknesses.push("跨专业解释成本高");
  }

  if (values.disciplineHeat === "ultra" && values.regionPreference === "core") {
    weaknesses.push("目标池竞争强度过高");
  }

  if (values.goalType === "professional" && values.internshipLevel === "none") {
    weaknesses.push("应用型经历支撑不足");
  }

  if (!weaknesses.length) {
    weaknesses.push("主要风险在策略精细化和项目表达深度");
  }

  return weaknesses;
}

function buildActions(values) {
  const actions = [];

  if (["top15", "top20", "top30"].includes(values.rankLevel)) {
    actions.push("优先稳住接下来关键考试和排名，把可证明的成绩优势完整放进成绩单、排名证明和简历里。");
  }

  if (["cet4", "cet6_500"].includes(values.englishLevel)) {
    actions.push("把英语作为最近阶段的补强重点，至少把语言成绩拉到更容易过线、能投热门项目的区间。");
  }

  if (["weak", "medium"].includes(values.baseCourseLevel) || ["weak", "medium"].includes(values.interviewLevel)) {
    actions.push("开始建立专业课高频问答库和中英文自我介绍框架，避免面试时只会讲经历、不会讲基础。");
  }

  if (["none", "course"].includes(values.researchLevel)) {
    actions.push("补一段能讲清“问题、方法、结果、反思”的科研或项目经历，不要让简历只有浅层描述。");
  } else if (values.paperLevel === "none") {
    actions.push("把已有科研重新梳理成可证明成果，哪怕没有正式论文，也要沉淀成报告、专利、软著或完整实验总结。");
  }

  if (["none", "basic"].includes(values.materialReady)) {
    actions.push("立刻启动材料底稿：简历、个人陈述、成绩证明、证书扫描件和命名归档要先搭好。");
  }

  if (values.mentorConnection === "none" && values.riskPreference !== "safe") {
    actions.push("开始筛导师并形成联系列表，尤其是你想冲的项目，不能等到临近截止才临时套磁。");
  }

  if (values.crossMajor !== "no") {
    actions.push("提前把跨专业动机、能力迁移和未来研究计划写成固定话术，面试中要做到短而有说服力。");
  }

  if (values.disciplineHeat === "ultra" || values.regionPreference === "core") {
    actions.push("适当扩大稳妥池，别把所有筹码都压在最卷的城市和最热的方向上。");
  }

  if (values.goalType === "professional" && values.internshipLevel === "none") {
    actions.push("如果偏专硕或应用导向，尽快补一段实习、企业项目或落地案例，增强项目匹配度。");
  }

  if (!actions.length) {
    actions.push("继续精修材料表达，把每段经历打磨到能经得住导师连续追问的程度。");
  }

  return actions.slice(0, 3);
}

function buildRiskText(values, score, weaknesses) {
  if (score >= 84) {
    return `你当前的主要风险不是“背景不够”，而是目标过热或打法不够聚焦。最需要警惕的是：${weaknesses.slice(0, 2).join("、")}。`;
  }

  if (score >= 66) {
    return `你现在最容易出现的问题，是“基础还可以，但结果没有拉满”。核心原因通常集中在：${weaknesses.slice(0, 3).join("、")}。`;
  }

  return `当前风险主要来自多个短板叠加：${weaknesses.slice(0, 3).join("、")}。如果不先补齐这些问题，投递范围和面试稳定性都会受到明显影响。`;
}

function getRouteText(values, score) {
  if (score >= 82 && values.materialReady !== "none" && values.researchLevel !== "none") {
    if (values.goalType === "phd" && ["main", "strong"].includes(values.researchLevel)) {
      return "优先主投夏令营和导师制强项目，同时可同步关注直博或强科研导向的提前考核通道。";
    }

    return "优先主投夏令营，把高质量项目放在前面，预推免作为补位与保底主战场。";
  }

  if (score >= 68) {
    if (values.goalType === "professional") {
      return "夏令营选择性冲刺，预推免作为主战场，专硕与应用型项目可以作为更高效的结果入口。";
    }

    return "夏令营可以冲一批，真正决定结果的主战场更可能在预推免，建议早做稳妥池。";
  }

  if (score >= 56) {
    return "以预推免和稳妥项目为主线，同时保留本校和区域强校保底，不建议前期把目标池定得过高。";
  }

  return "优先保住可录取路径，本校、区域强校和对口项目要同步推进，再择机少量冲刺。";
}

function getStyleText(values) {
  if (values.disciplineHeat === "ultra" && values.regionPreference === "core") {
    return "你选择的是最卷组合，定位结果需要更保守地理解。目标越热，越要提早做稳妥池和导师匹配。";
  }

  if (values.crossMajor === "large") {
    return "大跨度跨专业不会只看热情，更看你能否用课程、项目和研究计划证明自己真的转得过去。";
  }

  if (values.campaignStage === "early") {
    return "你还在前期摸排阶段，最值得做的是先把信息表、材料底稿和学校池框架搭起来。";
  }

  if (values.campaignStage === "final") {
    return "已经进入偏冲刺阶段，材料拖延和信息滞后都会直接影响结果，执行节奏比想法更重要。";
  }

  if (values.goalType === "professional") {
    return "如果你更偏专硕或应用导向，就要让项目、实习和落地能力比单纯“科研热情”更显眼。";
  }

  return "如果你想继续冲高，最需要拉开的不是投递数量，而是材料完成度、导师匹配度和面试表达质量。";
}

function pulseResult() {
  resultCard.classList.remove("is-updating");
  void resultCard.offsetWidth;
  resultCard.classList.add("is-updating");
}

function fillMetric(metricKey, score) {
  metricElements[metricKey].value.textContent = score;
  metricElements[metricKey].bar.style.width = `${score}%`;
}

function evaluate(shouldAnimate = false) {
  const values = Object.fromEntries(new FormData(form).entries());
  const overallScore = getOverallScore(values);
  const band = getBand(overallScore);
  const recommendation = getRecommendation(values, overallScore);
  const weaknesses = buildWeaknesses(values);
  const actions = buildActions(values);
  const tags = buildTags(values, overallScore);

  const foundationScore = getMetricScore(values, "foundation");
  const hardScore = getMetricScore(values, "hard");
  const experienceScore = getMetricScore(values, "experience");
  const strategyScore = getMetricScore(values, "strategy");

  scoreValue.textContent = overallScore;
  bandLabel.textContent = band.label;
  resultTitle.textContent = band.title;
  resultSummary.textContent = band.summary;
  routeText.textContent = getRouteText(values, overallScore);
  styleText.textContent = getStyleText(values);
  sprintText.textContent = recommendation.sprint;
  steadyText.textContent = recommendation.steady;
  safeText.textContent = recommendation.safe;
  riskText.textContent = buildRiskText(values, overallScore, weaknesses);

  resultCard.dataset.band = band.key;
  scoreOrbit.style.setProperty("--score-angle", `${overallScore * 3.6}deg`);

  fillMetric("foundation", foundationScore);
  fillMetric("hard", hardScore);
  fillMetric("experience", experienceScore);
  fillMetric("strategy", strategyScore);

  actionList.innerHTML = "";
  actions.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    actionList.appendChild(li);
  });

  profileTags.innerHTML = "";
  tags.forEach((item) => {
    const tag = document.createElement("span");
    tag.textContent = item;
    profileTags.appendChild(tag);
  });

  if (shouldAnimate) {
    pulseResult();
  }
}

let updateTimer = 0;

function scheduleEvaluate() {
  window.clearTimeout(updateTimer);
  updateTimer = window.setTimeout(() => {
    evaluate(true);
  }, 60);
}

form.addEventListener("change", scheduleEvaluate);
form.addEventListener("input", scheduleEvaluate);

copySummaryBtn.addEventListener("click", async () => {
  const summary = [
    `定位结论：${resultTitle.textContent}`,
    `竞争力指数：${scoreValue.textContent}（${bandLabel.textContent}）`,
    `建议主投路径：${routeText.textContent}`,
    `冲刺档：${sprintText.textContent}`,
    `稳妥档：${steadyText.textContent}`,
    `保底档：${safeText.textContent}`,
    `风险提醒：${riskText.textContent}`
  ].join("\n");

  try {
    await navigator.clipboard.writeText(summary);
    copySummaryBtn.textContent = "已复制";
    window.setTimeout(() => {
      copySummaryBtn.textContent = "复制定位摘要";
    }, 1600);
  } catch (error) {
    copySummaryBtn.textContent = "复制失败";
    window.setTimeout(() => {
      copySummaryBtn.textContent = "复制定位摘要";
    }, 1600);
  }
});

resetBtn.addEventListener("click", () => {
  Object.entries(defaultValues).forEach(([name, value]) => {
    if (form.elements[name]) {
      form.elements[name].value = value;
    }
  });

  evaluate(true);
});

evaluate(false);
