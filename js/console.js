/* DYAD OS — reactive core, speech I/O, state machine */
/* =====================================================================
   1. THE CORE — canvas motion graphic
   ===================================================================== */
const cvs = document.getElementById('orb'), ctx = cvs.getContext('2d');
const DPR = Math.min(window.devicePixelRatio||1, 2);
const SIZE = 520;
cvs.width = SIZE*DPR; cvs.height = SIZE*DPR;
cvs.style.width = SIZE+'px'; cvs.style.height = SIZE+'px';
ctx.scale(DPR,DPR);

const C = SIZE/2, R = 132;
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

let mode = 'dormant';      // dormant | idle | listening | thinking | speaking
let level = 0;             // 0..1 audio amplitude
let bins = new Array(64).fill(0);
let t = 0, sweep = 0, wake = 0;

const motes = Array.from({length:44},(_,i)=>({
  a: Math.random()*Math.PI*2,
  r: R*0.30 + Math.random()*R*0.92,
  sp: (Math.random()*0.4+0.12)*(Math.random()<.5?-1:1)*0.006,
  z: Math.random()*0.7+0.3
}));

const hex = (h,a)=>`rgba(${parseInt(h.slice(1,3),16)},${parseInt(h.slice(3,5),16)},${parseInt(h.slice(5,7),16)},${a})`;
const ACC='#00B4FF', HI='#3FC5FF', CRM='#FFFFFF', EMB='#FF6B35';

function ring(r, w, col, alpha, from, to){
  ctx.beginPath(); ctx.arc(C,C,r,from,to);
  ctx.strokeStyle = hex(col,alpha); ctx.lineWidth = w; ctx.stroke();
}

function draw(){
  t += REDUCED ? 0.004 : 0.016;
  wake += ((mode==='dormant'?0.46:1) - wake)*0.05;
  ctx.clearRect(0,0,SIZE,SIZE);

  const busy = mode==='listening'||mode==='speaking';
  const target = mode==='listening' ? level : mode==='speaking' ? level : mode==='thinking' ? 0.42 : 0.10;
  const amp = target;
  const breathe = 1 + Math.sin(t*(mode==='thinking'?2.6:1.05))*0.022 + amp*0.075;

  /* --- bloom --- */
  const g0 = ctx.createRadialGradient(C,C,0,C,C,R*1.9);
  g0.addColorStop(0, hex(ACC, 0.27*wake + amp*0.22));   // blue reads dimmer than the old copper — lift the bloom
  g0.addColorStop(0.42, hex(ACC, 0.08*wake));
  g0.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle=g0; ctx.beginPath(); ctx.arc(C,C,R*1.9,0,7); ctx.fill();

  /* --- spectrum tick ring (reactive) --- */
  const N = 96, rr = R*1.34;
  for(let i=0;i<N;i++){
    const a = (i/N)*Math.PI*2 - Math.PI/2 + t*0.06;
    const b = bins[i % bins.length]||0;
    const base = 3 + Math.sin(i*0.7 + t*1.9)*1.6;
    const len = base + b*40*wake + amp*13;
    const x1 = C+Math.cos(a)*rr, y1 = C+Math.sin(a)*rr;
    const x2 = C+Math.cos(a)*(rr+len), y2 = C+Math.sin(a)*(rr+len);
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2);
    // loudest peaks flare ember — DYAD's secondary — over the electric-blue ring
    ctx.strokeStyle = hex(b>0.72?EMB : b>0.42?CRM : ACC, (0.14 + b*0.75)*wake);
    ctx.lineWidth = 1.4; ctx.stroke();
  }

  /* --- gyroscope arcs --- */
  ctx.save(); ctx.translate(C,C);
  const arcs = [
    {r:R*1.16, sp: 0.34, w:1.4, a:0.5, span:2.1, sq:0.30},
    {r:R*1.05, sp:-0.22, w:1.1, a:0.34, span:1.5, sq:0.62},
    {r:R*0.92, sp: 0.46, w:1.0, a:0.28, span:2.6, sq:0.18}
  ];
  arcs.forEach((o,i)=>{
    ctx.save();
    ctx.rotate(t*o.sp + i);
    ctx.scale(1, o.sq + Math.sin(t*0.4+i)*0.12);
    ctx.beginPath(); ctx.arc(0,0,o.r,0,o.span);
    ctx.strokeStyle = hex(i===0?HI : i===2?EMB : ACC, (o.a + amp*0.3)*wake); ctx.lineWidth=o.w; ctx.stroke();
    ctx.beginPath(); ctx.arc(0,0,o.r,o.span+1.1,o.span+1.1+o.span*0.55);
    ctx.stroke();
    ctx.restore();
  });
  ctx.restore();

  /* --- orbiting motes --- */
  motes.forEach(m=>{
    m.a += m.sp*(1+amp*2.2);
    const x=C+Math.cos(m.a)*m.r, y=C+Math.sin(m.a)*m.r*0.9;
    ctx.beginPath(); ctx.arc(x,y,m.z*1.5,0,7);
    ctx.fillStyle=hex(CRM,(0.10+m.z*0.20+amp*0.32)*wake); ctx.fill();
  });

  /* --- thinking sweep --- */
  if(mode==='thinking'){
    sweep += 0.075;
    ctx.save(); ctx.translate(C,C); ctx.rotate(sweep);
    const sg = ctx.createLinearGradient(0,0,R*1.5,0);
    sg.addColorStop(0,hex(HI,0)); sg.addColorStop(1,hex(HI,0.42));
    ctx.beginPath(); ctx.arc(0,0,R*1.24,-0.36,0); ctx.strokeStyle=sg; ctx.lineWidth=2.4; ctx.stroke();
    ctx.restore();
  }

  /* --- core --- */
  const cr = R*0.62*breathe;
  const g1 = ctx.createRadialGradient(C,C-cr*0.18,0,C,C,cr);
  g1.addColorStop(0, hex(CRM, 0.95*wake));
  g1.addColorStop(0.20, hex(HI, 0.72*wake));
  g1.addColorStop(0.62, hex(ACC, 0.30*wake));
  g1.addColorStop(1, hex(ACC,0));
  ctx.beginPath(); ctx.arc(C,C,cr,0,7); ctx.fillStyle=g1; ctx.fill();

  /* --- waveform through the core --- */
  if(busy || mode==='thinking'){
    ctx.beginPath();
    for(let i=0;i<=90;i++){
      const p=i/90, x=C-cr*1.05+p*cr*2.1;
      const env=Math.sin(p*Math.PI);
      const b=bins[Math.floor(p*(bins.length-1))]||0;
      const y=C+Math.sin(p*13+t*7)*env*(6+amp*30+b*26);
      i?ctx.lineTo(x,y):ctx.moveTo(x,y);
    }
    ctx.strokeStyle=hex(CRM,0.55+amp*0.4); ctx.lineWidth=1.6; ctx.stroke();
  }

  /* --- inner rims --- */
  ring(cr*1.30, 1, ACC, (0.30+amp*0.35)*wake, 0, 7);
  ring(cr*1.62, 1, ACC, 0.14*wake, 0, 7);
  ring(R*1.34, 1, ACC, 0.10*wake, 0, 7);

  requestAnimationFrame(draw);
}
draw();

