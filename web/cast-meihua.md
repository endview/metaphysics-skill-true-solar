# 梅花易数：网页读盘指引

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

<!-- source: skills/cast-meihua/references/interpretation.md -->

# 解读规则

## 解释优先级

依次解释，后项只能补充或限定前项，不得为了故事性推翻前项：

1. **问题与观察期限**：只回答冻结的问题，不扩展到终身命运或未询问领域。
2. **本卦**：描述当前结构、核心张力与可行动条件。
3. **体用和五行关系**：体代表提问者／当前主体，用代表所问之事／外部作用；说明生、克、比和的方向，不把它换算为胜率。
4. **动爻**：定位变化发生的层次或阶段，并说明该爻由阴转阳或由阳转阴。
5. **变卦**：描述按当前条件延续时较可能显现的方向，使用“倾向”“可视为”“若……则……”等条件式语言。
6. **互卦**：只补充内部过程或隐含机制。
7. **错卦与综卦**：分别作为反面张力与换位视角；不得把它们当作新的独立预测。

遇到多义象时列出最多两个与具体问题直接相关的解释，并说明采用哪一个及理由。不要堆砌卦辞、制造全都能对上的叙事，或声称已洞察未提供的事实。

对选项、成本上限、成功标准或事件定义，严格使用起卦前冻结的用户标准。不得在解读后新增“50%维修费”等数字阈值、扩大“有消息”的含义，或用新标准让卦象显得更可执行；缺少标准时先补充信息再起卦。

## 应期

- 起卦前固定输出中的 `timingUnit`；之后不得在分钟、日、月、事件等单位之间切换来迁就结果。
- 起卦前固定 `timingProfile`，只使用以下版本之一：
  - `stage-within-horizon-v1`：把动爻 1 至 6 依次解释为观察期限内的起始、前段、前中段、后中段、后段、收束阶段；只给相对阶段，不伪造日期。
  - `moving-line-count-v1`：以动爻数作为从冻结时点起算的单位数，例如四爻与 `days` 表示“约四个单位后”。若结果超出观察期限，标记超界，不得扩大期限。
- 应期只能落在冻结的观察期限内。若期限表述不足以定位开始／结束点，只给相对阶段，不伪造具体日期。
- 不得另用卦数、体用旺衰或其他临时规则推导时间。若未来增加新规则，必须另立版本并在起卦前选定。
- 期限已过才能复盘。复盘要同时记录吻合与不吻合之处；事后更改单位、边界或事件定义属于追认，不能视为有效复盘。

## 不重复起卦

同一实质问题与期限不因不满意、焦虑、想确认或轻微改写而重起。只有以下情况可新建个案：

- 问题的决策对象或现实条件有实质改变；
- 原观察期限已经结束；
- 能指出首次输入或计算的具体错误。

新建时说明原因并保留旧结果，不挑选较喜欢的一卦。

---

<!-- source: skills/cast-meihua/references/protocol.md -->

# 起卦协议

## 版本原则

- `lunar-time-v2` 与 `numbers-v2` 是不可就地改义的协议标识；两者都显式接受 `civil` 或 `true_solar` 时间口径。旧 `v1` 输入契约不再调用。
- 同一问题、同一观察期限只保留首次有效结果。不得为了满意、一致或更“吉”而重复起卦。
- 起卦前固定问题、观察期限、应期单位、应期规则、`time_basis`、IANA 时区和方法。数字法还要固定原始数字及顺序；看到结果后不得切换口径。
- `civil` 要求恰好一个 `--datetime` 或 `--now`。指定时点使用 RFC 3339 profile：`YYYY-MM-DDTHH:MM:SS[.fraction]Z` 或带 `±HH:MM` 偏移；逐字段验证日期与钟点，并确认偏移能在指定 IANA 时区投影出相同钟面。`--now` 只用于民用时，执行后立即以输出的 instant 与当地钟面冻结。
- `true_solar` 要求原始 `--civil-datetime`、`--true-solar-local-datetime`、IANA 时区、地点、经度与换算来源。原始民用时按上述 RFC 3339 规则验证；真太阳钟面固定为无偏移的 `YYYY-MM-DDTHH:MM:SS`，表示连续当地太阳钟，不是物理 instant，不做 IANA 夏令时缺口或重复时段投影验证。
- 经度使用十进制度且东正西负；换算来源必须能识别具体工具／服务及版本或结果引用。脚本只验证来源已记录，不判断其可靠性，也不计算或近似真太阳时。若可靠来源无法给出唯一换日或时支候选，调用方先冻结一个；无法冻结就返回 `insufficient_input`，不得执行脚本。
- `conversion.wallClockShiftSeconds` 按真太阳钟面字段减民用当地钟面字段计算，跨日期并忽略 UTC offset 变化；它不是两个 physical instant 的差。
- 输出保留协议标识、所选口径及其来源、原始输入、中间算式、原始余数、余零映射和 Node／ICU／CLDR／时区资料；运行时变化可能造成历法差异，不得隐去。

