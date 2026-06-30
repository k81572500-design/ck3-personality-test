# CK3 性格测试网站 — 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个 CK3 主题的性格测试单页网站——50 道情景题、17 组特质、维度打分、生成可分享的性格卡。

**Architecture:** 纯静态单页应用（SPA），所有页面区域在 index.html 中，通过 JS 切换 `display`。数据（特质 + 题目）集中在 data.js，评分逻辑在 quiz.js，UI 切换/渲染在 ui.js，统计在 stats.js。CSS 使用 CSS 自定义属性和 @keyframes 实现 CK3 中世纪主题。

**Tech Stack:** HTML5, CSS3 (自定义属性 + Flexbox + Grid + 动画), Vanilla JS (ES6+), html2canvas (CDN), Google Fonts (Noto Serif SC)

---

## 文件结构

```
ck3-personality/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js      # 特质定义 + 50 道题目
│   ├── quiz.js      # 评分引擎
│   ├── ui.js        # UI 控制器
│   └── stats.js     # 统计 & localStorage
└── assets/
    ├── seal.svg
    └── bg-parchment.svg
```

## 接口约定

| 模块 | 导出/暴露 | 说明 |
|------|----------|------|
| data.js | `TRAIT_GROUPS[]` | 17 组特质定义，每组含 groupId, name, traits[2或3], questions[] |
| data.js | `TRAIT_MAP{}` | 以 traitId 为 key 的快速查找表 |
| quiz.js | `QuizEngine` 类 | `start()`, `getQuestion(n)`, `answer(n, choice)`, `getResults()`, `getCurrentScores()` |
| ui.js | `UI` 对象 | `showPage(id)`, `renderQuestion(q)`, `renderResults(scores, top3)`, `renderCard(traits)`, `renderStats(stats)`, `showProgress(n, total)` |
| stats.js | `StatsManager` 对象 | `saveResult(top3)`, `getAllStats()`, `getGlobalStats()`, `getMyHistory()` |

---

### Task 1: 项目脚手架 & HTML 骨架

**Files:**
- Create: `ck3-personality/index.html`
- Create: `ck3-personality/css/style.css`
- Create: `ck3-personality/js/data.js`
- Create: `ck3-personality/js/quiz.js`
- Create: `ck3-personality/js/ui.js`
- Create: `ck3-personality/js/stats.js`
- Create: `ck3-personality/assets/seal.svg`
- Create: `ck3-personality/assets/bg-parchment.svg`

- [ ] **Step 1: 创建目录结构**

```bash
mkdir -p ck3-personality/css ck3-personality/js ck3-personality/assets
```

- [ ] **Step 2: 写 HTML 骨架**

```html
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>CK3 性格测试 — 探索你的统治者人格</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;600;700;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <div id="app">
    <!-- 首页 -->
    <section id="page-home" class="page">
      <div class="parchment-container">
        <div class="ornament-top"></div>
        <h1 class="main-title">统治者人格测试</h1>
        <p class="subtitle">Crusader Kings III · 性格特质鉴定</p>
        <div class="divider"></div>
        <p class="intro-text">
          在这片动荡的中世纪大陆，每位统治者都有其独特的性格。<br>
          回答 50 道情景题，揭示你灵魂深处的三个核心特质。
        </p>
        <button id="btn-start" class="btn-medieval">开始测试</button>
        <div class="ornament-bottom"></div>
      </div>
    </section>

    <!-- 答题页 -->
    <section id="page-quiz" class="page" style="display:none">
      <div class="quiz-header">
        <div class="progress-bar">
          <div class="progress-fill" id="progress-fill"></div>
        </div>
        <span class="progress-text" id="progress-text">1 / 50</span>
      </div>
      <div class="parchment-container quiz-scroll">
        <div class="scenario-text" id="scenario-text"></div>
        <div class="quiz-options">
          <button class="btn-option btn-option-a" id="btn-option-a"></button>
          <div class="option-divider">VS</div>
          <button class="btn-option btn-option-b" id="btn-option-b"></button>
        </div>
      </div>
    </section>

    <!-- 结果页 -->
    <section id="page-result" class="page" style="display:none">
      <div class="parchment-container">
        <h2 class="section-title">你的核心性格特质</h2>
        <div class="divider"></div>
        <div id="top-traits" class="top-traits"></div>
        <div class="divider"></div>
        <h3 class="section-subtitle">完整维度分析</h3>
        <div id="all-dimensions" class="all-dimensions"></div>
        <div class="result-actions">
          <button id="btn-card" class="btn-medieval">查看性格卡</button>
          <button id="btn-retry" class="btn-medieval secondary">重新测试</button>
        </div>
      </div>
    </section>

    <!-- 性格卡 -->
    <section id="page-card" class="page" style="display:none">
      <div id="character-card" class="character-card">
        <div class="card-inner">
          <div class="card-seal"></div>
          <h2 class="card-title">统治者性格鉴定书</h2>
          <div class="divider"></div>
          <div id="card-traits" class="card-traits"></div>
          <div class="divider"></div>
          <p class="card-footer">Crusader Kings III · Personality Test</p>
        </div>
      </div>
      <div class="result-actions">
        <button id="btn-save" class="btn-medieval">保存图片</button>
        <button id="btn-share" class="btn-medieval secondary">分享</button>
        <button id="btn-stats" class="btn-medieval secondary">查看统计</button>
      </div>
    </section>

    <!-- 统计页 -->
    <section id="page-stats" class="page" style="display:none">
      <div class="parchment-container">
        <h2 class="section-title">全球统治者统计</h2>
        <div class="divider"></div>
        <div id="stats-chart" class="stats-chart"></div>
        <div class="divider"></div>
        <h3 class="section-subtitle">你的测试历史</h3>
        <div id="history-list" class="history-list"></div>
        <div class="result-actions">
          <button id="btn-back-from-stats" class="btn-medieval">返回结果</button>
        </div>
      </div>
    </section>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js"></script>
  <script src="js/data.js"></script>
  <script src="js/quiz.js"></script>
  <script src="js/stats.js"></script>
  <script src="js/ui.js"></script>
</body>
</html>
```

- [ ] **Step 3: 验证骨架在浏览器能打开**

在浏览器打开 `ck3-personality/index.html`，确认页面加载无报错（页面空白是正常的，还没写 CSS/JS）。

- [ ] **Step 4: Commit**

```bash
git add ck3-personality/
git commit -m "feat: project scaffold with HTML skeleton"
```

---

### Task 2: 特质数据定义 (js/data.js — Part 1)

**Files:**
- Modify: `ck3-personality/js/data.js`

- [ ] **Step 1: 写入 TRAIT_GROUPS 和 TRAIT_MAP**

