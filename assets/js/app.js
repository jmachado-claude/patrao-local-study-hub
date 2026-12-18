/* Motor da plataforma: router, enciclopédia + pesquisa, lições, checks, exame, progresso. */
(function () {
  'use strict';
  const DB = window.DB, COURSE = window.COURSE, FIGS = window.FIGS || {};
  const PKEY = 'pl_course_v1';

  // ---------- progresso ----------
  function loadP(){ try { const r = localStorage.getItem(PKEY); if (r) return JSON.parse(r); } catch(e){} return { lessons:{}, exams:{} }; }
  function saveP(){ try { localStorage.setItem(PKEY, JSON.stringify(P)); } catch(e){} }
  const P = loadP(); if(!P.lessons) P.lessons={}; if(!P.exams) P.exams={};

  // ---------- util ----------
  const $ = (s, r=document) => r.querySelector(s);
  const byId = id => DB.entries.find(e => e.id === id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const strip = html => { const d=document.createElement('div'); d.innerHTML=html; return d.textContent||''; };

  // backlinks: termo -> [{module, lesson}]
  const BACK = {};
  COURSE.modules.forEach(m => { if(m.status!=='ready') return; m.lessons.forEach(l => {
    const ids = new Set(); const re=/data-term="([^"]+)"/g; let x;
    const hay = (l.body||'')+(l.exemplo||''); while((x=re.exec(hay))) ids.add(x[1]);
    ids.forEach(id => { (BACK[id]=BACK[id]||[]).push({mId:m.id, lId:l.id, lt:l.title, mt:m.title}); });
  }); });

  function readyModule(){ return COURSE.modules.find(m=>m.status==='ready'); }
  function lessonById(id){ for(const m of COURSE.modules){ if(m.status!=='ready') continue; const l=(m.lessons||[]).find(x=>x.id===id); if(l) return {m,l}; } return null; }
  function moduleById(id){ return COURSE.modules.find(m=>m.id===id); }

  // =================================================================
  // ROUTER
  // =================================================================
  function route(){
    const h = location.hash.replace(/^#\/?/,''); const parts = h.split('/').filter(Boolean);
    const view = parts[0]||'aprender';
    closePanel();
    if(view==='licao' && parts[1]) return renderLesson(parts[1]);
    if(view==='modulo' && parts[1]) return renderModule(parts[1]);
    if(view==='enciclopedia') return renderEnc(decodeURIComponent(parts[1]||''));
    if(view==='termo' && parts[1]) return renderEncEntry(decodeURIComponent(parts[1]));
    if(view==='referencia') return renderRef();
    if(view==='treino') return renderTreino();
    if(view==='bancada') return renderBancada();
    return renderHome();
  }
  function go(hash){ location.hash = hash; }

  function setNav(active){
    document.querySelectorAll('[data-nav]').forEach(a => {
      a.classList.toggle('active', a.getAttribute('data-nav')===active);
    });
  }

  // =================================================================
  // RAIL (índice de módulos/lições)
  // =================================================================
  function renderRail(activeLesson){
    const rail = $('#rail'); if(!rail) return;
    let passedModules = 0;
    const totalReady = COURSE.modules.filter(m=>m.status==='ready').length;
    COURSE.modules.forEach(m=>{ if(m.status==='ready'){ const done=(m.lessons||[]).every(l=>P.lessons[l.id]); if(done) passedModules++; }});
    let html = `<div class="rail-head">
      <div class="rail-title">Programa do curso</div>
      <div class="rail-sub">${COURSE.modules.length} módulos · ${totalReady} disponível(is)</div>
    </div>`;
    COURSE.modules.forEach(m=>{
      const ready = m.status==='ready';
      const lessons = ready ? m.lessons : (m.lessons||[]).map((t,i)=>({id:m.id+'x'+i, title:t, locked:true}));
      const doneCount = ready ? m.lessons.filter(l=>P.lessons[l.id]).length : 0;
      html += `<div class="rail-mod ${ready?'':'locked'}">
        <button class="rail-modbtn" ${ready?`onclick="APP.go('#/modulo/${m.id}')"`:''}>
          <span class="rail-n">${ready?'':'🔒'}${m.n}</span>
          <span class="rail-mt">${esc(m.title)}</span>
          ${ready?`<span class="rail-prog">${doneCount}/${m.lessons.length}</span>`:`<span class="rail-soon">em breve</span>`}
        </button>`;
      if(ready){
        html += `<div class="rail-lessons">` + lessons.map(l=>{
          const done = P.lessons[l.id];
          const on = l.id===activeLesson;
          return `<button class="rail-lesson ${on?'on':''}" onclick="APP.go('#/licao/${l.id}')">
            <span class="tick ${done?'done':''}">${done?'✓':''}</span><span>${esc(l.title)}</span></button>`;
        }).join('') + `</div>`;
      }
      html += `</div>`;
    });
    rail.innerHTML = html;
  }

  // =================================================================
  // HOME (mapa do curso)
  // =================================================================
  function renderHome(){
    setNav('aprender'); renderRail(null);
    const readyCount = COURSE.modules.filter(m=>m.status==='ready').length;
    const lessonsTotal = COURSE.modules.filter(m=>m.status==='ready').reduce((s,m)=>s+m.lessons.length,0);
    const lessonsDone = Object.keys(P.lessons).filter(k=>P.lessons[k]).length;
    const cards = COURSE.modules.map(m=>{
      if(m.status==='ready'){
        const done=m.lessons.filter(l=>P.lessons[l.id]).length;
        const pct=Math.round(done/m.lessons.length*100);
        return `<button class="mod-card ready" onclick="APP.go('#/modulo/${m.id}')">
          <div class="mod-top"><span class="mod-n">Módulo ${m.n}</span><span class="mod-badge ok">${done}/${m.lessons.length}</span></div>
          <h3>${esc(m.title)}</h3><p>${esc(m.summary)}</p>
          <div class="bar"><span style="width:${pct}%"></span></div>
        </button>`;
      }
      return `<div class="mod-card locked">
        <div class="mod-top"><span class="mod-n">Módulo ${m.n}</span><span class="mod-badge">🔒 em breve</span></div>
        <h3>${esc(m.title)}</h3><p>${esc(m.summary)}</p>
        <div class="mod-lessons-mini">${(m.lessons||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div>
      </div>`;
    }).join('');
    $('#view').innerHTML = `
      <section class="hero">
        <div class="hero-badge">Preparação DGRM · Portugal</div>
        <h1>Patrão Local — Curso &amp; Enciclopédia</h1>
        <p class="lede">Lições curtas com exercício no fim, uma enciclopédia pesquisável de toda a terminologia, e uma bancada de cartas para plotar a sério em papel. Estuda ao teu ritmo e chega ao curso real a saber.</p>
        <div class="kpis">
          <div class="kpi"><b>${lessonsDone}</b><span>lições concluídas</span></div>
          <div class="kpi"><b>${lessonsTotal}</b><span>lições disponíveis</span></div>
          <div class="kpi"><b>${DB.entries.length}</b><span>termos na enciclopédia</span></div>
        </div>
        <div class="hero-cta">
          <button class="btn primary" onclick="APP.go('#/modulo/${readyModule().id}')">Começar o Módulo 1 →</button>
          <button class="btn ghost" onclick="APP.go('#/enciclopedia')">Explorar a enciclopédia</button>
        </div>
      </section>
      <h2 class="sec-h">Programa completo</h2>
      <div class="mod-grid">${cards}</div>`;
    window.scrollTo({top:0});
  }

  // =================================================================
  // MÓDULO (lista de lições + exame)
  // =================================================================
  function renderModule(mId){
    const m = moduleById(mId);
    if(!m || m.status!=='ready'){ return renderLocked(m); }
    setNav('aprender'); renderRail(null);
    const ex = P.exams[m.id]||{};
    const list = m.lessons.map((l,i)=>{
      const done=P.lessons[l.id];
      return `<button class="less-row ${done?'done':''}" onclick="APP.go('#/licao/${l.id}')">
        <span class="less-i">${done?'✓':i+1}</span>
        <span class="less-body"><b>${esc(l.title)}</b><small>${l.minutes} min · ${l.check.length} no check final</small></span>
        <span class="less-go">→</span></button>`;
    }).join('');
    $('#view').innerHTML = `
      <div class="crumbs"><a onclick="APP.go('#/aprender')">Programa</a> › <span>Módulo ${m.n}</span></div>
      <header class="mod-head">
        <span class="mod-n">Módulo ${m.n}</span>
        <h1>${esc(m.title)}</h1>
        <p>${esc(m.summary)}</p>
      </header>
      <div class="less-list">${list}</div>
      <section class="exam-cta">
        <div><h3>Exame do módulo</h3><p>${m.exam.length} perguntas. Domínio a partir de 75%.${ex.best!==undefined?` · Melhor: <b>${ex.best}%</b>`:''}</p></div>
        <button class="btn primary" onclick="APP.go('#/treino')">Fazer exame →</button>
      </section>`;
    window.scrollTo({top:0});
  }

  function renderLocked(m){
    setNav('aprender'); renderRail(null);
    $('#view').innerHTML = `<div class="crumbs"><a onclick="APP.go('#/aprender')">Programa</a> › <span>${m?esc(m.title):'Módulo'}</span></div>
      <div class="empty"><div class="empty-ic">🔒</div><h2>${m?esc(m.title):'Módulo'}</h2>
      <p>Este módulo ainda está em construção. O Módulo 1 já está completo — começa por aí; os restantes chegam por fases, com a mesma profundidade.</p>
      <button class="btn primary" onclick="APP.go('#/modulo/${readyModule().id}')">Ir para o Módulo 1</button></div>`;
    window.scrollTo({top:0});
  }

  // =================================================================
  // LIÇÃO
  // =================================================================
  function renderLesson(lId){
    const found = lessonById(lId); if(!found) return renderHome();
    const {m,l} = found; setNav('aprender'); renderRail(lId);
    const idx = m.lessons.findIndex(x=>x.id===lId);
    const prev = m.lessons[idx-1], next = m.lessons[idx+1];
    const done = !!P.lessons[lId];
    $('#view').innerHTML = `
      <div class="crumbs"><a onclick="APP.go('#/aprender')">Programa</a> › <a onclick="APP.go('#/modulo/${m.id}')">Módulo ${m.n}</a> › <span>${esc(l.title)}</span></div>
      <article class="lesson">
        <div class="lesson-meta"><span>Lição ${idx+1} de ${m.lessons.length}</span><span>${l.minutes} min de leitura</span>${done?'<span class="done-pill">✓ concluída</span>':''}</div>
        <h1>${esc(l.title)}</h1>
        <p class="obj"><b>Objetivo.</b> ${esc(l.objetivo)}</p>
        <div class="prose">${l.body}</div>
        <div class="exemplo"><span class="ex-tag">Exemplo</span><div>${l.exemplo}</div></div>
        <div class="check"><h3>Check final</h3><div id="quiz"></div></div>
        <nav class="lesson-nav">
          ${prev?`<button class="btn ghost" onclick="APP.go('#/licao/${prev.id}')">← ${esc(prev.title)}</button>`:'<span></span>'}
          ${next?`<button class="btn" id="nextBtn" onclick="APP.go('#/licao/${next.id}')">${esc(next.title)} →</button>`:`<button class="btn" onclick="APP.go('#/modulo/${m.id}')">Voltar ao módulo</button>`}
        </nav>
      </article>`;
    hydrateFigures($('#view'));
    renderQuiz($('#quiz'), l.check, {
      passMark:0.6,
      onPass:()=>{ P.lessons[lId]=true; saveP(); renderRail(lId);
        const dp=$('.lesson-meta'); if(dp && !dp.querySelector('.done-pill')) dp.insertAdjacentHTML('beforeend','<span class="done-pill">✓ concluída</span>'); }
    });
    window.scrollTo({top:0});
  }

  function hydrateFigures(root){
    root.querySelectorAll('figure[data-fig]').forEach(f=>{
      const k=f.getAttribute('data-fig'); if(FIGS[k]){ f.innerHTML=FIGS[k]; f.classList.add('figure'); }
    });
  }

  // =================================================================
  // QUIZ (check de lição e exame)
  // =================================================================
  function renderQuiz(host, questions, opts){
    opts = opts||{}; const state = { answers: new Array(questions.length).fill(null), graded:false };
    function draw(){
      host.innerHTML = questions.map((q,qi)=>`
        <div class="q" data-q="${qi}">
          <div class="q-p">${qi+1}. ${esc(q.q)}</div>
          <div class="q-opts">${q.options.map((o,oi)=>{
            const sel = state.answers[qi]===oi;
            let cls='opt'+(sel?' sel':'');
            if(state.graded){ if(oi===q.answer) cls+=' correct'; else if(sel) cls+=' wrong'; }
            return `<button class="${cls}" ${state.graded?'disabled':''} onclick="APP._pick(${qi},${oi})">
              <span class="opt-k">${'ABCD'[oi]}</span><span>${esc(o)}</span></button>`;
          }).join('')}</div>
          ${state.graded?`<div class="q-why"><b>${state.answers[qi]===q.answer?'✓ Certo.':'✕ Resposta certa: '+'ABCD'[q.answer]+'.'}</b> ${esc(q.why)}</div>`:''}
        </div>`).join('') +
        (state.graded ? `<div class="quiz-result ${state._pass?'pass':'fail'}">${state._msg}</div>
          <div class="quiz-actions">${state._pass?'':`<button class="btn" onclick="APP._reset()">Tentar de novo</button>`}</div>`
        : `<button class="btn primary" onclick="APP._grade()">Submeter</button>`);
    }
    host._state = state; host._questions = questions; host._opts = opts; host._draw = draw;
    draw();
  }
  function activeQuiz(){ return $('#quiz') || $('#examquiz'); }
  window.APP = window.APP || {};
  APP._pick = (qi,oi)=>{ const h=activeQuiz(); if(!h||h._state.graded) return; h._state.answers[qi]=oi; h._draw(); };
  APP._reset = ()=>{ const h=activeQuiz(); if(!h) return; h._state.answers=new Array(h._questions.length).fill(null); h._state.graded=false; h._draw(); };
  APP._grade = ()=>{
    const h=activeQuiz(); if(!h) return; const {_state:s,_questions:qs,_opts:o}=h;
    if(s.answers.some(a=>a===null)){ flash(h,'Responde a todas as perguntas primeiro.'); return; }
    const correct = qs.reduce((n,q,i)=>n+(s.answers[i]===q.answer?1:0),0);
    const pct = Math.round(correct/qs.length*100); s.graded=true; s._pct=pct;
    const mark = (o.passMark||0.6); s._pass = correct/qs.length >= mark;
    s._msg = `${correct}/${qs.length} certas · ${pct}%. ` + (s._pass?'Boa — dominas isto.':`Precisas de ${Math.round(mark*100)}%. Revê e tenta de novo.`);
    h._draw();
    if(o.onGrade) o.onGrade(pct, s._pass);
    if(s._pass && o.onPass) o.onPass();
  };
  function flash(host,msg){ let f=host.querySelector('.quiz-flash'); if(!f){ f=document.createElement('div'); f.className='quiz-flash'; host.appendChild(f); } f.textContent=msg; }

  // =================================================================
  // ENCICLOPÉDIA
  // =================================================================
  let encQuery='', encCat='';
  function renderEnc(preset){
    setNav('enciclopedia'); renderRail(null);
    if(preset) encQuery=preset;
    const cats = Object.entries(DB.categories);
    $('#view').innerHTML = `
      <header class="enc-head">
        <h1>Enciclopédia</h1>
        <p>${DB.entries.length} termos. Pesquisa por nome ou descrição; clica para ver, com remissões e a lição onde aparece.</p>
        <input id="encSearch" class="search" type="search" placeholder="Pesquisar termo…  (ex.: calado, través, hélice)" value="${esc(encQuery)}" autocomplete="off"/>
        <div class="chips">
          <button class="chip ${encCat===''?'on':''}" onclick="APP._cat('')">Todos</button>
          ${cats.map(([k,v])=>`<button class="chip ${encCat===k?'on':''}" onclick="APP._cat('${k}')"><i style="background:${v.color}"></i>${esc(v.label)}</button>`).join('')}
        </div>
      </header>
      <div id="encList" class="enc-list"></div>`;
    const inp=$('#encSearch'); inp.addEventListener('input', e=>{ encQuery=e.target.value; drawEncList(); });
    inp.focus();
    drawEncList();
    window.scrollTo({top:0});
  }
  APP._cat = k => { encCat = (encCat===k?'':k); renderEnc(); };
  function drawEncList(){
    const q = encQuery.trim().toLowerCase();
    let items = DB.entries.filter(e=>{
      if(encCat && e.cat!==encCat) return false;
      if(!q) return true;
      const hay=(e.term+' '+(e.aliases||[]).join(' ')+' '+e.short+' '+strip(e.body)).toLowerCase();
      return hay.includes(q);
    }).sort((a,b)=>a.term.localeCompare(b.term,'pt'));
    const host=$('#encList'); if(!host) return;
    if(!items.length){ host.innerHTML=`<div class="empty small">Sem resultados para “${esc(encQuery)}”.</div>`; return; }
    host.innerHTML = items.map(e=>{
      const c=DB.categories[e.cat];
      return `<button class="enc-item" onclick="APP.go('#/termo/${e.id}')">
        <div class="enc-item-h"><b>${esc(e.term)}</b><span class="tag" style="--c:${c.color}">${esc(c.label)}</span></div>
        <p>${esc(e.short)}</p></button>`;
    }).join('');
  }
  function renderEncEntry(id){
    const e=byId(id); if(!e) return renderEnc();
    setNav('enciclopedia'); renderRail(null);
    const c=DB.categories[e.cat];
    const rel=(e.related||[]).map(r=>byId(r)).filter(Boolean);
    const back=BACK[id]||[];
    $('#view').innerHTML = `
      <div class="crumbs"><a onclick="APP.go('#/enciclopedia')">Enciclopédia</a> › <span>${esc(e.term)}</span></div>
      <article class="entry">
        <span class="tag big" style="--c:${c.color}">${esc(c.label)}</span>
        <h1>${esc(e.term)}</h1>
        ${(e.aliases&&e.aliases.length)?`<p class="aka">também: ${e.aliases.map(a=>esc(a)).join(', ')}</p>`:''}
        <div class="prose">${e.body}</div>
        <p class="fonte">Fonte: ${esc(e.fonte||'Terminologia náutica')}</p>
        ${rel.length?`<div class="rel"><h4>Ver também</h4><div class="rel-chips">${rel.map(r=>`<button class="relchip" onclick="APP.go('#/termo/${r.id}')">${esc(r.term)}</button>`).join('')}</div></div>`:''}
        ${back.length?`<div class="rel"><h4>Aparece na lição</h4><div class="rel-chips">${back.map(b=>`<button class="relchip lesson" onclick="APP.go('#/licao/${b.lId}')">M${moduleById(b.mId).n} · ${esc(b.lt)}</button>`).join('')}</div></div>`:''}
      </article>`;
    hydrateFigures($('#view'));
    window.scrollTo({top:0});
  }

  // ---------- painel deslizante (chips nas lições) ----------
  function openPanel(id){
    const e=byId(id); if(!e) return;
    const c=DB.categories[e.cat]; const rel=(e.related||[]).map(r=>byId(r)).filter(Boolean);
    $('#panel-body').innerHTML = `
      <span class="tag" style="--c:${c.color}">${esc(c.label)}</span>
      <h2>${esc(e.term)}</h2>
      <div class="prose sm">${e.body}</div>
      ${rel.length?`<div class="rel-chips">${rel.map(r=>`<button class="relchip" onclick="APP._panel('${r.id}')">${esc(r.term)}</button>`).join('')}</div>`:''}
      <button class="btn ghost full" onclick="APP.go('#/termo/${e.id}')">Abrir na enciclopédia →</button>`;
    hydrateFigures($('#panel-body'));
    $('#term-panel').classList.add('open'); $('#term-overlay').classList.add('open');
  }
  function closePanel(){ const p=$('#term-panel'); if(p) p.classList.remove('open'); const o=$('#term-overlay'); if(o) o.classList.remove('open'); }
  APP._panel = id => openPanel(id);

  // =================================================================
  // REFERÊNCIA / TREINO / BANCADA
  // =================================================================
  function renderRef(){
    setNav('referencia'); renderRail(null);
    const byCat={}; DB.entries.forEach(e=>{ (byCat[e.cat]=byCat[e.cat]||[]).push(e); });
    const blocks=Object.entries(DB.categories).map(([k,v])=>{
      const items=(byCat[k]||[]).sort((a,b)=>a.term.localeCompare(b.term,'pt'));
      if(!items.length) return '';
      return `<section class="ref-block"><h3><i style="background:${v.color}"></i>${esc(v.label)}</h3>
        <dl>${items.map(e=>`<div><dt><button class="linkish" onclick="APP.go('#/termo/${e.id}')">${esc(e.term)}</button></dt><dd>${esc(e.short)}</dd></div>`).join('')}</dl></section>`;
    }).join('');
    $('#view').innerHTML = `<header class="enc-head"><h1>Referência rápida</h1>
      <p>Glossário por categoria. As tabelas visuais (balizagem, luzes, sinais, símbolos de carta, Beaufort, duodécimos) entram com os respetivos módulos.</p></header>
      <div class="ref">${blocks}</div>`;
    window.scrollTo({top:0});
  }

  function renderTreino(){
    setNav('treino'); renderRail(null);
    const m=readyModule();
    $('#view').innerHTML = `<header class="enc-head"><h1>Treino</h1>
      <p>Exame do <b>Módulo ${m.n} — ${esc(m.title)}</b>. ${m.exam.length} perguntas, domínio a partir de 75%. (Mais módulos e um simulado completo chegam com o resto do curso.)</p></header>
      <div class="exam-wrap"><div id="examquiz"></div></div>`;
    const prev=P.exams[m.id]||{};
    renderQuiz($('#examquiz'), m.exam, { passMark:0.75,
      onGrade:(pct,pass)=>{ const r=P.exams[m.id]||{best:0,attempts:0,passed:false};
        P.exams[m.id]={ best:Math.max(r.best||0,pct), attempts:(r.attempts||0)+1, passed:r.passed||pass }; saveP(); renderRail(null); }
    });
    if(prev.best!==undefined){ const n=document.createElement('p'); n.className='prev-note'; n.innerHTML=`Melhor até agora: <b>${prev.best}%</b> · ${prev.attempts} tentativa(s).`; $('.exam-wrap').prepend(n); }
    window.scrollTo({top:0});
  }

  function renderBancada(){
    setNav('bancada'); renderRail(null);
    $('#view').innerHTML = `<div class="empty"><div class="empty-ic">🧭</div>
      <h2>Bancada de Cartas</h2>
      <p>A bancada chega no bloco de Navegação (Módulos 5–8). Vai dar-te <b>cartas reais imprimíveis</b> a nível de curso para plotares com os teus instrumentos, mais exercícios com resolução — não a versão simplificada.</p>
      <button class="btn primary" onclick="APP.go('#/modulo/${readyModule().id}')">Entretanto, Módulo 1</button></div>`;
    window.scrollTo({top:0});
  }

  // =================================================================
  // delegação de cliques nos chips de termo
  // =================================================================
  document.addEventListener('click', e=>{
    const a=e.target.closest('a.term'); if(a){ e.preventDefault(); openPanel(a.getAttribute('data-term')); }
    if(e.target.id==='term-overlay') closePanel();
  });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closePanel(); });

  APP.go = go;
  APP.close = closePanel;
  window.addEventListener('hashchange', route);
  window.addEventListener('DOMContentLoaded', route);
})();