/* decay + idle shimmer for bins when no mic */
setInterval(()=>{
  if(mode==='speaking'){
    const e = 0.30 + Math.random()*0.42;
    level += (e-level)*0.4;
    bins = bins.map((v,i)=> Math.max(0, (Math.sin(i*0.9+t*6)*0.5+0.5) * level * (0.5+Math.random()*0.6)));
  } else if(mode!=='listening'){
    level += (0-level)*0.12;
    bins = bins.map((v,i)=> Math.max(0, v*0.9 + (mode==='thinking'? Math.random()*0.10:0)));
  }
},40);

/* =====================================================================
   2. STATE + UI
   ===================================================================== */
const label=document.getElementById('statelabel'), hint=document.getElementById('hint'),
      cap=document.getElementById('caption'), log=document.getElementById('log'),
      micBtn=document.getElementById('mic'), ask=document.getElementById('ask'),
      warn=document.getElementById('warn'), voicetog=document.getElementById('voicetog');
let voiceOn = true, awake = false;

const STATES = {
  dormant:  ['Dormant','Click the core to wake','idle'],
  idle:     ['Standing by','Hold the mic or the spacebar · tap to latch','idle'],
  listening:['Listening','','' ],
  thinking: ['Working','Checking your territory data','' ],
  speaking: ['Speaking','','speak']
};
function setMode(m){
  mode=m; const [l,h,c]=STATES[m];
  label.textContent=l; label.className='s '+(c||'');
  hint.textContent=h;
  micBtn.classList.toggle('on', m==='listening');
}

function say(who, text, action){
  const d=document.createElement('div');
  d.className='msg '+who;
  d.innerHTML=`<div class="who">${who==='me'?'Ray':who==='ai'?'DYAD':'System'}</div><div class="tx">${text}</div>`;
  if(action){
    const b=document.createElement('a'); b.className='act'; b.textContent=action;
    b.href='queue.html'; d.appendChild(b);
  }
  log.appendChild(d); log.scrollTop=log.scrollHeight;
}

/* =====================================================================
   3. SPEECH OUT
   ===================================================================== */
