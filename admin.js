/* لوحة التحكم (v8): تعديل الجمل والمواضيع والأقسام والنصوص من جوه التطبيق.
   التعديلات بتتحفظ على الجهاز ده فقط، ولها نسخة احتياطية JSON، وزرار نشر اختياري لكل المستخدمين عن طريق GitHub. */
'use strict';
(function(){
const REPO = 'mohamedkhattab0021-max/english-coach';
const FILE = 'content-override.json';
const K_LOCAL='ec_admin_local', K_REMOTE='ec_remote_cache', K_PW='ec_admin_pw', K_TOK='ec_gh_token', K_STATS='ec_stats';
const KINDS = ['scenarios','sentences','sections','cats'];

/* ---------- أصل البيانات (قبل أي تعديل) ---------- */
const BASE = {
  sentences: SENTENCES.slice(),
  sections: SECTIONS.slice(),
  scenarios: ALL_SCENARIOS.slice(),
  cats: SC_CATS.map(a=>({id:a[0], icon:a[1], name:a[2]})),
};
const TEXT_FIELDS = [
  ['h1','عنوان التطبيق'],
  ['.tagline','الجملة تحت العنوان','node'],
  ['.tabbtn[data-tab="tab-phon"] span','اسم تبويب الصوتيات'],
  ['.tabbtn[data-tab="tab-pron"] span','اسم تبويب الجمل'],
  ['.tabbtn[data-tab="tab-gram"] span','اسم تبويب الجرامر'],
  ['.tabbtn[data-tab="tab-chat"] span','اسم تبويب المحادثة'],
  ['#tab-phon h2','عنوان صفحة الصوتيات'],
  ['#tab-phon .section-head p','وصف صفحة الصوتيات'],
  ['#tab-pron h2','عنوان صفحة الجمل'],
  ['#tab-pron .section-head p','وصف صفحة الجمل'],
  ['#tab-gram h2','عنوان صفحة الجرامر'],
  ['#tab-gram .section-head p','وصف صفحة الجرامر'],
  ['.tabbtn[data-tab="tab-dict"] span','اسم تبويب اكتب'],
  ['#tab-dict h2','عنوان صفحة اكتب اللي تسمعه'],
  ['#tab-dict .section-head p','وصف صفحة اكتب اللي تسمعه'],
  ['#tab-chat h2','عنوان صفحة المحادثة'],
  ['#tab-chat .section-head p','وصف صفحة المحادثة'],
];
const TEXT_DEFAULT = {};
TEXT_FIELDS.forEach(([sel,,kind])=>{
  const el = document.querySelector(sel); if (!el) return;
  TEXT_DEFAULT[sel] = kind==='node' ? (el.childNodes[0].nodeValue||'').trim() : el.textContent.trim();
});

/* ---------- طبقات التعديل ---------- */
const emptyLayer = ()=>{ const l={v:1,texts:{}}; KINDS.forEach(k=> l[k]={add:[],edit:{},del:[],restore:[]}); return l; };
const clean = v => typeof v==='string' ? v.replace(/[<>]/g,'') : Array.isArray(v) ? v.map(clean) : (v && typeof v==='object') ? Object.fromEntries(Object.entries(v).map(([k,x])=>[k,clean(x)])) : v;
function normalize(o){
  const l = emptyLayer(); if (!o || typeof o!=='object') return l;
  KINDS.forEach(k=>{ const s=o[k]||{};
    l[k].add = Array.isArray(s.add)? clean(s.add).filter(x=>x && x.id) : [];
    l[k].edit = (s.edit && typeof s.edit==='object') ? clean(s.edit) : {};
    l[k].del = Array.isArray(s.del)? s.del.filter(x=>typeof x==='string') : [];
    l[k].restore = Array.isArray(s.restore)? s.restore.filter(x=>typeof x==='string') : [];
  });
  l.texts = (o.texts && typeof o.texts==='object') ? clean(o.texts) : {};
  return l;
}
const jget = (k)=>{ try{ return JSON.parse(localStorage.getItem(k)||'null'); }catch(e){ return null; } };
const getLocal = ()=> normalize(jget(K_LOCAL));
const getRemote = ()=> normalize(jget(K_REMOTE));
function saveLocal(l){ localStorage.setItem(K_LOCAL, JSON.stringify(l)); }
function merge(r, l){
  const m = emptyLayer();
  KINDS.forEach(k=>{
    m[k].add = r[k].add.concat(l[k].add);
    const ids = new Set([...Object.keys(r[k].edit), ...Object.keys(l[k].edit)]);
    ids.forEach(id=> m[k].edit[id] = Object.assign({}, r[k].edit[id], l[k].edit[id]));
    const del = new Set([...r[k].del, ...l[k].del]); l[k].restore.forEach(id=>del.delete(id));
    m[k].del = [...del];
  });
  m.texts = Object.assign({}, r.texts, l.texts);
  return m;
}
const merged = ()=> merge(getRemote(), getLocal());
function resolve(kind, key, m){
  const L = m[kind], del = new Set(L.del);
  const base = BASE[kind].filter(x=>!del.has(key(x)));
  const add = L.add.filter(x=>!del.has(x.id));
  return base.map(x=>Object.assign({}, x, L.edit[key(x)]||{}, kind==='sentences' ? {asec:x.sec} : {}))
    .concat(add.map(x=>Object.assign({}, x, L.edit[x.id]||{}, kind==='sentences' ? {asec:'custom', noaudio:true} : {})));
}
function applyAll(){
  const m = merged();
  const sen = resolve('sentences', x=>x.id, m);
  sen.forEach(s=>{ const b = BASE.sentences.find(x=>x.id===s.id); if (b && s.en!==b.en) s.noaudio = true; });
  const sec = resolve('sections', x=>x.id, m);
  if (sen.some(s=>s.sec==='custom') && !sec.some(s=>s.id==='custom')) sec.push({id:'custom', title:'جملي الخاصة', icon:'✏️', grp:'مضاف'});
  const sc = resolve('scenarios', x=>x.id, m);
  const cats = resolve('cats', x=>x.id, m);
  SENTENCES.length=0; SENTENCES.push(...sen);
  SECTIONS.length=0; SECTIONS.push(...sec);
  ALL_SCENARIOS.length=0; ALL_SCENARIOS.push(...sc);
  SC_CATS.length=0; cats.forEach(c=>SC_CATS.push([c.id,c.icon,c.name]));
  Object.keys(SEC_MAP).forEach(k=>delete SEC_MAP[k]); SECTIONS.forEach(s=>SEC_MAP[s.id]=s);
  if (!SEC_MAP[pronState.sec] && SECTIONS.length) pronState.sec = SECTIONS[0].id;
  TEXT_FIELDS.forEach(([sel,,kind])=>{
    const el = document.querySelector(sel); if (!el) return;
    const v = (m.texts[sel] !== undefined && m.texts[sel] !== '') ? m.texts[sel] : TEXT_DEFAULT[sel];
    if (kind==='node') el.childNodes[0].nodeValue = v + ' '; else el.textContent = v;
  });
}
function rebuildUI(){
  try{ buildPronChips(); buildPronList(); }catch(e){}
  try{ dictChips(); dictInfo(); }catch(e){}
  try{ if (!chatState.scenario && chatState.mode==='scenario') startChatMode(); }catch(e){}
}
applyAll(); rebuildUI();
/* نسخة المحتوى المنشور للكل: بنجيبها في الخلفية ونطبقها لو اتغيرت */
fetch('./'+FILE+'?t='+Date.now(), {cache:'no-cache'}).then(r=>r.ok?r.json():null).then(j=>{
  if (!j) return;
  const s = JSON.stringify(normalize(j));
  if (s !== JSON.stringify(getRemote())){ localStorage.setItem(K_REMOTE, s); applyAll(); rebuildUI(); }
}).catch(()=>{});

/* ---------- كلمة السر (PBKDF2، محفوظة على الجهاز) ---------- */
const b64 = buf=>btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = s=>Uint8Array.from(atob(s), c=>c.charCodeAt(0));
async function hashPw(pw, salt, it){
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(pw), 'PBKDF2', false, ['deriveBits']);
  return b64(await crypto.subtle.deriveBits({name:'PBKDF2', hash:'SHA-256', salt, iterations:it}, key, 256));
}
async function setPw(pw){
  const salt = crypto.getRandomValues(new Uint8Array(16)), it = 150000;
  localStorage.setItem(K_PW, JSON.stringify({s:b64(salt), h:await hashPw(pw, salt, it), it, fails:0, lock:0}));
}
async function checkPw(pw){
  const r = jget(K_PW); if (!r) return false;
  if (r.lock && Date.now() < r.lock) throw {locked: Math.ceil((r.lock-Date.now())/1000)};
  const ok = (await hashPw(pw, unb64(r.s), r.it)) === r.h;
  r.fails = ok ? 0 : (r.fails||0)+1;
  r.lock = (!ok && r.fails>=5) ? Date.now()+30000 : 0;
  if (r.lock) r.fails = 0;
  localStorage.setItem(K_PW, JSON.stringify(r));
  return ok;
}

/* ---------- واجهة ---------- */
const esc = escapeHtml;
const css = document.createElement('style');
css.textContent = `
#adm{position:fixed;inset:0;z-index:9999;background:#fff8ec;overflow:auto;padding:12px 12px 80px;direction:rtl;font-family:inherit;color:#3d3529;-webkit-user-select:text;user-select:text}
#adm *{box-sizing:border-box}
#adm .a-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
#adm h2{margin:0;font-size:1.15rem}
#adm .a-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0 10px}
#adm button{font:inherit;cursor:pointer}
#adm .a-chip{border:2px solid #ffe0b8;background:#fff;border-radius:999px;padding:5px 12px;font-size:.85rem}
#adm .a-chip.on{background:#2ec4b6;border-color:#2ec4b6;color:#fff}
#adm .a-btn{border:none;background:#ff7a59;color:#fff;border-radius:12px;padding:8px 14px;font-weight:700}
#adm .a-btn.g{background:#2ec4b6}#adm .a-btn.r{background:#d64545}#adm .a-btn.l{background:#fff;color:#3d3529;border:2px solid #e6d8bf}
#adm .a-card{background:#fff;border:2px solid #ffe8c8;border-radius:14px;padding:10px;margin:8px 0}
#adm input,#adm select,#adm textarea{width:100%;font:inherit;padding:8px;border:2px solid #e6d8bf;border-radius:10px;background:#fff;margin:3px 0 8px}
#adm label{font-size:.8rem;color:#8a7f6e;display:block}
#adm .a-row{display:flex;gap:6px;align-items:flex-start;justify-content:space-between}
#adm .a-en{direction:ltr;text-align:left;font-weight:700}
#adm .a-note{font-size:.78rem;color:#8a7f6e;line-height:1.7;background:#fff3d6;border-radius:10px;padding:8px;margin:8px 0}
#adm .a-ok{color:#1a8f84;font-weight:700}#adm .a-err{color:#d64545;font-weight:700}
#adm .a-two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
#adm .a-stat{display:flex;justify-content:space-between;border-bottom:1px dashed #eadcc2;padding:5px 0;font-size:.9rem}
`;
document.head.appendChild(css);

let adm = null, A = {tab:'sent', sec:'all', q:'', limit:40, authed:false};
const $ = (s,r)=> (r||adm).querySelector(s);
function openAdmin(){
  if (adm) return;
  adm = document.createElement('div'); adm.id='adm'; document.body.appendChild(adm);
  document.body.style.overflow='hidden';
  A.authed = false; renderGate();
}
function closeAdmin(){ if (!adm) return; adm.remove(); adm=null; A.authed=false; document.body.style.overflow=''; }
window.openAdminMode = openAdmin;

/* فتح اللوحة: 5 ضغطات متتالية على علامة النسخة (v8) أو #admin في الرابط */
(function(){
  let n=0, t=null; const v = document.getElementById('app-ver'); if (!v) return;
  v.addEventListener('click', ()=>{ n++; clearTimeout(t); t=setTimeout(()=>n=0, 4000); if (n>=5){ n=0; openAdmin(); } });
  if (location.hash==='#admin') setTimeout(openAdmin, 300);
})();

function renderGate(){
  const has = !!jget(K_PW);
  adm.innerHTML = `<div class="a-top"><h2>⚙️ لوحة التحكم</h2><button class="a-btn l" id="a-x">✕ إغلاق</button></div>
  <div class="a-card">
    <p>${has ? 'اكتب كلمة السر عشان تفتح لوحة التحكم.' : '<b>أول مرة:</b> اختار كلمة سر للوحة التحكم (6 حروف على الأقل). هتتحفظ على جهازك بشكل مشفّر، ومحدش بيشوفها.'}</p>
    <input id="a-pw" type="password" autocomplete="off" placeholder="كلمة السر">
    ${has ? '' : '<input id="a-pw2" type="password" autocomplete="off" placeholder="اكتبها تاني للتأكيد">'}
    <div id="a-msg" class="a-err"></div>
    <button class="a-btn g" id="a-go">${has?'دخول':'حفظ ودخول'}</button>
    ${has ? '<p class="a-note">نسيت كلمة السر؟ مفيش استرجاع لأن مفيش سيرفر. الحل: امسح بيانات التطبيق من إعدادات الموبايل، وده بيمسح تعديلاتك المحفوظة على الجهاز كمان، فاعمل نسخة احتياطية قبلها لو تقدر.</p>' : ''}
  </div>`;
  $('#a-x').onclick = closeAdmin;
  const go = async ()=>{
    const msg=$('#a-msg'), pw=$('#a-pw').value; msg.textContent='';
    try{
      if (!has){
        if (pw.length<6){ msg.textContent='كلمة السر لازم تكون 6 حروف على الأقل.'; return; }
        if (pw!==$('#a-pw2').value){ msg.textContent='الكلمتين مش زي بعض.'; return; }
        await setPw(pw);
      } else if (!(await checkPw(pw))){ msg.textContent='كلمة السر غلط.'; return; }
      A.authed = true; renderMain();
    }catch(e){ msg.textContent = e && e.locked ? 'استنى '+e.locked+' ثانية وجرب تاني.' : 'المتصفح ده مابيدعمش التشفير المطلوب.'; }
  };
  $('#a-go').onclick = go; $('#a-pw').onkeydown = e=>{ if(e.key==='Enter') go(); };
}

const TABS = [['sent','📝 الجمل'],['topic','🎭 المواضيع'],['sect','🗂️ الأقسام'],['text','✏️ النصوص'],['stat','📊 إحصائيات'],['bak','💾 نسخ ونشر'],['set','🔑 إعدادات']];
function renderMain(){
  adm.innerHTML = `<div class="a-top"><h2>⚙️ لوحة التحكم</h2><button class="a-btn l" id="a-x">✕ إغلاق</button></div>
  <div class="a-note">🔒 التعديلات هنا بتتحفظ <b>على جهازك ده بس</b> وهتشوفها إنت. عشان تظهر لكل المستخدمين استخدم "نشر" من تبويب 💾.</div>
  <div class="a-tabs">${TABS.map(([id,n])=>`<button class="a-chip ${A.tab===id?'on':''}" data-t="${id}">${n}</button>`).join('')}</div><div id="a-body"></div>`;
  $('#a-x').onclick = closeAdmin;
  adm.querySelectorAll('[data-t]').forEach(b=> b.onclick=()=>{ A.tab=b.dataset.t; A.limit=40; renderMain(); });
  ({sent:tabSent, topic:tabTopic, sect:tabSect, text:tabText, stat:tabStat, bak:tabBak, set:tabSet})[A.tab]();
}
const secName = id => { const s=SEC_MAP[id]; return s ? s.icon+' '+s.title : id; };
function change(fn){ const l=getLocal(); fn(l); saveLocal(l); applyAll(); rebuildUI(); }
const uid = p=> p+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,5);
const isLocalAdd = (l,kind,id)=> l[kind].add.some(x=>x.id===id);
function removeItem(kind,id){
  change(l=>{
    if (isLocalAdd(l,kind,id)){ l[kind].add = l[kind].add.filter(x=>x.id!==id); delete l[kind].edit[id]; }
    else { if (!l[kind].del.includes(id)) l[kind].del.push(id); l[kind].restore = l[kind].restore.filter(x=>x!==id); }
  });
}
function restoreItem(kind,id){ change(l=>{ l[kind].del = l[kind].del.filter(x=>x!==id); if (!l[kind].restore.includes(id)) l[kind].restore.push(id); }); }
function trashList(kind, label){
  const m = merged(), del = m[kind].del;
  const all = BASE[kind].concat(m[kind].add);
  const items = del.map(id=>all.find(x=>x.id===id)).filter(Boolean);
  if (!items.length) return '';
  return `<div class="a-card"><b>🗑️ المحذوف (${items.length})</b>` + items.map(x=>`<div class="a-row" style="margin-top:6px"><span>${esc(label(x))}</span><button class="a-btn l" data-restore="${esc(x.id)}">استرجاع</button></div>`).join('') + '</div>';
}
function bindTrash(kind, again){ adm.querySelectorAll('[data-restore]').forEach(b=> b.onclick=()=>{ restoreItem(kind,b.dataset.restore); again(); }); }

