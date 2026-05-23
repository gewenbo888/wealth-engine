import { Bi } from "./lang";

/* ============================================================
   THE TEN SYSTEMS — section headers
   ============================================================ */
export type Section = { num: string; id: string; title: Bi; sub: Bi; body: Bi };

export const SECTIONS: Section[] = [
  {
    num: "01", id: "origin",
    title: { en: "The Origin of Wealth", zh: "财富的起源" },
    sub: { en: "How surplus, storage and coordination first became power", zh: "盈余、储存与协调，如何最初化为权力" },
    body: {
      en: "For most of human existence there was no wealth — only the day's catch, eaten before it spoiled. Wealth begins the moment a band produces more than it consumes and finds a way to hold the surplus across time: grain in a pit, cattle on a hill, a debt remembered. Agriculture made surplus routine; storage made it durable; specialization let one person's surplus pay for another's skill. From that single trick — produce more than you need, and store the claim on it — flowed everything else: trade, hierarchy, writing (invented to count granaries), cities, and the first states, which were essentially machines for collecting and redistributing surplus. Wealth was never just stuff. From the beginning it was stored coordination: the right to call on the future labor and goods of others.",
      zh: "在人类存在的大部分时间里，并没有财富——只有当天的猎物，在腐坏之前被吃掉。财富诞生于这样一个瞬间：一个部落生产出超过其消耗的东西，并找到办法把盈余跨越时间地保存下来——窖中的谷物、坡上的牛、一笔被记住的债。农业让盈余成为常态；储存让它得以持久；分工则让一个人的盈余，能够换取另一个人的技艺。从这一个简单的把戏——生产超过你所需，并储存对它的索取权——流出了其余的一切：贸易、等级、文字（最初为清点谷仓而发明）、城市，以及最早的国家，它们本质上是收集与再分配盈余的机器。财富从来就不只是物。从一开始，它就是被储存的协调：一种调动他人未来劳动与货物的权利。",
    },
  },
  {
    num: "02", id: "money",
    title: { en: "Money & the Nature of Value", zh: "货币与价值的本质" },
    sub: { en: "Shells, gold, paper, code — and what actually makes them worth anything", zh: "贝、金、纸、代码——以及究竟是什么让它们值钱" },
    body: {
      en: "Money is the most successful technology in history that almost no one understands. It is not wealth itself but a claim on wealth — a portable, divisible, durable record of who owes what to whom. Across cultures, civilizations independently reached for the same forms: shells, beads, cattle, bronze, silver, gold; then minted coins, then paper redeemable for metal, then paper redeemable for nothing but the state's word, then numbers in a bank's database, then numbers on a public blockchain. What gives any of them value is never the substance. Gold is valuable because everyone expects it to be; a dollar because the state taxes you in it and others accept it; bitcoin because a network agrees on its ledger. Money is frozen trust — a shared hallucination so useful that civilization is built on it. To understand money is to see that value is consensus made liquid.",
      zh: "货币是历史上最成功、却几乎无人真正理解的技术。它本身并不是财富，而是对财富的索取权——一份可携带、可分割、可持久的记录，记下谁欠谁什么。在不同文化中，文明各自独立地伸手抓向了相同的形式：贝、珠、牛、青铜、白银、黄金；然后是铸币，然后是可兑换金属的纸，然后是只凭国家一句话兑换的纸，然后是银行数据库里的数字，然后是公开区块链上的数字。让它们中任何一个具有价值的，从来都不是那材质本身。黄金有价值，因为所有人都预期它有价值；美元有价值，因为国家用它向你征税、而别人也接受它；比特币有价值，因为一个网络对它的账本达成共识。货币是被冻结的信任——一场有用到足以让整个文明建于其上的集体幻觉。理解货币，就是看见：价值，是被液化了的共识。",
    },
  },
  {
    num: "03", id: "systems",
    title: { en: "Capitalism, Socialism & Hybrid Systems", zh: "资本主义、社会主义与混合体制" },
    sub: { en: "Rival answers to one question: who decides, and who keeps the surplus?", zh: "对同一个问题的对立回答：由谁决定，盈余归谁？" },
    body: {
      en: "Every economy must answer three questions: what gets produced, how, and for whom. Capitalism answers with prices and private ownership — decentralized signals that aggregate the dispersed knowledge of millions, rewarding whoever serves demand, at the cost of recurring inequality and instability. Socialism answers with collective ownership and planning — aiming at fairness and shared provision, at the cost of the coordination problem that prices solve almost for free. In practice no pure form survives contact with reality: every functioning state is a hybrid, mixing markets, public goods, regulation, and redistribution in different proportions. State capitalism, market socialism, social democracy, and techno-capitalism are not opposites but dials on the same machine. The deep question is not 'markets or plans' but 'who coordinates, at what scale, with what feedback' — and whether AI now makes a kind of real-time planning possible that the 20th century could only fail at.",
      zh: "每一个经济体都必须回答三个问题：生产什么、如何生产、为谁生产。资本主义用价格与私有产权作答——这是去中心化的信号，汇聚起千百万人分散的知识，奖赏任何服务于需求的人，其代价是反复出现的不平等与不稳定。社会主义则用公有制与计划作答——它瞄准公平与共同供给，其代价是协调难题，而价格几乎免费地解决了这个难题。在现实中，没有任何纯粹形态能在与现实接触后幸存：每一个运转中的国家都是混合体，以不同比例调配着市场、公共品、监管与再分配。国家资本主义、市场社会主义、社会民主、技术资本主义，并非彼此对立，而是同一台机器上的不同旋钮。真正深刻的问题，不是「市场还是计划」，而是「由谁来协调、在什么尺度上、带着怎样的反馈」——以及人工智能，是否如今让某种实时计划成为可能，而那正是二十世纪屡试屡败之处。",
    },
  },
  {
    num: "04", id: "energy",
    title: { en: "Energy, Labor & Production", zh: "能量、劳动与生产" },
    sub: { en: "Wealth is transformed energy, organized by labor", zh: "财富，是被劳动组织起来的、转化了的能量" },
    body: {
      en: "Strip away the money and what remains is physical: wealth is matter rearranged into more useful forms, and every rearrangement costs energy. A loaf of bread is sunlight captured by wheat, milled by muscle or motor, baked by fire. A city is millions of tonnes of ore, lifted and shaped by joules. For most of history the only prime movers were muscle, water and wind, so the energy budget per person barely moved, and so did wealth. Then fossil fuels let one worker command the output of dozens of invisible slaves, and output per head exploded. Productivity — output per hour of labor — is the real engine of wealth, and it rises only when we pour more energy and better tools behind each worker. This is why energy and wealth track each other across all of history, and why the next great fortunes will be made wherever energy gets cheap, clean, and abundant.",
      zh: "剥去货币，剩下的便是物理：财富，是被重新排列成更有用形态的物质，而每一次重新排列，都要花费能量。一块面包，是被小麦捕获的阳光，由肌肉或马达碾磨，由火烘烤。一座城市，是数百万吨矿石，被焦耳举起、塑形。在历史的大部分时间里，唯一的原动力是肌肉、水力与风力，于是人均能量预算几乎纹丝不动，财富亦然。然后，化石燃料让一个工人得以调遣数十个无形奴隶的产出，人均产出由此爆发。生产率——每小时劳动的产出——才是财富真正的引擎，而它唯有在我们向每个工人身后投入更多能量与更好工具时才上升。正因如此，能量与财富在整个历史中相互追随；也正因如此，下一笔巨富，将在能量变得廉价、清洁而充裕的任何地方被创造出来。",
    },
  },
  {
    num: "05", id: "networks",
    title: { en: "Networks, Trade & Globalization", zh: "网络、贸易与全球化" },
    sub: { en: "Wealth is connectivity — the value is in the links", zh: "财富即连接——价值，藏在连线之中" },
    body: {
      en: "No one is rich alone. Wealth flows through networks, and the great fortunes have always belonged to those who sat at the junctions: the Silk Road oasis that taxed every caravan, the Venetian who controlled the spice route, the Dutch who invented the joint-stock company and the stock exchange, the British who wired the world with telegraph and trade. Each leap in connectivity — caravan, sailing ship, railroad, container, fiber-optic cable — widened the market, deepened specialization, and multiplied total wealth, while concentrating it at the hubs. The internet did this again at the speed of light, and platform companies discovered the purest form of the old game: own the marketplace, take a cut of every transaction, and let network effects make you a monopoly. The value was never in the goods. It was in the link — and whoever owns the link, owns the toll.",
      zh: "没有人能独自富有。财富在网络中流动，而巨富，从来都属于那些坐在枢纽上的人：那向每一支商队征税的丝路绿洲，那掌控香料航线的威尼斯人，那发明了股份公司与证券交易所的荷兰人，那用电报与贸易把世界连成一张网的英国人。连接性的每一次跃升——驼队、帆船、铁路、集装箱、光缆——都拓宽了市场、深化了分工、成倍放大了总财富，同时又将它集中于枢纽。互联网以光速再次完成了这件事，而平台公司发现了那个古老游戏最纯粹的形态：拥有那个市场，从每一笔交易中抽成，再让网络效应把你变成垄断者。价值从来不在货物之中。它在那条连线里——而谁拥有那条连线，谁就拥有了过路费。",
    },
  },
  {
    num: "06", id: "information",
    title: { en: "Information, Technology & Intelligence Capital", zh: "信息、技术与智能资本" },
    sub: { en: "When the most valuable assets stopped being things", zh: "当最有价值的资产，不再是「物」" },
    body: {
      en: "Something strange happened to wealth in the last fifty years: it dematerialized. In 1975 most of a great company's value sat in tangible things — factories, inventory, land. Today the overwhelming majority sits in intangibles: software, patents, data, algorithms, brand, and the network of users. A recipe, a line of code, a trained model can be copied a billion times at near-zero cost, so its owner captures enormous returns while the marginal price collapses toward zero. This is the economics of information, and it rewrites the old rules: winner-take-most markets, returns that scale without limit, and a new scarcity — not of goods, but of attention, of trust, of the proprietary data that trains the best models. Increasingly, wealth is not what you own but what you know, who knows you, and what your machines have learned. Intelligence itself — human and now artificial — has become the prime form of capital.",
      zh: "在过去五十年里，财富发生了一件奇怪的事：它去物质化了。1975 年，一家伟大公司的价值，大部分坐落于有形之物——工厂、库存、土地。今天，压倒性的大部分坐落于无形资产：软件、专利、数据、算法、品牌，以及用户构成的网络。一份配方、一行代码、一个训练好的模型，可以以近乎零的成本被复制十亿次，于是它的所有者攫取巨额回报，而边际价格则朝零塌缩。这就是信息的经济学，它改写了旧规则：赢家通吃的市场、可无限扩展的回报，以及一种新的稀缺——不再是货物的稀缺，而是注意力、信任，以及训练最佳模型所需的专有数据的稀缺。财富，正越来越不取决于你拥有什么，而取决于你知道什么、谁认识你，以及你的机器学会了什么。智能本身——人类的，如今还有人工的——已成为资本的首要形态。",
    },
  },
  {
    num: "07", id: "crypto",
    title: { en: "Cryptography, Blockchain & Digital Property", zh: "密码学、区块链与数字产权" },
    sub: { en: "Trust without a trusted party — and money you can program", zh: "无需可信第三方的信任——以及可被编程的货币" },
    body: {
      en: "For ten thousand years, holding wealth at a distance required trusting someone: a clerk, a bank, a state to keep the ledger honest. Cryptography quietly dissolved that requirement. A hash function makes tampering detectable; a digital signature proves who authorized a transfer; a chain of blocks, secured by proof-of-work or proof-of-stake, lets strangers who trust no one nonetheless agree on a single history of who owns what. Money became programmable: contracts that execute themselves, assets that obey rules no official can override. And zero-knowledge proofs — the frontier that protocols like Psy build on, using systems such as Plonky2 over the Goldilocks field with Poseidon hashing — let you prove a statement is true while revealing nothing else, restoring privacy to a transparent ledger. Whether this becomes the rails of a freer economy or a new casino is unsettled. But the deep move is real: trust, once a service sold by institutions, is becoming a property of mathematics.",
      zh: "一万年来，远距离持有财富，都需要信任某个人：一名记账员、一家银行、一个国家，来保证账本诚实。密码学悄然消解了这个要求。哈希函数让篡改可被察觉；数字签名证明是谁授权了转移；一条由工作量证明或权益证明所守护的区块链，让彼此互不信任的陌生人，依然能就「谁拥有什么」这唯一的一段历史达成一致。货币变得可被编程：能自我执行的合约，遵守着任何官员都无法推翻之规则的资产。而零知识证明——正是 Psy 这类协议所构建之上的前沿，它在 Goldilocks 域上运用 Plonky2、以 Poseidon 哈希——让你能证明一个陈述为真，却不泄露其余任何信息，从而在透明的账本上，重新交还隐私。这究竟会成为一个更自由经济的轨道，还是一座新的赌场，尚无定论。但那个深层的动作是真实的：信任，曾经是由机构出售的服务，正在成为数学的一种性质。",
    },
  },
  {
    num: "08", id: "power",
    title: { en: "Power, Elites & Civilization", zh: "权力、精英与文明" },
    sub: { en: "Wealth becomes power, power defends wealth — and the loop concentrates", zh: "财富化为权力，权力守护财富——而这循环，不断集中" },
    body: {
      en: "Wealth and power are two faces of the same coin. Accumulated wealth buys influence — armies, lawmakers, media, the rules of the game itself — and that influence is then used to defend and grow the wealth. Left alone, this feedback loop concentrates: capital earns more than labor, the rich compound while the poor consume, and a small elite ends up holding a large share of the whole. History shows different elites riding different bases of wealth — merchant republics on trade, landed aristocracies on soil, industrialists on coal and steel, financiers on capital markets, and now a tech class on data and networks. Sometimes concentration is broken by war, plague, revolution, or deliberate redistribution; mostly it grinds upward. The open question that haunts every civilization is whether extreme concentration is a law of complex economies or a policy choice — and whether a society that lets the loop run unchecked eventually loses the broad base of demand, trust, and legitimacy it needs to survive.",
      zh: "财富与权力，是同一枚硬币的两面。积累起来的财富购买影响力——军队、立法者、媒体，乃至游戏规则本身——而这影响力，又被用来守护并增长那财富。若放任不管，这条反馈回路便会集中：资本赚得比劳动多，富者利滚利，贫者只能消费，最终一小撮精英持有了整体中很大的一份。历史展示了不同的精英，骑乘着不同的财富之基——商业共和国骑乘贸易，土地贵族骑乘土壤，工业家骑乘煤与钢，金融家骑乘资本市场，而如今的科技阶层，骑乘数据与网络。有时，集中会被战争、瘟疫、革命或刻意的再分配所打破；但大多数时候，它只是缓缓向上碾压。萦绕在每一个文明之上的悬而未决之问是：极端的集中，究竟是复杂经济的一条法则，还是一种政策选择——以及，一个放任这循环不受约束地运行的社会，是否终将失去它赖以存活的、那宽广的需求、信任与正当性之基。",
    },
  },
  {
    num: "09", id: "future",
    title: { en: "AI, Automation & Post-Labor Economies", zh: "AI、自动化与后劳动经济" },
    sub: { en: "What is wealth when machines produce most of it?", zh: "当机器生产了大部分财富，财富又是什么？" },
    body: {
      en: "For all of history, ordinary people's claim on wealth ran through their labor: you ate because you worked. Automation strains that link, and advanced AI may break it — if machines can do most cognitive and physical work more cheaply than humans, the market wage for human effort could fall below the cost of living. That would be a paradox of plenty: total wealth soaring while the traditional path to a share of it closes. Societies will have to choose new mechanisms to distribute the surplus — universal basic income, sovereign wealth funds that pay a citizen's dividend, broad ownership of the machines, public compute, or something not yet named. The same technology could produce either the most broadly abundant economy in history or the most concentrated, depending almost entirely on who owns the automation and how its gains are shared. The deep question shifts from 'how do we produce enough?' to 'who owns the machines, and what do humans do — and become — when production no longer needs us?'",
      zh: "纵观全部历史，普通人对财富的索取权，都经由他们的劳动：你之所以有饭吃，是因为你劳作。自动化绷紧了这条纽带，而先进的人工智能也许会扯断它——倘若机器能比人类更廉价地完成大部分认知与体力工作，那么人类劳动的市场工资，就可能跌至生活成本之下。这将是一个丰裕的悖论：总财富飙升，而通向分得一份的传统路径，却正在关闭。各个社会将不得不选择新的机制来分配盈余——全民基本收入、向每个公民支付红利的主权财富基金、对机器的广泛所有权、公共算力，或某种尚未被命名之物。同一种技术，既可能产生历史上最普遍丰裕的经济，也可能产生最集中的经济，而这几乎完全取决于：谁拥有那些自动化，以及它的收益如何被分享。那个深层的问题，于是从「我们如何生产得足够多？」转向「谁拥有机器，以及当生产不再需要我们时，人类做什么——又将成为什么？」",
    },
  },
  {
    num: "10", id: "unified",
    title: { en: "The Unified Wealth Model", zh: "统一的财富模型" },
    sub: { en: "One definition under economics, information, energy and trust", zh: "在经济、信息、能量与信任之下的一个定义" },
    body: {
      en: "Follow every thread to its end and they converge on a single idea. Wealth, beneath all its disguises, is the capacity to coordinate — to capture energy, encode information, link networks, apply intelligence, store trust, and organize all of it toward reshaping the world. Money is trust made liquid; capital is coordination made durable; technology is leverage made repeatable; a market is a distributed computer for allocating effort. Seen this way, the forager band, the agrarian empire, the industrial nation, and a future planetary intelligence are the same engine running at different powers — and 'progress' is measurable as how much of each ingredient a society has learned to command. Wealth is not currency, and not even goods. It is organized energy, scalable trust, controlled information, technological leverage, and coordinated intelligence — civilization's accumulated, transferable ability to reorganize reality. The richer a civilization, the more of reality it can rearrange to its will.",
      zh: "把每一条线索追到尽头，它们都汇聚于同一个念头。财富，在它一切伪装之下，是协调的能力——捕获能量、编码信息、连接网络、施加智能、储存信任，并将这一切组织起来，朝着重塑世界的方向。货币是被液化的信任；资本是被持久化的协调；技术是被可重复化的杠杆；而市场，是一台用以分配努力的分布式计算机。如此看来，采集部落、农业帝国、工业国家，与一个未来的行星智能，是同一台引擎在不同功率下运行——而「进步」，可被测量为：一个社会，已经学会调遣了多少每一种成分。财富不是货币，甚至不是货物。它是被组织的能量、可扩展的信任、被掌控的信息、技术的杠杆，与被协调的智能——是文明所积累、可转移的、重新组织现实的能力。一个文明越富有，它便能将现实中越多的部分，重排为它的意志。",
    },
  },
];

