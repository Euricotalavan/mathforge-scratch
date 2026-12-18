'use strict';
const el = id => document.getElementById(id);
const mb = bytes => (bytes/1e6).toFixed(1) + ' MB';
const total = families => families.flatMap(f=>[...f.faces,...f.notices]).reduce((s,v)=>s+v.bytes,0);
const test = el('test'), area = el('copy'), choice = el('face');
let data, active = 'all', current, version = 0, loaded, packing = false;
const notes = new Map();
const english = new URLSearchParams(location.search).get('collection') === 'english';
const samples = new Map();
let collection;
const cacheKey = f => ['hant','hans','math'].includes(f.group) ? f.group : 'latin';
const axisNames = {wght:'粗細',opsz:'光學尺寸',WONK:'異形',SOFT:'柔和度'};
function node(tag, text, css) {
  const n = document.createElement(tag);
  n.textContent = text;
  if (css) n.className = css;
  return n;
}
function draw() {
  const term = el('query').value.trim().toLowerCase().replace(/\s/g,'');
  const grid = el('grid');
  grid.replaceChildren();
  for (const [i,f] of collection.entries()) {
    if (active === 'added' ? !data.added.includes(f.id) : active !== 'all' && f.group !== active) continue;
    const first = f.faces[0];
    const search = [f.title,f.id,f.description,first.family,data.groups[f.group],first.name,first.axes.wght?'可變':'',data.english.includes(f.id)?'英文 English':''].join('').toLowerCase().replace(/\s/g,'');
    if (!search.includes(term)) continue;
    const card = node('button','','card');
    card.id = 'show-' + f.id;
    const top = node('span','','meta'), heading=node('b',f.title);
    heading.prepend(node('span',String(i+1).padStart(2,'0'),'number'));
    top.append(heading,node('span',data.groups[f.group]));
    const figure = node('span','','spec');
    const sample = samples.get(f.id);
    figure.style.backgroundImage = 'url("' + sample.src + '")';
    figure.style.backgroundPosition = 'center ' + sample.position + '%';
    figure.setAttribute('aria-hidden','true');
    const bottom = node('span','','caption');
    const info = first.axes.wght ? '可變字重 ' + first.axes.wght[0] + '–' + first.axes.wght[2] :
      f.group === 'math' ? 'OpenType MATH' : first.name.split('.').pop().toUpperCase();
    bottom.append(node('span',info + '　·　' + f.faces.length + ' 檔'),node('span','試字 ↗'));
    card.append(top,figure,bottom);
    card.onclick = () => show(f);
    grid.append(card);
  }
  el('counter').textContent = grid.childElementCount ? grid.childElementCount + ' 個字體家族' : '沒有符合的字體，請換個關鍵字。';
}
function clean() {
  if (loaded) document.fonts.delete(loaded);
  loaded = null;
  area.style.fontFamily = '';
}
async function setFace() {
  const seq = ++version;
  const f = current, face = current.faces[choice.selectedIndex];
  const status = el('loading');
  clean();
  area.style.visibility='hidden';
  status.textContent = '正在讀取 ' + face.name + ' · ' + mb(face.bytes);
  el('source').href = face.source;
  el('axes').replaceChildren();
  area.style.fontVariationSettings = 'normal';
  const axes = {};
  for (const [tag,[min,def,max]] of Object.entries(face.axes)) {
    const label = node('label',axisNames[tag] || tag), input = node('input',''), result = node('output','');
    input.type='range'; input.min=min; input.max=max;
    input.step = max-min <= 5 ? 0.01 : 1;
    input.value = tag==='wght' ? Math.max(min, Math.min(max, 400)) : def;
    input.oninput = () => {
      axes[tag] = input.value;
      result.textContent = input.value;
      area.style.fontVariationSettings = Object.entries(axes).map(([a,b])=>'"'+a+'" '+b).join(', ');
    };
    input.oninput();
    label.append(input,result); el('axes').append(label);
  }
  try {
    const bytes = await FontPack.read(f,face);
    if (seq !== version) return;
    const family = 'MfTrial' + seq;
    const font = await new FontFace(family,bytes.buffer).load();
    if (seq !== version) return;
    document.fonts.add(font); loaded = font;
    area.style.fontFamily = family + ', serif';
    area.style.visibility='visible';
    status.textContent = '直接在白色區域輸入文字。遇到缺字，瀏覽器可能改用系統字體。';
  } catch (err) {
    if (seq === version) status.textContent = '無法預覽，請重新開啟或查看原始檔。' + err.message;
  }
}
function show(f) {
  current = f;
  el('family').textContent=f.title;
  el('kind').textContent=data.groups[f.group] + '　/　' + f.faces[0].family;
  el('description').textContent=f.description;
  el('license').href=f.group+'/'+f.id+'/OFL.txt';
  el('downloadStatus').textContent='';
  el('download').textContent='下載字體包 ↓　' + mb(total([f]));
  area.value=notes.get(cacheKey(f)) || f.sample;
  area.lang=({hant:'zh-Hant',hans:'zh-Hans'})[f.group] || 'en';
  choice.replaceChildren();
  for(const face of f.faces) {
    const label = face.axes.wght ? (face.italic?'斜體':'正體') + ' · 可變' : face.style;
    choice.add(new Option(label,face.name));
  }
  choice.disabled=f.faces.length===1;
  test.showModal(); test.scrollTop=0;
  setFace();
}
async function download(families, status) {
  if(packing) return;
  packing = el('bulk').disabled = el('download').disabled = true;
  try {
    const subset = english && families.length > 1;
    const blob=await FontPack.pack(families,(i,n,title)=>status.textContent='正在打包 ' + i + ' / ' + n + '　' + title, subset);
    const a=node('a','');
    a.href=URL.createObjectURL(blob);
    a.download=(families.length===1?families[0].id:subset?'MathForge-English':'MathForge-Fonts')+'.zip';
    document.body.append(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),120000);
    status.textContent='已建立 ZIP，內附授權、來源與校驗碼。';
  } catch (err) {status.textContent='下載未完成，請重試。' + err.message}
  finally {packing = el('bulk').disabled = el('download').disabled = false}
}
async function init() {
  const response=await fetch('catalog.json?v=2');
  if(!response.ok) throw new Error(response.status);
  data=await response.json();
  const byId = new Map(data.families.map(f=>[f.id,f]));
  let offset = 0;
  for (const sheet of data.sheets) {
    for (let i=0; i<sheet.count; ++i) {
      samples.set(data.families[offset++].id, {src:sheet.src, position:100*i/Math.max(1,sheet.count-1)});
    }
  }
  collection = english ? data.english.map(id=>byId.get(id)) : data.families;
  if (english) {
    el('heading').textContent = '英文字體選集';
    document.title = '英文字體選集 · MathForge';
    el('switch').href = './';
    el('switch').textContent = '← 所有字體';
    el('sample').href = 'English-Type.pdf';
    el('sample').textContent = '英文字樣 ↗';
  }
  const families=collection, n=families.flatMap(f=>f.faces).length;
  el('stats').textContent=families.length+' 個家族　/　'+n+' 個字型檔　/　SIL OFL 1.1';
  const filters = english ? {all:'全部英文',added:'本次新增',serif:'襯線',sans:'無襯線',display:'封面標題',script:'手寫',mono:'等寬程式'} : {all:'全部',...data.groups};
  for(const [id,title] of Object.entries(filters)) {
    const button=node('button',title);
    button.setAttribute('aria-pressed',String(id===active));
    button.onclick=()=>{
      active=id;
      for (const peer of el('groups').children) peer.setAttribute('aria-pressed',String(button===peer));
      draw();
    };
    el('groups').append(button);
  }
  el('bulk').disabled=false;
  el('bulk').textContent=(english?'下載英文包':'下載全套')+' ↓　約 '+Math.ceil(total(families)/1e6 + 1.2)+' MB';
  el('bulk').onclick=()=>download(families,el('progress'));
  el('download').onclick=()=>download([current],el('downloadStatus'));
  el('close').onclick=()=>test.close();
  test.onclose=()=>{version++;clean()};
  el('query').oninput=draw;
  area.oninput=()=>notes.set(cacheKey(current),area.value);
  choice.onchange=setFace;
  el('size').value=window.innerWidth<540?32:50;
  el('size').oninput=()=>{el('pt').textContent=el('size').value+'px';area.style.fontSize=el('pt').textContent};
  el('size').oninput();
  draw();
}
init().catch(()=>el('counter').textContent='無法讀取目錄。請透過 GitHub Pages 或本機 HTTP 伺服器開啟。');