## 公共约定

使用先天八卦数：

| 数 | 经卦 | 三爻（自下而上） | 五行 |
|---:|---|---|---|
| 1 | 乾 ☰ | 阳阳阳 | 金 |
| 2 | 兑 ☱ | 阳阳阴 | 金 |
| 3 | 离 ☲ | 阳阴阳 | 火 |
| 4 | 震 ☳ | 阳阴阴 | 木 |
| 5 | 巽 ☴ | 阴阳阳 | 木 |
| 6 | 坎 ☵ | 阴阳阴 | 水 |
| 7 | 艮 ☶ | 阴阴阳 | 土 |
| 8 | 坤 ☷ | 阴阴阴 | 土 |

取八卦数时先计算非负余数 `r = n mod 8`，`r = 0` 映射为 8；取动爻时 `r = n mod 6`，`r = 0` 映射为 6。必须同时记录原始余数与映射后数值。

六爻始终从下往上编号 1 至 6：下卦为第 1–3 爻，上卦为第 4–6 爻。动爻所在经卦为用，另一静卦为体。

派生卦统一从本卦六爻计算：

- 变卦：只反转动爻阴阳。
- 互卦：本卦第 2、3、4 爻组成下互卦，第 3、4、5 爻组成上互卦，内部仍按自下而上排列。
- 错卦：本卦六爻逐爻阴阳反转。
- 综卦：本卦六爻次序完全倒转。

## `lunar-time-v2`

1. `civil` 使用冻结 instant 在指定 IANA 时区投影出的当地日期与小时；`true_solar` 使用外部来源给出的连续真太阳当地日期与小时。未选口径只作来源，不参与计算。
2. 为避免把真太阳钟面伪装成 instant，也避免夏令时缺口，以所选当地公历日期的 UTC 正午作为只承载日期的 `calendarCarrier`，再由 Node `Intl.DateTimeFormat` 的 `chinese` calendar 取得 `relatedYear`、农历月与农历日。该 carrier 不是起卦时点；时支直接读取所选当地小时。
3. 闰月沿用其数字月序，另记 `isLeapMonth: true`，不额外加一或改序。
4. 年支数由农历 `relatedYear` 计算：子=1、丑=2、…、亥=12；公历／农历年号 2020 对应子年。实现式为 `mod(relatedYear - 4, 12) + 1`。
5. 时支数按所选口径的当地钟点：23:00–00:59 子=1，01:00–02:59 丑=2，依次至 21:00–22:59 亥=12。
6. 上卦原值 = 年支数 + 农历月数 + 农历日数。
7. 下卦原值 = 年支数 + 农历月数 + 农历日数 + 时支数。
8. 动爻原值与下卦原值相同。
9. 上、下卦分别按余八规则映射，动爻按余六规则映射。

`Intl` 和 UTC 正午日期 carrier 是此协议的一部分，不可用第三方农历库或另一个 instant 静默替换。若运行环境不支持 Chinese calendar、月份字段无法解析或 IANA 时区无效，必须失败并停止。

## `numbers-v2`

数字规则不读取时点参与取数，但个案仍须满足所选 `civil` 或 `true_solar` 输入契约，并在结果中保留相应时间上下文。

只接受保持原顺序的正安全整数：

- 两数 `[a, b]`：`a` 为上卦原值，`b` 为下卦原值，`a + b` 为动爻原值；`a + b` 也必须是安全整数，否则停止且不计算余数。
- 三数 `[a, b, c]`：`a` 为上卦原值，`b` 为下卦原值，`c` 为动爻原值。

