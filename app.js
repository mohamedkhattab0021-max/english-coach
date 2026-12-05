/* اتكلم English — منطق التطبيق كله: نطق + جرامر + محادثة */
'use strict';

/* ================= أدوات صوت عامة ================= */
let VOICES = [];
function loadVoices(){ VOICES = window.speechSynthesis ? speechSynthesis.getVoices() : []; }
if (window.speechSynthesis){ loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }

function pickVoice(){
  if (!VOICES.length) loadVoices();
  const pref = ['Google US English','Samantha','Microsoft Aria','en-US'];
  let v = VOICES.find(v=>/google us english/i.test(v.name));
  if (!v) v = VOICES.find(v=>v.lang==='en-US' && /female|aria|zira|samantha/i.test(v.name));
  if (!v) v = VOICES.find(v=>v.lang==='en-US');
  if (!v) v = VOICES.find(v=>v.lang && v.lang.startsWith('en'));
  return v || null;
}

let CURRENT_UTTER = null;
function speak(text, opts){
  opts = opts || {};
  return new Promise(resolve=>{
    if (!window.speechSynthesis){ resolve(); return; }
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice(); if (v) u.voice = v;
    u.lang = 'en-US';
    u.rate = opts.rate || 0.95;
    CURRENT_UTTER = u;
    if (opts.onWord){
      u.onboundary = e=>{
        if (e.name === 'word' || e.charIndex !== undefined){ opts.onWord(e.charIndex); }
      };
    }
    u.onend = ()=>{ if (opts.onend) opts.onend(); resolve(); };
    u.onerror = ()=>{ resolve(); };
    speechSynthesis.speak(u);
  });
}
function stopSpeak(){ if (window.speechSynthesis) speechSynthesis.cancel(); }

/* التعرف على الصوت */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function sttSupported(){ return !!SR; }
let LISTEN_BUSY = false;
let CUR_CANCEL = null;
let REC = null;          // نسخة تعرف واحدة بس بنعيد استخدامها
let REC_ACTIVE = false;
const sleep = ms=>new Promise(r=>setTimeout(r,ms));
function pauseAllAudio(){
  // مانلغيش النطق إلا لو شغال فعلًا (الإلغاء قبل المايك مباشرة بيعمل aborted على أندرويد)
  try{ if (window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel(); }catch(e){}
  ['pron-audio','phon-audio','dict-audio'].forEach(id=>{ const a=document.getElementById(id); if(a) try{a.pause();}catch(e){} });
}
function getRec(){
  if (REC) return REC;
  REC = new SR();
  REC.lang = 'en-US';
  REC.continuous = false;
  REC.interimResults = true;
  REC.maxAlternatives = 5;
  return REC;
}
function listenOnce(onInterim){
  return new Promise((resolve, reject)=>{
    const rec = getRec();
    let done = false, heard = false, lastText = '';
    const partial = ()=> lastText.trim() ? [{text:lastText.trim(), conf:0, interim:true}] : null;
    const finish = (fn, v)=>{ if (done) return; done = true; clearTimeout(guard); REC_ACTIVE = false; ACTIVE_REC = null; CUR_CANCEL = null;
      rec.onresult = rec.onerror = rec.onend = rec.onstart = null; fn(v); };
    const guard = setTimeout(()=>{ try{rec.stop();}catch(e){} setTimeout(()=>{ const p=partial(); p ? finish(resolve,p) : finish(reject,{error:'no-speech'}); },800); }, 8000);
    CUR_CANCEL = ()=>{ try{rec.stop();}catch(e){} finish(reject,{error:'cancelled'}); };
    rec.onstart = ()=>{ REC_ACTIVE = true; };
    rec.onresult = e=>{
      heard = true;
      // النص اللي اتسمع لحد دلوقتي (مؤقت أو نهائي) — بنعرضه فورًا ونحتفظ بيه
      let txt = '', allFinal = true;
      try{
        for (let i=0;i<e.results.length;i++){
          txt += (e.results[i][0].transcript || '') + ' ';
          if (!e.results[i].isFinal) allFinal = false;
        }
      }catch(err){}
      txt = txt.trim();
      if (txt){ lastText = txt; if (onInterim) try{ onInterim(txt, allFinal); }catch(x){} }
      if (!allFinal) return;
      const alts = [];
      try{
        const r = e.results[e.results.length-1];
        for (let i=0;i<r.length;i++){
          const t = r[i].transcript || '';
          if (t.trim()) alts.push({text:(i===0 && e.results.length>1)? txt : t, conf:r[i].confidence||0});
        }
      }catch(err){}
      finish(resolve, alts.length ? alts : (partial()||[]));
    };
    rec.onerror = e=>{ const p=partial(); (p && e.error!=='not-allowed' && e.error!=='service-not-allowed') ? finish(resolve,p) : finish(reject, e); };
    rec.onend = ()=>{ const p=partial(); p ? finish(resolve,p) : (!heard && finish(reject,{error:'no-speech'})); };
    ACTIVE_REC = rec;
    try{ rec.start(); }
    catch(err){
      // لو لسه شغالة من ضغطة قبل كده: نقفلها بهدوء ونرجع نحاول
      REC = null; REC_ACTIVE = false;
      finish(reject, {error:'start-failed'});
    }
  });
}
/* كل ضغطة على المايك شغالة. أي خطأ مؤقت (aborted / no-speech / start-failed) بنعيد المحاولة بهدوء من غير ما نظهر خطأ */
async function listen(onRetry, onInterim){
  if (!SR) throw {error:'stt-not-supported'};
  if (LISTEN_BUSY){ try{ REC && REC.stop(); }catch(e){} await sleep(500); }
  LISTEN_BUSY = true;
  try{
    pauseAllAudio();
    await sleep(350);   // نسيب النظام يفضي المايك/الصوت
    let lastErr = null;
    const MAX = 3;
    let nsRetries = 0;
    const t0 = Date.now();
    for (let attempt=0; attempt<MAX; attempt++){
      try{
        { const r = await listenOnce(onInterim); statInc('micOk'); return r; }
      }catch(e){
        lastErr = e;
        const c = e && e.error;
        if (c==='cancelled') throw e;
        const soft = (c==='aborted' || c==='start-failed');
        const retryable = soft || c==='no-speech';
        if (c==='no-speech' && ++nsRetries > 1) break;   // مرة واحدة بس لو مسمعش
        if (!retryable || attempt===MAX-1 || Date.now()-t0 > 20000) break;
        REC = null;                 // نسخة جديدة نضيفة بعد أي فشل
        if (!soft && onRetry) onRetry(attempt+1);
        await sleep(soft ? 600 : 350);
      }
    }
    statInc('micFail'); statInc('err:'+((lastErr&&lastErr.error)||'no-speech'));
    throw lastErr || {error:'no-speech'};
  } finally { LISTEN_BUSY = false; }
}
let ACTIVE_REC = null;
function stopListen(){ try{ if (CUR_CANCEL) CUR_CANCEL(); else if (REC) REC.stop(); }catch(e){} }

/* رسالة واضحة لكل سبب فشل — مفيش "مسمعتش حاجة" عامة تاني */
function sttErrorMsg(e){
  const code = (e && (e.error || e.message)) || '';
  switch (code){
    case 'not-allowed':
    case 'service-not-allowed':
      return 'الميكروفون مرفوض — دوس على علامة القفل 🔒 جنب رابط الصفحة فوق، اختار "السماح" للميكروفون، وبعدين جرب تاني.';
    case 'network':
      return 'التعرف على الصوت بيحتاج إنترنت شغال — تأكد من النت وجرب تاني.';
    case 'audio-capture':
      return 'المتصفح مش لاقي المايك — قفل أي تطبيق تاني بيستخدم المايك وجرب تاني.';
    case 'no-speech':
      return 'مسمعتش أي صوت — قرب من المايك واتكلم بصوت أعلى، ولو في ضوضاء روح مكان هادي.';
    case 'cancelled':
      return 'تمام، وقفت التسجيل. دوس 🎤 تاني لما تكون جاهز.';
    case 'aborted':
    case 'start-failed':
      return 'المايك مشغول لحظة — دوس 🎤 تاني، ولو استمرت اكتب جملتك في الخانة تحت.';
    case 'stt-not-supported':
      return 'المتصفح ده مش بيدعم التعرف على الصوت — افتح التطبيق في متصفح كروم.';
    default:
      return 'حصلت مشكلة في التسجيل (' + (code || 'سبب غير معروف') + ') — جرب تاني.';
  }
}
/* نجرب كل البدائل اللي سمعناها ونختار الأقرب للجملة المطلوبة */
function bestMatch(target, alts){
  let best = {said:'', conf:0, res:null};
  (alts||[]).forEach(a=>{
    const res = alignWords(target, a.text);
    if (!best.res || res.score > best.res.score ||
        (res.score === best.res.score && a.conf > best.conf)){
      best = {said:a.text, conf:a.conf, res};
    }
  });
  return best;
}

/* تطبيع الكلمات للمقارنة */
function normWords(s){
  return (s||'').toLowerCase()
    .replace(/[.,!?;:'"()\-\u2013\u2014]/g,' ')
    .replace(/\s+/g,' ').trim()
    .split(' ').filter(Boolean);
}
/* محاذاة LCS: يرجع لكل كلمة في الهدف هل اتقالت صح ولا لا */
function alignWords(target, said){
  const t = normWords(target), u = normWords(said);
  const n = t.length, m = u.length;
  const dp = Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for (let i=n-1;i>=0;i--) for (let j=m-1;j>=0;j--){
    dp[i][j] = t[i]===u[j] ? dp[i+1][j+1]+1 : Math.max(dp[i+1][j], dp[i][j+1]);
  }
  const tOk = new Array(n).fill(false);
  let i=0,j=0;
  while(i<n && j<m){
    if (t[i]===u[j]){ tOk[i]=true; i++; j++; }
    else if (dp[i+1][j] >= dp[i][j+1]) i++;
    else j++;
  }
  const matched = tOk.filter(Boolean).length;
  return {t, tOk, matched, score: n? Math.round(100*matched/n) : 0};
}

/* التقدم المحفوظ */
/* إحصائيات استخدام بسيطة على الجهاز (بتظهر في لوحة التحكم) */
function statInc(k, scId){
  try{
    const st = JSON.parse(localStorage.getItem('ec_stats')||'{}'); st.c = st.c||{}; st.sc = st.sc||{}; st.days = st.days||{};
    st.c[k] = (st.c[k]||0)+1; if (scId) st.sc[scId] = (st.sc[scId]||0)+1;
    localStorage.setItem('ec_stats', JSON.stringify(st));
  }catch(e){}
}
try{ const st0 = JSON.parse(localStorage.getItem('ec_stats')||'{}'); st0.days = st0.days||{}; st0.days[new Date().toISOString().slice(0,10)] = 1; localStorage.setItem('ec_stats', JSON.stringify(st0)); }catch(e){}
const store = {
  get(){ try{ return JSON.parse(localStorage.getItem('ec_progress')||'{}'); }catch(e){ return {}; } },
  set(o){ localStorage.setItem('ec_progress', JSON.stringify(o)); },
  patch(k,v){ const o=store.get(); o[k]=Object.assign({}, o[k]||{}, v); store.set(o); }
};

/* ================= التبويبات ================= */
document.querySelectorAll('.tabbtn').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    document.querySelectorAll('.tabbtn').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.tab-page').forEach(p=>p.classList.add('hidden'));
    document.getElementById(btn.dataset.tab).classList.remove('hidden');
    stopSpeak(); stopListen(); try{ if (LIST_AUDIO) LIST_AUDIO.pause(); }catch(e){}
    try{ stopDictAudio(); }catch(e){}
    ['pron-audio','phon-audio','dict-audio'].forEach(id=>{
      const a = document.getElementById(id);
      if (a) try{ a.pause(); }catch(e){}
    });
  });
});

