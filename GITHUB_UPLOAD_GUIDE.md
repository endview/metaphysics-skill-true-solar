# 源码合并与版本发布

在分支上修改源码，通过 Pull Request 合并到 `main`。`Reliability validation and release` 工作流在 Linux、Windows、macOS 上使用 `.node-version` 指定的 Node.js 和固定 Python 依赖运行完整工程验证。

正常推送只验证。当前源码版本为 1.4.0，发布目标为 v1.4；实际状态与附件以 [Release 页面](https://github.com/endview/metaphysics-skill-true-solar/releases/tag/v1.4)为准，内容盲评状态见[验收记录](docs/v1.4-reading-acceptance.md)。得到明确发布授权后，在工作流手动运行界面选择 main 并勾选 publish_release。验证成功后，发布任务在 Linux 上重新构建四个独立 Skill ZIP、网页版文本总包、完整源码与验证记录，再创建 v1.4。内容来自 `docs/releases/v1.4.md`。

旧 v1.0、v1.1、v1.2、v1.3 的标签、说明与附件保留；发布程序不会改写历史版本。

本地准备发布附件（输出目录必须位于源码树之外）：

```bash
python -m pip install -r requirements-dev.txt
node tooling/verify-local.mjs
python tooling/publish-release.py --output ../release-v1.4
```

最后一条命令仅构建附件。仅手动选择的 GitHub Actions 发布任务传入 `--publish`，使用该仓库的临时工作流凭据。脚本核对主线提交和目标标签；已经指向其他提交的标签不会被覆盖。未来发布需同步修改工程版本、发布说明与发布脚本的目标版本。

真实模型／宿主矩阵仍独立记录。未配置适配器时 `behavior-matrix.mjs` 返回 `not_run`，完整生产验收仍返回非零；工程版本发布不修改此状态。