/* ===== الجمل ===== */
function tabSent(){
  const body = $('#a-body');
  body.innerHTML = `<div class="a-two"><div><label>القسم</label><select id="s-sec"><option value="all">كل الأقسام</option>${SECTIONS.map(s=>`<option value="${esc(s.id)}" ${A.sec===s.id?'selected':''}>${esc(s.icon+' '+s.title)}</option>`).join('')}</select></div>
  <div><label>بحث</label><input id="s-q" value="${esc(A.q)}" placeholder="إنجليزي أو عربي"></div></div>
  <button class="a-btn g" id="s-new">＋ جملة جديدة</button><div id="s-form"></div><div id="s-list"></div><div id="s-trash"></div>`;
  $('#s-sec').onchange = e=>{ A.sec=e.target.value; A.limit=40; list(); };
  $('#s-q').oninput = e=>{ A.q=e.target.value; A.limit=40; list(); };
  $('#s-new').onclick = ()=> form(null);
  function list(){
    const q = A.q.trim().toLowerCase();
    const arr = SENTENCES.filter(s=>(A.sec==='all'||s.sec===A.sec) && (!q || s.en.toLowerCase().includes(q) || s.ar.includes(q)));
    $('#s-list').innerHTML = `<div class="a-note">${arr.length} جملة</div>` + arr.slice(0,A.limit).map(s=>`<div class="a-card"><div class="a-en">${esc(s.en)}</div><div>${esc(s.ar)}</div>
      <div class="a-row" style="margin-top:6px"><small>${esc(secName(s.sec))}${s.noaudio?' · بدون صوت مسجل':''}</small><span><button class="a-btn l" data-e="${esc(s.id)}">✏️</button> <button class="a-btn r" data-d="${esc(s.id)}">🗑️</button></span></div></div>`).join('')
      + (arr.length>A.limit ? '<button class="a-btn l" id="s-more">عرض المزيد</button>' : '');
    adm.querySelectorAll('[data-e]').forEach(b=> b.onclick=()=> form(SENTENCES.find(x=>x.id===b.dataset.e)));
    adm.querySelectorAll('[data-d]').forEach(b=> b.onclick=()=>{ if (confirm('تحذف الجملة دي؟ (تقدر تسترجعها من المحذوف)')){ removeItem('sentences', b.dataset.d); tabSent(); } });
    const mo=$('#s-more'); if (mo) mo.onclick=()=>{ A.limit+=40; list(); };
    $('#s-trash').innerHTML = trashList('sentences', x=>x.en); bindTrash('sentences', tabSent);
  }
  function form(s){
    const secs = SECTIONS.map(x=>x.id); if (!secs.includes('custom')) secs.push('custom');
    $('#s-form').innerHTML = `<div class="a-card"><b>${s?'تعديل جملة':'جملة جديدة'}</b>
      <label>الجملة بالإنجليزي</label><input id="f-en" dir="ltr" value="${s?esc(s.en):''}">
      <label>الترجمة بالعربي</label><input id="f-ar" value="${s?esc(s.ar):''}">
      <label>القسم</label><select id="f-sec">${secs.map(id=>`<option value="${esc(id)}" ${(s?s.sec:(A.sec!=='all'?A.sec:'custom'))===id?'selected':''}>${esc(id==='custom'&&!SEC_MAP.custom?'✏️ جملي الخاصة':secName(id))}</option>`).join('')}</select>
      <div class="a-note">الصوت المسجل بيتوقف لو غيّرت النص الإنجليزي لجملة موجودة، والتطبيق بيقرأها بصوت الموبايل. الجمل الجديدة كمان بصوت الموبايل.</div>
      <div id="f-msg" class="a-err"></div>
      <button class="a-btn g" id="f-save">حفظ</button> <button class="a-btn l" id="f-cancel">إلغاء</button></div>`;
    $('#f-cancel').onclick = ()=> $('#s-form').innerHTML='';
    $('#f-save').onclick = ()=>{
      const en=clean($('#f-en').value.trim()), ar=clean($('#f-ar').value.trim()), sec=$('#f-sec').value;
      if (!en || !ar){ $('#f-msg').textContent='اكتب الجملة وترجمتها.'; return; }
      change(l=>{
        if (!s) l.sentences.add.push({id:uid('cs'), en, ar, sec});
        else if (isLocalAdd(l,'sentences',s.id)){ Object.assign(l.sentences.add.find(x=>x.id===s.id), {en,ar,sec}); }
        else l.sentences.edit[s.id] = Object.assign({}, l.sentences.edit[s.id], {en,ar,sec});
      });
      tabSent();
    };
    $('#s-form').scrollIntoView({behavior:'smooth', block:'start'});
  }
  list();
}

