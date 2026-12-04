# 八字：网页读盘指引

版本 1.2.0。本文件供只能读文本的 AI 聊天使用，是规则资料，不是一次排盘结果。已安装工具的宿主应使用原 Skill。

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

先给主判断，再给具体依据、反证和行动。只有盘面已齐时才解读，不能把“工具不可用”写成三段空泛建议。

---

<!-- source: docs/answer-guide.md -->

# 先回答，再给依据

首段直接答原问题。问两种走向时，说明更偏哪一种、为什么另一种较弱。证据相当就说分不出；缺资料就说缺哪项。不要用“机会与挑战并存”“保持积极、主动沟通”代替判断。资料不支持时，不为了显得果断而选边。

紧接着引用能区分选项的本盘结构，给最强反证和改判条件。保留用户问题的对象、成功标准和时间范围。现实信息只按现实来源使用，不能把用户说过的经历包装成命盘算出的事实。来源、版本和完整事实块放在主要答复之后。

八字只展开与所问有关的结构，不逐项介绍十神。紫微先选问题领域和本命／大限／流年，再读目标宫、三方四正、四化和命身背景；不要列十二宫通用描述。梅花保留本卦、体用、动爻、变卦的先后顺序，多义时选最多两种读法并给出主次。多方法分歧原样说明，不投票、不平均分数。

建议只写用户能做的一步，并说明它与已知情况的关系。没有现实材料时，可以指出要核实什么，不能自行补造预算、承诺或成功标准。用户只要事实核对时，只交事实，不加预测。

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

成功后先呈现 answer 指向的主张，后呈现依据与反证。完整 answer 保存在执行 bundle 和路由分支结果中。结构校验只证明字段和引用有效，不能证明文字对题，语义仍需审阅。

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

分别检查：是否答了原问题；依据能否区分选项；是否说清改判条件。每项 0 或 1 分，供修改回答使用，不当成准确率。把问题换成另一件事仍能原句照用，或引用的结构与结论无关，就退回重写。明确且有理由的“不可判”同样可以得 3 分。JSON 校验通过不自动获得这三分。

---

<!-- source: skills/analyze-bazi/references/analysis-workflow.md -->

# 分析工作流

## 1. 固定问题与范围

先把问题改写成可检查的目标，例如“未来三个月如何安排求职动作”，而不是“我什么时候必定录用”。记录用户要求的流派；未指定时，选一个主框架并声明，不假装覆盖所有传统。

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

把命理解读降级为反思提示，并同时提供不依赖命理的现实依据。求职输出至少覆盖：目标岗位假设、简历/作品证据、技能缺口、渠道与人脉、申请节奏、面试复盘、现实约束。避免承诺录用、薪酬或单一“吉日”。

## 9. 校准措辞

使用“在该流派/假设下”“可能提示”“若用于反思”等措辞。避免“注定”“一定”“必有灾”“克某人”。为关键结论给出低/中/高置信度和降低置信度的具体原因。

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
