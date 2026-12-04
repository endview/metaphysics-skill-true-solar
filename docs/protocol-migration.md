# 协议迁移与回滚

算法与原生结果保留：numbers-v2、lunar-time-v2、cast-meihua/result-v2、八字 schemaVersion 1.0.0、ziwei.input.v2、ziwei.facts.v2 及原安星 profile。单方法标准结果继续 metaphysics.standard-child.v1。

新增个案、时间、执行记录和 bundle v1；method-v5 使用 route-plan.v4、adapter-task.v4、adapter-result.v4、route-output.v5。变化是必须有冻结绑定和执行证据，比较窗口更严格，隔离及请求覆盖可检查，而非改变术数算法。

本候选内部默认入口为受控 runner / method-v5，旧原生 CLI 保留为开发复现用途。基线 v4 编排文档保存在 docs/history 和原始快照；新运行入口不并行启用第二条同事件取数路径。

旧记录只读视为 imported_unverified。能解析旧 JSON 不证明过去执行，不能编造旧 run_id 或时钟。重新核验须同输入明确记录为本次执行，非回填历史。未知 schema 不猜测。

若串案、事实篡改、来源升级或隐私问题被发现，暂停受影响路径，保留历史与失效标记。回滚只替换运行代码，不删除案例、不强写旧格式，也不重新启用已知错误结果。新版本源码锁变化会拒绝复用旧结果用于新解释；需要明确迁移或只读审阅。

持久化状态不在包内，备份/删除需用户授权。本地 HMAC 不是加密或远端证明。事件纠错保存旧记录、更正依据和新关联；文本更正不重新起卦。
## v1.2 调用方迁移

原生计算协议与 method-v5 不变。正式解读调用方须在 draft 增加 answer，字段见 answer-guide.md；已有事实草稿仍可用于 structural_review / calculation_review。旧版仅增加一句 traditional_interpretation、没有 answer 的草稿将返回 ANSWER_REQUIRED，修草稿后复用原计算即可。

紫微正式解读增加 method_inputs.interpretation.domain，先固定问题领域再计算。缺失或非法领域在冻结前拒绝；不可在已冻结个案补写这个字段。旧状态只作追溯，需要转换时保留原始记录并明确审阅范围，不伪造已经通过新契约。

answer 是 draft、执行 bundle 和路由分支结果的扩展字段，标准子结果及原生事实载荷保持原状。reading_packet 只是导出已有计算，导入方不能把它升级为本轮已核验。生成的网页资料不运行本地协议。

## v1.4 条件／主题卡（兼容现有草稿）

没有新增公开输入或 draft 字段。阅读模式由助手从原话判断；紫微全盘仍用 general。knowledge 新增可选 reading 上下文，旧宿主可忽略；新卡引用包含命盘哈希，并绑定候选和时间层。引用新卡的主张需反证、非空条件和精确事实；作为主答时覆盖全部候选的当前层。旧字典卡草稿、domain-only 和 v1.3 focus 保持原契约。主题合参仅在交付层整理已有 claims，不新增 route 状态。

## v1.3 紫微可选深化模式

只给 interpretation.domain 的 v1.2 输入仍然有效，八字和梅花不增加字段。career 域可选 focus：role_fit、formal_authority、delivery_balance、environment_choice、stage_priority。焦点要在首次冻结前确定；stage_priority 需 multi_year_stage 或 annual_cycle，不能用只给本命的请求充数。

有 focus 时，工具返回分组分层的 evidence 及绑定问题的规则卡。每条传统解释增加 ziwei_evidence，列候选 group_id、layer、direction、card_refs；主答覆盖全部实际事实组。详见[事业协议](../skills/analyze-ziwei/references/career-reading.md)。该字段在 bundle 与路由的 claim_provenance 保留，标准子结果和原生载荷保持不变。

旧状态里已冻结的 domain-only 个案继续按旧范围修订解释，不直接补写 focus 或创建新事件重新取数。需要深化时应按原冻结范围复核或使用有依据的输入修订流程，不伪造旧记录已通过新证据契约。
