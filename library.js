const sources = [
  {
    "title": "从灵感到初稿",
    "author": "Apple Books for Authors",
    "lang": "英语",
    "tag": "起步",
    "desc": "几位作者如何把模糊的想法写成第一稿。比较各自的准备方式，选一个你今晚就能试的起点。",
    "url": "https://authors.apple.com/support/3971-from-idea-to-first-draft"
  },
  {
    "title": "用动作写出人物",
    "author": "Purdue OWL · 普渡大学写作中心",
    "lang": "英语",
    "tag": "人物",
    "desc": "教师工作坊 PDF 第 20 至 22 页。给外貌补一个反复出现的动作，试着让它透露人物此刻的情绪。",
    "url": "https://owl.purdue.edu/owl/resources/writing_tutors/tutoring_creative_writing_students/documents/working-with-creative-writing-students-09152025.pdf#page=22"
  },
  {
    "title": "故事与角色的创作课",
    "author": "榎本秋 · KADOKAWA カクヨム",
    "lang": "日语",
    "tag": "人物",
    "desc": "对照故事构思和角色设计的章节，检查人物有没有自己的目的，能不能推动下一件事。",
    "url": "https://kakuyomu.jp/works/1177354054887505986"
  },
  {
    "title": "网络小说怎样抵达读者",
    "author": "カクヨム 编辑部",
    "lang": "日语",
    "tag": "读者",
    "desc": "把书名、介绍和读者进入作品的路径放在一起看。文中的征文安排只作历史案例。",
    "url": "https://kakuyomu.jp/info/entry/webnovel_firststep_vol1"
  },
  {
    "title": "重谈开头：第一场戏的承诺",
    "author": "Writing Excuses · 7.49",
    "lang": "英语",
    "tag": "情节",
    "desc": "听作者讨论开场的语调、地点和人物。读完第一段后，猜一猜故事准备给读者哪一种体验。",
    "url": "https://writingexcuses.com/writing-excuses-7-49-beginnings-revisited/"
  },
  {
    "title": "雪花写作法",
    "author": "Randy Ingermanson",
    "lang": "英语",
    "tag": "大纲",
    "desc": "从一句话逐次扩成一段、人物线和场景表。先试前两步；发现主线不成立，回到短版本改。",
    "url": "https://www.advancedfictionwriting.com/articles/snowflake-method/"
  },
  {
    "title": "情节怎样向前发展",
    "author": "Apple Books for Authors",
    "lang": "英语",
    "tag": "情节",
    "desc": "并读事件顺序和人物的变化。给每场戏加上一列：此后，人物还有哪些选择？",
    "url": "https://authors.apple.com/support/3973-developing-plot"
  },
  {
    "title": "寻找叙事的推动力",
    "author": "Apple Books for Authors",
    "lang": "英语",
    "tag": "大纲",
    "desc": "从人物想要什么开始，一直追到高潮。对照不同作者在写作中改变原有结构的经验。",
    "url": "https://authors.apple.com/support/3970-structuring-your-narrative"
  },
  {
    "title": "短片编剧练习册",
    "author": "AFTRS · 澳大利亚电影电视广播学院",
    "lang": "英语",
    "tag": "影视",
    "desc": "PDF 第 4 页谈短片的开端、角色数量和可见动作。试着用一个动作替换一段心理说明。",
    "url": "https://medialab.aftrs.edu.au/wp-content/uploads/2018/04/screenwriting-learning-resource.pdf"
  },
  {
    "title": "如何修订一部长篇小说",
    "author": "Reedsy 编辑指南",
    "lang": "英语",
    "tag": "修订",
    "desc": "读完初稿做笔记，再逐层处理结构、人物与节奏。把改一整章和改一句话分成两轮。",
    "url": "https://reedsy.com/blog/how-to-revise-a-novel/"
  },
  {
    "title": "短篇小说的几个方面",
    "author": "胡利奥·科塔萨尔 · 墨西哥国立自治大学收录",
    "lang": "西班牙语",
    "tag": "情节",
    "desc": "西语节选，PDF 第 47 页。借摄影取景理解短篇的取舍：哪一小块现实能让人想到画框以外？",
    "url": "https://orientasi.dgire.unam.mx/images/guiasexam/1520.pdf#page=47"
  },
  {
    "title": "剪辑的基本原则",
    "author": "Learn About Film",
    "lang": "英语",
    "tag": "影视",
    "desc": "观察镜头的顺序、长短与声音如何连接空间。把两个片段对调，看看观众会推断出什么。",
    "url": "https://learnaboutfilm.com/film-language/editing/"
  },
  {
    "title": "超短故事：从概念到导语",
    "author": "番茄作家课堂",
    "lang": "中文",
    "tag": "读者",
    "desc": "从一个明显的矛盾提炼开头，比较概念和实际导语。适合特定短故事场景，不代表全部类型。",
    "url": "https://fanqienovel.com/writer/zone/article/7571725833107144766"
  },
  {
    "title": "《诗学》中的完整行动",
    "author": "亚里士多德 · MIT 古典文库",
    "lang": "英语",
    "tag": "大纲",
    "desc": "读第七、八节对悲剧的讨论。借用其中的检验：抽走某个事件，整体是否真的改变？",
    "url": "https://classics.mit.edu/Aristotle/poetics.1.1.html"
  },
  {
    "title": "桑德森第一法则",
    "author": "Brandon Sanderson",
    "lang": "英语",
    "tag": "情节",
    "desc": "作者谈读者对魔法的理解和魔法解决冲突的关系。可用来检查奇幻设定，不是所有小说的通则。",
    "url": "https://www.brandonsanderson.com/blogs/blog/sandersons-first-law"
  }
];