不要对数字排序、拆位、相加各位、取绝对值或补随机数。两数与三数规则不混用。

## 体用五行关系

五行相生：木→火→土→金→水→木。五行相克：木→土→水→火→金→木。

以体为参照只输出以下五类之一：`比和`、`体生用`、`用生体`、`体克用`、`用克体`。它描述协议内的象征关系，不是成败概率或现实因果。

---

## 知识卡与边界

这些短卡提供有来源的解释主题，不是预测规则。只选与本盘和问题有关的卡；不可只因一颗星或一个主题就给事件结论。来源审阅不是经验效度认证。

- The theme may describe a process or constraint rather than a favorable or unfavorable outcome; the frozen question and body/use relation take priority.
- Hidden thoughts, location, diagnosis, equipment defects, moral worth, or guaranteed events.
- A statistical probability or exact predicted date.
- The opposite reading may apply when actual conditions, other structures, or candidate choices differ.

---

### meihua.hex.1.1

/result/primary/upper/number = 1; /result/primary/lower/number = 1

A possible symbolic theme is initiative.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.1.2

/result/primary/upper/number = 1; /result/primary/lower/number = 2

A possible symbolic theme is careful conduct.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.1.3

/result/primary/upper/number = 1; /result/primary/lower/number = 3

A possible symbolic theme is shared purpose.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.1.4

/result/primary/upper/number = 1; /result/primary/lower/number = 4

A possible symbolic theme is without contrivance.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.1.5

/result/primary/upper/number = 1; /result/primary/lower/number = 5

A possible symbolic theme is encounter.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.1.6

/result/primary/upper/number = 1; /result/primary/lower/number = 6

A possible symbolic theme is dispute.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.1.7

/result/primary/upper/number = 1; /result/primary/lower/number = 7

A possible symbolic theme is withdrawal.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.1.8

/result/primary/upper/number = 1; /result/primary/lower/number = 8

A possible symbolic theme is blocked exchange.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.2.1

/result/primary/upper/number = 2; /result/primary/lower/number = 1

A possible symbolic theme is resolution.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.2.2

/result/primary/upper/number = 2; /result/primary/lower/number = 2

A possible symbolic theme is pleasure and exchange.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.2.3

/result/primary/upper/number = 2; /result/primary/lower/number = 3

A possible symbolic theme is renewal.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.2.4

/result/primary/upper/number = 2; /result/primary/lower/number = 4

A possible symbolic theme is following.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.2.5

/result/primary/upper/number = 2; /result/primary/lower/number = 5

A possible symbolic theme is excessive load.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.2.6

/result/primary/upper/number = 2; /result/primary/lower/number = 6

A possible symbolic theme is constraint.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.2.7

/result/primary/upper/number = 2; /result/primary/lower/number = 7

A possible symbolic theme is mutual response.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.2.8

/result/primary/upper/number = 2; /result/primary/lower/number = 8

A possible symbolic theme is gathering.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.3.1

/result/primary/upper/number = 3; /result/primary/lower/number = 1

A possible symbolic theme is abundance of resources.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.3.2

/result/primary/upper/number = 3; /result/primary/lower/number = 2

A possible symbolic theme is divergent views.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.3.3

/result/primary/upper/number = 3; /result/primary/lower/number = 3

A possible symbolic theme is clarity and attachment.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.3.4

/result/primary/upper/number = 3; /result/primary/lower/number = 4

A possible symbolic theme is addressing obstruction.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.3.5

/result/primary/upper/number = 3; /result/primary/lower/number = 5

A possible symbolic theme is reorganizing vessels.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.3.6

/result/primary/upper/number = 3; /result/primary/lower/number = 6

A possible symbolic theme is unfinished transition.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.3.7

/result/primary/upper/number = 3; /result/primary/lower/number = 7

A possible symbolic theme is temporary residence.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.3.8

/result/primary/upper/number = 3; /result/primary/lower/number = 8

A possible symbolic theme is advancement.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.4.1

/result/primary/upper/number = 4; /result/primary/lower/number = 1

A possible symbolic theme is great force.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.4.2

/result/primary/upper/number = 4; /result/primary/lower/number = 2

A possible symbolic theme is role misalignment.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.4.3

/result/primary/upper/number = 4; /result/primary/lower/number = 3