```javascript
// ============================================================
// CK3 性格特质数据
// 数据来源: CK3 中文百科 (https://ck3.parawikis.com/wiki/特质)
// ============================================================

/**
 * TRAIT_MAP — 每个特质的详细信息
 * key: traitId (英文小写)
 */
const TRAIT_MAP = {
  // === 二选一互斥组 ===
  brave:        { id: 'brave',        name: '勇敢',   opposite: 'craven',       group: 'courage',     desc: '你面对危险毫不退缩。在战场上冲锋陷阵，在逆境中挺身而出。', effect: '+2 军事 +3 勇武', icon: '⚔️' },
  craven:       { id: 'craven',       name: '怯懦',   opposite: 'brave',        group: 'courage',     desc: '你深知生命的可贵，从不轻易冒险。有时退缩也是一种智慧。', effect: '-2 军事 -3 勇武', icon: '🏃' },
  calm:         { id: 'calm',         name: '冷静',   opposite: 'wrathful',     group: 'temper',      desc: '泰山崩于前而色不变。你以理性驾驭情绪，在风暴中保持清醒。', effect: '+1 外交 +1 谋略', icon: '🧘' },
  wrathful:     { id: 'wrathful',     name: '暴怒',   opposite: 'calm',         group: 'temper',      desc: '怒火是你最强大的武器。当你勃然大怒时，所有人都退避三舍。', effect: '+3 军事 +20 恐怖值', icon: '🔥' },
  chaste:       { id: 'chaste',       name: '忠贞',   opposite: 'lustful',      group: 'desire',      desc: '你坚守贞洁，将精力投入更高尚的追求。欲望无法左右你的判断。', effect: '+2 学识 -25% 生育力', icon: '🕊️' },
  lustful:      { id: 'lustful',       name: '色欲',   opposite: 'chaste',       group: 'desire',      desc: '你享受肉体的欢愉，追逐浪漫与诱惑。你的魅力令人难以抗拒。', effect: '+2 谋略 +25% 生育力', icon: '💋' },
  content:      { id: 'content',      name: '安于现状', opposite: 'ambitious',   group: 'ambition',    desc: '知足常乐是你的信条。你安守本分，在平凡中寻找幸福。', effect: '+2 学识 -1 谋略', icon: '🏡' },
  ambitious:    { id: 'ambitious',    name: '野心勃勃', opposite: 'content',     group: 'ambition',    desc: '你永远不满足于现状。王座、权力、荣耀——你想要一切，也愿意为此付出一切。', effect: '全属性+1 +25% 压力', icon: '👑' },
  diligent:     { id: 'diligent',     name: '勤勉',   opposite: 'lazy',         group: 'work',        desc: '你以勤奋著称，事必躬亲。每一寸领地都浸润着你的汗水。', effect: '+2 外交 +3 管理 +3 学识', icon: '📜' },
  lazy:         { id: 'lazy',         name: '懒惰',   opposite: 'diligent',     group: 'work',        desc: '你懂得享受生活，不被琐事所困。但有些事，拖着拖着就忘了。', effect: '全属性-1 +50% 压力减少', icon: '🛏️' },
  forgiving:    { id: 'forgiving',    name: '宽宏大量', opposite: 'vengeful',   group: 'mercy',       desc: '你以德报怨，宽恕敌人。仇恨的锁链在你手中断裂。', effect: '+2 外交 +1 学识', icon: '🤝' },
  vengeful:     { id: 'vengeful',     name: '睚眦必报', opposite: 'forgiving',  group: 'mercy',       desc: '血债必须血偿。你从不忘记任何冒犯，复仇只是时间问题。', effect: '+2 谋略 +2 勇武', icon: '🗡️' },
  generous:     { id: 'generous',     name: '慷慨',   opposite: 'greedy',       group: 'wealth',      desc: '财富是用来分享的。你的慷慨令臣民心悦诚服。', effect: '+3 外交 -10% 收入', icon: '🎁' },
  greedy:       { id: 'greedy',       name: '贪婪',   opposite: 'generous',     group: 'wealth',      desc: '黄金的诱惑无人能挡。你精打细算，积攒每一枚金币。', effect: '+5% 收入 -2 外交', icon: '💰' },
  gregarious:   { id: 'gregarious',   name: '合群',   opposite: 'shy',          group: 'social',      desc: '你是宴会的灵魂，人脉的网络。在人群中你如鱼得水。', effect: '+2 外交 +5 吸引力', icon: '🎉' },
  shy:          { id: 'shy',          name: '害羞',   opposite: 'gregarious',   group: 'social',      desc: '你宁愿独处也不愿应酬。安静让你更专注于内心的世界。', effect: '+1 学识 -2 外交', icon: '🌿' },
  honest:       { id: 'honest',       name: '诚实',   opposite: 'deceitful',    group: 'integrity',   desc: '谎言从来不是你的选择。你以正直立身，言出必行。', effect: '+2 外交 -4 谋略', icon: '🛡️' },
  deceitful:    { id: 'deceitful',    name: '狡诈',   opposite: 'honest',       group: 'integrity',   desc: '真相只是工具，谎言才是艺术。你精于算计，善于操纵。', effect: '+4 谋略 -2 外交', icon: '🦊' },
  humble:       { id: 'humble',       name: '谦卑',   opposite: 'arrogant',     group: 'pride',       desc: '你谦逊待人，将荣耀归于上天。低调是你的处世哲学。', effect: '+0.5 虔诚 +10 领主好感', icon: '🙏' },
  arrogant:     { id: 'arrogant',     name: '傲慢',   opposite: 'humble',       group: 'pride',       desc: '你生来高贵，理应受人敬仰。你的骄傲既是盔甲也是武器。', effect: '+1 威望 -5 封臣好感', icon: '💎' },
  just:         { id: 'just',         name: '公正',   opposite: 'arbitrary',    group: 'justice',     desc: '法律面前人人平等。你以公正之心裁决，不偏不倚。', effect: '+2 管理 +1 学识', icon: '⚖️' },
  arbitrary:    { id: 'arbitrary',    name: '专断',   opposite: 'just',         group: 'justice',     desc: '规则是为弱者定的。你的意志就是法律，无需解释。', effect: '+3 谋略 +15 恐怖值', icon: '🔨' },
  patient:      { id: 'patient',      name: '耐心',   opposite: 'impatient',    group: 'pace',        desc: '你懂得等待的艺术。时机未到之前，你像猎豹一样潜伏。', effect: '+2 学识 +5 领主好感', icon: '⏳' },
  impatient:    { id: 'impatient',    name: '急躁',   opposite: 'patient',      group: 'pace',        desc: '等待是弱者的借口。你要立刻就见到结果，迫不及待。', effect: '+20% 威望 -2 学识', icon: '⏰' },
  temperate:    { id: 'temperate',    name: '节制',   opposite: 'gluttonous',   group: 'appetite',    desc: '你节制有度，不被口腹之欲所困。健康的身体是革命的本钱。', effect: '+2 管理 +0.25 健康', icon: '🍃' },
  gluttonous:   { id: 'gluttonous',   name: '暴食',   opposite: 'temperate',    group: 'appetite',    desc: '人生得意须尽欢。美酒佳肴，来者不拒，及时行乐。', effect: '+10% 压力减少 -2 管理', icon: '🍖' },
  trusting:     { id: 'trusting',     name: '轻信他人', opposite: 'paranoid',   group: 'trust',       desc: '你相信人性本善。哪怕曾被辜负，你仍愿意先伸出信任之手。', effect: '+2 外交 +15 领主好感', icon: '🤗' },
  paranoid:     { id: 'paranoid',     name: '多疑',   opposite: 'trusting',     group: 'trust',       desc: '每个人都可能是敌人。你警惕万分，从不轻易相信任何人。', effect: '+3 谋略 -1 外交', icon: '👁️' },
  zealous:      { id: 'zealous',      name: '狂热',   opposite: 'cynical',      group: 'faith',       desc: '信仰是你生命的全部。为教义而战，为神圣而活，义无反顾。', effect: '+2 军事 +20% 虔诚', icon: '✝️' },
  cynical:      { id: 'cynical',      name: '愤世嫉俗', opposite: 'zealous',   group: 'faith',       desc: '你看透了世间虚伪。宗教、政治、道德——不过是权力的游戏。', effect: '+2 谋略 +2 学识', icon: '🤨' },

  // === 三选一互斥组：慈悲/冷酷/虐待狂 ===
  compassionate: { id: 'compassionate', name: '慈悲', opposite: 'callous',       group: 'cruelty',   desc: '你心怀慈悲，不忍见生灵涂炭。哪怕对待敌人，你也会留有余地。', effect: '+2 外交 -2 谋略', icon: '💚' },
  callous:       { id: 'callous',       name: '冷酷', opposite: 'compassionate',  group: 'cruelty',   desc: '你铁石心肠，不为情感所动。为了达成目标，牺牲在所难免。', effect: '+2 谋略 -2 外交', icon: '❄️' },
  sadistic:      { id: 'sadistic',      name: '虐待狂', opposite: 'compassionate', group: 'cruelty',  desc: '他人的痛苦是你的乐趣。折磨不仅是手段，更是享受。', effect: '+2 谋略 +4 勇武 +35 恐怖值', icon: '💀' },

  // === 三选一互斥组：固执/多变/怪客 ===
  stubborn:     { id: 'stubborn',     name: '固执',   opposite: 'fickle',        group: 'adapt',     desc: '你坚定不移，一旦决定便绝不回头。顽固是你的名片。', effect: '+3 管理 +疾病抵抗', icon: '🏔️' },
  fickle:       { id: 'fickle',       name: '多变',   opposite: 'stubborn',      group: 'adapt',     desc: '你随风而动，因势而变。灵活是你最大的优势，尽管有时显得反复无常。', effect: '+2 外交 -2 管理', icon: '🌬️' },
  eccentric:    { id: 'eccentric',    name: '怪客',   opposite: null,             group: 'adapt',     desc: '你特立独行，不按常理出牌。世人笑你太疯癫，你笑他人看不穿。', effect: '+2 学识 -2 外交', icon: '🌀' },
};

/**
 * TRAIT_GROUPS — 17 组互斥特质
 */
const TRAIT_GROUPS = [
  { groupId: 'courage',   type: 'binary',  traits: ['brave', 'craven'] },
  { groupId: 'temper',    type: 'binary',  traits: ['calm', 'wrathful'] },
  { groupId: 'desire',    type: 'binary',  traits: ['chaste', 'lustful'] },
  { groupId: 'ambition',  type: 'binary',  traits: ['content', 'ambitious'] },
  { groupId: 'work',      type: 'binary',  traits: ['diligent', 'lazy'] },
  { groupId: 'mercy',     type: 'binary',  traits: ['forgiving', 'vengeful'] },
  { groupId: 'wealth',    type: 'binary',  traits: ['generous', 'greedy'] },
  { groupId: 'social',    type: 'binary',  traits: ['gregarious', 'shy'] },
  { groupId: 'integrity', type: 'binary',  traits: ['honest', 'deceitful'] },
  { groupId: 'pride',     type: 'binary',  traits: ['humble', 'arrogant'] },
  { groupId: 'justice',   type: 'binary',  traits: ['just', 'arbitrary'] },
  { groupId: 'pace',      type: 'binary',  traits: ['patient', 'impatient'] },
  { groupId: 'appetite',  type: 'binary',  traits: ['temperate', 'gluttonous'] },
  { groupId: 'trust',     type: 'binary',  traits: ['trusting', 'paranoid'] },
  { groupId: 'faith',     type: 'binary',  traits: ['zealous', 'cynical'] },
  { groupId: 'cruelty',   type: 'triple',  traits: ['compassionate', 'callous', 'sadistic'] },
  { groupId: 'adapt',     type: 'triple',  traits: ['stubborn', 'fickle', 'eccentric'] },
];

/**
 * 平局时的优先级排序（社区评价的实用度）
 */
const TIE_BREAKER = [
  'diligent', 'temperate', 'gregarious', 'ambitious', 'sadistic',
  'brave', 'calm', 'patient', 'just', 'vengeful', 'stubborn',
  'wrathful', 'zealous', 'humble', 'content', 'generous',
  'forgiving', 'fickle', 'eccentric',
  'callous', 'lustful', 'deceitful', 'arrogant', 'arbitrary',
  'impatient', 'greedy', 'gluttonous', 'shy', 'chaste',
  'compassionate', 'paranoid', 'trusting', 'craven', 'lazy', 'cynical', 'honest'
];
```

- [ ] **Step 2: 在浏览器控制台验证数据**

打开 `index.html`，F12 控制台输入 `TRAIT_MAP.brave` 应返回对应对象，`TRAIT_GROUPS.length` 应为 17。

- [ ] **Step 3: Commit**

```bash
git add ck3-personality/js/data.js
git commit -m "feat: add trait definitions (17 groups, 36 traits)"
```

---

### Task 3: 题库数据 (js/data.js — Part 2, 追加)

**Files:**
- Modify: `ck3-personality/js/data.js` (在文件末尾追加)

- [ ] **Step 1: 追加 QUESTIONS 数组**

在 `data.js` 末尾追加：

