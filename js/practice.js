// Session queues are snapshots: changing a grade must not move the next question.
window.createPractice = function(state, open, save, sync, refresh, esc) {
  const grades = ['完全不会','看解答才会','独立但生疏','熟练完成','多次独立完成'];
  const causes = ['概念','公式','计算','思路','日语题意','时间不足'];
  const schools = ['東京大学','東北大学'];
  const day = (offset=0) => {
    const d = new Date();
    d.setDate(d.getDate()+offset);
    return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  };
  const rec = p => state.user.practice[p.id] || {};
  const topics = p => [...new Set([p.subtopic,...(p.allSubtopics||[])])].filter(t=>state.subtopicMap[t]);
  const exam = p => p.source==='study_bank';
  const due = () => state.allProblems.filter(p=>rec(p).due ? rec(p).due<=day() : state.user.status[p.id]==='review')
    .sort((a,b)=>(rec(a).due||'').localeCompare(rec(b).due||'') || (rec(a).grade||0)-(rec(b).grade||0));
  const byTopic = t => state.allProblems.filter(p=>topics(p).includes(t));
  let school='两校', recent=false, selected='', queue=[], focus=false, started=0, timer;
  const button = (id,label,primary=false) => `<button class="btn btn-sm ${primary?'btn-primary':''}" data-run="${id}">${label}</button>`;
  function bind(root, lists) {
    root.querySelectorAll('[data-run]').forEach(b=>{
      const list=lists[b.dataset.run];
      b.disabled=!list?.length;
      b.onclick=()=>{if(list.length) open(list[0].id,list,true)};
    });
  }
  function overview(body, review=false) {
    const tasks=due(), today=day();
    const completed=state.allProblems.filter(p=>rec(p).date===today);
    const weak={}, errors={};
    for(const p of state.allProblems) {
      if(state.user.status[p.id]!=='review') continue;
      for(const t of topics(p)) weak[t]=(weak[t]||0)+1;
      if(causes.includes(rec(p).cause)) errors[rec(p).cause]=(errors[rec(p).cause]||0)+1;
    }
    const rank=obj=>Object.entries(obj).sort((a,b)=>b[1]-a[1]);
    const fresh=state.allProblems.filter(p=>!state.user.status[p.id]&&!rec(p).date);
    const target=p=>schools.includes(p.univ)&&exam(p);
    const score=p=>Math.max(0,...topics(p).map(t=>weak[t]||0))*5 + Number(target(p))*2 - p.difficulty;
    fresh.sort((a,b)=>score(b)-score(a));
    const remaining=Math.max(0,10-completed.length-tasks.length);
    const next=[];
    for(const m of Object.keys(state.moduleMap)){
      const p=fresh.find(x=>x.module===m);
      if(p) next.push(p);
    }
    const newSet=[...next.sort((a,b)=>score(b)-score(a)),...fresh.filter(p=>!next.includes(p))].slice(0,remaining);
    const lists={tasks, daily:[...tasks,...newSet],newSet};
    const upcoming=state.allProblems.filter(p=>rec(p).due>today).sort((a,b)=>rec(a).due.localeCompare(rec(b).due));
    const panel=document.createElement('section');
    panel.className='study-panel';
    panel.innerHTML=`<div class="study-main"><div class="study-kicker">${today}　 /　 ${review?'复习安排':'今日学习'}</div>
      <h2>${tasks.length?'先复习 '+tasks.length+' 道到期题':review?'今天的复习已完成':newSet.length?'从 '+newSet.length+' 道新题开始':'今日任务已完成'}</h2>
      <p>今日已自评 <b>${completed.length}</b> 题　·　到期 <b>${tasks.length}</b> 题　·　${upcoming.length?'下次复习 '+rec(upcoming[0]).due:'暂无后续安排'}</p>
      <progress max="${Math.max(10,completed.length+tasks.length)}" value="${completed.length}"></progress>
      <div class="study-actions">${review?'':button('daily','开始今日学习 →',true)}${button('tasks','只练到期题',review)}${review?'':button('newSet','新题 '+newSet.length)}</div>
      <small>${review?'到期题含已掌握后需要再次检验的题。':'每日目标 10 题，优先复习，再按薄弱考点和两校题目补充新题。'}</small></div>
      <div class="study-side"><h3>待加强考点</h3>${rank(weak).slice(0,3).map(([t,n])=>{
        lists[t]=byTopic(t).filter(p=>state.user.status[p.id]==='review');
        return button(t,esc(state.subtopicMap[t].name)+' · '+n+' 题');
      }).join('')||'<p>完成首次自评后，这里会列出需要加强的考点。</p>'}
      <small>${rank(errors).map(([c,n])=>c+' '+n).join('　')||'在题目下方记录错因，便于集中复盘。'}</small></div>`;
    body.prepend(panel);
    bind(panel,lists);
    if(!review) {
      const card=document.createElement('section');
      card.className='card trends';
      panel.after(card);
      trends(card);
    }
  }

  function trends(card) {
    const all=state.allProblems.filter(exam);
    const source=all.filter(p=>school==='全部院校'||(school==='两校'?schools.includes(p.univ):p.univ===school));
    const dated=source.filter(p=>/^\d{4}$/.test(p.year));
    const years=[...new Set(dated.map(p=>+p.year))];
    const end=Math.max(...years), start=recent?end-4:Math.min(...years);
    const range=years.length?Array.from({length:end-start+1},(_,i)=>end-i):[];
    const pool=dated.filter(p=>+p.year>=start);
    const covered=range.filter(y=>years.includes(y));
    const lists={};
    const rows=Object.values(state.subtopicMap).map(t=>{
      const items=pool.filter(p=>topics(p).includes(t.id));
      return {t,items,n:new Set(items.map(p=>p.year)).size};
    }).sort((a,b)=>b.n-a.n||b.items.length-a.items.length);
    const row=rows.find(r=>r.t.id===selected)||rows[0];
    const t=row.t;
    lists.match=row.items;
    lists.book=byTopic(t.id).filter(p=>!exam(p));
    card.innerHTML=`<div class="study-actions"><h2>真题考点分布</h2>
      <select aria-label="统计学校">${['两校',...schools,'全部院校',...[...new Set(all.map(p=>p.univ))].filter(x=>x&&!schools.includes(x)).sort()].map(x=>`<option ${x===school?'selected':''}>${esc(x)}</option>`).join('')}</select>
      <button class="btn btn-sm" data-years>${recent?'近五个年份 · 切换全部':'全部年份 · 切换近五年'}</button></div>
      <p>${pool.length} 道真题 · 已收录 ${covered.length} 个年份 · 无年份排除 ${source.length-dated.length} 道</p>
      <small>按题库年度和学校汇总，包含多个研究科。出现率 = 出现该考点的年份数 ÷ 有题收录的年份数。多考点题分别计入各行。— 表示缺年，0 表示当年收录题中未见。点击数字练习。</small>
      <div class="heat"><table><thead><tr><th>考点</th><th>出现率</th>${range.map(y=>'<th>'+y+'</th>').join('')}</tr></thead><tbody>
      ${rows.map(({t:topic,items,n})=>`<tr class="${topic===t?'chosen':''}"><th><button data-topic="${topic.id}">${esc(topic.name)}</button></th><td>${covered.length?Math.round(n*100/covered.length)+'%':'—'}</td>${range.map(y=>{
        const key=topic.id+'-'+y, a=items.filter(p=>+p.year===y);
        lists[key]=a;
        return '<td>'+(a.length?`<button data-run="${key}" style="--intensity:${Math.min(90,10+a.length*10)}%;color:var(--${a.length>=5?"primary-fg":"text"})">${a.length}</button>`:years.includes(y)?'0':'—')+'</td>';
      }).join('')}</tr>`).join('')}</tbody></table></div>
      <div class="study-actions"><b>${esc(t.name)}</b>${button('book','教材 '+lists.book.length)}${button('match','所选真题 '+row.items.length,true)}</div>
      <small>${esc(t.note)}　·　按题库考点标签关联</small>`;
    bind(card,lists);
    const redraw=()=>{
      const box=card.querySelector('.heat'), pos=[box.scrollLeft,box.scrollTop];
      trends(card); card.querySelector('.heat').scrollTo(...pos);
    };
    card.querySelector('select').onchange=e=>{school=e.target.value;selected='';trends(card)};
    card.querySelector('[data-years]').onclick=()=>{recent=!recent;trends(card)};
    card.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>{selected=b.dataset.topic;redraw()});
  }


  function begin(p,list,immersive) {
    queue=list?.length?list:[p];
    focus=immersive;
    started=Date.now();
    if(focus) state.modalLang='jp';
  }
  function reader(p,body) {
    const modal=document.getElementById('problemModal');
    modal.classList.toggle('immersive',focus);
    const bar=document.createElement('div');
    bar.className='study-actions reader-tools';
    bar.innerHTML=`<button class="btn btn-sm" data-focus>${focus?'退出沉浸':'沉浸刷题'}</button><b>${queue.indexOf(p)+1} / ${queue.length}</b><time></time><span></span>`;
    body.prepend(bar);
    const tick=()=>{
      const s=Math.floor((Date.now()-started)/1000);
      bar.querySelector('time').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
    };
    clearInterval(timer); tick(); timer=setInterval(tick,1000);
    bar.querySelector('[data-focus]').onclick=()=>{
      focus=!focus;
      modal.classList.toggle('immersive',focus);
      bar.querySelector('button').textContent=focus?'退出沉浸':'沉浸刷题';
    };
    const box=document.createElement('section');
    box.className='grade-box';
    document.getElementById('modalAnsSection').after(box);
    function draw(){
      const r=rec(p);
      const streak=r.date===day()?r.before:r.streak;
      const days=[1,2,4,Math.min(28,7*2**(streak||0)),Math.min(84,21*2**Math.max(0,(streak||0)-1))];
      box.innerHTML=`<div class="study-actions"><b>本次自评</b><select aria-label="错因"><option value="">错因（可选）</option>${causes.map(c=>`<option ${r.cause===c?'selected':''}>${c}</option>`).join('')}</select></div>
        <div class="study-actions">${grades.map((g,i)=>`<button class="btn btn-sm ${r.due&&r.grade===i&&r.date===day()?'btn-primary':''}" data-grade="${i}">${g} · ${days[i]}天</button>`).join('')}</div>
        <small aria-live="polite">${r.due?'上次自评 '+grades[r.grade]+'　·　下次复习 '+esc(r.due):'选择完成程度以安排下次复习'}　·　自评、错因和排期保存在本机，随学习记录导出。</small>`;
      const select=box.querySelector('select');
      select.onchange=()=>{
        state.user.practice[p.id]={...rec(p),cause:select.value};
        save();refresh();
      };
      box.querySelectorAll('[data-grade]').forEach(b=>b.onclick=()=>{
        const grade=+b.dataset.grade, before=streak||0;
        state.user.practice[p.id]={grade,date:day(),due:day(days[grade]),cause:select.value,before,streak:grade>=3?before+1:0};
        state.user.status[p.id]=grade>=3?'done':'review';
        save();sync(p.id,0);draw();refresh();
        const done=grade>=3;
        const mark=document.getElementById('btnMarkDone'), review=document.getElementById('btnMarkReview');
        mark.classList.toggle('btn-success',done);
        review.classList.toggle('btn-warn',!done);
        mark.textContent=done?'已掌握':'标记已掌握';
        review.textContent=done?'加入错题复习':'已加入错题本';
      });
    }
    draw();
    const related=document.createElement('details');
    related.className='grade-box';
    const lists={};
    related.innerHTML='<summary>同考点练习 · 教材与真题</summary>'+topics(p).map(t=>{
      const items=byTopic(t).filter(x=>x!==p);
      const groups=[['教材',x=>!exam(x)],['东京大学',x=>exam(x)&&x.univ===schools[0]],['东北大学',x=>exam(x)&&x.univ===schools[1]],['全部真题',exam]];
      return `<p>${esc(state.subtopicMap[t].name)}</p><div class="study-actions">${groups.map(([label,test],i)=>{
        const k=t+i; lists[k]=items.filter(test);
        return button(k,label+' '+lists[k].length);
      }).join('')}</div>`;
    }).join('');
    box.after(related);
    bind(related,lists);
  }
  function badge(p) {
    const r=rec(p);
    const labels=[r.cause,r.due && (r.due<=day()?'已到期':r.due+' 复习')].filter(Boolean);
    return labels.length?'<span class="badge badge-source">'+esc(labels.join(' · '))+'</span>':'';
  }
  function cancelSchedule(p) {
    const r=rec(p);
    if(r.due) state.user.practice[p.id]={...r,due:null,streak:0,before:0};
  }
  return {overview,begin,reader,due,badge,cancelSchedule,get queue(){return queue},get focus(){return focus},
    close(){clearInterval(timer);queue=[];focus=false;document.getElementById('problemModal').classList.remove('immersive')}};
};