A possible symbolic theme is fullness.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.4.4

/result/primary/upper/number = 4; /result/primary/lower/number = 4

A possible symbolic theme is awakening movement.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.4.5

/result/primary/upper/number = 4; /result/primary/lower/number = 5

A possible symbolic theme is continuity.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.4.6

/result/primary/upper/number = 4; /result/primary/lower/number = 6

A possible symbolic theme is release.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.4.7

/result/primary/upper/number = 4; /result/primary/lower/number = 7

A possible symbolic theme is small excess.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.4.8

/result/primary/upper/number = 4; /result/primary/lower/number = 8

A possible symbolic theme is readiness.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.5.1

/result/primary/upper/number = 5; /result/primary/lower/number = 1

A possible symbolic theme is small accumulation.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.5.2

/result/primary/upper/number = 5; /result/primary/lower/number = 2

A possible symbolic theme is inner trust.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.5.3

/result/primary/upper/number = 5; /result/primary/lower/number = 3

A possible symbolic theme is household roles.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.5.4

/result/primary/upper/number = 5; /result/primary/lower/number = 4

A possible symbolic theme is increase.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.5.5

/result/primary/upper/number = 5; /result/primary/lower/number = 5

A possible symbolic theme is gradual entry.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.5.6

/result/primary/upper/number = 5; /result/primary/lower/number = 6

A possible symbolic theme is dispersion.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.5.7

/result/primary/upper/number = 5; /result/primary/lower/number = 7

A possible symbolic theme is gradual progress.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.5.8

/result/primary/upper/number = 5; /result/primary/lower/number = 8

A possible symbolic theme is observation.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.6.1

/result/primary/upper/number = 6; /result/primary/lower/number = 1

A possible symbolic theme is waiting and provision.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.6.2

/result/primary/upper/number = 6; /result/primary/lower/number = 2

A possible symbolic theme is limits.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.6.3

/result/primary/upper/number = 6; /result/primary/lower/number = 3

A possible symbolic theme is completed transition.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.6.4

/result/primary/upper/number = 6; /result/primary/lower/number = 4

A possible symbolic theme is difficult beginnings.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.6.5

/result/primary/upper/number = 6; /result/primary/lower/number = 5

A possible symbolic theme is shared well.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.6.6

/result/primary/upper/number = 6; /result/primary/lower/number = 6

A possible symbolic theme is repeated difficulty.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.6.7

/result/primary/upper/number = 6; /result/primary/lower/number = 7

A possible symbolic theme is obstruction.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.6.8

/result/primary/upper/number = 6; /result/primary/lower/number = 8

A possible symbolic theme is association.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.7.1

/result/primary/upper/number = 7; /result/primary/lower/number = 1

A possible symbolic theme is large accumulation.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.7.2

/result/primary/upper/number = 7; /result/primary/lower/number = 2

A possible symbolic theme is reduction.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.7.3

/result/primary/upper/number = 7; /result/primary/lower/number = 3

A possible symbolic theme is presentation.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.7.4

/result/primary/upper/number = 7; /result/primary/lower/number = 4

A possible symbolic theme is nourishment.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.7.5

/result/primary/upper/number = 7; /result/primary/lower/number = 5

A possible symbolic theme is repairing accumulated disorder.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.7.6

/result/primary/upper/number = 7; /result/primary/lower/number = 6

A possible symbolic theme is inexperience.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.7.7

/result/primary/upper/number = 7; /result/primary/lower/number = 7

A possible symbolic theme is stopping.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.7.8

/result/primary/upper/number = 7; /result/primary/lower/number = 8

A possible symbolic theme is erosion.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.8.1

/result/primary/upper/number = 8; /result/primary/lower/number = 1

A possible symbolic theme is open exchange.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.8.2

/result/primary/upper/number = 8; /result/primary/lower/number = 2

A possible symbolic theme is approaching.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.8.3

/result/primary/upper/number = 8; /result/primary/lower/number = 3

A possible symbolic theme is obscured clarity.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.8.4

/result/primary/upper/number = 8; /result/primary/lower/number = 4

A possible symbolic theme is return.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.8.5

/result/primary/upper/number = 8; /result/primary/lower/number = 5

A possible symbolic theme is rising stepwise.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.8.6

