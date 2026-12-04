# 紫微斗数：网页读盘指引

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

<!-- source: skills/analyze-ziwei/references/career-reading.md -->

# 事业：先分清用户在问哪件事

本文件是项目编写的比较程序，不是古籍组合断语。单星词义沿用知识卡原出处；宫星合读仍须列出具体事实、竞争读法与适用条件。没有来源的“某两星同宫必然升职”不得进入规则库。程序负责绑定事实，模型负责有界解释，二者都不能获知现实中的隐藏决定。

## 问题焦点

助手从原话识别焦点，在冻结前设置 interpretation.focus，不要求用户选择英文枚举。问题确有歧义且会影响读法时只补问一项；用户只要概览就保留 domain-only 路径。不要靠关键词匹配直接决定行动。

| focus | 判断什么 | 先读什么 |
|---|---|---|
| role_fit | 项目牵头、人员管理或两种岗位职责如何区分 | 官禄与关系，命身为背景，财帛保留执行读法。 |
| formal_authority | 加活是否证明正式晋升、批复或任命 | 分开盘面职责主题与现实审批；盘不能证明组织已经决定，主答 unknown。 |
| delivery_balance | 亲自交付还是协调资源、分工与验收 | 官禄与财帛对读，命身为背景，确认授权和接手条件。 |
| environment_choice | 岗内调整还是换组织／地点 | 官禄、迁移与具体协作条件；不指定城市吉凶或录取。 |
| stage_priority | 所选大限／流年相对原局多了什么 | 本命背景 → 大限映射 → 流年映射，逐层区分四化。 |

本版深化仅启用 career。旧的关系、迁移、资源和 general 域维持原路径。focus 可省略，v1.2 的 domain-only 调用仍可用；省略不代表工具已经完成问题细分。

## 关系取证

以原生 relations 的 target、opposite 和两组三合位置为准，按 index 查实际宫名。字段 wealth 和 career 在这里是三合关系键名，不一定指财帛或官禄。所选焦点的主宫、辅宫及命身事实分别标角色，不因多取几颗星就增加可信度。

knowledge 在深化模式返回 evidence：包括冻结焦点、备选解释、每个候选组的实际值和 JSON Pointer，以及明确的时间层。主张只引用该集合里的精确路径，不能以整个 origin、decadal 或 yearly 对象作唯一论据。星曜引用包含它的庙旺与四化实际字段；无相关规则时可转录事实，不自行发明断语。

本宫主星为空时，evidence 明确记录空数组。可阅读对宫和三合的实际星曜，但须说明是参考何宫，不能把它们改写成本宫有星。不要假定空宫一定不利，也不凭空安星。

## 异层四化与候选覆盖

本命星曜所在宫位固定。大限／流年宫位映射作用于这些原局索引，不能替换原局宫名。生年四化和各阶段 transformations 分列；同一星本命化禄、大限化忌时，指出两条引用和各自作用层，不合成一句吉凶相抵。

主星与其四化属于同一条解释链，三合与其重复字段也不是独立复核。不把相同主题重复计分。年运结论至少引当前年运的宫位映射或四化，不能只用原局词义填满。

每个实际不同的候选事实组都须在主答覆盖。可以共用解释，但不能只挑支持结论的一组。方向相反、任一关键候选未知时，主答 unknown，倾向分省略或为 null；0 只表示资料够用而支持反对相当。组内多个等价参数不当成多张独立支持票。

## 深化草稿

继续使用 v1.2 的 answer。深化模式下，每条 traditional_interpretation 另有 ziwei_evidence：

```json
{
  "candidates": [
    {
      "group_id": "knowledge返回的实际group_id",
      "layer": "origin",
      "direction": "mixed",
      "card_refs": ["knowledge返回的卡片ID@版本"]
    }
  ]
}
```

card_refs 与该主张的 knowledge_card_refs 一致。每组至少引用其 question 规则卡，字典卡只能补充，不能独自支撑主判断。basis_refs 使用这些卡的 fact_requirements，不手工拼路径；同时写具体 counter_reading 和 conditions。阶段主答的 layer 必须与所问层一致。primary_claim_id 指向的主张覆盖全部候选组。

formal_authority 的 unknown 表示“不能由盘判断正式决定”，不是暗示不会晋升。现实通知可通过 observe 记录，行动另引用观察，不把现实审批写成传统盘面预测。字段检查不能判定文章是否对题，仍按下面样例审阅论证。

## 同一张合成盘的三问

样例来自开发仓库的合成输入，不是咨询资料或预测效果。其官禄宫廉贞、天府、文曲化忌；命身在紫微；财帛武曲化禄、天相。下列“统筹、资源管理、执行”分别采用既有单星卡的短主题，合读只是项目编者的条件式讨论，不是新古诀。

**牵头还是管人（role_fit）：** 更值得先谈清项目牵头的范围，而不是直接把统筹主题当成人员管理权。官禄与命身的相关主题可以一起讨论职责，财帛仍保留亲自抓执行的读法。若实际岗位有招人、考核与培养责任，再按这些职责比较；盘不能证明个人胜任或应获头衔。

**加活是不是已经获批升职（formal_authority）：** 无法据此认定。盘面职责主题不能区分“已经批准”与“尚未批准”；请核实决定人、评审条件和生效安排。这个问题不给倾向分，也不把化权当任命记录。

**亲自交付还是协调资源（delivery_balance）：** 在确有授权和接手人的前提下，可先试将一项交付交给他人、自己把关资源和验收，而不是一下停掉亲自交付。这里比较官禄的资源责任与财帛的执行主题；没有接手人时，短期建议会改变，不推定用户已有下属。

以上三段需要不同论证。遮掉题干后，读者应能说出它分别解决的是责任形式、组织事实还是工作分工；只改标题不算完成。若关键事实不在盘面，必须撤回对应解释。

---

<!-- source: skills/analyze-ziwei/references/reading-rules.md -->

# 全盘的主题取证

用户要求整盘或阶段综合阅读，冻结 `interpretation.domain: general` 后读本页及 [回答要求](https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-ziwei/references/answer-guide.md)。专题仍按 [领域地图](https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-ziwei/references/domain-map.md)选择资料；事业窄问沿用 [career-reading.md](https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-ziwei/references/career-reading.md) 的 focus，不能以 general 绕开正式授权或候选检查。

规则登记在 [reading-rules.json](https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-ziwei/knowledge/reading-rules.json)。它们是项目编写的比较程序，来源是本项目 [解释工作流](https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-ziwei/references/interpretation-workflow.md) 对宫位、三方四正、命身和四化的使用约束；星曜词义继续沿用 [cards.json](https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-ziwei/knowledge/cards.json) 的来源。未引用新的古诀，不把项目读法写成获认证的古籍组合断语。宫位关系开启一个问题，不自动决定方向。