/* ============================================================
   SECTION 1 — ORIGIN OF WEALTH : the surplus ladder
   ============================================================ */
export type WealthEpoch = { key: string; era: Bi; name: Bi; gain: Bi; accent: string };
export const WEALTH_EPOCHS: WealthEpoch[] = [
  { key: "gift", era: { en: "Deep prehistory", zh: "远古" }, name: { en: "Gift & reciprocity", zh: "馈赠与互惠" }, gain: { en: "Before money, wealth was social: stored favors, obligations, and standing within the band. To give was to gain power.", zh: "在货币之前，财富是社会性的：储存的人情、义务，与在部落中的地位。给予，即是获得权力。" }, accent: "#989080" },
  { key: "surplus", era: { en: "~10,000 BCE", zh: "约公元前一万年" }, name: { en: "Surplus & storage", zh: "盈余与储存" }, gain: { en: "Agriculture produces more than is eaten. The granary is the first capital — wealth that survives the winter and the harvest.", zh: "农业生产出超过所食之物。谷仓，是最早的资本——能熬过寒冬与歉收的财富。" }, accent: "#bf8f30" },
  { key: "spec", era: { en: "Early towns", zh: "早期城镇" }, name: { en: "Specialization & barter", zh: "分工与以物易物" }, gain: { en: "When one feeds many, others can specialize. Surplus is traded for skill, and the division of labor begins to multiply output.", zh: "当一人能养活多人，余者便可专精。盈余换取技艺，分工开始成倍放大产出。" }, accent: "#e2ad44" },
  { key: "money", era: { en: "~3000 BCE →", zh: "约公元前3000年 →" }, name: { en: "Money & markets", zh: "货币与市场" }, gain: { en: "A common unit of account turns barter into trade at scale. Debts can be recorded, prices compared, and strangers transact.", zh: "一个共同的记账单位，把以物易物变为规模化的贸易。债务可被记录，价格可被比较，陌生人得以交易。" }, accent: "#f2c863" },
  { key: "credit", era: { en: "Antiquity → Renaissance", zh: "上古至文艺复兴" }, name: { en: "Credit & banking", zh: "信贷与银行" }, gain: { en: "Lending puts idle surplus to work. Banks pool savings, finance ventures, and let wealth grow by compounding rather than hoarding.", zh: "借贷让闲置的盈余动起来。银行汇聚储蓄、为冒险融资，让财富靠复利而非囤积来增长。" }, accent: "#25c08a" },
  { key: "industrial", era: { en: "1760s →", zh: "1760年代 →" }, name: { en: "Industrial capital", zh: "工业资本" }, gain: { en: "Machines and fossil energy multiply each worker's output many times over. Wealth is now made in factories, at unprecedented scale.", zh: "机器与化石能量，把每个工人的产出放大许多倍。财富如今在工厂中被制造，规模前所未有。" }, accent: "#57dca9" },
  { key: "financial", era: { en: "1900s →", zh: "1900年代 →" }, name: { en: "Financial capital", zh: "金融资本" }, gain: { en: "Stocks, bonds and derivatives let claims on future production be traded today. Capital markets allocate the surplus of the whole world.", zh: "股票、债券与衍生品，让对未来生产的索取权得以今日交易。资本市场分配着整个世界的盈余。" }, accent: "#2cc1e6" },
  { key: "info", era: { en: "1990s →", zh: "1990年代 →" }, name: { en: "Information & network capital", zh: "信息与网络资本" }, gain: { en: "Software, data and platforms scale at near-zero marginal cost. The most valuable assets become weightless, and copyable a billion times.", zh: "软件、数据与平台，以近乎零的边际成本扩展。最有价值的资产变得无重量，且可被复制十亿次。" }, accent: "#5fd6f2" },
  { key: "prog", era: { en: "Now →", zh: "当下 →" }, name: { en: "Programmable & intelligence capital", zh: "可编程与智能资本" }, gain: { en: "Money becomes code; trust becomes math; trained models become engines of production. Wealth begins to think for itself.", zh: "货币化为代码；信任化为数学；训练好的模型成为生产的引擎。财富，开始自行思考。" }, accent: "#ffe2a0" },
];

