# 叙事图谱 · 小说写作知识库

[在线阅读](https://wulinjun007.github.io/story-atlas/) · [全球资源](https://wulinjun007.github.io/story-atlas/#sources) · [GitHub 项目](https://wulinjun007.github.io/story-atlas/#projects)

十章写作指南以《最后一场放映》为贯穿案例。每章包含方法、例子、练习、自检、延伸阅读和写作工具。项目按 2026-12-13 GitHub 搜索 `topic:novel-writing fork:false` 的 Star 降序取前 20，非质量排名。

## 本地与部署

直接用浏览器打开 `index.html`。原生 HTML、CSS、JavaScript，无构建步骤或后端。GitHub Pages 发布 `main` 分支根目录。刷新时由 URL 片段定位页面，例如 `#chapter/9`。

笔记、收藏与阅读进度使用当前浏览器的 localStorage（`story-atlas-v1`），不会上传。不同浏览器、不同网址与本地文件之间不共享数据。清理站点数据前请在“我的书房”中导出 Markdown。

## 维护

- `chapters.js`：章节、练习和关联关系。`refs` 以 0 为起点引用资料，`tools` 引用 1 起算的项目排名。章节顺序关联读者笔记，更新时需保持序号稳定。
- `library.js`：15 份资料与 20 个项目，来源链接保留在每个条目中。
- `app.js` 与 `style.css`：页面路由、搜索、阅读和书房。
- `assets/`：原创生成插图与 [Lucide 图标许可](assets/lucide-LICENSE.txt)。外部资料及项目归原作者所有。