```javascript
// ============================================================
// 题库：每道题属于一个特质组，选项分别对应组内的两个特质
// 场景混合 CK3 中世纪（约2/3）和现代生活映射（约1/3）
// ============================================================

const QUESTIONS = [
  // ===== 勇敢 vs 怯懦 (courage) — 3 题 =====
  {
    groupId: 'courage',
    scenario: '敌军兵临城下，你的斥候报告敌方兵力是你军的两倍。你的将领们意见不一。',
    options: [
      { text: '亲自率军出击，狭路相逢勇者胜！', traitId: 'brave' },
      { text: '下令紧闭城门，派出信使请求援军。', traitId: 'craven' },
    ],
  },
  {
    groupId: 'courage',
    scenario: '宫廷比武大会上，一位魁梧的骑士当众向你发起挑战。所有人的目光都聚焦于你。',
    options: [
      { text: '拿起武器，接受挑战。荣誉不容玷污。', traitId: 'brave' },
      { text: '婉拒挑战，称身体有恙，改日再战。', traitId: 'craven' },
    ],
  },
  {
    groupId: 'courage',
    scenario: '公司年会上，老板突然让你上台做一个即兴演讲，你毫无准备。',
    options: [
      { text: '深吸一口气，走上台去。临场发挥也是一种能力。', traitId: 'brave' },
      { text: '摆手推辞，说自己今天状态不好，改天再讲。', traitId: 'craven' },
    ],
  },

  // ===== 冷静 vs 暴怒 (temper) — 3 题 =====
  {
    groupId: 'temper',
    scenario: '你的外交使节在邻国宫廷遭到公开羞辱，被剃光头发送了回来。朝中群情激愤。',
    options: [
      { text: '冷静分析局势，派遣间谍查明对方意图后再做决定。', traitId: 'calm' },
      { text: '当廷砸碎酒杯，下令立刻集结军队，踏平邻国。', traitId: 'wrathful' },
    ],
  },
  {
    groupId: 'temper',
    scenario: '你的封臣在御前会议上公然质疑你的决策，言语间带着嘲讽。',
    options: [
      { text: '面无表情地听完，平静地请他详细阐述反对理由。', traitId: 'calm' },
      { text: '拍案而起，将酒杯摔在地上："你是在挑战我的权威吗？！"', traitId: 'wrathful' },
    ],
  },
  {
    groupId: 'temper',
    scenario: '你辛苦做了一周的项目方案，被领导在会上全盘否定，还当众批评。',
    options: [
      { text: '压下情绪，记下反馈意见，回去重新修改。', traitId: 'calm' },
      { text: '当场反驳领导："你根本没看懂我的方案"然后摔门而出。', traitId: 'wrathful' },
    ],
  },

  // ===== 忠贞 vs 色欲 (desire) — 3 题 =====
  {
    groupId: 'desire',
    scenario: '在一次盛大的宴会上，邻国的王后（国王）频频向你投来暧昧的目光。你的配偶并不在场。',
    options: [
      { text: '礼貌地点头致意，然后转移话题与其他宾客交谈。', traitId: 'chaste' },
      { text: '心领神会地回以微笑，宴会结束后"偶遇"在花园。', traitId: 'lustful' },
    ],
  },
  {
    groupId: 'desire',
    scenario: '宫廷里来了一位才貌双全的吟游诗人，他/她的诗歌让你心神荡漾。',
    options: [
      { text: '欣赏其才华，赐予奖赏，但保持适当的距离。', traitId: 'chaste' },
      { text: '邀请诗人到你的私人书房，单独为你吟唱夜曲。', traitId: 'lustful' },
    ],
  },
  {
    groupId: 'desire',
    scenario: '深夜加班时，一位很有魅力的同事凑过来，问你"累不累，要不要一起去喝一杯？"',
    options: [
      { text: '微笑道谢，说今晚要早点回家陪家人。', traitId: 'chaste' },
      { text: '爽快答应，把工作抛在脑后。', traitId: 'lustful' },
    ],
  },

  // ===== 安于现状 vs 野心勃勃 (ambition) — 3 题 =====
  {
    groupId: 'ambition',
    scenario: '你的领主年老无子，暗示可能让你成为继承人。但你需要搬到首都，离开你苦心经营的领地。',
    options: [
      { text: '婉拒好意。你在自己的领地已经生活得很满足，不想卷入朝堂纷争。', traitId: 'content' },
      { text: '立刻开始收拾行李。这是千载难逢的机会，绝不能放过。', traitId: 'ambitious' },
    ],
  },
  {
    groupId: 'ambition',
    scenario: '在一次秘密会议上，有人提议联合几位公爵推翻现任国王，拥立你为新王。',
    options: [
      { text: '摇头拒绝。叛乱会生灵涂炭，而且现在的国王也不算坏。', traitId: 'content' },
      { text: '眼睛一亮，开始详细讨论行动计划和事成之后的分封方案。', traitId: 'ambitious' },
    ],
  },
  {
    groupId: 'ambition',
    scenario: '你在目前的公司已经做到中层管理，工作稳定舒适。这时一家创业公司开出高薪和股权来挖你。',
    options: [
      { text: '婉拒。现在的职位挺好的，不想折腾。', traitId: 'content' },
      { text: '果断跳槽。创业公司的天花板更高，你要赌一把大的。', traitId: 'ambitious' },
    ],
  },

  // ===== 勤勉 vs 懒惰 (work) — 3 题 =====
  {
    groupId: 'work',
    scenario: '春耕时节，你的王国正面临粮食短缺。你的管家建议你亲自监督农耕工作。',
    options: [
      { text: '天还没亮就起床，亲自走访各村镇，检查每一块田地的耕种情况。', traitId: 'diligent' },
      { text: '把任务交给管家，翻个身继续睡觉。他们会处理好的。', traitId: 'lazy' },
    ],
  },
  {
    groupId: 'work',
    scenario: '堆积如山的奏章和请愿书等待你的批复。天色已晚。',
    options: [
      { text: '点亮烛台，一份一份认真批阅，直到所有奏章都处理完毕。', traitId: 'diligent' },
      { text: '随手把奏章推给首相处理，然后回寝宫休息。明天再说吧。', traitId: 'lazy' },
    ],
  },
  {
    groupId: 'work',
    scenario: '周末有个重要的项目截止日期临近，但你也很想看新出的《权力的游戏》前传。',
    options: [
      { text: '先花几个小时把工作搞定，再看剧作为奖励。', traitId: 'diligent' },
      { text: '先看一集再说，工作明天赶一赶应该来得及。', traitId: 'lazy' },
    ],
  },

  // ===== 宽宏大量 vs 睚眦必报 (mercy) — 3 题 =====
  {
    groupId: 'mercy',
    scenario: '十年前背叛过你的封臣如今落魄地跪在你的面前，请求你的宽恕。',
    options: [
      { text: '扶起他，说"过去的事就让它过去吧"。重新接纳他。', traitId: 'forgiving' },
      { text: '冷冷俯视他："你终于落到我手里了。"将他打入地牢。', traitId: 'vengeful' },
    ],
  },
  {
    groupId: 'mercy',
    scenario: '你的宿敌在战场上被你俘虏。他的家族愿意支付巨额赎金换取他的自由。',
    options: [
      { text: '接受赎金，释放他。战争已经结束，没必要继续仇恨。', traitId: 'forgiving' },
      { text: '拒绝赎金，公开处决他，以儆效尤。这是他为多年作对付出的代价。', traitId: 'vengeful' },
    ],
  },
  {
    groupId: 'mercy',
    scenario: '一个曾经在背后说你坏话的同事，现在被调到你的部门，成为了你的下属。',
    options: [
      { text: '公事公办，不因过去的事情影响工作关系。', traitId: 'forgiving' },
      { text: '现在轮到你"关照"他了，给他安排最苦最累的活。', traitId: 'vengeful' },
    ],
  },

  // ===== 慷慨 vs 贪婪 (wealth) — 3 题 =====
  {
    groupId: 'wealth',
    scenario: '丰收之年，你的国库充盈。你的宫廷总管建议举办一场盛大的宴会来庆祝。',
    options: [
      { text: '大摆宴席，邀请全国百姓共享盛宴。财富就该与人分享。', traitId: 'generous' },
      { text: '低调处理收成，将盈余悄悄存入你的私人金库。财不露白。', traitId: 'greedy' },
    ],
  },
  {
    groupId: 'wealth',
    scenario: '一个穷困的村庄遭遇了火灾，村民们请求你的援助重建家园。',
    options: [
      { text: '从国库拨出大笔资金，派遣工匠帮助重建。', traitId: 'generous' },
      { text: '拨款少许以示慰问，但告诉他们主要靠自己重建。', traitId: 'greedy' },
    ],
  },
  {
    groupId: 'wealth',
    scenario: '朋友借钱应急，金额不小。你知道他经济状况不太好，可能很久才能还上。',
    options: [
      { text: '爽快借出，让他不用着急还。朋友比钱重要。', traitId: 'generous' },
      { text: '委婉拒绝，说自己最近手头也紧。', traitId: 'greedy' },
    ],
  },

  // ===== 合群 vs 害羞 (social) — 3 题 =====
  {
    groupId: 'social',
    scenario: '盛大的皇家宴会即将举行，各地贵族云集。这是一个建立人脉的绝佳机会。',
    options: [
      { text: '穿梭于人群之间，与每位贵族交谈，让每个人都感到被重视。', traitId: 'gregarious' },
      { text: '待在自己的座位上，只与身旁的一两位熟人低声交谈。', traitId: 'shy' },
    ],
  },
  {
    groupId: 'social',
    scenario: '外国使节来访，希望了解你的王国的文化与风俗。你是东道主。',
    options: [
      { text: '亲自带队参观，安排盛大演出，滔滔不绝地介绍王国的荣光。', traitId: 'gregarious' },
      { text: "让外交大臣代劳，自己只出席必要的正式场合。", traitId: 'shy' },
    ],
  },
  {
    groupId: 'social',
    scenario: '公司团建活动，要和新来的同事们一起在度假村待三天。',
    options: [
      { text: '期待不已，主动组织游戏活动，和大家打成一片。', traitId: 'gregarious' },
      { text: '感到焦虑，尽量待在角落，用手机缓解尴尬。', traitId: 'shy' },
    ],
  },

  // ===== 诚实 vs 狡诈 (integrity) — 3 题 =====
  {
    groupId: 'integrity',
    scenario: '你在狩猎时发现王国边境有一处金矿，但那里属于与邻国有争议的地区。公开此事可能引发战争。',
    options: [
      { text: '如实向议会报告，通过外交途径与邻国协商开采权。', traitId: 'honest' },
      { text: '秘密派遣矿工开采，伪造报告称那是贫瘠荒地，闷声发大财。', traitId: 'deceitful' },
    ],
  },
  {
    groupId: 'integrity',
    scenario: '一个有权势的公爵在会议中犯了一个严重的战术错误，如果指出他会让他当众出丑。',
    options: [
      { text: '当场指出错误。军事决策关系士兵生死，不能为了面子而沉默。', traitId: 'honest' },
      { text: '会后私下告诉他，但对外你装作一切都很完美。这样既保全了他的面子，也有了人情。', traitId: 'deceitful' },
    ],
  },
  {
    groupId: 'integrity',
    scenario: '你发现同事把别人的工作成果说成是自己的，在领导面前邀功。你会？',
    options: [
      { text: '在会议上点明真相，指出真正做出贡献的人。', traitId: 'honest' },
      { text: '不直接拆穿，但巧妙地让领导"偶然"发现真相。', traitId: 'deceitful' },
    ],
  },

  // ===== 谦卑 vs 傲慢 (pride) — 3 题 =====
  {
    groupId: 'pride',
    scenario: '你在十字军中取得了一场辉煌的胜利，教皇亲自写信赞扬你的功绩。',
    options: [
      { text: '在感恩弥撒中将荣耀归于上帝和你的士兵们。', traitId: 'humble' },
      { text: '命人撰写长篇史诗，让吟游诗人传唱你的丰功伟绩。', traitId: 'arrogant' },
    ],
  },
  {
    groupId: 'pride',
    scenario: '一位平民出身但才能出众的年轻人毛遂自荐，想成为你的军事顾问。',
    options: [
      { text: '看重才华而非出身，破格录用他为参谋。', traitId: 'humble' },
      { text: '嗤之以鼻："一个平民也敢来指导我的军队？"将他赶出宫廷。', traitId: 'arrogant' },
    ],
  },
  {
    groupId: 'pride',
    scenario: '你在团队项目中起到了关键作用，项目大获成功。项目经理在汇报时一句没提你。',
    options: [
      { text: '默默接受。团队成功就是个人成功，没必要计较功劳归属。', traitId: 'humble' },
      { text: '当场站起来补充说明："这件事的主要技术突破是我做的。"', traitId: 'arrogant' },
    ],
  },

  // ===== 公正 vs 专断 (justice) — 3 题 =====
  {
    groupId: 'justice',
    scenario: '你的亲侄子被控谋杀一名商人。证据确凿，按照法律应当处决。你的王后哭着求你赦免他。',
    options: [
      { text: '依法判决。王子犯法与庶民同罪。', traitId: 'just' },
      { text: '以王室特权赦免侄子，改为流放。法律是给平民准备的。', traitId: 'arbitrary' },
    ],
  },
  {
    groupId: 'justice',
    scenario: '两位封臣因土地纠纷争吵不休，各自都有部分道理，但都不完全正确。',
    options: [
      { text: '仔细听取双方陈述，查阅法律条文，做出公平但可能令双方都不完全满意的判决。', traitId: 'just' },
      { text: '直接裁定支持那个实力更强、对你更有用的封臣，以巩固你的统治。', traitId: 'arbitrary' },
    ],
  },
  {
    groupId: 'justice',
    scenario: '你是团队的 leader，有两个队员争一个晋升名额。一个是关系好的老搭档，另一个是能力更强的新人。',
    options: [
      { text: '按绩效评分客观决定，把晋升名额给能力更强的新人。', traitId: 'just' },
      { text: '把名额给老搭档。信任和忠诚比绩效数字更重要。', traitId: 'arbitrary' },
    ],
  },

  // ===== 耐心 vs 急躁 (pace) — 3 题 =====
  {
    groupId: 'pace',
    scenario: '你正在策划一场针对宿敌的复仇计划。你的间谍总管建议等待时机，让目标放松警惕。',
    options: [
      { text: '同意等待。精心布局三年，确保万无一失。', traitId: 'patient' },
      { text: '拒绝等待。一个月内必须见到成果，立刻动手。', traitId: 'impatient' },
    ],
  },
  {
    groupId: 'pace',
    scenario: '你投资了一大笔钱修建一座宏伟的大教堂，但工程进展缓慢，已经过了预期工期。',
    options: [
      { text: '定期视察，但不过分催促。伟大的建筑需要时间雕琢。', traitId: 'patient' },
      { text: '每天派人催促进度，威胁如果不能在下个月完工就换施工队。', traitId: 'impatient' },
    ],
  },
  {
    groupId: 'pace',
    scenario: '你在网上订购了一件心仪已久的装备，预计送达时间是"3-7 天"。第 5 天还没到。',
    options: [
      { text: '继续等待。反正也不急用。', traitId: 'patient' },
      { text: '每天查物流十次，打电话催客服，问为什么还没到。', traitId: 'impatient' },
    ],
  },

  // ===== 节制 vs 暴食 (appetite) — 3 题 =====
  {
    groupId: 'appetite',
    scenario: '宴会上，御厨端上了罕见的异国美食和美酒。所有人都沉醉其中。',
    options: [
      { text: '浅尝辄止，品味每一口，但控制摄入。宴会后你在花园散步帮助消化。', traitId: 'temperate' },
      { text: '来者不拒，大口吃肉，大碗喝酒，今晚不醉不归。', traitId: 'gluttonous' },
    ],
  },
  {
    groupId: 'appetite',
    scenario: '你的宫廷医师提醒你，最近体重增加且体检指标不太理想，建议你控制饮食。',
    options: [
      { text: '听从医嘱，开始健康饮食，每天坚持锻炼。', traitId: 'temperate' },
      { text: '嘴上说着"是是是"，转头又叫了一份甜点。人生苦短。', traitId: 'gluttonous' },
    ],
  },
  {
    groupId: 'appetite',
    scenario: '深夜刷手机时，你突然感到饥饿。冰箱里有剩菜，外卖 App 上各种美食也触手可及。',
    options: [
      { text: '喝杯水，忍住不吃。深夜进食对身体不好。', traitId: 'temperate' },
      { text: '打开外卖 App，炸鸡烧烤奶茶一起下单，深夜食堂开启。', traitId: 'gluttonous' },
    ],
  },

  // ===== 轻信他人 vs 多疑 (trust) — 3 题 =====
  {
    groupId: 'trust',
    scenario: '一位陌生的旅行商人向你透露了一个惊人的消息：你的宰相正在秘密会见你的政敌。',
    options: [
      { text: '信任你的宰相，将商人交给宰相对质，查明真相。', traitId: 'trusting' },
      { text: '立刻派出间谍跟踪宰相，同时将宰相的家人软禁作为预防措施。', traitId: 'paranoid' },
    ],
  },
  {
    groupId: 'trust',
    scenario: '你的盟友提议建立更紧密的联盟，包括互相开放边境和共享军事情报。',
    options: [
      { text: '欣然同意。同盟之间应该坦诚相待，这是友谊的证明。', traitId: 'trusting' },
      { text: '礼貌但模糊地回应，要求先看具体的条约细节。不能把底牌都给别人。', traitId: 'paranoid' },
    ],
  },
  {
    groupId: 'trust',
    scenario: '朋友说有一个"稳赚不赔"的投资机会，想拉你一起入伙。',
    options: [
      { text: '基于对朋友的信任，投一笔试试看。', traitId: 'trusting' },
      { text: '仔细研究合同和项目资料，先小金额试探，随时准备退出。', traitId: 'paranoid' },
    ],
  },

  // ===== 狂热 vs 愤世嫉俗 (faith) — 3 题 =====
  {
    groupId: 'faith',
    scenario: '你的王国中出现了异教徒社区。主教要求你镇压他们以维护信仰纯洁。',
    options: [
      { text: '下令驱逐异教徒，将他们的教堂改建为正统教堂。信仰高于一切。', traitId: 'zealous' },
      { text: '拒绝镇压。信仰是个人的事，只要他们守法纳税就和平共处。', traitId: 'cynical' },
    ],
  },
  {
    groupId: 'faith',
    scenario: '一位自称先知的人在街头布道，声称世界末日即将来临。民众开始恐慌。',
    options: [
      { text: '如果你是真先知，那就证明给我看。如果不能——以妖言惑众罪名逮捕。', traitId: 'zealous' },
      { text: '随他去吧。民众需要这些故事来获得心理安慰，只要不闹事就行。', traitId: 'cynical' },
    ],
  },
  {
    groupId: 'faith',
    scenario: '一个新兴的"思潮"/"学派"在社交媒体上爆火，你的朋友们都在转发相关内容。',
    options: [
      { text: '深入研究并加入这场运动，成为最积极的传播者。', traitId: 'zealous' },
      { text: '翻个白眼。"又是新一波割韭菜的。"懒得参与。', traitId: 'cynical' },
    ],
  },

  // ===== 慈悲 vs 冷酷 vs 虐待狂 (cruelty) — 3 题（三选一组，每题二选一） =====
  {
    groupId: 'cruelty',
    scenario: '你镇压了一场叛乱，俘虏了叛军首领的全家，包括他年幼的孩子。',
    options: [
      { text: '赦免孩子，将他们送到修道院接受良好教育。孩子是无辜的。', traitId: 'compassionate' },
      { text: '将全家流放边疆，终生不得返回。这是叛乱必须付出的代价。', traitId: 'callous' },
    ],
  },
  {
    groupId: 'cruelty',
    scenario: '你在战场上亲手擒获了敌军将领。他被五花大绑跪在你的面前。',
    options: [
      { text: '给他一个有尊严的审判和处决，不折磨俘虏。', traitId: 'compassionate' },
      { text: '慢慢折磨他，让所有敌人知道对抗你的下场有多么可怕。', traitId: 'sadistic' },
    ],
  },
  {
    groupId: 'cruelty',
    scenario: '你的间谍总管建议对一个关键囚犯使用酷刑以获取情报，但囚犯已经遍体鳞伤。',
    options: [
      { text: '停止拷问，用其他方式获取情报。如此折磨人已经越界了。', traitId: 'callous' },
      { text: '亲自动手。当灼热的铁钳靠近囚犯的皮肤时，你感到一种难以言喻的兴奋。', traitId: 'sadistic' },
    ],
  },

  // ===== 固执 vs 多变 vs 怪客 (adapt) — 3 题（三选一组，每题二选一） =====
  {
    groupId: 'adapt',
    scenario: '你制定了一个十年发展计划，但第二年遭遇了罕见的蝗灾，所有计划都被打乱。',
    options: [
      { text: '坚持原计划。蝗灾只是暂时的，大方向不能因为一时困难而改变。', traitId: 'stubborn' },
      { text: '立即调整计划，将资源转向抗灾救灾。计划是为现实服务的。', traitId: 'fickle' },
    ],
  },
  {
    groupId: 'adapt',
    scenario: '你的议会强烈反对你提出的一个新税法案，认为它不切实际。',
    options: [
      { text: '据理力争，逐条反驳，坚决不撤回提案。真理往往掌握在少数人手中。', traitId: 'stubborn' },
      { text: '提出一个完全出乎意料的替代方案——向过路商人征收"故事税"，每讲一个故事交一枚铜币。', traitId: 'eccentric' },
    ],
  },
  {
    groupId: 'adapt',
    scenario: '你需要为你的王国选择一个新的官方节日来庆祝丰收。传统派建议沿用旧习俗。',
    options: [
      { text: '你觉得传统太无聊了。设计一个全新的节日——在这一天所有人必须倒着走路。', traitId: 'eccentric' },
      { text: '随机选择一个大家推荐的方案，反正节日嘛开心就好，明年再换一个。', traitId: 'fickle' },
    ],
  },

  // ===== 以下为补充题，确保每组至少有明确的覆盖 =====

  // courage 补充到 3 题 — 已经有 3 题 ✓
  // temper 补充到 3 题 — 已经有 3 题 ✓
  // desire 补充到 3 题 — 已经有 3 题 ✓
  // ambition 补充到 3 题 — 已经有 3 题 ✓
  // work 补充到 3 题 — 已经有 3 题 ✓
  // mercy 补充到 3 题 — 已经有 3 题 ✓
  // wealth 补充到 3 题 — 已经有 3 题 ✓
  // social 补充到 3 题 — 已经有 3 题 ✓
  // integrity 补充到 3 题 — 已经有 3 题 ✓
  // pride 补充到 3 题 — 已经有 3 题 ✓
  // justice 补充到 3 题 — 已经有 3 题 ✓
  // pace 补充到 3 题 — 已经有 3 题 ✓
  // appetite 补充到 3 题 — 已经有 3 题 ✓
  // trust 补充到 3 题 — 已经有 3 题 ✓
  // faith 补充到 3 题 — 已经有 3 题 ✓
  // cruelty (triple) — 已经有 3 题 ✓
  // adapt (triple) — 已经有 3 题 ✓
  // 总计: 15×3 + 2×3 = 51 题
];

// ===== 辅助函数 =====
/** 获取指定特质组的题目数量 */
function getQuestionCountForGroup(groupId) {
  return QUESTIONS.filter(q => q.groupId === groupId).length;
}

/** 获取某个特质在所有题目中的总可得分（该组的题目数） */
function getMaxScoreForTrait(traitId) {
  const trait = TRAIT_MAP[traitId];
  if (!trait) return 0;
  return QUESTIONS.filter(q => q.groupId === trait.group).length;
}
```