let voice=null;
function pickVoice(){
  const vs=speechSynthesis.getVoices();
  voice = vs.find(v=>/Daniel|Google UK English Male|Alex|Arthur/.test(v.name))
       || vs.find(v=>v.lang.startsWith('en-GB'))
       || vs.find(v=>v.lang.startsWith('en')) || vs[0];
}
pickVoice(); speechSynthesis.onvoiceschanged=pickVoice;

function speak(text, then){
  const plain = text.replace(/<[^>]+>/g,'');
  cap.textContent = plain; cap.classList.add('on');
  if(!voiceOn || !window.speechSynthesis){
    setMode('idle'); setTimeout(()=>cap.classList.remove('on'), 5200); then&&then(); return;
  }
  speechSynthesis.cancel();
  const u=new SpeechSynthesisUtterance(plain);
  if(voice) u.voice=voice;
  u.rate=1.0; u.pitch=0.92;
  // only fall back to idle if we're still the one holding the floor — a barge-in
  // (user grabs the mic mid-sentence) fires onend too, and must not stomp 'listening'
  u.onstart=()=>{ if(mode!=='listening') setMode('speaking'); };
  u.onend=()=>{ if(mode==='speaking') setMode('idle'); setTimeout(()=>cap.classList.remove('on'),3200); then&&then(); };
  u.onerror=()=>{ if(mode==='speaking') setMode('idle'); then&&then(); };
  speechSynthesis.speak(u);
}

/* =====================================================================
   4. SPEECH IN  (Chrome Web Speech API) + live mic amplitude
   ===================================================================== */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec=null, actx=null, analyser=null, stream=null, micReady=false;
let recRunning=false;     // engine actually running
let listening=false;      // we WANT to be listening
let latched=false;        // hands-free (tap) vs push-to-talk (hold)
let heardFinal='', heardInterim='';

if(!SR){
  warn.textContent = 'Speech recognition needs Chrome or Edge. Typing works everywhere — and the core still reacts and speaks back.';
  micBtn.style.opacity=.45;
}else{
  rec=new SR(); rec.lang='en-US'; rec.interimResults=true; rec.continuous=true;

  rec.onstart = ()=>{ recRunning=true; };

  rec.onresult = e=>{
    heardInterim='';
    for(let i=e.resultIndex;i<e.results.length;i++){
      const r=e.results[i];
      r.isFinal ? heardFinal += r[0].transcript + ' ' : heardInterim += r[0].transcript;
    }
    hint.textContent = (heardFinal + heardInterim).trim() || 'Listening…';
    // hands-free: a completed sentence ends the turn on its own
    if(latched && heardFinal.trim()) endTurn();
  };

  rec.onerror = e=>{
    if(e.error==='not-allowed' || e.error==='service-not-allowed'){
      listening=false; latched=false;
      warn.textContent='Microphone blocked. Allow mic access in the address bar, or just type.';
      setMode('idle');
    } else if(e.error==='no-speech'){
      hint.textContent='Didn\'t catch that';
    } // 'aborted' / 'network' fall through to onend, which restarts if still held
  };

  // Chrome ends recognition on its own after silence — restart while still held
  rec.onend = ()=>{
    recRunning=false;
    if(listening){ try{ rec.start(); }catch(e){} return; }
    const said = (heardFinal + heardInterim).trim();
    heardFinal=''; heardInterim='';
    micBtn.classList.remove('on');
    if(said) handle(said);
    else if(mode==='listening') setMode('idle');
  };
}

/* mic stream opens once and stays open — no re-permission lag between turns */
async function ensureMic(){
  if(micReady) return true;
  try{
    stream = await navigator.mediaDevices.getUserMedia({audio:true});
    actx = new (window.AudioContext||window.webkitAudioContext)();
    if(actx.state==='suspended') await actx.resume();
    analyser = actx.createAnalyser();
    analyser.fftSize=128; analyser.smoothingTimeConstant=0.72;
    actx.createMediaStreamSource(stream).connect(analyser);
    const data=new Uint8Array(analyser.frequencyBinCount);
    (function tick(){
      if(mode==='listening'){
        analyser.getByteFrequencyData(data);
        let sum=0; for(let i=0;i<data.length;i++) sum+=data[i];
        level = Math.min(1,(sum/data.length)/86);
        bins = Array.from(data.slice(0,64), v=>v/255);
      }
      requestAnimationFrame(tick);
    })();
    micReady=true; return true;
  }catch(err){
    warn.textContent='Microphone unavailable — typing still works.';
    return false;
  }
}

