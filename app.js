'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const icon = (name,size=20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name].map(([el,attrs])=>`<${el} ${Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')}/>`).join('')}</svg>`;
const button = (action,name,label,extra='',size=20)=>`<button type="button" class="tool" data-do="${action}" title="${label}" aria-label="${label}" ${extra}>${icon(name,size)}</button>`;
const number = i=>String(i+1).padStart(2,'0');
const art = i=>`<div class="art" aria-hidden="true" style="--x:${i%3*50}%;--y:${Math.floor(i/3)*100/3}%"></div>`;
const key='story-atlas-v1';
let state={favorites:[], notes:{}, checks:{}, read:[], layout:'grid', last:0};
try {Object.assign(state,JSON.parse(localStorage.getItem(key)))} catch {$('#error').hidden=false}
function save() {
  try {localStorage.setItem(key,JSON.stringify(state)); $('#error').hidden=true; return true}
  catch {$('#error').hidden=false;return false}
}
function appearance(){
  const dark=state.dark ?? matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.dataset.theme=dark?'dark':'light';
  $('meta[name=theme-color]').content=dark?'#171719':'#ffffff';
  $('#actions').innerHTML=button('search','Search','搜索知识库','',22)+button('theme',dark?'Sun':'Moon',dark?'浅色模式':'深色模式','',21);
}
appearance();
let timer;
function toast(msg){
  const t=$('#toast');t.textContent=msg;t.classList.add('on');
  clearTimeout(timer);timer=setTimeout(()=>t.classList.remove('on'),1900);
}
const collections={home:chapters, sources, projects};
const labels={home:'写作框架',sources:'全球资源',projects:'GitHub 项目',study:'我的书房',about:'关于与来源'};
let route,chapter,tag;
function bookmark(id){
  const on=state.favorites.includes(id);
  return button('bookmark','Bookmark',on?'取消收藏':'收藏',`data-key="${id}" aria-pressed="${on}"`,19);
}
function chapterCard(i){
  const c=chapters[i];
  return `<div class="chapter-card"><a href="#chapter/${i+1}">${art(i)}<div class="info">
    <div class="meta">第 ${number(i)} 章${state.read.includes(i)?icon('CircleCheck',15):''}</div>
    <h3>${c.title}</h3><p>${c.desc}</p></div></a>${bookmark('home:'+i)}</div>`;
}
function catalogCard(kind,i){
  const item=collections[kind][i], git=kind==='projects';
  const related=chapters.map((c,j)=>(git?c.tools.includes(i+1):c.refs.includes(i))?
      `<a href="#chapter/${j+1}">${c.title}</a>`:'').filter(Boolean);
  return `<section class="entry" id="${kind}-${i}">
    <div class="entry-top"><span class="meta">${git?'#'+number(i)+' · ':''}${item.tag}</span>
    <span>${git?icon('Star',14)+item.stars.toLocaleString('en-US'):item.lang}</span>${bookmark(kind+':'+i)}</div>
    <h3><a target="_blank" rel="noopener noreferrer" href="${item.url}">${item.title||item.repo.split('/')[1]} ${icon('ArrowUpRight',17)}</a></h3>
    <div class="credit">${git?item.repo.split('/')[0]+' · '+item.language:item.author}</div>
    <p>${item.desc}</p>
    ${related.length?`<div class="links">${related.join('')}</div>`:''}
    </section>`;
}
function shelf(){
  const home=route==='home',git=route==='projects', data=collections[route];
  let items=data.map((d,i)=>({d,i})).filter(({d})=>tag==='全部'||tag===d.tag);
  const groups=['全部',...new Set(data.map(d=>d.tag))];
  return `<div class="shelf-head">
    <h2>${home?labels.home:git?'项目目录':'阅读目录'}</h2>
    <div class="filters" aria-label="分类">${groups.map(g=>`<button data-do="filter" aria-pressed="${tag===g}">${g}</button>`).join('')}</div>
    ${home?`<div class="modes">${button('grid','LayoutGrid','网格视图',`aria-pressed="${state.layout==='grid'}"`,18)}${button('list','List','列表视图',`aria-pressed="${state.layout==='list'}"`,19)}</div>`:''}
    </div><div class="${home?'tiles '+state.layout:'entries'}">${items.map(({i})=>home?chapterCard(i):catalogCard(route,i)).join('')}</div>`;
}
function catalog(){
  const home=route==='home',git=route==='projects';
  return (home?`<section class="hero"><div class="wrap">
    <h1>小说写作知识库</h1>
    <p>从第一缕灵感，到最后一稿。</p>
    <a class="primary" href="#chapter/${state.last||1}">${state.last?'继续阅读':'开始阅读'} ${icon('ArrowRight',18)}</a>
    </div></section>`:`<section class="wrap intro"><div><h1>${labels[route]}</h1>
    <p>${git?'20 个项目，从构思、连载到改编与修订。':'15 份资料，来自作家、大学与影视机构。'}</p>
    ${git?`<small>2026-12-13 · <a target="_blank" rel="noopener noreferrer" href="https://github.com/search?q=topic%3Anovel-writing+fork%3Afalse&amp;type=repositories&amp;s=stars&amp;o=desc">novel-writing 主题检索 ${icon('ArrowUpRight',13)}</a>，排除 Fork 后按 Star 降序。关注度不代表质量，未逐一安装实测。</small>`:'<small>中文 · 英语 · 日语 · 西班牙语</small>'}</div>${art(git?11:10)}</section>`)
    +`<div class="wrap shelf" id="shelf">${shelf()}</div>`;
}
function cite(kind,i){
  const item=collections[kind][i];
  return `<div class="citation"><a href="${item.url}" target="_blank" rel="noopener noreferrer"><span>${item.title||item.repo} ${icon('ArrowUpRight',15)}<small>${item.author||item.tag} · ${item.lang||item.language}</small></span></a>${bookmark(kind+':'+i)}</div>`;
}
function reader(i){
  const c=chapters[i],done=state.read.includes(i);
  return `<div class="wrap reading">
    <aside class="contents"><a href="#home">${icon('ChevronLeft',16)} 写作框架</a>${chapters.map((d,j)=>`<a href="#chapter/${j+1}" ${i===j?'aria-current="page"':''}><span>${number(j)}</span> ${d.title}${state.read.includes(j)?icon('Check',14):''}</a>`).join('')}</aside>
    <article>
      <div class="article-label"><a href="#home">知识库</a> ${icon('ChevronRight',14)} 第 ${number(i)} 章 · ${c.tag} ${bookmark('home:'+i)}</div>
      <h1>${c.title}</h1><p class="lead">${c.lead}</p>${art(i)}
      ${c.sections.map(([h,p])=>`<h2>${h}</h2><p>${p}</p>`).join('')}
      <section class="example"><div class="meta">原创示例 · 最后一场放映</div>${c.example.split('\n').map(s=>`<p>${s}</p>`).join('')}</section>
      <h2>动笔练习</h2><p>${c.task}</p>
      <textarea aria-label="第 ${number(i)} 章练习" placeholder="${c.placeholder}" rows="7">${esc(state.notes[i]||'')}</textarea>
      <div class="autosave"><span id="status">${$('#error').hidden?'笔记仅保存在此浏览器':'暂未保存'}</span><button data-do="export">${icon('Download',16)} 导出笔记</button></div>
      <h2>本章自检</h2>${c.checks.map((s,j)=>`<label><input type="checkbox" data-check="${j}" ${state.checks[i+':'+j]?'checked':''}>${s}</label>`).join('')}
      <button class="finish" data-do="finish" aria-pressed="${done}">${icon(done?'CircleCheck':'Circle',18)} ${done?'已读完':'标记为已读'}</button>
      <h2>延伸阅读</h2>${c.refs.map(j=>cite('sources',j)).join('')}
      <h2>相关项目</h2>${c.tools.map(j=>cite('projects',j-1)).join('')}
      <div class="turn">${i?`<a href="#chapter/${i}">${icon('ArrowLeft',17)} 上一章</a>`:'<a href="#home">返回目录</a>'}${i===9?'<a href="#study">我的书房 '+icon('ArrowRight',17)+'</a>':`<a href="#chapter/${i+2}">下一章 · ${chapters[i+1].title} ${icon('ArrowRight',17)}</a>`}</div>
    </article></div>`;
}
function hasWork(i){
  return state.notes[i]?.trim() || chapters[i].checks.some((_,j)=>state.checks[i+':'+j]);
}
function study(){
  const notes=chapters.map((c,i)=>hasWork(i)?`<a class="note" href="#chapter/${i+1}/note"><div class="meta">第 ${number(i)} 章 · 自检 ${c.checks.filter((_,j)=>state.checks[i+':'+j]).length}/3</div><h3>${c.title}</h3><p>${esc(state.notes[i]||'已记录自检')}</p></a>`:'').join('');
  const favs=state.favorites.map(id=>{const [kind,i]=id.split(':');return kind==='home'?
    `<div class="citation"><a href="#chapter/${+i+1}">第 ${number(+i)} 章 · ${chapters[i].title}</a>${bookmark(id)}</div>`:cite(kind,+i)}).join('');
  return `<div class="wrap study">
    <h1>我的书房</h1><p>已读 ${state.read.length} / 10 章 · 收藏 ${state.favorites.length} 项</p>
    <div class="tracker">${chapters.map((c,i)=>`<a href="#chapter/${i+1}" class="${state.read.includes(i)?'complete':''}" title="${c.title}" aria-label="${c.title}">${number(i)}</a>`).join('')}</div>
    <a href="#chapter/${state.last||1}" class="primary">${state.last?'继续阅读 · '+chapters[state.last-1].title:'开始阅读'} ${icon('ArrowRight',17)}</a>
    <div class="my-head"><h2>练习笔记</h2><button data-do="export" ${notes?'':'disabled'}>${icon('Download',16)} 导出 Markdown</button></div>
    <small>${$('#error').hidden?'笔记保存在当前浏览器，不随账号同步。':'存储不可用，请在离开前导出。'}</small>
    <div class="entries">${notes||'<p class="empty">还没有练习记录</p>'}</div>
    <h2>我的收藏</h2>${favs||'<p class="empty">还没有收藏</p>'}
    </div>`;
}
function exportNotes(){
  const content=chapters.map((c,i)=>!hasWork(i)?'':`## 第 ${number(i)} 章 · ${c.title}\n\n${c.task}\n\n${state.notes[i]||''}\n\n${c.checks.map((s,j)=>'- ['+(state.checks[i+':'+j]?'x':' ')+'] '+s).join('\n')}\n\n`).join('');
  if(!content)return toast('还没有笔记或自检记录');
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['# 叙事图谱 · 我的练习\n\n',content],{type:'text/markdown;charset=utf-8'}));
  link.download='小说写作练习.md';document.body.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),2000);
}
function about(){
  return `<article class="wrap about"><h1>关于与来源</h1>
    <p>叙事图谱是一份中文小说写作指南。十章沿用“异于常人”写作课程笔记的主题，按从构思到修订的顺序重新编排。正文为编辑归纳，练习和《最后一场放映》是为本指南创作的示例，不是课程原文。插图由 AI 生成。</p>
    <h2>阅读依据</h2><p>各章的延伸阅读链接到相近议题的独立资料，中文导读是编辑建议，不是逐字译文。不同版本的案例用来做写法比较，不是同一稿的连续剧情。文中的字数、节奏和章数只供练习，不构成投稿规定或收益承诺。</p>
    <p><a href="#sources">全球资源</a> 收录 15 份作者文章、课程、访谈和教材。<a href="#projects">GitHub 项目</a> 来自 2026-12-13 对 <code>topic:novel-writing fork:false</code> 的检索，689 个匹配结果中按 Star 降序取前 20。项目用途来自公开介绍，选用建议为编辑判断，并非质量评测或安全背书。</p>
    <h2>数据与署名</h2><p>本站不收集练习内容。浏览器清理站点数据后，阅读进度、收藏和笔记可能丢失。外部链接由各自的网站管理。</p>
    <p>界面图标来自 <a href="assets/lucide-LICENSE.txt">Lucide</a>。<a href="https://github.com/wulinjun007/story-atlas" target="_blank" rel="noopener noreferrer">GitHub 仓库 ${icon('ArrowUpRight',15)}</a></p><a href="#home">返回知识库</a></article>`;
}
function render(){
  $('#toast').classList.remove('on');
  if($('#search').open)$('#search').close();
  const [page,n,part]=location.hash.slice(1).split('/');
  chapter=Number(n)-1;
  route=page==='chapter'&&chapters[chapter]?'chapter':Object.hasOwn(labels,page)?page:'home';
  tag='全部';
  if(route==='chapter'){state.last=chapter+1;save()}
  const nav=route==='chapter'||route==='about'?'home':route;
  document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+nav?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  document.title=(route==='home'?'小说写作知识库':labels[route]||chapters[chapter].title)+' · 叙事图谱';
  $('#main').innerHTML=route==='chapter'?reader(chapter):route==='study'?study():route==='about'?about():catalog();
  $('#main').focus({preventScroll:true});window.scrollTo(0,0);
  if(route==='chapter'&&part==='note')$('textarea').scrollIntoView({block:'center'});
}
const dialog=$('#search');
$('#searchbar').innerHTML=icon('Search',22)+'<input id="query" type="search" aria-label="关键词" placeholder="搜索章节、资源与项目" autocomplete="off">'+button('close','X','关闭搜索');
const index=Object.entries(collections).flatMap(([kind,items])=>items.map((item,i)=>({
  label:labels[kind],title:item.title||item.repo,href:kind==='home'?'#chapter/'+(i+1):item.url,
  text:JSON.stringify(Object.values(item)).toLowerCase(),info:item.desc,external:kind!=='home'
})));
function search(){
  const q=$('#query').value.trim().toLowerCase();
  const rows=index.filter(x=>x.text.includes(q));
  rows.sort((a,b)=>Number(b.title.toLowerCase().includes(q))-Number(a.title.toLowerCase().includes(q)));
  $('#results').innerHTML=(q?'':'<div class="meta">写作框架</div>')+(rows.slice(0,q?rows.length:10).map(x=>`<a href="${x.href}" ${x.external?'target="_blank" rel="noopener noreferrer"':''}><span>${q?'<small>'+x.label+' · </small>':''}${x.title}<p>${x.info}</p></span>${icon(x.external?'ArrowUpRight':'ChevronRight',17)}</a>`).join('')||'<p class="empty">没有找到相关内容</p>');
  $('#results').scrollTop=0;
}
$('#query').addEventListener('input',search);
$('#searchbar').onsubmit=e=>{e.preventDefault();$('#results a')?.click()};
dialog.addEventListener('click',e=>{
  const r=dialog.getBoundingClientRect();
  if(e.target===dialog&&(e.clientY<r.top||e.clientY>r.bottom||e.clientX<r.left||e.clientX>r.right))dialog.close();
});
document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('[data-do=search]').click()}
});
document.addEventListener('input',e=>{
  if(!e.target.matches('textarea'))return;
  state.notes[chapter]=e.target.value;
  $('#status').textContent=save()?'已保存到此浏览器':'未保存，请导出';
});
document.addEventListener('change',e=>{
  if(e.target.matches('[data-check]')){state.checks[chapter+':'+e.target.dataset.check]=e.target.checked;save()}
});
document.addEventListener('click',e=>{
  const a=e.target.closest('a');
  if(a&&a.getAttribute('href').startsWith('#')&&a.hash===location.hash){
    e.preventDefault();render();return;
  }
  const b=e.target.closest('button[data-do]');if(!b)return;
  const act=b.dataset.do;
  if(act==='theme'){state.dark=document.documentElement.dataset.theme!=='dark';save();appearance()}
  if(act==='search'){$('#query').value='';search();dialog.showModal();$('#query').focus()}
  if(act==='close')dialog.close();
  if(act==='export')exportNotes();
  if(act==='filter'||act==='grid'||act==='list'){
    if(act==='filter')tag=b.textContent;
    else {state.layout=act;save()}
    $('#shelf').innerHTML=shelf();
    $('#shelf [data-do="'+act+'"][aria-pressed=true]')?.focus({preventScroll:true});
  }
  if(act==='bookmark'){
    const id=b.dataset.key, on=state.favorites.includes(id);
    state.favorites=on?state.favorites.filter(k=>k!==id):[id,...state.favorites];save();
    if(route==='study')$('#main').innerHTML=study();
    else b.outerHTML=bookmark(id);
    toast(on?'已取消收藏':'已收藏到我的书房');
  }
  if(act==='finish'){
    const done=state.read.includes(chapter);
    state.read=done?state.read.filter(i=>i!==chapter):[...state.read,chapter];save();
    b.setAttribute('aria-pressed',!done);
    b.innerHTML=icon(done?'Circle':'CircleCheck',18)+(done?' 标记为已读':' 已读完');
    const current=$('.contents [aria-current]');
    if(done)current.querySelector('svg')?.remove();else current.insertAdjacentHTML('beforeend',icon('Check',14));
    toast(done?'已标为未读':'已读完 '+state.read.length+' / 10 章');
  }
});
window.addEventListener('hashchange',render);
render();