/* ============================================================
   SECTION 2 — MONEY : forms of money + sources of value
   each form scored 0-100 across the six value-sources
   ============================================================ */
export type ValueSource = { key: "intrinsic" | "scarcity" | "trust" | "consensus" | "state" | "network"; name: Bi; gloss: Bi; accent: string };
export const VALUE_SOURCES: ValueSource[] = [
  { key: "intrinsic", name: { en: "Intrinsic use", zh: "内在用途" }, gloss: { en: "Value from being useful in itself — edible, wearable, conductive.", zh: "源于自身有用——可食、可穿、可导电。" }, accent: "#bf8f30" },
  { key: "scarcity", name: { en: "Scarcity", zh: "稀缺性" }, gloss: { en: "Hard to find or to make more of — supply that cannot easily expand.", zh: "难以寻得或增产——供给无法轻易扩张。" }, accent: "#e2ad44" },
  { key: "trust", name: { en: "Trust", zh: "信任" }, gloss: { en: "Confidence that others will accept it tomorrow as they did today.", zh: "相信他人明日仍会如今日般接受它。" }, accent: "#25c08a" },
  { key: "consensus", name: { en: "Consensus", zh: "共识" }, gloss: { en: "A shared agreement — social or algorithmic — on the single ledger.", zh: "对那唯一账本的共享约定——无论社会的还是算法的。" }, accent: "#57dca9" },
  { key: "state", name: { en: "State power", zh: "国家权力" }, gloss: { en: "Backed by law: legal tender, and the thing taxes must be paid in.", zh: "由法律背书：法定货币，以及纳税必须用之物。" }, accent: "#2cc1e6" },
  { key: "network", name: { en: "Network effect", zh: "网络效应" }, gloss: { en: "More valuable the more people already use it — liquidity begets liquidity.", zh: "用的人越多，它越有价值——流动性催生流动性。" }, accent: "#5fd6f2" },
];

export type MoneyForm = {
  key: string; name: Bi; era: Bi; gloss: Bi; accent: string;
  scores: { intrinsic: number; scarcity: number; trust: number; consensus: number; state: number; network: number };
};
export const MONEY_FORMS: MoneyForm[] = [
  { key: "shell", name: { en: "Shells & beads", zh: "贝币与珠饰" }, era: { en: "Prehistory", zh: "史前" }, gloss: { en: "Cowries and wampum: hard to forge, easy to carry, valued by long custom across continents.", zh: "海贝与贝珠：难以伪造、易于携带，被跨大陆的久远习俗赋予价值。" }, accent: "#bf8f30", scores: { intrinsic: 25, scarcity: 60, trust: 55, consensus: 50, state: 10, network: 45 } },
  { key: "cattle", name: { en: "Cattle & grain", zh: "牲畜与谷物" }, era: { en: "~9000 BCE", zh: "约公元前9000年" }, gloss: { en: "Commodity money you can eat. Real wealth, but it dies, spoils, and cannot make change.", zh: "可以吃的商品货币。真实的财富，却会死亡、腐坏，且无法找零。" }, accent: "#c9962f", scores: { intrinsic: 95, scarcity: 40, trust: 50, consensus: 45, state: 15, network: 35 } },
  { key: "bronze", name: { en: "Bronze coin", zh: "青铜钱" }, era: { en: "~1000 BCE", zh: "约公元前1000年" }, gloss: { en: "China's round coin with a square hole: standardized, state-cast, strung by the thousand.", zh: "中国外圆内方的钱：标准化、由国家铸造、以千枚成串。" }, accent: "#d4a23a", scores: { intrinsic: 35, scarcity: 45, trust: 60, consensus: 60, state: 70, network: 55 } },
  { key: "gold", name: { en: "Gold & silver", zh: "金与银" }, era: { en: "~600 BCE →", zh: "约公元前600年 →" }, gloss: { en: "The metal everyone trusts. Scarce, durable, divisible — money that needs no government.", zh: "人人信任的金属。稀缺、耐久、可分割——一种不需要政府的货币。" }, accent: "#e2ad44", scores: { intrinsic: 55, scarcity: 88, trust: 90, consensus: 85, state: 40, network: 80 } },
  { key: "paper", name: { en: "Paper notes", zh: "纸币" }, era: { en: "~700 CE →", zh: "约公元700年 →" }, gloss: { en: "First in Tang China: a claim to metal you could carry. Light, but only as good as the issuer's word.", zh: "最早出现于唐代中国：一张可携带的、对金属的索取权。轻便，却只与发行者的信用一样可靠。" }, accent: "#f2c863", scores: { intrinsic: 5, scarcity: 50, trust: 70, consensus: 65, state: 75, network: 70 } },
  { key: "fiat", name: { en: "Central-bank fiat", zh: "央行法币" }, era: { en: "1971 →", zh: "1971年 →" }, gloss: { en: "Backed by nothing but the state and its taxes. Elastic, powerful, and quietly inflationary.", zh: "除了国家及其税收，再无任何背书。富有弹性、强大，且悄然通胀。" }, accent: "#5fd6f2", scores: { intrinsic: 2, scarcity: 30, trust: 75, consensus: 70, state: 98, network: 92 } },
  { key: "bank", name: { en: "Bank & digital money", zh: "银行与数字货币" }, era: { en: "Late 20th c.", zh: "二十世纪末" }, gloss: { en: "Most money today is just numbers in databases, created when banks lend. You almost never touch it.", zh: "今天的大部分货币，不过是数据库里的数字，在银行放贷时被创造。你几乎从不触碰它。" }, accent: "#2cc1e6", scores: { intrinsic: 1, scarcity: 25, trust: 78, consensus: 72, state: 90, network: 96 } },
  { key: "crypto", name: { en: "Cryptocurrency", zh: "加密货币" }, era: { en: "2009 →", zh: "2009年 →" }, gloss: { en: "Scarcity and consensus by code, not decree. No issuer, no clerk — value held by a network's agreement.", zh: "稀缺与共识由代码、而非政令保证。没有发行者，没有记账员——价值由一个网络的共识所持有。" }, accent: "#93efc9", scores: { intrinsic: 8, scarcity: 92, trust: 55, consensus: 95, state: 12, network: 60 } },
];

