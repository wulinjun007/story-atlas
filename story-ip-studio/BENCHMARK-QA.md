# 原创小说与故事 IP：基准、来源与核验记录

记录日期：2026-12-13（北京时间）。范围是用户提供的“原创小说与故事 IP”主题和粘贴的八项任务；**未提供已批准的小说原稿、人物或网站基线**。以下材料用于设计与研究，不能证明网站、模型调用或读者市场结果已经通过测试。

## 任务约定

- 使用者：希望以 AI 辅助建立原创故事资产并探索长期价值的个人创作者。
- 目标：能看懂从选题、故事试写、读者反馈、版本管理到权利/改编判断的下一步；追溯项目与事实；避免把生成数量当商业价值。
- 内容与展示：中文网站、清晰的入口与导航、Apple 风格启发但不复制品牌资产；应链接源码/规则，标明来源级别。
- 未知：题材、目标读者、作者已有文字及可投入时间均未提供；示例必须标注虚构，商业数据不得编造。
- 费用：默认不新增付费；第三方模型使用可能收费。把仓库研究、实际运行、用户/市场验证分别记录。

## 先展示的对标与验收条件

| 依据 | 可迁移要求 | 检查方法 |
| --- | --- | --- |
| [oh-story 创作状态卡](https://github.com/zenstory-ai/oh-story-claudecode#%E7%9C%8B%E7%9C%8B%E5%AE%9E%E9%99%85%E6%95%88%E6%9E%9C) | 将作者真相、读者已知、伏笔与下一章承诺分开；人审核后更新 | 在页面找到清晰的台账字段和更新责任人；示例视为机制说明 |
| [InkOS 的模型及工作入口](https://github.com/Narcooo/inkos) | 模型配置、任务动作、输出物与状态分别说明；不得把切换模型叫自动路由 | 逐项核对链接、配置/路由/执行/恢复的证据级别 |
| [AI Novel Writing Assistant](https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant) | 区分按阶段确认、运行记录和模型不可用时的恢复 | 查看页面是否有人工退回和异常路径；真实恢复须另行试跑 |
| [novel-to-game](https://github.com/zenstory-ai/novel-to-game) | 改编应基于故事核心体验与可玩的最小原型，再做玩家测试 | 核对是否有改编任务、失败条件、权利和玩家反馈要求 |
| [中国著作权法](https://www.ncac.gov.cn/xxfb/flfg/flfg_532/202103/t20210309_50530.html)、[KDP 规则](https://kdp.amazon.com/en_US/help/topic/G200672390) | 写明权利、AI 使用记录和平台规则适用范围 | 检查来源、法律辖区及政策适用对象，不承诺自动确权 |

## GitHub 前 20 原始热度榜

**检索**：GitHub 仓库搜索 `novel AI in:name,description`；2026-12-13；以 Stars 降序，前 20，不按语言、许可或实际用途过滤。[原榜入口](https://github.com/search?q=novel+AI+in%3Aname%2Cdescription&type=repositories&s=stars&o=desc)。API 快照显示总命中 6,641 项；标题/描述有同词多义，保留不相关项以确保原榜完整。下表适用性基于项目描述的初筛；只有下面明确列出的项目作进一步阅读。Stars 会变化，且只能反映热度，不能证明小说质量、安全、维护或适用性。本表不是用户另行要求的按 40/30/20/10 权重筛选后工作台排行。

| 原榜位 | 仓库 | Stars 快照 | 任务适用性／限制 |
| ---: | --- | ---: | --- |
| 1 | [steven-tey/novel](https://github.com/steven-tey/novel) | 16,476 | AI 编辑器基建；不是专门的长篇故事 IP 工作流 |
| 2 | [Narcooo/inkos](https://github.com/Narcooo/inkos) | 11,730 | 长篇、脚本、改编工作流；详见深读 |
| 3 | [zenstory-ai/oh-story-claudecode](https://github.com/zenstory-ai/oh-story-claudecode) | 9,375 | 中文连载状态与写作技能；详见深读 |
| 4 | [YILING0013/AI_NovelGenerator](https://github.com/YILING0013/AI_NovelGenerator) | 6,630 | 分层规划、审阅并保存章节；详见深读 |
| 5 | [PenglongHuang/chinese-novelist-skill](https://github.com/PenglongHuang/chinese-novelist-skill) | 6,295 | 中文小说写作技能和记忆；运行与许可义务待核 |
| 6 | [BlinkDL/AI-Writer](https://github.com/BlinkDL/AI-Writer) | 3,951 | 中文生成模型与写作实验；并非完整创作工作台 |
| 7 | [ExplosiveCoderflome/AI-Novel-Writing-Assistant](https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant) | 3,688 | 可视化小说工作台、模型配置与恢复；详见深读 |
| 8 | [Kedreamix/Linly-Talker](https://github.com/Kedreamix/Linly-Talker) | 3,490 | 同词误命中；数字人对话，不作为小说工作流候选 |
| 9 | [EthanYoQ/Pagekin](https://github.com/EthanYoQ/Pagekin) | 3,284 | 长篇小说跨平台软件；具体模型、日志、恢复能力待核 |
| 10 | [t59688/arboris-novel](https://github.com/t59688/arboris-novel) | 1,633 | AI 写作伙伴；当前适用性及许可待核 |
| 11 | [zenstory-ai/novel-to-game](https://github.com/zenstory-ai/novel-to-game) | 1,388 | 从小说改为游戏的技能；详见深读 |
| 12 | [syrizelink/OpenFic](https://github.com/syrizelink/OpenFic) | 1,331 | 跨平台创作工具；具体模型路由、恢复待核 |
| 13 | [RhythmicWave/NovelForge](https://github.com/RhythmicWave/NovelForge) | 1,303 | 卡片、结构化生成与上下文引用；端到端交接待核 |
| 14 | [mind-protocol/terminal-velocity](https://github.com/mind-protocol/terminal-velocity) | 1,112 | 多智能体生成小说案例；不等同可维护的个人工作台 |
| 15 | [alfredxw/denova](https://github.com/alfredxw/denova) | 1,088 | 小说写作与角色扮演工作台；模型及数据位置待核 |
| 16 | [NUS-HPC-AI-Lab/Neural-Network-Diffusion](https://github.com/NUS-HPC-AI-Lab/Neural-Network-Diffusion) | 1,087 | 英语 novel 意为“新颖”，与小说写作无关；排除 |
| 17 | [yuanbw2025/storyforge](https://github.com/yuanbw2025/storyforge) | 1,086 | 故事创作工作台；详细运行能力待核 |
| 18 | [wfcz10086/AI-automatically-generates-novels](https://github.com/wfcz10086/AI-automatically-generates-novels) | 981 | 小说、剧本和镜头生成；项目自述商业使用不构成独立证据 |
| 19 | [Deng-m1/MaliangAINovalWriter](https://github.com/Deng-m1/MaliangAINovalWriter) | 929 | 多智能体长篇创作声明；准确支持与维护状态待核 |
| 20 | [modoojunko/awesome-novel-agent](https://github.com/modoojunko/awesome-novel-agent) | 913 | 小说创作智能体；实际数据位置、交接和恢复待核 |

## 深读记录：项目文档/作者示例，不等于本机实测

1. **[InkOS](https://github.com/Narcooo/inkos)**：README 说明 Studio、CLI、TUI 共用执行入口；`inkos doctor` 展示生效配置并尝试连接；服务清单包含 Ollama 与多家远程模型。命令展示创建书、写下一章、查看状态和导出。可借鉴“有效配置来源 + 确认卡 + 章节及导出分开”。模型所在位置取决于具体配置；本机未安装、未验证推理或恢复。2026-12-13 的 `git ls-remote` HEAD 为 [`9a46f831a14d`](https://github.com/Narcooo/inkos/tree/9a46f831a14d9b1e18dfa88ad578b26a6f395241)。
2. **[oh-story-claudecode](https://github.com/zenstory-ai/oh-story-claudecode)**：README 作者给出作者真相、读者已知、活跃伏笔与下一章承诺分别记录的示例；章节完成后展示 state revision 和追踪文档重生成。可借用“章节提议→人工检查→状态提交→可回溯修订”。示例为作者报告，不能证明任意故事不出现矛盾。远端 HEAD 核验时镜像返回 429，本次版本未知。
3. **[AI Novel Generator](https://github.com/YILING0013/AI_NovelGenerator)**：README 说明世界、角色、分卷/剧情弧/场景/章节分层，先审候选再保存；演示使用预设模型响应，因此只能证明展示流程，不能证明模型质量。主要安装指引为 Windows 和 Docker MongoDB 副本集，模型服务需自行配置；本机及 Mac 未试跑。
4. **[AI Novel Writing Assistant](https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant)**：README 声明有按规划、正文和审阅等任务选择模型，运行记录、断线重连，以及 V1/V2 分别管理任务及恢复；支持按阶段确认。列 macOS 安装包，同时说明当前未 Apple 公证。默认 AGPL-3.0-only 且有 NOTICE；再分发及网络服务前需审阅原文。实际 Mac 安装、断点恢复和模型路由未验证。`ls-remote` HEAD [`2b21d49ca850`](https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant/tree/2b21d49ca8500277e6ae4f8011546562988f9740)。
5. **[novel-to-game](https://github.com/zenstory-ai/novel-to-game)**：项目介绍小说拆解、玩法和美术策划、代码构建与盲玩验收的 agent 技能。可借鉴从人物处境和冲突抽出可操作机制，再让真实读者/玩家验证；自动盲玩不等于真实玩家反馈。改编授权、技能运行及质量未实测。HEAD [`89731b2efaa0`](https://github.com/zenstory-ai/novel-to-game/tree/89731b2efaa041596df281c37236560a498bb897)。

补充候选（非原榜前 20）：[NovelOS](https://github.com/mrigankad/NovelOS) README 描述每角色配置模型、故事档案、SQLite 和快照，HEAD [`604f800e3705`](https://github.com/mrigankad/NovelOS/tree/604f800e3705aed99de55519b627c51a170bb5ce)；[Versatile](https://github.com/yosrikhiari/Versatile) README 描述本地 Ollama、浏览器 IndexedDB、按步骤检查点，HEAD [`409bdc91b6ce`](https://github.com/yosrikhiari/Versatile/tree/409bdc91b6ce86441f280181bafe7175c1b3aad5)。两者均为项目自述，未实测本地/远程、智能体交接及故障恢复。

## 事实来源与边界

| 来源 | 直接可支持的内容 | 不支持的推论 |
| --- | --- | --- |
| [中国国家版权局：著作权法](https://www.ncac.gov.cn/xxfb/flfg/flfg_532/202103/t20210309_50530.html) | 第三条包括有独创性且可表现的文字作品 | 不能仅凭文字或登记判断某 AI 作品必然享有完整权利 |
| [WIPO：著作权保护范围](https://www.wipo.int/en/web/copyright/protection) | 一般原则上保护有独创性的表达，而非抽象想法 | 不能据此断言具体角色、跨国改编的权利结论 |
| [美国版权局 2025 AI 报告说明](https://www.copyright.gov/newsnet/2025/1060.html) | 美国语境下讨论人类决定足够表达要素；简单输入提示词本身不足 | 不是中国法律，不等于 AI 辅助作品一律无保护 |
| [Amazon KDP 内容规则](https://kdp.amazon.com/en_US/help/topic/G200672390) | KDP 区分其定义的 AI-generated 与 AI-assisted，并要求披露前者 | 不适用于所有平台；发布前应重查当前规则 |
| [Authors Guild 透明度建议](https://authorsguild.org/resource/ai-best-practices-for-publishers/) | 提示 AI 检测存在误报和漏报，反对单靠检测结果作指控 | 行业组织的建议，不是所有司法辖区的法律 |

## 交付验收记录（待主流程填写）

| 要求 | 方法 | 当前结果 |
| --- | --- | --- |
| 本次原榜前 20、适用性和方法 | API 排序及仓库描述 | 已记录；仅热度，不是业务排名 |
| 3–5 个相关项目深读 | 浏览原始 README 与作者示例 | 5 个；全部未本机实测 |
| 用户要求的 40/30/20/10 工作台 20 项比较、流程图及试跑 | 同一样本与证据逐项验证 | **未完成**；上面的热度榜不能替代 |
| 来源和权利 | 官方页面交叉核对 | 记录来源与地域边界；具体业务及授权仍需审查 |
| 网站主要页面、关键交互、移动端 | 浏览器逐项操作 | 待主流程测试 |
| GitHub Pages 部署 | 部署后以公开 URL 读回 | 待主流程测试 |
| 真实读者／商业效果 | 受众招募、试读及真实交易证据 | 未验证 |

## 本轮实际交付及检查补充

- 用户 GitHub 已存在 [叙事图谱](https://github.com/wulinjun007/story-atlas)，本项目作为独立站点；没有覆盖原项目。
- Chrome 本机桌面：主页可打开；填充虚构示例、切换第三个 AI 工作流阶段、刷新后读回本地故事卡均通过。首屏标题断行问题修复后复查通过。390×844 手机视口的首屏检查通过；非真实手机实测。
- 研究页：浏览器中展开正常执行、模型超时、人工退回三个机制示意，内容可见；这些是设计示意，非故障注入实测。
- 本地模型：`qwen3:4b` 两次均未写出符合要求的正文；一个为 92.64 秒后输出自我规划，另一次为 30.53 秒后正文为空，均失败且两次参数不同。
- AI Novel Workflow：隔离环境初始化、无模型 smoke test 通过；完整工作流未验证。Versatile：隔离开发服务器返回 HTML 和 HTTP 200，有运行时版本警告，模型与 UI 功能未测试。novel-studio 缺 Go；AI Novel Writing Assistant 的默认 Node/pnpm 版本不符，进一步隔离检查另见研究页。其他候选为文档或官方演示证据，不可作为实测结果。
- 20 项工作台文档初评（非 20 项完整实测）、各自简要机制示意和一手链接已收录；非全部候选有真实截图或能直接运行样题的完整试跑命令。用户要求的全项目截图、前三项统一样题完整试跑、远程与本地协同、失败与退回恢复和防重复均未完成。
- 首页本地资源字节与 loopback HTTP 测量见 `PERFORMANCE-REVIEW.md`；没有真实用户、真实手机或跨地区线上性能数据，也没有证据支持 100 倍提升。
- 用户没有验收本网站，也没有真实读者测试、交易或商业授权证据。新增付费服务：0；模型调用在本机；Token 精确用量不可用。

- 综合扩至 20 项文档初评；排名第一的 StoryForge 仓库 API 标示约 946 MiB，而本机可用空间不足，本次没有克隆或安装，只检查了固定版文档与配置；故意停止下载以避免加重磁盘压力。

## 追加视觉与动效验收

- 按 `topic:design-system fork:false`、Stars 降序记录 GitHub 前 50，详见 `DESIGN50.md`；排除适用性判断时保留误命中，另深读 Apple、IBM Carbon、Primer、Base UI、W3C 等原始规范。
- 新增 AI 生成的故事插画并在首屏注明；新增故事结构图、20 项项目机制可视化和异常分支总图；机制图基于文档重绘，不是实际执行截图。
- 浏览器桌面检查：新版首屏可见，示例填入、刷新保留、复制提示和工作流方向键切换通过；390×844 模拟视口检查首屏和手机导航展开通过，非真实手机。
- 代码检查发现 CSS 和 JS 均检查 `prefers-reduced-motion`；未改变系统设置实际验证，不能声称通过完整无障碍或屏幕阅读器测试。
- 视觉优化前后资源数据和本机请求耗时见 `PERFORMANCE-REVIEW.md`；没有真实用户或线上跨地域性能样本，不能声称实现 100 倍。