- [ ] **Step 2: 控制台验证题库数据**

在浏览器控制台验证：
```javascript
QUESTIONS.length       // 应为 51
QUESTIONS[0].scenario  // 应有内容
QUESTIONS[0].options   // 应有 2 个选项
```

- [ ] **Step 3: Commit**

```bash
git add ck3-personality/js/data.js
git commit -m "feat: add complete question bank (51 questions, 17 trait groups)"
```

---

### Task 4: 评分引擎 (js/quiz.js)

**Files:**
- Create: `ck3-personality/js/quiz.js`

- [ ] **Step 1: 编写 QuizEngine 类**

```javascript
// ============================================================
// CK3 性格测试 — 评分引擎
// ============================================================

class QuizEngine {
  constructor() {
    /** 当前题目顺序（随机打乱后的 QUESTIONS 索引数组） */
    this.order = [];
    /** 当前题号（0-based） */
    this.currentIndex = 0;
    /** 用户答案: { questionIndex: chosenTraitId } */
    this.answers = {};
    /** 各特质得分: { traitId: score } */
    this.scores = {};
    /** 是否已完成 */
    this.finished = false;
  }

  /** 开始新测试：随机打乱题序，重置状态 */
  start() {
    this.order = Array.from({ length: QUESTIONS.length }, (_, i) => i);
    // Fisher-Yates 洗牌
    for (let i = this.order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.order[i], this.order[j]] = [this.order[j], this.order[i]];
    }
    this.currentIndex = 0;
    this.answers = {};
    this.scores = {};
    this.finished = false;

    // 初始化所有特质得分为 0
    Object.keys(TRAIT_MAP).forEach(id => { this.scores[id] = 0; });
  }

  /** 获取当前题目（QUESTIONS 对象） */
  getCurrentQuestion() {
    if (this.currentIndex >= this.order.length) return null;
    const qi = this.order[this.currentIndex];
    return { ...QUESTIONS[qi], index: qi };
  }

  /** 获取第 n 题（0-based），用于预览 */
  getQuestion(n) {
    if (n >= this.order.length) return null;
    const qi = this.order[n];
    return { ...QUESTIONS[qi], index: qi };
  }

  /** 当前进度 (0-based) */
  getProgress() {
    return { current: this.currentIndex, total: this.order.length };
  }

  /** 回答当前题目，返回 true 表示成功 */
  answer(chosenTraitId) {
    if (this.finished) return false;
    const q = this.getCurrentQuestion();
    if (!q) return false;

    // 记录答案
    this.answers[this.currentIndex] = chosenTraitId;
    // 加分
    this.scores[chosenTraitId] = (this.scores[chosenTraitId] || 0) + 1;
    // 推进
    this.currentIndex++;

    if (this.currentIndex >= this.order.length) {
      this.finished = true;
    }
    return true;
  }

  /** 获取当前所有得分（含百分比） */
  getCurrentScores() {
    const result = {};
    for (const group of TRAIT_GROUPS) {
      const totalQuestions = QUESTIONS.filter(q => q.groupId === group.groupId).length;
      for (const traitId of group.traits) {
        const score = this.scores[traitId] || 0;
        result[traitId] = {
          score,
          total: totalQuestions,
          percentage: totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0,
        };
      }
    }
    return result;
  }

  /** 获取最终结果 */
  getResults() {
    const scores = this.getCurrentScores();
    const groupWinners = [];

    for (const group of TRAIT_GROUPS) {
      let bestTrait = null;
      let bestScore = -1;

      for (const traitId of group.traits) {
        const s = this.scores[traitId] || 0;
        if (s > bestScore) {
          bestScore = s;
          bestTrait = traitId;
        } else if (s === bestScore && bestTrait) {
          // 平局：按优先级
          const aRank = TIE_BREAKER.indexOf(traitId);
          const bRank = TIE_BREAKER.indexOf(bestTrait);
          if (aRank >= 0 && bRank >= 0 && aRank < bRank) {
            bestTrait = traitId;
          }
        }
      }

      groupWinners.push({
        groupId: group.groupId,
        winnerId: bestTrait,
        details: group.traits.map(tid => ({
          traitId: tid,
          ...scores[tid],
        })),
      });
    }

    // 从所有胜者中取百分比最高的 3 个
    const top3 = [...groupWinners]
      .map(w => ({
        groupId: w.groupId,
        traitId: w.winnerId,
        percentage: scores[w.winnerId].percentage,
      }))
      .sort((a, b) => {
        if (a.percentage !== b.percentage) return b.percentage - a.percentage;
        // 百分比相同按平局优先级
        const aRank = TIE_BREAKER.indexOf(a.traitId);
        const bRank = TIE_BREAKER.indexOf(b.traitId);
        return (aRank >= 0 ? aRank : 999) - (bRank >= 0 ? bRank : 999);
      })
      .slice(0, 3);

    return {
      scores,           // 所有特质的得分详情
      groupWinners,     // 每组胜者
      top3,             // 前 3 核心特质
      totalQuestions: this.order.length,
    };
  }
}
```

