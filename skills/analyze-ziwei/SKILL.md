---
name: analyze-ziwei
description: 以统一真太阳时、版本化且可追溯的协议排出或校验紫微斗数命盘，并围绕十二宫领域、本命、大限与流年分析事业角色、关系中的自身互动模式、迁移环境和阶段主轴；区分工具核验与用户声明的真太阳时结果，不以民用时回退，支持候选盘敏感性、依据与反面依据及现实行动。仅在用户明确要求单独使用紫微斗数、紫微命盘、紫微语境下的十二宫或大限、紫微流年，明确调用
  $analyze-ziwei，或由 $metaphysics 分派时使用；同时点名多个方法、要求组合或综合分析时优先交给 $metaphysics；不要因普通事业、感情、运势、人格或出生资料自动触发。
---

# 紫微斗数：来源、候选与事实盘

把紫微作为传统文化解释。先读取[可靠执行协议](references/runtime-protocol.md)及[输入契约](references/input-contract.md)。多方法由 `$metaphysics` 编排，勿启动嵌套路由。

先按[当前能力](references/web-reading.md)选择工具执行或已有盘面读盘。没有执行工具时不要求网页运行脚本；仅解读足够且来源明确的盘面，不伪造排盘或 finalize 记录。答复遵守[先回答再给依据](references/answer-guide.md)。

## 执行

使用 `scripts/run-verified.mjs`。`method_inputs.native_input` 保持原 `ziwei.input.v2` 契约；原始民用资料、出生与目标的已解析真太阳时、候选、profile 和定位目标不得静默替换。已由用户确认的太阳时记为 `user_declared`，当前包装器不接纳上传 JSON 自报的独立工具核验。没有解析结果时返回资料不足，不回退民用时，也不从四柱猜出紫微宫位。

正式解读另在 method_inputs.interpretation.domain 固定 career、relationships、migration、resources 或 general；general 只用于用户要求阶段主轴或全局。工具按领域筛选目标宫、相关三方四正和命身背景的知识卡，起草与 finalize 共用该范围，不能看完结果后换领域。事实审阅不要求此字段。

全盘读[主题取证](references/reading-rules.md)：命身与官财分别回答能力发挥、职责和资源，收入来源与留存分开，关系与阶段各有独立判断；缺证据就说明缺项，不强填十二宫。general 增加按主题、候选和时间层绑定的比较卡，不预设吉凶，也不替代事业 focus。

事业问题先读[事业焦点与取证](references/career-reading.md)，由助手从原话选定可选的 interpretation.focus：role_fit（职责适配）、formal_authority（正式授权）、delivery_balance（交付分工）、environment_choice（环境选择）、stage_priority（阶段重心）。不把英文选项丢给用户；问题含糊且会改变读法时才补问。只需概览或旧调用没有 focus 时，保留原 domain 路径。stage_priority 需要已给的大限或流年层。

轻量 profile 和 manifest → 来源与输入预检 → 最多 64 个组合候选 → 校验引擎分块及整体摘要 → 调用保留的 iztro 2.5.8 → 原生事实盘验证。预检不足不实例化重型引擎；进程级超时覆盖整个原生计算。VM 仅隔离配置，不是安全沙箱。完整性失败时停止，不手工安星。

本包保留本命、大限、流年范围。目标日仅用于定位，不等于支持流日；不给未登记的流月流日流时解释。单引擎结果仍为 P1，不因星盘完整而变为 P2 或跨方法独立验证。

## 解读

读[profile](references/profiles.md)、[事实结构](references/facts-schema.md)、[候选敏感性](references/candidate-sensitivity.md)、[领域映射](references/domain-map.md)及[解释工作流](references/interpretation-workflow.md)。仅选择当前星曜、候选和领域匹配的知识卡，不能因某颗星就断定现实事件。

先本命结构再大限、流年；保留各候选和星曜事实。以宫位组合、四化及所选传统规则给条件式说明，写明反证、不确定性和现实条件。解释草稿引用本分支事实与卡片，经 finalize 后交付。[输出契约](references/output-contract.md)中的原生格式和标准子结果保持不变；新执行证据以外层 bundle 附着。

首段回答用户真正问的选项，不把十二宫逐项介绍当作结论。工具草稿增加 answer，引用主要解释主张、最强反证和改判条件；候选反转就明确不可判。倾向分仅为可选的传统解释分档，不是现实胜率。

有 focus 时，knowledge 返回具体 evidence 和分层规则卡。解释主张增加 ziwei_evidence，绑定实际候选组、解释层和卡引用；主答覆盖全部组，并引用所问时间层，不能只引用整盘对象。先按 evidence 做比较，不把字典卡当作独立组合断语。formal_authority 主答必须明确盘面不能证明组织正式决定；候选反向或关键组未知时，主答 unknown、不评分。参见事业焦点文档的草稿示例。

不要从星曜推断他人思想、健康诊断、出轨、灾害或必定录用；有现实反馈时单独更新观察记录，不重写旧星盘和旧解释。没有全部候选的一致依据，不宣称稳健结论。