/* ===== المواضيع ===== */
const LV = {b:'🟢 مبتدئ', i:'🟡 متوسط', a:'🔴 متقدم'};
function tabTopic(){
  const body=$('#a-body');
  body.innerHTML = `<label>المجال</label><select id="t-cat"><option value="all">كل المجالات</option>${SC_CATS.map(c=>`<option value="${esc(c[0])}" ${A.cat===c[0]?'selected':''}>${esc(c[1]+' '+c[2])}</option>`).join('')}</select>
  <button class="a-btn g" id="t-new">＋ موضوع جديد</button><div id="t-form"></div><div id="t-list"></div><div id="t-trash"></div>`;
  $('#t-cat').onchange = e=>{ A.cat=e.target.value; list(); };
  $('#t-new').onclick = ()=> form(null);
  function list(){
    const arr = ALL_SCENARIOS.filter(x=>!A.cat||A.cat==='all'||x.cat===A.cat);
    $('#t-list').innerHTML = `<div class="a-note">${arr.length} موضوع</div>` + arr.map(x=>`<div class="a-card"><div class="a-row"><b>${esc(x.icon)} ${esc(x.title)}</b><small>${LV[x.lvl]||''}</small></div>
      <div class="a-row"><small>${esc((SC_CATS.find(c=>c[0]===x.cat)||[])[2]||x.cat)} · ${x.steps.length} جمل</small><span><button class="a-btn l" data-e="${esc(x.id)}">✏️</button> <button class="a-btn r" data-d="${esc(x.id)}">🗑️</button></span></div></div>`).join('');
    adm.querySelectorAll('[data-e]').forEach(b=> b.onclick=()=> form(ALL_SCENARIOS.find(x=>x.id===b.dataset.e)));
    adm.querySelectorAll('[data-d]').forEach(b=> b.onclick=()=>{ if (confirm('تحذف الموضوع ده؟ (تقدر تسترجعه)')){ removeItem('scenarios', b.dataset.d); tabTopic(); } });
    $('#t-trash').innerHTML = trashList('scenarios', x=>x.icon+' '+x.title); bindTrash('scenarios', tabTopic);
  }
  function form(sc){
    const d = sc ? JSON.parse(JSON.stringify(sc)) : {id:null, icon:'💬', title:'', cat:(A.cat&&A.cat!=='all')?A.cat:SC_CATS[0][0], lvl:'b', steps:[{ai:'',hint:'',expect:[]}]};
    const draw = ()=>{
      $('#t-form').innerHTML = `<div class="a-card"><b>${sc?'تعديل موضوع':'موضوع جديد'}</b>
      <div class="a-two"><div><label>الأيقونة (إيموجي)</label><input id="g-icon" value="${esc(d.icon)}"></div><div><label>العنوان (عربي)</label><input id="g-title" value="${esc(d.title)}"></div></div>
      <div class="a-two"><div><label>المجال</label><select id="g-cat">${SC_CATS.map(c=>`<option value="${esc(c[0])}" ${d.cat===c[0]?'selected':''}>${esc(c[1]+' '+c[2])}</option>`).join('')}</select></div>
      <div><label>المستوى</label><select id="g-lvl">${Object.entries(LV).map(([k,v])=>`<option value="${k}" ${d.lvl===k?'selected':''}>${v}</option>`).join('')}</select></div></div>
      <b>الجمل (الكوتش بيقولها وإنت بترد)</b>
      ${d.steps.map((st,i)=>`<div class="a-card" data-i="${i}"><div class="a-row"><b>جملة ${i+1}</b><button class="a-btn r" data-rm="${i}">حذف</button></div>
        <label>الكوتش يقول (إنجليزي)</label><input class="g-ai" dir="ltr" value="${esc(st.ai)}">
        <label>تلميح للمتعلم (عربي + مثال)</label><input class="g-hint" value="${esc(st.hint)}">
        <label>كلمات لو قالها يعتبر صح (بينهم فاصلة)</label><input class="g-exp" dir="ltr" value="${esc((st.expect||[]).join(','))}"></div>`).join('')}
      <button class="a-btn l" id="g-add">＋ جملة</button>
      <div id="g-msg" class="a-err"></div>
      <button class="a-btn g" id="g-save">حفظ</button> <button class="a-btn l" id="g-cancel">إلغاء</button></div>`;
      $('#g-cancel').onclick=()=> $('#t-form').innerHTML='';
      $('#g-add').onclick=()=>{ read(); d.steps.push({ai:'',hint:'',expect:[]}); draw(); };
      adm.querySelectorAll('[data-rm]').forEach(b=> b.onclick=()=>{ read(); if (d.steps.length>1){ d.steps.splice(+b.dataset.rm,1); draw(); } });
      $('#g-save').onclick=()=>{
        read();
        if (!d.title.trim()){ $('#g-msg').textContent='اكتب عنوان الموضوع.'; return; }
        if (d.steps.some(s=>!s.ai.trim() || !s.expect.length)){ $('#g-msg').textContent='كل جملة لازم يكون فيها كلام الكوتش وكلمة واحدة على الأقل للتحقق.'; return; }
        const obj = clean({icon:d.icon||'💬', title:d.title.trim(), cat:d.cat, lvl:d.lvl, steps:d.steps});
        change(l=>{
          if (!sc) l.scenarios.add.push(Object.assign({id:uid('cc')}, obj));
          else if (isLocalAdd(l,'scenarios',sc.id)) Object.assign(l.scenarios.add.find(x=>x.id===sc.id), obj);
          else l.scenarios.edit[sc.id] = obj;
        });
        tabTopic();
      };
    };
    function read(){
      d.icon=$('#g-icon').value; d.title=$('#g-title').value; d.cat=$('#g-cat').value; d.lvl=$('#g-lvl').value;
      adm.querySelectorAll('#t-form [data-i]').forEach((el,i)=>{
        d.steps[i] = {ai:el.querySelector('.g-ai').value, hint:el.querySelector('.g-hint').value, expect:el.querySelector('.g-exp').value.split(',').map(x=>x.trim()).filter(Boolean)};
      });
    }
    draw(); $('#t-form').scrollIntoView({behavior:'smooth', block:'start'});
  }
  list();
}

