// Punjabi Everyday v1.1 — offline, no external AI or API calls.
(function installCompanion(){
  MODULES.push(...EXTRA_MODULES);
  CARDS.push(...EXTRA_CARDS);
  for(const c of CARDS)c.alt=ANSWER_VARIANTS[c.id]||[];
  const stages=[
    {title:"1 · Foundations",ids:["habit","vocab"],description:"Recall familiar vocabulary and subject agreement."},
    {title:"2 · Accurate everyday speech",ids:["past","possess"],description:"Completed actions, ownership and postpositions."},
    {title:"3 · Flexible conversation",ids:["continuous","future","needs","questions","ability"],description:"Ask, answer, request, plan and talk about now."},
    {title:"4 · Connected speech",ids:["connect","time","description"],description:"Tell stories, describe and compare."},
    {title:"5 · Richer conversation",ids:["conditions","social"],description:"Opinions, uncertainty, conditions and social fluency."}
  ];
  const byModule=id=>CARDS.filter(c=>c.module===id);
  const stat=id=>{const cs=byModule(id);return {total:cs.length,seen:cs.filter(c=>rec(c).seen).length,solid:cs.filter(c=>(rec(c).level||0)>=3).length,weak:cs.filter(c=>rec(c).seen&&(rec(c).level||0)<2).length}};
  const ready=id=>{const s=stat(id);return s.seen>=Math.ceil(s.total*.65)&&s.solid>=Math.ceil(s.total*.35)};
  const currentStage=()=>stages.findIndex(x=>x.ids.some(id=>!ready(id)));
  // User can study ahead manually. The automatic sequence starts at the learner's known foundations.
  function focusModule(){
    const index=currentStage(),stage=stages[index<0?stages.length-1:index];
    const allowed=index===0?["habit","past","possess","vocab"]:index===1?["past","possess","habit","vocab"]:stage.ids;
    const candidates=allowed.filter(id=>!ready(id));
    if(!candidates.length)return stage.ids[0];
    const last=state.lastFocus;
    return candidates.slice().sort((a,b)=>{
      const x=stat(a),y=stat(b);
      const rank=z=>z.seen===0?0:z.seen/z.total+z.solid/z.total;
      return rank(x)-rank(y)+(a===last?0.15:0)-(b===last?0.15:0);
    })[0];
  }
  function chooseDaily(count,id){
    const unique=[];const add=(list,n)=>{let k=0;for(const c of list){if(k>=n)break;if(!unique.includes(c)){unique.push(c);k++}}};
    const ranked=(a,b)=>(rec(a).level||0)-(rec(b).level||0)||(rec(a).due||0)-(rec(b).due||0);
    const reviews=CARDS.filter(c=>rec(c).seen&&due(c)).sort(ranked);
    const recallN=count===5?2:count===8?3:5;
    add(reviews,recallN);
    // When there is nothing due, use a small diagnostic from familiar foundations.
    const prior=CARDS.filter(c=>["habit","past","possess","vocab"].includes(c.module)&&c.module!==id).sort((a,b)=>Number(!rec(a).seen)-Number(!rec(b).seen)||ranked(a,b));
    add(prior,Math.max(0,recallN-unique.length));
    const split=unique.length;
    const focus=byModule(id);
    const fresh=focus.filter(c=>!rec(c).seen);
    const familiar=focus.filter(c=>rec(c).seen).sort(ranked);
    add(familiar.filter(due),Math.min(2,count-unique.length));
    add(fresh,count-unique.length);
    add(familiar,count-unique.length);
    add(reviews,count-unique.length);
    add(prior,count-unique.length);
    return {pool:unique.slice(0,count),split};
  }
  const oldStart=start,oldGrade=grade,oldReveal=reveal,oldProgress=progress,oldSettings=settings,oldGo=go,oldLearn=learn,oldTalk=talk;
  let flow=null;
  const put=(html)=>{$("app").innerHTML=html;window.scrollTo(0,0)};
  const numGoal=()=>state.goal===5?5:state.goal===10?8:12;
  go=function(p){flow=null;oldGo(p)};
  start=function(kind="daily",id="",count=12){
    if(kind!=="daily"){flow=null;oldStart(kind,id,count);return}
    stopAudio();
    id=focusModule();const chosen=chooseDaily(count,id);
    state.lastFocus=id;save();
    flow={phase:"recall",lessonShown:false,focus:id,split:chosen.split,comprehension:0,compResults:[],speaking:0,speakResults:[],selected:[],started:Date.now()};
    session={kind,pool:chosen.pool,i:0,revealed:false,grades:[],retry:new Set(),finished:false,id};
    page="practice";render();window.scrollTo(0,0);
  };
  function markHint(){if(session)session.hintUsed=true}
  window.markHint=markHint;
  window.showLesson=function(){flow.lessonShown=true;flow.phase="apply";render();window.scrollTo(0,0)};
  reveal=function(){
    const input=$("attempt")?.value||"";
    session.assessment=assess(session.pool[session.i],input);
    oldReveal();
  };
  grade=function(g){
    if(!session?.revealed)return;
    if(session.hintUsed&&g===2)g=1;
    if(session.assessment?.status==="match"&&!session.hintUsed&&g===2)state.autoMatches=(state.autoMatches||0)+1;
    session.hintUsed=false;session.assessment=null;session.attempt="";
    oldGrade(g);
  };
  const assessLabel={match:"Recognised correct",review:"Check this pattern",unknown:"Alternative or unrecognised answer",empty:"Self-check"};
  function lessonScreen(){
    const m=mod(flow.focus), examples=byModule(m.id).slice(0,2);
    return `<div class="eyebrow">Daily session · 2 of 5 · Learn</div><div class="card"><h2>${esc(m.title)}</h2><p>${esc(m.rule)}</p>${examples.map(c=>`<div class="answer"><small>${esc(c.en)}</small><div class="punjabi">${esc(c.rom)}</div><small lang="pa">${esc(c.gur)}</small><p>${esc(c.note)}</p></div>`).join("")}<button style="width:100%" onclick="showLesson()">Practise this pattern</button></div><button class="outline" onclick="go('home')">Finish later</button>`;
  }
  practice=function(){
    if(flow&&session.i>=flow.split&&!flow.lessonShown&&!session.finished)return lessonScreen();
    if(session.finished){
      let g=session.grades;
      return `<div class="card hero"><div class="eyebrow">${flow?"Daily session · 3 of 5 complete":"Review complete"}</div><h2>${flow?"Now use what you know":"Practice complete"}</h2><p>${g.filter(x=>x===2).length} independent · ${g.filter(x=>x===1).length} hesitant · ${g.filter(x=>x===0).length} needed correction</p><p class="muted">Missed items will return. ${flow?"Next: comprehension and speaking.":"Ratings are saved on this device."}</p><button onclick="${flow?"startComprehension()":"go('talk')"}">${flow?"Continue to comprehension":"Continue to conversation"}</button></div><button class="outline" onclick="go('home')">Back to Today</button>`;
    }
    let c=session.pool[session.i],m=mod(c.module),a=session.assessment;
    const phase=flow?(session.i<flow.split?"1 of 5 · Recall":"3 of 5 · Apply"):"Focused practice";
    return `<div class="row"><small>${phase} · ${session.i+1}/${session.pool.length}</small><button class="outline compact" onclick="go('home')">Exit</button></div><progress value="${session.i}" max="${session.pool.length}"></progress><div class="card"><span class="tag">${esc(m.title)}</span><div class="eyebrow" style="margin-top:14px">Say in Punjabi</div><div class="prompt">${esc(c.en)}</div>${session.revealed?`<div class="answer"><strong>${esc(assessLabel[a?.status||"empty"])}</strong><p>${esc(a?.message||"Compare your answer with this model.")}</p><div class="punjabi"><strong>${esc(c.rom)}</strong></div><div class="punjabi" lang="pa">${esc(c.gur)}</div><p>${esc(c.note)}</p><div class="row"><button class="secondary" onclick="speak(session.pool[session.i].gur)">🔊 Listen</button><button class="outline" onclick="speak(session.pool[session.i].gur,true)">Slow</button></div></div>${session.attempt?`<p><small>Your attempt: ${esc(session.attempt)}</small></p>`:""}${a?.status==="match"&&!session.hintUsed?`<button style="width:100%" onclick="grade(2)">Correct · continue</button><p class="muted">If you hesitated or needed help, use the rating below.</p>`:"<p><strong>How did you do before revealing?</strong></p>"}<div class="row grade"><button onclick="grade(0)">Missed</button><button onclick="grade(1)">Hesitant</button>${a?.status==="match"&&!session.hintUsed?"":'<button onclick="grade(2)">Independent</button>'}</div>`:`<p class="muted">Say it aloud, then type to get automatic feedback. Or skip typing for voice-only self-check.</p><textarea id="attempt" placeholder="Your Punjabi answer (Roman or Gurmukhi)" autocomplete="off" autocapitalize="none" spellcheck="false"></textarea><button style="width:100%;margin-top:8px" onclick="reveal()">Check / reveal answer</button><details ontoggle="if(this.open)markHint()"><summary>Need a hint?</summary><p>${esc(m.rule)}</p></details>`}</div><small>Recognised variants are checked automatically. Unrecognised answers may still be correct. This does not assess pronunciation.</small>`;
  };
  const comprehensions=[
    ["Tu ajj kinne vaje uthya si?","ਤੂੰ ਅੱਜ ਕਿੰਨੇ ਵਜੇ ਉੱਠਿਆ ਸੀ?","What time did you wake up today?","When will you go home?","What did you eat?"],
    ["Tenu bhukh laggi aa?","ਤੈਨੂੰ ਭੁੱਖ ਲੱਗੀ ਆ?","Are you hungry?","Are you tired?","Do you like this?"],
    ["Tu kihde naal ja reha aa?","ਤੂੰ ਕਿਹਦੇ ਨਾਲ ਜਾ ਰਿਹਾ ਆਂ?","Who are you going with?","Where are you going?","Who came yesterday?"],
    ["Oh kal kithe gayi si?","ਉਹ ਕੱਲ੍ਹ ਕਿੱਥੇ ਗਈ ਸੀ?","Where did she go yesterday?","Where is he going tomorrow?","When did she arrive?"],
    ["Tusi kinne vaje pahunchoge?","ਤੁਸੀਂ ਕਿੰਨੇ ਵਜੇ ਪਹੁੰਚੋਗੇ?","What time will you arrive?","How much did it cost?","How did you get here?"],
    ["Mainu lagda aa tu sahi kehndi aa.","ਮੈਨੂੰ ਲੱਗਦਾ ਆ ਤੂੰ ਸਹੀ ਕਹਿੰਦੀ ਆਂ।","I think you are right.","I don't know what you said.","I think you are tired."],
    ["Je tu vehli aa, mainu phone kari.","ਜੇ ਤੂੰ ਵਿਹਲੀ ਆਂ, ਮੈਨੂੰ ਫ਼ੋਨ ਕਰੀਂ।","If you are free, call me.","Call me before you leave.","I'll phone you tomorrow."],
    ["Tere kol kinna samaa aa?","ਤੇਰੇ ਕੋਲ ਕਿੰਨਾ ਸਮਾਂ ਆ?","How much time do you have?","What time is it?","Do you have money?"],
    ["Tu ajj savere ki khaadha si?","ਤੂੰ ਅੱਜ ਸਵੇਰੇ ਕੀ ਖਾਧਾ ਸੀ?","What did you eat this morning?","What are you eating now?","What will you eat tonight?"],
    ["Main kal apne dostan naal gaya si.","ਮੈਂ ਕੱਲ੍ਹ ਆਪਣੇ ਦੋਸਤਾਂ ਨਾਲ ਗਿਆ ਸੀ।","I went with my friends yesterday.","I will go with my brother tomorrow.","My friends came here yesterday."],
    ["Tusi thoda hauli bol sakde o?","ਤੁਸੀਂ ਥੋੜ੍ਹਾ ਹੌਲੀ ਬੋਲ ਸਕਦੇ ਓ?","Can you speak more slowly?","Can you say it in English?","Can you hear me?"],
    ["Oh har shaam kahani dassdi aa.","ਉਹ ਹਰ ਸ਼ਾਮ ਕਹਾਣੀ ਦੱਸਦੀ ਆ।","She tells a story every evening.","She reads a story every morning.","He told a story yesterday."]
  ];
  const shuffle=a=>a.map(v=>({v,k:Math.random()})).sort((a,b)=>a.k-b.k).map(x=>x.v);
  const speakBank=[
    ["Ajj tera din kiddan langheya?","ਅੱਜ ਤੇਰਾ ਦਿਨ ਕਿੱਦਾਂ ਲੰਘਿਆ?","How did your day go?","Describe one thing that happened. Use a completed verb."],
    ["Tu kal kihde naal si?","ਤੂੰ ਕੱਲ੍ਹ ਕਿਹਦੇ ਨਾਲ ਸੀ?","Who were you with yesterday?","Try an apne/apni + naal phrase."],
    ["Tu hun ki kar reha aa?","ਤੂੰ ਹੁਣ ਕੀ ਕਰ ਰਿਹਾ ਆਂ?","What are you doing now?","Use a root + reha."],
    ["Ajj shaam tera ki plan aa?","ਅੱਜ ਸ਼ਾਮ ਤੇਰਾ ਕੀ ਪਲਾਨ ਆ?","What is your plan this evening?","Use a future or intention form."],
    ["Tenu ki khaana pasand aa te kyun?","ਤੈਨੂੰ ਕੀ ਖਾਣਾ ਪਸੰਦ ਆ ਤੇ ਕਿਉਂ?","What do you like eating and why?","Give a reason with kyunki."],
    ["Tera dost har roz ki karda aa?","ਤੇਰਾ ਦੋਸਤ ਹਰ ਰੋਜ਼ ਕੀ ਕਰਦਾ ਆ?","What does your friend do every day?","Use habitual agreement."],
    ["Tu agle hafte ki karega?","ਤੂੰ ਅਗਲੇ ਹਫ਼ਤੇ ਕੀ ਕਰੇਂਗਾ?","What will you do next week?","Use two connected future actions."],
    ["Je ajj meenh piya, tu ki karega?","ਜੇ ਅੱਜ ਮੀਂਹ ਪਿਆ, ਤੂੰ ਕੀ ਕਰੇਂਗਾ?","If it rains today, what will you do?","Try a condition and consequence."],
    ["Tenu kehri thaan pasand aa te kyun?","ਤੈਨੂੰ ਕਿਹੜੀ ਥਾਂ ਪਸੰਦ ਆ ਤੇ ਕਿਉਂ?","Which place do you like and why?","Give an opinion and reason."],
    ["Kal tu ki khaadha te kithe gaya si?","ਕੱਲ੍ਹ ਤੂੰ ਕੀ ਖਾਧਾ ਤੇ ਕਿੱਥੇ ਗਿਆ ਸੀ?","What did you eat and where did you go yesterday?","Switch object and subject agreement."],
    ["Tusi ghar ch Punjabi kinne vaar bolde o?","ਤੁਸੀਂ ਘਰ ਚ ਪੰਜਾਬੀ ਕਿੰਨੇ ਵਾਰ ਬੋਲਦੇ ਓ?","How often do you speak Punjabi at home?","Answer naturally, then add detail."],
    ["Tenu ajj kis cheez di lorh aa?","ਤੈਨੂੰ ਅੱਜ ਕਿਸ ਚੀਜ਼ ਦੀ ਲੋੜ ਆ?","What do you need today?","Use a need or request."]
  ];
  function drawFlow(){if(!flow)return;page="practice";$("nav").innerHTML=nav();if(flow.phase==="comprehension")put(comprehensionScreen());else if(flow.phase==="speaking")put(speakingScreen());else if(flow.phase==="summary")put(summaryScreen());}
  window.startComprehension=function(){
    flow.phase="comprehension";
    const n=state.goal===5?1:state.goal===10?2:3;
    flow.compItems=shuffle(comprehensions).slice(0,n).map(c=>({c,options:shuffle(c.slice(2))}));
    flow.cAnswer=null;flow.cText=false;drawFlow();
  };
  function comprehensionScreen(){
    const item=flow.compItems[flow.comprehension],c=item.c;
    return `<div class="eyebrow">Daily session · 4 of 5 · Comprehension</div><h2>Understand Punjabi</h2><p class="muted">${flow.comprehension+1} of ${flow.compItems.length} · ${voice()?"Listen first, then choose the meaning.":"No Punjabi voice detected. Read the prompt instead; this is reading, not listening practice."}</p><div class="card"><button class="secondary" style="width:100%" onclick="playComp()">🔊 Play Punjabi</button>${flow.cText||!voice()?`<div class="prompt">${esc(c[0])}</div>`:'<button class="outline" style="width:100%;margin-top:8px" onclick="showCompText()">Show text</button>'}<p>What does it mean?</p>${item.options.map((v,i)=>`<button class="module" onclick="checkComp(${i})" ${flow.cAnswer!==null?"disabled":""}>${esc(v)}</button>`).join("")}${flow.cAnswer!==null?`<div class="answer"><strong>${flow.cAnswer===c[2]?"Correct":"Correct meaning:"}</strong><p>${esc(c[2])}</p><div>${esc(c[0])}</div></div><button style="width:100%" onclick="nextComp()">Continue</button>`:""}</div><button class="outline" onclick="go('home')">Exit</button>`;
  }
  window.playComp=function(){speak(flow.compItems[flow.comprehension].c[1])};
  window.showCompText=function(){flow.cText=true;drawFlow()};
  window.checkComp=function(i){if(flow.cAnswer!==null)return;const item=flow.compItems[flow.comprehension];flow.cAnswer=item.options[i];flow.compResults.push({correct:flow.cAnswer===item.c[2],text:flow.cText||!voice()});drawFlow()};
  window.nextComp=function(){if(flow.cAnswer===null)return;flow.comprehension++;flow.cAnswer=null;flow.cText=false;if(flow.comprehension>=flow.compItems.length){flow.phase="speaking";const n=state.goal===5?1:state.goal===10?2:3;flow.speakItems=shuffle(speakBank).slice(0,n);flow.sShown=false;}drawFlow()};
  function speakingScreen(){
    const c=flow.speakItems[flow.speaking];
    return `<div class="eyebrow">Daily session · 5 of 5 · Speak</div><h2>Answer naturally</h2><p class="muted">${flow.speaking+1} of ${flow.speakItems.length} · use your own details</p><div class="card"><div class="prompt">${esc(c[0])}</div><button class="secondary" onclick="playDailySpeak()">🔊 Listen</button><details><summary>English meaning</summary><p>${esc(c[2])}</p></details><p>Say a full answer aloud. Aim for two connected sentences if possible.</p>${recUI()}${flow.sShown?`<div class="answer"><strong>Check your own response</strong><p>${esc(c[3])}</p><p class="muted">Open-ended speaking is not automatically marked. Use ChatGPT for personalised corrections.</p></div><div class="row grade"><button onclick="rateSpeak(0)">Needed help</button><button onclick="rateSpeak(1)">Hesitant</button><button onclick="rateSpeak(2)">Independent</button></div>`:'<button style="width:100%;margin-top:12px" onclick="showSpeakCheck()">I have answered</button>'}</div>`;
  }
  window.playDailySpeak=function(){speak(flow.speakItems[flow.speaking][1])};
  window.showSpeakCheck=function(){if(recorder&&recorder.state==="recording"){alert("Stop your recording before continuing.");return}flow.sShown=true;const el=$("recordPlayback");const oldSrc=el?.src;const wasHidden=el?.hidden;drawFlow();if(oldSrc&&!wasHidden&&$("recordPlayback")){$("recordPlayback").src=oldSrc;$("recordPlayback").hidden=false}};
  window.rateSpeak=function(g){if(!flow.sShown)return;flow.speakResults.push(g);log("turns");stopAudio();flow.speaking++;flow.sShown=false;if(flow.speaking>=flow.speakItems.length){flow.phase="summary";state.guidedSessions=(state.guidedSessions||0)+1;state.lastDaily={date:dateKey(),focus:flow.focus,grades:session.grades,comprehension:flow.compResults,speaking:flow.speakResults,missed:session.pool.slice(0,session.grades.length).filter((c,i)=>session.grades[i]!==2).map(c=>`${c.en} → ${c.rom}`)};save()}drawFlow()};
  function summaryScreen(){
    const a=flow.compResults,g=session.grades;
    return `<div class="card hero"><div class="eyebrow">Daily session complete</div><h2>Vadhiya!</h2><p>Today's focus: ${esc(mod(flow.focus).title)}</p><p>${g.filter(x=>x===2).length} independently recalled · ${a.filter(x=>x.correct).length}/${a.length} comprehension correct · ${flow.speakResults.length} speaking turns</p><p class="muted">Your review schedule is updated. Speaking ratings are self-assessed.</p><button onclick="copySessionReport()">Copy recap for ChatGPT</button></div><button class="outline" onclick="go('home')">Finish for today</button>`;
  }
  window.copySessionReport=async function(){
    const d=state.lastDaily;if(!d)return;const missed=d.missed||[];
    const txt=`Punjabi Everyday practice (${d.date}): ${mod(d.focus).title}. ${d.grades.filter(x=>x===2).length} independent recall answers. ${d.comprehension.filter(x=>x.correct).length}/${d.comprehension.length} comprehension. ${d.speaking.length} speaking turns (self-rated). Review these: ${missed.join("; ")||"none"}. Please use this in our next conversational Punjabi session.`;
    try{await navigator.clipboard.writeText(txt);alert("Recap copied. Paste it in your Punjabi tutor chat.")}catch{window.prompt("Copy recap:",txt)}
  };
  home=function(){
    const d=state.days[dateKey()]||{cards:0,turns:0},idx=currentStage(),id=focusModule(),st=stages[idx<0?stages.length-1:idx];
    return `<div class="eyebrow">Your guided learning path · v1.1</div><h2>Ready to speak?</h2><div class="card hero"><div class="eyebrow">Today's guided session</div><h2>${state.goal} minutes of Punjabi</h2><p>${esc(mod(id).title)}</p><p class="muted">Recall → Learn → Apply → Understand → Speak</p><button onclick="start('daily','',${numGoal()})">Start daily session</button><p class="muted" style="font-size:13px;margin-bottom:0">One guided sequence. Review old knowledge before applying a new pattern.</p></div><div class="grid"><div class="stat"><small>Reviews due</small><strong>${activeDue()}</strong></div><div class="stat"><small>Practice streak</small><strong>${streak()} ${streak()===1?"day":"days"}</strong></div><div class="stat"><small>Today · recall items</small><strong>${d.cards||0}</strong></div><div class="stat"><small>Today · speaking turns</small><strong>${d.turns||0}</strong></div></div><div class="card"><h3>${esc(st.title)}</h3><p>${esc(st.description)}</p><button class="secondary" onclick="go('learn')">View learning pathway</button></div><div class="card"><h3>Targeted practice</h3><div class="row"><button class="secondary" onclick="start('review')" ${activeDue()?"":"disabled"}>Due reviews</button><button class="outline" onclick="go('talk')">Speak now</button></div><p class="muted">Use ChatGPT for unrestricted conversations and feedback. The app builds recall and comprehension alongside it.</p>${state.lastDaily?`<button class="outline" style="width:100%" onclick="copySessionReport()">Copy latest lesson recap</button>`:""}</div>`;
  };
  learn=function(){
    return `<h2>Your learning pathway</h2><p class="muted">${CARDS.length} original exercises · ${MODULES.length} skills. Daily sessions guide the order; you can explore any topic. Ready-for-next-stage is a recall threshold, not proof of fluency.</p>${stages.map((st,i)=>`<div class="card"><div class="eyebrow">${i===currentStage()?"Current focus":st.ids.every(ready)?"Recall threshold met":"Study pathway"}</div><h3>${esc(st.title)}</h3><p class="muted">${esc(st.description)}</p>${st.ids.map(id=>{const m=mod(id),s=stat(id);return `<div class="listline"><strong>${esc(m.title)}</strong><p><small>${s.seen}/${s.total} practised · ${s.solid}/${s.total} repeated independent recall</small></p><div class="meter"><i style="width:${100*s.solid/s.total}%"></i></div><details><summary>Learn the rule</summary><p>${esc(m.rule)}</p></details><button class="secondary" onclick="start('module','${id}')">Practise skill</button></div>`}).join("")}</div>`).join("")}<div class="card"><h3>6 · Extended conversation</h3><p>Work towards 2, 5, 10 and 15 minutes of genuine conversation with a speaker or ChatGPT. Use Progress to record demonstrated milestones.</p><button class="outline" onclick="go('talk')">Speaking practice</button></div>`;
  };
  progress=function(){return oldProgress().replace('<h2>Your progress</h2>',`<h2>Your progress</h2><div class="card"><h3>Guided training</h3><p>${state.guidedSessions||0} complete daily sessions · ${state.autoMatches||0} recognised typed answers</p><p class="muted">Recall levels include self-ratings. Open-ended speaking is not assessed by the app.</p></div>`)};
  settings=function(){return oldSettings().replace("Version 1.0","Version 1.1").replace("Approximate target; speak at your own pace.","Approximate target; 5, 10 or 20 minutes. The guided session adjusts the number of prompts.")};
  // Preserve navigation during non-practice views and prevent completed flow from overriding tabs.
  render();
})();