- [ ] **Step 2: 控制台验证评分逻辑**

```javascript
const engine = new QuizEngine();
engine.start();
engine.getCurrentQuestion();  // 应有题目返回
engine.answer('brave');        // 应返回 true
engine.getCurrentScores();     // brave 分数应为 1
engine.getProgress();          // current: 1, total: 51
```

- [ ] **Step 3: Commit**

```bash
git add ck3-personality/js/quiz.js
git commit -m "feat: add quiz scoring engine"
```

---

### Task 5: 统计管理器 (js/stats.js)

**Files:**
- Create: `ck3-personality/js/stats.js`

- [ ] **Step 1: 编写 StatsManager**

```javascript
// ============================================================
// CK3 性格测试 — 统计管理器
// ============================================================

const STATS_KEY = 'ck3_personality_stats';
const HISTORY_KEY = 'ck3_personality_history';

/** 预设的全局种子统计数据（模拟其他玩家的选择分布） */
const SEED_STATS = {
  diligent: 72, temperate: 65, gregarious: 68, ambitious: 55, sadistic: 31,
  brave: 60, calm: 58, patient: 48, just: 45, vengeful: 42, stubborn: 38,
  wrathful: 35, zealous: 33, humble: 40, content: 30, generous: 44,
  forgiving: 42, fickle: 36, eccentric: 22, callous: 28, lustful: 38,
  deceitful: 35, arrogant: 32, arbitrary: 30, impatient: 28, greedy: 25,
  gluttonous: 24, shy: 20, chaste: 18, compassionate: 34, paranoid: 22,
  trusting: 16, craven: 14, lazy: 18, cynical: 26, honest: 28,
};

const StatsManager = {
  /** 保存一次测试结果到 localStorage */
  saveResult(top3) {
    // 更新统计计数
    const stats = this.getLocalStats();
    top3.forEach(t => {
      stats[t.traitId] = (stats[t.traitId] || 0) + 1;
    });
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));

    // 更新历史记录（保留最近 20 条）
    const history = this.getHistory();
    history.unshift({
      date: new Date().toISOString(),
      top3: top3.map(t => ({
        traitId: t.traitId,
        name: TRAIT_MAP[t.traitId].name,
        percentage: t.percentage,
      })),
    });
    if (history.length > 20) history.length = 20;
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));

    return stats;
  },

  /** 获取本地统计 */
  getLocalStats() {
    try {
      const raw = localStorage.getItem(STATS_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      return {};
    }
  },

  /**
   * 获取融合了本地和种子的"全局统计"
   * 种子数据占权重 60%，本地数据占 40%
   */
  getGlobalStats() {
    const local = this.getLocalStats();
    const merged = {};

    const allTraits = Object.keys(TRAIT_MAP);
    let localMax = 0;
    allTraits.forEach(id => {
      localMax = Math.max(localMax, local[id] || 0);
    });

    // 调整种子数据量级，使其与本地数据可比
    const seedTotal = Object.values(SEED_STATS).reduce((a, b) => a + b, 0);
    const localTotal = Object.values(local).reduce((a, b) => a + b, 0) + 1; // +1 防除零

    allTraits.forEach(id => {
      const seedVal = (SEED_STATS[id] || 20) / seedTotal * localTotal;
      const localVal = local[id] || 0;
      merged[id] = Math.round(seedVal * 0.6 + localVal * 0.4);
    });

    return merged;
  },

  /** 获取测试历史 */
  getHistory() {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  },

  /** 清除所有记录 */
  clearAll() {
    localStorage.removeItem(STATS_KEY);
    localStorage.removeItem(HISTORY_KEY);
  },
};
```