/* ===== الأقسام والمجالات ===== */
function tabSect(){
  const body=$('#a-body');
  const secRow = s=>`<div class="a-card"><div class="a-two"><div><label>أيقونة</label><input data-k="icon" value="${esc(s.icon)}"></div><div><label>الاسم</label><input data-k="title" value="${esc(s.title)}"></div></div>
    <div class="a-row"><small>${SENTENCES.filter(x=>x.sec===s.id).length} جملة</small><span><button class="a-btn g" data-ss="${esc(s.id)}">حفظ</button> <button class="a-btn r" data-sd="${esc(s.id)}">إخفاء</button></span></div></div>`;
  const catRow = c=>`<div class="a-card"><div class="a-two"><div><label>أيقونة</label><input data-k="icon" value="${esc(c[1])}"></div><div><label>الاسم</label><input data-k="name" value="${esc(c[2])}"></div></div>
    <div class="a-row"><small>${ALL_SCENARIOS.filter(x=>x.cat===c[0]).length} موضوع</small><span><button class="a-btn g" data-cs="${esc(c[0])}">حفظ</button> <button class="a-btn r" data-cd="${esc(c[0])}">إخفاء</button></span></div></div>`;
  body.innerHTML = `<h3>أقسام الجمل</h3><div class="a-note">دي الأزرار اللي فوق في صفحة الجمل.</div>${SECTIONS.map(secRow).join('')}
    <button class="a-btn g" id="n-sec">＋ قسم جديد</button>
    <h3>مجالات المواضيع</h3><div class="a-note">دي الأزرار في أول صفحة المحادثة.</div>${SC_CATS.map(catRow).join('')}
    <button class="a-btn g" id="n-cat">＋ مجال جديد</button><div id="sc-trash"></div>`;
  const val = (btn,k)=> clean(btn.closest('.a-card').querySelector(`[data-k="${k}"]`).value.trim());
  adm.querySelectorAll('[data-ss]').forEach(b=> b.onclick=()=>{ const id=b.dataset.ss, t=val(b,'title'), ic=val(b,'icon'); if(!t) return;
    change(l=>{ if (isLocalAdd(l,'sections',id)) Object.assign(l.sections.add.find(x=>x.id===id),{title:t,icon:ic}); else l.sections.edit[id]=Object.assign({},l.sections.edit[id],{title:t,icon:ic}); }); b.textContent='✔ اتحفظ'; });
  adm.querySelectorAll('[data-sd]').forEach(b=> b.onclick=()=>{ if (confirm('تخفي القسم ده؟ (الجمل بتفضل محفوظة وتقدر ترجعه)')){ removeItem('sections', b.dataset.sd); tabSect(); } });
  adm.querySelectorAll('[data-cs]').forEach(b=> b.onclick=()=>{ const id=b.dataset.cs, t=val(b,'name'), ic=val(b,'icon'); if(!t) return;
    change(l=>{ if (isLocalAdd(l,'cats',id)) Object.assign(l.cats.add.find(x=>x.id===id),{name:t,icon:ic}); else l.cats.edit[id]=Object.assign({},l.cats.edit[id],{name:t,icon:ic}); }); b.textContent='✔ اتحفظ'; });
  adm.querySelectorAll('[data-cd]').forEach(b=> b.onclick=()=>{ if (confirm('تخفي المجال ده؟ (تقدر ترجعه)')){ removeItem('cats', b.dataset.cd); tabSect(); } });
  $('#n-sec').onclick=()=>{ const t=prompt('اسم القسم الجديد:'); if (t && clean(t.trim())) { change(l=>l.sections.add.push({id:uid('sec'), icon:'📌', title:clean(t.trim()), grp:'مضاف'})); tabSect(); } };
  $('#n-cat').onclick=()=>{ const t=prompt('اسم المجال الجديد:'); if (t && clean(t.trim())) { change(l=>l.cats.add.push({id:uid('cat'), icon:'📌', name:clean(t.trim())})); tabSect(); } };
  $('#sc-trash').innerHTML = trashList('sections', x=>x.icon+' '+x.title) + trashList('cats', x=>x.icon+' '+x.name);
  adm.querySelectorAll('#sc-trash [data-restore]').forEach(b=> b.onclick=()=>{ const id=b.dataset.restore; restoreItem(BASE.sections.concat(merged().sections.add).some(x=>x.id===id)?'sections':'cats', id); tabSect(); });
}