/* ================= قسم النطق (الجمل) ================= */
const pronState = {sec:'everyday', lvl:'kids', idx:0, list:[], recording:false, hasAudio:false};
const SEC_MAP = {};
SECTIONS.forEach(s=> SEC_MAP[s.id]=s);

function buildPronChips(){
  const box = document.getElementById('pron-sections');
  box.innerHTML = '';
  let lastGrp = '';
  SECTIONS.forEach(sec=>{
    if (sec.grp && sec.grp!==lastGrp){ lastGrp = sec.grp; const h=document.createElement('div'); h.className='grp-label'; h.textContent='— '+sec.grp+' —'; box.appendChild(h); }
    const b = document.createElement('button');
    b.className = 'chip' + (pronState.sec===sec.id?' active':'');
    b.textContent = sec.icon + ' ' + sec.title;
    b.onclick = ()=>{ pronState.sec=sec.id; buildPronChips(); buildPronList(); };
    box.appendChild(b);
  });
  const lv = document.getElementById('pron-levels');
  lv.innerHTML = '';
  if (pronState.sec==='everyday'){
    [['kids','أطفال 👶'],['beginner','مبتدئ'],['intermediate','متوسط'],['advanced','متقدم']].forEach(([id,name])=>{
      const b = document.createElement('button');
      b.className = 'chip' + (pronState.lvl===id?' active':'');
      b.textContent = name;
      b.onclick = ()=>{ pronState.lvl=id; buildPronChips(); buildPronList(); };
      lv.appendChild(b);
    });
  }
}
function filteredSentences(){
  return SENTENCES.filter(s=> s.sec===pronState.sec && (pronState.sec!=='everyday' || s.lvl===pronState.lvl));
}
function buildPronList(){
  const prog = store.get().pronDone || {};
  const box = document.getElementById('pron-list');
  box.innerHTML = '';
  const list = filteredSentences();
  if (!list.length){ box.innerHTML = '<p style="color:var(--muted)">مفيش جمل في المستوى ده.</p>'; return; }
  list.forEach((s,i)=>{
    const key = s.en;
    const card = document.createElement('div');
    card.className = 'card';
    const tag = s.sec==='everyday' ? LEVEL_NAMES[s.lvl] : (SEC_MAP[s.sec]? SEC_MAP[s.sec].title : '');
    card.innerHTML = `<div class="card-top"><h3 class="en-sub" dir="ltr">${s.en}</h3><button class="practice-btn" aria-label="تمرين">🎤 تمرين</button></div>
      <div class="sub">${s.ar} · ${tag}</div>
      ${prog[key] ? '<div class="done-mark">✔ اتقالت صح ('+prog[key]+'%)</div>' : ''}`;
    // لمسة على الجملة = تشغيل الصوت فورًا في مكانها (من غير أي سكرول)
    card.onclick = ()=> playListClip(s, card);
    // زرار صغير منفصل لفتح التمرين
    card.querySelector('.practice-btn').onclick = ev=>{ ev.stopPropagation(); openPronPlayer(list, i); };
    box.appendChild(card);
  });
}
let LIST_AUDIO = null;
function playListClip(s, card){
  try{ if (LIST_AUDIO){ LIST_AUDIO.pause(); } }catch(e){}
  stopSpeak();
  document.querySelectorAll('#pron-list .card.playing').forEach(c=>c.classList.remove('playing'));
  const pa = document.getElementById('pron-audio'); try{ pa.pause(); }catch(e){}
  card.classList.add('playing');
  if (s.noaudio){ speak(s.en, {rate:0.9}).then(()=>card.classList.remove('playing')); return; }
  LIST_AUDIO = new Audio('./audio/' + (s.asec||s.sec) + '/' + s.id + '.mp3');
  LIST_AUDIO.onended = LIST_AUDIO.onerror = ()=> card.classList.remove('playing');
  LIST_AUDIO.play().catch(()=>{ card.classList.remove('playing'); speak(s.en, {rate:0.9}); });
}
function markSel(){
  const cs=[...document.querySelectorAll('#pron-list .card')];
  cs.forEach((c,k)=>c.classList.toggle('sel',k===pronState.idx));
  document.getElementById('pron-list').classList.add('pad-player');
}
function openPronPlayer(list, idx){
  pronState.list = list; pronState.idx = idx;
  document.getElementById('pron-player').classList.remove('hidden');
  renderPronSentence();
  markSel();
  // نسمعها فورًا من مكانها من غير أي سكرول
  setTimeout(()=>playSentence(0.95), 150);
}
function renderPronSentence(){
  const s = pronState.list[pronState.idx];
  const box = document.getElementById('pron-sentence');
  box.innerHTML = normWordsKeepPunct(s.en).map(w=>`<span class="w">${w}</span>`).join(' ');
  document.getElementById('pron-translation').textContent = s.ar;
  const tag = s.sec==='everyday' ? LEVEL_NAMES[s.lvl] : (SEC_MAP[s.sec]? SEC_MAP[s.sec].title : '');
  document.getElementById('pron-counter').textContent =
    `جملة ${pronState.idx+1} من ${pronState.list.length} · ${tag}`;
  document.getElementById('pron-result').innerHTML = '';
  document.getElementById('pron-rec-status').textContent = '';
  const a = document.getElementById('pron-audio');
  pronState.hasAudio = false;
  a.removeAttribute('src');
  a.load();
  a.onloadeddata = ()=>{ pronState.hasAudio = true; };
  a.onerror = ()=>{ pronState.hasAudio = false; };
  if (!s.noaudio) a.src = './audio/' + (s.asec||s.sec) + '/' + s.id + '.mp3';
}
function normWordsKeepPunct(s){ return s.split(/\s+/).filter(Boolean); }