/* ============================================================
   SECTION 3 — ECONOMIC SYSTEMS : six systems × six axes
   ============================================================ */
export type EconAxis = { key: "incentive" | "innovation" | "equality" | "efficiency" | "coordination" | "resilience"; name: Bi };
export const ECON_AXES: EconAxis[] = [
  { key: "incentive", name: { en: "Individual incentive", zh: "个体激励" } },
  { key: "innovation", name: { en: "Innovation rate", zh: "创新速率" } },
  { key: "equality", name: { en: "Equality of outcome", zh: "结果平等" } },
  { key: "efficiency", name: { en: "Allocative efficiency", zh: "配置效率" } },
  { key: "coordination", name: { en: "Central coordination", zh: "中央协调" } },
  { key: "resilience", name: { en: "Crisis resilience", zh: "抗危机性" } },
];

export type EconSystem = {
  key: string; name: Bi; tag: Bi; gloss: Bi; accent: string;
  scores: { incentive: number; innovation: number; equality: number; efficiency: number; coordination: number; resilience: number };
};
export const ECON_SYSTEMS: EconSystem[] = [
  { key: "capitalism", name: { en: "Free-market capitalism", zh: "自由市场资本主义" }, tag: { en: "prices + private ownership", zh: "价格 + 私有产权" }, gloss: { en: "Decentralized prices aggregate dispersed knowledge and reward whoever serves demand — at the cost of inequality and boom-bust.", zh: "去中心化的价格汇聚分散的知识，奖赏服务需求者——其代价是不平等与繁荣—萧条循环。" }, accent: "#e2ad44", scores: { incentive: 92, innovation: 88, equality: 30, efficiency: 82, coordination: 25, resilience: 55 } },
  { key: "socialism", name: { en: "Planned socialism", zh: "计划社会主义" }, tag: { en: "collective ownership + planning", zh: "公有制 + 计划" }, gloss: { en: "Collective ownership aims at shared provision and equality, but a central planner struggles with the knowledge prices supply for free.", zh: "公有制瞄准共同供给与平等，但中央计划者，难以掌握价格免费提供的那些知识。" }, accent: "#ef5a72", scores: { incentive: 35, innovation: 40, equality: 85, efficiency: 45, coordination: 92, resilience: 50 } },
  { key: "statecap", name: { en: "State capitalism", zh: "国家资本主义" }, tag: { en: "markets steered by the state", zh: "由国家驾驭的市场" }, gloss: { en: "Markets and private firms operate, but the state owns commanding heights and directs capital toward strategic goals.", zh: "市场与私企照常运作，但国家掌握制高点，并将资本导向战略目标。" }, accent: "#f2c863", scores: { incentive: 70, innovation: 65, equality: 55, efficiency: 68, coordination: 85, resilience: 72 } },
  { key: "marketsoc", name: { en: "Market socialism", zh: "市场社会主义" }, tag: { en: "markets + social ownership", zh: "市场 + 社会所有制" }, gloss: { en: "Firms compete on a market, but are owned by workers, communities or the public — profit motive without private capital.", zh: "企业在市场上竞争，但归工人、社区或公众所有——保留利润动机，却无私人资本。" }, accent: "#57dca9", scores: { incentive: 62, innovation: 60, equality: 75, efficiency: 65, coordination: 60, resilience: 65 } },
  { key: "socialdem", name: { en: "Social democracy", zh: "社会民主" }, tag: { en: "capitalism + strong welfare", zh: "资本主义 + 强福利" }, gloss: { en: "Private markets generate the surplus; heavy taxation and a welfare state redistribute it broadly. The dominant hybrid of the rich world.", zh: "私人市场创造盈余；高税收与福利国家将其广泛再分配。这是富裕世界占主导的混合形态。" }, accent: "#25c08a", scores: { incentive: 75, innovation: 72, equality: 78, efficiency: 74, coordination: 62, resilience: 80 } },
  { key: "decentralized", name: { en: "Decentralized / crypto economy", zh: "去中心化 / 加密经济" }, tag: { en: "rules by code, not officials", zh: "由代码而非官员定规" }, gloss: { en: "Coordination via open protocols, programmable money and token incentives — minimal central authority, maximal composability.", zh: "经由开放协议、可编程货币与代币激励来协调——中央权威最小化，可组合性最大化。" }, accent: "#2cc1e6", scores: { incentive: 85, innovation: 80, equality: 45, efficiency: 60, coordination: 35, resilience: 48 } },
];

/* ============================================================
   SECTION 4 — ENERGY & LABOR : production eras
   energy commanded per person vs output per person (index)
   ============================================================ */
export type ProdEra = { key: string; name: Bi; era: Bi; watts: number; output: number; gloss: Bi; accent: string };
// watts = average power (in watts) a single person commands beyond their own body
// output = real output per person, indexed to forager = 1
export const PROD_ERAS: ProdEra[] = [
  { key: "forager", name: { en: "Foragers", zh: "采集者" }, era: { en: "−300,000 yr", zh: "前30万年" }, watts: 250, output: 1, gloss: { en: "Muscle and fire only. Output is whatever two hands can gather and hunt in a day.", zh: "只有肌肉与火。产出，是两只手一天所能采集与捕获之物。" }, accent: "#989080" },
  { key: "agrarian", name: { en: "Agrarian", zh: "农业" }, era: { en: "−10,000 yr", zh: "前一万年" }, watts: 700, output: 3, gloss: { en: "Domesticated plants, animals, water and wind add to muscle. Surplus feeds cities, but most still farm.", zh: "驯化的作物、牲畜、水力与风力，加诸肌肉之上。盈余养活城市，但多数人仍务农。" }, accent: "#bf8f30" },
  { key: "early-industrial", name: { en: "Early industrial", zh: "早期工业" }, era: { en: "1800s", zh: "1800年代" }, watts: 3000, output: 12, gloss: { en: "Coal and steam. One engine does the work of hundreds of horses; output per worker leaps.", zh: "煤与蒸汽。一台引擎做着数百匹马的工；人均产出陡然跃升。" }, accent: "#e2ad44" },
  { key: "electric", name: { en: "Electric age", zh: "电力时代" }, era: { en: "1950s", zh: "1950年代" }, watts: 10000, output: 40, gloss: { en: "Oil, the grid and the assembly line. A citizen commands the energy of dozens of invisible servants.", zh: "石油、电网与流水线。一个公民调遣着数十个无形仆从的能量。" }, accent: "#f2c863" },
  { key: "digital", name: { en: "Digital", zh: "数字" }, era: { en: "2000s", zh: "2000年代" }, watts: 14000, output: 90, gloss: { en: "Computation multiplies cognitive output the way engines multiplied physical output. Value goes weightless.", zh: "计算之于认知产出，正如引擎之于物理产出。价值变得无重量。" }, accent: "#2cc1e6" },
  { key: "ai", name: { en: "AI / robotic", zh: "AI / 机器人" }, era: { en: "Now →", zh: "当下 →" }, watts: 30000, output: 300, gloss: { en: "Machines that think and act. Output per human could rise without limit — or detach from human labor entirely.", zh: "会思考、能行动的机器。人均产出可能无限上升——或彻底与人类劳动脱钩。" }, accent: "#93efc9" },
];

/* ============================================================
   SECTION 5 — TRADE NETWORK MAP
   nodes positioned on a stylized world map (x,y in 0..100)
   each node tagged with the earliest era it became a hub
   routes connect nodes; each route tagged by era
   ============================================================ */
export type TradeEra = { key: string; name: Bi; gloss: Bi; accent: string };
export const TRADE_ERAS: TradeEra[] = [
  { key: "silk", name: { en: "Silk Road", zh: "丝绸之路" }, gloss: { en: "Overland caravans linking China, Persia and Rome. Silk, spice, paper, ideas — taxed at every oasis.", zh: "连接中国、波斯与罗马的陆上驼队。丝绸、香料、纸张、思想——在每一座绿洲被征税。" }, accent: "#e2ad44" },
  { key: "maritime", name: { en: "Maritime spice", zh: "海上香料" }, gloss: { en: "Indian Ocean and South China Sea routes. Monsoon-driven trade in spice, porcelain and treasure fleets.", zh: "印度洋与南海航线。由季风驱动的香料、瓷器与宝船贸易。" }, accent: "#f2c863" },
  { key: "colonial", name: { en: "Colonial / Atlantic", zh: "殖民 / 大西洋" }, gloss: { en: "European empires wire the globe: silver from the Americas, the joint-stock company, and a darker traffic.", zh: "欧洲帝国把全球连成一网：美洲的白银、股份公司，以及一桩更黑暗的贩运。" }, accent: "#25c08a" },
  { key: "industrial", name: { en: "Industrial / container", zh: "工业 / 集装箱" }, gloss: { en: "Railroads, steamships and the shipping container collapse distance. Global supply chains are born.", zh: "铁路、轮船与集装箱，让距离塌缩。全球供应链由此诞生。" }, accent: "#2cc1e6" },
  { key: "digital", name: { en: "Digital / platform", zh: "数字 / 平台" }, gloss: { en: "Fiber-optic cables and platforms move value at light-speed. The hub is now a server, the toll a take-rate.", zh: "光缆与平台以光速搬运价值。枢纽如今是一台服务器，过路费则是一个抽成率。" }, accent: "#5fd6f2" },
];

