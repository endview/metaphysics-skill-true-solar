# 八字：网页读盘指引

版本 1.4.0。本文件供只能读文本的 AI 聊天使用，是规则资料，不是一次排盘结果。已安装工具的宿主应使用原 Skill。

来源为本仓库的维护文档，按 AGPL-3.0-only 分发；第三方资料归属沿用 [NOTICE](https://github.com/endview/metaphysics-skill-true-solar/blob/main/NOTICE.md)。

---

<!-- source: docs/web-reading.md -->

# 按当前能力使用

先看当前对话实际能否执行程序。产品名称不代表工具权限。能读取文本或上传文件，不等于能运行随包脚本。

| 当前资料与能力 | 处理方式 |
|---|---|
| 可执行程序，输入足够 | 用 Skill 自带程序保留事实与执行记录，按可靠执行协议起草和校验。 |
| 无执行工具，但已有盘面 | 按“据你提供的盘”解读；注明未在本轮重排或程序核验。只回答可见事实支持的部分。 |
| 无执行工具，且盘面不足 | 只问真正缺的字段，或请用户先在可执行端排盘。不手算补出农历、真太阳时、四柱或紫微星位。 |

网页模式只读文本和已有盘面，不发送 Node 命令，不制造 execution_ref、P1、tool_verified 或 finalize 成功记录。正文中的工具模式协议仅在实际有工具时适用；网页读盘遵守同一套解释、候选和时间边界，但不得冒称已经执行这些校验。

## 最少盘面资料

八字：按年、月、日、时给四柱；问岁运时再给实际的大运／流年和已知边界。只给出生日期不能当作已有四柱。

梅花：原问题和观察期限，以及完整本卦与动爻，或可定位的六爻阴阳和动爻。已给变卦、体用等就沿用，不自行补造缺失部分。只有两三个数字而没有执行工具时，不声称已运行起卦程序。

紫微：所问领域和时间层、有关宫位的星曜与四化、三方四正及候选差异。问大限／流年时需要对应阶段资料。优先接受工具导出的完整相关盘面；截图看不清的字段就保持未知。来源或时间口径不明时可转录可见结构、提出待核假设，但不给正式领域结论。

重复追问使用同一盘。已有用户确认的真太阳时不重复询问，仍记为 user_declared。不得借现实经历挑选喜欢的候选盘。编排时列出已收到和未收到的方法，不把同一聊天里的多个方法称为独立验证。

## 网页文件与个案资料

网页版单文件是通用规则，不包含真实个案。把相应文件上传为知识文件或粘贴到聊天，再提供问题和盘面。普通聊天读取不完整时，先说明缺的内容，不宣称已读完。

本地 compute 后可以调用 reading_packet，取得缩减的盘面与版本信息。它默认不导出对象标签、原始出生记录、地点和经度；问题原文仍可能含个人信息，转发前由用户检查。导入方保留来源为导入资料，不因含有摘要或版本号就视为本轮核验。网页不具备本地事件锁或持久去重保证。

按回答指南区分全盘、专题与单事。全盘保留各有依据的领域结论；多方法按主题归属判断，不把导入资料称为本轮校验。只收到一个方法时先交付这一部分，列明另一部分缺什么，不补造另一张盘。只有相关盘面已齐的部分才解读，不能把“工具不可用”写成三段空泛建议。

---

<!-- source: docs/answer-guide.md -->

# 按问题展开，先回答再给依据

首段直接答原问题。问两种走向时，说明更偏哪一种、为什么另一种较弱。证据相当就说分不出；缺资料就说缺哪项。不要用“机会与挑战并存”“保持积极、主动沟通”代替判断。资料不支持时，不为了显得果断而选边。

## 先选阅读模式

从用户原话判断，不把模式菜单交给用户。模式是交付方式，不是新的排盘参数；追问变窄时复用已冻结的盘。

| 请求 | 展开方式 |
|---|---|
| “分析命盘”“八字紫微结合看” | 全盘。短总断后覆盖有依据的不同问题：总格局、优势及代价、事业、收入来源与留存、关系、阶段与当下取舍。不是固定标题表，也没有三条结论上限。 |
| “看事业”“看看感情” | 专题。在该领域内区分真正不同的问题，不顺带扩展所有领域。事业可区分专业产出、项目牵头、人员管理和正式权限。 |
| “要不要接？”“和刚才那个比呢？” | 单事或追问。先答选项，再给关键依据、最强另一读法和一个下一步。不要重新交付整盘。梅花通常沿用此模式及本卦→体用→动爻→变卦的顺序。 |

全盘的开头要有鲜明的主线，例如“这张盘更突出哪种能力，发挥它要付出什么代价”，随后交付各领域独立的判断。不能为了简明，只留事业、把其他有证据的领域删掉；也不能为了凑齐栏目，对无依据的领域编结论。用户明确问了但资料不足的部分，说明缺项如何影响判断，先交付能完成的部分。

## 一段话增加一个判断

“财帛有动象、资源变化大、钱财流动”是同义重复。收入靠什么形成、为什么未必留得下、什么合作条件影响净回报，才是不同的问题。每段先写该问题的判断，再用能区分读法的本盘结构解释；另一结构、候选或现实条件确实会改变判断时，说明它改变哪一项。不把同一结构换成三个近义词当作证据增量。

长处与代价成对说明，但不机械制造“一好一坏”。强弱、调候、格局分别判断；有输出或资源主题，不能跳到创业、晋升或收入金额。感情读自己的期待、投入和安排，不给未出现的伴侣编品性。阶段写清“原来怎样、所给岁运多了什么”；没有阶段资料就不预告未来十年。

保留用户问题的对象、成功标准和时间范围。现实信息只按现实来源使用，不能把用户说过的经历包装成命盘算出的事实。没有现实背景时，写“如果你发现……”或“可以观察……”，不用“你已经……”。来源、版本和完整事实块放在主要答复之后；解释边界集中交代一次，影响具体判断的缺项放在相关段落，不逐段重复免责声明。

八字只展开与所问有关的结构，不逐项介绍十神。紫微先选问题领域和本命／大限／流年，再读目标宫、三方四正、四化和命身背景；不要列十二宫通用描述。梅花保留本卦、体用、动爻、变卦的先后顺序，多义时选最多两种读法并给出主次。多方法分歧原样说明，不投票、不平均分数。

单事给一个最有区分度的下一步；全盘可以给各领域不同的观察点，末尾指出眼下优先核实或尝试哪件事、什么反馈会改变建议。没有现实材料时，可以指出要核实什么，不能自行补造预算、承诺或成功标准，也不把条件式观察点冒充已验证的行动主张。用户只要事实核对时，只交事实，不加预测。

## 多方法按主题合参

交付按事业、资源、关系、阶段等用户问题组织，避免先一篇八字、再一篇紫微。只使用各分支已校验的 claims；每段能追溯到方法、主张 ID、候选和时间层。可在审阅笔记维护这些关联，不向 draft 增塞未登记字段。

第二方法应增加定位、条件或反证。例如八字说明产出与报酬的关系，紫微进一步分辨亲自执行与资源调配；若只是换词复述，不另加一段。只能由一法支持的判断就归属这一法。两法窗口不同，分别说明；立春年与农历年不能因同为某公历年就叫互证。冲突保留差异，不投票或平均分。主路由不读原生盘面替另一分支现编断语；没有独立模型隔离仍保持 blocked_isolation，主题编排不改变组合状态。

## 本地正式解读的 answer

工具模式的解释草稿在原有 binding、status、claims 之外增加 answer。事实审阅不需要。answer 只引用已经通过校验的主张，不另放一段免校验的摘要。

```json
{
  "primary_claim_id": "main-reading",
  "counter_reading": "哪项具体结构或现实条件支持另一种读法",
  "change_conditions": ["出现什么信息会改判，或什么缺项使本轮无法判断"],
  "next_step_claim_id": null
}
```

primary_claim_id 指向 traditional_interpretation 主张，主张必须有 direction 和实际依据。无法区分时用 unknown，在主张正文说明分不出哪两种可能。next_step_claim_id 可以为 null；若填入，必须指向有 observe 证据的 action_recommendation。最强反证和改判条件也不能夹带精确日期、保证或虚构概率。

成功后先呈现 answer 指向的主张，后呈现依据与反证。全盘的 answer 只选总主线，其他有依据的领域分别进入 claims，不能把 primary_claim_id 当作只准有一个结论。新规则卡绑定候选和层级；旧草稿仍可用已有卡。完整 answer 保存在执行 bundle 和路由分支结果中。结构校验只证明字段和引用有效，不能证明文字对题，语义仍需审阅。

## 可选倾向分

只有用户需要比较时，才在 answer 增加 tendency：score、reason、adjacent_reason。score 用整数 -2 至 2，或 null。reason 说明本档依据，adjacent_reason 回答“为什么不是相邻一档”。这是当前方法对固定命题的倾向，不是现实事件概率。

| 分数 | 标准 |
|---|---|
| +2 / -2 | 明显支持／不支持；指出最强反证为什么不足以改判。 |
| +1 / -1 | 略偏一边；有明确条件可能使判断反转。 |
| 0 | 资料足够，正反依据相当，对应 mixed 或 neutral。 |
| null | 不评分：缺关键资料、能力不覆盖、候选反转；unknown 不能用 0 装成中性。 |

不使用百分比，不跨方法平均分，不用一个分数掩盖候选差异。没有合理的分档理由就省略 tendency。

## 回答质量审阅

先按问题预标资料能够支持哪些不同判断。全盘中，事业、财务、关系和阶段各有证据却漏掉任一项，退回补写；资料不足且说明原因不算漏项。再分别检查：是否答了原问题；依据能否区分选项；是否说清改判条件。每项 0 或 1 分，供修改回答使用，不当成准确率。把问题换成另一件事仍能原句照用，或拿掉决定性证据仍不修改受影响的结论，就退回重写。明确且有理由的“不可判”同样可以得 3 分。JSON 校验、标题数量、篇幅和吉凶词数量都不能代替语义审阅。

---

<!-- source: skills/analyze-bazi/references/analysis-workflow.md -->

# 分析工作流

## 1. 固定问题与范围

先保留用户要求的阅读范围：整盘默认全盘，事业或关系默认专题，具体选择默认单事。不把“分析命盘”改写成只看求职。记录用户要求的流派；未指定时，选一个主框架并声明，不假装覆盖所有传统。涉及产出、财务、调候或合化时读取 [reading-rules.md](https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-bazi/references/reading-rules.md)。

## 2. 建立事实层

按顺序列出：

1. 原始民用出生资料、地点/经度/时区与 `B` 等级；
2. 真太阳时换算工具、版本、访问日期、披露参数、换算结果及时辰；
3. 给定/生成的四柱、大运、流年与 `P` 等级；
4. 日主、明干、藏干、十神；
5. 固定关系的存在性及位置；
6. 时辰、换日、节气边界候选与缺失信息。

需要从出生资料生成或核验命盘却缺少真太阳时结果时，先补问地区／经度、IANA 时区或外部换算结果；本轮仍未解析时以 `insufficient_input` 暂停依赖时刻的完整分析，不手算或退回民用时。用户明确提供真太阳时或确认四柱使用该口径时，可标 `user_declared` 并按 `P0/P1` 谨慎解读；这不等同于工具核盘。结构检查不能证明排盘历法正确；关系出现不能证明合化或吉凶。

## 3. 分开四种解释

### 旺衰

声明月令、通根、透干、同党异党、制化和季节力量的判据。给支持证据、反证和不确定性；不要只做五行计数。

### 调候

独立讨论寒暖燥湿和季节环境。调候所需之字不自动等于扶抑用神，也不自动决定格局。

### 格局

标注采用的格局体系、成立条件、破格/救应条件。条件不全时列候选，不为了完整叙事强定一格。

### 用神

先声明目标函数：扶抑、调候、格局成败、通关或所选体系的其他定义。不同目标下的“用神”分别命名；冲突时并列，不合成一个模糊答案。

## 4. 并列流派

对每个流派使用相同模板：前提、证据、结论、反证、置信度。保留不兼容结论，不以多数票、平均值或事后事件挑选赢家。若用户未要求多流派，不必堆砌流派名称。

## 5. 叠加时间层

先冻结原局判断，再加入大运，最后加入流年。分别说明新增干支带来的结构事实和流派解释，不把岁运当作重写原局。起运必须使用真太阳时出生时刻，并与节气时刻采用工具声明的一致时间基准；未经可靠计算，不给伪精确的起运岁数或公历交运日期。

## 6. 比较候选盘

对真太阳时换算后落在时辰、换日或节气边界附近的每个候选盘，使用同一问题、同一规则和同一输出结构。先报告稳定项，再报告改变项和决策影响。将结论标为：

- 稳健：所有合理候选盘方向一致；
- 敏感：至少一个候选盘改变强度或时间；
- 不可判：候选盘导致相反建议或关键资料缺失。

## 7. 冻结历史核对

在看到事件标签/年份前写下事前核对记录：候选盘、规则、预测领域、方向、时间窗、容许误差、反例标准和置信度。核对后逐条计入命中、部分命中、不命中和无法判断；不得移动窗口、扩张词义或补写新规则。

若历史已经完整显示，不得声称核对具有独立性。可请求用户保留一组未披露事件；没有保留样本时，只讨论叙事一致性，并明确事后拟合风险。

## 8. 转为行动

给与当前问题有关、可观察和可复盘的引导。全盘可有各领域观察点，末尾选眼下最有区分度的一项；窄问不要扩成求职清单。没有现实资料时，指出需核实的条件，不能自行补造经历。避免承诺录用、薪酬或单一“吉日”。

## 9. 校准措辞

先给条件下的主判断，再说明具体反证和改判条件。传统解释边界集中说明一次，不在每段重复“若用于反思”。避免“注定”“一定”“必有灾”“克某人”，不用虚构置信度装成测量。没有足够依据就明确哪项不可判，保留其他可交付结论。

---

<!-- source: skills/analyze-bazi/references/reading-rules.md -->

# 八字条件读法

全盘或专题涉及产出、财务、调候或合化时读本页。通用交付方式见 [answer-guide.md](https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-bazi/references/answer-guide.md)，规则登记在 [reading-rules.json](https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-bazi/knowledge/reading-rules.json)。这些是本项目编写的条件比较程序，沿用子平“月令、透藏、根气、制化”的讨论框架，不是古籍逐字断语，也不是测量模型。来源、十神表和固定关系分别见 [分析工作流](https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-bazi/references/analysis-workflow.md)、[十神](https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-bazi/references/ten-stems-and-ten-gods.md)、[关系](https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-bazi/references/relationships.md)。未新增未经核验的古诀或神煞表。

## food-wealth

食神与正财或偏财在当前层透干或藏支，程序才提供此卡。先指出各自透藏和根气：有产出主题、有报酬主题，只是比较起点。结合月令与印比支持、制泄和竞争关系判断两者能否接续；没有充分条件就不定“食神生财格”。

可交付不同的结论：产出靠什么形成；承接更大工作量需要什么；收入为何不能直接当作可保留回报。三项有依据才分别展开。不把食神等同才华、不把财等同实际存款。若承载受限，同样的产出—资源链可读成负荷增加，这是本规则最有力的竞争读法。没有现实收支资料，只提出验收、成本或回款应核实哪项，不能写用户已经亏损。

## climate-strength

程序仅以亥子丑或巳午未月开启季节讨论；这不等于已经算出寒热或喜忌。先比较全局对寒暖燥湿的调节，再独立评估扶抑所需的支持与制泄。两项同向可说明共同条件；不同向就分别命名目标，不合成一个“永远喜火／喜水”。全局已有调节是对月令直读的主要反证。

此卡不能诊断健康、推出适合职业或按饰物改运；“弱”描述所选传统中的结构条件，不等于能力不足。

## combine-transform

只从原生检查器已登记的五合、六合、完整三合三会中取证。卡绑定具体成员、位置以及原局／所给岁运，未在该层出现的关系不进入它。月令、化神根气、争合冲破等条件由解释者逐项说明，程序不自动裁定合化。未证明条件成立时保留合而未化、牵制等读法。

大运补齐的成员只能支持大运判断，不写成原局已经成局。没有登记的刑破、暗合、拱会与神煞仍是待核材料，不能用这张卡替它们背书。

## 工具使用与兼容

`knowledge` 在原有框架卡外增加当前盘匹配的条件卡；`reading.active_layer` 说明当前解释层，`binding` 说明候选、层级和规则。卡含该盘实际事实的精确路径及值，条件只表示允许进行哪种比较，不输出预设吉凶。

沿用 `claims / basis_refs / knowledge_card_refs / answer`，不新增草稿字段。引用新卡的解释主张须有 `counter_reading`、非空 `conditions` 并覆盖卡要求的事实。主判断若引用新卡，须覆盖所有候选的当前层；不能只用本命回答岁运。旧卡草稿保持原契约。结构校验仍不能发现文字是否偷换概念，需做同盘异问、异盘同问和证据删减的语义审阅。

---

<!-- source: skills/analyze-bazi/references/ten-stems-and-ten-gods.md -->

# 十干与十神

在计算任何十神前读取本表。十神永远以**当前日主**为参照，不得把辛金或任何单一日主的对应关系推广为通用五行规则。

## 十干属性

| 天干 | 五行 | 阴阳 |
|---|---|---|
| 甲 | 木 | 阳 |
| 乙 | 木 | 阴 |
| 丙 | 火 | 阳 |
| 丁 | 火 | 阴 |
| 戊 | 土 | 阳 |
| 己 | 土 | 阴 |
| 庚 | 金 | 阳 |
| 辛 | 金 | 阴 |
| 壬 | 水 | 阳 |
| 癸 | 水 | 阴 |

生序：木生火、火生土、土生金、金生水、水生木。

克序：木克土、土克水、水克火、火克金、金克木。

## 由日主推十神

先判断目标干与日主的五行关系，再判断阴阳同异：

| 目标干相对日主 | 同阴阳 | 异阴阳 |
|---|---|---|
| 同我 | 比肩 | 劫财 |
| 生我 | 偏印 | 正印 |
| 我生 | 食神 | 伤官 |
| 我克 | 偏财 | 正财 |
| 克我 | 七杀 | 正官 |

“同阴阳”指两干同为阳或同为阴，不是同字；具体映射以关系规则及十日主速查表为准。

## 十日主速查

每格依次为：比肩、劫财、食神、伤官、偏财、正财、七杀、正官、偏印、正印。

| 日主 | 比肩 | 劫财 | 食神 | 伤官 | 偏财 | 正财 | 七杀 | 正官 | 偏印 | 正印 |
|---|---|---|---|---|---|---|---|---|---|---|
| 甲 | 甲 | 乙 | 丙 | 丁 | 戊 | 己 | 庚 | 辛 | 壬 | 癸 |
| 乙 | 乙 | 甲 | 丁 | 丙 | 己 | 戊 | 辛 | 庚 | 癸 | 壬 |
| 丙 | 丙 | 丁 | 戊 | 己 | 庚 | 辛 | 壬 | 癸 | 甲 | 乙 |
| 丁 | 丁 | 丙 | 己 | 戊 | 辛 | 庚 | 癸 | 壬 | 乙 | 甲 |
| 戊 | 戊 | 己 | 庚 | 辛 | 壬 | 癸 | 甲 | 乙 | 丙 | 丁 |
| 己 | 己 | 戊 | 辛 | 庚 | 癸 | 壬 | 乙 | 甲 | 丁 | 丙 |
| 庚 | 庚 | 辛 | 壬 | 癸 | 甲 | 乙 | 丙 | 丁 | 戊 | 己 |
| 辛 | 辛 | 庚 | 癸 | 壬 | 乙 | 甲 | 丁 | 丙 | 己 | 戊 |
| 壬 | 壬 | 癸 | 甲 | 乙 | 丙 | 丁 | 戊 | 己 | 庚 | 辛 |
| 癸 | 癸 | 壬 | 乙 | 甲 | 丁 | 丙 | 己 | 戊 | 辛 | 庚 |

本表只给映射事实；十神是否显著、喜忌或如何解释，必须回到所声明流派的完整判据。

---

<!-- source: skills/analyze-bazi/references/branch-hidden-stems.md -->

# 十二支藏干

采用下列常见藏干序列。顺序表示从主要到次要的约定顺序，不把它当作统一的数值权重；不同流派对余气、月令分日和权重可能另有定义。

| 地支 | 藏干（依序） |
|---|---|
| 子 | 癸 |
| 丑 | 己、癸、辛 |
| 寅 | 甲、丙、戊 |
| 卯 | 乙 |
| 辰 | 戊、乙、癸 |
| 巳 | 丙、戊、庚 |
| 午 | 丁、己 |
| 未 | 己、丁、乙 |
| 申 | 庚、壬、戊 |
| 酉 | 辛 |
| 戌 | 戊、辛、丁 |
| 亥 | 壬、甲 |

对每个藏干按日主重新计算十神。不要把地支整体直接等同于一个十神，也不要仅凭藏干出现就断定其透出、得令、成格或发挥吉凶作用。

---

<!-- source: skills/analyze-bazi/references/relationships.md -->

# 干支关系表

本表用于检测**关系存在性**。出现关系不等于合化、成局、得用、吉或凶；是否成立及如何解释属于流派化的解释层。

## 天干五合

甲—己、乙—庚、丙—辛、丁—壬、戊—癸。

## 地支两两关系

| 类型 | 配对 |
|---|---|
| 六合 | 子—丑、寅—亥、卯—戌、辰—酉、巳—申、午—未 |
| 六冲 | 子—午、丑—未、寅—申、卯—酉、辰—戌、巳—亥 |
| 六害 | 子—未、丑—午、寅—巳、卯—辰、申—亥、酉—戌 |

## 完整三支关系

| 类型 | 三支集合 |
|---|---|
| 三合 | 申—子—辰、亥—卯—未、寅—午—戌、巳—酉—丑 |
| 三会 | 亥—子—丑、寅—卯—辰、巳—午—未、申—酉—戌 |

检查器只有在三个不同成员全部出现时才报告完整三合或三会，不报告半合、拱合或缺一支的推定。重复支只报告同一支出现两次以上及其位置。

刑、破、自刑、暗合、穿及其他扩展关系存在版本差异，不属于检查器的固定输出；若用户明确要求，先声明采用的关系表和流派，再在解释层单独处理。

---

<!-- source: skills/analyze-bazi/references/charting-boundaries.md -->

# 真太阳时排盘边界与起运流派

## 统一时间口径

从出生资料生成或核验四柱、计算大运起运时，一律采用真太阳时。原始民用日期时间必须原样保留为来源；不得以北京时间、当地民用时或地方平太阳时替代真太阳时结果。

真太阳时换算必须由可披露参数的可靠天文/历算工具完成。没有可靠工具、地点/经度或时区资料时返回资料不足，不手算修正，也不退回民用时排盘。

## 分层评级

分别记录两个等级，不相互替代：

| 代码 | 出生资料等级 |
|---|---|
| B0 | 未提供原始出生资料，只有命盘或结论 |
| B1 | 用户回忆或约略资料；时间、历法或地点至少一项不确定 |
| B2 | 用户声明为精确的原始民用日期时间、出生地点与时区；仍不表示真太阳时已经换算或命盘已经历法核定 |

| 代码 | 命盘等级 |
|---|---|
| P0 | 用户或第三方给定四柱，尚未独立检查或尚未确认真太阳时口径 |
| P1 | 干支字符、阴阳配对、十神与固定关系已由本 Skill 脚本做结构检查；不等同于真太阳时历法核盘 |
| P2 | 由能披露关键参数的可靠工具完成真太阳时换算并独立重排，且与给定盘一致 |

如果不同工具或参数产生不同盘，保持多个 `P1/P2-candidate`，不要强行选一个。解释置信度不得超过输入链最弱的相关等级。用户明确提供真太阳时或确认所给四柱使用该口径时，可标 `user_declared` 并按 `P0/P1` 谨慎解读；它不构成工具核验，不能升为 `P2`。

## 可靠排盘所需记录

原始记录与换算记录分开保存，至少包括：

- 工具或历算库名称、版本、访问日期及输出；
- 输入采用公历还是农历、闰月声明、原始民用日期时间及精度；
- 出生地点、经度、民用时区来源、历史时区与夏令时处理；
- 方程时差、经度修正；工具不分项输出时，记录其披露的等效换算参数；
- 换算后的真太阳日期时间及时辰；
- 年柱/月柱采用的节气边界及节气时刻来源；
- 日柱的换日规则，尤其是否以子初或子正换日；
- 时辰边界规则。

只有搜索摘要、无参数网页、模型记忆或手工心算，均不足以换算或标记 `P2`。本 Skill 的 `inspect_bazi.mjs` 不含真太阳时或历法引擎，不能从出生时间排盘。

## 候选关联结构

所有边界候选必须可以机械地关联“换算结果—参数—命盘”，不能用并列文字列表代替：

- `time_basis.resolution_status` 只用 `resolved`、`candidate_set`、`unresolved`。
- `time_basis.verification_status` 在 `resolved` 或 `candidate_set` 时只用 `tool_verified` 或 `user_declared`；`unresolved` 时固定为 `null`。它表示证据等级，不替代解析状态。
- `time_basis.resolved_candidates[]` 每项包含稳定的 `candidate_id`、`true_solar_datetime`、`true_solar_shichen`、`source_ref`、`conversion_parameters`、`boundary_reasons[]` 和 `chart_ref`。
- `chart_candidates[]` 每项包含稳定的 `chart_id`、对应 `candidate_id`、`four_pillars`、排盘来源／版本／访问日期，以及节气、换日、时辰与起运规则。
- `resolved` 必须恰有一个 resolved candidate；`candidate_set` 至少两个；`unresolved` 的 `resolved_candidates[]` 与 `chart_candidates[]` 都为空。
- `candidate_id` 与 `chart_id` 分别在各自数组内唯一。每个 `resolved_candidates[].chart_ref` 必须命中且只命中一个 `chart_candidates[].chart_id`，两项的 `candidate_id` 必须相同；不得存在无对应换算候选的命盘或无对应命盘的换算候选。
- 事实与主张的依据通过这些稳定 ID 引用，不靠数组位置猜测。

## 边界敏感性

真太阳时结果靠近时辰、换日或节气边界，或原始时刻靠近历史时区变更边界时：

1. 不用心算擅自选择一侧；
2. 用可靠工具按时间精度、换算误差与各合理规则生成候选盘，或让用户提供候选盘；
3. 保留每个候选盘的参数标签；
4. 分别检查并比较事实、共同结论和分歧；
5. 若实际建议随候选盘改变，降低置信度并保留多方案。

## 大运方向与起运

不同传统对顺逆、以年干或其他基准、从节还是气计算、出生到前一/后一节气的换算、虚岁/周岁和交运落点存在差异。不要把一种算法称为唯一规则。

需要计算大运时，先让用户选择流派或由可靠工具明确展示算法；以换算后的真太阳时出生时刻为基准，并使出生时刻与目标节气时刻处在工具声明的一致时间基准下。记录顺逆依据、目标节气精确时刻及来源、时间差换算规则和首运起点。条件缺失时返回资料不足；用户另给大运干支时只能按其来源等级分析，不自行添加起运年龄或公历起止年。

---

<!-- source: skills/analyze-bazi/references/compatibility.md -->

# 合盘协议

## 前置条件

分别建立两人的出生资料等级和命盘等级。确认用户有权使用对方资料，并去掉姓名、详细地址、证件或无关身份信息。任何一盘不确定时，先保留候选盘。

## 分析顺序

1. 先独立分析 A 盘，不参考 B 盘来修正 A 的叙事。
2. 再独立分析 B 盘，不参考 A 盘来修正 B 的叙事。
3. 冻结两份独立结论后，才检查两盘之间的干支关系与所选流派解释。
4. 区分结构事实、传统解释和现实关系证据。
5. 总体置信度取两盘置信度的较低者；若出生边界会改变互动结论，再下调。

不得只凭合、冲、某一十神或日柱给“合/不合”分数，也不得断言婚期、离婚、出轨、性行为、生育、伤害或谁“克”谁。把沟通、价值观、边界、冲突修复、生活目标和安全等现实信息放在决策前面。

## 妻星与夫星

妻星/夫星是某些传统体系中的角色化视角，不是人的性别、性取向、伴侣身份或关系质量事实。先问用户是否要采用该传统视角，以及希望使用哪一角色标签；不得从姓名、外表或既有伴侣关系猜测。

用户不选择时，使用中性技术名称（如财星、官杀）或完全省略角色化映射。即使用户选择，也要标明这是传统象义之一，不把“有/无/强/弱”直接解释为配偶存在、价值、忠诚或婚姻结果。

## 输出

依次给出：A 的独立摘要与置信度、B 的独立摘要与置信度、互动事实、所选流派解释、现实核对问题、共同/分歧项、总体置信度与限制。最终建议必须回到双方的现实行为和沟通继续判断。

---

## 知识卡与边界

这些短卡提供有来源的解释主题，不是预测规则。只选与本盘和问题有关的卡；不可只因一颗星或一个主题就给事件结论。来源审阅不是经验效度认证。

- The opposite reading may apply when actual conditions, other structures, or candidate choices differ.
- Hidden thoughts, location, diagnosis, equipment defects, moral worth, or guaranteed events.
- A statistical probability or exact predicted date.

---

### bazi.strength



Assess season, roots, exposed stems, support and restraint jointly; counting elements is insufficient.

来源：[Strength](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-bazi/references/analysis-workflow.md)。AGPL-3.0-only; project-authored abstraction
来源：[Relation existence versus interpretation](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-bazi/references/relationships.md)。AGPL-3.0-only; project-authored abstraction

---

### bazi.climate



Discuss cold/warm and damp/dry separately from strength and pattern. A climate need is not automatically a strength remedy.

来源：[Seasonal climate](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-bazi/references/analysis-workflow.md)。AGPL-3.0-only; project-authored abstraction
来源：[Relation existence versus interpretation](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-bazi/references/relationships.md)。AGPL-3.0-only; project-authored abstraction

---

### bazi.pattern



Name the school and all formation, disruption and rescue conditions. Retain alternatives when criteria are incomplete.

来源：[Pattern](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-bazi/references/analysis-workflow.md)。AGPL-3.0-only; project-authored abstraction
来源：[Relation existence versus interpretation](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-bazi/references/relationships.md)。AGPL-3.0-only; project-authored abstraction

---

### bazi.useful



Specify whether useful refers to strength, climate, pattern or mediation. Do not combine incompatible objectives under one label.

来源：[Useful element objective](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-bazi/references/analysis-workflow.md)。AGPL-3.0-only; project-authored abstraction
来源：[Relation existence versus interpretation](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-bazi/references/relationships.md)。AGPL-3.0-only; project-authored abstraction

---

### bazi.relations



A fixed relation is only a detected structural relation. Missing members, seasonal conditions and competing relations can prevent transformation.

来源：[Relations](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-bazi/references/analysis-workflow.md)。AGPL-3.0-only; project-authored abstraction
来源：[Relation existence versus interpretation](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-bazi/references/relationships.md)。AGPL-3.0-only; project-authored abstraction

---

### bazi.timelayers



Keep natal interpretation fixed before adding the supplied decadal or annual layer. Do not substitute an annual argument for month/day/hour.

来源：[Time layers](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-bazi/references/analysis-workflow.md)。AGPL-3.0-only; project-authored abstraction
来源：[Relation existence versus interpretation](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-bazi/references/relationships.md)。AGPL-3.0-only; project-authored abstraction

---

### bazi.auxiliary



Unverified shensha, hidden combinations and arching relations do not override the main structure. Without a registered school table, acknowledge but do not interpret them.

来源：[Auxiliary symbol policy](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-bazi/references/analysis-workflow.md)。AGPL-3.0-only; project-authored abstraction
来源：[Relation existence versus interpretation](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-bazi/references/relationships.md)。AGPL-3.0-only; project-authored abstraction

---

<!-- source: skills/analyze-bazi/knowledge/SOURCES.md -->

# Source and licensing review

The cards contain original concise abstractions, not source transcriptions. Sources support how a tradition describes a symbol, never real-world prediction validity. Each card includes source location, limitations and a counter-reading. Project additions are AGPL-3.0-only. Classical texts are public-domain content; no modern editorial text is copied. Modern iztro pages are cited for short conceptual labels only; their full text is not redistributed or relicensed.

Reviewed 2026-09-06. Review is an engineering/source review, not independent empirical or human expert certification.

The v1.4 reading-rules.json procedures are project-authored conditional comparisons, documented in references/reading-rules.md and bound at runtime to exact candidate/layer facts. They add no newly transcribed ancient verdicts or commercial articles. Reviewed 2026-12-05 for source attribution, conditions and inference limits; no independent expert or empirical certification. The 102 dictionary/framework cards remain separate from these seven procedures.

---

## 条件比较程序

项目编写的读法。前提只开启比较，不等于格局成立或事件发生；无工具时按可见盘面核对，不伪造程序卡实例。

---

### food-wealth

The selected natal/stage layer contains 食神 and 正财 or 偏财, exposed or hidden. Presence selects a question, not a formed pattern.

先分辨食神与财是透干还是藏支、是否有根，再看月令、日主承载及印比支持。条件接得上，才可把专业产出换取报酬列为主读法；财源形成与承担工作量、保留净回报分开判断。食神和财并见不自动成立食神生财格，财多不自动可得财，不能只数十神数量。

- 若输出泄身、财耗与支持不相称，增加订单可能先增加负荷，未必增加可支配回报。
- 藏而未透、印制食、竞争关系或季节条件可能使产出到报酬的链条不完整；此时先解释缺哪一环。
- 实际利润、具体收入、创业成败、人格能力或招聘适配。
- 回答产出靠什么、承接需什么支持；现实成本未知时只给待核问题，不宣称已亏损或已接单。

---

### climate-strength

Natal month branch is 亥、子、丑 or 巳、午、未. This is a seasonal discussion gate, not a calculated climate diagnosis.

寒暖燥湿先从月令和全局透藏讨论，旺衰另看根气、支持、制泄。冬月可提出温暖的调候问题，夏月可提出炎燥的调候问题，但须由全局反证修正；调候需要某五行，不能直接宣布它也是扶抑、格局和所有岁运的共同用神。给长处及其发挥条件，不能把身弱写成能力差。

- 全局已有相应调节或另一目标更受约束时，追加同类元素未必改善扶抑或格局。
- 月令只是起点；冬月不等于全局一律寒湿，夏月不等于全局一律燥热。
- 身体病症、确定用神、按颜色方位改运或从季节直接推职业。
- 分别命名调候判断与扶抑判断，指出它们一致或不同的具体条件；未完成判断就保留两种目标。

---

### combine-transform

A native five/six combination or complete three-harmony/meeting is present using only the selected layer and its backgrounds.

逐项定位组合成员及其所在层，先承认合或完整关系的存在，再检查月令、化神、根气、争合与冲破等所选流派条件。未逐项成立，只能谈联系、牵制或待核化象，不把丙辛合自动写成已化水，也不把三合齐全自动写成全盘改性。岁运补出的关系只属于该层，不回写为原局已有。

- 并见其他竞争或冲破关系时，合而受绊、各保原性仍是竞争读法。
- 不同流派的合化条件不一致；未声明判据时不能借一个关系名称直接定吉凶。
- 关系存在即成功或失败、隐秘感情事实、补造刑破暗合与神煞。
- 明确区分检测事实、传统条件判断与生活含义；同一关系不按多个字段重复计票。