/* ===== النصوص ===== */
function tabText(){
  const m = merged();
  $('#a-body').innerHTML = `<div class="a-note">عدّل أي نص ظاهر في التطبيق. سيب الخانة فاضية ترجع للنص الأصلي.</div>` +
    TEXT_FIELDS.map(([sel,name],i)=>`<div class="a-card"><label>${name}</label><textarea rows="2" data-i="${i}" placeholder="${esc(TEXT_DEFAULT[sel]||'')}">${esc(m.texts[sel]||'')}</textarea></div>`).join('') +
    '<button class="a-btn g" id="x-save">حفظ النصوص</button> <span id="x-msg" class="a-ok"></span>';
  $('#x-save').onclick=()=>{
    change(l=>{ TEXT_FIELDS.forEach(([sel],i)=>{ const v=clean(adm.querySelector(`[data-i="${i}"]`).value.trim()); if (v) l.texts[sel]=v; else { delete l.texts[sel]; if (getRemote().texts[sel]) l.texts[sel]=''; } }); });
    $('#x-msg').textContent='✔ اتحفظ';
  };
}

/* ===== إحصائيات ===== */
function tabStat(){
  const st = jget(K_STATS) || {c:{},days:{},sc:{}}; const c=st.c||{};
  const prog = (jget('ec_progress')||{}).pronDone || {};
  const scores = Object.values(prog), avg = scores.length ? Math.round(scores.reduce((a,b)=>a+b,0)/scores.length) : 0;
  const micAll = (c.micOk||0)+(c.micFail||0);
  const top = Object.entries(st.sc||{}).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([id,n])=>{ const s=ALL_SCENARIOS.find(x=>x.id===id); return s?`${s.icon} ${s.title} (${n})`:null; }).filter(Boolean);
  const errs = Object.entries(c).filter(([k])=>k.startsWith('err:')).map(([k,n])=>`${k.slice(4)}: ${n}`);
  const m = merged(); const row=(a,b)=>`<div class="a-stat"><span>${a}</span><b>${b}</b></div>`;
  $('#a-body').innerHTML = `<div class="a-card"><b>المحتوى الحالي</b>
    ${row('الجمل', SENTENCES.length)}${row('أقسام الجمل', SECTIONS.length)}${row('مواضيع المحادثة', ALL_SCENARIOS.length)}${row('مجالات المحادثة', SC_CATS.length)}
    ${row('جمل أضفتها', m.sentences.add.length)}${row('جمل عدّلتها', Object.keys(m.sentences.edit).length)}${row('مواضيع أضفتها', m.scenarios.add.length)}${row('المحذوف (جمل/مواضيع)', m.sentences.del.length+' / '+m.scenarios.del.length)}</div>
  <div class="a-card"><b>الاستخدام على الجهاز ده</b>
    ${row('أيام فتحت فيها التطبيق', Object.keys(st.days||{}).length)}${row('مواضيع بدأتها', c.scenariosStarted||0)}${row('مواضيع خلصتها', c.scenariosDone||0)}
    ${row('جمل اتدربت عليها', scores.length)}${row('متوسط درجة النطق', scores.length? avg+'%':'—')}
    ${row('محاولات المايك الناجحة', micAll? (c.micOk||0)+' من '+micAll : '—')}</div>
  ${top.length?`<div class="a-card"><b>أكتر مواضيع اتفتحت</b><div>${top.map(esc).join('<br>')}</div></div>`:''}
  ${errs.length?`<div class="a-card"><b>أخطاء المايك</b><div dir="ltr">${esc(errs.join(' | '))}</div></div>`:''}
  <div class="a-note">الأرقام دي من استخدام الجهاز ده بس. التطبيق مالوش سيرفر فمش بيشوف استخدام الناس التانية.</div>
  <button class="a-btn l" id="st-reset">تصفير الإحصائيات</button>`;
  $('#st-reset').onclick=()=>{ if (confirm('تصفّر إحصائيات الاستخدام؟')){ localStorage.removeItem(K_STATS); tabStat(); } };
}