## roles：能力发挥与职责

命身、官禄、财帛分别回答惯常着力点、工作内容、产出与资源交换。以实际主辅曜、亮度、四化及官禄三方四正，区分专业交付、项目接口、资源协调和人员管理。挑最能区分读法的组合，给一个主读法及它的代价；资深执行是“统筹”主题的重要竞争读法。不能把命身或化权当成岗位任命、能力测验或已有下属。

## resources：获得与保留

财帛及三方四正为主，官禄说明投入来源；田宅补充长期资源安排，福德补充主观满足与恢复，二者都不自动等同储蓄。分开争取资源、承担成本、保留回报。有些盘只能支持其中一项，就只断这一项。资源活跃可能同时意味着周转、成本和责任；没有组合及现实收支依据时，不断富有、破财或资产规模。

可引导用户观察收入变化之后，时间、返工和持续义务是否也变化。无现实背景只能提出观察点，不编造合同、家庭负担或支出事实。

## relationships：期待与安排

以夫妻宫及三方四正对读其对宫官禄，命身和福德作背景。先看组合支持冲突、协同还是尚不能区分，不因“夫妻对官禄”就模板化地断工作挤占感情。讲自己如何表达承诺、分配投入或修复安排，不把宫位变成对方品性。单身或关系状态未知时用条件句，不虚构失约或过去恋情。

## time-layers：新增条件

固定本命，依次看所给大限、流年的实际宫位映射、四化和 `applicability`。异层四化保留星名、类型、出处和落点：本命禄与大限忌可以分别描述长期着力与阶段牵制，不抵消、不合成双倍吉凶。每个阶段判断说明相对本命改变哪一点。

流年仍是目标日期所属农历年周期；既不扩大为完整公历年，也不下钻至流月流日。与八字年界不同就分别归属，不叫两法同年互证。

## 绑定与旧路径

general 的 `knowledge` 增加按主题、候选组和层级绑定的程序卡及 `reading` 上下文；没有新增草稿字段，也没有替代事业焦点的 `ziwei_evidence` 协议。引用程序卡时，主张需要具体反证和条件，引用卡列出的精确宫星与映射，不用整盘路径作捷径。主答引用新卡就要覆盖所有候选的当前层。候选给相反读法时正文保留冲突、主答不可判，不评分；引用校验不能自动识别这类语义冲突。

旧 general 字典卡草稿、domain-only 事业和五种事业 focus 保持各自契约。无执行工具的网页按可见资料做同样比较，不能伪造卡实例、工具校验或候选覆盖成功。

---

<!-- source: skills/analyze-ziwei/references/domain-map.md -->

# 十二宫领域地图

宫位是传统分类入口，不是现实人物或事件的事实标签。每个结论都要结合目标宫、三方四正、命/身背景、运限与四化，并检查反证。

| 宫位 | 现代中性领域 | 本方法解释范围 | 非本方法输出 |
|---|---|---|---|
| 命宫 | 自我角色与惯常应对 | 自我表达、决策偏好、角色重心 | 固定人格诊断、道德品质、宿命标签 |
| 兄弟宫 | 同辈与横向协作 | 同辈沟通、资源协调、支持边界 | 兄弟姐妹数量、寿命、疾病或祸福 |
| 夫妻宫 | 亲密关系中的自身模式 | 期待、表达、承诺、边界、冲突修复 | 伴侣品德、出轨、性行为、必婚或必离 |
| 子女宫 | 照护、创造与传承 | 照护方式、作品/项目投入、与晚辈互动 | 生育能力、子女数量/性别、孕产结果、子女命运 |
| 财帛宫 | 金钱行为与资源配置 | 收支关注、预算、现金流习惯、资源交换 | 投资收益、价格走势、借贷批准、赌博结果 |
| 疾厄宫 | 身心负荷与照护行为 | 作息、压力观察、就医准备、自我照护 | 疾病、器官、诊断、治疗、寿命、意外 |
| 迁移宫 | 外部环境与移动适应 | 异地适应、变化承受、外部机会的现实条件 | 唯一吉方、指定城市、出行成败或事故 |
| 交友宫 | 网络、协作与授权 | 团队互动、合作边界、授权与求助方式 | 内鬼、背叛、犯罪、他人隐蔽动机 |
| 官禄宫 | 工作角色与长期投入 | 职责偏好、组织环境、能力使用、发展议题 | 录用、晋升、解雇、考试、收入的确定结果 |
| 田宅宫 | 居住环境与家庭资源 | 居住需求、家庭协商、资产文件与维护清单 | 房价、交易时机、产权结论、结构或电气安全 |
| 福德宫 | 主观满足与恢复方式 | 休息、注意力、意义感、恢复习惯 | 抑郁、焦虑、人格障碍、自杀风险等临床判断 |
| 父母宫 | 原生家庭与权威互动 | 支持渠道、代际沟通、制度/权威关系 | 父母寿命、疾病、品德、因果或“克亲” |

“仆役宫”等旧称统一映射为交友/协作领域。古籍中的身份等级、性别规范、身体污名、贞洁判断和灾祸标签不直接进入现代输出。

## 领域组合

### 事业

以官禄宫为目标，结合其三方四正，并读取命宫/身宫、迁移宫和财帛宫中与工作角色及资源方式直接相关的结构。财帛内容使用 `finance-habits` 配置。

同为事业也要区分命题：职责适配优先官禄与命身，交付分工优先官禄与财帛，环境选择才重点对读迁移；正式授权须独立的现实来源，盘不能证明批准。阶段问题要引用对应大限或流年。可选 focus 的完整取证规则见 [career-reading.md](https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-ziwei/references/career-reading.md)。

### 关系中的用户自身模式

以夫妻宫为目标，结合其三方四正，并读取命宫/身宫、福德宫及交友宫中与表达、边界和支持网络相关的结构。只讨论用户可观察和可调整的部分。

### 迁移与环境

以迁移宫为目标，结合其三方四正，并读取命宫/身宫、官禄宫和交友宫中与适应、工作环境和外部协作相关的结构。地点选择必须回到成本、资格、支持网络与客观机会。

### 阶段主轴

先看大限和流年落入哪些宫位及四化如何连接本命结构，再选出证据最集中的两至三个领域。不得把十二宫逐宫写成事件清单。

## 结论门槛

领域结论至少包含：

1. 目标宫事实；
2. 三方四正中的支持结构；
3. 运限/四化如何改变关注点；
4. 至少一项相反或缓和证据；
5. 候选盘是否稳定；
6. 与现实基线相符或冲突之处。

任一关键环节缺失时，降低结论强度或明确不可判断。

---

<!-- source: skills/analyze-ziwei/references/profiles.md -->

# 分析配置

## 目录