export type TradeNode = { id: string; name: Bi; x: number; y: number; era: string; accent: string };
export const TRADE_NODES: TradeNode[] = [
  { id: "changan", name: { en: "Chang'an", zh: "长安" }, x: 78, y: 40, era: "silk", accent: "#e2ad44" },
  { id: "samarkand", name: { en: "Samarkand", zh: "撒马尔罕" }, x: 64, y: 39, era: "silk", accent: "#e2ad44" },
  { id: "baghdad", name: { en: "Baghdad", zh: "巴格达" }, x: 56, y: 42, era: "silk", accent: "#e2ad44" },
  { id: "constantinople", name: { en: "Constantinople", zh: "君士坦丁堡" }, x: 52, y: 38, era: "silk", accent: "#e2ad44" },
  { id: "alexandria", name: { en: "Alexandria", zh: "亚历山大" }, x: 52, y: 46, era: "silk", accent: "#e2ad44" },
  { id: "canton", name: { en: "Guangzhou", zh: "广州" }, x: 80, y: 48, era: "maritime", accent: "#f2c863" },
  { id: "malacca", name: { en: "Malacca", zh: "马六甲" }, x: 76, y: 58, era: "maritime", accent: "#f2c863" },
  { id: "calicut", name: { en: "Calicut", zh: "卡利卡特" }, x: 66, y: 52, era: "maritime", accent: "#f2c863" },
  { id: "venice", name: { en: "Venice", zh: "威尼斯" }, x: 48, y: 35, era: "maritime", accent: "#f2c863" },
  { id: "lisbon", name: { en: "Lisbon", zh: "里斯本" }, x: 42, y: 39, era: "colonial", accent: "#25c08a" },
  { id: "amsterdam", name: { en: "Amsterdam", zh: "阿姆斯特丹" }, x: 46, y: 31, era: "colonial", accent: "#25c08a" },
  { id: "potosi", name: { en: "Potosí", zh: "波托西" }, x: 26, y: 66, era: "colonial", accent: "#25c08a" },
  { id: "london", name: { en: "London", zh: "伦敦" }, x: 44, y: 30, era: "industrial", accent: "#2cc1e6" },
  { id: "newyork", name: { en: "New York", zh: "纽约" }, x: 24, y: 38, era: "industrial", accent: "#2cc1e6" },
  { id: "shanghai", name: { en: "Shanghai", zh: "上海" }, x: 82, y: 43, era: "industrial", accent: "#2cc1e6" },
  { id: "singapore", name: { en: "Singapore", zh: "新加坡" }, x: 76, y: 60, era: "industrial", accent: "#2cc1e6" },
  { id: "svalley", name: { en: "Silicon Valley", zh: "硅谷" }, x: 16, y: 40, era: "digital", accent: "#5fd6f2" },
  { id: "shenzhen", name: { en: "Shenzhen", zh: "深圳" }, x: 80, y: 47, era: "digital", accent: "#5fd6f2" },
  { id: "dubai", name: { en: "Dubai", zh: "迪拜" }, x: 59, y: 47, era: "digital", accent: "#5fd6f2" },
];

export type TradeRoute = { from: string; to: string; era: string };
export const TRADE_ROUTES: TradeRoute[] = [
  { from: "changan", to: "samarkand", era: "silk" },
  { from: "samarkand", to: "baghdad", era: "silk" },
  { from: "baghdad", to: "constantinople", era: "silk" },
  { from: "baghdad", to: "alexandria", era: "silk" },
  { from: "constantinople", to: "venice", era: "silk" },
  { from: "canton", to: "malacca", era: "maritime" },
  { from: "malacca", to: "calicut", era: "maritime" },
  { from: "calicut", to: "alexandria", era: "maritime" },
  { from: "alexandria", to: "venice", era: "maritime" },
  { from: "lisbon", to: "calicut", era: "colonial" },
  { from: "lisbon", to: "potosi", era: "colonial" },
  { from: "amsterdam", to: "lisbon", era: "colonial" },
  { from: "amsterdam", to: "malacca", era: "colonial" },
  { from: "london", to: "newyork", era: "industrial" },
  { from: "london", to: "shanghai", era: "industrial" },
  { from: "newyork", to: "shanghai", era: "industrial" },
  { from: "shanghai", to: "singapore", era: "industrial" },
  { from: "singapore", to: "london", era: "industrial" },
  { from: "svalley", to: "shenzhen", era: "digital" },
  { from: "svalley", to: "newyork", era: "digital" },
  { from: "shenzhen", to: "singapore", era: "digital" },
  { from: "dubai", to: "shenzhen", era: "digital" },
  { from: "dubai", to: "london", era: "digital" },
];

/* ============================================================
   SECTION 6 — INFORMATION CAPITAL
   asset-shift: share of S&P 500 market value in intangibles
   ============================================================ */
export type AssetPoint = { year: number; intangible: number }; // intangible % of corporate value
export const ASSET_SHIFT: AssetPoint[] = [
  { year: 1975, intangible: 17 },
  { year: 1985, intangible: 32 },
  { year: 1995, intangible: 68 },
  { year: 2005, intangible: 80 },
  { year: 2015, intangible: 84 },
  { year: 2020, intangible: 90 },
];

export type InfoAsset = { name: Bi; gloss: Bi; accent: string };
export const INFO_ASSETS: InfoAsset[] = [
  { name: { en: "Software", zh: "软件" }, gloss: { en: "Logic that runs the world, copied at zero marginal cost.", zh: "运行世界的逻辑，以零边际成本被复制。" }, accent: "#e2ad44" },
  { name: { en: "Patents & IP", zh: "专利与知识产权" }, gloss: { en: "Legal monopolies on ideas — scarcity manufactured by law.", zh: "对思想的法定垄断——由法律制造出的稀缺。" }, accent: "#f2c863" },
  { name: { en: "Data", zh: "数据" }, gloss: { en: "The exhaust of every click, refined into the new oil.", zh: "每一次点击的尾气，被提炼为新的石油。" }, accent: "#25c08a" },
  { name: { en: "Algorithms & models", zh: "算法与模型" }, gloss: { en: "Trained intelligence that produces value while you sleep.", zh: "训练好的智能，在你沉睡时仍创造价值。" }, accent: "#57dca9" },
  { name: { en: "Brand", zh: "品牌" }, gloss: { en: "Trust compressed into a symbol; a premium charged for belief.", zh: "被压缩进一个符号的信任；为信念收取的溢价。" }, accent: "#2cc1e6" },
  { name: { en: "Network", zh: "网络" }, gloss: { en: "The users themselves — value that grows with every new node.", zh: "用户本身——随每一个新节点而增长的价值。" }, accent: "#5fd6f2" },
  { name: { en: "Attention", zh: "注意力" }, gloss: { en: "The one truly scarce resource left; harvested, packaged, sold.", zh: "如今仅剩的真正稀缺资源；被收割、被打包、被出售。" }, accent: "#ffe2a0" },
];

/* ============================================================
   SECTION 7 — TRUST MODELS + crypto primitives
   ============================================================ */
export type TrustModel = { key: string; name: Bi; mech: Bi; gloss: Bi; trustless: number; accent: string };
// trustless = 0 (must trust a person/institution) → 100 (trust only math/network)
export const TRUST_MODELS: TrustModel[] = [
  { key: "handshake", name: { en: "Handshake", zh: "握手" }, mech: { en: "personal reputation", zh: "个人声誉" }, gloss: { en: "I trust you because I know you, or know someone who does. Doesn't scale past the village.", zh: "我信任你，因为我认识你，或认识认识你的人。无法扩展到村庄之外。" }, trustless: 10, accent: "#989080" },
  { key: "ledger", name: { en: "Ledger & clerk", zh: "账本与记账员" }, mech: { en: "written record", zh: "书面记录" }, gloss: { en: "A trusted scribe keeps the book. Trade scales — as long as the clerk is honest.", zh: "一位可信的书记保管账册。贸易得以扩展——只要那记账员诚实。" }, trustless: 25, accent: "#bf8f30" },
  { key: "bank", name: { en: "Bank", zh: "银行" }, mech: { en: "institutional custody", zh: "机构托管" }, gloss: { en: "An institution holds the wealth and the record. You trust its solvency and the law behind it.", zh: "一个机构同时持有财富与记录。你信任它的偿付能力，以及它背后的法律。" }, trustless: 40, accent: "#e2ad44" },
  { key: "centralbank", name: { en: "Central bank", zh: "中央银行" }, mech: { en: "sovereign guarantee", zh: "主权担保" }, gloss: { en: "The state stands behind the whole system. Trust is national — and only as sound as the currency.", zh: "国家站在整个系统背后。信任是国家级的——且只与那货币一样稳健。" }, trustless: 50, accent: "#f2c863" },
  { key: "pow", name: { en: "Proof-of-work chain", zh: "工作量证明链" }, mech: { en: "energy + consensus", zh: "能量 + 共识" }, gloss: { en: "Strangers agree on one history because rewriting it would cost more energy than it's worth.", zh: "陌生人就唯一的一段历史达成一致，因为改写它所耗的能量，将超过其所值。" }, trustless: 85, accent: "#25c08a" },
  { key: "pos", name: { en: "Proof-of-stake chain", zh: "权益证明链" }, mech: { en: "staked capital", zh: "质押的资本" }, gloss: { en: "Validators bond capital that is destroyed if they cheat. Consensus secured by skin in the game.", zh: "验证者抵押资本，作弊即被销毁。共识由「利益攸关」来守护。" }, trustless: 88, accent: "#2cc1e6" },
  { key: "zk", name: { en: "Zero-knowledge proof", zh: "零知识证明" }, mech: { en: "verifiable math", zh: "可验证的数学" }, gloss: { en: "Prove a statement true while revealing nothing else. Privacy and verification, at once — the basis of protocols like Psy.", zh: "证明一个陈述为真，却不泄露其余任何东西。隐私与验证，二者兼得——Psy 这类协议的基础。" }, trustless: 96, accent: "#93efc9" },
];

