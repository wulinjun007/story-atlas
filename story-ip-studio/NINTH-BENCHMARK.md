# 第九项｜故事原点的编辑式阅读体验：基准和五轮验收

记录日期：2026-12-13（北京时间）。目标是让现有中文原创小说与故事 IP 网站更具体、更易读、有主题相关图片与视频，同时保留故事卡、研究资料及来源。用户描述的“没有 AI 感”没有客观的二元标准；这里将它拆为可观察条件，不声称能保证所有人都作相同审美判断。既有网站是工作基线，用户此次没有指定需要仿制的单一视觉范例；不以外部项目的风格或素材覆盖原有内容。

## 当次 GitHub 前 20 原榜

查询 `topic:typography web fork:false`，GitHub 仓库搜索，Stars 降序、每页 20，检索时间 2026-12-13，共 332 个命中（动态数）；[查看原榜](https://github.com/search?q=topic%3Atypography+web+fork%3Afalse&type=repositories&s=stars&o=desc)。该口径聚焦网页排版，它并非“最优秀”排行榜；主题标签和英文关键词会带来库、字体工具及误命中，保留原顺序以供复查。Stars 只是受欢迎程度，不能证明质量、可用性、维护或授权；具体字体与样例素材均须核实许可。

| # | 仓库 | Stars 快照 | 对本次任务的适用与边界 |
|---:|---|---:|---|
|1|[beautiful-web-type](https://github.com/ubuwaits/beautiful-web-type)|7353|字体样张与响应式；英文示例不能替代中文阅读验证。|
|2|[Blotter](https://github.com/bradley/Blotter)|3087|创意文字特效；长文阅读和低动效场景不宜照搬。|
|3|[Gutenberg](https://github.com/matejlatin/Gutenberg)|2840|字级、行高、文字宽度与垂直节奏；旧版工具与英文数值不直接移植。|
|4|[350-layout-compositions](https://github.com/nevertoday/350-layout-compositions)|937|版式与构图参考索引；图例来源及许可需另核，不直接复用。|
|5|[lining.js](https://github.com/zmmbreeze/lining.js)|907|逐行样式控制；装饰效果与阅读任务相关性有限。|
|6|[CircleType](https://github.com/peterhry/CircleType)|699|弧形排字；故事说明正文不必引入。|
|7|[glyph](https://github.com/pmndrs/glyph)|420|Web 图形排版引擎；动态三维字形不适合默认阅读。|
|8|[Typetura](https://github.com/Typetura/Typetura)|419|响应式字体；可参考大小随空间变化，兼容性须核。|
|9|[JoliTypo](https://github.com/jolicode/JoliTypo)|353|文字细部排版；语言与格式适用边界须核实。|
|10|[web-typography-glossary](https://github.com/fontplus/web-typography-glossary)|337|网页排版术语；日文语境与中文不可自动等同。|
|11|[Entry.css](https://github.com/zmmbreeze/Entry.css)|335|中文长文间距、阅读宽度与移动端；旧代码仅作方法参考。|
|12|[Centurion](https://github.com/justinhough/Centurion)|324|Web 框架与原型；本次无需迁框架。|
|13|[simple-typography](https://github.com/AdamMarsden/simple-typography)|312|基础字体样式参考；需复核中文语言和字体。|
|14|[expo-pretext](https://github.com/JubaKitiashvili/expo-pretext)|258|React Native 文字测量；当前静态网页不适合直接依赖。|
|15|[MDskill-Web](https://github.com/AIPMAndy/MDskill-Web)|194|中文 Markdown 文章格式；不证明站点视觉和内容质量。|
|16|[mesh](https://github.com/facjure/mesh)|173|响应式网页字体工具；需核兼容和维护。|
|17|[three-text](https://github.com/countertype/three-text)|128|Web 3D 字体渲染；对故事正文属于额外负担。|
|18|[List-of-Free-Online-Tools-For-Front-end-Web-Development](https://github.com/AndrejGajdos/List-of-Free-Online-Tools-For-Front-end-Web-Development)|100|工具集合，非原始规范；信息年份和权限需复核。|
|19|[cap-height](https://github.com/sebdesign/cap-height)|88|字体字高计算；对目前中文阅读体验非必要。|
|20|[php-typography](https://github.com/mundschenk-at/php-typography)|78|PHP 文本排版；现有静态网站没有 PHP 后端。|

## 深读的原始资料和可检验迁移

1. [Gutenberg README](https://github.com/matejlatin/Gutenberg)：明确将字体大小、行高和文本宽度作为阅读的基础变量，使用基线来处理垂直节奏。**转化**：在首页、正文、研究与图解页面分别检查实际中文行长和段落层级；不要把英文样例的参数当作中文规范。原项目文档呈现的历史版本较旧；仅参考原则，未复制代码。
2. [Entry.css README](https://github.com/zmmbreeze/Entry.css)：说明中文文章阅读、标题和正文节奏、响应式与中文排版等问题。**转化**：给长段说明清晰的段间距、稳定列宽、适合移动屏的换行，检查中文标点及超长链接；不直接把旧浏览器兼容声明当成今天的测试结果。
3. [350-layout-compositions README](https://github.com/nevertoday/350-layout-compositions)：以构图、出版、字体网格、网页等分类展示不同信息组织。**转化**：按内容目的改变结构——案例用故事片段与旁注，工作台用明确的表单，视频用来源与主题说明，而非所有内容重复套卡片。图集里各图的权利与准确性需单独判断；不复制其图。
4. [Beautiful Web Type README](https://github.com/ubuwaits/beautiful-web-type)：字体需结合实际字样、宽度和字体许可看效果。**转化**：检查真实中文文本、系统字体回退、粗细与换行；不把展示拉丁文的字体当成中文覆盖证明，不额外下载或加载大字体。
5. [W3C：交互触发动画](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) 与 [音频控制](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html)：非必要交互动效应能关闭；音频应让用户控制，自动播放可能干扰阅读。**转化**：用户主动触发才加载和播放视频，提供清晰标题、来源、外部观看入口；尊重 `prefers-reduced-motion`。检查一两条规范不能称全站无障碍合规。

## 对标 → 本任务验收 → 检查方法

| 阶段 | 可观察条件 | 检查 |
|---|---|---|
|1. 内容与措辞|首屏解释网站能做什么；删掉不增加信息的宣传语和装饰标签；示例标为虚构|逐段读首页、重要入口与示例；搜索重复空泛语句|
|2. 阅读节奏|中文标题不孤字；正文、表单、研究与图解采用适合各自内容的层级和列宽|桌面、390px 视口、200% 缩放分别看首页和研究长页|
|3. 主题图片与视频|图片服务人物、冲突或写作过程；视频有明确题目、来源、时长/语言及观看入口；来源和素材权利可追溯|图片能加载、有恰当 alt；核实媒体原始发布者、页面与可用性；不将片段介绍当作已完整观看|
|4. 动效与交互|状态变化有清楚反馈、不自动播放音频；减少动效时内容可见；故事卡与移动导航仍能使用|键盘切换、复制、刷新保存、点击视频/折叠、prefers-reduced-motion；无法模拟的项目标未实测|
|5. 合并与发布|全站关键链接和主要流程可复现；记录各轮差异与修复；线上构建对应最终版本|检查所有新旧页面、控制台、移动布局、静态资源和 Pages；真实读者与真人手机未测需明示|

**说明**：以上是待执行的验收条件，不能将规划写成已完成的五轮。需分别记录每轮“发现 → 改动 → 检查结果”。
