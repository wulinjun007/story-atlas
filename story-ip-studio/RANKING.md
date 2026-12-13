# 候选工作台综合初评

本轮对 **18 个项目完成了文档层面的初评**；用户要求的 20 项完整核查尚未完成，不能断言其他候选都不合格。研究查询词、范围和原始 GitHub 热度前 20 见[基准与验收](./benchmark.html)。评分是基于可见资料的人工判断，不能当作独立测试、稳定性、文学质量或安全性的证明；按业务 40、本地与远程协同 30、追踪恢复 20、维护许可 10 分计算，缺证据时保守扣分。总分相同以 GitHub Stars 快照打破同分；Stars 只是热度。功能特性、版本和详细计分依据见下方逐项记录；没有实现证据的自动选模、跨模型交接和故障恢复一律标未验证。

| 位次 | 项目 | 业务/协同/追踪/维护 | 合计 | Stars 快照 | 状态 |
|---:|---|---|---:|---:|---|
|1|[StoryForge](https://github.com/yuanbw2025/storyforge)|38/25/16/8|87|1,086|只读文档通过；因本机剩余空间不足未安装|
|2|[novel-studio](https://github.com/Xiaoyangy/novel-studio)|35/27/18/7|87|174|本机缺 Go，未启动|
|3|[AI Novel Writing Assistant](https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant)|37/25/17/7|86|3,688|默认 Node/pnpm 不符，尝试启动受限|
|4|[Versatile](https://github.com/yosrikhiari/Versatile)|35/27/17/7|86|8|隔离开发服务器返回 HTTP 200；未测模型|
|5|[Denova](https://github.com/alfredxw/denova)|36/24/16/9|85|1,088|文档及作者截图可见|
|6|[NovelForge](https://github.com/RhythmicWave/NovelForge)|36/22/17/7|82|1,303|文档与作者截图可见|
|7|[NovelOS](https://github.com/mrigankad/novelos)|35/26/14/7|82|68|文档与作者演示可见|
|8|[MuseFlow](https://github.com/nhsprite/museflow)|34/23/17/8|82|7|依赖安装受限|
|9|[InkOS](https://github.com/Narcooo/inkos)|36/26/12/7|81|11,730|文档可见|
|10|[AI_NovelGenerator](https://github.com/YILING0013/AI_NovelGenerator)|36/23/11/8|78|6,630|演示使用预设响应，非本机实测|
|11|[novel-engine](https://github.com/Huaji-Wang/novel-engine)|34/20/16/6|76|0|文档可见|
|12|[chinese-novelist-skill](https://github.com/PenglongHuang/chinese-novelist-skill)|34/18/15/8|75|6,295|文档及作者截图可见|
|13|[Pagekin](https://github.com/EthanYoQ/Pagekin)|36/20/10/8|74|3,286|文档及作者演示可见|
|14|[OpenFic](https://github.com/syrizelink/OpenFic)|34/22/9/9|74|1,331*|文档及作者截图可见|
|15|[novel-ai-agent](https://github.com/redmaplewww/novel-ai-agent)|34/23/13/4|74|6|文档可见|
|16|[AI Novel Workflow](https://github.com/tpos8/Ai-Novel-Workflow)|34/26/11/3|74|0|无模型初始化与 smoke test 通过|
|17|[Novel Writer Agent](https://github.com/Chenzhuqier/Novel-Writer-Agent)|34/19/13/7|73|1|文档可见；预设 demo 不等于模型输出|
|18|[oh-story](https://github.com/zenstory-ai/oh-story-claudecode)|35/14/13/7|69|9,375|文档及作者示例可见，HEAD 未确认|
|19|[OpenNovel](https://github.com/Cppys/OpenNovel)|34/8/13/7|62|29|文档可见；主要依赖远端 Claude|
|20|[胡修志的小说 Agent](https://github.com/huxiuzh-ops/huxiuzhi-novel-agent)|30/14/10/7|61|7|文档可见；模型与协作取决于宿主|

*OpenFic Stars 来自当日原始搜索快照；其他值为 2026-12-13 仓库 API 快照。分数不是统计意义上的精确测量，也不是已验证的产品排名。

前三名目前只进行了资料或环境检查：StoryForge 因本机可用空间不足未安装；novel-studio 缺 Go 未启动；AI Novel Writing Assistant 的默认工具链不符。第四名 Versatile 曾返回页面但未进行模型调用。**统一样题、本地与远程组合、智能体交接、超时/人工退回后的恢复与去重都还没有在前三名跑通。**不得将这些检查称作端到端成功。