export type CryptoPrimitive = { sym: string; name: Bi; gloss: Bi; accent: string };
export const CRYPTO_PRIMITIVES: CryptoPrimitive[] = [
  { sym: "#", name: { en: "Hash", zh: "哈希" }, gloss: { en: "A one-way fingerprint. Change one bit and the whole fingerprint changes — tampering becomes visible.", zh: "一枚单向指纹。改动一个比特，整枚指纹便改变——篡改由此可见。" }, accent: "#e2ad44" },
  { sym: "✎", name: { en: "Signature", zh: "签名" }, gloss: { en: "Proof that the holder of a private key, and only they, authorized this. Ownership without a notary.", zh: "证明唯有某私钥的持有者授权了此事。无需公证人的所有权。" }, accent: "#f2c863" },
  { sym: "⊟", name: { en: "Merkle tree", zh: "默克尔树" }, gloss: { en: "Hashes of hashes — letting you verify one record against millions without seeing them all.", zh: "哈希之哈希——让你能以唯一的一条记录，去对照数百万条，而无需看见全部。" }, accent: "#25c08a" },
  { sym: "◈", name: { en: "Consensus", zh: "共识" }, gloss: { en: "The rule by which a leaderless network agrees on one shared history of who owns what.", zh: "一个无领袖的网络，借以就「谁拥有什么」这唯一历史达成一致的规则。" }, accent: "#2cc1e6" },
  { sym: "ƒ", name: { en: "Smart contract", zh: "智能合约" }, gloss: { en: "Code that holds and moves value by its own rules — agreements no official can override.", zh: "依自身规则持有并转移价值的代码——任何官员都无法推翻的约定。" }, accent: "#5fd6f2" },
  { sym: "∅", name: { en: "ZK proof", zh: "零知识证明" }, gloss: { en: "Verify the truth of a claim while hiding everything behind it. Trust minimized to mathematics.", zh: "验证一个主张为真，同时隐藏其背后的一切。信任，被最小化为数学。" }, accent: "#93efc9" },
];

/* ============================================================
   SECTION 8 — POWER : wealth distributions (Lorenz) + elites
   shares = [bottom 50%, next 40%, top 10% excl. top1, top 1%]  → sum 100
   ============================================================ */
export type WealthDist = { key: string; name: Bi; era: Bi; gini: number; shares: [number, number, number, number]; gloss: Bi; accent: string };
export const WEALTH_DISTS: WealthDist[] = [
  { key: "band", name: { en: "Forager band", zh: "采集部落" }, era: { en: "Prehistory", zh: "史前" }, gini: 0.25, shares: [33, 40, 19, 8], gloss: { en: "Little to store means little to concentrate. Sharing is enforced by survival and custom.", zh: "无物可储，便无物可集中。分享，由生存与习俗强制执行。" }, accent: "#25c08a" },
  { key: "agrarian", name: { en: "Agrarian empire", zh: "农业帝国" }, era: { en: "Antiquity", zh: "上古" }, gini: 0.55, shares: [12, 28, 30, 30], gloss: { en: "Land is wealth, and land is owned by a few. Peasants work; aristocrats and temples keep the surplus.", zh: "土地即财富，而土地为少数人所有。农民耕作；贵族与神庙留下盈余。" }, accent: "#bf8f30" },
  { key: "gilded", name: { en: "Gilded Age", zh: "镀金时代" }, era: { en: "~1910", zh: "约1910年" }, gini: 0.8, shares: [2, 13, 40, 45], gloss: { en: "Industrial fortunes peak. A sliver of magnates owns railroads, steel and oil — and most of everything.", zh: "工业巨富登顶。一小撮巨头拥有铁路、钢铁与石油——以及几乎其余的一切。" }, accent: "#ef5a72" },
  { key: "socialdem", name: { en: "Postwar social democracy", zh: "战后社会民主" }, era: { en: "~1970", zh: "约1970年" }, gini: 0.45, shares: [10, 38, 30, 22], gloss: { en: "War, tax and the welfare state compress wealth. The broadest middle class in history briefly appears.", zh: "战争、税收与福利国家压缩了财富。历史上最宽广的中产阶级，短暂地出现了。" }, accent: "#57dca9" },
  { key: "modern", name: { en: "Modern global", zh: "当代全球" }, era: { en: "Now", zh: "当下" }, gini: 0.7, shares: [3, 22, 30, 45], gloss: { en: "The loop runs upward again. Financial and tech capital concentrate; the top 1% nears half of all wealth.", zh: "循环再次向上运行。金融与科技资本重新集中；最富的 1% 逼近全部财富的一半。" }, accent: "#f2c863" },
];

export type EliteType = { name: Bi; basis: Bi; gloss: Bi; accent: string };
export const ELITE_TYPES: EliteType[] = [
  { name: { en: "Merchant republics", zh: "商业共和国" }, basis: { en: "trade routes", zh: "贸易航线" }, gloss: { en: "Venice, Genoa, the Dutch — power from controlling the flow of goods, not the land.", zh: "威尼斯、热那亚、荷兰——权力来自掌控货物的流动，而非土地。" }, accent: "#f2c863" },
  { name: { en: "Landed aristocracies", zh: "土地贵族" }, basis: { en: "soil & title", zh: "土壤与封号" }, gloss: { en: "Wealth as acreage and bloodline, defended by sword and inheritance law.", zh: "以田亩与血脉为财富，由刀剑与继承法守护。" }, accent: "#bf8f30" },
  { name: { en: "Industrial magnates", zh: "工业巨头" }, basis: { en: "coal, steel, rail", zh: "煤、钢、铁路" }, gloss: { en: "The robber barons — fortunes from owning the means of mass production.", zh: "强盗大亨——财富源于拥有大规模生产的手段。" }, accent: "#e2ad44" },
  { name: { en: "Financial empires", zh: "金融帝国" }, basis: { en: "capital markets", zh: "资本市场" }, gloss: { en: "Banks and funds that own claims on everyone else's production.", zh: "拥有对其余所有人生产之索取权的银行与基金。" }, accent: "#2cc1e6" },
  { name: { en: "Tech / data class", zh: "科技 / 数据阶层" }, basis: { en: "networks & models", zh: "网络与模型" }, gloss: { en: "Platforms and AI labs — power from owning the rails, the data, and the intelligence.", zh: "平台与 AI 实验室——权力源于拥有轨道、数据与智能。" }, accent: "#93efc9" },
];

/* ============================================================
   SECTION 9 — AI ECONOMY SIM levers + post-labor scenarios
   ============================================================ */
export type AILever = { key: "automation" | "ownership" | "redistribution" | "access"; name: Bi; lo: Bi; hi: Bi; gloss: Bi };
export const AI_LEVERS: AILever[] = [
  { key: "automation", name: { en: "Automation level", zh: "自动化程度" }, lo: { en: "human labor", zh: "人类劳动" }, hi: { en: "full automation", zh: "完全自动化" }, gloss: { en: "How much of all work — physical and cognitive — machines perform.", zh: "机器执行了全部工作（体力与认知）的多大比例。" } },
  { key: "ownership", name: { en: "Ownership concentration", zh: "所有权集中度" }, lo: { en: "broadly owned", zh: "广泛持有" }, hi: { en: "owned by few", zh: "少数持有" }, gloss: { en: "Who owns the machines — everyone, or a handful of firms?", zh: "谁拥有机器——所有人，还是少数几家公司？" } },
  { key: "redistribution", name: { en: "Redistribution", zh: "再分配" }, lo: { en: "none", zh: "无" }, hi: { en: "strong (UBI / dividend)", zh: "强（全民收入 / 红利）" }, gloss: { en: "How much of the machine surplus is shared with everyone.", zh: "机器盈余中，有多大一部分被分享给所有人。" } },
  { key: "access", name: { en: "Open access to compute", zh: "算力的开放获取" }, lo: { en: "closed", zh: "封闭" }, hi: { en: "open / public", zh: "开放 / 公共" }, gloss: { en: "Can anyone build with the intelligence, or only its owners?", zh: "是任何人都能用这智能去建造，还是只有它的所有者？" } },
];

