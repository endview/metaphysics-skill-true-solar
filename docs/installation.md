# 本地安装

把所需 Skill 作为独立目录放到宿主读取的位置。每个目录第一层就是 SKILL.md、scripts 和 references；不要把整个仓库再套一层当作一个 Skill。可以只装一种方法；使用主路由时另装所选子方法。

源码在 skills/ 下；ZIP 由开发命令构建到 dist/<skill-name>/skill.zip。v1.1 Release 中的 ZIP 仍是旧版。解压后检查目录名：metaphysics、analyze-bazi、analyze-ziwei、cast-meihua。

| 宿主 | 项目级目录 | 用户级目录／备注 |
|---|---|---|
| Codex | .agents/skills/ | 用户级 ~/.agents/skills/ |
| Antigravity | .agents/skills/ | 用户级 ~/.gemini/config/skills/ |
| Claude Code | .claude/skills/ | 用户级 ~/.claude/skills/ |
| DSH | .dsh/skills/ 或 .agents/skills/ | 不递归寻找任意深度的 SKILL.md。 |
| WorkBuddy | 本表不假设项目级路径 | 用户级 ~/.workbuddy/skills/；与 CodeBuddy 不同。 |

目录依据：[Vercel 安装器](https://github.com/vercel-labs/skills/blob/71e158fd4abf3aa2f1c9d51d06e83d74a1cfa862/docs/agents.md#L12)、[DSH 文档](https://github.com/deepseek-ai/deepseek-harness/blob/841f76d3c51966375ebed9b25512ebce4ac02079/docs/subsystems/skills.zh.md#L70)、[腾讯 WorkBuddy 安装映射](https://github.com/Tencent/BrowserSkill/blob/66fd687105149e77b36e4e995af1ad45031ec960/crates/bsk-cli/src/skill_install/harness.rs#L103)。这些是文档适配依据，不是逐产品实测结果。Windows 下 ~ 代表当前用户目录。

## 开始对话

让宿主读取相应 SKILL.md，提供一个具体问题。例如：

> 使用 cast-meihua。请先检查起卦所需资料；资料齐全后只计算一次。解读先回答我该推进还是等待，再说本卦、体用与变卦为什么支持这个判断，以及什么情况会改判。

工具运行需要 Node；工程复现固定 Node 22.16.0。宿主能读 Skill 但不能执行程序时，转用[网页读盘](web-usage.md)，不要让它声称已计算。用户确认过的太阳时无需重复确认。

完整 JSON-lines 操作见[使用说明](usage.md)。它适用于能维持进程的宿主；短命令宿主可通过显式授权的包外状态目录续接，不把每次重启当成新事件。未配置持久存储时只保证当前进程内复用。
