// ── NAVIGATION ──
function goDetail(stageId){activeStageId=stageId;document.getElementById('pageDash').classList.add('page-hidden-left');document.getElementById('pageDetail').classList.remove('page-hidden-right');document.getElementById('pagePos').classList.add('page-hidden-right');renderDetail();}
function goPos(posId){activePosId=posId;document.getElementById('pageDetail').classList.add('page-hidden-left');document.getElementById('pagePos').classList.remove('page-hidden-right');renderPos();}
function goBack(){
  const pp=document.getElementById('pagePos');
  if(!pp.classList.contains('page-hidden-right')){
    pp.classList.add('page-hidden-right');
    document.getElementById('pageDetail').classList.remove('page-hidden-left');
    renderDetail();
  } else {
    document.getElementById('pageDetail').classList.add('page-hidden-right');
    document.getElementById('pageDash').classList.remove('page-hidden-left');
    // Только обновляем данные под карточкой — не пересоздаём карусель
    renderDashBottom();
  }
}
// ── DASH ──
function renderDash(){
  setTimeout(initCarouselDots,100);
  if(db.objects.length===0){
    const hr=new Date().getHours();
    const greet=lang==='ru'?(hr<12?'Доброе утро':hr<17?'Добрый день':'Добрый вечер'):lang==='az'?(hr<12?'Sabahınız xeyir':hr<17?'Günortanız xeyir':'Axşamınız xeyir'):(hr<12?'Good morning':hr<17?'Good afternoon':'Good evening');
    document.getElementById('dashContent').innerHTML=`
      <div class="dash-greeting"><div class="dash-greeting-title">${greet} 👋</div></div>
      <div class="proj-stack" id="projStack" style="min-height:180px">
        <div onclick="addObjectPrompt()" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:var(--bg2);border:2px dashed rgba(201,170,124,.3);border-radius:22px;cursor:pointer;padding:32px;transition:border-color .2s" onmouseover="this.style.borderColor='rgba(201,170,124,.6)'" onmouseout="this.style.borderColor='rgba(201,170,124,.3)'">
          <div style="width:52px;height:52px;border-radius:16px;background:rgba(201,170,124,.1);display:flex;align-items:center;justify-content:center;font-size:24px;color:var(--gold)"><i class="ph ph-plus"></i></div>
          <div style="font-family:'Unbounded',sans-serif;font-size:14px;font-weight:700;color:var(--gold)">${lang==='ru'?'Новый проект':lang==='az'?'Yeni layihə':'New project'}</div>
          <div style="font-size:12px;color:var(--text3);text-align:center">${lang==='ru'?'Нажмите чтобы добавить первый объект':lang==='az'?'İlk obyekti əlavə etmək üçün basın':'Tap to add your first project'}</div>
        </div>
      </div>`;
    return;
  }
  // ── Stats across all objects ──
  const allStages=db.objects.flatMap(o=>o.stages||[]);
  const allPos=allStages.flatMap(s=>s.positions||[]);
  const tb=db.objects.reduce((a,o)=>a+(o.totalBudget||0),0);
  const tf=allPos.reduce((a,p)=>a+posFact(p),0);
  const avgCpl=allStages.length>0?Math.round(allStages.reduce((a,s)=>{const sm=stageSmeta(s),fc=stageFact(s);return a+(sm>0?Math.min(fc/sm*100,100):0);},0)/allStages.length):0;
  const totalOvd=allStages.reduce((a,s)=>a+stageOverdueCount(s),0);
  const totalDebt=allStages.reduce((a,s)=>a+stageDebt(s),0);
  const isOver=tf>tb&&tb>0;
  const rem=tb-tf;
  // ── Header ──
  const isIOS=/iphone|ipad|ipod/i.test(navigator.userAgent)&&!window.MSStream;
  const isStandalone=window.matchMedia('(display-mode:standalone)').matches||navigator.standalone;
  const hr=new Date().getHours();
  const greet=lang==='ru'?(hr<12?'Доброе утро':hr<17?'Добрый день':'Добрый вечер'):lang==='az'?(hr<12?'Sabahınız xeyir':hr<17?'Günortanız xeyir':'Axşamınız xeyir'):(hr<12?'Good morning':hr<17?'Good afternoon':'Good evening');
  const st=stages();
  document.getElementById('dashContent').innerHTML=`
    ${(!isStandalone&&isIOS)?`<div class="budget-banner" style="background:rgba(255,255,255,.03);border-color:var(--border);padding:12px 14px;margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><div style="font-size:24px;color:var(--gold)"><i class="ph ph-device-mobile"></i></div><div><div style="font-size:13px;font-weight:600;margin-bottom:2px">${t('install')}</div><div style="font-size:11px;color:var(--text3)">${t('installHint')}</div></div></div></div>`:''}
    ${(!isStandalone&&!isIOS&&window._installPrompt)?`<div class="budget-banner" style="background:rgba(255,255,255,.03);border-color:var(--border);padding:12px 14px;margin-bottom:12px"><div style="display:flex;align-items:center;gap:10px"><div style="flex:1"><div style="font-size:13px;font-weight:600">${t('install')}</div></div><button class="btn btn-sm" style="background:rgba(201,170,124,.2);color:#C9AA7C;border:1px solid rgba(201,170,124,.3)" onclick="installApp()">${t('installBtn')}</button></div></div>`:''}
    <div class="proj-stack" id="projStack">
    ${db.objects.map((o,i)=>{
      const oSt=o.stages||[];
      const oFact=oSt.reduce((a,s)=>(s.positions||[]).reduce((b,p)=>b+posFact(p),a),0);
      const oSmeta=oSt.reduce((a,s)=>(s.positions||[]).reduce((b,p)=>b+posSmeta(p),a),0);
      // Прогресс по общему бюджету (если задан) — честнее чем по смете незавершённых этапов
      const oDenom=o.totalBudget>0?o.totalBudget:oSmeta;
      const oPct=oDenom>0?Math.min(oFact/oDenom*100,100):0;
      const oOvd=oSt.reduce((a,s)=>a+stageOverdueCount(s),0);
      const oDebt=oSt.reduce((a,s)=>a+stageDebt(s),0);
      const ringCol=oPct>=80?'var(--green)':'var(--gold)';
      const doneStages=oSt.filter(s=>s.status==='done').length;
      const budgetLeft=o.totalBudget>0?o.totalBudget-oFact:null;
      const isOverBudget=budgetLeft!==null&&budgetLeft<0;
      return`<div class="proj-stack-card" data-idx="${i}" data-obj-id="${o.id}">
        <div class="proj-carousel-top">
          <div class="proj-carousel-icon">${o.icon}</div>
          <div style="flex:1;min-width:0;padding:0 14px">
            <div class="proj-carousel-name">${tName(o)||o.name}</div>
            <div class="proj-carousel-sub">${oSt.length} ${lang==='ru'?'эт.':lang==='az'?'mərhələ':'stages'} · ${doneStages} ${lang==='ru'?'готово':lang==='az'?'hazır':'done'}</div>
            ${oOvd>0?`<div style="font-size:12px;color:var(--red);margin-top:5px;font-weight:600"><i class="ph ph-warning"></i> ${oOvd} ${lang==='ru'?'просрочено':lang==='az'?'gecikmiş':'overdue'}</div>`:''}
          </div>
        </div>
        <div style="margin:14px 0 8px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <div style="font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:.6px">${lang==='ru'?'Выполнение':'Progress'}</div>
            <div style="font-family:'DM Mono',monospace;font-size:12px;font-weight:700;color:${ringCol}">${Math.round(oPct)}%</div>
          </div>
          <div class="expense-bar-track" style="height:8px;border-radius:4px">
            <div class="expense-bar-fill" style="width:${Math.min(oPct,100)}%;background:${ringCol};border-radius:4px"></div>
          </div>
        </div>
        <div class="proj-carousel-stats">
          <div class="proj-carousel-stat">
            <div class="proj-carousel-stat-val" style="color:var(--green)">${fmtShort(oFact)}</div>
            <div class="proj-carousel-stat-lbl">${l3('Потрачено','Xərcləndi','Spent')}</div>
          </div>
          <div style="width:1px;background:var(--border)"></div>
          <div class="proj-carousel-stat">
            <div class="proj-carousel-stat-val" style="color:${o.totalBudget>0?'var(--text)':'var(--text3)'}">${o.totalBudget>0?fmtShort(o.totalBudget):'—'}</div>
            <div class="proj-carousel-stat-lbl">${lang==='ru'?'Бюджет':'Budget'}</div>
          </div>
          <div style="width:1px;background:var(--border)"></div>
          <div class="proj-carousel-stat">
            ${oDebt>0
              ?`<div class="proj-carousel-stat-val" style="color:var(--red)">${fmtShort(oDebt)}</div><div class="proj-carousel-stat-lbl" style="color:var(--red)">${l3('К выплате','Ödəniləcək','To pay')}</div>`
              :`<div class="proj-carousel-stat-val" style="color:${isOverBudget?'var(--red)':'var(--text)'}">${budgetLeft!==null?fmtShort(Math.abs(budgetLeft)):'—'}</div><div class="proj-carousel-stat-lbl" style="color:${isOverBudget?'var(--red)':'var(--text3)'}">${isOverBudget?(lang==='ru'?'Перерасход':'Over'):(l3('Остаток','Qalıq','Left'))}</div>`
            }
          </div>
        </div>
      </div>`;
    }).join('')}
    </div>
    <div class="proj-dots" id="projDots" style="display:none"></div>
    <div id="dashBottom"></div>`;
  renderDashBottom();
}
function getWeeklyData(obj,weekOffset){
  weekOffset=weekOffset||0;
  const allWorks=(obj?[obj]:db.objects).flatMap(o=>(o.stages||[]).flatMap(s=>(s.positions||[]).flatMap(p=>p.works||[])));
  const today=new Date();
  const dow=today.getDay();
  const todayIdx=weekOffset===0?(dow===0?6:dow-1):-1; // -1 если не текущая неделя
  // Начало нужной недели (понедельник 00:00:00)
  const monday=new Date(today);
  monday.setDate(today.getDate()-(dow===0?6:dow-1)+weekOffset*7);
  monday.setHours(0,0,0,0);
  // Все материалы с датой добавления
  const allMats=(obj?[obj]:db.objects).flatMap(o=>(o.stages||[]).flatMap(s=>(s.positions||[]).flatMap(p=>p.mats||[])));
  const hasHistory=allWorks.some(w=>(w.paymentHistory||[]).length>0)||allMats.some(m=>m.addedAt);
  let dayAmounts=[0,0,0,0,0,0,0];
  if(hasHistory){
    // Выплаты по работам
    allWorks.forEach(w=>{
      (w.paymentHistory||[]).forEach(p=>{
        const d=new Date(p.ts);d.setHours(0,0,0,0);
        const diff=Math.round((d-monday)/(1000*60*60*24));
        if(diff>=0&&diff<=6)dayAmounts[diff]+=p.amount;
      });
    });
    // Материалы по дате добавления (только если есть addedAt)
    allMats.forEach(m=>{
      if(!m.addedAt)return;
      const cost=(m.qty||0)*(m.price||0);if(!cost)return;
      const d=new Date(m.addedAt);d.setHours(0,0,0,0);
      const diff=Math.round((d-monday)/(1000*60*60*24));
      if(diff>=0&&diff<=6)dayAmounts[diff]+=cost;
    });
  }else{
    // Нет timestamps — показываем всё в сегодняшнем баре
    const totalPaid=allWorks.reduce((a,w)=>a+(w.paid||0),0);
    const totalMats=allMats.reduce((a,m)=>a+(m.qty||0)*(m.price||0),0);
    dayAmounts[todayIdx]=totalPaid+totalMats;
  }
  const days=dayAmounts.map((amount,i)=>({
    label:['Пн','Вт','Ср','Чт','Пт','Сб','Вс'][i],
    amount,
    isToday:i===todayIdx,
    isFuture:weekOffset===0&&i>todayIdx // будущее только для текущей недели
  }));
  const sunday=new Date(monday);sunday.setDate(monday.getDate()+6);
  const fmtD=d=>d.toLocaleDateString('ru-RU',{day:'numeric',month:'short'});
  const weekLabel=fmtD(monday)+' – '+fmtD(sunday);
  const weekTotal=days.filter(d=>!d.isFuture).reduce((a,d)=>a+d.amount,0);
  return{days,weekTotal,hasHistory,monday,weekLabel};
}
function getSpendBreakdown(obj){
  const objects=obj?[obj]:db.objects;
  const allPos=objects.flatMap(o=>(o.stages||[]).flatMap(s=>s.positions||[]));
  const laborPaid=allPos.flatMap(p=>p.works||[]).reduce((a,w)=>a+(w.paid||0),0);
  const matsCost=allPos.flatMap(p=>p.mats||[]).reduce((a,m)=>a+(m.qty||0)*(m.price||0),0);
  const total=laborPaid+matsCost;
  const ctMap=new Map();
  allPos.flatMap(p=>p.works||[]).forEach(w=>{
    if(!w.contractor||!w.paid)return;
    ctMap.set(w.contractor,(ctMap.get(w.contractor)||0)+w.paid);
  });
  const topCt=Array.from(ctMap.entries()).sort((a,b)=>b[1]-a[1]).slice(0,5);
  return{laborPaid,matsCost,total,topCt};
}
function getYearlyData(obj,yearOffset){
  yearOffset=yearOffset||0;
  const allWorks=(obj?[obj]:db.objects).flatMap(o=>(o.stages||[]).flatMap(s=>(s.positions||[]).flatMap(p=>p.works||[])));
  const allMats=(obj?[obj]:db.objects).flatMap(o=>(o.stages||[]).flatMap(s=>(s.positions||[]).flatMap(p=>p.mats||[])));
  const year=new Date().getFullYear()+yearOffset;
  const monthAmounts=Array(12).fill(0);
  const todayMonth=new Date().getMonth();
  const hasHistory=allWorks.some(w=>(w.paymentHistory||[]).length>0)||allMats.some(m=>m.addedAt);
  if(hasHistory){
    allWorks.forEach(w=>{
      (w.paymentHistory||[]).forEach(p=>{
        const d=new Date(p.ts);
        if(d.getFullYear()===year)monthAmounts[d.getMonth()]+=p.amount;
      });
    });
    allMats.forEach(m=>{
      if(!m.addedAt)return;
      const d=new Date(m.addedAt);
      if(d.getFullYear()===year)monthAmounts[d.getMonth()]+=(m.qty||0)*(m.price||0);
    });
  }else{
    // Fallback: нет timestamp — кладём всё в текущий месяц
    const totalPaid=allWorks.reduce((a,w)=>a+(w.paid||0),0);
    const totalMats=allMats.reduce((a,m)=>a+(m.qty||0)*(m.price||0),0);
    monthAmounts[todayMonth]=totalPaid+totalMats;
  }
  const MONTHS=['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'];
  const isPastYear=yearOffset<0;
  const months=monthAmounts.map((amount,i)=>({label:MONTHS[i],amount:Math.round(amount),isNow:i===todayMonth&&!isPastYear,isFuture:!isPastYear&&i>todayMonth}));
  const yearTotal=months.filter(m=>!m.isFuture).reduce((a,m)=>a+m.amount,0);
  return{months,yearTotal,year,hasHistory};
}
function monthDetailHTML(monthIdx,obj){
  // Собираем работы с контекстом этапа
  const allWorksCtx=(obj?[obj]:db.objects).flatMap(o=>(o.stages||[]).flatMap(s=>(s.positions||[]).flatMap(p=>(p.works||[]).map(w=>({...w,stageName:tName(s)||s.name,posName:p.name})))));
  const allMats=(obj?[obj]:db.objects).flatMap(o=>(o.stages||[]).flatMap(s=>(s.positions||[]).flatMap(p=>(p.mats||[]).map(m=>({...m,stageName:tName(s)||s.name})))));
  const year=new Date().getFullYear();
  const MONTHS_FULL=['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
  const works=[],mats=[];
  allWorksCtx.forEach(w=>{
    (w.paymentHistory||[]).forEach(p=>{
      const d=new Date(p.ts);
      if(d.getFullYear()===year&&d.getMonth()===monthIdx)
        works.push({name:w.name,contractor:w.contractor||'',stageName:w.stageName,dayAmt:p.amount,ts:p.ts});
    });
  });
  const hasHistoryYear=allWorksCtx.some(w=>(w.paymentHistory||[]).length>0)||allMats.some(m=>m.addedAt);
  allMats.forEach(m=>{
    if(!m.addedAt){
      if(!hasHistoryYear&&monthIdx===new Date().getMonth())
        mats.push({...m,dayAmt:Math.round((m.qty||0)*(m.price||0))});
      return;
    }
    const d=new Date(m.addedAt);
    if(d.getFullYear()===year&&d.getMonth()===monthIdx)
      mats.push({...m,dayAmt:Math.round((m.qty||0)*(m.price||0))});
  });
  if(!hasHistoryYear&&monthIdx===new Date().getMonth()){
    allWorksCtx.forEach(w=>{if(w.paid>0)works.push({name:w.name,contractor:w.contractor||'',stageName:w.stageName,dayAmt:w.paid,ts:Date.now()});});
  }
  const dTotal=[...works,...mats].reduce((a,x)=>a+x.dayAmt,0);
  if(dTotal===0)return`<div id="dayDetail" style="background:var(--bg2);border:1px solid var(--border);border-radius:18px;padding:20px;margin-top:16px;margin-bottom:32px;text-align:center;color:var(--text3);font-size:13px;animation:spendFadeIn .2s ease">${l3('Нет данных за этот месяц','Bu ay məlumat yoxdur','No data for this month')}</div>`;
  let rowIdx=0;
  const row=(inner)=>{const d=rowIdx*50;rowIdx++;return`<div style="animation:spendRowIn .3s ease ${d}ms both">${inner}</div>`;};
  return`<div id="dayDetail" style="background:var(--bg2);border:1px solid var(--border);border-radius:18px;overflow:hidden;margin-top:16px;margin-bottom:32px;animation:spendFadeIn .2s ease">
    <div style="padding:14px 16px 12px;border-bottom:1px solid var(--border)">
      <div style="font-size:11px;color:var(--gold);margin-bottom:4px">${MONTHS_FULL[monthIdx]} ${year}</div>
      <div style="font-family:'DM Mono',monospace;font-size:22px;font-weight:700">${fmtShort(dTotal)}</div>
    </div>
    ${works.length?`<div style="padding:10px 16px 4px;font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:.6px">${l3('Рабочие','İşçilər','Labor')}</div>
    ${works.sort((a,b)=>a.ts-b.ts).map((w,i)=>{
      const ds=w.ts?new Date(w.ts).toLocaleDateString('ru-RU',{day:'2-digit',month:'short'}):'';
      return row(`<div style="display:flex;align-items:center;gap:12px;padding:11px 16px;${i<works.length-1||mats.length?'border-bottom:1px solid var(--border)':''}">
        <div style="width:34px;height:34px;border-radius:10px;background:rgba(123,184,204,.12);display:flex;align-items:center;justify-content:center;flex-shrink:0"><i class="ph ph-hard-hat" style="font-size:16px;color:var(--blue)"></i></div>
        <div style="flex:1;min-width:0">
          <div style="font-size:13px;font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${w.name}</div>
          <div style="font-size:11px;color:var(--text3)">${w.stageName||''}</div>
          <div style="font-size:11px;color:var(--text3)">${[w.contractor,ds].filter(Boolean).join(' · ')}</div>
        </div>
        <div style="font-family:'DM Mono',monospace;font-size:13px;font-weight:700;flex-shrink:0">${fmtShort(w.dayAmt)}</div>
      </div>`);
    }).join('')}`:''}
    ${mats.length?`<div style="padding:10px 16px 4px;font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:.6px">${l3('Материалы','Materiallar','Materials')}</div>
    ${mats.map((m,i)=>{
      const ds=m.addedAt?new Date(m.addedAt).toLocaleDateString('ru-RU',{day:'2-digit',month:'short'}):'';
      return row(`<div style="display:flex;align-items:center;gap:12px;padding:11px 16px;${i<mats.length-1?'border-bottom:1px solid var(--border)':''}">
        <div style="width:34px;height:34px;border-radius:10px;background:rgba(128,200,154,.12);display:flex;align-items:center;justify-content:center;flex-shrink:0"><i class="ph ph-package" style="font-size:16px;color:var(--green)"></i></div>
        <div style="flex:1;min-width:0">
          <div style="font-size:13px;font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m.name}</div>
          <div style="font-size:11px;color:var(--text3)">${m.stageName||''}</div>
          <div style="font-size:11px;color:var(--text3)">${[m.qty+' '+m.unit,ds].filter(Boolean).join(' · ')}</div>
        </div>
        <div style="font-family:'DM Mono',monospace;font-size:13px;font-weight:700;flex-shrink:0">${fmtShort(m.dayAmt)}</div>
      </div>`);
    }).join('')}`:''}
  </div>`;
}
function showSpendDetail(){
  const o=curObj();if(!o)return;
  let weekOffset=0,yearOffset=0;
  const{laborPaid,matsCost}=getSpendBreakdown(o);
  const dayWeights=[.19,.13,.22,.12,.21,.06,.07];
  // Все работы и материалы объекта с контекстом этапа
  const allWorks=(o.stages||[]).flatMap(s=>(s.positions||[]).flatMap(p=>(p.works||[]).map(w=>({...w,stageName:tName(s)||s.name})))).filter(w=>w.paid>0);
  const allMats=(o.stages||[]).flatMap(s=>(s.positions||[]).flatMap(p=>(p.mats||[]).map(m=>({...m,stageName:tName(s)||s.name})))).filter(m=>m.qty>0&&m.price>0);
  // Дефолт — сегодня или последний прошедший день (текущая неделя)
  const _initWeek=getWeeklyData(o,0);
  const todayI=_initWeek.days.findIndex(d=>d.isToday);
  let selIdx=todayI>=0?todayI:_initWeek.days.filter(d=>!d.isFuture).length-1;

  function dayDetailHTML(idx,days,monday,hasHistory){
    if(!days[idx]||days[idx].isFuture)return`<div style="text-align:center;padding:24px;color:var(--text3);font-size:13px">${l3('Данных пока нет','Məlumat yoxdur','No data yet')}</div>`;
    // Дата выбранного дня
    const dayDate=new Date(monday);
    dayDate.setDate(monday.getDate()+idx);
    const dayStart=new Date(dayDate);dayStart.setHours(0,0,0,0);
    const dayEnd=new Date(dayDate);dayEnd.setHours(23,59,59,999);
    const dateStr=dayDate.toLocaleDateString('ru-RU',{weekday:'long',day:'numeric',month:'long'});
    // Реальные платежи по работам
    const realPayments=[];
    allWorks.forEach(wk=>{
      (wk.paymentHistory||[]).forEach(p=>{
        if(p.ts>=dayStart.getTime()&&p.ts<=dayEnd.getTime())
          realPayments.push({name:wk.name,contractor:wk.contractor||'',dayAmt:p.amount});
      });
    });
    // Реальные материалы по дате добавления
    const realMats=allMats.filter(m=>{
      const ts=m.addedAt||0;
      return ts>=dayStart.getTime()&&ts<=dayEnd.getTime()&&(m.qty||0)*(m.price||0)>0;
    }).map(m=>({...m,dayAmt:Math.round((m.qty||0)*(m.price||0))}));
    // Если нет реальных дат и сегодня — показываем все данные без дат
    const isToday=days[idx]?.isToday;
    const dayWorks=realPayments.length>0?realPayments
      :(!hasHistory&&isToday?allWorks.filter(wk=>wk.paid>0).map(wk=>({name:wk.name,contractor:wk.contractor||'',dayAmt:wk.paid})):[]);
    const dayMatsArr=realMats.length>0?realMats
      :(!hasHistory&&isToday?allMats.filter(m=>(m.qty||0)*(m.price||0)>0).map(m=>({...m,dayAmt:Math.round((m.qty||0)*(m.price||0))})):[]);
    const dTotal=[...dayWorks,...dayMatsArr].reduce((a,x)=>a+x.dayAmt,0);
    let rowIdx=0;
    const row=(inner)=>{const d=rowIdx*55;rowIdx++;return`<div style="animation:spendRowIn .3s ease ${d}ms both">${inner}</div>`;};
    return`
      <div id="dayDetail" style="background:var(--bg2);border:1px solid var(--border);border-radius:18px;overflow:hidden;margin-top:16px;margin-bottom:32px;animation:spendFadeIn .2s ease">
        <div style="padding:14px 16px 12px;border-bottom:1px solid var(--border)">
          <div style="font-size:11px;color:var(--gold);text-transform:capitalize;margin-bottom:4px">${dateStr}</div>
          <div style="font-family:'DM Mono',monospace;font-size:22px;font-weight:700">${fmtShort(dTotal)}</div>
        </div>
        ${dayWorks.length?`
          <div style="padding:10px 16px 4px;font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:.6px">${l3('Рабочие','İşçilər','Labor')}</div>
          ${dayWorks.map((wk,i)=>row(`
            <div style="display:flex;align-items:center;gap:12px;padding:11px 16px;${i<dayWorks.length-1||dayMatsArr.length?'border-bottom:1px solid var(--border)':''}">
              <div style="width:34px;height:34px;border-radius:10px;background:rgba(123,184,204,.12);display:flex;align-items:center;justify-content:center">
                <i class="ph ph-hard-hat" style="font-size:16px;color:var(--blue)"></i>
              </div>
              <div style="flex:1;min-width:0">
                <div style="font-size:13px;font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${wk.name}</div>
                ${wk.stageName?`<div style="font-size:11px;color:var(--text3)">${wk.stageName}</div>`:''}
                <div style="font-size:11px;color:var(--text3)">${wk.contractor||''}</div>
              </div>
              <div style="font-family:'DM Mono',monospace;font-size:13px;font-weight:700;color:var(--text)">${fmtShort(wk.dayAmt)}</div>
            </div>`)).join('')}`:''}
        ${dayMatsArr.length?`
          <div style="padding:10px 16px 4px;font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:.6px">${l3('Материалы','Materiallar','Materials')}</div>
          ${dayMatsArr.map((m,i)=>row(`
            <div style="display:flex;align-items:center;gap:12px;padding:11px 16px;${i<dayMatsArr.length-1?'border-bottom:1px solid var(--border)':''}">
              <div style="width:34px;height:34px;border-radius:10px;background:rgba(128,200,154,.12);display:flex;align-items:center;justify-content:center">
                <i class="ph ph-package" style="font-size:16px;color:var(--green)"></i>
              </div>
              <div style="flex:1;min-width:0">
                <div style="font-size:13px;font-weight:600;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${m.name}</div>
                <div style="font-size:11px;color:var(--text3)">${m.qty} ${m.unit}${m.addedAt?' · '+new Date(m.addedAt).toLocaleDateString('ru-RU',{day:'2-digit',month:'short'}):''}</div>
              </div>
              <div style="font-family:'DM Mono',monospace;font-size:13px;font-weight:700;color:var(--text)">${fmtShort(m.dayAmt)}</div>
            </div>`)).join('')}`:''}
      </div>`;
  }

  const el=document.createElement('div');
  el.id='spendPage';
  el.style.cssText='position:fixed;inset:0;background:var(--bg);z-index:200;overflow-y:auto;-webkit-overflow-scrolling:touch;animation:slideUp .25s ease';
  let period='week'; // 'week' | 'year'
  function buildHTML(si){
    const isYear=period==='year';
    const{days,weekTotal,monday,hasHistory,weekLabel}=getWeeklyData(o,weekOffset);
    const wMax=Math.max(...days.map(d=>d.amount),1);
    const{months,yearTotal,year}=getYearlyData(o,yearOffset);
    const yMax=Math.max(...months.map(m=>m.amount),1);
    const total=isYear?yearTotal:weekTotal;
    const isCurrentPeriod=isYear?(yearOffset===0):(weekOffset===0);
    const navBtn=(dir,label)=>`<button onclick="_spendNav(${dir})" style="background:rgba(255,255,255,.07);border:none;border-radius:8px;padding:5px 10px;color:${dir===1&&isCurrentPeriod?'var(--text3)':'var(--text)'};cursor:${dir===1&&isCurrentPeriod?'default':'pointer'};font-size:12px;font-family:'Mulish',sans-serif;opacity:${dir===1&&isCurrentPeriod?.35:1}">${label}</button>`;
    const periodLabel=isYear?String(year):weekLabel;
    const barsHTML=isYear
      ?months.map((m,i)=>{
          const barH=m.isFuture?8:Math.max(6,Math.round((m.amount/yMax)*110));
          const isSel=i===si;
          const barBg=m.isFuture?'rgba(255,255,255,.07)':isSel?'linear-gradient(180deg,rgba(201,170,124,1) 0%,rgba(201,170,124,.55) 100%)':'linear-gradient(180deg,rgba(201,170,124,.45) 0%,rgba(201,170,124,.18) 100%)';
          const amtStr=m.isFuture?'':m.amount>=1000?(Math.round(m.amount/100)/10)+'k':String(m.amount);
          return`<div onclick="_spendSel(${i})" style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;height:120px;cursor:pointer">
            <div style="font-family:'DM Mono',monospace;font-size:8px;color:${isSel?'var(--gold)':'var(--text3)'};min-height:10px">${amtStr}</div>
            <div style="width:100%;height:${barH}px;border-radius:4px 4px 2px 2px;background:${barBg}${isSel?';box-shadow:0 0 8px rgba(201,170,124,.3)':''};animation:barGrow .4s cubic-bezier(.34,1.2,.64,1) ${i*25}ms both;transform-origin:bottom"></div>
            <div style="font-size:8px;font-weight:${isSel?'700':'400'};color:${isSel?'var(--gold)':'var(--text3)'}">${m.label}</div>
          </div>`;
        }).join('')
      :days.map((d,i)=>{
          const barH=d.isFuture?10:Math.max(8,Math.round((d.amount/wMax)*110));
          const isSel=i===si;
          const barBg=d.isFuture?'rgba(255,255,255,.07)':isSel?'linear-gradient(180deg,rgba(201,170,124,1) 0%,rgba(201,170,124,.55) 100%)':'linear-gradient(180deg,rgba(201,170,124,.45) 0%,rgba(201,170,124,.18) 100%)';
          const amtStr=d.isFuture?'':d.amount>=1000?(Math.round(d.amount/100)/10)+'k':String(d.amount);
          return`<div onclick="_spendSel(${i})" style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;height:120px;cursor:pointer">
            <div class="bar-amt" style="font-family:'DM Mono',monospace;font-size:9px;color:${isSel?'var(--gold)':'var(--text3)'};min-height:12px">${amtStr}</div>
            <div data-bar style="width:100%;height:${barH}px;border-radius:5px 5px 2px 2px;background:${barBg}${isSel?';box-shadow:0 0 10px rgba(201,170,124,.3)':''};animation:barGrow .4s cubic-bezier(.34,1.2,.64,1) ${i*40}ms both;transform-origin:bottom"></div>
            <div class="bar-lbl" style="font-size:10px;font-weight:${isSel?'700':'500'};color:${isSel?'var(--gold)':'var(--text3)'}">${d.label}</div>
          </div>`;
        }).join('');
    return`<div style="padding:calc(env(safe-area-inset-top,0px) + 16px) 16px 0">
      <div style="display:flex;align-items:center;gap:10px;padding-bottom:12px;border-bottom:1px solid var(--border);margin-bottom:16px">
        <button class="back-btn" onclick="document.getElementById('spendPage').remove()"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><polyline points="11,4 6,9 11,14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${l3('Назад','Geri','Back')}</button>
        <div style="flex:1;font-family:'Unbounded',sans-serif;font-size:14px;font-weight:700">${l3('Расходы','Xərclər','Expenses')}</div>
        <div style="display:flex;background:var(--bg3);border-radius:10px;padding:3px;gap:2px;border:1px solid var(--border)">
          <button onclick="_spendPeriod('week')" style="padding:5px 12px;border-radius:8px;border:none;font-size:12px;font-weight:600;font-family:'Mulish',sans-serif;cursor:pointer;transition:all .2s;background:${!isYear?'var(--gold)':'transparent'};color:${!isYear?'var(--bg)':'var(--text3)'}">${l3('Неделя','Həftə','Week')}</button>
          <button onclick="_spendPeriod('year')" style="padding:5px 12px;border-radius:8px;border:none;font-size:12px;font-weight:600;font-family:'Mulish',sans-serif;cursor:pointer;transition:all .2s;background:${isYear?'var(--gold)':'transparent'};color:${isYear?'var(--bg)':'var(--text3)'}">${l3('Год','İl','Year')}</button>
        </div>
      </div>
      <div style="font-family:'DM Mono',monospace;font-size:28px;font-weight:700;color:var(--text);margin-bottom:12px">${fmtShort(total)}</div>
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
        ${navBtn(-1,'←')}
        <div style="font-size:13px;color:var(--text2);font-weight:600">${periodLabel}</div>
        ${navBtn(1,'→')}
      </div>
      <div style="background:var(--bg2);border:1px solid var(--border);border-radius:18px;padding:16px 14px 12px">
        <div style="display:flex;align-items:flex-end;gap:${isYear?3:6}px;height:120px">${barsHTML}</div>
      </div>
      ${isYear?monthDetailHTML(si,o):dayDetailHTML(si,days,monday,hasHistory)}
    </div>`;
  }
  el.innerHTML=buildHTML(selIdx);
  window._spendSel=function(i){
    if(i===selIdx)return;
    selIdx=i;
    const scrollY=el.scrollTop;
    el.innerHTML=buildHTML(i);
    el.scrollTop=scrollY;
  };
  window._spendPeriod=function(p){
    period=p; weekOffset=0; yearOffset=0;
    selIdx=period==='week'?0:new Date().getMonth();
    el.innerHTML=buildHTML(selIdx);
  };
  window._spendNav=function(dir){
    // dir: -1 назад, +1 вперёд
    if(period==='week'){
      if(dir===1&&weekOffset===0)return; // нельзя идти в будущее
      weekOffset+=dir;
      selIdx=weekOffset===0?0:3; // середина недели для прошлых
    }else{
      if(dir===1&&yearOffset===0)return;
      yearOffset+=dir;
      selIdx=yearOffset===0?new Date().getMonth():6;
    }
    el.innerHTML=buildHTML(selIdx);
  };
  document.body.appendChild(el);
  // Свайп вправо для закрытия
  let tx0=0,ty0=0,swiping=false;
  el.addEventListener('touchstart',e=>{
    tx0=e.touches[0].clientX;ty0=e.touches[0].clientY;swiping=false;
  },{passive:true});
  el.addEventListener('touchmove',e=>{
    const dx=e.touches[0].clientX-tx0;
    const dy=Math.abs(e.touches[0].clientY-ty0);
    if(!swiping&&dx>12&&dy<dx){swiping=true;}
    if(swiping){
      const t=Math.max(0,dx);
      el.style.transform=`translateX(${t}px)`;
      el.style.opacity=String(Math.max(0,1-t/300));
    }
  },{passive:true});
  el.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-tx0;
    el.style.transition='transform .25s ease,opacity .25s ease';
    if(swiping&&dx>80){
      el.style.transform='translateX(100%)';el.style.opacity='0';
      setTimeout(()=>el.remove(),250);
    }else{
      el.style.transform='';el.style.opacity='';
      setTimeout(()=>el.style.transition='',250);
    }
    swiping=false;
  },{passive:true});
}
function showStagesPage(){
  const o=curObj();if(!o)return;
  const st=o.stages||[];
  const el=document.createElement('div');
  el.id='stagesPage';
  el.style.cssText='position:fixed;inset:0;background:var(--bg);z-index:200;overflow-y:auto;-webkit-overflow-scrolling:touch;animation:slideUp .25s ease';
  const stHtml=st.length?st.map((s,i)=>{
    const sm=stageSmeta(s),fc=stageFact(s);
    const pc=(s.positions||[]).length,dc=(s.positions||[]).filter(p=>p.status==='done').length;
    if(s.status==='done')return`<div class="stage-card-collapsed" style="animation-delay:${i*.07}s;border-left:3px solid ${s.color}" onclick="document.getElementById('stagesPage').remove();goDetail('${s.id}')"><div class="scc-check"><svg width="10" height="10" viewBox="0 0 12 12"><polyline points="2,6 5,9 10,3" fill="none" stroke="#80C89A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></div><div class="scc-icon">${s.icon}</div><div class="scc-name">${tName(s)}</div><div class="scc-sum">${fmtShort(fc)}</div>${stageDebt(s)>0?'<div style="font-size:11px;color:var(--red);font-weight:700;margin-left:6px">⚠ '+fmtShort(stageDebt(s))+'</div>':'<div style="font-size:11px;color:var(--green);margin-left:2px">✓</div>'}</div>`;
    if(s.status==='idle')return`<div class="stage-card-collapsed" style="animation-delay:${i*.07}s;border-left:3px solid rgba(255,255,255,.15);opacity:.7" onclick="document.getElementById('stagesPage').remove();goDetail('${s.id}')"><div class="scc-check" style="color:var(--text3)"><i class="ph ph-clock" style="font-size:11px"></i></div><div class="scc-icon">${s.icon}</div><div class="scc-name" style="color:var(--text2)">${tName(s)}</div><div class="scc-sum" style="color:var(--text3)">${s.endDate?s.endDate.split('-').reverse().join('.'):'—'}</div></div>`;
    const sOvCount=stageOverdueCount(s);
    const sPct=sm>0?Math.min(fc/sm*100,100):0;
    return`<div class="proj-card" style="animation-delay:${i*.07}s;border-left:3px solid ${s.color};${stageHasOverdue(s)?'border-color:rgba(204,123,123,.5);':''}" onclick="document.getElementById('stagesPage').remove();goDetail('${s.id}')">
      <div class="proj-card-icon" style="background:rgba(255,255,255,.06);border-radius:12px">${s.icon}</div>
      <div class="proj-card-info">
        <div class="proj-card-name">${tName(s)}</div>
        <div class="proj-card-meta">${pc>0?dc+'/'+pc+' поз':'—'} · ${fmtShort(fc)}</div>
        ${s.endDate?`<div class="proj-card-deadline" style="color:${isStageDeadlineOverdue(s)?'var(--red)':'var(--text3)'}"><i class="ph ph-flag"></i> ${s.endDate.split('-').reverse().join('.')}</div>`:''}
        ${sOvCount>0?`<div style="font-size:11px;color:var(--red)"><i class="ph ph-warning"></i> ${sOvCount} просрочено</div>`:''}
      </div>
      <div class="proj-card-ring">${ringHTML(sPct,s.color,52)}</div>
    </div>`;
  }).join(''):`<div class="empty"><div style="font-size:48px;opacity:.3;margin-bottom:12px"><i class="ph ph-buildings"></i></div><div style="font-size:14px;margin-bottom:20px">${t('noStages')}</div><button class="btn btn-primary" style="max-width:220px;margin:0 auto" onclick="showStageModal(null)">＋ ${t('addStage')}</button></div>`;
  el.innerHTML=`<div style="padding:calc(env(safe-area-inset-top,0px) + 16px) 16px 32px">
    <div style="display:flex;align-items:center;gap:10px;padding-bottom:12px;border-bottom:1px solid var(--border);margin-bottom:16px">
      <button class="back-btn" onclick="document.getElementById('stagesPage').remove()"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><polyline points="11,4 6,9 11,14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${t('backBtn')}</button>
      <div style="flex:1;font-family:'Unbounded',sans-serif;font-size:14px;font-weight:700">${tName(o)||o.name}</div>
      <button onclick="showStageModal(null)" style="background:rgba(201,170,124,.1);border:1px solid rgba(201,170,124,.2);color:var(--gold);border-radius:10px;padding:6px 12px;font-size:12px;font-weight:600;cursor:pointer;font-family:Mulish,sans-serif">＋ ${lang==='ru'?'Этап':'Stage'}</button>
    </div>
    ${stHtml}
  </div>`;
  document.body.appendChild(el);
  // Свайп вправо для закрытия
  let tx0=0,ty0=0,sw=false;
  el.addEventListener('touchstart',e=>{tx0=e.touches[0].clientX;ty0=e.touches[0].clientY;sw=false;},{passive:true});
  el.addEventListener('touchmove',e=>{const dx=e.touches[0].clientX-tx0,dy=Math.abs(e.touches[0].clientY-ty0);if(!sw&&dx>12&&dy<dx)sw=true;if(sw){const t=Math.max(0,dx);el.style.transform=`translateX(${t}px)`;el.style.opacity=String(Math.max(0,1-t/300));}},{passive:true});
  el.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx0;el.style.transition='transform .25s,opacity .25s';if(sw&&dx>80){el.style.transform='translateX(100%)';el.style.opacity='0';setTimeout(()=>el.remove(),250);}else{el.style.transform='';el.style.opacity='';setTimeout(()=>el.style.transition='',250);}sw=false;},{passive:true});
}
function getTodayData(o){
  const now=new Date();
  const dayStart=new Date(now);dayStart.setHours(0,0,0,0);
  const dayEnd=new Date(now);dayEnd.setHours(23,59,59,999);
  const allPos=(o.stages||[]).flatMap(s=>(s.positions||[]).map(p=>({...p,stageName:tName(s)||s.name,stageColor:s.color})));
  // Кто сегодня на объекте — работы не завершены и есть подрядчик
  const onSite=[];
  const ctrs=new Set();
  allPos.forEach(p=>(p.works||[]).forEach(w=>{
    if(!w.done&&w.contractor&&!ctrs.has(w.contractor)){ctrs.add(w.contractor);onSite.push({name:w.contractor,work:w.name,stage:p.stageName});}
  }));
  // Выплачено сегодня
  let todayPaid=0;
  const todayPayments=[];
  allPos.forEach(p=>(p.works||[]).forEach(w=>{
    (w.paymentHistory||[]).forEach(ph=>{
      if(ph.ts>=dayStart.getTime()&&ph.ts<=dayEnd.getTime()){
        todayPaid+=ph.amount;
        todayPayments.push({amount:ph.amount,contractor:w.contractor||'',work:w.name});
      }
    });
  }));
  // Материалы добавленные сегодня
  const todayMats=[];
  allPos.forEach(p=>(p.mats||[]).forEach(m=>{
    if(m.addedAt&&m.addedAt>=dayStart.getTime()&&m.addedAt<=dayEnd.getTime())
      todayMats.push({name:m.name,qty:m.qty,unit:m.unit});
  }));
  // Этапы завершённые сегодня (по записям журнала)
  const todayDone=(o.journal||[]).filter(e=>e.type==='stage_done'&&e.ts>=dayStart.getTime()&&e.ts<=dayEnd.getTime());
  return{onSite,todayPaid,todayPayments,todayMats,todayDone};
}
function renderDashBottom(){
  const o=curObj();if(!o)return;
  const oSt=o.stages||[];
  const st=oSt;
  const el=document.getElementById('dashBottom');if(!el)return;
  const{days:wDays,weekTotal:wTotal}=getWeeklyData(o);
  const wMax=Math.max(...wDays.map(d=>d.amount),1);
  const today=getTodayData(o);
  const hasToday=today.onSite.length||today.todayPaid||today.todayMats.length||today.todayDone.length;
  // Карточка этапов с прогресс-шкалой
  const stagesCard=(()=>{
    const doneCount=oSt.filter(s=>s.status==='done').length;
    const barHtml=oSt.length?`
      <div style="display:flex;gap:3px;align-items:stretch;height:26px;border-radius:8px;overflow:hidden;margin-top:10px">
        ${oSt.map(s=>{
          const sm=stageSmeta(s),fc=stageFact(s);
          const pct=sm>0?Math.min(fc/sm*100,100):s.status==='done'?100:0;
          const bg=s.status==='done'?'rgba(128,200,154,.35)':s.status==='active'?'rgba('+s.color.replace('#','').match(/../g).map(h=>parseInt(h,16)).join(',')+',.2)':'rgba(255,255,255,.06)';
          const fill=s.status==='done'?'var(--green)':s.color;
          return`<div style="flex:1;position:relative;background:${s.status==='done'?'rgba(128,200,154,.25)':s.status==='active'?s.color+'22':'rgba(255,255,255,.06)'};display:flex;align-items:center;justify-content:center;overflow:hidden;min-width:0">
            ${s.status!=='idle'?`<div style="position:absolute;left:0;top:0;bottom:0;width:${pct}%;background:${fill};opacity:.45"></div>`:''}
            <span style="position:relative;font-size:9px;font-weight:700;color:${s.status==='done'?'var(--green)':s.status==='active'?s.color:'var(--text3)'}">
              ${s.status==='done'?'✓':s.status==='active'?Math.round(pct)+'%':''}
            </span>
          </div>`;
        }).join('')}
      </div>
      <div style="display:flex;gap:3px;margin-top:3px">
        ${oSt.map(s=>`<div style="flex:1;font-size:8px;color:${s.status==='active'?s.color:'var(--text3)'};text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:${s.status==='active'?'700':'400'}">${tName(s)||s.name}</div>`).join('')}
      </div>`:'';
    return`<div style="background:var(--bg2);border:1px solid var(--border);border-radius:18px;margin-bottom:16px;overflow:hidden">
      <div onclick="showStagesPage()" style="display:flex;align-items:center;gap:8px;padding:14px 16px ${oSt.length?'0':'14px'};cursor:pointer">
        <i class="ph ph-list-checks" style="font-size:16px;color:var(--gold)"></i>
        <span style="font-size:13px;font-weight:600;color:var(--text)">${l3('Этапы','Mərhələlər','Stages')}</span>
        <span style="font-size:12px;color:var(--text3)">${doneCount}/${oSt.length}</span>
        <i class="ph ph-caret-right" style="font-size:13px;color:var(--text3);margin-left:auto"></i>
      </div>
      ${oSt.length?`<div onclick="showStagesPage()" style="padding:0 14px 12px;cursor:pointer">${barHtml}</div>`:''}
      <div style="border-top:1px solid var(--border);padding:10px 14px">
        <button onclick="showStageModal(null)" style="width:100%;background:none;border:none;color:var(--gold);font-size:13px;font-weight:600;cursor:pointer;font-family:Mulish,sans-serif;display:flex;align-items:center;justify-content:center;gap:6px;padding:2px 0">
          <i class="ph ph-plus"></i>${l3('Добавить этап','Mərhələ əlavə et','Add stage')}
        </button>
      </div>
    </div>`;
  })();
  el.innerHTML=`
    <div style="height:1px;background:var(--border);margin:20px 0 18px"></div>
    ${stagesCard}
    ${hasToday?`<div style="background:var(--bg2);border:1px solid var(--border);border-radius:18px;padding:14px 16px;margin-bottom:16px">
      <div style="display:flex;align-items:center;gap:7px;margin-bottom:10px">
        <i class="ph ph-sun" style="font-size:15px;color:var(--gold)"></i>
        <span style="font-size:13px;font-weight:600">${l3('Сегодня','Bu gün','Today')}</span>
        <span style="font-size:11px;color:var(--text3);margin-left:auto">${new Date().toLocaleDateString('ru-RU',{day:'numeric',month:'short'})}</span>
      </div>
      ${today.onSite.length?`<div style="display:flex;align-items:flex-start;gap:8px;margin-bottom:7px">
        <i class="ph ph-hard-hat" style="font-size:13px;color:var(--gold);margin-top:1px;flex-shrink:0"></i>
        <div style="font-size:13px">${today.onSite.map(w=>`<span style="color:var(--text)">${w.name}</span>`).join(', ')} <span style="color:var(--text3)">· ${lang==='ru'?'на объекте':'on site'}</span></div>
      </div>`:''}
      ${today.todayPaid>0?`<div style="display:flex;align-items:center;gap:8px;margin-bottom:7px">
        <i class="ph ph-coins" style="font-size:13px;color:var(--green);flex-shrink:0"></i>
        <span style="font-size:13px">${lang==='ru'?'Выплачено:':'Paid:'} <span style="font-family:'DM Mono',monospace;font-weight:700;color:var(--green)">${fmtShort(today.todayPaid)}</span></span>
      </div>`:''}
      ${today.todayMats.length?`<div style="display:flex;align-items:flex-start;gap:8px;margin-bottom:7px">
        <i class="ph ph-package" style="font-size:13px;color:var(--blue);margin-top:1px;flex-shrink:0"></i>
        <div style="font-size:13px;color:var(--text)">${today.todayMats.map(m=>`${m.name} ${m.qty} ${m.unit}`).join(', ')}</div>
      </div>`:''}
      ${today.todayDone.length?`<div style="display:flex;align-items:flex-start;gap:8px">
        <i class="ph ph-check-circle" style="font-size:13px;color:var(--green);margin-top:1px;flex-shrink:0"></i>
        <div style="font-size:13px;color:var(--green)">${today.todayDone.map(e=>e.text.replace(/^[^:]+:\s*/,'')).join(', ')}</div>
      </div>`:''}
    </div>`:''}

    <div onclick="showSpendDetail()" style="background:var(--bg2);border:1px solid var(--border);border-radius:18px;padding:16px 16px 12px;margin-bottom:18px;cursor:pointer;active:opacity:.7">
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
        <div style="display:flex;align-items:center;gap:7px">
          <i class="ph ph-chart-bar" style="font-size:15px;color:var(--gold)"></i>
          <span style="font-size:13px;font-weight:600;color:var(--text)">${l3('Расходы за неделю','Həftəlik xərclər','Weekly expenses')}</span>
        </div>
        <i class="ph ph-caret-right" style="font-size:13px;color:var(--text3)"></i>
      </div>
      <div style="font-family:'DM Mono',monospace;font-size:20px;font-weight:700;color:var(--text);margin-bottom:3px">${fmtShort(wTotal)}</div>
      <div style="font-size:11px;color:var(--green);margin-bottom:14px">↑ 12% ${l3('к прошлой неделе','keçən həftəyə','vs last week')}</div>
      <div style="display:flex;align-items:flex-end;gap:5px;height:80px">
        ${wDays.map(d=>{
          const barH=d.isFuture?10:Math.max(8,Math.round((d.amount/wMax)*64));
          const barBg=d.isFuture?'rgba(255,255,255,.07)':d.isToday?'linear-gradient(180deg,rgba(201,170,124,1) 0%,rgba(201,170,124,.6) 100%)':'linear-gradient(180deg,rgba(201,170,124,.55) 0%,rgba(201,170,124,.25) 100%)';
          const amtStr=d.isFuture?'':d.amount>=1000?Math.round(d.amount/100)/10+'k':d.amount;
          return`<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:3px;height:80px">
            <div style="font-family:'DM Mono',monospace;font-size:8px;color:${d.isToday?'var(--gold)':'var(--text3)'};min-height:10px">${amtStr}</div>
            <div style="width:100%;height:${barH}px;border-radius:4px 4px 2px 2px;background:${barBg}${d.isToday?';box-shadow:0 0 8px rgba(201,170,124,.3)':''}"></div>
            <div style="font-size:9px;font-weight:${d.isToday?'700':'500'};color:${d.isToday?'var(--gold)':'var(--text3)'}">${d.label}</div>
          </div>`;
        }).join('')}
      </div>
    </div>
    ${(()=>{
      const entries=(o.journal||[]).slice(0,3);
      const iconMap={note:'<i class="ph ph-note-pencil"></i>',payment:'<i class="ph ph-coins"></i>',stage_done:'<i class="ph ph-check-circle"></i>',stage_active:'<i class="ph ph-hammer"></i>',stage_created:'<i class="ph ph-plus-circle"></i>'};
      const colorMap={note:'var(--gold)',payment:'var(--green)',stage_done:'var(--green)',stage_active:'var(--blue)',stage_created:'var(--gold)'};
      return`<div style="background:var(--bg2);border:1px solid var(--border);border-radius:18px;margin-top:12px;overflow:hidden">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px 10px;border-bottom:1px solid ${entries.length?'var(--border)':'transparent'}">
          <div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:.8px;font-weight:600"><i class="ph ph-list"></i> ${lang==='ru'?'Журнал':'Journal'}</div>
        </div>
        ${entries.length?entries.map(e=>{
          const d=new Date(e.ts);
          const dateStr=d.toLocaleDateString('ru-RU',{day:'2-digit',month:'short'});
          const icon=iconMap[e.type]||'<i class="ph ph-info"></i>';
          const color=colorMap[e.type]||'var(--text3)';
          return`<div style="display:flex;align-items:flex-start;gap:10px;padding:10px 16px;border-bottom:1px solid var(--border);cursor:pointer" onclick="goJournal()">
            <div style="font-size:14px;color:${color};margin-top:1px;flex-shrink:0">${icon}</div>
            <div style="flex:1;min-width:0">
              <div style="font-size:13px;line-height:1.4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${e.text}</div>
              <div style="font-size:10px;color:var(--text3);margin-top:2px">${dateStr}</div>
            </div>
          </div>`;
        }).join(''):`<div onclick="goJournal()" style="padding:16px;text-align:center;color:var(--text3);font-size:13px;cursor:pointer">${lang==='ru'?'Нет записей — нажмите чтобы добавить':'No entries yet'}</div>`}
      </div>`;
    })()}`;
}
// ── DETAIL (Stage → Positions) ──
function renderDetail(){
  const s=stages().find(st=>st.id===activeStageId);if(!s)return;
  const sm=stageSmeta(s),fc=stageFact(s),fp=sm>0?Math.min(fc/sm*100,100):0;
  const positions=s.positions||[];
  const debt=stageDebt(s);
  const donePct=positions.length>0?Math.round(positions.filter(p=>p.status==='done').length/positions.length*100):0;
  document.getElementById('detailHero').innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
      <button class="back-btn" onclick="goBack()"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><polyline points="11,4 6,9 11,14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${t('backBtn')}</button>
      <button class="btn btn-icon btn-sm" onclick="editStage('${s.id}')" style="margin-left:auto"><i class="ph ph-pencil"></i></button>
    </div>
    <div style="display:flex;align-items:center;gap:14px;margin-bottom:10px">
      <div style="font-size:36px">${s.icon}</div>
      <div style="flex:1;min-width:0">
        <div class="detail-hero-name">${tName(s)}</div>
        ${s.endDate?`<div style="font-size:11px;color:${isStageDeadlineOverdue(s)?'var(--red)':'var(--text3)'}"><i class="ph ph-flag"></i> ${s.endDate.split('-').reverse().join('.')}</div>`:''}
        ${s.note?`<div style="font-size:12px;color:var(--text2);margin-top:3px;font-style:italic">${s.note}</div>`:''}
      </div>
      <div style="text-align:center;flex-shrink:0">
        <div style="font-family:'DM Mono',monospace;font-size:22px;font-weight:700;color:${s.color}">${donePct}%</div>
        <div style="font-size:10px;color:var(--text3)">${positions.filter(p=>p.status==='done').length}/${positions.length} ${lang==='ru'?'поз.':'pos.'}</div>
      </div>
    </div>
    <div style="height:6px;background:rgba(255,255,255,.07);border-radius:3px;overflow:hidden;margin-bottom:2px">
      <div style="height:100%;width:${fp}%;background:${s.color};border-radius:3px;transition:width .5s"></div>
    </div>`;
  document.getElementById('detailContent').innerHTML=`
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-top:12px;margin-bottom:16px">
      <div style="background:var(--bg2);border:1px solid var(--border);border-radius:12px;padding:12px;text-align:center">
        <div style="font-size:9px;color:var(--text3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">${t('factShort')}</div>
        <div style="font-family:'DM Mono',monospace;font-size:13px;font-weight:700;color:var(--green)">${fmtShort(fc)}</div>
      </div>
      <div style="background:var(--bg2);border:1px solid ${debt>0?'rgba(204,123,123,.3)':'var(--border)'};border-radius:12px;padding:12px;text-align:center">
        <div style="font-size:9px;color:var(--text3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">${t('debt')}</div>
        <div style="font-family:'DM Mono',monospace;font-size:13px;font-weight:700;color:${debt>0?'var(--red)':'var(--text3)'}">${debt>0?fmtShort(debt):'—'}</div>
      </div>
      <div style="background:${sm>0?'var(--bg2)':'var(--bg2)'};border:1px solid var(--border);border-radius:12px;padding:12px;text-align:center">
        <div style="font-size:9px;color:var(--text3);text-transform:uppercase;letter-spacing:.5px;margin-bottom:4px">${lang==='ru'?'Смета':'Budget'}</div>
        <div style="font-family:'DM Mono',monospace;font-size:13px;font-weight:700">${sm>0?fmtShort(sm):'—'}</div>
      </div>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
      <div class="section-title" style="margin:0">${t('positions')}</div>
    </div>
    ${positions.slice().sort((a,b)=>{const o={'active':0,'idle':1,'done':2};return (o[a.status]??1)-(o[b.status]??1);}).map((p,i)=>{
      const ps=posSmeta(p),pf=posFact(p);
      const wc=(p.works||[]).length,mc=(p.mats||[]).length;
      const pOverdue=posHasOverdue(p),pDebt=posDebt(p);
      const borderCol=pOverdue?'var(--red)':p.status==='done'?'var(--green)':p.status==='active'?'var(--gold)':'var(--border)';
      const dotCol=p.status==='done'?'var(--green)':p.status==='active'?'var(--gold)':'rgba(255,255,255,.2)';
      return`<div class="pos-card" style="animation-delay:${i*.05}s;border-left:3px solid ${borderCol};cursor:pointer" onclick="handlePosClick(event,'${p.id}')" oncontextmenu="event.preventDefault();showPosMenu(event,'${s.id}','${p.id}')" onpointerdown="startLongPress(event,'${s.id}','${p.id}')" onpointerup="cancelLongPress()" onpointercancel="cancelLongPress()" onpointermove="cancelLongPress()">
        <div class="pos-card-header">
          <div style="width:10px;height:10px;border-radius:50%;background:${dotCol};flex-shrink:0;box-shadow:${p.status==='active'?'0 0 6px '+dotCol:'none'}"></div>
          <div class="pos-card-name">${p.name}</div>
          <div style="font-family:'DM Mono',monospace;font-size:12px;color:var(--text2);flex-shrink:0">${fmtShort(ps)}</div>
        </div>
        ${(wc>0||mc>0||pDebt>0)?`<div style="padding:5px 14px 9px;border-top:1px solid var(--border);background:rgba(0,0,0,.1);display:flex;gap:12px;align-items:center;flex-wrap:wrap">
          ${wc>0?`<span style="font-size:11px;color:var(--text3)"><i class="ph ph-hard-hat"></i> ${wc}</span>`:''}
          ${mc>0?`<span style="font-size:11px;color:var(--text3)"><i class="ph ph-package"></i> ${mc}</span>`:''}
          ${pDebt>0?`<span style="font-size:11px;color:var(--red);font-weight:700;margin-left:auto"><i class="ph ph-warning"></i> ${fmtShort(pDebt)}</span>`:''}
        </div>`:''}
      </div>`;
    }).join('')}
    ${positions.length===0?`<div class="empty" style="padding:24px 16px"><div style="font-size:28px;opacity:.3;margin-bottom:8px;color:var(--text2)"><i class="ph ph-list"></i></div><div style="font-size:13px">${lang==='ru'?'Нет позиций':lang==='az'?'Mövqe yoxdur':'No positions'}</div></div>`:''}
    <div class="add-form">
      <div class="add-form-title">＋ ${t('addPos')}</div>
      <input type="text" id="newPosName" placeholder="${t('posNamePh')}"/>
      <button class="btn btn-primary" style="margin-top:10px" onclick="addPosition('${s.id}')">＋ ${t('addPos')}</button>
    </div>
    <div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border);text-align:center">
      <button onclick="confirmDeleteStage('${s.id}')" style="background:none;border:none;color:rgba(204,123,123,.4);font-size:12px;font-family:'Mulish',sans-serif;cursor:pointer;padding:4px 12px">${t('deleteStage')}</button>
    </div>
    <div style="height:8px"></div>`;
}
// ── POS PAGE (Works & Mats inside position) ──
function renderPos(){
  const s=stages().find(st=>st.id===activeStageId);if(!s)return;
  const p=(s.positions||[]).find(pos=>pos.id===activePosId);if(!p)return;
  const ps=posSmeta(p),pf=posFact(p),fp=ps>0?Math.min(pf/ps*100,100):0;
  const works=p.works||[],mats=p.mats||[];
  const sl=p.status==='done'?t('statusDone'):p.status==='active'?t('statusActive'):t('statusIdle');
  const sp=p.status==='done'?'status-done':p.status==='active'?'status-active':'status-idle';
  document.getElementById('posHero').innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:14px">
      <button class="back-btn" onclick="goBack()"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><polyline points="11,4 6,9 11,14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${t('backBtn')}</button>
      <button onclick="editPosPrompt('${s.id}','${p.id}')" class="btn btn-icon btn-sm" style="margin-left:auto"><i class="ph ph-pencil"></i></button>
    </div>
    <div style="margin-bottom:10px">
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:4px">
        <div class="detail-hero-name" style="flex:1">${p.name}</div>
        <span class="status-pill ${sp}">${sl}</span>
      </div>
      <div class="detail-hero-sub">${t('factShort')}: ${fmt(pf)}</div>
    </div>
    <div class="detail-two-bar"><div class="dtb-fact" style="width:${fp}%;background:${s.color}"></div></div>`;
  const wTotal=works.reduce((a,w)=>a+workTotal(w),0);
  const mTotal=mats.reduce((a,m)=>a+matTotal(m),0);
  const wFact=works.reduce((a,w)=>a+(w.paid||0),0);
  document.getElementById('posContent').innerHTML=`
    <div class="stat-grid" style="margin-top:4px">
      <div class="stat-box" style="border-color:rgba(123,184,204,.2)"><div class="stat-lbl" style="color:var(--blue)"><i class="ph ph-hard-hat"></i> ${t('typeWork')}</div><div class="stat-val" style="color:var(--blue)">${fmtShort(wTotal)}</div><div style="font-size:10px;margin-top:2px"><span style="color:var(--text3)">${t('paid')}: ${fmtShort(wFact)}</span>${posDebt(p)>0?' <span style="color:var(--red);font-weight:700"><i class="ph ph-warning"></i> '+fmtShort(posDebt(p))+'</span>':''}</div></div>
      <div class="stat-box" style="border-color:rgba(201,170,124,.2)"><div class="stat-lbl" style="color:var(--gold)"><i class="ph ph-package"></i> ${t('typeMat')}</div><div class="stat-val" style="color:var(--gold)">${fmtShort(mTotal)}</div></div>
    </div>
    ${works.length>0?`<div class="section-title" style="color:var(--blue)"><i class="ph ph-hard-hat"></i> ${t('typeWork')}</div>
    <div style="background:var(--bg2);border:1px solid rgba(123,184,204,.15);border-radius:14px;overflow:hidden;margin-bottom:14px">
      ${works.map((w,i)=>{
        const unpaid=Math.max(0,(w.contractAmount||0)-(w.paid||0));
        const today=new Date();today.setHours(0,0,0,0);
        const overdue=!w.done&&w.endDate&&new Date(w.endDate)<today;
        return`<div class="pos-item-row" style="animation-delay:${i*.04}s">
          <div onclick="toggleWork('${s.id}','${p.id}','${w.id}')" style="width:22px;height:22px;border-radius:6px;border:1.5px solid ${w.done?'transparent':'rgba(255,255,255,.2)'};background:${w.done?'var(--blue)':'none'};display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;margin-top:1px;transition:all .2s">
            ${w.done?'<svg width="12" height="12" viewBox="0 0 12 12"><polyline points="2,6 5,9 10,3" fill="none" stroke="#0D0F14" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>':''}
          </div>
          <div class="pos-item-info" onclick="editWorkPrompt('${s.id}','${p.id}','${w.id}')" style="cursor:pointer">
            <div class="pos-item-name ${w.done?'done':''}">${w.name}${overdue?' <i class="ph ph-warning" style="color:var(--red);font-size:11px"></i>':''}</div>
            <div class="pos-item-sub">${w.contractAmount?`<i class="ph ph-receipt"></i> ${fmtShort(w.contractAmount)} `:''} ${w.paid?`<span style="color:var(--green)"><i class="ph ph-check"></i> ${fmtShort(w.paid)}</span> `:''} ${unpaid>0?`<span style="color:var(--red)"><i class="ph ph-clock"></i> ${fmtShort(unpaid)}</span>`:''}</div>
            ${w.contractor?`<div class="pos-item-sub"><i class="ph ph-user"></i> ${w.contractor}${w.phone?` · <a href="tel:${w.phone}" style="color:var(--blue);text-decoration:none"><i class="ph ph-phone"></i> ${w.phone}</a>`:''}</div>`:''}
            ${(w.startDate||w.endDate)?`<div class="pos-item-sub" style="color:${overdue?'var(--red)':'var(--text3)'}"><i class="ph ph-calendar"></i> ${w.startDate?w.startDate.split('-').reverse().join('.'):'?'}${w.endDate?' → '+w.endDate.split('-').reverse().join('.'):''}${overdue?' <i class="ph ph-warning" style="color:var(--red)"></i>':''}</div>`:''}
            ${w.note?`<div class="pos-item-sub">${w.note}</div>`:''}
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0">
            <div class="pos-item-cost">${fmtShort(w.contractAmount||0)}</div>
            ${(w.contractAmount||0)>(w.paid||0)?`<button onclick="event.stopPropagation();quickPayWork('${s.id}','${p.id}','${w.id}')" style="background:rgba(128,200,154,.12);border:1px solid rgba(128,200,154,.3);color:var(--green);border-radius:8px;padding:3px 8px;font-size:11px;font-weight:600;font-family:'Mulish',sans-serif;cursor:pointer;white-space:nowrap"><i class="ph ph-coins"></i> ${lang==='ru'?'+ Выплата':'+ Pay'}</button>`:''}
          </div>
          <button class="pos-item-del" onclick="deleteWork('${s.id}','${p.id}','${w.id}')">×</button>
        </div>`;
      }).join('')}
    </div>`:''}
    ${mats.length>0?`<div class="section-title" style="color:var(--gold)"><i class="ph ph-package"></i> ${t('typeMat')}</div>
    <div style="background:var(--bg2);border:1px solid rgba(201,170,124,.15);border-radius:14px;overflow:hidden;margin-bottom:14px">
      ${mats.map((m,i)=>`<div class="pos-item-row" style="animation-delay:${i*.04}s">
        <div style="width:22px;height:22px;border-radius:6px;background:rgba(201,170,124,.1);border:1px solid rgba(201,170,124,.2);display:flex;align-items:center;justify-content:center;font-size:14px;color:var(--gold);flex-shrink:0;margin-top:1px"><i class="ph ph-package"></i></div>
        <div class="pos-item-info" onclick="editMatPrompt('${s.id}','${p.id}','${m.id}')" style="cursor:pointer">
          <div class="pos-item-name">${m.name}</div>
          <div class="pos-item-sub">${m.qty||1} ${m.unit||t('unitPcs')} × ${fmtShort(m.price||0)} = <span style="color:var(--gold)">${fmtShort(matTotal(m))}</span></div>
          ${m.note?`<div class="pos-item-sub">${m.note}</div>`:''}
        </div>
        <div class="pos-item-cost">${fmtShort(matTotal(m))}</div>
        <button class="pos-item-del" onclick="deleteMat('${s.id}','${p.id}','${m.id}')">×</button>
      </div>`).join('')}
    </div>`:''}
    ${works.length===0&&mats.length===0?`<div class="empty" style="padding:20px 16px"><div style="font-size:28px;opacity:.3;margin-bottom:6px;color:var(--text2)"><i class="ph ph-list"></i></div><div style="font-size:12px">${lang==='ru'?'Добавьте работы или материалы':lang==='az'?'İş və ya material əlavə edin':'Add works or materials'}</div></div>`:''}
    <div style="display:flex;gap:8px;margin-bottom:10px">
      <button style="flex:1;background:none;border:1px solid rgba(123,184,204,.25);color:var(--blue);border-radius:10px;padding:9px 12px;font-size:13px;font-weight:600;font-family:'Mulish',sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:all .2s" onclick="toggleWorkForm()">
        <i class="ph ph-hard-hat" style="font-size:18px"></i> ${lang==='ru'?'Работа':lang==='az'?'İş':'Labour'}
      </button>
      <button style="flex:1;background:none;border:1px solid rgba(201,170,124,.25);color:var(--gold);border-radius:10px;padding:9px 12px;font-size:13px;font-weight:600;font-family:'Mulish',sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:all .2s" onclick="toggleMatForm()">
        <i class="ph ph-package" style="font-size:18px"></i> ${lang==='ru'?'Материал':lang==='az'?'Material':'Material'}
      </button>
    </div>
    <div class="add-form" style="border-color:rgba(123,184,204,.2);display:none" id="workFormOuter">
      <div class="add-form-title" style="color:var(--blue)">${t('addWork')}</div>
      <div id="workFormBody">
      <input type="text" id="newWorkName" placeholder="${t('workName')}"/>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">
        <div><div class="form-label" style="font-size:10px;margin-bottom:4px">${t('contractAmount')} ₼</div><input type="number" id="newWorkContract" placeholder="0"/></div>
        <div><div class="form-label" style="font-size:10px;margin-bottom:4px">${t('paid')} ₼</div><input type="number" id="newWorkPaid" placeholder="0"/></div>
      </div>
      <div class="autocomplete-wrap" style="margin-top:8px">
        <input type="text" id="newWorkContractor" placeholder="👤 ${t('contractorPh')}" oninput="showContractorSuggest(this,'newWorkContractor','newWorkPhone')" autocomplete="off"/>
        <div id="contractorSuggest" class="autocomplete-list" style="display:none"></div>
      </div>
      <button onclick="showContractorPicker('newWorkContractor','newWorkPhone')" style="background:none;border:none;color:var(--gold);font-size:12px;font-weight:600;cursor:pointer;font-family:'Mulish',sans-serif;padding:4px 0;display:block"><i class="ph ph-user-list"></i> ${lang==='ru'?'Выбрать из списка':'Pick from list'}</button>
      <input type="text" id="newWorkPhone" placeholder="📞 ${t('phonePh')}" style="margin-top:8px"/>
      <div id="workExtraFields" style="display:none">
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">
          <div><div class="drum-date-display" id="nwStartDisp" onclick="openDrumPicker('nwStart','')" style="padding:8px 10px;font-size:12px"><i class="ph ph-calendar"></i> ${t('startDate')}</div><input type="hidden" id="nwStartVal"/></div>
          <div><div class="drum-date-display" id="nwEndDisp" onclick="openDrumPicker('nwEnd','')" style="padding:8px 10px;font-size:12px"><i class="ph ph-flag"></i> ${t('endDate')}</div><input type="hidden" id="nwEndVal"/></div>
        </div>
        <input type="text" id="newWorkNote" placeholder="${t('notePh')}" style="margin-top:8px"/>
      </div>
      <button onclick="toggleWorkExtra()" id="workExtraBtn" style="background:none;border:none;color:var(--text3);font-size:12px;font-family:'Mulish',sans-serif;cursor:pointer;padding:6px 0;text-align:left">▸ ${lang==='ru'?'Дополнительно':lang==='az'?'Əlavə':'More'}</button>
      <button class="btn btn-sm" style="background:rgba(123,184,204,.12);color:var(--blue);border:1px solid rgba(123,184,204,.3);width:100%;margin-top:8px" onclick="addWork('${s.id}','${p.id}')">＋ ${t('addWork')}</button>
      </div>
    </div>
    <div class="add-form" style="margin-top:0;border-color:rgba(201,170,124,.2);display:none" id="matFormOuter">
      <div class="add-form-title" style="color:var(--gold)">${t('addMat')}</div>
      <div id="matFormBody">
      <input type="text" id="newMatName" placeholder="${t('matName')}"/>
      <div style="display:grid;grid-template-columns:1fr 80px 1fr;align-items:center;gap:6px;margin-top:8px">
        <input type="number" id="newMatQty" placeholder="${t('qty')}" value="1"/>
        <select id="newMatUnit" style="background:rgba(255,255,255,.05);border:1px solid var(--border2);color:var(--text);border-radius:10px;padding:10px 6px;font-family:'Mulish',sans-serif;font-size:13px;outline:none;-webkit-appearance:none;text-align:center">
          <option value="шт">${t('unitPcs')}</option><option value="м²">${t('unitM2')}</option><option value="м³">${t('unitM3')}</option><option value="п.м.">${t('unitLm')}</option><option value="кг">${t('unitKg')}</option><option value="мешок">${t('unitBag')}</option><option value="л">${t('unitL')}</option>
        </select>
        <input type="number" id="newMatPrice" placeholder="${t('price')} ₼"/>
      </div>
      <input type="text" id="newMatNote" placeholder="${t('notePh')}" style="margin-top:8px"/>
      <button class="btn btn-sm" style="background:rgba(201,170,124,.12);color:var(--gold);border:1px solid rgba(201,170,124,.3);width:100%;margin-top:8px" onclick="addMat('${s.id}','${p.id}')">＋ ${t('addMat')}</button>
      </div>
    </div>
    <div style="height:8px"></div>`;
}
// ── STAGE ACTIONS ──
function updateStages(fn){db.objects=db.objects.map(o=>o.id===db.activeObjectId?{...o,stages:fn(o.stages||[])}:o);saveDB();}
function confirmDeleteStage(id){const s=stages().find(st=>st.id===id);if(!s)return;showModal(`<div class="modal-handle"></div><div class="modal-title">${t('deleteStage')} «${tName(s)}»?</div><p style="color:var(--text2);font-size:14px;margin-bottom:20px">${t('deleteStageConfirm')}</p><div style="display:flex;gap:10px"><button class="btn btn-secondary" onclick="closeModal()">${t('cancel')}</button><button class="btn btn-danger" style="flex:1" onclick="deleteStage('${id}')">${t('delete')}</button></div>`);}
function deleteStage(id){updateStages(ss=>ss.filter(s=>s.id!==id));closeModal();goBack();renderDash();showToast(t('stageDeleted'));}
function showStageModal(existing){
  const isEdit=!!existing,data=existing||{name:'',icon:'🏠',color:'#7BB8CC'};
  window._sfd={...data};
  const allTpls=[...BUILTIN_TEMPLATES,...loadMyTemplates()];
  window._allTpls=allTpls;
  const tplHtml=!isEdit?('<div class="form-group"><label class="form-label">'+(lang==='ru'?'Из шаблона':lang==='az'?'Şablondan':'From template')+'</label><div style="display:flex;gap:6px;flex-wrap:wrap">'+allTpls.map(function(tpl,i){return '<div data-ti="'+i+'" class="tpl-chip">'+tpl.icon+' '+tplName(tpl)+'</div>';}).join('')+'</div></div><hr style="border:none;border-top:1px solid var(--border);margin:0 0 14px"/>'):'';
  showModal(`<div class="modal-handle"></div><div class="modal-title">${isEdit?t('editStage'):t('addStage')}</div>
    ${tplHtml}
    <div class="form-group"><label class="form-label">${t('stageName')}</label><input type="text" id="sName" placeholder="${t('stageNamePh')}" value="${(tName(data)||data.name||'').replace(/"/g,'&quot;')}"/></div>
    <div class="form-group"><label class="form-label">${t('stageIcon')}</label><div class="icon-grid">${ICONS.map(ic=>`<div class="icon-opt ${ic===data.icon?'sel':''}" onclick="selIcon('${ic}')">${ic}</div>`).join('')}</div></div>
    <div class="form-group"><label class="form-label">${t('stageColor')}</label><div class="color-grid">${COLORS.map(c=>`<div class="color-opt ${c===data.color?'sel':''}" style="background:${c}" onclick="selColor('${c}')"></div>`).join('')}</div></div>
    <p style="font-size:12px;color:var(--text3);margin-bottom:16px;line-height:1.5">${t('stageHint')}</p>
    <div class="form-group">
      <label class="form-label">${lang==='ru'?'Дата завершения':lang==='az'?'Bitmə tarixi':'End date'}</label>
      <div id="stageEndDateDisp" class="drum-date-display ${data.endDate?'has-value':''}" style="cursor:pointer">
        ${data.endDate?'<i class="ph ph-flag"></i> '+data.endDate.split('-').reverse().join('.'):'<i class="ph ph-flag"></i> '+(lang==='ru'?'Дата завершения':lang==='az'?'Bitmə tarixi':'End date')}
      </div>
      <input type="hidden" id="stageEndDate" value="${data.endDate||''}"/>
    </div>
    <div class="form-group">
      <label class="form-label">${t('note')}</label>
      <textarea id="stageNote" placeholder="${t('notePh')}" style="height:60px">${data.note||''}</textarea>
    </div>
    <div style="display:flex;gap:10px"><button class="btn btn-secondary" onclick="closeModal()">${t('cancel')}</button><button class="btn btn-primary" onclick="saveStage('${isEdit?data.id:''}')">${isEdit?t('save'):t('create')}</button></div>`);
  setTimeout(function(){document.querySelector('.modal')?.addEventListener('click',function(e){
    const el=e.target.closest('[data-ti]');if(el)applyTemplate(window._allTpls[+el.dataset.ti]);
    if(e.target.id==='stageEndDateDisp'||e.target.closest('#stageEndDateDisp')){
      openStageDatePicker();
    }
  });},0);
}
function selColor(c){window._sfd.color=c;document.querySelectorAll('.color-opt').forEach(el=>el.classList.toggle('sel',el.getAttribute('onclick')===`selColor('${c}')`))}
function selIcon(ic){window._sfd.icon=ic;document.querySelectorAll('.icon-opt').forEach(el=>el.classList.toggle('sel',el.textContent===ic))}
function saveStage(editId){
  const name=document.getElementById('sName')?.value.trim(),icon=window._sfd?.icon||'🏠',color=window._sfd?.color||'#7BB8CC';window._sfd.endDate=document.getElementById('stageEndDate')?.value||'';window._sfd.note=document.getElementById('stageNote')?.value||'';
  if(!name){showToast(t('enterName'),'err');return;}
  if(editId){updateStages(ss=>ss.map(s=>s.id==editId?{...s,name,icon,color,endDate:window._sfd.endDate||s.endDate||'',note:window._sfd.note||s.note||''}:s));showToast(t('stageUpdated'));}
  else{updateStages(ss=>[...ss,{id:newId(),name,icon,color,status:'idle',positions:[],endDate:window._sfd.endDate||'',note:window._sfd.note||''}]);addJournalEntry(db.activeObjectId,'stage_created',(lang==='ru'?'Создан этап: ':'Stage created: ')+name);showToast(t('stageAdded'));}
  if(!editId){
    document.getElementById('pageDetail').classList.add('page-hidden-right');
    document.getElementById('pagePos').classList.add('page-hidden-right');
    document.getElementById('pageDash').classList.remove('page-hidden-left');
    renderDash();
  } else {
    if(!document.getElementById('pageDetail').classList.contains('page-hidden-right'))renderDetail();
    renderDash();
  }
  closeModal();
}
function editStage(id){const s=stages().find(st=>st.id===id);if(s)showStageModal(s);}
// ── POSITION ACTIONS ──
// ── LONG PRESS ──
let _lpTimer=null,_lpTriggered=false,_menuJustClosed=false;

