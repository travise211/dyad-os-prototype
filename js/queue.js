/* DYAD OS — decision queue behaviour */
const byId = id => AGENTS.find(a=>a.id===id);
const autosize = ta => { if(!ta) return; ta.style.height='auto'; ta.style.height=(ta.scrollHeight+2)+'px'; };
document.addEventListener('input', e => { if(e.target.tagName==='TEXTAREA') autosize(e.target); });
const q = document.getElementById('queue');
let approved=0, skipped=0, filter=null, started=Date.now(), paused=false;

function render(){
  q.innerHTML = DECISIONS.map((d,i)=>{
    const a = byId(d.agent);
    return `<article class="card p${d.prio}" data-i="${i}" data-agent="${d.agent}">
      <div class="chead">
        <span class="agent"><span class="glyph">${a.gl}</span>${a.nm}</span>
        <span class="prio p${d.prio}">${d.prio===1?'Act today':d.prio===2?'This week':'FYI'}</span>
        <span class="tsec">${d.age}</span>
      </div>
      <div class="cbody">
        <h3>${d.h}</h3>
        <div class="ev">${d.ev}</div>
        ${d.draft?`<div class="draft" id="dr${i}"><div class="dh">Draft — editable</div><textarea>${d.draft}</textarea></div>`:''}
      </div>
      <div class="cfoot">
        <button class="btn pri" data-act="approve">${d.act}</button>
        <button class="btn" data-act="alt">${d.alt}</button>
        <button class="btn ghost" data-act="skip">Skip</button>
        <span class="why" data-act="why">Why this?</span>
      </div>
      <div class="whybox" id="wb${i}">${d.why}</div>
    </article>`;
  }).join('');
}

function renderAgents(){
  document.getElementById('agents').innerHTML = AGENTS.map(a=>`
    <div class="arow" data-agent="${a.id}">
      <span class="glyph">${a.gl}</span>
      <div class="nm"><div class="n">${a.nm}</div><div class="s">${a.s}</div>
        <div class="trust"><i style="width:${a.trust}%" id="tr_${a.id}"></i></div></div>
      <span class="tier ${a.tier}">${a.tier}</span>
    </div>`).join('');
}

function toast(msg){
  const t=document.getElementById('toast');
  t.innerHTML=`<span class="dot"></span>${msg}`;
  t.classList.add('show');
  clearTimeout(t._x); t._x=setTimeout(()=>t.classList.remove('show'),2600);
}

function remove(card, kind){
  card.classList.add('gone');
  setTimeout(()=>{card.style.display='none'; checkEmpty();},300);
  if(kind==='approve'){
    approved++;
    const id=card.dataset.agent, a=byId(id);
    a.trust=Math.min(100,a.trust+3);
    const bar=document.getElementById('tr_'+id); if(bar) bar.style.width=a.trust+'%';
  } else skipped++;
  document.getElementById('cleared').textContent=`${approved+skipped} handled`;
  const left = DECISIONS.length-approved-skipped;
  document.getElementById('qn').textContent=left;
  document.getElementById('est').textContent=Math.max(1,Math.round(left*0.55))+' min';
}

function checkEmpty(){
  const left=[...q.querySelectorAll('.card')].filter(c=>c.style.display!=='none');
  if(left.length===0){
    document.getElementById('empty').classList.add('show');
    document.getElementById('eApproved').textContent=approved;
    document.getElementById('eSkipped').textContent=skipped;
    const s=Math.round((Date.now()-started)/1000);
    document.getElementById('eTime').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  }
}

q.addEventListener('click',e=>{
  const btn=e.target.closest('[data-act]'); if(!btn) return;
  const card=e.target.closest('.card'); const i=card.dataset.i; const d=DECISIONS[i];
  const act=btn.dataset.act;
  if(act==='why'){ document.getElementById('wb'+i).classList.toggle('show'); return; }
  if(act==='alt' && d.draft){
    const box=document.getElementById('dr'+i); box.classList.toggle('show');
    if(box.classList.contains('show')) autosize(box.querySelector('textarea'));
    return;
  }
  if(act==='approve'){
    if(paused){ toast('Agents are paused — resume to execute.'); return; }
    remove(card,'approve'); toast(`Approved · ${byId(d.agent).nm} is executing now`);
  } else if(act==='skip'){
    remove(card,'skip'); toast('Skipped — it comes back tomorrow with fresh evidence');
  } else {
    remove(card,'approve'); toast(`${d.alt} — handed to ${byId(d.agent).nm}`);
  }
});

document.getElementById('agents').addEventListener('click',e=>{
  const row=e.target.closest('.arow'); if(!row) return;
  const id=row.dataset.agent;
  filter = filter===id ? null : id;
  document.querySelectorAll('.arow').forEach(r=>r.classList.toggle('sel', r.dataset.agent===filter));
  q.querySelectorAll('.card').forEach(c=>c.classList.toggle('hidden', !!filter && c.dataset.agent!==filter));
  const chip=document.getElementById('fchip');
  chip.classList.toggle('on', !!filter);
  if(filter) document.getElementById('fname').textContent=byId(filter).nm;
});
document.getElementById('fchip').addEventListener('click',()=>{
  filter=null;
  document.querySelectorAll('.arow').forEach(r=>r.classList.remove('sel'));
  q.querySelectorAll('.card').forEach(c=>c.classList.remove('hidden'));
  document.getElementById('fchip').classList.remove('on');
});

const scrim=document.getElementById('scrim');
document.getElementById('kill').onclick=()=>scrim.classList.add('show');
document.getElementById('cancelKill').onclick=()=>scrim.classList.remove('show');
document.getElementById('confirmKill').onclick=()=>{
  paused=true; scrim.classList.remove('show');
  document.getElementById('banner').classList.add('show');
  document.getElementById('statusdot').classList.add('paused');
  document.getElementById('statustext').textContent='12 agents paused';
  toast('All agents paused. Nothing will send.');
};
document.getElementById('resume').onclick=()=>{
  paused=false;
  document.getElementById('banner').classList.remove('show');
  document.getElementById('statusdot').classList.remove('paused');
  document.getElementById('statustext').textContent='12 agents active';
  toast('Agents resumed.');
};

renderAgents(); render();
