# 本次设计系统 GitHub 前 50 与视觉验收

**检索时间**：2026-12-13（北京时间）。**查询**：`topic:design-system fork:false`，GitHub repositories；**排序**：Stars 降序，取前 50，含 GitHub 当时的所有主题标记，不按语言、维护状态或业务质量过滤。API total_count 为 10986；Stars 是流行度快照，不是设计质量或本项目适配度评分。排名保留同词误命中、历史归档与无关风格以便复查；星数、仓库状态会变化。原榜：[GitHub 搜索结果](https://github.com/search?q=topic%3Adesign-system+fork%3Afalse&type=repositories&s=stars&o=desc)。

| 原榜 | 仓库 | Stars | 对本网站的适用与边界 |
|---:|---|---:|---|
|1|[donnemartin/system-design-primer](https://github.com/donnemartin/system-design-primer)|380,238|系统架构面试；关键词误命中，排除视觉设计|
|2|[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)|139,861|品牌规范整理；可看风格结构，需核实各品牌权利|
|3|[Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill)|128,812|设计技能/工作流；适合审查步骤，非设计规范|
|4|[mui/material-ui](https://github.com/mui/material-ui)|99,484|成熟 React 组件与规范；状态与语义可参考，不照搬风格|
|5|[saadeghi/daisyui](https://github.com/saadeghi/daisyui)|43,192|Tailwind 组件；可参考组件覆盖，不迁入框架|
|6|[chakra-ui/chakra-ui](https://github.com/chakra-ui/chakra-ui)|40,796|组件设计系统；可参考输入和交互状态|
|7|[onlook-dev/onlook](https://github.com/onlook-dev/onlook)|28,300|可视化开发工具；研究工作流，本次不安装|
|8|[pedronauck/docz](https://github.com/pedronauck/docz)|23,551|组件文档工具；不适合直接定义视觉方向|
|9|[gztchan/awesome-design](https://github.com/gztchan/awesome-design)|17,899|设计资源索引；二手集合，不作事实证据|
|10|[stenciljs/core](https://github.com/stenciljs/core)|13,168|Web Components 构建工具；本项目不需迁入|
|11|[primer/css](https://github.com/primer/css)|13,068|GitHub Primer CSS；参考排版层级、焦点和表单|
|12|[markmead/hyperui](https://github.com/markmead/hyperui)|12,294|Tailwind 模板；参考可读组件结构，不批量套模板|
|13|[jdan/98.css](https://github.com/jdan/98.css)|11,670|Windows 98 复古视觉；与本次方向不符|
|14|[mui/base-ui](https://github.com/mui/base-ui)|11,629|无样式无障碍组件；参考键盘与焦点行为|
|15|[material-components/material-web](https://github.com/material-components/material-web)|11,537|Material Web 组件；可参考控件状态，注意维护状态|
|16|[DouyinFE/semi-design](https://github.com/DouyinFE/semi-design)|10,714|企业 React 设计系统；参考语义化组件与 token|
|17|[akveo/react-native-ui-kitten](https://github.com/akveo/react-native-ui-kitten)|10,670|移动端 React Native；本次静态站适用有限|
|18|[carbon-design-system/carbon](https://github.com/carbon-design-system/carbon)|9,690|IBM Carbon；参考动效用途、数据表密度与状态|
|19|[themesberg/flowbite](https://github.com/themesberg/flowbite)|9,415|Tailwind 组件库；参考响应式与组件状态|
|20|[nuejs/nue](https://github.com/nuejs/nue)|8,799|网站构建框架；目标为静态站，不迁入|
|21|[grommet/grommet](https://github.com/grommet/grommet)|8,350|无障碍 React 组件；参考响应和无障碍检查|
|22|[dickwu/apple-design-skill](https://github.com/dickwu/apple-design-skill)|8,025|Apple HIG 第三方审查技能；不能替代 Apple 原文|
|23|[rebassjs/rebass](https://github.com/rebassjs/rebass)|7,896|React 原子组件；样式系统可参考，非视觉成品|
|24|[react95-io/React95](https://github.com/react95-io/React95)|7,310|Windows 95 React 组件；复古风不适合|
|25|[unovue/reka-ui](https://github.com/unovue/reka-ui)|7,005|Vue 无样式组件；参考交互语义，无需迁栈|
|26|[elastic/eui](https://github.com/elastic/eui)|6,388|Elastic 企业组件；借鉴复杂信息层次|
|27|[vmware-archive/clarity](https://github.com/vmware-archive/clarity)|6,380|归档项目；仅作历史参考，不建议新增依赖|
|28|[nateherkai/scroll-craft](https://github.com/nateherkai/scroll-craft)|6,322|滚动动效技能；建议克制使用，不把演示作体验证明|
|29|[chakra-ui/panda](https://github.com/chakra-ui/panda)|6,273|CSS 架构框架；项目体量无需安装|
|30|[Shopify/polaris-react-archive](https://github.com/Shopify/polaris-react-archive)|6,144|Shopify Polaris React 已归档；仅作历史参考|
|31|[Appllama/appllama-skills](https://github.com/Appllama/appllama-skills)|6,105|移动应用技能；本次网页参考有限|
|32|[skeletonlabs/skeleton](https://github.com/skeletonlabs/skeleton)|6,100|自适应组件；参考响应式分层，不迁入 Tailwind|
|33|[basscss/basscss](https://github.com/basscss/basscss)|5,895|基础 CSS 工具；不必为本项目增加依赖|
|34|[arco-design/arco-design](https://github.com/arco-design/arco-design)|5,789|企业 React 组件；可参考表单和可访问状态|
|35|[chakra-ui/ark](https://github.com/chakra-ui/ark)|5,510|无样式组件；借鉴跨框架可访问行为|
|36|[system-ui/theme-ui](https://github.com/system-ui/theme-ui)|5,411|主题化 React 工具；本项目无需额外运行时|
|37|[gluestack/gluestack-ui](https://github.com/gluestack/gluestack-ui)|5,388|React Native/React 组件；可参考交互状态|
|38|[Manavarya09/design-extract](https://github.com/Manavarya09/design-extract)|5,317|设计提取工具；不把抓取结果当授权素材|
|39|[VoltAgent/awesome-claude-design](https://github.com/VoltAgent/awesome-claude-design)|4,847|设计规范集合；二手参考，须回查原始项目|
|40|[alibaba-fusion/next](https://github.com/alibaba-fusion/next)|4,680|企业组件库；可参考表单模式|
|41|[oil-oil/oil-ui](https://github.com/oil-oil/oil-ui)|4,575|设计技能；参考流程但需核验实现质量|
|42|[geist-org/geist-ui](https://github.com/geist-org/geist-ui)|4,541|极简组件系统；参考简洁布局，不复制品牌|
|43|[pinterest/gestalt](https://github.com/pinterest/gestalt)|4,388|Pinterest 组件系统；参考无障碍与图片组织|
|44|[dembrandt/dembrandt](https://github.com/dembrandt/dembrandt)|4,186|设计 token 提取工具；使用前注意内容权利|
|45|[bergside/awesome-design-skills](https://github.com/bergside/awesome-design-skills)|4,035|设计技能索引；不是原生设计规范或质量排名|
|46|[sakofchit/system.css](https://github.com/sakofchit/system.css)|3,955|复古 Apple UI；与现代阅读场景不一致|
|47|[primer/react](https://github.com/primer/react)|3,954|Primer React；参考键盘、表单与反馈状态|
|48|[youneslaaroussi/ui-buttons](https://github.com/youneslaaroussi/ui-buttons)|3,879|按钮样式合集；只参考交互与状态，不照搬|
|49|[shadcn-ui/lint](https://github.com/shadcn-ui/lint)|3,853|设计系统 lint 工具；静态审查辅助，不代表用户体验|
|50|[React95/React95](https://github.com/React95/React95)|3,851|Windows 95 组件；复古风与当前方向不符|

## 一手规范深读：转为本网站的可观察条件

| 原始依据 | 可迁移的原则 | 本网站可检查结果 | 适用边界 |
|---|---|---|---|
| [Apple Human Interface Guidelines：Motion](https://developer.apple.com/design/human-interface-guidelines/motion) | 动效应帮助交流、反馈和空间感，避免干扰用户 | 只在导航、切换、状态变化、首屏有目的使用微动效，阅读时不持续漂移 | Apple 原生产品规范不是对所有网页的像素模板；不要复制品牌资产 |
| [Apple Human Interface Guidelines：Typography](https://developer.apple.com/design/human-interface-guidelines/typography) | 视觉层级、可读性和用户字体调整重要 | 中文标题不孤字换行；正文有足够行高；200% 放大时内容和操作仍可用 | 字体可用性依系统和语言而变，不假设用户拥有 Apple 专有字体 |
| [IBM Carbon：Motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview) | 区分服务任务的克制动作与少量具有表达作用的动作，时长随内容变化 | 主交互反馈快；主视觉只在有意义时出现；避免大量滚动动画阻挡阅读 | Carbon 给出的曲线和时间是其系统的具体值，不机械套用 |
| [GitHub Primer：Typography](https://primer.style/product/getting-started/foundations/typography/) | 采用可缩放的字体单位、合理行长及语义标题，不单靠颜色强调 | 正文宽度受控；各级标题有结构；链接与可点击项清晰可识别 | 其英文行长只是参考，不直接把英文字符数套在中文 |
| [Base UI：Accessibility](https://base-ui.com/react/overview/accessibility) | 控件需键盘、明确标签、可见焦点；组件库不能代替应用验证 | 流程标签可用键盘选择；表单有标签；焦点可见；按钮有名称 | 本网站不用 React 组件，借鉴行为标准即可 |
| [Carbon：Data table](https://www.carbondesignsystem.com/building-blocks/core/components/data-table/guidelines) | 表格应有标题与清楚列名，密集数据留出空间并逐步披露 | 20 项排行在窄屏可滚动，状态和分数可读；不靠颜色表达唯一信息 | 表格内容为文档初评，视觉清晰不提高证据等级 |
| [W3C：Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) | 尊重减少动态效果设置，非必要交互动效应能关闭；该条为 WCAG 2.2 AAA | `prefers-reduced-motion` 下关闭非必要位移和连续动作；功能与内容仍可用 | 检查部分条款不等于全站 WCAG 合规认证 |

## 任务对应的设计判断

1. 将故事、人物、情绪和创作流程变成可见内容：用有语义的故事情境插图和清晰流程，而不是堆装饰卡片；插图要有替代文字或标为装饰，素材来源与权利明确。
2. 保留已有文章和工作台能力，用大小、留白、版式节奏区分首屏、教程、填写和研究，不要把所有板块套为同一种卡片。
3. 以纸页、书籍、档案的材质和故事线组织视觉，但不要仿冒 Apple 品牌、照搬产品截图或从第三方仓库复制未经许可的图片。
4. 动效只承担引导、切换或状态反馈；不把页面首屏内容设为动画开始前不可见，避免脚本失败或低性能设备上的空白。
5. 在桌面与约 390px 窄屏检查完整导航、正文换行、故事卡输入/保存、流程标签、参考链接以及三条分支；检查键盘、缩放与减少动态效果。未做真实用户或屏幕阅读器测试时标明。
6. 清楚区分真实工具截图和依官方文档重绘的机制示意；内容是文档证据，不暗示已完成自动模型路由或恢复测试。

## 验证记录

本文件只记录检索和原始规范分析；各网页的设计更改、移动端操作、真实设备、减弱动态效果及上线状态，应由主任务在最终页面及 QA 记录中另行填写。
