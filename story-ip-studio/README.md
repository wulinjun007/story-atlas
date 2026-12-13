# 故事原点 · 原创小说与故事 IP 工作室

面向个人创作者的中文静态网站，提供故事命题卡、AI 辅助创作流程、读者试读方法、风险检查、工作流资料和可追溯来源。它不连接模型、不执行多智能体任务，也不代表获得真实读者、商业收入或权利认定。所有故事示例都是虚构练习。

## 使用

浏览器打开 `index.html`，或在本目录运行 `python3 -m http.server 8000` 后打开 `http://localhost:8000/`。命题卡通过浏览器 localStorage 保存，属于当前浏览器和当前网址；清理站点数据、换浏览器或设备可能丢失。可使用复制功能另存。网页不主动发送故事卡内容；如自行将内容提交外部 AI 服务，按服务实际条款处理。

## 内容与维护

- `index.html`, `style.css`, `app.js`：主页、样式和本地交互。
- `deep.html`：专业方法、一手素材、需求重写、风险与思维模型。
- `research.html` / `workflow-maps.html`：工作流初评、20 项中文机制示意、分支和验证限制。
- `design50.html` / `DESIGN50.md`：设计系统仓库前 50 与一手设计规范。
- `assets/`：原创 AI 生成插画和流程图；插画已在页面标注。
- `benchmark.html` / `BENCHMARK-QA.md`：GitHub 原榜、资料来源及验收记录。
- `performance.html` / `PERFORMANCE-REVIEW.md`：性能基线与 100 倍目标研究。
- `RANKING.md` 和 `WORKFLOW-RESEARCH.md`：部分可编辑的研究来源；完整补充研究已经整合于 `research.html`。

网页为原生 HTML/CSS/JS，无构建依赖。第三方链接及项目分别适用其作者许可，不因引用自动获得内容、代码、模型或商标的使用权。先检查目标地区与出版平台的实际规定。