async function playSentence(rate){
  const s = pronState.list[pronState.idx];
  const spans = [...document.querySelectorAll('#pron-sentence .w')];
  spans.forEach(sp=>sp.classList.remove('said'));
  const eq = document.getElementById('pron-eq');
  eq.classList.add('on');
  const words = normWordsKeepPunct(s.en);
  // لو فيه صوت مدمج: شغّله ونوّر الكلمات على طول مدته (كاراوكي)
  if (pronState.hasAudio){
    stopSpeak();
    const a = document.getElementById('pron-audio');
    a.currentTime = 0;
    a.playbackRate = rate >= 0.9 ? 1.0 : 0.6;
    const iv = setInterval(()=>{
      const dur = a.duration || 1;
      const k = Math.min(words.length-1, Math.floor(words.length * a.currentTime / dur));
      spans.forEach((sp,i)=> sp.classList.toggle('said', i<=k));
      if (a.ended || a.currentTime >= dur - 0.05){
        clearInterval(iv);
        spans.forEach(sp=>sp.classList.add('said'));
        eq.classList.remove('on');
      }
    }, 100);
    try{ await a.play(); }catch(e){}
    return;
  }
  // حساب بداية كل كلمة في النص
  const starts = []; let pos = 0;
  words.forEach(w=>{ starts.push(s.en.indexOf(w, pos)); pos = s.en.indexOf(w, pos) + w.length; });
  let fallbackTimer = null;
  let usedBoundary = false;
  const hiByChar = ci=>{
    usedBoundary = true;
    let k = 0;
    for (let i=0;i<starts.length;i++){ if (starts[i] <= ci) k = i; }
    spans.forEach((sp,i)=> sp.classList.toggle('said', i<=k));
  };
  const p = speak(s.en, {rate, onWord: hiByChar, onend:()=> eq.classList.remove('on')});
  // fallback لو المتصفح مابيدعمش boundary: نور الكلمات بالتوقيت
  setTimeout(()=>{
    if (!usedBoundary){
      const per = (s.en.length / (rate||1)) / 11 * 1000 / Math.max(words.length,1) / 12;
      let k = 0;
      fallbackTimer = setInterval(()=>{
        spans.forEach((sp,i)=> sp.classList.toggle('said', i<=k));
        k++;
        if (k>=words.length){ clearInterval(fallbackTimer); }
      }, Math.max(140, (1100/(rate||1))/2));
      setTimeout(()=> clearInterval(fallbackTimer), 20000);
    }
  }, 700);
  await p;
  if (fallbackTimer) clearInterval(fallbackTimer);
  spans.forEach(sp=>sp.classList.add('said'));
  eq.classList.remove('on');
}

document.getElementById('pron-play').onclick = ()=> playSentence(0.95);
document.getElementById('pron-slow').onclick = ()=> playSentence(0.55);
document.getElementById('pron-repeat').onclick = ()=> playSentence(0.95);
document.getElementById('pron-prev').onclick = ()=>{ if (pronState.idx>0){ pronState.idx--; renderPronSentence(); markSel(); } };
document.getElementById('pron-next').onclick = ()=>{ if (pronState.idx<pronState.list.length-1){ pronState.idx++; renderPronSentence(); markSel(); } };
document.getElementById('pron-close').onclick = ()=>{
  stopSpeak();
  const a = document.getElementById('pron-audio');
  try{ a.pause(); }catch(e){}
  document.getElementById('pron-player').classList.add('hidden');
  document.getElementById('pron-list').classList.remove('pad-player'); const y=window.scrollY; buildPronList(); window.scrollTo(0,y);
};

/* ================= قسم الصوتيات ================= */
const phonState = {idx:0, hasAudio:false};

function buildPhonGrid(){
  const box = document.getElementById('phon-grid');
  box.innerHTML = '';
  PHONICS.forEach((p,i)=>{
    const card = document.createElement('div');
    card.className = 'phon-card';
    card.innerHTML = `<div class="phon-big" dir="ltr">${p.letters}</div>
      <div class="phon-ex" dir="ltr">${p.word}</div>
      <div class="phon-ar">${p.wordAr}</div>`;
    card.onclick = ()=> openPhonPlayer(i);
    box.appendChild(card);
  });
}
function openPhonPlayer(i){
  phonState.idx = i;
  document.getElementById('phon-player').classList.remove('hidden');
  renderPhon();
  document.getElementById('phon-player').scrollIntoView({behavior:'smooth'});
}
function renderPhon(){
  const p = PHONICS[phonState.idx];
  document.getElementById('phon-letters').textContent = p.letters;
  document.getElementById('phon-word').textContent = p.word;
  document.getElementById('phon-word-ar').textContent = p.wordAr + ' · ' + (phonState.idx+1) + ' من ' + PHONICS.length;
  document.getElementById('phon-rec-status').textContent = '';
  const a = document.getElementById('phon-audio');
  phonState.hasAudio = false;
  a.removeAttribute('src');
  a.load();
  a.onloadeddata = ()=>{ phonState.hasAudio = true; };
  a.onerror = ()=>{ phonState.hasAudio = false; };
  a.src = './audio/phonics/' + p.id + '.mp3';
}
async function playPhon(rate){
  const p = PHONICS[phonState.idx];
  if (phonState.hasAudio){
    stopSpeak();
    const a = document.getElementById('phon-audio');
    a.currentTime = 0;
    a.playbackRate = rate >= 0.9 ? 1.0 : 0.6;
    try{ await a.play(); }catch(e){}
    return;
  }
  await speak(p.letters + '. ' + p.word, {rate});
}
document.getElementById('phon-play').onclick = ()=> playPhon(0.95);
document.getElementById('phon-slow').onclick = ()=> playPhon(0.55);
document.getElementById('phon-close').onclick = ()=>{
  stopSpeak();
  const a = document.getElementById('phon-audio');
  try{ a.pause(); }catch(e){}
  document.getElementById('phon-player').classList.add('hidden');
};
document.getElementById('phon-rec').onclick = async ()=>{
  if (LISTEN_BUSY){ stopListen(); return; }
  if (!sttSupported()){
    document.getElementById('phon-rec-status').textContent =
      'التسجيل الصوتي مش مدعوم في المتصفح ده — جرّب كروم على أندرويد.';
    return;
  }
  const p = PHONICS[phonState.idx];
  const btn = document.getElementById('phon-rec');
  const status = document.getElementById('phon-rec-status');
  btn.classList.add('listening');
  status.textContent = 'بتسمعك... قول "' + p.word + '" 🎤';
  try{
    const alts = await listen(n=>{ status.textContent='لسه بسمعك... قول "'+p.word+'" تاني 🎤'; },
      t=>{ status.textContent='🎧 سمعتك: ' + t + ' ...'; });
    btn.classList.remove('listening');
    const best = bestMatch(p.word, alts);
    if (!best.res){
      status.textContent = sttErrorMsg({error:'no-speech'});
    } else if (best.res.score >= 60){
      status.textContent = 'ممتاز! قلتها صح 👏 سمعتك بتقول: ' + best.said;
    } else {
      status.textContent = 'مش صح ❌ المفروض تقول "' + p.word + '" لكن سمعتك بتقول "' + best.said + '" — اسمعها تاني وكرر.';
    }
  }catch(e){
    btn.classList.remove('listening');
    status.textContent = sttErrorMsg(e);
  }
};

document.getElementById('pron-rec').onclick = async ()=>{
  if (LISTEN_BUSY){ stopListen(); return; }
  if (!sttSupported()){
    document.getElementById('pron-rec-status').textContent =
      'التسجيل الصوتي مش مدعوم في المتصفح ده — جرّب كروم على أندرويد.';
    return;
  }
  const btn = document.getElementById('pron-rec');
  const status = document.getElementById('pron-rec-status');
  const s = pronState.list[pronState.idx];
  btn.classList.add('listening');
  status.textContent = 'بتسمعك... اقول الجملة دلوقتي 🎤';
  try{
    const alts = await listen(n=>{ status.textContent='لسه بسمعك... قول الجملة 🎤 (محاولة '+(n+1)+')'; },
      t=>{ status.textContent='🎧 سمعتك: ' + t + ' ...'; });
    btn.classList.remove('listening');
    const best = bestMatch(s.en, alts);
    if (!best.res){
      status.textContent = sttErrorMsg({error:'no-speech'});
      return;
    }
    const res = best.res;
    const spans = [...document.querySelectorAll('#pron-sentence .w')];
    // نطابق على الكلمات بدون علامات الترقيم
    let wi = 0;
    spans.forEach(sp=>{
      const w = sp.textContent;
      const clean = normWords(w).length ? normWords(w)[0] : w.toLowerCase();
      let ok = false;
      if (res.t[wi] === clean){ ok = res.tOk[wi]; wi++; }
      else { ok = res.tOk[Math.min(wi, res.tOk.length-1)] || false; wi++; }
      sp.style.color = ok ? 'var(--right)' : 'var(--wrong)';
    });
    const wrong = res.t.filter((w,i)=>!res.tOk[i]);
    document.getElementById('pron-result').innerHTML =
      `سمعتك بتقول: "<i>${escapeHtml(best.said)}</i>"<br>` +
      `<span class="score-pill">النتيجة: ${res.score}% ${res.score>=85?'🏆':res.score>=60?'💪':'🔁'}</span>` +
      (wrong.length ? `<br><span class="wrong-words">❌ الكلمات الغلط: <b>${wrong.join('، ')}</b></span>` : '<br><span class="wrong-words all-right">✅ كل الكلمات صح</span>');
    if (res.score >= 85){
      status.textContent = 'ممتاز! قلتها صح 👏';
      store.patch('pronDone', {[s.en]: Math.max(res.score, (store.get().pronDone||{})[s.en]||0)});
    } else if (res.score >= 60){
      status.textContent = wrong.length ? ('قريبة! ركز في: ' + wrong.join('، ')) : 'قريبة! اسمع الجملة وكرر.';
    } else {
      status.textContent = 'لسه محتاجة شغل — دوس 🐢 بطيء واسمعها ببطء، وبعدين كرر.';
    }
  }catch(e){
    btn.classList.remove('listening');
    status.textContent = sttErrorMsg(e);
  }
};