export type PostLaborScenario = { key: string; name: Bi; gloss: Bi; accent: string };
export const POSTLABOR_SCENARIOS: PostLaborScenario[] = [
  { key: "abundance", name: { en: "Shared abundance", zh: "共享丰裕" }, gloss: { en: "High automation, broad ownership, strong dividend, open compute: the surplus lifts everyone. Post-scarcity for necessities.", zh: "高自动化、广泛所有权、强红利、开放算力：盈余托举所有人。生活必需品进入后稀缺。" }, accent: "#25c08a" },
  { key: "feudal", name: { en: "Techno-feudalism", zh: "技术封建主义" }, gloss: { en: "High automation, concentrated ownership, no redistribution: a tiny class owns the machines; everyone else is economically optional.", zh: "高自动化、集中所有权、无再分配：极小的阶层拥有机器；其余所有人，在经济上可有可无。" }, accent: "#ef5a72" },
  { key: "rentier", name: { en: "Universal rentier", zh: "全民食利" }, gloss: { en: "Citizens hold shares in the automation through a sovereign fund and live off the dividend. Ownership, not labor, feeds you.", zh: "公民经由主权基金持有自动化的股份，靠红利为生。养活你的，是所有权，而非劳动。" }, accent: "#2cc1e6" },
  { key: "hybrid", name: { en: "Human-meaning economy", zh: "人类意义经济" }, gloss: { en: "Machines make the goods; humans are paid for care, craft, status, story and presence — value that is human precisely because it is.", zh: "机器制造货物；人类则因关怀、手艺、地位、故事与在场而获得报酬——这种价值之所以属于人类，恰恰因为它是人类的。" }, accent: "#f2c863" },
];

/* ============================================================
   META-MODEL — Civilizational Wealth = sum of 7 capacities
   scored for three eras: agrarian / industrial / digital-AI frontier
   ============================================================ */
export type Capacity = { sym: string; name: Bi; gloss: Bi; pre: number; industrial: number; frontier: number };
export const CAPACITIES: Capacity[] = [
  { sym: "E", name: { en: "Energy control", zh: "能量控制" }, gloss: { en: "joules a society can capture, store and aim", zh: "一个社会能捕获、储存并瞄准的焦耳" }, pre: 15, industrial: 65, frontier: 95 },
  { sym: "I", name: { en: "Information density", zh: "信息密度" }, gloss: { en: "how much it can record, transmit and compute", zh: "它能记录、传输并计算多少" }, pre: 10, industrial: 45, frontier: 98 },
  { sym: "N", name: { en: "Network connectivity", zh: "网络连接" }, gloss: { en: "reach and bandwidth of its trade and links", zh: "它的贸易与连接的触及与带宽" }, pre: 20, industrial: 70, frontier: 96 },
  { sym: "Q", name: { en: "Productive intelligence", zh: "生产性智能" }, gloss: { en: "skill, knowledge and now machine cognition", zh: "技能、知识，如今还有机器认知" }, pre: 18, industrial: 55, frontier: 94 },
  { sym: "T", name: { en: "Trust infrastructure", zh: "信任基础设施" }, gloss: { en: "money, law, contracts, ledgers, reputation", zh: "货币、法律、合约、账本、声誉" }, pre: 25, industrial: 72, frontier: 90 },
  { sym: "C", name: { en: "Coordination capacity", zh: "协调能力" }, gloss: { en: "ability to organize many toward one end", zh: "把众人组织朝向同一目标的能力" }, pre: 30, industrial: 68, frontier: 88 },
  { sym: "L", name: { en: "Technological leverage", zh: "技术杠杆" }, gloss: { en: "how much each unit of effort is multiplied", zh: "每一单位努力被放大了多少" }, pre: 12, industrial: 60, frontier: 97 },
];

/* ============================================================
   RECURSIVE ENGINE — the same move at every scale of wealth
   ============================================================ */
export type RecursionLayer = { k: string; name: Bi; scale: Bi; move: Bi; color: string };
export const RECURSION_LAYERS: RecursionLayer[] = [
  { k: "favor", name: { en: "Favor", zh: "人情" }, scale: { en: "two people", zh: "两个人" }, move: { en: "a gift creates a remembered debt — the first stored claim on another's future effort.", zh: "一份馈赠造出一笔被记住的债——对他人未来努力的、最初的储存索取权。" }, color: "#989080" },
  { k: "barter", name: { en: "Barter", zh: "以物易物" }, scale: { en: "a market day", zh: "一个集市日" }, move: { en: "surplus is swapped for surplus; value is discovered by haggling, with no common unit yet.", zh: "盈余换盈余；价值在讨价还价中被发现，尚无共同单位。" }, color: "#bf8f30" },
  { k: "coin", name: { en: "Coin", zh: "钱币" }, scale: { en: "a city", zh: "一座城市" }, move: { en: "a standard unit turns every swap into priced trade; the surplus becomes liquid and storable.", zh: "一个标准单位把每次交换变为有价的贸易；盈余变得可流动、可储存。" }, color: "#e2ad44" },
  { k: "ledger", name: { en: "Ledger & bank", zh: "账本与银行" }, scale: { en: "a kingdom", zh: "一个王国" }, move: { en: "records let wealth be lent, pooled and compounded; idle surplus is put back to work as credit.", zh: "记录让财富得以借出、汇集、复利；闲置盈余作为信贷被重新投入工作。" }, color: "#f2c863" },
  { k: "market", name: { en: "Joint-stock market", zh: "股份市场" }, scale: { en: "a nation", zh: "一个国家" }, move: { en: "ownership is split into tradeable shares; strangers pool capital to fund ventures none could alone.", zh: "所有权被切分为可交易的股份；陌生人汇集资本，去资助谁都无法独力承担的事业。" }, color: "#25c08a" },
  { k: "industrial", name: { en: "Industrial capital", zh: "工业资本" }, scale: { en: "an economy", zh: "一个经济体" }, move: { en: "energy + machines multiply each worker's output; surplus is reinvested into ever-larger production.", zh: "能量 + 机器，成倍放大每个工人的产出；盈余被再投资，投入愈发庞大的生产。" }, color: "#57dca9" },
  { k: "financial", name: { en: "Financial system", zh: "金融系统" }, scale: { en: "the globe", zh: "全球" }, move: { en: "claims on future production are traded worldwide; capital flows to wherever it earns the most.", zh: "对未来生产的索取权在全球交易；资本流向它回报最高之处。" }, color: "#2cc1e6" },
  { k: "platform", name: { en: "Network / platform capital", zh: "网络 / 平台资本" }, scale: { en: "the internet", zh: "互联网" }, move: { en: "own the marketplace and the data; take a cut of every transaction; network effects compound to monopoly.", zh: "拥有那个市场与数据；从每笔交易中抽成；网络效应复利为垄断。" }, color: "#5fd6f2" },
  { k: "programmable", name: { en: "Programmable money", zh: "可编程货币" }, scale: { en: "open protocols", zh: "开放协议" }, move: { en: "trust becomes math; value moves and obeys rules with no clerk, no bank, no border.", zh: "信任化为数学；价值流动并遵守规则，无需记账员、银行或边界。" }, color: "#93efc9" },
  { k: "ai", name: { en: "AI / autonomous capital", zh: "AI / 自主资本" }, scale: { en: "machine economy", zh: "机器经济" }, move: { en: "capital that allocates, produces and reinvests itself; wealth begins to compound without a human in the loop.", zh: "能自行配置、生产、再投资的资本；财富开始在没有人类参与回路的情况下复利。" }, color: "#f2c863" },
  { k: "planetary", name: { en: "Planetary coordination", zh: "行星协调" }, scale: { en: "a civilization", zh: "一个文明" }, move: { en: "energy, information, trust and intelligence fused into one system that reorganizes reality at planetary scale.", zh: "能量、信息、信任与智能，熔合为一个在行星尺度上重组现实的系统。" }, color: "#ffe2a0" },
];

/* ============================================================
   SECTION 9 closing grid — future-economy cards
   ============================================================ */
export type Future = { name: Bi; horizon: Bi; desc: Bi; accent: string };
export const FUTURES: Future[] = [
  { name: { en: "Cheap-energy abundance", zh: "廉价能量的丰裕" }, horizon: { en: "near", zh: "近期" }, desc: { en: "If fusion or ultra-cheap solar arrives, the energy term in every fortune collapses, and material scarcity loosens worldwide.", zh: "倘若聚变或超廉价太阳能到来，每一笔财富中的能量项都将塌缩，全球的物质稀缺随之松动。" }, accent: "#e2ad44" },
  { name: { en: "Tokenized real-world assets", zh: "代币化的现实资产" }, horizon: { en: "near", zh: "近期" }, desc: { en: "Property, bonds and equity move onto programmable ledgers — fractional, global, and traded around the clock.", zh: "房产、债券与股权迁移到可编程账本上——可拆分、全球化、全天候交易。" }, accent: "#f2c863" },
  { name: { en: "Autonomous corporations", zh: "自主公司" }, horizon: { en: "mid", zh: "中期" }, desc: { en: "Firms run largely by AI and smart contracts — hiring, paying, deciding — with humans only at the edges.", zh: "主要由 AI 与智能合约运营的公司——招聘、支付、决策——人类只在边缘。" }, accent: "#25c08a" },
  { name: { en: "AI labor markets", zh: "AI 劳动市场" }, horizon: { en: "mid", zh: "中期" }, desc: { en: "Cognitive work is bought and sold by the token; an hour of expert thought becomes a metered utility.", zh: "认知工作按 token 买卖；一小时专家级的思考，成为一种计量的公共事业。" }, accent: "#57dca9" },
  { name: { en: "Citizen's dividend", zh: "公民红利" }, horizon: { en: "mid", zh: "中期" }, desc: { en: "Sovereign wealth funds or data dividends pay every citizen a share of the machine economy's output.", zh: "主权财富基金或数据红利，向每个公民支付机器经济产出中的一份。" }, accent: "#2cc1e6" },
  { name: { en: "Planetary coordination layer", zh: "行星协调层" }, horizon: { en: "far", zh: "远期" }, desc: { en: "Markets, AI and shared ledgers fuse into a real-time allocator of the whole world's energy, matter and effort.", zh: "市场、AI 与共享账本，熔合为对整个世界之能量、物质与努力的实时配置器。" }, accent: "#5fd6f2" },
];