async function beginTurn(mode_){            // mode_: 'hold' | 'latch'
  if(!SR || listening) return;
  speechSynthesis.cancel();                 // barge-in: interrupt it mid-sentence
  latched = mode_==='latch';
  listening = true;
  heardFinal=''; heardInterim='';
  setMode('listening');
  micBtn.classList.add('on');
  hint.textContent = latched ? 'Listening — tap again to stop' : 'Listening — release to send';
  if(!await ensureMic()){ listening=false; latched=false; setMode('idle'); return; }
  if(!listening) return;                    // released during permission prompt
  try{ rec.start(); }catch(e){}             // already running is fine
}

function endTurn(){
  if(!listening) return;
  listening=false; latched=false; level=0;
  hint.textContent='';
  try{ rec.stop(); }catch(e){ rec.onend(); } // onend does the submitting
}

/* --- push-to-talk: hold the button, or hold space --- */
/* Tap vs hold is measured with the browser's own event timestamps, not clock
   reads inside the handler — the canvas loop can delay a handler by 200ms+
   and that would turn a tap into a "hold" and drop the turn on release. */
const TAP_MS = 300;
let pressedAt=0;
micBtn.addEventListener('pointerdown', e=>{
  e.preventDefault();
  if(!awake){ wakeUp(); return; }
  if(listening && latched){ pressedAt=0; endTurn(); return; }  // second tap ends hands-free
  pressedAt = e.timeStamp || performance.now();
  beginTurn('hold');
});
const release = e=>{
  if(!pressedAt) return;
  const held = ((e && e.timeStamp) || performance.now()) - pressedAt;
  pressedAt=0;
  if(held < TAP_MS && listening){                              // tap = hands-free latch
    latched=true; hint.textContent='Listening — tap again to stop';
  } else endTurn();                                            // hold = push-to-talk
};
micBtn.addEventListener('pointerup', release);
micBtn.addEventListener('pointercancel', release);
micBtn.addEventListener('pointerleave', e=>{ if(pressedAt) release(e); });
micBtn.addEventListener('click', e=>e.preventDefault());   // pointer events own this button

addEventListener('keydown', e=>{
  if(e.code!=='Space' || e.repeat || e.target.tagName==='INPUT' || e.target.tagName==='TEXTAREA') return;
  e.preventDefault();
  if(!awake){ wakeUp(); return; }
  beginTurn('hold');
});
addEventListener('keyup', e=>{
  if(e.code!=='Space' || e.target.tagName==='INPUT') return;
  e.preventDefault();
  endTurn();
});

/* =====================================================================
   5. THE BRAIN — matched against mock territory data
   ===================================================================== */

function handle(text){
  say('me', text);
  listening=false; latched=false; level=0;
  setMode('thinking');
  const hit = KB.find(e=>e.k.test(text));
  const delay = 520 + Math.random()*420;
  setTimeout(()=>{
    const ans = hit ? hit.a : FALLBACK;
    say('ai', ans, hit && hit.act);
    speak(ans);
  }, delay);
}

/* =====================================================================
   6. WAKE + INPUTS
   ===================================================================== */
function wakeUp(){
  if(awake) return; awake=true;
  setMode('thinking');
  say('sys','Session opened · Tuesday, Aug 18 · 6:02 AM');
  setTimeout(()=>{
    const greet = "Morning, Ray. Everything's synced. You're ahead of pace on accounts and cash — but you're two demos short for August, and Palmetto Ford has gone quiet. Eleven decisions are waiting. Ask me anything.";
    say('ai', greet, 'Open the queue');
    speak(greet);
  }, 900);
}
cvs.addEventListener('click', ()=>{
  if(!awake) return wakeUp();
  listening ? endTurn() : beginTurn('latch');   // the core itself is hands-free
});

ask.addEventListener('keydown', e=>{
  if(e.key!=='Enter' || !ask.value.trim()) return;
  if(!awake){ awake=true; say('sys','Session opened · Tuesday, Aug 18 · 6:02 AM'); }
  handle(ask.value.trim()); ask.value='';
});

const CHIPS = ['Give me the morning brief','How am I doing?','What should I do today?',
  'Who is my worst customer?','What is overdue?','Why is Palmetto Ford flagged?',
  'How is cash looking?','I feel behind'];
document.getElementById('chips').innerHTML = CHIPS.map(c=>`<button class="chip">${c}</button>`).join('');
document.getElementById('chips').addEventListener('click', e=>{
  const b=e.target.closest('.chip'); if(!b) return;
  if(!awake){ awake=true; say('sys','Session opened · Tuesday, Aug 18 · 6:02 AM'); }
  handle(b.textContent);
});

voicetog.onclick=()=>{
  voiceOn=!voiceOn;
  voicetog.textContent = voiceOn?'Voice on':'Voice off';
  voicetog.classList.toggle('off',!voiceOn);
  if(!voiceOn) speechSynthesis.cancel();
};

setMode('dormant');