/* ===== نسخ احتياطي ونشر ===== */
function download(name, text){
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([text],{type:'application/json'})); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();}, 500);
}
const toB64 = s=> btoa(String.fromCharCode(...new TextEncoder().encode(s)));
function tabBak(){
  const hasTok = !!localStorage.getItem(K_TOK);
  $('#a-body').innerHTML = `<div class="a-card"><b>💾 نسخة احتياطية (JSON)</b>
    <div class="a-note">بتحفظ كل تعديلاتك على الجهاز في ملف. احتفظ بيه عشان لو مسحت بيانات التطبيق أو غيّرت الموبايل.</div>
    <button class="a-btn g" id="b-exp">تنزيل ملف النسخة</button> <button class="a-btn l" id="b-copy">نسخ النص</button>
    <hr><label>استرجاع من ملف</label><input type="file" id="b-file" accept=".json,application/json">
    <label>أو الصق النص هنا</label><textarea id="b-paste" rows="3" dir="ltr"></textarea>
    <button class="a-btn l" id="b-imp">استرجاع (بيستبدل تعديلات الجهاز)</button> <div id="b-msg"></div></div>
  <div class="a-card"><b>🌍 نشر التعديلات لكل المستخدمين (اختياري)</b>
    <div class="a-note">التطبيق مالوش سيرفر، فالنشر بيكتب ملف <span dir="ltr">content-override.json</span> في مستودع GitHub بتاعك، وكل المستخدمين بياخدوه عند فتح التطبيق (بعد دقيقة أو اتنين). محتاج مفتاح GitHub (Token) إنت بتعمله بنفسك: صلاحية Contents للقراءة والكتابة على مستودع <span dir="ltr">english-coach</span> بس. المفتاح بيتحفظ على الجهاز ده بس وبيتكتب هنا جوه التطبيق، مش في أي شات.</div>
    ${hasTok ? '<div class="a-ok">✔ المفتاح محفوظ على الجهاز</div><button class="a-btn g" id="p-go">🌍 انشر دلوقتي</button> <button class="a-btn l" id="p-forget">مسح المفتاح</button>'
      : '<label>GitHub Token</label><input id="p-tok" type="password" dir="ltr" autocomplete="off" placeholder="github_pat_..."><button class="a-btn g" id="p-save">حفظ المفتاح</button>'}
    <div id="p-msg"></div></div>
  <div class="a-card"><b>↩️ رجوع للأصل</b><div class="a-note">بيمسح تعديلاتك على الجهاز ده بس (اللي اتنشر للكل بيفضل).</div><button class="a-btn r" id="b-clear">مسح تعديلات الجهاز</button></div>`;
  const out = ()=> JSON.stringify(Object.assign({}, getLocal(), {_note:'etkalem local edits'}), null, 1);
  $('#b-exp').onclick=()=> download('etkalem-backup-'+new Date().toISOString().slice(0,10)+'.json', out());
  $('#b-copy').onclick=async()=>{ try{ await navigator.clipboard.writeText(out()); $('#b-msg').innerHTML='<span class="a-ok">✔ اتنسخ</span>'; }catch(e){ $('#b-paste').value=out(); $('#b-msg').innerHTML='<span class="a-err">النسخ مرفوض، النص اتحط في الخانة فوق انسخه بإيدك.</span>'; } };
  const doImport = txt=>{
    try{ const j=JSON.parse(txt); if (!j || typeof j!=='object' || !KINDS.some(k=>j[k])) throw 0;
      if (!confirm('الاسترجاع هيستبدل تعديلات الجهاز الحالية. تكمل؟')) return;
      saveLocal(normalize(j)); applyAll(); rebuildUI(); $('#b-msg').innerHTML='<span class="a-ok">✔ اتسترجع</span>';
    }catch(e){ $('#b-msg').innerHTML='<span class="a-err">الملف مش نسخة صالحة.</span>'; }
  };
  $('#b-file').onchange=e=>{ const f=e.target.files[0]; if (f) f.text().then(doImport); };
  $('#b-imp').onclick=()=>{ const t=$('#b-paste').value.trim(); if (t) doImport(t); };
  $('#b-clear').onclick=()=>{ if (confirm('تمسح كل تعديلات الجهاز ده؟ اعمل نسخة احتياطية الأول.')){ saveLocal(emptyLayer()); applyAll(); rebuildUI(); tabBak(); } };
  if (hasTok){
    $('#p-forget').onclick=()=>{ localStorage.removeItem(K_TOK); tabBak(); };
    $('#p-go').onclick=publish;
  } else {
    $('#p-save').onclick=()=>{ const t=$('#p-tok').value.trim(); if (!/^(github_pat_|ghp_)/.test(t)){ $('#p-msg').innerHTML='<span class="a-err">الشكل مش شكل مفتاح GitHub.</span>'; return; } localStorage.setItem(K_TOK,t); tabBak(); };
  }
}
async function publish(){
  const msg=$('#p-msg'), tok=localStorage.getItem(K_TOK); const set=(h)=>msg.innerHTML=h;
  if (!confirm('تنشر كل تعديلاتك لكل المستخدمين؟')) return;
  const payload = merged();
  const body = JSON.stringify(payload, null, 1);
  const url = `https://api.github.com/repos/${REPO}/contents/${FILE}`;
  const H = {Authorization:'Bearer '+tok, Accept:'application/vnd.github+json'};
  try{
    set('⏳ جاري النشر...');
    let sha; const g = await fetch(url+'?ref=main', {headers:H});
    if (g.status===200) sha = (await g.json()).sha; else if (g.status!==404){ throw new Error(g.status===401?'المفتاح غلط أو منتهي':'فشل القراءة ('+g.status+')'); }
    const p = await fetch(url, {method:'PUT', headers:Object.assign({'Content-Type':'application/json'},H), body:JSON.stringify({message:'Update app content from admin', content:toB64(body), branch:'main', sha})});
    if (!p.ok) throw new Error(p.status===403||p.status===404 ? 'المفتاح مالوش صلاحية الكتابة على المستودع' : 'فشل النشر ('+p.status+')');
    localStorage.setItem(K_REMOTE, JSON.stringify(normalize(payload))); saveLocal(emptyLayer()); applyAll(); rebuildUI();
    set('<span class="a-ok">✔ اتنشر. المستخدمين هياخدوه خلال دقيقة أو اتنين. تعديلات الجهاز اتنقلت للنسخة المنشورة.</span>');
  }catch(e){ set('<span class="a-err">'+esc(String(e.message||e))+'</span>'); }
}