/* ============================================================
   SECTION 10 — open questions
   ============================================================ */
export type BigQ = { q: Bi; lens: { en: string } };
export const BIG_QUESTIONS: BigQ[] = [
  { q: { en: "Is value objective, or purely a shared belief?", zh: "价值是客观的，还是纯粹一种共享的信念？" }, lens: { en: "Economics · the theory of value, from labor to marginal utility to pure consensus" }, },
  { q: { en: "Is extreme wealth concentration a law of complex economies, or a policy choice?", zh: "极端的财富集中，是复杂经济的法则，还是一种政策选择？" }, lens: { en: "r > g · inequality · the politics of redistribution" } },
  { q: { en: "When machines make everything, what gives a human economic worth?", zh: "当机器制造一切，是什么赋予人类经济价值？" }, lens: { en: "Post-labor economics · ownership, meaning, and the human premium" } },
  { q: { en: "Can a society have markets without letting them become monopolies?", zh: "一个社会能否拥有市场，却不让它们沦为垄断？" }, lens: { en: "Network effects · antitrust · the gravity of scale" } },
  { q: { en: "Is money a creature of the state, or of the market?", zh: "货币是国家的造物，还是市场的造物？" }, lens: { en: "Chartalism vs metallism · the deep debate on what money is" } },
  { q: { en: "If trust can be replaced by math, what happens to the institutions built on it?", zh: "若信任可被数学取代，建立其上的机构将会怎样？" }, lens: { en: "Cryptography · disintermediation · the future of banks and states" } },
];

/* ============================================================
   AI LAYER — the Wealth Analyst: six lenses on the deep questions
   ============================================================ */
export type AnalystLens = { key: string; role: Bi; blurb: Bi; accent: string };
export const ANALYST_LENSES: AnalystLens[] = [
  { key: "economist", role: { en: "Economist", zh: "经济学家" }, blurb: { en: "supply, demand, incentives, allocation", zh: "供给、需求、激励、配置" }, accent: "#e2ad44" },
  { key: "investor", role: { en: "Investor", zh: "投资者" }, blurb: { en: "risk, return, compounding, ownership", zh: "风险、回报、复利、所有权" }, accent: "#f2c863" },
  { key: "systems", role: { en: "Systems theorist", zh: "系统论者" }, blurb: { en: "feedback, networks, emergence, scale", zh: "反馈、网络、涌现、尺度" }, accent: "#25c08a" },
  { key: "civilization", role: { en: "Civilization analyst", zh: "文明分析者" }, blurb: { en: "power, institutions, the long arc", zh: "权力、制度、长程弧线" }, accent: "#2cc1e6" },
  { key: "cryptographer", role: { en: "Cryptographer", zh: "密码学家" }, blurb: { en: "trust, proof, ownership, privacy", zh: "信任、证明、所有权、隐私" }, accent: "#93efc9" },
  { key: "futurist", role: { en: "Technological futurist", zh: "技术未来学家" }, blurb: { en: "automation, abundance, the next regime", zh: "自动化、丰裕、下一个体制" }, accent: "#5fd6f2" },
];

export type AnalystTopic = { key: string; q: Bi; views: { lens: string; text: Bi }[] };
export const ANALYST_TOPICS: AnalystTopic[] = [
  {
    key: "what-is-wealth",
    q: { en: "What is wealth, really?", zh: "财富，究竟是什么？" },
    views: [
      { lens: "economist", text: { en: "Wealth is the stock of valued things — assets that yield a flow of goods, services or claims over time. It is distinct from income (a flow) and from money (a claim). Fundamentally it is deferred consumption plus the productive capacity that makes future consumption possible.", zh: "财富是有价之物的存量——能随时间产出货物、服务或索取权之流的资产。它有别于收入（一种流），也有别于货币（一种索取权）。从根本上说，它是被延迟的消费，加上让未来消费成为可能的生产能力。" } },
      { lens: "systems", text: { en: "Wealth is stored coordination capacity. Every asset is a frozen ability to call on energy, materials, and the labor of others. A dam, a patent, a balance — each is potential organization, waiting to be spent reshaping the world.", zh: "财富是被储存的协调能力。每一项资产，都是调动能量、材料与他人劳动的、被冻结的能力。一座水坝、一份专利、一笔余额——每一个，都是潜在的组织，等待被花费出去，重塑世界。" } },
      { lens: "civilization", text: { en: "At civilizational scale, wealth is the accumulated, transferable ability to reorganize reality — to feed armies, fund science, raise cities. A society's wealth sets the ceiling on everything else it can attempt.", zh: "在文明尺度上，财富是被积累、可转移的、重新组织现实的能力——养活军队、资助科学、筑起城市。一个社会的财富，为它所能尝试的其余一切，设定了上限。" } },
    ],
  },
  {
    key: "money-value",
    q: { en: "What actually gives money its value?", zh: "究竟是什么，赋予了货币价值？" },
    views: [
      { lens: "economist", text: { en: "Money is valued for what it does, not what it is: a unit of account, a medium of exchange, a store of value. Anything that performs those three jobs reliably becomes money — and loses its moneyness the moment it fails at any of them.", zh: "货币因其所为、而非其所是而有价值：一个记账单位、一种交换媒介、一种价值储藏。任何能可靠承担这三项职能之物，都会成为货币——而一旦在其中任何一项上失败，便会失去其「货币性」。" } },
      { lens: "cryptographer", text: { en: "Value rests on a ledger everyone agrees is correct. Historically that agreement was bought with gold's scarcity or a state's authority; cryptographically, it is produced by consensus rules and proof, so that no issuer need be trusted at all.", zh: "价值，倚靠于一本人人都同意其正确的账本。历史上，这种同意由黄金的稀缺或国家的权威购得；在密码学中，它由共识规则与证明产生，于是根本无需信任任何发行者。" } },
      { lens: "civilization", text: { en: "Money is a technology of trust at a distance. Its value is the depth of the network that will accept it — which is why empires fight to make their currency the world's, and why losing that status is a slow form of decline.", zh: "货币是一种远距离信任的技术。它的价值，是那个愿意接受它的网络之深度——这正是为何帝国争着让自己的货币成为世界的货币，以及为何失去这一地位，是一种缓慢的衰落。" } },
    ],
  },
  {
    key: "concentration",
    q: { en: "Is extreme wealth concentration inevitable?", zh: "极端的财富集中，是不可避免的吗？" },
    views: [
      { lens: "investor", text: { en: "Capital compounds: returns on assets (r) tend to exceed the growth of wages and output (g), so those who own assets pull ahead of those who earn them. Left undisturbed, r > g concentrates wealth mechanically, generation over generation.", zh: "资本会复利：资产的回报率（r）往往超过工资与产出的增长率（g），于是拥有资产者，便领先于赚取它们的人。若不加扰动，r > g 会一代又一代地、机械地集中财富。" } },
      { lens: "systems", text: { en: "Preferential attachment — the rich get richer because they already have more to invest — is a network law, not a moral one. But it is not absolute: taxes, antitrust, inflation, war and innovation are all forces that periodically reset the distribution.", zh: "优先连接——富者愈富，因为他们本就有更多可供投资——是一条网络法则，而非道德法则。但它并非绝对：税收、反垄断、通胀、战争与创新，都是周期性地重置分配的力量。" } },
      { lens: "civilization", text: { en: "History shows concentration rising for centuries, then collapsing in catastrophe — plague, revolution, world war. The open and uncomfortable question is whether a civilization can deconcentrate wealth deliberately, or only ever by disaster.", zh: "历史表明，集中会上升数个世纪，然后在灾难中崩塌——瘟疫、革命、世界大战。那个公开而令人不安的问题是：一个文明能否有意地去集中化财富，还是只能借由灾难。" } },
    ],
  },
  {
    key: "post-labor",
    q: { en: "What is wealth when machines do the work?", zh: "当机器在劳作，财富又是什么？" },
    views: [
      { lens: "economist", text: { en: "If machine labor is cheaper than human labor at every task, the wage for human effort falls toward the cost of running a machine. Total output soars, but the wage-based path to a share of it narrows. Distribution, not production, becomes the binding problem.", zh: "倘若机器劳动在每一项任务上都比人类劳动更便宜，那么人类努力的工资，便朝着运行一台机器的成本下落。总产出飙升，但以工资为基础、分得一份的路径，却在收窄。约束性的问题，于是从生产转向了分配。" } },
      { lens: "futurist", text: { en: "The same technology can yield broad abundance or extreme techno-feudalism — the outcome turns almost entirely on who owns the automation and whether its gains are shared. The crucial variable is no longer capability but ownership.", zh: "同一种技术，既可产生广泛的丰裕，也可产生极端的技术封建——结果几乎完全取决于：谁拥有那些自动化，以及它的收益是否被分享。关键的变量，已不再是能力，而是所有权。" } },
      { lens: "investor", text: { en: "When capital can produce without labor, owning a share of the machines becomes the only durable claim on the surplus. Universal ownership — sovereign funds, broad equity, a citizen's dividend — turns the threat of automation into a source of income for all.", zh: "当资本可以无需劳动便生产，拥有机器的一份股份，便成为对盈余唯一持久的索取权。全民所有权——主权基金、广泛的股权、一份公民红利——把自动化的威胁，转化为人人皆有的收入来源。" } },
    ],
  },
];
