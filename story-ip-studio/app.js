'use strict';
const stages = [
  {title:'定义问题',summary:'把模糊的灵感变成可被读者检验的故事命题。',input:'目标读者、主角目标、阻碍、选择代价和情感承诺。',action:'先独立写出一句话命题，再让 AI 提问并指出信息缺口。',pass:'能用两三句话复述人物冲突，且至少有一个具体选择。',prompt:'你是我的故事编辑。请只基于以下故事命题，提出 5 个会影响情节成立的问题，区分已知信息与假设。不要替我补成事实。命题：【粘贴故事卡】'},
  {title:'生成候选',summary:'让 AI 扩展可能性，但用你自己的标准作出选择。',input:'故事命题、目标篇幅、题材边界及明确不想使用的元素。',action:'要求给出 3 个不同冲突路径，比较人物动机、转折和代价。',pass:'选定 1 条路径，并写出拒绝其他候选的理由；核查相似性。',prompt:'基于以下命题提出 3 个冲突路径。每个包括主角选择、代价、意外后果及可能的俗套；不要模仿在世作者的独特文风。命题：【粘贴故事卡】'},
  {title:'审稿与修改',summary:'先完成完整初稿，再让 AI 指出可定位的问题。',input:'明确版本的完整草稿及情节、人物、理解度检查标准。',action:'分别检查因果、视角、动机和连续性；人工核对原文后修改。',pass:'每条修改对应原文位置和理由，保留原稿与修订稿。',prompt:'你是严谨的故事编辑。对以下草稿找出最多 5 处因果、动机或连续性问题；引用简短位置、解释影响，并提出两个不同修法。没有证据时写“无法判断”。草稿：【粘贴草稿】'},
  {title:'读者验证',summary:'用真实读者的复述与行为检验，而不是只看模型评分。',input:'统一版本、目标读者条件、试读问题与知情同意。',action:'记录困惑位置、复述与原话；AI 只做匿名反馈归类，人工回看原始记录。',pass:'区分观察和解释；至少记录一个与你预期不同的发现或说明没有发现。',prompt:'下面是已脱敏的读者反馈。请按“原话、可观察问题、可能解释、需要补问”整理；不要把个别意见说成所有读者的偏好。反馈：【粘贴反馈】'},
  {title:'归档与扩展',summary:'把作品和证据留给未来的自己，再判断是否值得扩展。',input:'作品版本、设定、反馈记录、素材来源、合作和许可信息。',action:'建立版本与权利清单；比较续写、发布和改编的成本及未知。',pass:'能找回原稿及素材来源；权利未明和市场需求均标记待证。',prompt:'请根据以下项目记录整理档案清单：作品版本、人物设定、素材来源、授权状态、读者反馈、未决事项。缺失信息请标“待确认”，不要推测权利归属。记录：【粘贴记录】'}
];
const byId = (id) => document.getElementById(id);
const tabs = [...document.querySelectorAll('[data-stage]')];
function selectStage(index, focus = false){
  const item = stages[index];
  tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1});
  byId('stage-panel').setAttribute('aria-labelledby',`tab-${index}`);
  byId('stage-label').textContent=`阶段 0${index+1} / 05`;
  for (const key of ['title','summary','input','action','pass','prompt']) byId(`stage-${key}`).textContent=item[key];
  // Animate only as feedback to an intentional tab change, respecting system motion settings.
  if (selectStage.hasRendered && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const panel = byId('stage-panel');
    if (typeof panel.animate === 'function') {
      if (selectStage.animation) selectStage.animation.cancel();
      selectStage.animation = panel.animate([{opacity:0.78,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:180,easing:'ease-out'});
    }
  }
  selectStage.hasRendered = true;
  if(focus) tabs[index].focus();
}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>selectStage(i));tab.addEventListener('keydown',event=>{let next;if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(i+1)%tabs.length;if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(i-1+tabs.length)%tabs.length;if(event.key==='Home')next=0;if(event.key==='End')next=tabs.length-1;if(next!==undefined){event.preventDefault();selectStage(next,true)}})});
selectStage(0);
const fields=[...document.querySelectorAll('[data-save]')];
const storageKey='story-studio-brief-v1';
function setNotice(text){byId('form-note').textContent=text}
function persist(){try{localStorage.setItem(storageKey,JSON.stringify(Object.fromEntries(fields.map(x=>[x.dataset.save,x.value]))));byId('save-status').textContent='已保存在本机'}catch(e){byId('save-status').textContent='本机保存不可用';setNotice('当前浏览器未能保存，请复制内容到自己的文档。')}}
try {const saved=JSON.parse(localStorage.getItem(storageKey)||'{}');fields.forEach(x=>{x.value=typeof saved[x.dataset.save]==='string'?saved[x.dataset.save]:''})}catch(e){byId('save-status').textContent='本机保存不可用'}
fields.forEach(x=>x.addEventListener('input',persist));
byId('load-example').addEventListener('click',()=>{if(fields.some(x=>x.value.trim())&&!confirm('填入示例会替换当前故事卡内容，确定继续吗？'))return;const values={reader:'喜欢悬疑与亲情冲突的成年读者',protagonist:'失忆的录音修复师想在城市停电前修好一段录音，救回失踪的妹妹。',obstacle:'录音残缺且时间有限；修复真相会揭露她曾隐瞒妹妹下落。',promise:'在悬疑推进中感受记忆、责任与原谅之间的矛盾。'};fields.forEach(x=>x.value=values[x.dataset.save]);persist();setNotice('已填入虚构练习示例，可以自由修改。')});
byId('clear-brief').addEventListener('click',()=>{if(!confirm('确定清空当前故事卡吗？此操作不能撤销。'))return;fields.forEach(x=>x.value='');persist();setNotice('故事卡已清空。')});
async function copyText(text){try{await navigator.clipboard.writeText(text);return true}catch(e){const t=document.createElement('textarea');t.value=text;t.style.position='fixed';t.style.opacity='0';document.body.appendChild(t);t.select();let success=false;try{success=document.execCommand('copy')}catch(_){}t.remove();return success}}
byId('copy-brief').addEventListener('click',async()=>{const v=Object.fromEntries(fields.map(x=>[x.dataset.save,x.value.trim()]));if(!Object.values(v).some(Boolean)){setNotice('请先填写故事卡，再复制。');return}const ok=await copyText(`故事命题卡\n写给谁看：${v.reader}\n主角与目标：${v.protagonist}\n阻碍与代价：${v.obstacle}\n读者感受：${v.promise}`);setNotice(ok?'故事卡已复制。':'复制不可用，请手动选择并复制。')});
byId('copy-prompt').addEventListener('click',async()=>{const ok=await copyText(byId('stage-prompt').textContent);byId('prompt-status').textContent=ok?'提示词已复制':'复制失败，请手动选择文本';byId('copy-prompt').textContent=ok?'已复制':'请手动复制';setTimeout(()=>byId('copy-prompt').textContent='复制',2000)});

// Native details keeps the navigation keyboard accessible; close it after a destination is chosen.
const mobileMenu = document.querySelector('.mobile-menu');
if (mobileMenu) mobileMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { mobileMenu.open = false; }));

// Third-party video requests begin only after the reader chooses to load one.
const supportedVideos = new Set(['jrIogch5DBU','Qgbsz7Gnrd8','RSoRzTtwgP4']);
const loadedVideoButtons = new WeakMap();
document.querySelectorAll('.video-load').forEach(button => button.addEventListener('click', () => {
  const id = button.dataset.video;
  if (!supportedVideos.has(id)) return;
  const frame = document.createElement('iframe');
  frame.src = `https://www.youtube-nocookie.com/embed/${id}`;
  frame.title = button.dataset.title || '写作课程视频';
  frame.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  const lesson = button.closest('.lesson');
  if (lesson) loadedVideoButtons.set(lesson, button);
  button.replaceWith(frame);
}));
document.querySelectorAll('.lesson').forEach(lesson => lesson.addEventListener('toggle', () => {
  if (lesson.open) return;
  const frame = lesson.querySelector('iframe');
  const button = loadedVideoButtons.get(lesson);
  if (frame && button) frame.replaceWith(button);
}));