function escapeHtml(s){ return (s||'').replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

/* ================= قسم الجرامر ================= */
function buildGramList(){
  const prog = store.get().quiz || {};
  const box = document.getElementById('gram-list');
  box.innerHTML = '';
  GRAMMAR_LESSONS.forEach(L=>{
    const card = document.createElement('div');
    card.className = 'card';
    const q = prog[L.id];
    card.innerHTML = `<h3>${L.title}</h3>
      <div class="sub">${L.intro.slice(0,80)}...</div>
      ${q!=null ? `<div class="done-mark">✔ نتيجة الامتحان: ${q}/${L.quiz.length}</div>` : ''}`;
    card.onclick = ()=> openLesson(L);
    box.appendChild(card);
  });
  document.getElementById('gram-lesson').classList.add('hidden');
  box.classList.remove('hidden');
}
function openLesson(L){
  document.getElementById('gram-list').classList.add('hidden');
  const box = document.getElementById('gram-lesson');
  box.classList.remove('hidden');
  const imgHtml = `<img src="./img-${L.id}.png" alt="" style="width:100%;border-radius:14px;margin:10px 0" onerror="this.style.display='none'">`;
  box.innerHTML = `
    <button class="ghost-btn" id="gram-back">✕ رجوع للدروس</button>
    <div class="lesson-body">
      <h2 style="font-size:1.1rem">${L.title}</h2>
      <button class="narr-btn" id="narr-btn">🔊 اسمع الشرح بالعربي</button>
      ${imgHtml}
      <p style="margin-top:6px">${L.intro}</p>
      <h3>📌 القواعد</h3>
      <ul>${L.rules.map(r=>`<li>${r}</li>`).join('')}</ul>
      <h3>🗣️ أمثلة</h3>
      <table class="ex-table">
        ${L.examples.map(e=>`<tr><td class="en">${e.en}</td><td>${e.ar}</td></tr>`).join('')}
      </table>
      <h3>⚠️ أخطاء شائعة</h3>
      ${L.mistakes.map(m=>`<div class="mistake">
        <span class="wrong" dir="ltr">${m.wrong}</span> ←
        <span class="right" dir="ltr">${m.right}</span>
        <div style="color:var(--muted);margin-top:4px">${m.note}</div>
      </div>`).join('')}
      <h3>✏️ امتحان سريع</h3>
      <div class="quiz" id="quiz-box"></div>
    </div>`;
  document.getElementById('gram-back').onclick = buildGramList;
  const nb = document.getElementById('narr-btn');
  let narrAudio = null;
  nb.onclick = ()=>{
    stopSpeak();
    if (narrAudio){ narrAudio.pause(); narrAudio = null; nb.textContent = '🔊 اسمع الشرح بالعربي'; return; }
    narrAudio = new Audio('./narr-' + L.id + '.mp3');
    narrAudio.onended = ()=>{ nb.textContent = '🔊 اسمع الشرح بالعربي'; narrAudio = null; };
    narrAudio.onerror = ()=>{
      narrAudio = null; nb.textContent = '🔊 اسمع الشرح بالعربي';
      const plain = L.intro + '. ' + L.rules.map(r=>stripTags(r)).join('. ');
      speakAr(plain);
    };
    nb.textContent = '⏸ وقف الشرح';
    narrAudio.play().catch(()=>{});
  };
  box.scrollIntoView({behavior:'smooth'});
  runQuiz(L, document.getElementById('quiz-box'));
}
function runQuiz(L, box){
  let i = 0, score = 0;
  function renderQ(){
    if (i >= L.quiz.length){
      box.innerHTML = `<div class="quiz-result">
        <div style="font-size:2rem">${score===L.quiz.length?'🏆':score>=L.quiz.length/2?'💪':'📖'}</div>
        <p>نتيجتك: <b>${score} من ${L.quiz.length}</b></p>
        <p style="color:var(--muted);font-size:.85rem;margin-top:6px">
          ${score===L.quiz.length?'ممتاز! الدرس ده تمام ✅':'راجع الشرح فوق وجرب تاني في أي وقت.'}</p>
        <button class="mid-btn" id="quiz-retry">🔁 إعادة الامتحان</button>
      </div>`;
      store.patch('quiz', {[L.id]: score});
      document.getElementById('quiz-retry').onclick = ()=>{ i=0; score=0; renderQ(); };
      return;
    }
    const q = L.quiz[i];
    box.innerHTML = `<div class="q">سؤال ${i+1} من ${L.quiz.length}: ${q.q}
        <span class="en">${q.en}</span></div>
      <div class="progress-line"><div style="width:${100*i/L.quiz.length}%"></div></div>`;
    q.opts.forEach((opt,oi)=>{
      const b = document.createElement('button');
      b.className = 'opt';
      b.textContent = opt;
      b.onclick = ()=>{
        [...box.querySelectorAll('.opt')].forEach(x=>x.disabled=true);
        if (oi === q.a){ b.classList.add('correct'); score++; }
        else { b.classList.add('wrong'); [...box.querySelectorAll('.opt')][q.a].classList.add('correct'); }
        const ex = document.createElement('div');
        ex.className = 'explain';
        ex.innerHTML = '💡 ' + q.ex;
        box.appendChild(ex);
        const nb = document.createElement('button');
        nb.className = 'big-btn';
        nb.style.marginTop = '10px';
        nb.textContent = (i+1<L.quiz.length) ? 'السؤال اللي بعده' : 'شوف النتيجة';
        nb.onclick = ()=>{ i++; renderQ(); };
        box.appendChild(nb);
      };
      box.appendChild(b);
    });
  }
  renderQ();
}

/* ================= قسم المحادثة ================= */
const chatState = {
  level: localStorage.getItem('ec_level') || 'beginner',
  mode: 'scenario',
  scenario: null, step: 0, reprompts: 0, rightCount: 0,
  openIdx: 0,
  drill: null,
  aiHistory: [],
};
document.getElementById('chat-level').value = chatState.level;

const MODES = [
  ['scenario','🎭 سيناريو'],
  ['open','💬 أسئلة مفتوحة'],
  ['drill','🔁 تمرين تكرار'],
  ['ai','✨ AI حر (اختياري)'],
];
function aiAvailable(){
  return !!(window.APP_CONFIG && APP_CONFIG.GEMINI_API_KEY);
}
function buildModeSelect(){
  const sel = document.getElementById('chat-mode');
  sel.innerHTML = '';
  MODES.forEach(([id,name])=>{
    if (id==='ai' && !aiAvailable()) return;
    const o = document.createElement('option');
    o.value = id; o.textContent = name;
    sel.appendChild(o);
  });
  sel.value = chatState.mode;
}
function updateEngineBadge(){
  const b = document.getElementById('engine-badge');
  const m = chatState.mode;
  b.textContent = m==='ai' ? 'يعمل بـ Gemini (مجاني — له حد يومي)' : 'يعمل بدون إنترنت ✔';
}
function updateAiNote(){
  const n = document.getElementById('ai-note');
  n.innerHTML =
    'السيناريوهات والأسئلة المفتوحة وتمرين التكرار شغالة بمحرك مدمج في التطبيق — ببلاش ومفتوحة بلا حدود. ' +
    'بصراحة: فهم صوتك (تحويل الكلام لنص) بيعمله المتصفح، وعلى معظم الموبايلات ده بيحتاج نت — باقي التطبيق كله يشتغل بدون نت. ' +
    (aiAvailable()
      ? 'وضع "AI حر" بيستخدم خدمة جوجل المجانية (فيها حد استخدام يومي، ولو خلص رجّع للأوضاع التانية). '
      : '') +
    'التعرف على صوتك بيتم على الموبايل عن طريق المتصفح وبيحتاج إذن الميكروفون.';
}

document.getElementById('chat-level').onchange = e=>{
  chatState.level = e.target.value;
  localStorage.setItem('ec_level', chatState.level);
  startChatMode();
};
document.getElementById('chat-mode').onchange = e=>{
  chatState.mode = e.target.value;
  startChatMode();
};
document.getElementById('chat-new').onclick = ()=> startChatMode();

function chatLog(){ return document.getElementById('chat-log'); }
function scrollChat(){ const l = chatLog(); l.scrollTop = l.scrollHeight; }
function addMsg(cls, htmlEn, htmlAr, speakable){
  const d = document.createElement('div');
  d.className = 'msg ' + cls;
  let inner = '';
  if (htmlEn) inner += `<span class="en">${htmlEn}</span>`;
  if (htmlAr) inner += `<span class="ar-note">${htmlAr}</span>`;
  d.innerHTML = inner;
  if (speakable && htmlEn){
    const sb = document.createElement('button');
    sb.className = 'speak-mini';
    sb.textContent = '🔊';
    sb.title = 'اسمعها';
    sb.onclick = ()=> speak(stripTags(htmlEn), {rate: chatState.level==='beginner'?0.8:0.95});
    d.appendChild(sb);
  }
  chatLog().appendChild(d);
  scrollChat();
  return d;
}
function stripTags(h){ const t=document.createElement('div'); t.innerHTML=h; return t.textContent; }
function speakAr(text){
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'ar-EG';
  const v = VOICES.find(v=>v.lang && v.lang.startsWith('ar'));
  if (v) u.voice = v;
  u.rate = 0.95;
  speechSynthesis.speak(u);
}
function aiSay(en, ar){
  addMsg('ai', escapeHtml(en), ar? escapeHtml(ar):null, true);
  speak(en, {rate: chatState.level==='beginner'?0.8:0.95});
}
function userSay(text){ addMsg('user', escapeHtml(text)); }
function showCorrections(text){
  const notes = [];
  for (const r of CORRECTION_RULES){
    if (r.re.test(text)){ notes.push({fix: text.replace(r.re, r.fix), note: r.note}); }
  }
  if (!notes.length) return false;
  const best = notes[notes.length-1];
  addMsg('correction',
    `✏️ الأصح: ${escapeHtml(best.fix)}`,
    best.note + (notes.length>1?` (وفيه ${notes.length-1} ملاحظة تانية)`:''),
    true);
  speak(best.fix.replace(/<[^>]*>/g,''), {rate:0.8});
  return true;
}

/* --- بدء الوضع الحالي --- */
function startChatMode(){
  stopSpeak(); stopListen();
  chatLog().innerHTML = '';
  chatState.scenario = null; chatState.step = 0; chatState.reprompts = 0;
  chatState.rightCount = 0; chatState.drill = null; chatState.aiHistory = [];
  updateEngineBadge(); updateAiNote();
  const m = chatState.mode;
  if (m==='scenario') showScenarioPicker();
  else if (m==='open') startOpenTalk();
  else if (m==='drill') nextDrillSentence();
  else if (m==='ai') startAiChat();
}
/* كل السيناريوهات: القديمة + الجديدة، مقسمة لفئات */
const OLD_CAT = {intro:'daily', cafe:'food', day:'daily', job:'biz', supplier:'biz', doctor:'med', negotiation:'biz', presentation:'biz', opinion:'fun'};
const LVL_TAG = {b:'🟢 مبتدئ', i:'🟡 متوسط', a:'🔴 متقدم'};
const ALL_SCENARIOS = [];
(function(){
  const code = {beginner:'b', intermediate:'i', advanced:'a'};
  Object.keys(CONVO_SCENARIOS).forEach(k=> CONVO_SCENARIOS[k].forEach(sc=>{
    ALL_SCENARIOS.push(Object.assign({cat: OLD_CAT[sc.id]||'daily', lvl: code[k]}, sc));
  }));
  if (typeof EXTRA_SCENARIOS !== 'undefined') EXTRA_SCENARIOS.forEach(sc=> ALL_SCENARIOS.push(sc));
})();
function showScenarioPicker(catId){
  const wrap = document.createElement('div');
  wrap.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap;margin-top:4px';
  if (!catId){
    addMsg('ai', 'اختار مجال وابدأ اتكلم! 👇', ALL_SCENARIOS.length + ' موضوع في ' + SC_CATS.length + ' مجال. هقولك جملة وجاوب بصوتك أو بالكتابة، وهصححلك أي غلطة.');
    SC_CATS.forEach(([id,icon,name])=>{
      const n = ALL_SCENARIOS.filter(x=>x.cat===id).length;
      const b = document.createElement('button');
      b.className = 'chip';
      b.textContent = `${icon} ${name} (${n})`;
      b.onclick = ()=>{ wrap.remove(); showScenarioPicker(id); };
      wrap.appendChild(b);
    });
  } else {
    const c = SC_CATS.find(x=>x[0]===catId);
    addMsg('ai', `${c[1]} ${c[2]} — اختار موضوع 👇`, 'الألوان بتدل على المستوى: 🟢 سهل · 🟡 متوسط · 🔴 متقدم');
    ['b','i','a'].forEach(l=> ALL_SCENARIOS.filter(x=>x.cat===catId && x.lvl===l).forEach(sc=>{
      const b = document.createElement('button');
      b.className = 'chip';
      b.textContent = `${sc.icon} ${sc.title} ${LVL_TAG[l].split(' ')[0]}`;
      b.onclick = ()=>{ wrap.remove(); startScenario(sc); };
      wrap.appendChild(b);
    }));
    const back = document.createElement('button');
    back.className = 'chip';
    back.textContent = '⬅️ كل المجالات';
    back.onclick = ()=>{ wrap.remove(); showScenarioPicker(); };
    wrap.appendChild(back);
  }
  chatLog().appendChild(wrap);
  scrollChat();
}
function startScenario(sc){
  statInc('scenariosStarted', sc.id);
  chatState.scenario = sc; chatState.step = 0; chatState.reprompts = 0; chatState.rightCount = 0;
  addMsg('ai', `${sc.icon} سيناريو: ${escapeHtml(sc.title)}`, `${sc.steps.length} جمل — ${LVL_TAG[sc.lvl]||''} — يلا نبدأ!`);
  askScenarioStep();
}
function askScenarioStep(){
  const sc = chatState.scenario;
  const st = sc.steps[chatState.step];
  const bar = document.createElement('div');
  bar.className = 'progress-line';
  bar.innerHTML = `<div style="width:${100*chatState.step/sc.steps.length}%"></div>`;
  chatLog().appendChild(bar);
  aiSay(st.ai, '💡 ' + st.hint);
}
function handleScenarioAnswer(text){
  const sc = chatState.scenario;
  const st = sc.steps[chatState.step];
  const corrected = showCorrections(text);
  const low = ' ' + text.toLowerCase() + ' ';
  const ok = st.expect.some(k=> low.includes(k.toLowerCase()));
  if (ok || corrected){
    chatState.rightCount++;
    chatState.step++;
    chatState.reprompts = 0;
    if (chatState.step >= sc.steps.length){
      statInc('scenariosDone');
      const pct = Math.round(100*chatState.rightCount/sc.steps.length);
      setTimeout(()=>{
        aiSay('Great job! Scenario complete.',
          `خلصت السيناريو! 🎉 جاوبت صح في ${chatState.rightCount} من ${sc.steps.length} (${pct}%). ` +
          (pct>=80?'أداء ممتاز!':'كويس — جربه تاني عشان تثبت أكتر.'));
        showScenarioPicker();
      }, 900);
    } else {
      setTimeout(askScenarioStep, 900);
    }
  } else {
    chatState.reprompts++;
    if (chatState.reprompts >= 2){
      addMsg('ai', escapeHtml(st.ai), '💡 مثال لإجابة ممكنة: ' + escapeHtml(exampleFromHint(st.hint)) + ' — قولها وخلينا نكمل.');
      chatState.rightCount++;
      chatState.step++;
      chatState.reprompts = 0;
      if (chatState.step < sc.steps.length) setTimeout(askScenarioStep, 1600);
      else { statInc('scenariosDone'); setTimeout(()=>{ aiSay('Scenario complete!','خلصنا! جرب سيناريو تاني 👇'); showScenarioPicker(); }, 1600); }
    } else {
      addMsg('ai', 'حاول تاني 🙂', '💡 ' + st.hint);
    }
  }
}
function exampleFromHint(hint){
  const parts = hint.split(':');
  return parts.length>1 ? parts[1].trim() : hint.replace('قول','').trim();
}

/* --- أسئلة مفتوحة --- */
function startOpenTalk(){
  const bank = OPEN_QUESTIONS[chatState.level];
  chatState.openIdx = Math.floor(Math.random()*bank.length);
  addMsg('ai', 'هسألك أسئلة ونتكلم، وأنا هصححلك أي غلطة إنجليزي في كلامك ✏️', 'جاوب بأي طريقة — المهم تتكلم!');
  setTimeout(()=> aiSay(bank[chatState.openIdx], 'جاوب بالإنجليزي — بصوتك أو كتابة'), 700);
}
const ACK = ['Nice!','I see!','Interesting!','Good answer!','Great!','That sounds good!'];
function handleOpenAnswer(text){
  showCorrections(text);
  const bank = OPEN_QUESTIONS[chatState.level];
  chatState.openIdx = (chatState.openIdx+1) % bank.length;
  const ack = ACK[Math.floor(Math.random()*ACK.length)];
  setTimeout(()=> aiSay(ack + ' ' + bank[chatState.openIdx], 'كمّل — جاوب بالإنجليزي'), 900);
}

/* --- تمرين التكرار --- */
function nextDrillSentence(){
  const pool = SENTENCES.filter(s=>s.sec==='everyday' && s.lvl===chatState.level);
  const s = pool[Math.floor(Math.random()*pool.length)];
  chatState.drill = {s, tries:0};
  addMsg('ai', 'اسمع الجملة دي وكررها ورايا 🔁', s.ar, false);
  setTimeout(()=>{
    addMsg('ai', escapeHtml(s.en), 'دوس 🎤 وقولها', true);
    speak(s.en, {rate:0.85});
  }, 600);
}
function handleDrillAnswer(text){
  const d = chatState.drill;
  if (!d){ return; }
  const res = alignWords(d.s.en, text);
  d.tries++;
  const wrongWords = res.t.filter((w,i)=>!res.tOk[i]);
  if (res.score >= 85){
    addMsg('correction', `النتيجة: ${res.score}% 🏆`, 'ممتاز! قلتها صح.');
    store.patch('pronDone', {[d.s.en]: res.score});
    setTimeout(nextDrillSentence, 900);
  } else if (d.tries >= 3){
    addMsg('correction', `النتيجة: ${res.score}%`, 'خد وقتك — الجملة الصح هي:');
    addMsg('ai', escapeHtml(d.s.en), wrongWords.length?('ركز في: '+wrongWords.join('، ')):'', true);
    speak(d.s.en, {rate:0.7});
    setTimeout(nextDrillSentence, 2200);
  } else {
    addMsg('correction', `النتيجة: ${res.score}%`,
      (wrongWords.length?('الكلمات اللي محتاجة شغل: '+wrongWords.join('، ')):'') + ' — اسمعها تاني وكرر (محاولة '+(d.tries+1)+' من 3)');
    speak(d.s.en, {rate:0.7});
  }
}

/* --- AI حر (Gemini اختياري) --- */
function startAiChat(){
  chatState.aiHistory = [];
  const helloByLevel = {
    beginner: "Hello! I am your English coach. What is your name?",
    intermediate: "Hi! I'm your English coach. How is your day going?",
    advanced: "Hello! I'm your English coach. What's on your mind today?",
  };
  addMsg('ai', escapeHtml(helloByLevel[chatState.level]), '✨ محادثة حرة — اتكلم في أي موضوع، وهصححلك وهسألك أسئلة على مستواك.', true);
  speak(helloByLevel[chatState.level], {rate: chatState.level==='beginner'?0.8:0.95});
}
async function geminiReply(userText){
  const levelDesc = {beginner:'a total beginner (use very simple short sentences, A1 level)',
    intermediate:'an intermediate learner (B1 level, clear everyday English)',
    advanced:'an advanced learner (C1 level, natural rich English)'}[chatState.level];
  const sys = `You are a friendly English tutor for an Egyptian Arabic speaker who is ${levelDesc}.
Have a real conversation: reply in English, ask ONE follow-up question, and keep it short (1-3 sentences).
ALSO correct the learner's English if there is any mistake.
Answer in EXACTLY this format (4 lines, no extra text):
CORRECTION: <the learner's sentence corrected, or NONE>
NOTE_AR: <very short Egyptian Arabic explanation of the mistake, or NONE>
REPLY: <your English reply with a follow-up question>
AR_HINT: <one short Egyptian Arabic line explaining any hard word in your reply, or NONE>`;
  const contents = chatState.aiHistory.concat([{role:'user', parts:[{text:userText}]}]);
  const body = {
    systemInstruction: {parts:[{text:sys}]},
    contents,
    generationConfig: {temperature:0.7, maxOutputTokens:300},
  };
  const url = APP_CONFIG.GEMINI_URL + APP_CONFIG.GEMINI_MODEL + ':generateContent?key=' + APP_CONFIG.GEMINI_API_KEY;
  const r = await fetch(url, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(body)});
  if (!r.ok) throw new Error('gemini-'+r.status);
  const j = await r.json();
  const txt = (((j.candidates||[])[0]||{}).content||{}).parts?.map(p=>p.text).join('\n') || '';
  chatState.aiHistory.push({role:'user', parts:[{text:userText}]}, {role:'model', parts:[{text:txt}]});
  if (chatState.aiHistory.length > 14) chatState.aiHistory = chatState.aiHistory.slice(-14);
  return txt;
}
function parseGemini(txt){
  const g = k=>{
    const m = txt.match(new RegExp('^'+k+':\\s*(.*)$','mi'));
    return m ? m[1].trim() : null;
  };
  const correction = g('CORRECTION'), note = g('NOTE_AR'), reply = g('REPLY'), hint = g('AR_HINT');
  if (reply === null) return {raw: txt};
  return {correction, note, reply, hint};
}
async function handleAiAnswer(text){
  const typing = addMsg('ai typing', '…', 'بيفكر');
  try{
    const txt = await geminiReply(text);
    typing.remove();
    const p = parseGemini(txt);
    if (p.raw){
      addMsg('ai', escapeHtml(p.raw), null, true);
      speak(p.raw, {rate:0.95});
      return;
    }
    if (p.correction && p.correction !== 'NONE'){
      addMsg('correction', '✏️ الأصح: ' + escapeHtml(p.correction), (p.note && p.note!=='NONE') ? escapeHtml(p.note) : null, true);
    }
    addMsg('ai', escapeHtml(p.reply), (p.hint && p.hint!=='NONE') ? escapeHtml(p.hint) : null, true);
    speak(p.reply, {rate: chatState.level==='beginner'?0.8:0.95});
  }catch(e){
    typing.remove();
    addMsg('ai', 'حد الاستخدام المجاني خلص أو النت فصل 😅', 'غيّر الوضع لـ سيناريو أو أسئلة مفتوحة — دول شغالين بلا حدود وبدون نت.');
  }
}

