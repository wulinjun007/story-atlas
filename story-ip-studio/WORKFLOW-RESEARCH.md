# 原创小说与故事 IP：工作流研究记录

检索与核验日期：2026-12-13（中国时间）。统一样题：缺水城市的修表匠林禾拥有祖父的手表，能预告一小时后的雨，每用一次遗失一段记忆。输入为此原创设定；期待产物为约 150 字场景，包含具体选择、明确代价及结尾悬念；评价包括设定一致、三项要素齐全、人工可读。完整小说、读者接受度和商业价值无法靠本次样题证明。

检索范围：GitHub 仓库公开主页、README、配置和本机克隆。主要搜索词：`novel writing agent workflow`、`AI novel multi agent ollama`、`中文小说 多智能体 工作流`、`creative writing local workflow checkpoint`。GitHub 仓库搜索 `novel writing agent workflow` 按 stars 降序的前 20 中，第一位为 ExplosiveCoderflome/AI-Novel-Writing-Assistant（当时 3,688 stars）；仓库搜索接口随后匿名限流。星标衡量热度而非质量。下列是本轮完成直接资料核验、并对安装进行了尝试的 3 个项目，不代表其他项目不合格，也不是对全网 20 个项目已完成逐项审核。

评分为研究者根据现有证据做的初筛，单位为分：业务适配满分 40、本地与远程协同 30、运行追踪与恢复 20、维护与许可 10；缺少证据即保守扣分。分数不代表完成了真实混合推理、模型自动调度、错误恢复或质量对照测试。