- [排盘 profile ziwei-core-true-solar-v2](#排盘-profile-ziwei-core-true-solar-v2)
- [核心解释配置 ZWDS-V1](#核心解释配置-zwds-v1)
- [流派配置](#流派配置)
- [时间配置](#时间配置)
- [正式领域配置](#正式领域配置)
- [领域转译配置](#领域转译配置)
- [选择规则](#选择规则)

## 排盘 profile `ziwei-core-true-solar-v2`

从出生资料生成命盘时只使用此 profile。它接受 `ziwei.input.v2`，输出 `ziwei.facts.v2`，具体配置冻结在 `scripts/profiles/ziwei-core-true-solar-v2.json`。

### 固定实现

- 引擎：iztro `2.5.8` 的内置 UMD；artifact SHA-256 为 `4b8eca323e5d4291471567c62255a2166471c55c77ebe8f0d2d38240e69d12b1`；
- 语言：`zh-CN`；盘型：`heaven`；算法：`default`；
- 时间口径固定为 `true_solar`；只接收可靠外部来源已解析的真太阳日期与时间／时辰，不内置换算或近似公式；
- 原始民用日期时间、IANA 时区、地点和经度只保留为来源，绝不作为排盘选择器；`civil_fallback=false`；
- `year_divide=normal`、`horoscope_divide=normal`、`age_divide=normal`；输出将年龄标为虚岁，并将年度边界记录为农历新年；
- 晚子时 `day_divide` 缺省为 `forward`；输入不确定时可并列 `current` 与 `forward`，不得静默选择；
- 出生选择器固定使用换算来源解析出的真太阳公历日期；原始记录只有农历时，须先由可追溯来源完成历法解析和真太阳时换算；
- 十二宫、三方四正以及主星／辅星／杂曜集合由 iztro `2.5.8` 固定生成；四化和庙旺表使用该版本默认映射；
- 只导出原局、大限、流年；不导出小限、流月、流日或流时；
- 目标基准为 date-only 真太阳日期；引擎接口所需 `target_cycle_time_index=0` 只作大限／流年定位坐标，不具有流日或流时解释含义；
- 每个候选在独立 VM 中载入引擎，避免一个候选的全局配置影响另一个候选。

此 profile 是明确的计算协议，不是传统流派真实性或现实预测效度声明。内置引擎生成的盘固定记为 `P1`，不能只因计算成功升为 `P2`。

`birth.true_solar.status` 或 `target.true_solar.status` 为 `unresolved`，或只给 civil 记录而省略 `true_solar` 时，CLI 返回结构化 `status=insufficient_input`、缺失字段和下一步，不调用排盘引擎。`resolved` 只接受一个选择器，`candidate_set` 至少接受两个；候选笛卡尔积最多 64 组。

### CLI

在 Skill 根目录执行：

```text
node scripts/ziwei-cli.mjs < INPUT_JSON
node scripts/ziwei-cli.mjs --input INPUT_FILE
```

根对象只接受 `schema_version`、`profile_id`、`birth` 和 `target`：

| 字段 | 约束 |
|---|---|
| `schema_version` | 固定为 `ziwei.input.v2` |
| `profile_id` | 必填且固定为 `ziwei-core-true-solar-v2` |
| `birth.gender` / `algorithm_gender` | 二选一；只接受算法所需的 `male/female` 或 `男/女`，不代表性别认同 |
| `birth.civil` | 原始公历日期、民用时间、IANA 时区、可选 UTC offset、地点和经度；只作来源 |
| `birth.true_solar` | `status`、`verification_status` 及含真太阳日期与 `local_time` 或 `time_index` 的选择器；工具核验时另含来源／profile／版本 |
| 可选候选 | `late_zi_policy(_candidates)`；晚子时值只用 `current` 或 `forward` |
| `birth.source_grade` | `B1` 或 `B2`；省略时保守记为 `B1`；只描述原始出生记录 |
| `target.civil` | 原始公历日期、IANA 时区、可选 UTC offset、地点和经度；date-only，不接收目标时刻 |
| `target.true_solar` | `status`、`verification_status` 及 date-only 真太阳日期选择器；工具核验时另含来源／profile／版本，用于确定目标大限与流年周期 |

出生 `time_index` 使用 0 至 12：0 表示早子时，1 至 11 依次表示丑至亥时，12 表示晚子时。它必须是工具核验或用户明确声明的真太阳时辰，不能由 CLI 从民用钟点直接取得。

每个已解析真太阳时对象必须披露 `verification_status=tool_verified|user_declared`。`tool_verified` 强制提供工具 `provider`、`profile_id` 与具体 `version`；`user_declared` 可省略 `conversion_source`，CLI 会如实规范化为 `provider=user`，`profile_id/version/access_date=null`，不得伪造工具信息。CLI 仅检查结构和来源完整性，不能替代对来源可靠性的审查。

`target` 必须显式给出已解析真太阳日期，因为事实层固定生成原局、大限和流年，不能让引擎以运行时当前日期作为隐藏默认值。即使用户只问本命，也给出分析基准日，并在解释层只读取 `origin`。基准日早于候选出生公历日或尚未进入有效大限时，CLI 明确报错，不生成负年龄或空大限事实。

## 核心解释配置 `ZWDS-V1`

V1 将紫微斗数作为传统解释与反思框架，使用十二宫领域地图、本命、大限和流年。它不把命盘当作已证实的现实预测模型，也不从命盘发现隐蔽事实。

核心证据单元为：

```text
目标宫 + 三方四正 + 命/身背景 + 对应四化 + 时间层 + 反证
```

缺少目标宫之外的结构证据时，不形成领域结论。星曜名称、单颗星、单一宫位、单个四化或一句古诀都不能独立定性。

## 流派配置

### 来源保持

用户提供完整命盘但未指定流派时，保持原排盘来源的星曜、四化与宫位映射，不擅自混入其他体系。把无法识别的扩展规则留空。

### 明示流派

用户明确指定流派时，整次分析使用同一规则集，并声明：

- 星曜集合；
- 四化表；
- 三方四正及宫位映射规则；
- 大限和流年叠加规则；
- 未纳入的扩展技法。

不同流派结论不兼容时并列呈现，不合并成“综合准确答案”，也不根据用户经历挑选更顺耳的一派。

## 时间配置

### `natal`

用于稳定的领域结构与用户自身模式。先完成本命结构，再讨论其他时间层。

### `decade`

用于大限阶段的资源重心、角色变化和需要适应的领域。大限只能激活或改变关注重点，不能改写本命。

### `annual`

用于目标真太阳日期所落入的农历流年周期之阶段主轴和观察项。`ziwei-core-true-solar-v2` 的 `horoscope_divide=normal`，流年从农历正月初一切换，到下一次切换前结束；同一公历年通常横跨两个流年周期。

用户只给“某公历年”时，先让用户选择一个具体目标日期／农历流年，或在可靠历法确定农历新年边界后分段。不得用年中或当前日期的一张流年盘代表完整公历年。流年不下钻到流月、流日或流时，也不承诺具体事件发生。

V1 不使用小限、流月、流日或流时，不以任何变体绕过该限制。

## 正式领域配置

### `career-self`

分析用户自己的工作角色、能力使用方式、组织互动、职业环境适配和阶段重心。输出范围不包括录用、晋升、解雇、考试或薪酬结果。

### `relationship-self`

分析用户在亲密关系中的期待、表达、边界、冲突处理和资源分配模式。输出对象是用户自身的互动结构，不扩展为他人的隐蔽信息或确定的婚离事件。

### `migration-environment`

分析用户对外部环境、异地、变化、网络和移动性的适应主题。输出是环境主题与现实条件，不指定唯一城市、国家或出行结果。

### `stage-axis`

整合本命、大限和流年，提炼当前阶段最值得关注的两至三个领域及现实观察项，不生成全年事件清单。

## 领域转译配置

### `finance-habits`

财帛宫转译为收入结构关注、预算、现金流、消费/储蓄习惯和风险承受边界，不计算资产价格、收益、买卖或借贷结果。

### `home-planning`

田宅宫转译为居住需求、家庭资源协商、文件检查和环境规划，不计算房价、交易时机、产权或工程状态。

### `wellbeing-routine`

疾厄宫转译为作息、压力负荷、就医准备和自我照护主题，不映射具体疾病、器官、诊断、疗效、寿命、孕产或精神状态。

## 选择规则

1. 优先选择一个正式领域配置；只有问题确实跨域时才增加第二个。
2. 先确定时间层，再读取所需宫位，不为“完整”堆叠全部星曜。
3. 领域转译配置只产出对应的行为与规划主题，不扩展为事件或事实结论。
4. 现实事实与命盘解释冲突时，以现实证据为行动依据。

---

<!-- source: skills/analyze-ziwei/references/interpretation-workflow.md -->

# 解释工作流

## 1. 固定范围

整盘默认 general，先读 [reading-rules.md](https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-ziwei/references/reading-rules.md) 的主题比较；不要为简短而只讲事业。专题保留领域范围，单事直接回答选项。各领域有证据就给不同判断，无依据就明确缺项，不按十二宫填表。

事业窄问题先按 [career-reading.md](https://github.com/endview/metaphysics-skill-true-solar/blob/main/skills/analyze-ziwei/references/career-reading.md)识别职责适配、正式授权、交付分工、环境选择或阶段重心，再冻结可选 focus。不能只因同属事业就使用同一套论证。用户要概览时仍允许 domain-only，不强拆二选一。

先明确领域、时间层和用户期待的产出。V1 只处理本命、大限与流年，只回答事业、关系中的用户自身模式、迁移环境或阶段主轴；财务、田宅、疾厄只转译为相应的行为与规划主题。超出 V1 的时间层、领域或技法不自行扩展。

## 2. 建立输入链

按 `input-contract.md` 标注 `B/P` 等级、`time_basis=true_solar`、原始民用记录、`verification_status`、真太阳时换算来源／profile／版本、排盘来源、流派、四化表和边界参数。先确认出生与目标真太阳时均已解析；任一为 `unresolved` 时返回 `insufficient_input` 并引导换算或直接提供已换算结果，不使用民用时回退。`user_declared` 结果允许执行但保留未独立核验限制。存在合理候选盘时保留全部候选，不自动校时。

## 3. 冻结事实层

按 `facts-schema.md` 建立本命事实。只记录宫位、星曜、身宫、四化、三方四正与时间映射；不在事实层写性格、吉凶或事件。

先完成并冻结本命，再依次叠加大限和流年。后层只能说明关注重点如何变化，不得回写本命事实。

## 4. 选择目标宫与配置

从 `profiles.md` 选择一个主领域配置和必要时间层，再按 `domain-map.md` 选择目标宫。只加载支持该问题所需的相邻结构。

每个候选结论都使用同一证据框架：

```text
目标宫 → 三方四正 → 命/身背景 → 四化连接 → 大限 → 流年
```

若仅有单星、单宫、单一四化或一句古诀，不输出领域结论。

深化模式使用 knowledge.evidence 中的实际值与精确路径。relations 的关系键不等于实际宫名；空宫仍记空宫，参考对宫时保留实际出处。解释规则是项目编写的比较程序，星曜标签沿用原来源，不把它包装成已认证的古籍组合断语。

## 5. 构造正反证据

为每项结论分别写：

- 支持它的盘面结构；
- 削弱、限制或指向另一解释的结构；
- 结论成立需要的现实条件；
- 哪些已知事实与它不一致；
- 在不同候选盘下是否保持。

不同解释都满足规则时并列，不把含混词扩张成“都算对”，也不以叙事流畅度决定真假。

## 6. 叠加时间层

### 本命

描述较稳定的领域结构和可反思模式，不写终身定论。

### 大限

描述阶段资源重心、角色变化和适应任务。先说明它与本命哪些结构相接，再给阶段性含义。

### 流年

只说明目标真太阳日期所属农历流年周期内哪些主题更值得观察、哪些现实条件会放大或缓和它。目标 date-only 基准用于选定周期；profile 固定的引擎时辰仅作定位坐标，不把结论缩小为流月、流日、流时或确定事件，也不外推成完整公历年。

## 7. 比较候选盘

按 `candidate-sensitivity.md` 用同一问题、配置和事实模板比较。先写稳定项，再写敏感项；关键建议随候选盘反转时，标为不可判断。

## 8. 建立现实基线

在行动建议前列出当前现实证据，例如用户可控制的资源、已有行为、客观约束、专业信息和可观察结果。命盘只提供待观察的传统假设。

现实证据与命盘叙事冲突时：

1. 不修改盘面解释去迎合；
2. 不否定现实事实；
3. 以现实证据决定行动；
4. 把冲突列为降低结论强度的理由。

## 9. 转为行动

每个建议都应在不采信紫微斗数时仍然明确、可执行并可复盘。优先给用户自身能调整的沟通、规划、资料收集与复盘动作。

## 10. 语言过滤

保留必要技术名词，但将古籍解释转换为现代中性语言：

- 不用“克亲”“败家”“淫”“孤寡”“残疾”“贱”“小人”等词给人定性；
- 不把传统性别角色当作现实规范；
- 不把煞曜名称直接翻译成灾祸；
- 不把福祸词汇写成确定事实；
- 不用恐吓、羞辱或宿命措辞推动行动。

首段直接给出所问问题的主判断和适用范围。传统解释与现实事实分开，说明哪项反证降低判断强度；不在每句前重复“若用于反思”等套语。资料不足时明确缺项，不能用模糊措辞填满篇幅。完整答复要求见 answer-guide.md。

---

<!-- source: skills/analyze-ziwei/references/candidate-sensitivity.md -->

# 候选盘敏感性

## 何时保留候选盘

出现以下任一情况时，不选定唯一盘：

- 工具核验或用户明确声明的真太阳时范围跨越时辰或换日边界，或子时换日口径不明；明确解析为一个不跨边界的真太阳时辰时，不因原始民用钟点靠近边界而额外生成候选；
- 原始民用日期时间、时区、历史 UTC offset、地点、经度或真太阳时换算来源存在合理候选；
- 不同可靠来源产生不同命宫、身宫、星曜、四化或运限映射；
- 同一排盘 profile 的可选参数会改变当前问题的关键结构；
- 命盘截图缺字或宫位信息不全。

## 候选标签

每张候选盘记录：

- 候选编号；
- 产生该盘的真太阳时选择器、换算来源／profile／版本和其他参数组合；
- 来源和 `B/P` 等级；
- 与其他候选不同的事实字段；
- 尚无法解决的原因。

不得用“较符合用户经历”作为升高等级的理由。

`birth.true_solar.status=candidate_set` 或 `target.true_solar.status=candidate_set` 表示一组已解析的边界候选，不代表概率分布；其 `verification_status` 必须随结果披露。`status=unresolved` 不是候选盘：它返回结构化 `insufficient_input` 和换算所需下一步，不能把 civil 时间当作一个临时候选。

## 比较步骤

1. 出生候选组内部使用同一出生换算 profile，目标候选组内部使用同一目标换算 profile；所有组合使用同一排盘 profile、流派配置、目标领域和时间层。出生与目标可分别披露不同的核验状态和来源。
2. 比较命宫、身宫、目标宫、三方四正、相关星曜及四化。
3. 分别叠加相同的大限和流年范围。
4. 提取所有候选共同支持的结论。
5. 标出强度变化、主题变化和方向相反之处。
6. 判断差异是否会改变现实行动。

只比较与当前问题有关的结构，避免为不相关星曜制造额外分支。

在事业深化模式中，primary_claim_id 对应的主张使用 ziwei_evidence.candidates 逐组覆盖实际不同的事实盘。每组附 direction、layer 和该组规则卡引用。组内重复参数不会成为额外支持票；主答遗漏一组、借用别组卡或把本命冒作阶段证据均应拒绝。两组分别 supportive 与 cautionary，或关键组 unknown 时，主答 unknown，倾向分省略或 null。

## 不同 profile 或流派

同一出生候选组内若使用不同出生换算 profile，或同一目标候选组内使用不同目标换算 profile，应拆成独立 profile 分支。不同排盘 profile 或流派也必须分别冻结输入与规则、独立生成事实层，再并列呈现；不得计算共同候选覆盖率，也不得用本页的稳定性标签把不同规则合成一张盘。

## 稳定性标签

| 标签 | 条件 | 输出方式 |
|---|---|---|
| 稳健 | 所有合理候选在领域方向和行动边界上相同 | 可输出共同结论，并保留输入限制 |
| 敏感 | 主题相同，但强度、阶段重点或解释路径不同 | 先写共同项，再并列差异，不给精细应期 |
| 不可判断 | 关键领域或行动建议在候选间相反，或必要事实缺失 | 不选赢家，只说明需要何种原始资料才能缩小范围 |

整体结论不得超过最弱相关候选的可信度。

## 禁止自动校时

不得根据性格印象、已知事件、关系经历、职业或用户偏好反向挑选出生时辰。这样会把解释结果重新当作输入，造成循环。

历史资料只能作为现实背景或帮助用户查找原始记录的线索，不能证明某张候选盘正确。用户后来取得出生证明、医院记录、家属一致记录或更可靠历算资料时，才更新输入等级并重新建立事实层。

## 输出最小化

只向用户展示：

- 产生分歧的关键参数；
- 稳定结论；
- 会改变理解或行动的差异；
- 当前最合理的下一步资料获取方式。

不要倾倒每张候选盘的全部宫星，也不要用更多解释掩盖无法确定。

---

<!-- source: skills/analyze-ziwei/references/facts-schema.md -->

# 事实层结构

## 目录

- [目的](#目的)
- [顶层封装](#顶层封装)
- [候选与归并](#候选与归并)
- [哈希语义](#哈希语义)
- [用户给定命盘](#用户给定命盘)

## 目的

事实层只保存输入、协议、真太阳时来源、候选参数和按已声明协议计算出的盘面结构，不写性格、吉凶、事件或行动结论。CLI 的输入版本为 `ziwei.input.v2`，输出版本为 `ziwei.facts.v2`。

同一输入、同一 `ziwei-core-true-solar-v2` profile 与相同运行环境应产生相同规范化输出。跨运行环境比较盘面时使用候选组的 `chart_hash`，不要把包含运行时元数据的 `result_hash` 当作现实效度或预测准确率。

## 顶层封装

```text
schema_version
status
facts_available
source
engine
profile
input
candidates
missing_fields
follow_up_needed
hash
result_hash
```

### `source`

- `birth_grade`：`B1` 或 `B2`；CLI 缺省保守记为 `B1`；
- `chart_grade`：CLI 单一可追溯引擎生成时固定为 `P1`，不得自行升为 `P2`；
- `chart_source`：记录为内置计算引擎；
- `tool_or_source_version`：固定记录 iztro 版本；
- `school`：记录 profile 声明的算法配置；
- `time_basis`：固定为 `true_solar`；
- `time_provenance`：分别记录出生和目标的原始民用记录、`verification_status=tool_verified|user_declared`、换算来源、解析状态与选择器数量；
- `calendar_assumptions`：记录民用字段仅作来源、禁止回退、年界、运限边界及候选维度；
- `unresolved_fields`：记录出生资料不确定性、真太阳时候选集及仍在变化的候选参数。

已解析但 `verification_status=user_declared` 时仍可生成事实盘，同时把相应 verification 路径放入 `unresolved_fields`，表示该真太阳时结果尚未由工具独立核验；这不等同于 `status=unresolved`。

`status=ok` 时 `facts_available=true`、`engine` 有值且候选组包含事实盘。`status=insufficient_input` 时 `facts_available=false`、`engine=null`、候选为空；`source.time_provenance` 保留 civil 输入与 `resolution_status=unresolved`，`missing_fields` 和 `follow_up_needed` 指出怎样取得可靠真太阳时。该状态不是技术错误，也不会调用排盘引擎。

`P1` 只表示计算来源与参数可追溯，不表示现实预测已经得到验证。只有按 `input-contract.md` 的独立来源条件完成核对，解释层才可另行记录 `P2`。

### `engine` 与 `profile`

`engine` 保存引擎名称、版本、vendor 完整性摘要及 Node/ICU/时区数据版本。`profile` 原样保存 `ziwei-core-true-solar-v2` 的冻结配置。具体值见 `profiles.md` 与 `scripts/profiles/ziwei-core-true-solar-v2.json`。

### `input`

`input` 是规范化后的计算输入，包括：

- `birth.civil`：原始公历日期、民用钟点、IANA 时区、可选 UTC offset、地点和经度，仅作来源；
- `birth.true_solar`：`time_basis=true_solar`、换算来源及已解析出生选择器；
- `target.civil`：原始目标日期、IANA 时区、可选 UTC offset、地点和经度，仅作来源；
- `target.true_solar`：换算来源及 date-only 真太阳目标选择器；
- `interpretation_contract`：明确引擎只消费已解析真太阳时，civil 字段不得作为排盘选择器，CLI 不计算近似太阳时且 `civil_fallback=false`。

不得从规范化结果反推用户未提供的地点、历史夏令时或真实出生时刻。

## 候选与归并

`candidates` 包含：

- `requested_count`：参数组合数量；
- `accepted_count`：成功生成事实盘的候选数量；`status=ok` 时与 `requested_count` 相等；
- `unique_chart_count`：去重后的事实盘数量；
- `items`：每个参数候选的维度、候选标识和对应盘面哈希；
- `groups`：按完整事实盘归并后的候选组；
- `comparison`：候选维度，以及原局、大限、流年三个范围是否稳定。

候选参数只来自同一排盘 profile 内的出生真太阳时选择器、目标真太阳日期选择器与 `late_zi_policy`。维度明确记录出生／目标选择器标识、真太阳日期、出生时辰以及晚子时规则。不同排盘 profile 或流派不得放入同一候选集合。

同一个 `birth.true_solar.resolved_candidates` 数组共享其出生换算来源／profile；同一个 `target.true_solar.resolved_candidates` 数组共享其目标换算来源／profile。出生与目标属于两个独立时点，允许分别披露不同的核验状态和来源。引擎不参与换算，也不从 civil 字段派生候选。`unresolved` 时返回结构化 `insufficient_input` 且不生成候选；声称 `resolved`／`candidate_set` 却缺失来源或选择器结构无效时视为协议错误。任一已声明候选在计算阶段失败时，整个 CLI 失败且不返回部分事实盘，避免静默丢弃候选。

每个 `groups[].facts` 使用以下结构：

```text
target
origin
decadal
yearly
```

### `target`

记录请求的 date-only 真太阳日期、`time_basis=true_solar`、目标粒度、profile 固定的引擎定位时辰及引擎返回的公历和农历日期。固定时辰没有用户时刻语义，只用于确认大限和流年所对应的目标日期，不产生流月、流日或流时解释。

### `origin.natal`

记录：

- 已解析真太阳日期／时辰，以及引擎返回的公历、农历、干支日期与时辰；
- 命宫、身宫地支；
- 命主、身主；
- 五行局；
- 算法性别参数、生肖、星座和引擎时辰范围。

这些是传统排盘结构，不是关于人格或命运的现实事实。

### `origin.palaces[12]`

每宫统一记录：

- `index`、规范宫位 `id`、来源宫名；
- 宫干、宫支、是否身宫、是否来因宫；
- `stars.major`、`stars.minor`、`stars.adjective`；
- 十二长生、博士十二神、将前十二神、岁前十二神；
- 该宫的大限年龄范围与干支。

星曜记录名称、类型、作用层、庙旺标签及四化标签。星曜分组和名称中的褒贬字样不直接代表现实好坏。

### `origin.relations`

为十二宫分别记录目标宫、对宫及两个三合宫。这里的 `wealth` 与 `career` 是引擎对两组三合位的结构字段名；解释时仍须按当前目标宫的三方四正读取，不得把字段名直接翻译成财运或事业事件。

### `decadal`

记录目标日期所在大限的：

- 宫位索引、干支及十二宫映射；
- 四化星曜与该层流曜；
- 三方四正关系；
- `applicability.age_range`、`target_nominal_age`、`age_basis=nominal_age` 与范围来源。

大限层只能说明阶段关注重点，不得覆盖或改写原局事实。

### `yearly`

记录目标真太阳日期所属农历流年周期的：

- 宫位索引、干支及十二宫映射；
- 四化星曜、该层流曜及年度装饰星；
- 三方四正关系；
- `applicability.target_solar_date`、`target_solar_year`、`effective_year_ganzhi`、`target_nominal_age`、虚岁口径和年度边界规则；
- `applicable_cycle=target_date_lunar_year_cycle` 与 `full_gregorian_year=false`，防止把目标日所在周期外推成完整公历年。

`target_solar_year` 只索引目标日期的公历年份，不是解读的完整公历年范围。具体流年宫位以返回干支、农历日期与冻结的 `horoscope_divide` 共同确定。

## 哈希语义

- `candidate_id`：候选参数维度的规范化 SHA-256；
- `chart_hash`／`group_id`：单个完整事实盘的规范化 SHA-256；
- `result_hash`：连同来源、引擎、运行时和候选比较信息在内的整个输出摘要。

哈希只用于重现、归并和发现差异，不代表命中率、可信度、吉凶强度或概率。

## 用户给定命盘

用户直接提供命盘时，不伪造 CLI 封装。先核对其真太阳时口径和来源，再按来源标为 `P0` 或 `P1`，只保存能够直接确认的宫位、星曜、四化和运限字段；缺项保持未知。民用时或时间口径不明的既有命盘只能转录可见字段，不能形成正式领域结论。只有确需重新排盘且输入达到契约时，才改走 CLI 入口。

---

## 知识卡与边界

这些短卡提供有来源的解释主题，不是预测规则。只选与本盘和问题有关的卡；不可只因一颗星或一个主题就给事件结论。来源审阅不是经验效度认证。

- Brightness, accompanying stars, transformations, palace relationships and the requested time layer can materially change this reading. A single star does not establish a personal trait.
- Hidden thoughts, location, diagnosis, equipment defects, moral worth, or guaranteed events.
- A statistical probability or exact predicted date.
- The opposite reading may apply when actual conditions, other structures, or candidate choices differ.

---

### ziwei.star.1

{"kind":"star","name":"紫微"}

Traditional reflection label: coordination.

来源：[紫微 section](https://iztro.com/learn/major-star)。Author retains source copyright; original very short conceptual paraphrase, no source article redistributed

---

### ziwei.star.2

{"kind":"star","name":"天机"}

Traditional reflection label: planning.

来源：[天机 section](https://iztro.com/learn/major-star)。Author retains source copyright; original very short conceptual paraphrase, no source article redistributed

---

### ziwei.star.3

{"kind":"star","name":"太阳"}

Traditional reflection label: outward contribution.

来源：[太阳 section](https://iztro.com/learn/major-star)。Author retains source copyright; original very short conceptual paraphrase, no source article redistributed

---

### ziwei.star.4

{"kind":"star","name":"武曲"}

Traditional reflection label: practical execution.

来源：[武曲 section](https://iztro.com/learn/major-star)。Author retains source copyright; original very short conceptual paraphrase, no source article redistributed

---

### ziwei.star.5

{"kind":"star","name":"天同"}

Traditional reflection label: comfort.

来源：[天同 section](https://iztro.com/learn/major-star)。Author retains source copyright; original very short conceptual paraphrase, no source article redistributed

---

### ziwei.star.6

{"kind":"star","name":"廉贞"}

Traditional reflection label: self-restraint.

来源：[廉贞 section](https://iztro.com/learn/major-star)。Author retains source copyright; original very short conceptual paraphrase, no source article redistributed

---

### ziwei.star.7

{"kind":"star","name":"天府"}

Traditional reflection label: stewardship.

来源：[天府 section](https://iztro.com/learn/major-star)。Author retains source copyright; original very short conceptual paraphrase, no source article redistributed

---

### ziwei.star.8

{"kind":"star","name":"太阴"}

Traditional reflection label: quiet care.

来源：[太阴 section](https://iztro.com/learn/major-star)。Author retains source copyright; original very short conceptual paraphrase, no source article redistributed

---

### ziwei.star.9

{"kind":"star","name":"贪狼"}

Traditional reflection label: exploration.

来源：[贪狼 section](https://iztro.com/learn/major-star)。Author retains source copyright; original very short conceptual paraphrase, no source article redistributed

---

### ziwei.star.10

{"kind":"star","name":"巨门"}

Traditional reflection label: expression.

来源：[巨门 section](https://iztro.com/learn/major-star)。Author retains source copyright; original very short conceptual paraphrase, no source article redistributed

---

### ziwei.star.11

{"kind":"star","name":"天相"}

Traditional reflection label: coordination and service.

来源：[天相 section](https://iztro.com/learn/major-star)。Author retains source copyright; original very short conceptual paraphrase, no source article redistributed

---

### ziwei.star.12

{"kind":"star","name":"天梁"}

Traditional reflection label: protection.

来源：[天梁 section](https://iztro.com/learn/major-star)。Author retains source copyright; original very short conceptual paraphrase, no source article redistributed

---

### ziwei.star.13

{"kind":"star","name":"七杀"}

Traditional reflection label: decisive action.

来源：[七杀 section](https://iztro.com/learn/major-star)。Author retains source copyright; original very short conceptual paraphrase, no source article redistributed

---

### ziwei.star.14

{"kind":"star","name":"破军"}

Traditional reflection label: restructuring.

来源：[破军 section](https://iztro.com/learn/major-star)。Author retains source copyright; original very short conceptual paraphrase, no source article redistributed

---

### ziwei.transformation.0

{"kind":"transformation","name":"禄"}

Transformation reflection label: increase. It qualifies a star; it is not an independent event.

来源：[Hua Lu](https://iztro.com/learn/mutagen)。Author retains source copyright; original very short conceptual paraphrase

---

### ziwei.transformation.1

{"kind":"transformation","name":"权"}

Transformation reflection label: responsibility. It qualifies a star; it is not an independent event.

来源：[Hua Quan](https://iztro.com/learn/mutagen)。Author retains source copyright; original very short conceptual paraphrase

---

### ziwei.transformation.2

{"kind":"transformation","name":"科"}

Transformation reflection label: recognition. It qualifies a star; it is not an independent event.

来源：[Hua Ke](https://iztro.com/learn/mutagen)。Author retains source copyright; original very short conceptual paraphrase

---

### ziwei.transformation.3

{"kind":"transformation","name":"忌"}

Transformation reflection label: persistent concern. It qualifies a star; it is not an independent event.

来源：[Hua Ji](https://iztro.com/learn/mutagen)。Author retains source copyright; original very short conceptual paraphrase

---

### ziwei.domain.career

{"kind":"domain","domain":"career"}

For career, read the requested palace together with its three-direction/four-correct relations, transformations and selected time layer. Verify actual circumstances separately.

来源：[career](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-ziwei/references/domain-map.md)。AGPL-3.0-only; project-authored abstraction
来源：[Domain interpretation workflow](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-ziwei/references/interpretation-workflow.md)。AGPL-3.0-only; project-authored abstraction

---

### ziwei.domain.migration

{"kind":"domain","domain":"migration"}

For migration, read the requested palace together with its three-direction/four-correct relations, transformations and selected time layer. Verify actual circumstances separately.

来源：[migration](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-ziwei/references/domain-map.md)。AGPL-3.0-only; project-authored abstraction
来源：[Domain interpretation workflow](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-ziwei/references/interpretation-workflow.md)。AGPL-3.0-only; project-authored abstraction

---

### ziwei.domain.resources

{"kind":"domain","domain":"resources"}

For resources, read the requested palace together with its three-direction/four-correct relations, transformations and selected time layer. Verify actual circumstances separately.

来源：[resources](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-ziwei/references/domain-map.md)。AGPL-3.0-only; project-authored abstraction
来源：[Domain interpretation workflow](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-ziwei/references/interpretation-workflow.md)。AGPL-3.0-only; project-authored abstraction

---

### ziwei.domain.relationships

{"kind":"domain","domain":"relationships"}

For relationships, read the requested palace together with its three-direction/four-correct relations, transformations and selected time layer. Verify actual circumstances separately.

来源：[relationships](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-ziwei/references/domain-map.md)。AGPL-3.0-only; project-authored abstraction
来源：[Domain interpretation workflow](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/analyze-ziwei/references/interpretation-workflow.md)。AGPL-3.0-only; project-authored abstraction

---

<!-- source: skills/analyze-ziwei/knowledge/SOURCES.md -->

# Source and licensing review

The cards contain original concise abstractions, not source transcriptions. Sources support how a tradition describes a symbol, never real-world prediction validity. Each card includes source location, limitations and a counter-reading. Project additions are AGPL-3.0-only. Classical texts are public-domain content; no modern editorial text is copied. Modern iztro pages are cited for short conceptual labels only; their full text is not redistributed or relicensed.

Reviewed 2026-09-06. Review is an engineering/source review, not independent empirical or human expert certification.

The v1.3 career-rules.json file contains project-authored comparison procedures, not additional classical star-combination verdicts. Its authoritative guide is references/career-reading.md. Individual star and transformation labels still use cards.json and their existing sources. Rule binding, candidate coverage and layer checks certify reference integrity only; the authored examples are not measured model outputs or real-world prediction validation.

The v1.4 reading-rules.json procedures are project-authored conditional comparisons, documented in references/reading-rules.md and bound at runtime to exact candidate/layer facts. They add no newly transcribed ancient verdicts or commercial articles. Reviewed 2026-12-05 for source attribution, conditions and inference limits; no independent expert or empirical certification. The 102 dictionary/framework cards remain separate from these seven procedures.

---

## 条件比较程序

项目编写的读法。前提只开启比较，不等于格局成立或事件发生；无工具时按可见盘面核对，不伪造程序卡实例。

---

### roles

取证宫位：soul, career, wealth

命身讨论惯常着力点，官禄讨论工作职责，财帛讨论产出与资源交换。以各自实际宫星及官禄三方四正作比较：哪一处支持专业交付，哪一处支持接口、分工或资源责任？选最有区分度的结构给主读法，并说明代价，不把三宫主题合成一个管理天赋标签。

- 同一统筹主题也可体现为资深执行或项目接口；若财帛与命身更强调亲自参与，纯人员管理不是唯一读法。
- 庙旺、辅曜、四化与空宫参考的对宫可能改变单星标签的主次。
- 能力测验、职位、实际权限、必然晋升或应创业。
- 先给职责取舍，再给出处；正式授权仍走现实资料。窄事业问题优先沿用 v1.3 focus。

---

### resources

取证宫位：wealth, career, property, spirit

以财帛及其三方四正讨论争取和调配资源，官禄补充资源从何种投入形成；田宅只补长期安排，福德只补满足与恢复。获得、承担、保留回报是不同问题：各有实际组合证据才分别下判断；不能以财帛一处活跃便断富有，也不能以化忌直接断破财。

- 资源流动可表现为机会，也可表现为成本、责任或周转；实际收支未知时，两者不能由活跃程度区分。
- 长期资源宫位不自动代表储蓄，现实合同、成本和家庭安排可改变留存结果。
- 收入金额、净资产、金融产品推荐、房价、赌博结果或必然亏损。
- 分别回答来源与留存；没有独立留存依据时明确该项不可判，并给一个可观察的收支或责任问题。

---

### relationships

取证宫位：spouse, career, soul, spirit

夫妻宫与其对宫官禄、三方四正对读，命身和福德补充自身投入、期待及恢复方式。只有实际星曜与四化支持重心张力，才谈工作安排与承诺如何协调；若支持协同，则说明在哪些安排下较能相容。对宫关系是取证入口，不是必然冲突。

- 工作与关系也可共享目标和资源，不必然互相妨碍。
- 结构只支持自身互动假设；现实相处方式、单身状态与对方表达均未由宫位确定。
- 伴侣品德、秘密思想、是否出轨、必婚必离、婚期或性别角色义务。
- 给一项可观察的期待或安排问题，不杜撰恋爱经历；无关系背景时用条件句。

---

### time-layers

取证宫位：soul, career, wealth, spouse

冻结本命实际宫星，再读已选大限与流年宫名映射、适用边界及四化落点。同一星曜的生年四化、大限四化、流年四化按来源分开：指出当前层新增或削弱哪一项主题，不能把异层禄忌相抵、加成双倍吉凶或改写原星。

- 异层化象可分别描述长期着力与阶段牵制，不必解释为相互矛盾的事件。
- 映射变化不等于发生调岗、分手或收入变化，仍需实际经历核对。
- 流月流日流时、具体事件日期、完整公历年结论、精确成败概率。
- 主答所问阶段须引用该阶段具体事实；年界保留农历年口径，与八字立春年不可直接叫互证。

---

## 事业问题规则

项目编写的比较程序，不是古籍组合断语或成功率模型。

---

### role_fit

区分项目牵头、人员管理或两种实际工作方式，不用统筹主题替代授权事实。

以官禄实际宫星及其三方四正为主，命身说明应对主题，财帛保留亲自执行与资源责任的竞争读法。分别说明哪些职责与盘面主题可联系；不能据此认定管理天赋、胜任能力或应当获得某个头衔。

- 统筹主题也可能体现为资深执行、项目接口或资源保管，并不必然是人员管理。
- 辅曜、庙旺、四化及候选差异可能削弱主星词典的第一种读法。
- 招聘筛选、职业能力测验、他人任命决定、保证晋升。
- 两种选项没有具体职责差别时，先问会改变选择的一项信息。
- 关键候选给出相反建议时明确不可判，不评分。

---

### formal_authority

区分职责增加与职级、任命、审批已经发生。

把官禄等盘面结构限制在职责主题内。任命、薪酬审批和生效日期不是盘面可观察事实；问其是否已经获批时，传统解释的主判断必须是 unknown，不能用化权充当任命、化禄充当加薪。

- 职责扩大可以先于晋升，也可以始终没有晋升；盘面不能区分组织是否已作决定。
- 是否已批准、领导内心、正式职级、具体薪酬或生效日期。
- 主答明确不可由盘判断；能改变现实判断的是可核实的审批、通知与评审安排。
- 不为未知审批结果给倾向分或百分比。

---

### delivery_balance

比较亲自交付与协调资源，讨论谁接手、谁验收和短期转换条件。

将官禄工作结构与财帛的执行、资源责任对读，命身只作背景。对相同星曜主题分别说明它支持哪种分工；资源管理主题不等于应停止亲自交付，执行主题也不等于永远不能授权。

- 没有授权、接手人或可验收交付时，转协调的现实前提未成立。
- 同一结构可能支持既抓关键交付又协调接口，不能硬造纯管理与纯执行的终身标签。
- 自动推定有下属、实际绩效、必然升职或必须辞职。
- 没有现实分工资料时只给条件式比较，不补造可接手人员。
- 关键候选反转就不作单向建议，不评分。

---

### environment_choice

区分岗位内调整、换组织和地理迁移，比较具体机会的条件。

对读官禄与迁移，再看实际相关的协作网络和命身背景。先说明变化的究竟是职责、组织还是地点；迁移主题不能直接推出应该离职、某公司录用或某城市更吉。

- 外部主题可以通过跨组协作、客户接口或异地项目体现，不必然需要离职或搬家。
- 机会成本、资格和已有支持网络可能改变盘面主题的可行性。
- 具体城市唯一吉凶、录取结果、出行安全、他人隐蔽决定。
- 没有实际备选环境时只讨论比较维度，不替用户虚构一个更好的工作。
- 候选方向反转时不评分。

---

### stage_priority

说明大限或流年相对本命多了什么，哪些变化真正影响当前工作的主判断。

先固定本命宫星，再按实际宫位映射叠加大限和流年；同名星的生年四化、大限四化、流年四化逐层分开。只有来自当前阶段的明确事实才能支持阶段主答，不能只引本命来回答某年。

- 异层化象不同不等于事实自相矛盾；它们处于不同时间层。
- 主星与其四化、同一关系的多个字段不能按独立证据重复计票；层次叠加不自动增强吉凶。
- 流月、流日、流时、具体事件日期、完整公历年结果或成功概率。
- 只给本命而缺阶段层时不执行阶段解读。
- 关键候选对阶段建议相反时明确不可判，不评分。