/result/primary/upper/number = 8; /result/primary/lower/number = 6

A possible symbolic theme is organized collective.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.8.7

/result/primary/upper/number = 8; /result/primary/lower/number = 7

A possible symbolic theme is humility.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.hex.8.8

/result/primary/upper/number = 8; /result/primary/lower/number = 8

A possible symbolic theme is receptivity.

来源：[Xu Gua, upper and lower sequences](https://zh.wikisource.org/w/index.php?title=%E6%98%93%E5%82%B3/%E5%BA%8F%E5%8D%A6&oldid=2611127)。Public-domain classical text; original short thematic abstraction

---

### meihua.trigram.1

{"kind":"trigram","number":1}

Trigram reflection theme: initiative.

来源：[Shuo Gua, trigram qualities](https://zh.wikisource.org/wiki/%E6%98%93%E5%82%B3/%E8%AA%AA%E5%8D%A6)。Public-domain classical text; original short abstraction

---

### meihua.trigram.2

{"kind":"trigram","number":2}

Trigram reflection theme: receptive exchange.

来源：[Shuo Gua, trigram qualities](https://zh.wikisource.org/wiki/%E6%98%93%E5%82%B3/%E8%AA%AA%E5%8D%A6)。Public-domain classical text; original short abstraction

---

### meihua.trigram.3

{"kind":"trigram","number":3}

Trigram reflection theme: illumination.

来源：[Shuo Gua, trigram qualities](https://zh.wikisource.org/wiki/%E6%98%93%E5%82%B3/%E8%AA%AA%E5%8D%A6)。Public-domain classical text; original short abstraction

---

### meihua.trigram.4

{"kind":"trigram","number":4}

Trigram reflection theme: movement.

来源：[Shuo Gua, trigram qualities](https://zh.wikisource.org/wiki/%E6%98%93%E5%82%B3/%E8%AA%AA%E5%8D%A6)。Public-domain classical text; original short abstraction

---

### meihua.trigram.5

{"kind":"trigram","number":5}

Trigram reflection theme: entry.

来源：[Shuo Gua, trigram qualities](https://zh.wikisource.org/wiki/%E6%98%93%E5%82%B3/%E8%AA%AA%E5%8D%A6)。Public-domain classical text; original short abstraction

---

### meihua.trigram.6

{"kind":"trigram","number":6}

Trigram reflection theme: difficulty.

来源：[Shuo Gua, trigram qualities](https://zh.wikisource.org/wiki/%E6%98%93%E5%82%B3/%E8%AA%AA%E5%8D%A6)。Public-domain classical text; original short abstraction

---

### meihua.trigram.7

{"kind":"trigram","number":7}

Trigram reflection theme: restraint.

来源：[Shuo Gua, trigram qualities](https://zh.wikisource.org/wiki/%E6%98%93%E5%82%B3/%E8%AA%AA%E5%8D%A6)。Public-domain classical text; original short abstraction

---

### meihua.trigram.8

{"kind":"trigram","number":8}

Trigram reflection theme: receptivity.

来源：[Shuo Gua, trigram qualities](https://zh.wikisource.org/wiki/%E6%98%93%E5%82%B3/%E8%AA%AA%E5%8D%A6)。Public-domain classical text; original short abstraction

---

### meihua.hierarchy



Interpret frozen question, primary hexagram, body/use, moving line, changed hexagram, then mutual and opposite/reversed views. Later symbols qualify, not reverse, the earlier analysis.

来源：[Interpretation priority](https://github.com/endview/metaphysics-skill-true-solar/blob/456100131d7f0492df9ac1d515d614d37515f9da/skills/cast-meihua/references/interpretation.md)。AGPL-3.0-only; project-authored abstraction

---

<!-- source: skills/cast-meihua/knowledge/SOURCES.md -->

# Source and licensing review

The cards contain original concise abstractions, not source transcriptions. Sources support how a tradition describes a symbol, never real-world prediction validity. Each card includes source location, limitations and a counter-reading. Project additions are AGPL-3.0-only. Classical texts are public-domain content; no modern editorial text is copied. Modern iztro pages are cited for short conceptual labels only; their full text is not redistributed or relicensed.

Reviewed 2026-09-06. Review is an engineering/source review, not independent empirical or human expert certification.
