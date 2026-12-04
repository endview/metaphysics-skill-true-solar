# 开发与构建

普通用户从[安装说明](installation.md)或[网页读盘](web-usage.md)开始。这里是维护者的工程命令。

## 复现环境

Node.js 固定为 .node-version 中的 22.16.0。构建和 JSON Schema 检查需要 Python 3，依赖锁定在 requirements-dev.txt；运行三个计算器没有 npm 运行依赖。

```bash
python -m pip install -r requirements-dev.txt
node tooling/sync-runtime.mjs
node tooling/build-web.mjs
node tooling/verify-local.mjs
```

sync-runtime 同步公共运行模块、Schema、回答／网页规则及四包来源锁。build-web 从维护资料生成 web/ 的四份单文件和来源清单。生成文件进入源码，ZIP、reports 和个案状态不进入仓库。

verify-local 检查原始基线、生成副本、文档链接，运行确定性测试、Schema 校验、四包构建和实际 ZIP 冒烟。它不做逐产品安装测试或真实模型评测。Windows 没有符号链接创建权限时，相关夹具记录为 skip，不把环境权限错误写成安全校验通过。

## 分项检查

```bash
node tooling/sync-runtime.mjs --check
node tooling/build-web.mjs --check
node tooling/check-docs.mjs
node tooling/verify-complete-baseline.mjs
node tooling/check-skills.mjs
node tooling/test-report.mjs
python tooling/check-schemas.py
python tooling/build-skills.py
python tooling/smoke-archives.py
node tooling/release-gate.mjs --local
```

`node tooling/release-gate.mjs` 还要求真实模型／宿主行为验收；未配置时应保持非零，不能改为假通过。旧 468 项审计的原始测试源码未取得，当前回归不冒称逐项复现旧审计；完整 53 文件基线另由 blob 核对。

## 发布

源码版本为 1.4.0，发布标签为 v1.4；实际发布状态与附件以 [Release 页面](https://github.com/endview/metaphysics-skill-true-solar/releases/tag/v1.4)为准。正常推送只启动 CI。创建 Release 需要明确发布授权及手动运行工作流并选择 publish_release，验证通过后才构建并发布；不会重写旧标签和附件。发布命令与产物见[发布说明](../GITHUB_UPLOAD_GUIDE.md)。内容盲评仍是独立的待完成项，见[验收记录](v1.4-reading-acceptance.md)。

正式 Skill ZIP 包含必要运行代码、规则、来源锁和许可，不含开发测试。网页版文件是导入读盘资料，不执行计算。源码完整交付包单独收录工程与当前验证记录。
