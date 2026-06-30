// ============================================================
// CK3 性格特质数据
// 数据来源: CK3 中文百科 (https://ck3.parawikis.com/wiki/特质)
// ============================================================

const TRAIT_MAP = {
  // === 二选一互斥组 ===
  brave:        { id: 'brave',        name: '勇敢',   opposite: 'craven',       group: 'courage',     desc: '你面对危险毫不退缩。在战场上冲锋陷阵，在逆境中挺身而出。', effect: '+2 军事 +3 勇武', icon: '⚔️' },
  craven:       { id: 'craven',       name: '怯懦',   opposite: 'brave',        group: 'courage',     desc: '你深知生命的可贵，从不轻易冒险。有时退缩也是一种智慧。', effect: '-2 军事 -3 勇武', icon: '🏃' },
  calm:         { id: 'calm',         name: '冷静',   opposite: 'wrathful',     group: 'temper',      desc: '泰山崩于前而色不变。你以理性驾驭情绪，在风暴中保持清醒。', effect: '+1 外交 +1 谋略', icon: '🧘' },
  wrathful:     { id: 'wrathful',     name: '暴怒',   opposite: 'calm',         group: 'temper',      desc: '怒火是你最强大的武器。当你勃然大怒时，所有人都退避三舍。', effect: '+3 军事 +20 恐怖值', icon: '🔥' },
  chaste:       { id: 'chaste',       name: '忠贞',   opposite: 'lustful',      group: 'desire',      desc: '你坚守贞洁，将精力投入更高尚的追求。欲望无法左右你的判断。', effect: '+2 学识 -25% 生育力', icon: '🕊️' },
  lustful:      { id: 'lustful',      name: '色欲',   opposite: 'chaste',       group: 'desire',      desc: '你享受肉体的欢愉，追逐浪漫与诱惑。你的魅力令人难以抗拒。', effect: '+2 谋略 +25% 生育力', icon: '💋' },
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

const TIE_BREAKER = [
  'diligent', 'temperate', 'gregarious', 'ambitious', 'sadistic',
  'brave', 'calm', 'patient', 'just', 'vengeful', 'stubborn',
  'wrathful', 'zealous', 'humble', 'content', 'generous',
  'forgiving', 'fickle', 'eccentric',
  'callous', 'lustful', 'deceitful', 'arrogant', 'arbitrary',
  'impatient', 'greedy', 'gluttonous', 'shy', 'chaste',
  'compassionate', 'paranoid', 'trusting', 'craven', 'lazy', 'cynical', 'honest'
];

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
      { text: '让外交大臣代劳，自己只出席必要的正式场合。', traitId: 'shy' },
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

  // ===== 慈悲 vs 冷酷 vs 虐待狂 (cruelty) — 3 题 =====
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

  // ===== 固执 vs 多变 vs 怪客 (adapt) — 3 题 =====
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
];

// ===== 辅助函数 =====
function getQuestionCountForGroup(groupId) {
  return QUESTIONS.filter(q => q.groupId === groupId).length;
}

function getMaxScoreForTrait(traitId) {
  const trait = TRAIT_MAP[traitId];
  if (!trait) return 0;
  return QUESTIONS.filter(q => q.groupId === trait.group).length;
}