const projects = [
  {
    "repo": "zenstory-ai/oh-story-claudecode",
    "stars": 9365,
    "language": "JavaScript",
    "tag": "连载",
    "desc": "拆分短篇和长篇的工作流，跟踪伏笔。榜单分析可以提示选题方向，不能替代自己的读者反馈。",
    "url": "https://github.com/zenstory-ai/oh-story-claudecode"
  },
  {
    "repo": "PenglongHuang/chinese-novelist-skill",
    "stars": 6277,
    "language": "JavaScript",
    "tag": "构思",
    "desc": "通过分层提问形成章节计划。先用一个已有故事测试，别把预设的章数当作篇幅要求。",
    "url": "https://github.com/PenglongHuang/chinese-novelist-skill"
  },
  {
    "repo": "ExplosiveCoderflome/AI-Novel-Writing-Assistant",
    "stars": 3684,
    "language": "TypeScript",
    "tag": "构思",
    "desc": "把世界设定与章节生成放进同一套流程。适合长线工程，单篇速写用不上整套配置。",
    "url": "https://github.com/ExplosiveCoderflome/AI-Novel-Writing-Assistant"
  },
  {
    "repo": "EthanYoQ/Pagekin",
    "stars": 3265,
    "language": "TypeScript",
    "tag": "连载",
    "desc": "对照章节蓝图、人物时间线和伏笔。一处改动牵动多章时尤其有用，是否采纳修订仍由作者判断。",
    "url": "https://github.com/EthanYoQ/Pagekin"
  },
  {
    "repo": "syrizelink/OpenFic",
    "stars": 1331,
    "language": "Python",
    "tag": "写作",
    "desc": "在同一个跨平台环境里尝试 AI 协作。选择前先确认自己常用系统和稿件格式能否配合。",
    "url": "https://github.com/syrizelink/OpenFic"
  },
  {
    "repo": "RhythmicWave/NovelForge",
    "stars": 1303,
    "language": "Python",
    "tag": "构思",
    "desc": "把人物和场景做成有固定字段的卡片，引用上下文。角色关系很少时，维护字段可能反而费时。",
    "url": "https://github.com/RhythmicWave/NovelForge"
  },
  {
    "repo": "looplj/reveric",
    "stars": 1170,
    "language": "Dart",
    "tag": "改编",
    "desc": "把小说和短剧放在同一工作台。适合比较同一场戏的两种写法，台词长度仍需实际读出声。",
    "url": "https://github.com/looplj/reveric"
  },
  {
    "repo": "Tomsawyerhu/Chinese-WebNovel-Skill",
    "stars": 1152,
    "language": "Python",
    "tag": "写作",
    "desc": "面向中文网文的写作技能。先核对具体指令是否符合自己的类型和叙述人称。",
    "url": "https://github.com/Tomsawyerhu/Chinese-WebNovel-Skill"
  },
  {
    "repo": "yilujian/easy-writing",
    "stars": 1038,
    "language": "Vue",
    "tag": "写作",
    "desc": "本地桌面写作与自定义提示词。使用外部模型前，应先核对哪些稿件内容会被发送。",
    "url": "https://github.com/yilujian/easy-writing"
  },
  {
    "repo": "modoojunko/awesome-novel-agent",
    "stars": 913,
    "language": "Python",
    "tag": "构思",
    "desc": "从世界观、人物一直规划到正文。可只借用人物提问，避免把生成的设定全部塞进第一章。",
    "url": "https://github.com/modoojunko/awesome-novel-agent"
  },
  {
    "repo": "zenstory-ai/oh-story-dsh",
    "stars": 892,
    "language": "JavaScript",
    "tag": "改编",
    "desc": "面向多种媒介的故事创作插件。适合研究改编环节，使用前需确认宿主环境。",
    "url": "https://github.com/zenstory-ai/oh-story-dsh"
  },
  {
    "repo": "uu201/character-arc",
    "stars": 615,
    "language": "JavaScript",
    "tag": "构思",
    "desc": "把角色关系与章节大纲放在一起维护。连线标明谁认识谁，冲突的来由还得落到场景里。",
    "url": "https://github.com/uu201/character-arc"
  },
  {
    "repo": "heider-x/vela",
    "stars": 592,
    "language": "TypeScript",
    "tag": "写作",
    "desc": "强调本地模型与资料检索。适合积累了大量设定的作者，先核对硬件和模型需求。",
    "url": "https://github.com/heider-x/vela"
  },
  {
    "repo": "sigpanic/goink",
    "stars": 569,
    "language": "Go",
    "tag": "连载",
    "desc": "通过对话和语义搜索回找前文状态。用于核查时仍应返回原章节确认，不把摘要当证据。",
    "url": "https://github.com/sigpanic/goink"
  },
  {
    "repo": "Yzw202011/OmniSpace",
    "stars": 539,
    "language": "Python",
    "tag": "改编",
    "desc": "写作、漫画等多种工作区。纯文本创作未必需要整套环境，项目注明仅供学习。",
    "url": "https://github.com/Yzw202011/OmniSpace"
  },
  {
    "repo": "danjdewhurst/story-skills",
    "stars": 523,
    "language": "JavaScript",
    "tag": "修订",
    "desc": "用 Markdown 组织故事资料和连续性检查。先明确记录人物状态，未登记的变化很难可靠比对。",
    "url": "https://github.com/danjdewhurst/story-skills"
  },
  {
    "repo": "xiaoshengxianjun/51mazi",
    "stars": 520,
    "language": "Vue",
    "tag": "构思",
    "desc": "地图、人物档案和时间线适合多地、多角色故事。每次路线变化都要核对实际时间。",
    "url": "https://github.com/xiaoshengxianjun/51mazi"
  },
  {
    "repo": "zy-zmc/tianming-novel-ai-writer",
    "stars": 468,
    "language": "C#",
    "tag": "连载",
    "desc": "用事实快照跟踪每一章的变化。适合借鉴回写方法，超长篇效果不能仅凭项目介绍判断。",
    "url": "https://github.com/zy-zmc/tianming-novel-ai-writer"
  },
  {
    "repo": "brsloan/warewoolf",
    "stars": 355,
    "language": "JavaScript",
    "tag": "写作",
    "desc": "以键盘操作为中心的简洁编辑器。适合沉浸写初稿，和需要多人在线审阅的流程不同。",
    "url": "https://github.com/brsloan/warewoolf"
  },
  {
    "repo": "BiranSama/ReNovel-AI",
    "stars": 280,
    "language": "Python",
    "tag": "修订",
    "desc": "用卡片与长期记忆处理精修、扩写。建议先留原稿，再比较改动是否保住了叙述声音。",
    "url": "https://github.com/BiranSama/ReNovel-AI"
  }
];