/* --- إدخال المحادثة --- */
function handleUserText(text){
  if (!text.trim()) return;
  userSay(text.trim());
  const m = chatState.mode;
  if (m==='scenario'){ if (chatState.scenario) handleScenarioAnswer(text); else addMsg('ai','اختار سيناريو الأول 👆'); }
  else if (m==='open') handleOpenAnswer(text);
  else if (m==='drill') handleDrillAnswer(text);
  else if (m==='ai') handleAiAnswer(text);
}
document.getElementById('chat-send').onclick = ()=>{
  const inp = document.getElementById('chat-text');
  handleUserText(inp.value);
  inp.value = '';
};
document.getElementById('chat-text').addEventListener('keydown', e=>{
  if (e.key === 'Enter'){ handleUserText(e.target.value); e.target.value=''; }
});
document.getElementById('chat-mic').onclick = async function(){
  if (!sttSupported()){
    addMsg('ai','المتصفح ده مابيدعمش التعرف على الصوت — جرّب كروم على أندرويد. تقدر تكتب بدل ما تتكلم.');
    return;
  }
  const btn = this;
  if (LISTEN_BUSY){ stopListen(); return; }
  btn.classList.add('listening');
  try{
    const ti0 = document.getElementById('chat-text');
    const alts = await listen(n=>{ btn.title='لسه بسمعك...'; },
      t=>{ if (ti0){ ti0.value = t; ti0.placeholder='🎧 بسمعك...'; } });
    btn.classList.remove('listening');
    if (ti0) ti0.placeholder='اكتب بالإنجليزي هنا...';
    let said = alts.length ? alts[0].text : '';
    if (alts.length && alts[0].interim && !(chatState && chatState.drill && chatState.mode==='drill')){
      // السماع كان ضعيف: نسيب النص في الخانة يعدّله ويبعته بنفسه
      if (ti0){ ti0.value = said; try{ ti0.focus(); }catch(x){} }
      addMsg('ai','سمعتك بتقول: "' + said + '" — لو صح دوس ابعت، ولو غلط عدّله واكتبه صح ✍️');
      return;
    }
    if (ti0) ti0.value = '';
    if (chatState && chatState.drill && chatState.mode==='drill'){
      const b = bestMatch(chatState.drill.s.en, alts);
      if (b.res) said = b.said;
    }
    if (said) handleUserText(said); else addMsg('ai', sttErrorMsg({error:'no-speech'}));
  }catch(e){
    btn.classList.remove('listening');
    { const t0=document.getElementById('chat-text'); if (t0) t0.placeholder='اكتب بالإنجليزي هنا...'; }
    if (e && e.error==='cancelled') return;
    addMsg('ai', sttErrorMsg(e) + ' ✍️');
    const ti=document.getElementById('chat-text'); if (ti) try{ ti.focus(); }catch(x){}
  }
};

