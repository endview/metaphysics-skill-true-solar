<img src="docs/assets/mark.svg" width="52" height="52" alt="卦线标记">

# 玄学解读 Skills

八字、紫微斗数、梅花易数 AI 技能包。可在本地助手中调用工具，也可在 AI 网页中解读已有盘面。全盘给有依据的各领域结论，单事直接答选项，再说明依据、反证和下一步。

**[开始使用](docs/installation.md)** · [AI 网页读盘](docs/web-usage.md) · [看一个梅花示例](docs/examples.md) · [AI 维护导航](AGENTS.md)

[![Release](https://img.shields.io/badge/release-v1.3-315b58)](https://github.com/endview/metaphysics-skill-true-solar/releases/tag/v1.3)
[![License](https://img.shields.io/badge/license-AGPL--3.0-555)](LICENSE)

## 选一个方法

| 你想做什么 | 使用哪个 Skill | 需要什么 |
|---|---|---|
| 核对四柱，解读原局或所给岁运 | [八字](skills/analyze-bazi/SKILL.md) | 已排出的年、月、日、时四柱；问岁运时再给对应资料。 |
| 看工作角色、关系中的自身模式或阶段主轴 | [紫微](skills/analyze-ziwei/SKILL.md) | 工具模式需要完整出生资料和已确认的真太阳时；网页模式提供已有相关盘面。 |
| 围绕一个问题和期限读卦 | [梅花](skills/cast-meihua/SKILL.md) | 工具模式固定数字或起卦时点；网页模式提供已有本卦、动爻等资料。 |
| 选法或汇总多个方法 | [主路由](skills/metaphysics/SKILL.md) | 原问题、范围和各方法资料。缺一个就列明，不补造结果。 |

## 在哪里使用

**Codex、Claude Code、Antigravity、DSH、WorkBuddy 等本地宿主：** 安装四个并列目录，能执行 Node 的环境调用包内程序。具体位置见[安装表](docs/installation.md)。程序计算与模型解读分开，修改解读会复用原盘。

**Gemini、ChatGPT、Claude 等网页聊天：** 使用 [web 目录](web/INSTRUCTIONS.md)的单文件规则，附上已有盘面即可读盘。无执行工具时不假装已经排盘；资料不够只问缺项。上传规则不代表平台原生安装了 Skill。

**[下载已发布的 v1.3](https://github.com/endview/metaphysics-skill-true-solar/releases/tag/v1.3)**。当前源码为 **1.4.0 本地候选**，尚未发布；本地 Skill ZIP 可[自行构建](docs/development.md)，网页文件随源码生成。跨宿主说明依据公开目录约定整理，不代表逐产品认证。

v1.4 区分全盘、专题和单事，八字增加三条条件读法，紫微增加四条主题比较程序；合参按事业、资源、关系和阶段组织，第二方法补条件或反证。见[全盘、窄问和缺资料成稿](docs/reading-v1.4-examples.md)。v1.3 的[紫微事业焦点](docs/ziwei-career-examples.md)继续保留；算法与真太阳时口径不变。工程检查不能代替尚未运行的[真实模型盲评](docs/v1.4-reading-acceptance.md)。

## 一段回答，应该说清什么

> **问：** 这周应该再跟进一次合作，还是继续等？已知对方承诺的回复日已经过去。
>
> **答：** 建议跟进一次，但先不追加投入。已知的回复期限已过，发一条消息确认下一步，比继续猜测更有用。若对方给出具体负责人和时间，再继续推进；若仍只有口头兴趣，就把精力转向其他机会。合作最终能否谈成，目前信息不足。

这是**话术示例，依据为题中现实信息，不是一次排盘**。正式读盘还须引用该盘能区分选项的结构，说明最强反证。见[合成梅花示例与不可判示例](docs/examples.md)。

倾向分可选，用 -2 至 +2 表示所选方法对命题的支持方向；缺资料或候选反转时不评分。它不表示现实胜率。回答写得明确，也不等于结果已经得到验证。

## 你可以查到依据

原始盘面、模型解读和现实观察分开保留。已有真太阳时确认不重复问；同一事件不因不满意重排。八字目前核对给定四柱，不按出生日期自动生成；紫微使用 iztro 2.5.8；梅花保留数字法和农历时间法。没有配置外部真太阳时转换器时，转换保持未解析。

| 继续阅读 | 内容 |
|---|---|
| [使用协议](docs/usage.md) | 本地会话、分支续接、事实与解读校验 |
| [回答要求](docs/answer-guide.md) | 主判断、反证、改判条件与可选评分 |
| [v1.4 阅读验收](docs/v1.4-reading-acceptance.md) | 全盘覆盖、差异结论、合参增量与盲评边界 |
| [版本状态](docs/release-status.md) | 已实现与仍未完成的验收 |
| [开发与构建](docs/development.md) | 锁定环境、检查命令和发布流程 |
| [v1.2 优化计划](docs/v1.2-optimization-plan.zh-CN.md) | 本版取舍与后续范围 |
| [紫微深化方案](docs/v1.3-ziwei-interpretation-plan.zh-CN.md) | v1.3 的问题焦点、取证与完成条件 |
| [更新日志](CHANGELOG.md) | 版本差异 |

## 许可与来源

项目采用 [AGPL-3.0-only](LICENSE)。第三方 iztro 和知识卡来源保留各自归属，见 [NOTICE](NOTICE.md)。[完整原始基线](upstream/pinned-baseline/)与[历史记录](docs/history/)供追溯；正式包不包含真实咨询资料、出生记录或密钥。