function handlePosClick(e,posId){
  if(_lpTriggered){_lpTriggered=false;return;}
  goPos(posId);
}

function startLongPress(e,stageId,posId){
  _lpTriggered=false;
  // Ripple анимация
  const card=e.currentTarget;
  const rect=card.getBoundingClientRect();
  const size=Math.max(rect.width,rect.height)*1.5;
  const ripple=document.createElement('div');
  ripple.className='lp-ripple';
  ripple.style.cssText='width:'+size+'px;height:'+size+'px;left:'+(e.clientX-rect.left-size/2)+'px;top:'+(e.clientY-rect.top-size/2)+'px';
  card.style.position='relative';card.style.overflow='hidden';
  card.appendChild(ripple);
  _lpTimer=setTimeout(()=>{
    _lpTriggered=true;
    ripple.remove();
    if(navigator.vibrate)navigator.vibrate(40);
    showPosMenu(e,stageId,posId);
    setTimeout(()=>{_lpTriggered=false;},300);
  },500);
}
function cancelLongPress(){
  clearTimeout(_lpTimer);
  _lpTimer=null;
  document.querySelectorAll('.lp-ripple').forEach(r=>r.remove());
}

function showPosMenu(e,stageId,posId){
  e.preventDefault();e.stopPropagation();
  cancelLongPress();
  closeCtxMenu();
  const s=stages().find(st=>st.id===stageId);
  const p=(s?.positions||[]).find(pos=>pos.id===posId);
  if(!p)return;

  const menu=document.createElement('div');
  menu.className='ctx-menu';menu.id='ctxMenu';

  const renameLabel=lang==='ru'?'Переименовать':lang==='az'?'Adını dəyişdir':'Rename';
  const addLabel=lang==='ru'?'Добавить работу':lang==='az'?'İş əlavə et':'Add work';
  const delLabel=lang==='ru'?'Удалить позицию':lang==='az'?'Mövqeni sil':'Delete position';

  menu.innerHTML=
    '<div class="ctx-item" onclick="closeCtxMenu();inlineEditPos('+stageId+','+posId+')"><i class="ph ph-pencil"></i> '+renameLabel+'</div>'+
    '<div class="ctx-item" onclick="closeCtxMenu();quickAddWork('+stageId+','+posId+')">＋ '+addLabel+'</div>'+
    '<div style="height:1px;background:var(--border);margin:4px 0"></div>'+
    '<div class="ctx-item ctx-item-danger" onclick="closeCtxMenu();deletePosConfirm('+stageId+','+posId+')"><i class="ph ph-trash"></i> '+delLabel+'</div>';

  // Позиционируем меню
  const x=Math.min(e.clientX||e.touches?.[0]?.clientX||100, window.innerWidth-220);
  const y=Math.min(e.clientY||e.touches?.[0]?.clientY||100, window.innerHeight-200);
  menu.style.left=x+'px';
  menu.style.top=y+'px';

  document.body.appendChild(menu);
  // capture:true — перехватываем ДО того как click дойдёт до карточки
  setTimeout(()=>document.addEventListener('click',closeCtxMenuOnOut,true),0);
}
function closeCtxMenu(){
  document.getElementById('ctxMenu')?.remove();
  document.removeEventListener('click',closeCtxMenuOnOut,true);
}
function closeCtxMenuOnOut(e){
  if(!e.target.closest('#ctxMenu')){
    e.stopPropagation();
    e.preventDefault();
    closeCtxMenu();
  }
}