/* ===== إعدادات ===== */
function tabSet(){
  $('#a-body').innerHTML = `<div class="a-card"><b>🔑 تغيير كلمة السر</b>
    <input id="c-old" type="password" placeholder="كلمة السر الحالية" autocomplete="off">
    <input id="c-new" type="password" placeholder="كلمة السر الجديدة (6 حروف على الأقل)" autocomplete="off">
    <div id="c-msg"></div><button class="a-btn g" id="c-go">تغيير</button></div>
  <div class="a-note">كلمة السر بتحمي لوحة التحكم على الموبايل ده بس. التطبيق نفسه مفتوح، فأي حد يفتحه على موبايله يقدر يعمل لوحة تحكم خاصة بيه، لكن ده ماله أي تأثير على نسختك أو على باقي الناس. اللي بيغيّر للكل هو النشر بمفتاح GitHub بس.</div>`;
  $('#c-go').onclick=async()=>{
    const m=$('#c-msg'); try{
      if (!(await checkPw($('#c-old').value))){ m.innerHTML='<span class="a-err">كلمة السر الحالية غلط.</span>'; return; }
      const n=$('#c-new').value; if (n.length<6){ m.innerHTML='<span class="a-err">6 حروف على الأقل.</span>'; return; }
      await setPw(n); m.innerHTML='<span class="a-ok">✔ اتغيرت</span>';
    }catch(e){ m.innerHTML='<span class="a-err">'+(e&&e.locked?'استنى '+e.locked+' ثانية':'حصل خطأ')+'</span>'; }
  };
}
})();