/* ================= قسم اكتب اللي تسمعه (إملاء) ================= */
const DICT_AUDIO_SECS = new Set(['everyday','interviews','workplace','accounting','procurement','programming','travel','dailylife','shopping','health','restaurant','phone','emergency']);
const dictState = {sec:'everyday', lvl:'kids', list:[], idx:0, round:1, revealed:false, done:0, helped:0, lastWrong:0, gen:0, typed:false, busy:0, roundTyped:false, typedEvents:0, typedChars:0, chunkAdd:false, prevVal:'', roundStart:0};
let dictShowAll = false;
const dictEl = id=>document.getElementById(id);

function dictPool(){
  return SENTENCES.filter(s=> s.sec===dictState.sec && (dictState.sec!=='everyday' || s.lvl===dictState.lvl));
}
function dictHasClip(s){ return !s.noaudio && DICT_AUDIO_SECS.has(s.asec||s.sec); }
function dictChips(){
  const box = dictEl('dict-sections'); if (!box) return;
  box.innerHTML='';
  let lastGrp='';
  SECTIONS.forEach(sec=>{
    if (!dictShowAll && sec.grp) return;
    if (sec.grp && sec.grp!==lastGrp){ lastGrp=sec.grp; const h=document.createElement('div'); h.className='grp-label'; h.textContent='— '+sec.grp+' —'; box.appendChild(h); }
    const b=document.createElement('button');
    b.className='chip'+(dictState.sec===sec.id?' active':'');
    b.textContent=sec.icon+' '+sec.title;
    b.onclick=()=>{ dictState.sec=sec.id; dictChips(); dictInfo(); };
    box.appendChild(b);
  });
  if (SECTIONS.some(s=>s.grp)){
    const more=document.createElement('button');
    more.className='chip dict-more';
    more.textContent = dictShowAll ? '➖ تخصصات أقل' : '➕ باقي التخصصات';
    more.onclick=()=>{ dictShowAll=!dictShowAll; dictChips(); };
    box.appendChild(more);
  }
  const lv = dictEl('dict-levels'); if (!lv) return;
  lv.innerHTML='';
  if (dictState.sec==='everyday'){
    [['kids','أطفال 👶'],['beginner','مبتدئ'],['intermediate','متوسط'],['advanced','متقدم']].forEach(([id,name])=>{
      const b=document.createElement('button');
      b.className='chip'+(dictState.lvl===id?' active':'');
      b.textContent=name;
      b.onclick=()=>{ dictState.lvl=id; dictChips(); dictInfo(); };
      lv.appendChild(b);
    });
  }
}
function dictInfo(){
  const info = dictEl('dict-info'); if (!info) return;
  const pool = dictPool();
  const clips = pool.filter(dictHasClip).length;
  let html = '<b>'+pool.length+'</b> جملة في القسم ده';
  if (clips) html += ' · <b>'+clips+'</b> بصوت مسجّل';
  if (clips < pool.length) html += '<br><small>الجمل اللي من غير تسجيل بتتنطق بصوت المتصفح (محتاجة نت).</small>';
  info.innerHTML = html;
}
function startDictSession(){
  const pool = dictPool();
  if (!pool.length){ dictEl('dict-info').textContent='مفيش جمل في القسم ده.'; return; }
  const shuffled = pool.slice();
  for (let i=shuffled.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=shuffled[i]; shuffled[i]=shuffled[j]; shuffled[j]=t; }
  dictState.list = shuffled.slice(0, Math.min(10, shuffled.length));
  dictState.idx=0; dictState.round=1; dictState.revealed=false; dictState.done=0; dictState.helped=0;
  dictEl('dict-start').classList.add('hidden');
  dictEl('dict-done').classList.add('hidden');
  document.querySelectorAll('.dict-chips').forEach(el=>el.classList.add('hidden'));
  const head=document.querySelector('#tab-dict .section-head'); if (head) head.classList.add('hidden');
  dictEl('dict-player').classList.remove('hidden');
  loadDictSentence();
}
function dictShowVersion(){
  document.querySelectorAll('.dict-ver').forEach(el=>{ el.textContent = 'النسخة ' + APP_VERSION; });
}
function updateDictRound(){
  const r = dictEl('dict-round'); if (!r) return;
  const t = dictState.round===1 ? 'الجولة ١ من ٣ · الجملة ظاهرة — اسمع ٣ مرات واكتبها'
          : dictState.round===2 ? 'الجولة ٢ من ٣ · نص الحروف مخفي'
          : 'الجولة ٣ من ٣ · كل الحروف مخفية 🙈';
  r.textContent = t;
  const show = dictEl('dict-show');
  if (show) show.classList.toggle('hidden', dictState.round > 1);
}
function loadDictSentence(){
  const s = dictState.list[dictState.idx]; if (!s) return;
  dictState.round=1; dictState.revealed=false; dictState.lastWrong=0; dictState.typed=false;
  dictState.roundTyped=false; dictState.typedEvents=0; dictState.typedChars=0; dictState.chunkAdd=false; dictState.prevVal=''; dictState.roundStart=Date.now();
  const inp = dictEl('dict-input'); inp.value=''; inp.disabled=false;
  try{ inp.blur(); }catch(e){}
  inp.placeholder = 'اكتب الجملة زي ما هي...';
  const rev = dictEl('dict-reveal'); rev.classList.add('hidden'); rev.innerHTML='';
  const note = dictEl('dict-audio-note'); if (note) note.textContent='';
  dictMsg('');
  dictEl('dict-counter').textContent = 'جملة '+(dictState.idx+1)+' من '+dictState.list.length;
  updateDictRound();
  renderDictMask();
  setTimeout(()=>playDictSeq(3, false), 250);
}
function renderDictMask(){
  const s = dictState.list[dictState.idx]; if (!s) return;
  const box = dictEl('dict-mask'); if (!box) return;
  box.classList.remove('listen');
  const words = (s.en||'').trim().split(/\s+/);
  const typedWords = (dictEl('dict-input').value||'').trim().split(/\s+/);
  const isLetter = ch=>/[A-Za-z]/.test(ch);
  box.classList.toggle('long', (s.en||'').length > 46);
  box.innerHTML='';
  words.forEach((w,wi)=>{
    const ws=document.createElement('span'); ws.className='dword';
    const typedLetters = (typedWords[wi]||'').replace(/[^A-Za-z]/g,'');
    let li=0;
    for (const ch of w){
      const sp=document.createElement('span');
      if (isLetter(ch)){
        const typed = typedLetters[li];
        const hint = dictState.round===2 && li%2===0;
        li++;
        const on = dictState.revealed || dictState.round===1 || hint || (typed && typed.toLowerCase()===ch.toLowerCase());
        sp.className = 'mch ' + (on?'on':'off');
        sp.textContent = on ? ch : '_';
      } else {
        sp.className='mch punct';
        sp.textContent = ch;
      }
      ws.appendChild(sp);
    }
    box.appendChild(ws);
  });
}
function dictWrongCount(){
  const s = dictState.list[dictState.idx]; if (!s) return 0;
  const words = (s.en||'').trim().split(/\s+/);
  const typedWords = (dictEl('dict-input').value||'').trim().split(/\s+/);
  let n=0;
  words.forEach((w,wi)=>{
    const tl=[...w].filter(c=>/[A-Za-z]/.test(c));
    const pl=[...(typedWords[wi]||'')].filter(c=>/[A-Za-z]/.test(c));
    for (let i=0;i<pl.length;i++){
      if (i>=tl.length || pl[i].toLowerCase()!==tl[i].toLowerCase()) n++;
    }
  });
  return n;
}
function normDictText(str){
  return (str||'').toLowerCase()
    .replace(/[\u2019\u2018]/g,"'")
    .replace(/[^a-z0-9' ]/g,' ')
    .replace(/\s+/g,' ').trim();
}
function dictMsg(html, cls){
  const el = dictEl('dict-msg'); if (!el) return;
  el.className = 'dict-msg' + (cls?' '+cls:'');
  el.innerHTML = html || '';
}
function dictWarn(){
  const inp = dictEl('dict-input');
  inp.classList.remove('warn'); void inp.offsetWidth; inp.classList.add('warn');
  dictMsg('الحرف ده مش صح ✋ ركز في اللي سمعته وجرّب تاني', 'bad');
  setTimeout(()=>inp.classList.remove('warn'), 700);
}
function showDictNext(label){
  const m = dictEl('dict-msg');
  const b = document.createElement('button');
  b.className='big-btn dict-next';
  b.textContent=label;
  b.onclick=()=>nextDictSentence();
  m.appendChild(b);
}
function dictEsc(str){
  return (str||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}
function checkDict(){
  const s = dictState.list[dictState.idx]; if (!s) return;
  const now = Date.now();
  if (now - dictState.busy < 400) return;   // مفتاحين بسرعة = دوسة واحدة
  dictState.busy = now;
  const inp = dictEl('dict-input');
  const val = inp.value.trim();
  const lettersNeeded = normDictText(s.en).replace(/ /g,'').length;
  if (dictState.chunkAdd || dictState.typedChars < lettersNeeded){
    inp.value=''; dictState.typed=false; dictState.roundTyped=false;
    dictState.typedEvents=0; dictState.typedChars=0; dictState.chunkAdd=false; dictState.prevVal='';
    renderDictMask();
    dictMsg('اكتب الجملة بإيدك حرف حرف ✍️ مفيش لصق ولا إكمال تلقائي.', 'bad'); return;
  }
  if (!val || !dictState.typed || !dictState.roundTyped){
    inp.value=''; dictState.typed=false; dictState.roundTyped=false; renderDictMask();
    dictMsg('اكتب الجملة الأول ✍️ مفيش انتقال من غير كتابة.', 'bad'); return;
  }
  const ok = normDictText(val) === normDictText(s.en);
  if (ok){
    if (dictState.round < 3){
      dictState.round++;
      dictState.revealed=false;
      dictState.lastWrong=0;
      dictState.typed=false;
      dictState.roundTyped=false;
      dictState.typedEvents=0;
      dictState.typedChars=0;
      dictState.chunkAdd=false;
      dictState.prevVal='';
      dictState.roundStart=Date.now();
      inp.value='';
      try{ inp.blur(); }catch(e){}
      setTimeout(()=>{ if (dictState.typedEvents===0 && inp.value){ inp.value=''; renderDictMask(); } }, 900);
      const rev0 = dictEl('dict-reveal'); rev0.classList.add('hidden'); rev0.innerHTML='';
      updateDictRound(); renderDictMask();
      dictMsg((dictState.round===2
        ? 'صح! 👏 الجولة التانية: نص الحروف ظاهر. اكتب الجملة تاني بنفسك.'
        : 'تمام! 💪 الجولة الأخيرة: كل الحروف مخفية. اسمعها واكتبها.'), 'ok');
      setTimeout(()=>playDictSeq(3, false), 500);
      return;
    }
    dictState.done++;
    store.patch('dict', {[s.id]: 3});
    statInc('dict');
    dictState.typed=false;
    renderDictMask();
    const rev3 = dictEl('dict-reveal');
    rev3.classList.remove('hidden'); rev3.innerHTML='';
    const en3=document.createElement('div'); en3.className='en'; en3.textContent=s.en;
    const ar3=document.createElement('div'); ar3.className='ar'; ar3.textContent=s.ar||'';
    rev3.appendChild(en3); rev3.appendChild(ar3);
    dictMsg('ممتاز! 🎉 دي الجملة كاملة، واتكتبت صح في التلات جولات.', 'ok');
    showDictNext('الجملة اللي بعدها ›');
    return;
  }
  if (dictState.round === 1 && !dictState.revealed){
    dictState.revealed = true;
    dictState.helped++;
    renderDictMask();
    const rev = dictEl('dict-reveal');
    rev.classList.remove('hidden');
    rev.innerHTML='';
    const en=document.createElement('div'); en.className='en'; en.textContent=s.en;
    const ar=document.createElement('div'); ar.className='ar'; ar.textContent=s.ar||'';
    rev.appendChild(en); rev.appendChild(ar);
    dictMsg('قربت! دي الجملة كاملة 👆 اكتبها زي ما هي وكمّل.', 'bad');
    try{ inp.focus(); }catch(e){}
    return;
  }
  dictMsg('لسه مش مظبوطة. بص على الجملة فوق واكتبها بالظبط زي ما هي ✍️', 'bad');
}
function nextDictSentence(){
  const now = Date.now();
  if (now - dictState.busy < 400) return;
  dictState.busy = now;
  dictState.idx++;
  if (dictState.idx >= dictState.list.length){ finishDict(); return; }
  loadDictSentence();
}
function finishDict(){
  stopDictAudio();
  dictEl('dict-player').classList.add('hidden');
  const head=document.querySelector('#tab-dict .section-head'); if (head) head.classList.remove('hidden');
  const d = dictEl('dict-done');
  d.classList.remove('hidden');
  const n = dictState.list.length, helped = dictState.helped;
  const clean = Math.max(0, n - helped);
  d.innerHTML = '<div class="dict-summary"><div class="dict-sum-big">🎉 خلصت الجلسة!</div>' +
    '<div>'+n+' جملة · '+clean+' من غير مساعدة · '+helped+' شفت فيهم الجملة</div>' +
    '<div class="controls"><button class="big-btn" id="dict-again">🔁 جلسة جديدة</button></div>' +
    '<div class="controls"><button class="mid-btn" id="dict-back">‹ رجوع للأقسام</button></div></div>';
  dictEl('dict-again').onclick=()=>startDictSession();
  dictEl('dict-back').onclick=()=>closeDictPlayer();
}
function stopDictAudio(){
  dictState.gen++;
  const a = dictEl('dict-audio'); if (a) try{ a.pause(); }catch(e){}
  const note = dictEl('dict-audio-note'); if (note) note.textContent='';
  stopSpeak();
}
function closeDictPlayer(){
  stopDictAudio();
  dictEl('dict-player').classList.add('hidden');
  dictEl('dict-done').classList.add('hidden');
  dictEl('dict-start').classList.remove('hidden');
  document.querySelectorAll('.dict-chips').forEach(el=>el.classList.remove('hidden'));
  const head=document.querySelector('#tab-dict .section-head'); if (head) head.classList.remove('hidden');
  dictInfo();
}
function dictPlayOnce(slow){
  return new Promise(resolve=>{
    const s = dictState.list[dictState.idx];
    const a = dictEl('dict-audio');
    if (!s || !a){ resolve(); return; }
    const rate = slow ? 0.6 : 0.95;
    stopSpeak();
    if (!dictHasClip(s)){ speak(s.en, {rate:rate}).then(resolve); return; }
    const src = './audio/' + (s.asec||s.sec) + '/' + s.id + '.mp3';
    let done=false;
    const fin=()=>{ if (done) return; done=true; a.onended=null; a.onerror=null; resolve(); };
    a.onended = fin;
    a.onerror = ()=>{ fin(); speak(s.en, {rate:rate}); };
    if (a.getAttribute('src') !== src){ a.src = src; }
    a.playbackRate = slow ? 0.65 : 1;
    try{ a.currentTime = 0; }catch(e){}
    const p = a.play();
    if (p && p.catch) p.catch(()=>{ fin(); speak(s.en, {rate:rate}); });
    setTimeout(fin, 15000);
  });
}
async function playDictSeq(times, slow){
  const gen = ++dictState.gen;
  const note = dictEl('dict-audio-note');
  for (let i=0;i<times;i++){
    if (gen !== dictState.gen) return;
    if (note && times>1) note.textContent = '🔊 مرة ' + (i+1) + ' من ' + times;
    await dictPlayOnce(slow);
    if (gen !== dictState.gen) return;
    if (i < times-1) await sleep(500);
  }
  if (note && gen === dictState.gen) note.textContent = '';
}
function showDictSentence(){
  const s = dictState.list[dictState.idx]; if (!s) return;
  dictState.revealed = true;
  renderDictMask();
  const rev = dictEl('dict-reveal');
  rev.classList.remove('hidden'); rev.innerHTML='';
  const en=document.createElement('div'); en.className='en'; en.textContent=s.en;
  const ar=document.createElement('div'); ar.className='ar'; ar.textContent=s.ar||'';
  rev.appendChild(en); rev.appendChild(ar);
  dictMsg('دي الجملة كاملة 👆 اكتبها زي ما هي وكمّل.', 'ok');
  try{ dictEl('dict-input').focus(); }catch(e){}
}
function initDictUI(){
  if (!dictEl('dict-go')) return;
  dictChips(); dictInfo();
  dictEl('dict-go').onclick = startDictSession;
  dictEl('dict-close').onclick = closeDictPlayer;
  dictEl('dict-play').onclick = ()=>playDictSeq(3, false);
  dictEl('dict-slow').onclick = ()=>playDictSeq(1, true);
  dictEl('dict-check').onclick = checkDict;
  if (dictEl('dict-show')) dictEl('dict-show').onclick = showDictSentence;
  dictEl('dict-input').addEventListener('input', ()=>{
    const inp = dictEl('dict-input');
    const s = dictState.list[dictState.idx];
    const val = inp.value;
    const added = val.length - (dictState.prevVal || '').length;
    dictState.prevVal = val;
    if (added > 1){
      inp.value = '';
      dictState.prevVal = '';
      dictState.chunkAdd = true;
      dictState.typed = false;
      dictState.roundTyped = false;
      renderDictMask();
      dictMsg('اكتب الجملة بإيدك حرف حرف ✍️ مفيش لصق ولا إكمال تلقائي.', 'bad');
      return;
    }
    if (dictState.typedEvents === 0 && s && val.trim() && normDictText(val) === normDictText(s.en)){
      inp.value = '';
      dictState.prevVal = '';
      dictState.typed = false;
      dictState.roundTyped = false;
      renderDictMask();
      dictMsg('اكتب الجملة بإيدك ✍️ الخانة اتملت لوحدها، امسحها واكتبها من جديد.', 'bad');
      return;
    }
    if (added === 1){ dictState.typedChars++; dictState.chunkAdd = false; }
    const mEl = dictEl('dict-msg');
    if (added === 1 && mEl && mEl.classList.contains('bad')) dictMsg('');
    if (val.trim()){ dictState.typed = true; dictState.roundTyped = true; }
    dictState.typedEvents++;
    renderDictMask();
    const w = dictWrongCount();
    if (dictState.round>=2 && !dictState.revealed && w > dictState.lastWrong) dictWarn();
    dictState.lastWrong = w;
  });
  dictEl('dict-input').addEventListener('keydown', e=>{
    if (e.key === 'Enter'){ e.preventDefault(); checkDict(); }
  });
}

/* ================= تشغيل ================= */
initDictUI();
buildPhonGrid();
buildPronChips();
buildPronList();
buildGramList();
buildModeSelect();
updateEngineBadge();
updateAiNote();
startChatMode();

const APP_VERSION = 'v15';
dictShowVersion();
async function healStaleBuild(){
  try{
    const stored = localStorage.getItem('appVer');
    localStorage.setItem('appVer', APP_VERSION);
    if (stored && stored !== APP_VERSION){
      await forceFresh();
      return true;
    }
  }catch(e){}
  return false;
}
async function forceFresh(){
  try{
    if ('serviceWorker' in navigator){
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map(r=>r.unregister().catch(()=>{})));
    }
    if (window.caches){
      const ks = await caches.keys();
      await Promise.all(ks.map(k=>caches.delete(k).catch(()=>{})));
    }
  }catch(e){}
  const u = new URL(location.href);
  u.searchParams.set('fresh', String(Date.now()));
  location.replace(u.toString());
}
let verChecking = false;
async function checkVersion(){
  if (verChecking) return;
  verChecking = true;
  try{
    const res = await fetch('./version.json?t='+Date.now(), {cache:'no-store'});
    if (res.ok){
      const j = await res.json();
      if (j && j.v && j.v !== APP_VERSION){ await forceFresh(); return; }
    }
  }catch(e){}
  verChecking = false;
}
if ('serviceWorker' in navigator){
  const hadSW = !!navigator.serviceWorker.controller;
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', ()=>{
    if (!hadSW || reloaded) return; reloaded = true; location.reload();
  });
  window.addEventListener('load', ()=> navigator.serviceWorker.register('./sw.js', {updateViaCache:'none'})
    .then(r=>{ r.update(); healStaleBuild().then(h=>{ if(!h) setTimeout(checkVersion, 1500); }); }).catch(()=>{}));
  setInterval(()=>{ if (document.visibilityState==='visible') checkVersion(); }, 120000);
  document.addEventListener('visibilitychange', ()=>{ if (document.visibilityState==='visible') checkVersion(); });
}
const verBadge = document.getElementById('app-ver');
if (verBadge){
  verBadge.style.cursor='pointer';
  verBadge.addEventListener('click', ()=>{ verBadge.textContent='...'; forceFresh(); });
}