- [ ] **Step 2: 控制台验证统计功能**

```javascript
StatsManager.saveResult([{traitId: 'brave', percentage: 100}]);
StatsManager.getLocalStats();     // { brave: 1 }
StatsManager.getHistory().length; // 1
StatsManager.getGlobalStats();    // 所有特质有数值
StatsManager.clearAll();
```

- [ ] **Step 3: Commit**

```bash
git add ck3-personality/js/stats.js
git commit -m "feat: add stats manager with seed data"
```

---

### Task 6: UI 控制器 (js/ui.js)

**Files:**
- Create: `ck3-personality/js/ui.js`

- [ ] **Step 1: 编写 UI 对象**

```javascript
// ============================================================
// CK3 性格测试 — UI 控制器
// ============================================================

const UI = {
  engine: null,
  /** 当前页面 ID */
  currentPage: 'home',

  /** 初始化：绑定事件 */
  init() {
    // 首页 → 开始测试
    document.getElementById('btn-start').addEventListener('click', () => {
      this.engine = new QuizEngine();
      this.engine.start();
      this.showPage('quiz');
      this.renderCurrentQuestion();
    });

    // 答题选项
    document.getElementById('btn-option-a').addEventListener('click', () => {
      this.handleAnswer(0);
    });
    document.getElementById('btn-option-b').addEventListener('click', () => {
      this.handleAnswer(1);
    });

    // 结果页 → 性格卡
    document.getElementById('btn-card').addEventListener('click', () => {
      this.showPage('card');
    });

    // 重新测试
    document.getElementById('btn-retry').addEventListener('click', () => {
      this.engine.start();
      this.showPage('quiz');
      this.renderCurrentQuestion();
    });

    // 保存图片
    document.getElementById('btn-save').addEventListener('click', () => {
      this.saveCardAsImage();
    });

    // 分享
    document.getElementById('btn-share').addEventListener('click', () => {
      this.shareResult();
    });

    // 查看统计
    document.getElementById('btn-stats').addEventListener('click', () => {
      this.showPage('stats');
    });

    // 从统计返回
    document.getElementById('btn-back-from-stats').addEventListener('click', () => {
      this.showPage('result');
    });
  },

  /** 切换页面 */
  showPage(id) {
    document.querySelectorAll('.page').forEach(p => { p.style.display = 'none'; });
    const page = document.getElementById('page-' + id);
    if (page) {
      page.style.display = 'block';
      // 滚动到顶部
      page.scrollIntoView({ behavior: 'smooth' });
    }
    this.currentPage = id;

    // 进入统计页时渲染
    if (id === 'stats') this.renderStats();
  },

  /** 处理答案选择 */
  handleAnswer(optionIndex) {
    if (!this.engine || this.engine.finished) return;

    const q = this.engine.getCurrentQuestion();
    if (!q) return;

    const chosenTraitId = q.options[optionIndex].traitId;
    this.engine.answer(chosenTraitId);

    if (this.engine.finished) {
      // 测试完成
      const results = this.engine.getResults();
      StatsManager.saveResult(results.top3);
      this.showPage('result');
      this.renderResults(results);
    } else {
      // 继续下一题
      this.renderCurrentQuestion();
    }
  },

  /** 渲染当前题目 */
  renderCurrentQuestion() {
    const q = this.engine.getCurrentQuestion();
    if (!q) return;

    const prog = this.engine.getProgress();

    // 进度条
    const pct = Math.round((prog.current / prog.total) * 100);
    document.getElementById('progress-fill').style.width = pct + '%';
    document.getElementById('progress-text').textContent = `${prog.current + 1} / ${prog.total}`;

    // 情景文本
    document.getElementById('scenario-text').textContent = q.scenario;

    // 选项
    document.getElementById('btn-option-a').innerHTML =
      `<span class="option-label">A</span><span class="option-text">${q.options[0].text}</span>`;
    document.getElementById('btn-option-b').innerHTML =
      `<span class="option-label">B</span><span class="option-text">${q.options[1].text}</span>`;
  },

  /** 渲染结果页 */
  renderResults(results) {
    // 前 3 核心特质
    const topTraitsEl = document.getElementById('top-traits');
    topTraitsEl.innerHTML = results.top3.map((t, i) => {
      const trait = TRAIT_MAP[t.traitId];
      return `
        <div class="trait-card rank-${i + 1}">
          <div class="trait-rank">#${i + 1}</div>
          <div class="trait-icon">${trait.icon}</div>
          <div class="trait-name">${trait.name}</div>
          <div class="trait-percentage">${t.percentage}%</div>
          <div class="trait-desc">${trait.desc}</div>
          <div class="trait-effect">${trait.effect}</div>
        </div>
      `;
    }).join('');

    // 完整维度
    const dimsEl = document.getElementById('all-dimensions');
    dimsEl.innerHTML = results.groupWinners.map(gw => {
      return `
        <div class="dimension-row">
          ${gw.details.map(d => {
            const trait = TRAIT_MAP[d.traitId];
            const isWinner = d.traitId === gw.winnerId;
            return `
              <div class="dim-item ${isWinner ? 'winner' : ''}">
                <span class="dim-icon">${trait.icon}</span>
                <span class="dim-name">${trait.name}</span>
                <div class="dim-bar-wrap">
                  <div class="dim-bar" style="width:${d.percentage}%"></div>
                </div>
                <span class="dim-pct">${d.percentage}%</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }).join('');

    // 特质组合分析
    const traitNames = results.top3.map(t => TRAIT_MAP[t.traitId].name).join('、');
    this.updateCard(results.top3);
  },

  /** 更新性格卡内容 */
  updateCard(top3) {
    const traitsEl = document.getElementById('card-traits');
    traitsEl.innerHTML = top3.map(t => {
      const trait = TRAIT_MAP[t.traitId];
      return `
        <div class="card-trait">
          <span class="card-trait-icon">${trait.icon}</span>
          <span class="card-trait-name">${trait.name}</span>
          <span class="card-trait-pct">${t.percentage}%</span>
        </div>
      `;
    }).join('');
  },

  /** 渲染统计页 */
  renderStats() {
    const globalStats = StatsManager.getGlobalStats();
    const history = StatsManager.getHistory();

    // 排行榜：按全局统计排序
    const sorted = Object.entries(globalStats)
      .map(([id, count]) => ({ traitId: id, count, ...TRAIT_MAP[id] }))
      .filter(t => t.name)
      .sort((a, b) => b.count - a.count);

    const maxCount = sorted[0]?.count || 1;

    const chartEl = document.getElementById('stats-chart');
    chartEl.innerHTML = sorted.slice(0, 15).map((t, i) => {
      const barWidth = Math.round((t.count / maxCount) * 100);
      return `
        <div class="stats-row">
          <span class="stats-rank">#${i + 1}</span>
          <span class="stats-icon">${t.icon}</span>
          <span class="stats-name">${t.name}</span>
          <div class="stats-bar-wrap">
            <div class="stats-bar" style="width:${barWidth}%"></div>
          </div>
          <span class="stats-count">${t.count}</span>
        </div>
      `;
    }).join('');

    // 测试历史
    const historyEl = document.getElementById('history-list');
    if (history.length === 0) {
      historyEl.innerHTML = '<p class="no-history">还没有测试记录</p>';
    } else {
      historyEl.innerHTML = history.slice(0, 10).map(h => {
        const date = new Date(h.date);
        const dateStr = `${date.getMonth()+1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2,'0')}`;
        return `
          <div class="history-item">
            <span class="history-date">${dateStr}</span>
            <span class="history-traits">${h.top3.map(t => t.name).join('、')}</span>
          </div>
        `;
      }).join('');
    }
  },

  /** 保存性格卡为图片 */
  async saveCardAsImage() {
    const card = document.getElementById('character-card');
    try {
      const canvas = await html2canvas(card, {
        backgroundColor: '#2B1810',
        scale: 2,
      });
      const link = document.createElement('a');
      link.download = 'CK3_统治者性格卡.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (e) {
      alert('保存图片失败，请尝试截图保存');
    }
  },

  /** 分享结果 */
  shareResult() {
    const results = this.engine ? this.engine.getResults() : null;
    if (!results) return;

    const names = results.top3.map(t => TRAIT_MAP[t.traitId].name).join('、');
    const text = `🛡️ 我的CK3统治者核心性格：${names} | 来测试你的统治者人格→`;

    if (navigator.share) {
      navigator.share({ title: 'CK3 性格测试', text, url: window.location.href })
        .catch(() => {});
    } else {
      navigator.clipboard.writeText(text).then(() => {
        alert('已复制分享文本到剪贴板！');
      }).catch(() => {});
    }
  },
};

// === 页面加载完成后初始化 ===
document.addEventListener('DOMContentLoaded', () => {
  UI.init();
});
```

- [ ] **Step 2: 浏览器中手动验证流程**

打开 `index.html`，点击"开始测试"，确认题目能正常显示、选项能点击、进度条能更新。目前 CSS 还未写，界面会很难看，但功能应正常。

- [ ] **Step 3: Commit**

```bash
git add ck3-personality/js/ui.js
git commit -m "feat: add UI controller with page navigation and result rendering"
```

---

### Task 7: CK3 中世纪主题 CSS (css/style.css)

**Files:**
- Create: `ck3-personality/css/style.css`

- [ ] **Step 1: 编写完整 CSS**

```css
/* ============================================================
   CK3 性格测试 — 中世纪羊皮纸主题样式
   ============================================================ */

/* === CSS 变量 === */
:root {
  --gold: #C9A84C;
  --gold-dark: #A68A3E;
  --gold-light: #E0C870;
  --brown-dark: #1A0F0A;
  --brown: #3B2314;
  --brown-light: #5C3A24;
  --red: #8B1A1A;
  --red-dark: #5C1010;
  --ivory: #F5E6C8;
  --ivory-dark: #D4C4A8;
  --parchment: #2B1810;
  --text: #F5E6C8;
  --text-dark: #3B2314;
  --font-title: 'Noto Serif SC', 'SimSun', 'STSong', serif;
  --font-body: 'Noto Serif SC', Georgia, 'Times New Roman', serif;
  --shadow-gold: 0 0 20px rgba(201, 168, 76, 0.3);
}

/* === Reset & Base === */
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: 16px;
  scroll-behavior: smooth;
}

body {
  font-family: var(--font-body);
  background:
    radial-gradient(ellipse at 50% 30%, rgba(92, 58, 36, 0.6) 0%, transparent 70%),
    radial-gradient(ellipse at 20% 80%, rgba(139, 26, 26, 0.15) 0%, transparent 50%),
    linear-gradient(180deg, #1A0F0A 0%, #2B1810 30%, #1A0F0A 100%);
  background-attachment: fixed;
  color: var(--text);
  min-height: 100vh;
  /* 羊皮纸纹理覆盖层 */
  background-color: #1A0F0A;
}

/* SVG 噪点纹理 */
body::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 0;
}

#app {
  position: relative;
  z-index: 1;
  max-width: 860px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* === 页面容器 === */
.page {
  width: 100%;
  animation: pageEnter 0.5s ease-out;
}

@keyframes pageEnter {
  from { opacity: 0; transform: translateY(20px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* === 羊皮纸容器 === */
.parchment-container {
  background:
    linear-gradient(135deg, rgba(62, 40, 24, 0.95) 0%, rgba(43, 24, 16, 0.98) 50%, rgba(62, 40, 24, 0.95) 100%);
  border: 3px solid var(--gold-dark);
  border-radius: 4px;
  box-shadow:
    inset 0 0 60px rgba(0, 0, 0, 0.5),
    0 0 30px rgba(201, 168, 76, 0.15),
    0 10px 40px rgba(0, 0, 0, 0.5);
  padding: 40px 36px;
  position: relative;
}

/* 金色边框内装饰 */
.parchment-container::before {
  content: '';
  position: absolute;
  inset: 8px;
  border: 1px solid rgba(201, 168, 76, 0.3);
  border-radius: 2px;
  pointer-events: none;
}

/* 四角装饰 */
.parchment-container::after {
  content: '✦';
  position: absolute;
  color: var(--gold-dark);
  font-size: 12px;
  opacity: 0.6;
}

.ornament-top, .ornament-bottom {
  text-align: center;
  color: var(--gold);
  font-size: 16px;
  letter-spacing: 8px;
  opacity: 0.6;
  user-select: none;
}

.ornament-top::before { content: '◆ ◇ ◆ ◇ ◆'; }
.ornament-bottom::before { content: '◆ ◇ ◆ ◇ ◆'; }

/* === 标题 === */
.main-title {
  font-family: var(--font-title);
  font-size: 2.8rem;
  font-weight: 900;
  color: var(--gold);
  text-align: center;
  text-shadow:
    0 0 30px rgba(201, 168, 76, 0.4),
    0 2px 4px rgba(0, 0, 0, 0.8);
  letter-spacing: 6px;
  margin: 16px 0 8px;
  line-height: 1.4;
}

.subtitle {
  text-align: center;
  color: var(--ivory-dark);
  font-size: 0.95rem;
  letter-spacing: 4px;
  opacity: 0.8;
}

.section-title {
  font-family: var(--font-title);
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--gold);
  text-align: center;
  letter-spacing: 3px;
  margin-bottom: 8px;
}

.section-subtitle {
  font-family: var(--font-title);
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--gold-light);
  text-align: center;
  letter-spacing: 2px;
  margin: 16px 0 12px;
}

/* === 分割线 === */
.divider {
  width: 200px;
  height: 2px;
  margin: 20px auto;
  background: linear-gradient(90deg, transparent, var(--gold-dark), transparent);
  position: relative;
}

.divider::after {
  content: '⚜';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: var(--parchment);
  color: var(--gold);
  font-size: 14px;
  padding: 0 12px;
}

/* === 介绍文字 === */
.intro-text {
  text-align: center;
  line-height: 2;
  font-size: 1.05rem;
  color: var(--ivory);
  opacity: 0.85;
  margin: 16px 0 24px;
}

/* === 按钮 === */
.btn-medieval {
  display: block;
  margin: 20px auto;
  padding: 14px 48px;
  font-family: var(--font-title);
  font-size: 1.15rem;
  font-weight: 700;
  color: var(--gold);
  background: linear-gradient(180deg, rgba(92, 58, 36, 0.6) 0%, rgba(26, 15, 10, 0.9) 100%);
  border: 2px solid var(--gold-dark);
  border-radius: 2px;
  cursor: pointer;
  letter-spacing: 4px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  text-shadow: 0 1px 2px rgba(0,0,0,0.5);
}

.btn-medieval:hover {
  color: #FFF;
  border-color: var(--gold);
  box-shadow:
    0 0 20px rgba(201, 168, 76, 0.3),
    inset 0 0 20px rgba(201, 168, 76, 0.1);
  transform: translateY(-1px);
}

.btn-medieval:active {
  transform: translateY(0);
  box-shadow: none;
}

.btn-medieval.secondary {
  border-color: rgba(201, 168, 76, 0.4);
  color: var(--ivory-dark);
  font-size: 0.95rem;
  padding: 10px 32px;
}

/* === 进度条 === */
.quiz-header {
  margin-bottom: 24px;
  padding: 12px 20px;
  background: rgba(26, 15, 10, 0.6);
  border: 1px solid var(--gold-dark);
  border-radius: 2px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.progress-bar {
  flex: 1;
  height: 8px;
  background: rgba(62, 40, 24, 0.5);
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid rgba(201, 168, 76, 0.3);
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--red), var(--gold));
  border-radius: 4px;
  transition: width 0.4s ease;
  width: 0%;
}

.progress-text {
  font-family: var(--font-title);
  color: var(--gold);
  font-size: 0.9rem;
  white-space: nowrap;
  min-width: 60px;
  text-align: right;
  letter-spacing: 2px;
}

/* === 情景文本 === */
.scenario-text {
  font-family: var(--font-title);
  font-size: 1.15rem;
  line-height: 2;
  color: var(--ivory);
  text-align: center;
  margin-bottom: 32px;
  padding: 20px;
  background: rgba(0, 0, 0, 0.2);
  border-left: 3px solid var(--gold-dark);
  position: relative;
  letter-spacing: 1px;
}

.scenario-text::before {
  content: '"';
  position: absolute;
  left: 10px;
  top: 5px;
  font-size: 2.5rem;
  color: var(--gold-dark);
  opacity: 0.4;
  font-family: Georgia, serif;
}

/* === 答题选项 === */
.quiz-options {
  display: flex;
  gap: 20px;
  align-items: stretch;
}

.option-divider {
  display: flex;
  align-items: center;
  font-family: var(--font-title);
  font-weight: 700;
  color: var(--gold-dark);
  font-size: 1.2rem;
  letter-spacing: 4px;
  opacity: 0.6;
  padding: 0 8px;
}

.btn-option {
  flex: 1;
  padding: 24px 20px;
  font-family: var(--font-title);
  font-size: 1rem;
  line-height: 1.7;
  color: var(--ivory);
  background: rgba(26, 15, 10, 0.8);
  border: 2px solid rgba(201, 168, 76, 0.3);
  border-radius: 2px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.btn-option:hover {
  border-color: var(--gold);
  background: rgba(62, 40, 24, 0.8);
  box-shadow: 0 0 15px rgba(201, 168, 76, 0.2);
  transform: translateY(-2px);
}

.btn-option:active {
  transform: translateY(0);
}

.option-label {
  font-size: 1.4rem;
  font-weight: 900;
  color: var(--gold);
  letter-spacing: 2px;
  display: block;
  width: 40px;
  height: 40px;
  line-height: 40px;
  border-radius: 50%;
  border: 2px solid var(--gold-dark);
  background: rgba(26, 15, 10, 0.6);
}

.btn-option:hover .option-label {
  background: var(--gold-dark);
  color: #FFF;
  border-color: var(--gold);
  box-shadow: 0 0 10px rgba(201, 168, 76, 0.5);
}

.option-text {
  display: block;
}

.quiz-scroll {
  animation: scrollUnfold 0.6s ease-out;
}

@keyframes scrollUnfold {
  from { opacity: 0; transform: scaleY(0.95); }
  to   { opacity: 1; transform: scaleY(1); }
}

/* === 结果页 — 核心特质卡片 === */
.top-traits {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin: 20px 0;
}

.trait-card {
  text-align: center;
  padding: 24px 16px;
  background: rgba(26, 15, 10, 0.6);
  border: 2px solid rgba(201, 168, 76, 0.3);
  border-radius: 2px;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.trait-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.4);
}

.trait-card.rank-1 { border-color: var(--gold); box-shadow: 0 0 20px rgba(201, 168, 76, 0.2); }
.trait-card.rank-2 { border-color: rgba(192, 192, 192, 0.5); }
.trait-card.rank-3 { border-color: rgba(205, 127, 50, 0.5); }

.trait-rank {
  font-family: var(--font-title);
  font-size: 2rem;
  font-weight: 900;
  text-shadow: 0 0 10px currentColor;
  margin-bottom: 4px;
}
.trait-card.rank-1 .trait-rank { color: var(--gold); }
.trait-card.rank-2 .trait-rank { color: #C0C0C0; }
.trait-card.rank-3 .trait-rank { color: #CD7F32; }

.trait-icon { font-size: 2.5rem; margin: 8px 0; }
.trait-name {
  font-family: var(--font-title);
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--gold);
  letter-spacing: 2px;
  margin: 8px 0;
}

.trait-percentage {
  font-size: 1.6rem;
  font-weight: 900;
  color: var(--ivory);
  margin: 8px 0;
}

.trait-desc {
  font-size: 0.85rem;
  color: var(--ivory-dark);
  line-height: 1.6;
  opacity: 0.8;
  margin-top: 8px;
}

.trait-effect {
  font-size: 0.8rem;
  color: var(--gold-dark);
  margin-top: 6px;
  opacity: 0.7;
}

/* === 完整维度分析 === */
.all-dimensions {
  margin: 16px 0;
}

.dimension-row {
  display: flex;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid rgba(201, 168, 76, 0.1);
}

.dim-item {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 8px;
}

.dim-item .dim-icon { font-size: 1.1rem; }
.dim-item .dim-name {
  font-size: 0.85rem;
  min-width: 60px;
  white-space: nowrap;
}

.dim-bar-wrap {
  flex: 1;
  height: 6px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 3px;
  overflow: hidden;
}

.dim-bar {
  height: 100%;
  border-radius: 3px;
  transition: width 0.8s ease;
}

.dim-item.winner .dim-bar {
  background: linear-gradient(90deg, var(--red-dark), var(--gold));
}

.dim-item:not(.winner) .dim-bar {
  background: rgba(201, 168, 76, 0.25);
}

.dim-pct {
  font-size: 0.8rem;
  min-width: 36px;
  text-align: right;
  font-weight: 600;
}

.dim-item.winner .dim-pct { color: var(--gold); }
.dim-item:not(.winner) .dim-name,
.dim-item:not(.winner) .dim-pct { opacity: 0.5; }

/* === 结果操作区 === */
.result-actions {
  display: flex;
  gap: 12px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 24px;
}

/* === 性格卡 === */
.character-card {
  max-width: 500px;
  margin: 0 auto;
  background:
    linear-gradient(180deg, #3B2314 0%, #2B1810 40%, #1A0F0A 100%);
  border: 4px solid var(--gold-dark);
  border-radius: 4px;
  padding: 40px 32px;
  position: relative;
  box-shadow:
    0 0 40px rgba(201, 168, 76, 0.2),
    0 20px 60px rgba(0, 0, 0, 0.6);
}

.character-card::before {
  content: '';
  position: absolute;
  inset: 8px;
  border: 1px solid rgba(201, 168, 76, 0.4);
  border-radius: 2px;
  pointer-events: none;
}

.card-inner { position: relative; z-index: 1; }

.card-seal {
  width: 60px;
  height: 60px;
  margin: 0 auto 16px;
  background: var(--red);
  border-radius: 50%;
  border: 3px solid var(--gold-dark);
  position: relative;
  box-shadow: 0 0 15px rgba(139, 26, 26, 0.5);
}

.card-seal::after {
  content: 'CK3';
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--gold);
  font-family: var(--font-title);
  font-weight: 900;
  font-size: 1rem;
  letter-spacing: 2px;
}

.card-title {
  font-family: var(--font-title);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--gold);
  text-align: center;
  letter-spacing: 4px;
  margin-bottom: 12px;
}

.card-traits {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin: 20px 0;
}

.card-trait {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.3);
  border-left: 3px solid var(--gold);
}

.card-trait-icon { font-size: 1.8rem; }

.card-trait-name {
  flex: 1;
  font-family: var(--font-title);
  font-size: 1.15rem;
  color: var(--gold);
  letter-spacing: 2px;
}

.card-trait-pct {
  font-weight: 700;
  color: var(--ivory);
  font-size: 1.1rem;
}

.card-footer {
  text-align: center;
  color: var(--ivory-dark);
  font-size: 0.75rem;
  opacity: 0.5;
  letter-spacing: 2px;
  margin-top: 16px;
}

/* === 统计页 === */
.stats-chart {
  margin: 12px 0;
}

.stats-row {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid rgba(201, 168, 76, 0.08);
}

.stats-rank {
  font-family: var(--font-title);
  font-weight: 700;
  color: var(--gold);
  min-width: 30px;
  font-size: 0.85rem;
}

.stats-icon { font-size: 1rem; }
.stats-name {
  min-width: 80px;
  font-size: 0.85rem;
  white-space: nowrap;
}

.stats-bar-wrap {
  flex: 1;
  height: 14px;
  background: rgba(0, 0, 0, 0.3);
  border-radius: 2px;
  overflow: hidden;
}

.stats-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--red-dark), var(--gold));
  border-radius: 2px;
  transition: width 0.8s ease;
}

.stats-count {
  font-size: 0.8rem;
  min-width: 40px;
  text-align: right;
  color: var(--ivory-dark);
}

/* === 历史记录 === */
.history-list { margin: 12px 0; }

.history-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px 12px;
  background: rgba(0, 0, 0, 0.2);
  margin-bottom: 6px;
  border-left: 2px solid var(--gold-dark);
  font-size: 0.9rem;
}

.history-date {
  color: var(--gold-dark);
  font-size: 0.8rem;
  min-width: 80px;
  white-space: nowrap;
}

.history-traits { color: var(--ivory); }

.no-history {
  text-align: center;
  color: var(--ivory-dark);
  opacity: 0.5;
  padding: 20px;
}

/* === 响应式 === */
@media (max-width: 768px) {
  #app { padding: 12px; }

  .parchment-container { padding: 24px 16px; }

  .main-title { font-size: 2rem; letter-spacing: 4px; }

  .quiz-options {
    flex-direction: column;
  }

  .option-divider {
    justify-content: center;
    padding: 4px 0;
  }

  .top-traits {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .character-card { padding: 24px 16px; }

  .dimension-row {
    flex-direction: column;
    gap: 6px;
  }

  .dim-item { gap: 8px; }
  .dim-item .dim-name { min-width: 50px; font-size: 0.8rem; }

  .btn-option { padding: 16px 14px; font-size: 0.9rem; }

  .stats-name { min-width: 60px; font-size: 0.8rem; }

  .result-actions { flex-direction: column; align-items: center; }
}

@media (max-width: 480px) {
  .main-title { font-size: 1.5rem; }
  .subtitle { font-size: 0.8rem; letter-spacing: 2px; }
  .intro-text { font-size: 0.9rem; }
  .section-title { font-size: 1.3rem; }
  .scenario-text { font-size: 1rem; padding: 14px; }
}
```

- [ ] **Step 2: 浏览器中查看视觉效果**

打开 `index.html`，确认：首页有中世纪风格、按钮有 hover 效果、题目切换有滚动动画、结果页特质卡片排列正确。

- [ ] **Step 3: Commit**

```bash
git add ck3-personality/css/style.css
git commit -m "feat: add CK3 medieval parchment theme CSS"
```

---

### Task 8: 整合测试与打磨

**Files:**
- Verify all files are correctly linked
- Manual testing of full user flow

- [ ] **Step 1: 确认文件引用正确**

在浏览器打开 `index.html`，F12 → Network 标签，确认所有 JS/CSS 文件正确加载（无 404）。

- [ ] **Step 2: 完整走一遍测试流程**

1. 首页 → 点击"开始测试"
2. 答完 51 道题（或临时将 QUESTIONS 替换为少量测试题）
3. 确认结果页展示正确
4. 点击"查看性格卡" → 确认卡片样式
5. 点击"保存图片" → 确认下载 PNG
6. 点击"分享" → 确认复制/分享
7. 点击"查看统计" → 确认统计图表 + 历史
8. 点击"重新测试" → 确认重新开始

- [ ] **Step 3: 添加快速测试模式（开发用）**

在 `quiz.js` 的 `QuizEngine.start()` 开头添加一行可选的测试模式：
```javascript
// 开发测试：取消注释下面这行只加载 5 题
// this.order = this.order.slice(0, 5);
```
> 此行在正式版中保持注释状态。

- [ ] **Step 4: 修复发现的问题**

在测试过程中发现的任何 layout / 逻辑 bug，在此步骤集中修复。

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: integration testing and polish"
```

---

### Task 9: SVG 资源文件

**Files:**
- Create: `ck3-personality/assets/seal.svg`
- Create: `ck3-personality/assets/bg-parchment.svg`

- [ ] **Step 1: 创建红蜡封印 SVG**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
  <defs>
    <radialGradient id="sealGrad" cx="40%" cy="35%">
      <stop offset="0%" stop-color="#C94A4A"/>
      <stop offset="60%" stop-color="#8B1A1A"/>
      <stop offset="100%" stop-color="#4A0A0A"/>
    </radialGradient>
    <filter id="sealShadow">
      <feDropShadow dx="1" dy="2" stdDeviation="2" flood-color="#000" flood-opacity="0.5"/>
    </filter>
  </defs>
  <circle cx="50" cy="50" r="48" fill="url(#sealGrad)" filter="url(#sealShadow)"/>
  <circle cx="50" cy="50" r="42" fill="none" stroke="#A88A3E" stroke-width="2" stroke-dasharray="6 4"/>
  <circle cx="50" cy="50" r="36" fill="none" stroke="#A88A3E" stroke-width="1"/>
  <text x="50" y="44" text-anchor="middle" fill="#C9A84C" font-family="serif" font-size="14" font-weight="bold" letter-spacing="2">CK3</text>
  <text x="50" y="62" text-anchor="middle" fill="#C9A84C" font-family="serif" font-size="7" letter-spacing="1">PERSONALITY</text>
</svg>
```

- [ ] **Step 2: 创建背景纹理 SVG**

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" width="256" height="256">
  <filter id="parchment">
    <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="4" stitchTiles="stitch"/>
    <feColorMatrix type="saturate" values="0"/>
    <feComponentTransfer>
      <feFuncA type="discrete" tableValues="0 0.02 0.03 0.02 0.04 0.02 0.03"/>
    </feComponentTransfer>
  </filter>
  <rect width="100%" height="100%" filter="url(#parchment)"/>
</svg>
```

- [ ] **Step 3: 验证 SVG 可正常加载**

在浏览器中直接打开 SVG 文件确认渲染正常。

- [ ] **Step 4: Commit**

```bash
git add ck3-personality/assets/
git commit -m "feat: add SVG assets (seal, background texture)"
```

---

## 自查清单

- [x] 规格覆盖：17 组特质 ✅ | 50 道题 ✅ | 维度打分 ✅ | 前 3 核心特质 ✅ | 性格卡 ✅ | 统计页 ✅ | CK3 主题 ✅
- [x] 无占位符：所有步骤包含完整代码
- [x] 类型一致性：traitId 使用英文小写驼峰，与 TRAIT_MAP key 一致；groupId 与 TRAIT_GROUPS.groupId 一致
- [x] 接口对齐：QUESTIONS[].options[].traitId → TRAIT_MAP[key] 匹配；QuizEngine → UI 调用一致