| 排名 | 项目 | 业务 / 协同 / 追踪 / 许可维护 | 合计 | 最强证据 | 本次实测状态 |
| --- | --- | --- | --- | --- | --- |
| 1 | [novel-studio](https://github.com/Xiaoyangy/novel-studio) | 35 / 27 / 18 / 7 | 87 | 项目文档提供角色模型配置、摘要绑定、阶段检查点和运行看板 | 启动受限：缺 Go，未跑 doctor 或模型 |
| 2 | [MuseFlow](https://github.com/nhsprite/museflow) | 34 / 23 / 17 / 8 | 82 | 文档可见 OpenAI-compatible 端点、LangGraph checkpoint 和提交日志 | 依赖安装受限，未调用模型 |
| 3 | [AI Novel Workflow](https://github.com/tpos8/Ai-Novel-Workflow) | 34 / 26 / 11 / 3 | 74 | 各角色可配置 Ollama 或 DeepSeek，SQLite/JSON、计划和正文审查 | 本地初始化和无模型 smoke test 通过，完整创作未验证 |

## 1. novel-studio

- 核验版本：Git HEAD `ed04a106f665f456246af3c4414ba62992a2a1d1`；[项目文档](https://github.com/Xiaoyangy/novel-studio/tree/ed04a106f665f456246af3c4414ba62992a2a1d1)；Apache-2.0。客户端为本机命令行与浏览器看板；推理地点取决于具体 provider。文档称支持 Ollama 与远端 provider 的按角色配置，但本次未实际跨模型交接。作品和状态在本地项目目录；具体发往外部模型的输入取决于 provider 和配置。
- 可以借用：把计划、正文、审查和发布绑定内容摘要，再以检查点和提交记录控制恢复。是否真正避免重复执行须做故障注入。
- 流程示意（据项目文档重绘）：`设定 → 整弧规划 → 角色决策 → 章节合同 → 正文 → 审核 → 已验收正文／退回`；`中断 → 读取 checkpoint → 恢复`。
- 最小检查命令（需要 Go 1.25.5+）：

```sh
git clone https://github.com/Xiaoyangy/novel-studio.git
cd novel-studio
./scripts/run-local.sh doctor
```

通过条件：doctor 完成并列出环境状态；它本身不证明写作通过。按项目 README 配本地 Ollama 后，使用 README 的 `pipeline --new-novel --prompt` 创建上述样题并核对产物及 checkpoint；应先阅读命令和配置，避免误调远端。
- 本机尝试：`go version` 返回 `command not found: go`，所以 doctor 未执行；没有执行收费模型或安装 Go。证据级别：源码/文档可见，环境检查受限。

## 2. MuseFlow

- 核验版本：Git HEAD `05c81c6a982856b1df3220aab69a39e777da7c7b`；[项目文档](https://github.com/nhsprite/museflow/tree/05c81c6a982856b1df3220aab69a39e777da7c7b)；MIT。客户端为本地 CLI；推理按配置发生在本机兼容端点或远端 API。文档称 checkpoint、章节和报告写入本地 `books/`；切换 provider 不自动证明多模型协作。
- 可以借用：以 checkpoint 为运行的权威状态，并把实际正文写入的阶段作为提交边界。
- 流程示意（据文档重绘）：`创意 → 大纲／角色 → Planner → Writer → Critic → 章节提交`；`中断 → latest checkpoint → continue`。
- 最小检查命令（要求 Node 版本满足依赖，建议先查项目实际锁文件）：

```sh
git clone https://github.com/nhsprite/museflow.git
cd museflow
npm ci --ignore-scripts --no-audit --no-fund
npm start -- --help
```

通过条件：帮助文字成功显示；不是模型调用成功。按 README 配置本机 OpenAI-compatible Ollama 端点及本地模型，再用 `npm start -- start --idea '<统一样题>' --chapters 1 --genre default --yes` 启动，仅在确认参数与当前版本一致、不会连接远程后执行；检查 `books/` 状态和章节。
- 本机尝试：Node `v22.12.0`；首次 `npm start -- --help` 因缺 `tsx` 失败；执行 `npm ci --ignore-scripts --no-audit --no-fund` 时部分依赖要求 Node `>=22.13`，随后 npm 报 `Exit handler never called!`，未执行模型。证据级别：源码/文档可见，实测受限。

## 3. AI Novel Workflow

- 核验版本：Git HEAD `2cd4dcfacd9d154225288d11935706fdd226fecb`；[项目文档](https://github.com/tpos8/Ai-Novel-Workflow/tree/2cd4dcfacd9d154225288d11935706fdd226fecb)。客户端为本地 CLI；按节点选择本地 Ollama 或 DeepSeek，不能据此断言存在自动模型选择。数据由本机 SQLite 和 JSON/Markdown 档案管理；提交到远端模型的数据取决于配置。未在仓库根目录找到 LICENSE，商业使用需先核实授权。
- 可以借用：规划、世界、计划审查、正文、正文审查、分镜与记忆各司其职；`critical` 才重写且有上限。注意文档还说达到上限后继续保存，因此“保存”不等同“审核通过”。
- 流程示意（据文档重绘）：`作者设定 → Outline / World → Planner → Plan checker → Writer → Content checker → Storyboard / Memory → SQLite 与档案`；`critical → 有限次数返工`。
- 最小无模型检查命令（默认配置中的 DeepSeek 不会因 smoke test 被调用）：

```sh
git clone https://github.com/tpos8/Ai-Novel-Workflow.git
cd Ai-Novel-Workflow
python3 -m venv .venv
.venv/bin/pip install -e .
cp config.example.yaml config.yaml
.venv/bin/python main.py --init
.venv/bin/python main.py --smoke-test
```

通过条件：初始化目录存在，smoke test 输出配置、SQLite/JSON 与 LangGraph 就绪。真实生成前先把 `config.yaml` 八个模型节点的 provider 全改为本地 `ollama`、model 改为 `qwen3:4b`，同时写入统一样题，再按 README 初始化新数据目录并运行 `--daily --chapters 1`；检查章节和调用记录。注意默认配置是远程 DeepSeek，不要直接执行默认生产命令。
- 本机实测：原先运行失败，缺 PyYAML；在工作区虚拟环境安装依赖后初始化成功，`--smoke-test` 返回“配置、SQLite/JSON 档案和 LangGraph 均已就绪（未调用模型）”。证据级别：无模型冒烟实测通过；样题生成、模型交接及断点恢复均未验证。

## 本地单模型基线与分支验证

本机 Ollama 模型 `qwen3:4b`；调用 `/api/generate`，统一样题要求约 150 字，设置 `num_predict=300`、`think=false`。实测耗时 92.64 秒、输出 300 tokens；结果仅包含任务自我规划而未产生正文，人工修改为 0，按照上述样题标准判失败。原始记录见本地 `work/fiction-baseline.json`。这不是任何候选项目的工作流测试，不能以此判断项目实际表现。

三条路径机制示意（均未经故障注入验证）：

1. 正常：设定 → 规划 → 正文候选 → 审核 → 作者确认 → 保存正文与版本。
2. 模型超时：保留上一次 checkpoint 与候选文件 → 标记失败和调用 ID → 明确重试该步骤 → 核对结果不重复提交。
3. 人工退回：保留原稿及其摘要 → 记录退回理由 → 定向重写 → 重新审核新摘要 → 人工确认。

最值得移植的机制：**正文版本摘要 + 审核记录绑定 + 可恢复的提交边界**。只有版本与审核证据一致并完成作者确认后才更新正式稿。该做法是工程建议，不能保证文学质量或避免一切重复。

未完成：完整界面截图与同样题端到端试跑、本地与远程联合调用、真实多 Agent 样题、超时及人工退回故障注入、恢复不重复实测、读者盲评。缺少远程凭证时不得声称远程已测；也不应擅自触发可能收费的请求。

基线复试：在同一设定上将目标缩至约 100 字并在提示末尾加入 `/no_think`，仍使用 `qwen3:4b`、`num_predict=300`；耗时 30.53 秒，API 返回正文空字符串，人工修改 0，仍未通过样题。其输入与第一次长度要求不同，因此不能作为严格控制变量的性能比较；仅说明这次配置调整未获得正文。原始记录见 `work/fiction-baseline-retry.json`。