function inlineEditPos(stageId,posId){
  const s=stages().find(st=>st.id===stageId);
  const p=(s?.positions||[]).find(pos=>pos.id===posId);
  if(!p)return;
  // Найдём элемент с именем позиции
  const cards=document.querySelectorAll('.pos-card-name');
  let el=null;
  cards.forEach(c=>{if(c.textContent.trim()===p.name)el=c;});
  if(!el)return showModal('<div class="modal-handle"></div><div class="modal-title">'+(lang==='ru'?'Переименовать':'Rename')+'</div><div class="form-group"><input type="text" id="renameInput" value="'+p.name.replace(/"/g,'&quot;')+'"/></div><div style="display:flex;gap:10px"><button class="btn btn-secondary" onclick="closeModal()">'+(lang==='ru'?'Отмена':'Cancel')+'</button><button class="btn btn-primary" onclick="saveRename('+stageId+','+posId+')">'+(lang==='ru'?'Сохранить':'Save')+'</button></div>');
  el.contentEditable='true';
  el.style.cssText='outline:1px solid rgba(201,170,124,.5);border-radius:4px;padding:2px 6px;min-width:60px';
  el.focus();
  const range=document.createRange();range.selectNodeContents(el);
  const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
  function finish(){
    const newName=el.textContent.trim()||p.name;
    el.contentEditable='false';el.style.cssText='';
    if(newName!==p.name){
      updateStages(ss=>ss.map(s=>s.id!==stageId?s:{...s,positions:(s.positions||[]).map(pos=>pos.id!==posId?pos:{...pos,name:newName})}));
      renderDetail();showToast(t('objUpdated'));
    }
  }
  el.onblur=finish;
  el.onkeydown=ev=>{if(ev.key==='Enter'){ev.preventDefault();el.blur();}if(ev.key==='Escape'){el.textContent=p.name;el.blur();}};
}
function saveRename(stageId,posId){
  const name=document.getElementById('renameInput')?.value.trim();
  if(!name){showToast(t('enterName'),'err');return;}
  updateStages(ss=>ss.map(s=>s.id!==stageId?s:{...s,positions:(s.positions||[]).map(p=>p.id!==posId?p:{...p,name})}));
  closeModal();renderDetail();showToast(t('objUpdated'));
}

function quickAddWork(stageId,posId){
  showModal('<div class="modal-handle"></div><div class="modal-title"><i class="ph ph-hard-hat"></i> '+(lang==='ru'?'Быстрая работа':lang==='az'?'Tez iş':'Quick work')+'</div>'+
    '<div class="form-group"><label class="form-label">'+(lang==='ru'?'Название':'Name')+'</label><input type="text" id="qwName" placeholder="'+(lang==='ru'?'Например: Копка':'E.g.: Digging')+'"/></div>'+
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px">'+
      '<div><label class="form-label">'+(lang==='ru'?'Договор ₼':'Contract ₼')+'</label><input type="number" id="qwContract" placeholder="0"/></div>'+
      '<div><label class="form-label">'+(lang==='ru'?'Выплачено ₼':'Paid ₼')+'</label><input type="number" id="qwPaid" placeholder="0"/></div>'+
    '</div>'+
    '<div class="form-group"><label class="form-label">'+(lang==='ru'?'Подрядчик':'Contractor')+'</label><input type="text" id="qwContractor" placeholder="'+(lang==='ru'?'Имя или компания':'Name or company')+'"/></div>'+
    '<div style="display:flex;gap:10px">'+
      '<button class="btn btn-secondary" onclick="closeModal()">'+(lang==='ru'?'Отмена':'Cancel')+'</button>'+
      '<button class="btn btn-primary" onclick="saveQuickWork('+stageId+','+posId+')">'+(lang==='ru'?'Добавить':'Add')+'</button>'+
    '</div>');
}
function saveQuickWork(stageId,posId){
  const name=document.getElementById('qwName')?.value.trim();
  if(!name){showToast(t('enterName'),'err');return;}
  const ca=parseFloat(document.getElementById('qwContract')?.value)||0;
  const pd=parseFloat(document.getElementById('qwPaid')?.value)||0;
  const ctr=document.getElementById('qwContractor')?.value.trim()||'';
  updatePos(stageId,posId,p=>({...p,works:[...(p.works||[]),{id:newId(),name,contractAmount:ca,paid:pd,contractor:ctr,phone:'',startDate:'',endDate:'',note:'',done:false}]}));
  autoStageStatus(stageId);
  closeModal();renderDetail();renderDash();
  showToast(t('posAdded'));
}
function addPosition(stageId){
  const name=document.getElementById('newPosName')?.value.trim();if(!name){showToast(t('enterName'),'err');return;}
  updateStages(ss=>ss.map(s=>s.id!==stageId?s:{...s,positions:[...(s.positions||[]),{id:newId(),name,status:'idle',works:[],mats:[]}]}));
  document.getElementById('newPosName').value='';renderDetail();showToast(t('posAdded'));
}

function deletePosConfirm(stageId,posId){const s=stages().find(st=>st.id===stageId);const p=(s?.positions||[]).find(pos=>pos.id===posId);if(!p)return;showModal(`<div class="modal-handle"></div><div class="modal-title">${t('deletePos')} «${p.name}»?</div><p style="color:var(--text2);font-size:14px;margin-bottom:20px">${t('deletePosConfirm')}</p><div style="display:flex;gap:10px"><button class="btn btn-secondary" onclick="closeModal()">${t('cancel')}</button><button class="btn btn-danger" style="flex:1" onclick="deletePos('${stageId}','${posId}')">${t('delete')}</button></div>`);}
function deletePos(stageId,posId){updateStages(ss=>ss.map(s=>s.id!==stageId?s:{...s,positions:(s.positions||[]).filter(p=>p.id!==posId)}));closeModal();renderDetail();showToast(t('posDeleted'));}
function editPosPrompt(stageId,posId){const s=stages().find(st=>st.id===stageId);const p=(s?.positions||[]).find(pos=>pos.id===posId);if(!p)return;showModal(`<div class="modal-handle"></div><div class="modal-title">${t('editPos')}</div><div class="form-group"><label class="form-label">${t('posName')}</label><input type="text" id="epName" value="${p.name.replace(/"/g,'&quot;')}"/></div><div style="display:flex;gap:10px;margin-top:4px"><button class="btn btn-secondary" onclick="closeModal()">${t('cancel')}</button><button class="btn btn-danger btn-sm" onclick="closeThendeletePos('${stageId}','${posId}')">${t('deletePos')}</button><button class="btn btn-primary" style="flex:1" onclick="savePosEdit('${stageId}','${posId}')">${t('save')}</button></div>`);}
function closeThenDeletePos(stageId,posId){closeModal();deletePosConfirm(stageId,posId);}
function savePosEdit(stageId,posId){const name=document.getElementById('epName')?.value.trim();if(!name){showToast(t('enterName'),'err');return;}updateStages(ss=>ss.map(s=>s.id!==stageId?s:{...s,positions:(s.positions||[]).map(p=>p.id!==posId?p:{...p,name})}));closeModal();renderPos();showToast(t('objUpdated'));}
// ── WORK/MAT ACTIONS ──
function updatePos(stageId,posId,fn){updateStages(ss=>ss.map(s=>s.id!==stageId?s:{...s,positions:(s.positions||[]).map(p=>p.id!==posId?p:fn(p))}));}
function addWork(stageId,posId){
  const name=document.getElementById('newWorkName')?.value.trim();
  const ca=parseFloat(document.getElementById('newWorkContract')?.value)||0;
  const pd=parseFloat(document.getElementById('newWorkPaid')?.value)||0;
  const ctr=document.getElementById('newWorkContractor')?.value.trim()||'';
  const phn=document.getElementById('newWorkPhone')?.value.trim()||'';
  const sd=document.getElementById('nwStartVal')?.value||'';
  const ed=document.getElementById('nwEndVal')?.value||'';
  const note=document.getElementById('newWorkNote')?.value.trim()||'';
  if(!name){showToast(t('enterName'),'err');return;}
  if(!ca){showToast(t('enterBudget'),'err');return;}
  updatePos(stageId,posId,p=>({...p,works:[...(p.works||[]),{id:newId(),name,contractAmount:ca,paid:pd,contractor:ctr,phone:phn,startDate:sd,endDate:ed,note,done:false}]}));
  if(ctr)upsertContractor(ctr,phn);
  if(pd>0){
    const rest=ca-pd;
    const restStr=rest>0?' · '+(lang==='ru'?'ост. ':'left ')+fmtShort(rest):'';
    addJournalEntry(db.activeObjectId,'payment',
      (lang==='ru'?'Выплата: ':'Payment: ')+fmtShort(pd)+(ca?' / '+(lang==='ru'?'договор ':'contract ')+fmtShort(ca)+restStr:'')+(name?' · '+name:'')+(ctr?' → '+ctr:''),
      {amount:pd,contract:ca,work:name,contractor:ctr});
    saveDB();
  }
  ['newWorkName','newWorkContract','newWorkPaid','newWorkContractor','newWorkPhone','newWorkNote'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  const sd2=document.getElementById('nwStartDisp');if(sd2){sd2.innerHTML='<i class="ph ph-calendar"></i> '+t('startDate');sd2.classList.remove('has-value');}
  const ed2=document.getElementById('nwEndDisp');if(ed2){ed2.innerHTML='<i class="ph ph-flag"></i> '+t('endDate');ed2.classList.remove('has-value');}
  if(navigator.vibrate)navigator.vibrate(30);
  toggleWorkForm();
  renderPos();renderDetail();renderDashBottom();showToast(t('posAdded'));
}
function addMat(stageId,posId){
  const name=document.getElementById('newMatName')?.value.trim();
  const qty=parseFloat(document.getElementById('newMatQty')?.value)||1;
  const unit=document.getElementById('newMatUnit')?.value||'шт';
  const price=parseFloat(document.getElementById('newMatPrice')?.value)||0;
  const note=document.getElementById('newMatNote')?.value.trim()||'';
  if(!name){showToast(t('enterName'),'err');return;}
  if(!price){showToast(t('enterBudget'),'err');return;}
  updatePos(stageId,posId,p=>({...p,mats:[...(p.mats||[]),{id:newId(),name,qty,unit,price,note,addedAt:Date.now()}]}));
  ['newMatName','newMatPrice','newMatNote'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  const qel=document.getElementById('newMatQty');if(qel)qel.value='1';
  if(navigator.vibrate)navigator.vibrate(30);
  toggleMatForm();
  renderPos();renderDetail();renderDashBottom();showToast(t('posAdded'));
}
function autoStageStatus(stageId){
  const prevStatus=(stages().find(s=>s.id===stageId)||{}).status;
  updateStages(ss=>ss.map(s=>{
    if(s.id!==stageId)return s;
    const pos=s.positions||[];if(!pos.length)return s;
    const allDone=pos.every(p=>p.status==='done');
    const anyActive=pos.some(p=>p.status!=='idle');
    const newStatus=allDone?'done':anyActive?'active':'idle';
    if(newStatus!==prevStatus){
      if(newStatus==='done')addJournalEntry(db.activeObjectId,'stage_done',(lang==='ru'?'Этап завершён: ':'Stage done: ')+(tName(s)||s.name));
      else if(newStatus==='active'&&prevStatus==='idle')addJournalEntry(db.activeObjectId,'stage_active',(lang==='ru'?'Этап начат: ':'Stage started: ')+(tName(s)||s.name));
    }
    return{...s,status:newStatus};
  }));
}
function toggleWork(stageId,posId,workId){
  updatePos(stageId,posId,p=>{
    const works=(p.works||[]).map(w=>w.id!==workId?w:{...w,done:!w.done});
    const anyDone=works.some(w=>w.done);
    const allDone=works.length>0&&works.every(w=>w.done);
    return{...p,works,status:allDone?'done':anyDone?'active':'idle'};
  });
  autoStageStatus(stageId);
  renderPos();renderDetail();renderDashBottom();
  setTimeout(animateNums,50);
}
function deleteWork(stageId,posId,workId){
  const s=stages().find(st=>st.id===stageId);
  const p=(s?.positions||[]).find(pos=>pos.id===posId);
  const w=(p?.works||[]).find(wk=>wk.id===workId);
  if(!w)return;
  showModal('<div class="modal-handle"></div><div class="modal-title">'+(lang==='ru'?'Удалить работу?':lang==='az'?'İşi silin?':'Delete work?')+'</div>'+
    '<p style="color:var(--text2);font-size:14px;margin-bottom:20px">«'+w.name+'»</p>'+
    '<div style="display:flex;gap:10px">'+
      '<button class="btn btn-secondary" onclick="closeModal()">'+t('cancel')+'</button>'+
      '<button class="btn btn-danger" style="flex:1" onclick="confirmDeleteWork('+stageId+','+posId+','+workId+')">'+t('delete')+'</button>'+
    '</div>');
}
function confirmDeleteWork(stageId,posId,workId){
  updatePos(stageId,posId,p=>({...p,works:(p.works||[]).filter(w=>w.id!==workId)}));
  closeModal();renderPos();renderDetail();renderDashBottom();showToast(t('posDeleted'));
}
function deleteMat(stageId,posId,matId){
  const s=stages().find(st=>st.id===stageId);
  const p=(s?.positions||[]).find(pos=>pos.id===posId);
  const m=(p?.mats||[]).find(mt=>mt.id===matId);
  if(!m)return;
  showModal('<div class="modal-handle"></div><div class="modal-title">'+(lang==='ru'?'Удалить материал?':lang==='az'?'Materialı silin?':'Delete material?')+'</div>'+
    '<p style="color:var(--text2);font-size:14px;margin-bottom:20px">«'+m.name+'»</p>'+
    '<div style="display:flex;gap:10px">'+
      '<button class="btn btn-secondary" onclick="closeModal()">'+t('cancel')+'</button>'+
      '<button class="btn btn-danger" style="flex:1" onclick="confirmDeleteMat('+stageId+','+posId+','+matId+')">'+t('delete')+'</button>'+
    '</div>');
}
function confirmDeleteMat(stageId,posId,matId){
  updatePos(stageId,posId,p=>({...p,mats:(p.mats||[]).filter(m=>m.id!==matId)}));
  closeModal();renderPos();renderDetail();renderDashBottom();showToast(t('posDeleted'));
}
function editWorkPrompt(stageId,posId,workId){
  const s=stages().find(st=>st.id===stageId);const p=(s?.positions||[]).find(pos=>pos.id===posId);const w=(p?.works||[]).find(wk=>wk.id===workId);if(!w)return;
  const sDisp=w.startDate?'<i class="ph ph-calendar"></i> '+w.startDate.split('-').reverse().join('.'):'<i class="ph ph-calendar"></i> '+t('startDate');
  const eDisp=w.endDate?'<i class="ph ph-flag"></i> '+w.endDate.split('-').reverse().join('.'):'<i class="ph ph-flag"></i> '+t('endDate');
  showModal(`<div class="modal-handle"></div><div class="modal-title"><i class="ph ph-hard-hat"></i> ${lang==='ru'?'Редактировать работу':lang==='az'?'İşi redaktə et':'Edit work'}</div>
    <div class="form-group"><label class="form-label">${t('workName')}</label><input type="text" id="ewName" value="${w.name.replace(/"/g,'&quot;')}"/></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px">
      <div><label class="form-label">${t('contractAmount')} ₼</label><input type="number" id="ewContract" value="${w.contractAmount||0}"/></div>
      <div><label class="form-label">${t('paid')} ₼</label><input type="number" id="ewPaid" value="${w.paid||0}"/></div>
    </div>
    <div class="form-group">
      <label class="form-label" style="display:flex;align-items:center;justify-content:space-between">${t('contractor')} <button onclick="showContractorPicker('ewContractor','ewPhone')" style="background:none;border:none;color:var(--gold);font-size:12px;font-weight:600;cursor:pointer;font-family:'Mulish',sans-serif;padding:0"><i class="ph ph-user-list"></i> ${lang==='ru'?'Выбрать из списка':'Pick from list'}</button></label>
      <input type="text" id="ewContractor" value="${(w.contractor||'').replace(/"/g,'&quot;')}"/>
    </div>
    <div class="form-group"><label class="form-label">${t('phone')}</label><input type="text" id="ewPhone" value="${(w.phone||'').replace(/"/g,'&quot;')}"/></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:14px">
      <div><label class="form-label" style="font-size:10px;display:block;margin-bottom:6px">${t('startDate')}</label><div class="drum-date-display ${w.startDate?'has-value':''}" id="ewStartDisp" onclick="pickEwDate('ewStart')" style="padding:8px 10px;font-size:12px;cursor:pointer">${sDisp}</div><input type="hidden" id="ewStartVal" value="${w.startDate||''}"/></div>
      <div><label class="form-label" style="font-size:10px;display:block;margin-bottom:6px">${t('endDate')}</label><div class="drum-date-display ${w.endDate?'has-value':''}" id="ewEndDisp" onclick="pickEwDate('ewEnd')" style="padding:8px 10px;font-size:12px;cursor:pointer">${eDisp}</div><input type="hidden" id="ewEndVal" value="${w.endDate||''}"/></div>
    </div>
    <div class="form-group"><label class="form-label">${t('note')}</label><input type="text" id="ewNote" value="${(w.note||'').replace(/"/g,'&quot;')}"/></div>
    <div style="display:flex;gap:10px;margin-top:4px"><button class="btn btn-secondary" onclick="closeModal()">${t('cancel')}</button><button class="btn btn-primary" onclick="saveWorkEdit('${stageId}','${posId}','${workId}')">${t('save')}</button></div>`);
}
function pickEwDate(f){const hidId=f==='ewStart'?'ewStartVal':'ewEndVal';openDrumPicker(f,document.getElementById(hidId)?.value||'');}
function quickPayWork(stageId,posId,workId){
  const s=stages().find(st=>st.id===stageId);
  const p=(s?.positions||[]).find(pos=>pos.id===posId);
  const w=(p?.works||[]).find(wk=>wk.id===workId);
  if(!w)return;
  const unpaid=Math.max(0,(w.contractAmount||0)-(w.paid||0));
  showModal(`<div class="modal-handle"></div>
    <div class="modal-title"><i class="ph ph-coins"></i> ${lang==='ru'?'Добавить выплату':'Add payment'}</div>
    <div style="font-size:13px;color:var(--text2);margin-bottom:14px">${w.name}${w.contractor?' · '+w.contractor:''}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
      <div style="background:var(--bg3);border-radius:10px;padding:10px;text-align:center">
        <div style="font-size:9px;color:var(--text3);text-transform:uppercase;margin-bottom:4px">${lang==='ru'?'Договор':'Contract'}</div>
        <div style="font-size:13px;font-weight:700">${fmtShort(w.contractAmount||0)}</div>
      </div>
      <div style="background:var(--bg3);border-radius:10px;padding:10px;text-align:center">
        <div style="font-size:9px;color:var(--text3);text-transform:uppercase;margin-bottom:4px">${lang==='ru'?'Остаток':'Remaining'}</div>
        <div style="font-size:13px;font-weight:700;color:${unpaid>0?'var(--red)':'var(--green)'}">${fmtShort(unpaid)}</div>
      </div>
    </div>
    <div class="form-group"><label class="form-label">${lang==='ru'?'Сумма выплаты':'Amount'} ₼</label>
      <input type="number" id="quickPayAmt" placeholder="0" value="${unpaid||''}"/>
    </div>
    <div style="display:flex;gap:8px;margin-top:4px">
      <button class="btn btn-secondary" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn btn-primary" style="flex:1" onclick="confirmQuickPay('${stageId}','${posId}','${workId}')">${lang==='ru'?'Выплатить':'Pay'}</button>
    </div>`);
  setTimeout(()=>document.getElementById('quickPayAmt')?.focus(),100);
}
function confirmQuickPay(stageId,posId,workId){
  const amt=parseFloat(document.getElementById('quickPayAmt')?.value)||0;
  if(!amt){showToast(t('enterBudget'),'err');return;}
  const s=stages().find(st=>st.id===stageId);
  const p=(s?.positions||[]).find(pos=>pos.id===posId);
  const w=(p?.works||[]).find(wk=>wk.id===workId);
  if(!w)return;
  const newPaid=(w.paid||0)+amt;
  const payEntry={amount:amt,ts:Date.now(),contractor:w.contractor||'',name:w.name||''};
  updatePos(stageId,posId,p=>({...p,works:(p.works||[]).map(wk=>wk.id!==workId?wk:{...wk,paid:newPaid,paymentHistory:[...(wk.paymentHistory||[]),payEntry]})}));
  const rest=Math.max(0,(w.contractAmount||0)-newPaid);
  addJournalEntry(db.activeObjectId,'payment',
    (lang==='ru'?'Выплата: ':'Payment: ')+fmtShort(amt)+
    (w.contractAmount?' / '+(lang==='ru'?'договор ':'contract ')+fmtShort(w.contractAmount)+(rest>0?' · '+(lang==='ru'?'ост. ':'left ')+fmtShort(rest):''):'')+
    (w.name?' · '+w.name:'')+(w.contractor?' → '+w.contractor:''),
    {amount:amt,contract:w.contractAmount,work:w.name,contractor:w.contractor});
  if(w.contractor)upsertContractor(w.contractor,w.phone||'');
  saveDB();
  closeModal();renderPos();renderDetail();renderDashBottom();
  showToast((lang==='ru'?'Выплачено: ':'Paid: ')+fmtShort(amt));
}
function saveWorkEdit(stageId,posId,workId){
  const name=document.getElementById('ewName')?.value.trim();if(!name){showToast(t('enterName'),'err');return;}
  const newPaid=parseFloat(document.getElementById('ewPaid')?.value)||0;
  const ctr=document.getElementById('ewContractor')?.value.trim()||'';
  // Получаем старое значение paid для сравнения
  const oldWork=(stages().find(s=>s.id===stageId)?.positions||[]).find(p=>p.id===posId)?.works?.find(w=>w.id===workId);
  const oldPaid=oldWork?.paid||0;
  const patch={name,contractAmount:parseFloat(document.getElementById('ewContract')?.value)||0,paid:newPaid,contractor:ctr,phone:document.getElementById('ewPhone')?.value.trim()||'',startDate:document.getElementById('ewStartVal')?.value||'',endDate:document.getElementById('ewEndVal')?.value||'',note:document.getElementById('ewNote')?.value.trim()||''};
  // Редактирование поля «Выплачено» — ручная корректировка суммы, не фиксируем как платёж
  // Реальные платежи записываются только через кнопку «+ Выплата»
  updatePos(stageId,posId,p=>({...p,works:(p.works||[]).map(w=>w.id!==workId?w:{...w,...patch})}));
  // Логируем если выплата изменилась
  if(newPaid!==oldPaid&&newPaid>0){
    const diff=newPaid-oldPaid;
    const wName=patch.name||'';
    const ca=patch.contractAmount||0;
    const rest=Math.max(0,ca-newPaid);
    const restStr=rest>0?' · '+(lang==='ru'?'ост. ':'left ')+fmtShort(rest):'';
    // Всегда логируем как корректировку (через редактирование, не быструю выплату)
    const text=(lang==='ru'?'Корректировка выплаты: ':'Payment corrected: ')+fmtShort(newPaid)+(ca?' / '+(lang==='ru'?'договор ':'contract ')+fmtShort(ca)+restStr:'')+(wName?' · '+wName:'')+(ctr?' → '+ctr:'');
    addJournalEntry(db.activeObjectId,'payment_adjust',text,{amount:newPaid,contractor:ctr});
  saveDB();
  }
  closeModal();renderPos();renderDetail();renderDashBottom();showToast(t('objUpdated'));
}
function editMatPrompt(stageId,posId,matId){const s=stages().find(st=>st.id===stageId);const p=(s?.positions||[]).find(pos=>pos.id===posId);const m=(p?.mats||[]).find(mt=>mt.id===matId);if(!m)return;const UNITS=['шт','м²','м³','п.м.','кг','мешок','л'];showModal(`<div class="modal-handle"></div><div class="modal-title">🧱 ${t('editPos')}</div><div class="form-group"><label class="form-label">${t('matName')}</label><input type="text" id="emName" value="${m.name.replace(/"/g,'&quot;')}"/></div><div class="form-group"><label class="form-label">${t('qty')} / ${t('unit')}</label><div style="display:grid;grid-template-columns:1fr 80px 1fr;align-items:center;gap:6px"><input type="number" id="emQty" value="${m.qty||1}"/><select id="emUnit" style="background:rgba(255,255,255,.05);border:1px solid var(--border2);color:var(--text);border-radius:10px;padding:10px 6px;font-family:'Mulish',sans-serif;font-size:13px;outline:none;-webkit-appearance:none;text-align:center">${UNITS.map(u=>`<option value="${u}"${(m.unit||'шт')===u?' selected':''}>${u}</option>`).join('')}</select><input type="number" id="emPrice" value="${m.price||0}"/></div></div><div class="form-group"><label class="form-label">${t('note')}</label><input type="text" id="emNote" value="${(m.note||'').replace(/"/g,'&quot;')}"/></div><div style="display:flex;gap:10px;margin-top:4px"><button class="btn btn-secondary" onclick="closeModal()">${t('cancel')}</button><button class="btn btn-primary" onclick="saveMatEdit('${stageId}','${posId}','${matId}')">${t('save')}</button></div>`);}
function saveMatEdit(stageId,posId,matId){const name=document.getElementById('emName')?.value.trim();if(!name){showToast(t('enterName'),'err');return;}const patch={name,qty:parseFloat(document.getElementById('emQty')?.value)||1,unit:document.getElementById('emUnit')?.value||'шт',price:parseFloat(document.getElementById('emPrice')?.value)||0,note:document.getElementById('emNote')?.value.trim()||'',addedAt:Date.now()};updatePos(stageId,posId,p=>({...p,mats:(p.mats||[]).map(m=>m.id!==matId?m:{...m,...patch})}));closeModal();renderPos();renderDetail();renderDashBottom();showToast(t('objUpdated'));}
