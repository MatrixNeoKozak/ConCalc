// ── I18N ──
const LANGS={
az:{appName:'Construct',myObjects:'Mənim obyektlərim',objects:'OBYEKTLƏRİM',newObject:'＋ Yeni obyekt',pdfExport:'📄 PDF export',dataStored:'💾 Məlumatlar bu cihazda saxlanılır',totalBudget:'Ümumi büdcə',budgetNotSet:'Büdcə təyin edilməyib',budgetOver:'⚠️ Xərclər büdcəni keçir',budgetLeft:'Qalıq',setBudget:'Büdcəni ••• bölməsindən təyin edin',smeta:'Smeta (plan)',fact:'Xərcləndi',stages:'TİKİNTİ MƏRHƏLƏLƏRİ',factLabel:'xərcləndi',smetaLabel:'Smeta',factShort:'Xərcləndi',remainder:'Qalıq',debt:'Ödəniləcək',budget:'Büdcə',addStage:'Yeni mərhələ',editStage:'Mərhələni redaktə et',stageName:'Ad',stageNamePh:'Məs: Fasad',stageIcon:'İkon',stageColor:'Rəng',stageHint:'💡 Mərhələ büdcəsi mövqelərin cəmindən avtomatik hesablanır.',save:'Saxla',cancel:'Ləğv et',create:'Yarat',delete:'Sil',deleteStage:'Mərhələni sil',deleteStageConfirm:'Mərhələ və bütün mövqelər silinəcək.',addPos:'Mövqe əlavə et',posName:'Mövqenin adı',posNamePh:'Məs: Qəlib',statusIdle:'Başlamadı',statusActive:'Davam edir',statusDone:'Tamamlandı',positions:'Mövqelər',posAdded:'Əlavə edildi',posDeleted:'Silindi',editPos:'Mövqeni redaktə et',deletePos:'Mövqeni sil',deletePosConfirm:'Bütün işlər və materiallar silinəcək.',addWork:'👷 İş əlavə et',addMat:'🧱 Material əlavə et',contractAmount:'Müqavilə məbləği',paid:'Ödənildi',unpaid:'Qalıq',contractor:'Podratçı',contractorPh:'Məs: İvan',phone:'Telefon',phonePh:'+994 50 000 00 00',startDate:'Başlama tarixi',endDate:'Bitmə tarixi',note:'Qeyd',notePh:'Əlavə məlumat...',qty:'Miqdar',price:'Qiymət',unit:'Ölçü',unitPcs:'əd',unitM2:'m²',unitM3:'m³',unitLm:'x.m.',unitKg:'kq',unitBag:'kisə',unitL:'l',typeWork:'İş',typeMat:'Material',stageAdded:'Mərhələ əlavə edildi',stageUpdated:'Mərhələ yeniləndi',stageDeleted:'Mərhələ silindi',objCreated:'Obyekt yaradıldı',objUpdated:'Yadda saxlanıldı',objDeleted:'Obyekt silindi',enterName:'Ad daxil edin',enterBudget:'Məbləğ daxil edin',pdfOpening:'PDF açılır...',cantDeleteLast:'Son obyekti silmək olmaz',newObj:'Yeni obyekt',editObj:'Obyekti redaktə et',objName:'Ad',objNamePh:'Bağ evi, Qaraj...',objBudget:'Ümumi büdcə (₼)',objIcon:'İkon',deleteObj:'Obyekti sil',deleteObjConfirm:'Bütün məlumatlar silinəcək.',reportTitle:'Tikinti büdcəsi hesabatı',backBtn:'Geri',shareOfSmeta:'smeta payı',pctDone:'tamamlandı',stagesTitle:'Tikinti mərhələləri',noStages:'Mərhələ yoxdur. + düyməsinə basın',importJson:'İdxal JSON',importSuccess:'Məlumatlar idxal edildi',importError:'Yanlış fayl formatı',install:'Ev ekranına əlavə et',installHint:'Safari → Paylaş → «Ev ekranına əlavə et»',installBtn:'Quraşdır',workName:'İşin adı',matName:'Materialın adı'},
ru:{appName:'Construct',myObjects:'Мои объекты',objects:'МОИ ОБЪЕКТЫ',newObject:'＋ Новый объект',pdfExport:'📄 PDF экспорт',dataStored:'💾 Данные хранятся на устройстве',totalBudget:'Общий бюджет',budgetNotSet:'Бюджет не задан',budgetOver:'⚠️ Потрачено превышает бюджет',budgetLeft:'Остаток',setBudget:'Задайте бюджет во вкладке •••',smeta:'Смета (план)',fact:'Потрачено',stages:'ЭТАПЫ СТРОИТЕЛЬСТВА',factLabel:'потрачено',smetaLabel:'Смета',factShort:'Потрачено',remainder:'Остаток',debt:'К выплате',budget:'Бюджет',addStage:'Новый этап',editStage:'Редактировать этап',stageName:'Название',stageNamePh:'Например: Фасад',stageIcon:'Иконка',stageColor:'Цвет',stageHint:'💡 Бюджет этапа считается автоматически из позиций.',save:'Сохранить',cancel:'Отмена',create:'Создать',delete:'Удалить',deleteStage:'Удалить этап',deleteStageConfirm:'Этап и все позиции будут удалены.',addPos:'Добавить позицию',posName:'Название позиции',posNamePh:'Например: Опалубка',statusIdle:'Не начата',statusActive:'В процессе',statusDone:'Завершена',positions:'Позиции',posAdded:'Добавлено',posDeleted:'Удалено',editPos:'Редактировать позицию',deletePos:'Удалить позицию',deletePosConfirm:'Все работы и материалы будут удалены.',addWork:'👷 Добавить работу',addMat:'🧱 Добавить материал',contractAmount:'Сумма договора',paid:'Выплачено',unpaid:'Остаток',contractor:'Подрядчик',contractorPh:'Напр: Иван, "СтройГрупп"',phone:'Телефон',phonePh:'+7 000 000-00-00',startDate:'Дата начала',endDate:'Дата окончания',note:'Заметка',notePh:'Дополнительная информация...',qty:'Количество',price:'Цена',unit:'Ед. изм.',unitPcs:'шт',unitM2:'м²',unitM3:'м³',unitLm:'п.м.',unitKg:'кг',unitBag:'мешок',unitL:'л',typeWork:'Работа',typeMat:'Материал',stageAdded:'Этап добавлен',stageUpdated:'Этап обновлён',stageDeleted:'Этап удалён',objCreated:'Объект создан',objUpdated:'Сохранено',objDeleted:'Объект удалён',enterName:'Введите название',enterBudget:'Введите сумму',pdfOpening:'Открываю PDF...',cantDeleteLast:'Нельзя удалить единственный объект',newObj:'Новый объект',editObj:'Редактировать объект',objName:'Название',objNamePh:'Дача, Гараж, Квартира...',objBudget:'Общий бюджет (₼)',objIcon:'Иконка',deleteObj:'Удалить объект',deleteObjConfirm:'Все данные будут удалены навсегда.',reportTitle:'Отчёт о бюджете строительства',backBtn:'Назад',shareOfSmeta:'доля в смете',pctDone:'выполнено',stagesTitle:'Этапы строительства',noStages:'Нет этапов. Нажмите + чтобы добавить',importJson:'Импорт JSON',importSuccess:'Данные импортированы',importError:'Неверный формат файла',install:'Установить на рабочий стол',installHint:'Safari → Поделиться → «На экран "Домой"»',installBtn:'Установить',workName:'Название работы',matName:'Название материала'},
en:{appName:'Construct',myObjects:'My projects',objects:'MY PROJECTS',newObject:'＋ New project',pdfExport:'📄 Export PDF',dataStored:'💾 Data stored on this device',totalBudget:'Total budget',budgetNotSet:'Not set',budgetOver:'⚠️ Spent exceeds budget',budgetLeft:'Remaining',setBudget:'Set budget in ••• tab',smeta:'Estimate (plan)',fact:'Spent',stages:'CONSTRUCTION STAGES',factLabel:'spent',smetaLabel:'Estimate',factShort:'Spent',remainder:'Left',debt:'To pay',budget:'Budget',addStage:'New stage',editStage:'Edit stage',stageName:'Name',stageNamePh:'E.g.: Facade',stageIcon:'Icon',stageColor:'Color',stageHint:'💡 Stage budget is calculated automatically from positions.',save:'Save',cancel:'Cancel',create:'Create',delete:'Delete',deleteStage:'Delete stage',deleteStageConfirm:'Stage and all positions will be permanently deleted.',addPos:'Add position',posName:'Position name',posNamePh:'E.g.: Formwork',statusIdle:'Not started',statusActive:'In progress',statusDone:'Completed',positions:'Positions',posAdded:'Added',posDeleted:'Deleted',editPos:'Edit position',deletePos:'Delete position',deletePosConfirm:'All works and materials will be deleted.',addWork:'👷 Add labour',addMat:'🧱 Add material',contractAmount:'Contract amount',paid:'Paid',unpaid:'Remaining',contractor:'Contractor',contractorPh:'E.g.: John, "BuildCo"',phone:'Phone',phonePh:'+1 000-000-0000',startDate:'Start date',endDate:'End date',note:'Note',notePh:'Additional info...',qty:'Quantity',price:'Price',unit:'Unit',unitPcs:'pcs',unitM2:'m²',unitM3:'m³',unitLm:'l.m.',unitKg:'kg',unitBag:'bag',unitL:'l',typeWork:'Labour',typeMat:'Material',stageAdded:'Stage added',stageUpdated:'Stage updated',stageDeleted:'Stage deleted',objCreated:'Project created',objUpdated:'Saved',objDeleted:'Project deleted',enterName:'Enter name',enterBudget:'Enter amount',pdfOpening:'Opening PDF...',cantDeleteLast:'Cannot delete the only project',newObj:'New project',editObj:'Edit project',objName:'Name',objNamePh:'Cottage, Garage...',objBudget:'Total budget (₼)',objIcon:'Icon',deleteObj:'Delete project',deleteObjConfirm:'All data will be permanently deleted.',reportTitle:'Construction budget report',backBtn:'Back',shareOfSmeta:'share of estimate',pctDone:'completed',stagesTitle:'Construction stages',noStages:'No stages. Tap + to add',importJson:'Import JSON',importSuccess:'Data imported',importError:'Invalid file format',install:'Add to home screen',installHint:'Safari → Share → "Add to Home Screen"',installBtn:'Install',workName:'Work name',matName:'Material name'}
};
let lang=localStorage.getItem('isapp_lang')||'ru';
const t=k=>LANGS[lang][k]||LANGS['ru'][k]||k;
// Хелпер для 3 языков без ключа
const l3=(ru,az,en)=>lang==='az'?az:lang==='en'?en:ru;
// ── FORMAT ──
const fmt=n=>{try{return new Intl.NumberFormat('az-AZ',{style:'currency',currency:'AZN',maximumFractionDigits:0}).format(n);}catch{return Math.round(n).toLocaleString()+' ₼';}};
const fmtShort=n=>{const abs=Math.abs(n),s=n<0?'−':'';if(abs>=1e6)return s+(abs/1e6).toFixed(1).replace('.0','')+' млн ₼';return fmt(n);};
// ── DATA SCHEMA v9 ──
// Object → Stage → Position{id,name,status,works[],mats[]}
// Work:{id,name,contractAmount,paid,contractor,phone,startDate,endDate,note,done}
// Mat:{id,name,qty,unit,price,note}
const STORE_KEY='isapp_v9';
const IDB_NAME='tikinti_db';
const IDB_STORE='data';
const IDB_KEY='main';

// ── IndexedDB ──
let _idb=null;

function openIDB(){
  return new Promise((resolve,reject)=>{
    if(_idb){resolve(_idb);return;}
    const req=indexedDB.open(IDB_NAME,1);
    req.onupgradeneeded=e=>{e.target.result.createObjectStore(IDB_STORE);};
    req.onsuccess=e=>{_idb=e.target.result;resolve(_idb);};
    req.onerror=e=>reject(e);
  });
}
function idbSave(data){
  openIDB().then(db=>{
    const tx=db.transaction(IDB_STORE,'readwrite');
    tx.objectStore(IDB_STORE).put(JSON.stringify(data),IDB_KEY);
  }).catch(e=>console.warn('IDB save error:',e));
  // fallback
  try{localStorage.setItem(STORE_KEY,JSON.stringify(data));}catch(e){}
}
function idbLoad(){
  return openIDB().then(db=>new Promise((resolve,reject)=>{
    const req=db.transaction(IDB_STORE,'readonly').objectStore(IDB_STORE).get(IDB_KEY);
    req.onsuccess=e=>resolve(e.target.result?JSON.parse(e.target.result):null);
    req.onerror=e=>reject(e);
  }));
}
const DEFAULT_OBJECT={id:1,name:'Мой дом',icon:'🏠',totalBudget:0,stages:[]};
function tName(o){if(!o)return'';return o['name_'+lang]||o.name_ru||o.name||'';}
function migrateV8toV9(old){
  const db={objects:[],activeObjectId:old.activeObjectId};
  (old.objects||[]).forEach(o=>{
    const no={id:o.id,name:tName(o)||'Object',icon:o.icon||'🏠',totalBudget:o.totalBudget||0,stages:[]};
    (o.stages||[]).forEach(s=>{
      const ns={id:s.id,name:tName(s)||'Stage',icon:s.icon||'🏗',color:s.color||'#C9AA7C',status:s.status||'idle',positions:[]};
      (s.items||[]).forEach(item=>{
        const pos={id:newId(),name:tName(item)||item.name||'Позиция',status:item.done?'done':'idle',works:[],mats:[]};
        if(item.type==='mat'){pos.mats.push({id:newId(),name:tName(item)||item.name||'',qty:item.qty||1,unit:item.unit||'шт',price:item.price||0,note:item.note||''});}
        else{pos.works.push({id:newId(),name:tName(item)||item.name||'',contractAmount:item.contractAmount||item.price||0,paid:item.paid||0,contractor:item.contractor||'',phone:item.phone||'',startDate:item.startDate||'',endDate:item.endDate||'',note:item.note||'',done:item.done||false});}
        ns.positions.push(pos);
      });
      no.stages.push(ns);
    });
    db.objects.push(no);
  });
  return db;
}
function loadDBFallback(){
  try{
    const d=JSON.parse(localStorage.getItem(STORE_KEY));
    if(d&&d.objects&&(d.objects[0]?.stages?.length===0||d.objects[0]?.stages?.[0]?.positions))return d;
    const d8=JSON.parse(localStorage.getItem('isapp_v8'));
    if(d8&&d8.objects){const m=migrateV8toV9(d8);return m;}
  }catch(e){console.warn(e);}
  return{objects:[],activeObjectId:null};
}
function loadDB(){
  // Синхронно из localStorage пока IDB не загрузится
  return loadDBFallback();
}
let _storageSource='localStorage';
// Нормализация всех ID в строки (newId() возвращает число, а onclick передаёт строку)
function normalizeIds(data){
  if(!data||!data.objects)return data;
  const sid=v=>(v==null?'':String(v));
  data.activeObjectId=sid(data.activeObjectId)||null;
  data.objects=(data.objects||[]).map(o=>({
    ...o,id:sid(o.id),
    stages:(o.stages||[]).map(s=>({
      ...s,id:sid(s.id),
      positions:(s.positions||[]).map(p=>({
        ...p,id:sid(p.id),
        works:(p.works||[]).map(w=>({...w,id:sid(w.id)})),
        mats:(p.mats||[]).map(m=>({...m,id:sid(m.id)}))
      }))
    }))
  }));
  return data;
}
function initDB(){
  idbLoad().then(idbData=>{
    if(idbData&&idbData.objects&&idbData.objects.length>0){
      db=normalizeIds(idbData);
      _storageSource='IndexedDB';
    } else {
      const fallback=loadDBFallback();
      db=normalizeIds(fallback);
      _storageSource='localStorage→IDB';
      idbSave(db);
    }
    renderDash();setTimeout(initCarouselDots,100);
    updateStorageBadge();
  }).catch(e=>{
    console.warn('IDB load failed, using localStorage:',e);
    db=normalizeIds(loadDBFallback());
    _storageSource='localStorage (IDB error)';
    renderDash();setTimeout(initCarouselDots,100);
    updateStorageBadge();
  });
}
function updateStorageBadge(){
  const el=document.getElementById('storageBadge');
  if(el)el.textContent='💾 '+_storageSource;
}
function saveDB(){idbSave(db);updateTabLabels();localStorage.setItem('db_updated',String(Date.now()));cloudSave();}

// ── FIREBASE CLOUD ──
let _fbUser=null;
let _cloudSaveTimer=null;

function cloudSave(){
  if(!_fbUser)return;
  // Дебаунс — не чаще раза в 3 секунды
  clearTimeout(_cloudSaveTimer);
  _cloudSaveTimer=setTimeout(async()=>{
    try{
      await _fbDb.collection('users').doc(_fbUser.uid).set({
        data:JSON.stringify(db),
        updated:Date.now(),
        version:1
      });
    }catch(e){console.warn('Cloud save failed:',e.message);}
  },3000);
}

async function cloudLoad(){
  if(!_fbUser)return null;
  try{
    const doc=await _fbDb.collection('users').doc(_fbUser.uid).get();
    if(doc.exists()){
      const d=doc.data();
      return{data:JSON.parse(d.data),updated:d.updated};
    }
  }catch(e){console.warn('Cloud load failed:',e.message);}
  return null;
}

async function signInWithGoogle(){
  try{
    const provider=new firebase.auth.GoogleAuthProvider();
    await _fbAuth.signInWithPopup(provider);
  }catch(e){showToast('Ошибка входа: '+e.message,'err');}
}

function signOut(){
  _fbAuth.signOut();
  _fbUser=null;
  renderMore();
  showToast(lang==='ru'?'Вышли из аккаунта':'Signed out');
}

// Слушаем статус авторизации
_fbAuth.onAuthStateChanged(async user=>{
  _fbUser=user;
  if(user){
    // Пробуем загрузить облачные данные
    const cloud=await cloudLoad();
    if(cloud){
      const localUpdated=parseInt(localStorage.getItem('db_updated')||'0');
      if(cloud.updated>localUpdated&&cloud.data.objects?.length>0){
        // Облако новее — берём его
        db=normalizeIds(cloud.data);
        idbSave(db);
        localStorage.setItem('db_updated',String(cloud.updated));
        renderDash();setTimeout(initCarouselDots,150);
        showToast(lang==='ru'?'Данные синхронизированы ☁️':'Synced from cloud ☁️');
      } else if(db.objects?.length>0){
        // Локальные данные новее — пушим в облако
        cloudSave();
      }
    } else if(db.objects?.length>0){
      // Аккаунт новый — заливаем локальные данные
      cloudSave();
    }
    updateCloudBadge();
    renderMore();
  } else {
    updateCloudBadge();
  }
});

function updateCloudBadge(){
  const badge=document.getElementById('cloudBadge');
  if(!badge)return;
  badge.textContent=_fbUser?'☁️ '+(_fbUser.displayName||_fbUser.email):'—';
}

// ── ЖУРНАЛ ──
function addJournalEntry(objId,type,text,meta){
  const o=db.objects.find(x=>x.id==objId);
  if(!o)return;
  if(!o.journal)o.journal=[];
  o.journal.unshift({id:newId(),ts:Date.now(),type,text,meta:meta||{}});
  if(o.journal.length>200)o.journal=o.journal.slice(0,200);
}
const JOURNAL_ICONS={note:'<i class="ph ph-note-pencil"></i>',payment:'<i class="ph ph-coins"></i>',payment_adjust:'<i class="ph ph-pencil"></i>',stage_done:'<i class="ph ph-check-circle"></i>',stage_active:'<i class="ph ph-hammer"></i>',stage_created:'<i class="ph ph-plus-circle"></i>',work_added:'<i class="ph ph-hard-hat"></i>',mat_added:'<i class="ph ph-package"></i>'};
const JOURNAL_COLORS={note:'var(--gold)',payment:'var(--green)',payment_adjust:'var(--text2)',stage_done:'var(--green)',stage_active:'var(--blue)',stage_created:'var(--gold)',work_added:'var(--blue)',mat_added:'var(--gold)'};
function goJournal(){
  // Скрываем текущую страницу (дашборд или аналитику)
  ['pageDash','pageAnalytics','pageMasters','pageProjects','pageMore'].forEach(pg=>{
    const el=document.getElementById(pg);
    if(el&&!el.classList.contains('page-hidden-right'))el.classList.add('page-hidden-left');
  });
  document.getElementById('pageJournal').classList.remove('page-hidden-right');
  renderJournal();
}
function renderJournal(){
  const o=curObj();if(!o)return;
  const entries=o.journal||[];
  const el=document.getElementById('journalContent');if(!el)return;
  el.innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;padding:16px 16px 8px;position:sticky;top:0;background:var(--bg);z-index:5">
      <button class="back-btn" onclick="goBackJournal()"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><polyline points="11,4 6,9 11,14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${t('backBtn')}</button>
      <div style="flex:1;font-family:'Unbounded',sans-serif;font-size:13px;font-weight:700">${lang==='ru'?'Журнал':'Journal'} · ${tName(o)||o.name}</div>
    </div>
    <div style="padding:0 16px">
      <!-- Форма добавления -->
      <div style="background:var(--bg2);border:1px solid var(--border);border-radius:16px;padding:14px;margin-bottom:20px">
        <div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:.7px;margin-bottom:6px"><i class="ph ph-note-pencil"></i> ${lang==='ru'?'Новая запись':'New entry'}</div>
        <div style="font-size:11px;color:var(--text3);margin-bottom:8px">
          ${lang==='ru'?'Совет: напишите':'Tip:'} <span style="color:var(--gold);font-weight:600">@Имя 50000</span> ${lang==='ru'?'для быстрой выплаты':'to log a payment'}
        </div>
        <div style="position:relative">
          <textarea id="journalNoteInput" placeholder="${lang==='ru'?'Что произошло? Или @Мастер сумма — для выплаты':'What happened? Or @Master amount for payment'}" oninput="journalInputHint(this)" style="width:100%;min-height:72px;resize:none;background:transparent;border:none;color:var(--text);font-family:'Mulish',sans-serif;font-size:14px;outline:none;line-height:1.5;-webkit-user-select:text;user-select:text"></textarea>
          <div id="journalHintBox" style="display:none;margin-top:4px;background:var(--bg3);border:1px solid var(--border);border-radius:10px;overflow:hidden"></div>
          <div id="journalActionPreview" style="display:none;font-size:12px;color:var(--green);margin-top:6px;padding:6px 10px;background:rgba(128,200,154,.08);border-radius:8px;border:1px solid rgba(128,200,154,.2)"></div>
        </div>
        <div style="display:flex;justify-content:flex-end;margin-top:8px">
          <button onclick="addJournalNote()" class="btn btn-sm" style="background:rgba(201,170,124,.15);color:var(--gold);border:1px solid rgba(201,170,124,.3);padding:7px 16px">${lang==='ru'?'Записать':'Save'}</button>
        </div>
      </div>
      <!-- Лента событий -->
      ${entries.length?entries.map(e=>{
        const d=new Date(e.ts);
        const dateStr=d.toLocaleDateString('ru-RU',{day:'2-digit',month:'short'})+' '+d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});
        const icon=JOURNAL_ICONS[e.type]||'<i class="ph ph-info"></i>';
        const color=JOURNAL_COLORS[e.type]||'var(--text3)';
        return`<div style="display:flex;gap:12px;margin-bottom:16px;animation:fadeUp .3s ease both">
          <div style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,.05);border:1px solid var(--border);display:flex;align-items:center;justify-content:center;font-size:15px;color:${color};flex-shrink:0;margin-top:2px">${icon}</div>
          <div style="flex:1;min-width:0">
            <div style="font-size:13px;line-height:1.5;margin-bottom:3px">${e.text}</div>
            <div style="font-size:11px;color:var(--text3)">${dateStr}</div>
          </div>
          ${e.type==='note'?`<button onclick="deleteJournalEntry(${e.id})" style="background:none;border:none;color:var(--text3);font-size:16px;cursor:pointer;padding:4px;align-self:flex-start"><i class="ph ph-x"></i></button>`:''}
        </div>`;
      }).join(''):`<div style="text-align:center;padding:48px 0;color:var(--text3)"><i class="ph ph-list" style="font-size:36px;display:block;margin-bottom:12px"></i>${lang==='ru'?'Журнал пока пуст':'Journal is empty'}</div>`}
    </div>`;
}
function goBackJournal(){
  document.getElementById('pageJournal').classList.add('page-hidden-right');
  // Возвращаемся на страницу которая была скрыта
  const prevPages=['pageDash','pageAnalytics','pageMasters','pageProjects','pageMore'];
  let returned=false;
  prevPages.forEach(pg=>{
    const el=document.getElementById(pg);
    if(el&&el.classList.contains('page-hidden-left')){
      el.classList.remove('page-hidden-left');
      if(pg==='pageAnalytics'){renderAnalytics();}
      else if(pg==='pageDash'){renderDash();setTimeout(initCarouselDots,150);}
      returned=true;
    }
  });
  if(!returned){renderAnalytics();}
}
function journalInputHint(inp){
  const val=inp.value;
  const hint=document.getElementById('journalHintBox');
  const preview=document.getElementById('journalActionPreview');
  if(!hint||!preview)return;
  // Парсим @Имя [сумма]
  const match=val.match(/^@(\S*)\s*(\d+)?/);
  if(match){
    const nameQ=match[1].toLowerCase();
    const amount=match[2]?parseInt(match[2]):null;
    // Автодополнение по подрядчикам
    if(!nameQ){
      const ctrs=loadContractors().slice(0,5);
      hint.style.display=ctrs.length?'block':'none';
      hint.innerHTML=ctrs.map(c=>`<div onclick="document.getElementById('journalNoteInput').value='@${c.name} ';journalInputHint(document.getElementById('journalNoteInput'))" style="padding:9px 14px;cursor:pointer;font-size:13px;border-bottom:1px solid var(--border)"><span style="color:var(--gold)">@</span>${c.name}<span style="font-size:11px;color:var(--text3);margin-left:8px">${c.specialization||''}</span></div>`).join('');
      preview.style.display='none';
    } else {
      // Нашли подрядчика
      const ctr=loadContractors().find(c=>c.name.toLowerCase().startsWith(nameQ));
      if(ctr&&amount){
        hint.style.display='none';
        const stats=getContractorStats(ctr.name);
        preview.style.display='block';
        preview.innerHTML=`<i class="ph ph-coins"></i> ${lang==='ru'?'Выплата':'Payment'} <b>${fmtShort(amount)}</b> → <b>${ctr.name}</b>${stats.debt>0?' · '+lang==='ru'?'долг':'debt'+' '+fmtShort(stats.debt):''}`;
      } else if(ctr){
        hint.style.display='none';
        preview.style.display='block';
        const stats=getContractorStats(ctr.name);
        preview.innerHTML=`<i class="ph ph-user"></i> ${ctr.name} · ${lang==='ru'?'долг':'debt'}: <b style="color:${stats.debt>0?'var(--red)':'var(--green)'}">${fmtShort(stats.debt)}</b> · ${lang==='ru'?'выплачено':'paid'}: ${fmtShort(stats.paid)} · ${lang==='ru'?'добавьте сумму для выплаты':'add amount to pay'}`;
      } else {
        hint.style.display='none';
        preview.style.display='none';
      }
    }
  } else {
    hint.style.display='none';
    preview.style.display='none';
  }
}
function homeAddNote(){
  const inp=document.getElementById('homeQuickNote');
  const text=inp?.value.trim();
  if(!text)return;
  const o=curObj();if(!o)return;
  addJournalEntry(o.id,'note',text);
  saveDB();
  inp.value='';
  renderAnalytics();
  showToast(l3('Записано','Yadda saxlandı','Saved'));
}
function addJournalNote(){
  const inp=document.getElementById('journalNoteInput');
  const text=inp?.value.trim();
  if(!text)return;
  const o=curObj();if(!o)return;
  // Парсим @Имя сумма
  const match=text.match(/^@(.+?)\s+(\d+)$/);
  if(match){
    const name=match[1].trim();
    const amount=parseInt(match[2]);
    const ctr=loadContractors().find(c=>c.name.toLowerCase()===name.toLowerCase()||c.name.toLowerCase().startsWith(name.toLowerCase()));
    if(ctr&&amount>0){
      // Найти работу с долгом у этого подрядчика
      let paid=false;
      const stages=o.stages||[];
      for(const s of stages){
        for(const p of s.positions||[]){
          for(const w of p.works||[]){
            if(w.contractor&&w.contractor.toLowerCase()===ctr.name.toLowerCase()){
              const unpaid=Math.max(0,(w.contractAmount||0)-(w.paid||0));
              if(unpaid>0){
                const newPaid=Math.min((w.paid||0)+amount,(w.contractAmount||0));
                // Обновляем выплату
                const stageId=s.id,posId=p.id,workId=w.id;
                updatePos(stageId,posId,pos=>({...pos,works:(pos.works||[]).map(wk=>wk.id!==workId?wk:{...wk,paid:newPaid})}));
                addJournalEntry(o.id,'payment',(lang==='ru'?'Выплата: ':'Payment: ')+fmtShort(amount)+' → '+ctr.name+' · '+w.name,{amount,contractor:ctr.name});
                upsertContractor(ctr.name,ctr.phone||'');
                saveDB();renderDashBottom();
                inp.value='';
                document.getElementById('journalHintBox').style.display='none';
                document.getElementById('journalActionPreview').style.display='none';
                renderJournal();
                showToast((lang==='ru'?'Выплачено: ':'Paid: ')+fmtShort(amount)+' → '+ctr.name);
                paid=true;break;
              }
            }
          }if(paid)break;
        }if(paid)break;
      }
      if(!paid){
        showToast(lang==='ru'?'Нет долга у '+ctr.name:'No debt for '+ctr.name,'err');
      }
      return;
    }
  }
  // Обычная заметка
  addJournalEntry(o.id,'note',text);
  saveDB();
  inp.value='';
  document.getElementById('journalHintBox').style.display='none';
  document.getElementById('journalActionPreview').style.display='none';
  renderJournal();
  showToast(l3('Записано','Yadda saxlandı','Saved'));
}
function deleteJournalEntry(entryId){
  const o=curObj();if(!o)return;
  o.journal=(o.journal||[]).filter(e=>e.id!==entryId);
  saveDB();renderJournal();
}

// ── АВТОДОПОЛНЕНИЕ ПОДРЯДЧИКОВ ──
function showContractorPicker(nameId, phoneId){
  const all=loadContractors().sort((a,b)=>a.name.localeCompare(b.name));
  if(!all.length){showToast(lang==='ru'?'Нет подрядчиков в базе':'No contractors yet');return;}
  window._ctPickData={list:all,nameId,phoneId};
  const rows=all.map((c,i)=>{
    const stats=getContractorStats(c.name);
    const isWorking=stats.works.some(w=>!w.done);
    return`<div data-cpi="${i}" style="display:flex;align-items:center;gap:12px;padding:13px 16px;border-bottom:1px solid var(--border);cursor:pointer">
      <div style="width:40px;height:40px;border-radius:50%;background:rgba(201,170,124,.12);display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:700;color:var(--gold);flex-shrink:0">${c.name[0].toUpperCase()}</div>
      <div style="flex:1;min-width:0">
        <div style="display:flex;align-items:center;gap:6px;margin-bottom:2px">
          <span style="width:7px;height:7px;border-radius:50%;background:${isWorking?'var(--gold)':'var(--green)'};flex-shrink:0"></span>
          <span style="font-size:14px;font-weight:600">${c.name}</span>
          <span style="font-size:10px;color:${isWorking?'var(--gold)':'var(--green)'}">${isWorking?(lang==='ru'?'Занят':'Active'):(lang==='ru'?'Свободен':'Free')}</span>
        </div>
        ${c.specialization?`<div style="font-size:11px;color:var(--text3)">${c.specialization}</div>`:''}
        ${c.phone?`<div style="font-size:11px;color:var(--text3)">${c.phone}</div>`:''}
      </div>
      ${stats.debt>0?`<div style="font-size:11px;color:var(--red);font-weight:700;flex-shrink:0">${fmtShort(stats.debt)}</div>`:''}
    </div>`;
  }).join('');
  // Используем drumOverlay чтобы не закрывать родительскую модалку
  showDrumOverlay(`<div class="modal-handle"></div>
    <div style="font-size:15px;font-weight:700;padding:4px 0 12px">${lang==='ru'?'Выбрать подрядчика':'Select contractor'}</div>
    <div id="ctPickList" style="margin:0 -16px;max-height:60vh;overflow-y:auto">${rows}</div>`);
  setTimeout(()=>{
    document.querySelectorAll('#ctPickList [data-cpi]').forEach(el=>{
      el.addEventListener('click',()=>{
        const idx=parseInt(el.dataset.cpi);
        const {list,nameId:nId,phoneId:pId}=window._ctPickData;
        const c=list[idx];if(!c)return;
        const nEl=document.getElementById(nId);
        const pEl=document.getElementById(pId);
        if(nEl)nEl.value=c.name;
        if(pEl&&c.phone)pEl.value=c.phone;
        closeDrumOverlay();
      });
    });
  },50);
}
function showContractorSuggest(input, nameId, phoneId){
  const query=input.value.trim();
  const list=document.getElementById('contractorSuggest');
  if(!list)return;
  if(!query){list.style.display='none';return;}
  const results=searchContractors(query);
  if(!results.length){list.style.display='none';return;}
  window._cSuggests=results;
  list.innerHTML=results.map(function(c,i){
    const avatar='<div style="width:32px;height:32px;border-radius:50%;background:rgba(201,170,124,.15);display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;color:var(--gold);flex-shrink:0">'+c.name[0].toUpperCase()+'</div>';
    const info='<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:600">'+c.name+'</div>'+(c.phone?'<div style="font-size:11px;color:var(--text3)">'+c.phone+'</div>':'')+(c.specialization?'<div style="font-size:10px;color:var(--gold)">'+c.specialization+'</div>':'')+'</div>';
    return '<div class="autocomplete-item" data-idx="'+i+'">'+avatar+info+'</div>';
  }).join('');
  list.querySelectorAll('.autocomplete-item').forEach(function(el){
    el.addEventListener('click',function(){
      selectContractorByIdx(parseInt(el.dataset.idx),nameId,phoneId);
    });
  });
  list.style.display='block';
}

function selectContractorByIdx(idx, nameId, phoneId){
  const c=window._cSuggests&&window._cSuggests[idx];
  if(!c)return;
  const nameEl=document.getElementById(nameId);
  const phoneEl=document.getElementById(phoneId);
  if(nameEl)nameEl.value=c.name;
  if(phoneEl&&c.phone)phoneEl.value=c.phone;
  const list=document.getElementById('contractorSuggest');
  if(list)list.style.display='none';
}
function selectContractor(name, phone, nameId, phoneId){
  const nameEl=document.getElementById(nameId);
  const phoneEl=document.getElementById(phoneId);
  if(nameEl)nameEl.value=name;
  if(phoneEl&&phone)phoneEl.value=phone;
  const list=document.getElementById('contractorSuggest');
  if(list)list.style.display='none';
}
document.addEventListener('click',e=>{
  if(!e.target.closest('.autocomplete-wrap')){
    document.querySelectorAll('.autocomplete-list').forEach(l=>l.style.display='none');
  }
});

// ── СТРАНИЦА ПОДРЯДЧИКОВ ──
function showContractorsPage(){
  syncContractorsFromData();
  const list=loadContractors().sort((a,b)=>(b.lastUsed||0)-(a.lastUsed||0));
  const title=lang==='ru'?'Подрядчики':lang==='az'?'Podratçılar':'Contractors';
  const addLabel=lang==='ru'?'Добавить':lang==='az'?'Əlavə et':'Add';
  const noLabel=lang==='ru'?'Нет подрядчиков':lang==='az'?'Podratçı yoxdur':'No contractors';
  showModal('<div class="modal-handle"></div>'+
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">'+
      '<div class="modal-title" style="margin-bottom:0"><i class="ph ph-hard-hat"></i> '+title+'</div>'+
      '<button onclick="addContractorManual()" style="background:rgba(201,170,124,.1);border:1px solid rgba(201,170,124,.2);color:var(--gold);border-radius:10px;padding:6px 12px;font-size:12px;font-weight:600;cursor:pointer;font-family:Mulish,sans-serif">＋ '+addLabel+'</button>'+
    '</div>'+
    (list.length?list.map(c=>{
      const stats=getContractorStats(c.name);
      return '<div style="display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--border);cursor:pointer" onclick=showContractorDetail('+c.id+')>'+
        '<div style="width:40px;height:40px;border-radius:50%;background:rgba(201,170,124,.12);border:1px solid rgba(201,170,124,.2);display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:700;color:var(--gold);flex-shrink:0">'+c.name[0].toUpperCase()+'</div>'+
        '<div style="flex:1;min-width:0">'+
          '<div style="font-size:14px;font-weight:600;margin-bottom:2px">'+c.name+'</div>'+
          '<div style="font-size:11px;color:var(--text3)">'+
            (c.phone?'<i class="ph ph-phone"></i> '+c.phone+' · ':'')+
            (c.specialization?c.specialization+' · ':'')+
            stats.works.length+' '+(lang==='ru'?'работ':lang==='az'?'iş':'works')+
          '</div>'+
        '</div>'+
        '<div style="text-align:right;flex-shrink:0">'+
          (stats.debt>0?'<div style="font-size:11px;color:var(--red);font-weight:700"><i class="ph ph-warning"></i> '+fmtShort(stats.debt)+'</div>':'')+
          '<div style="font-size:11px;color:var(--text3);color:var(--green)"><i class="ph ph-check"></i> '+fmtShort(stats.paid)+'</div>'+
        '</div>'+
      '</div>';
    }).join(''):'<div style="text-align:center;padding:32px 0;color:var(--text3)">'+noLabel+'</div>')+
  '</div>');
}

function showContractorDetail(id){
  const c=loadContractors().find(function(x){return x.id==id;});
  if(!c)return;
  const stats=getContractorStats(c.name);
  const specs=getSpecializations();
  const specHTML=specs.map(function(s){
    const active=c.specialization===s;
    return '<div data-spec="'+s+'" style="padding:5px 10px;border-radius:20px;font-size:12px;cursor:pointer;border:1px solid '+(active?'var(--gold)':'var(--border)')+';background:'+(active?'rgba(201,170,124,.15)':'none')+';color:'+(active?'var(--gold)':'var(--text2)')+'">'+s+'</div>';
  }).join('');

  const worksHTML=stats.works.map(function(w){
    return '<div style="display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--border)">'+
      '<div style="flex:1;min-width:0">'+
        '<div style="font-size:13px;font-weight:500">'+w.workName+'</div>'+
        '<div style="font-size:11px;color:var(--text3)">'+w.stageName+' → '+w.posName+'</div>'+
      '</div>'+
      '<div style="text-align:right;flex-shrink:0">'+
        '<div style="font-size:12px">'+fmtShort(w.contract)+'</div>'+
        (w.paid>0?'<div style="font-size:10px;color:var(--green)"><i class="ph ph-check"></i> '+fmtShort(w.paid)+'</div>':'')+
      '</div>'+
    '</div>';
  }).join('');

  const cSpecs=c.specs||(c.specialization?[c.specialization]:[]);
  const statusCol=c.status==='working'?'var(--gold)':'var(--green)';
  const statusLabel=c.status==='working'?(lang==='ru'?'Работает':'Working'):(lang==='ru'?'Свободен':'Free');
  const stars=[1,2,3,4,5].map(n=>`<i class="ph ph-star" style="color:${(c.rating||0)>=n?'var(--gold)':'var(--text3)'}"></i>`).join('');
  // История выплат из работ
  const payHistory=stats.works.filter(w=>w.paid>0).map(w=>`<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid var(--border)"><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:500">${w.workName}</div><div style="font-size:11px;color:var(--text3)">${w.stageName}</div></div><div style="font-size:13px;font-weight:700;color:var(--green)">+ ${fmtShort(w.paid)}</div></div>`).join('');
  const html='<div class="modal-handle"></div>'+
    '<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">'+
      '<div style="width:52px;height:52px;border-radius:50%;background:rgba(201,170,124,.15);display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:700;color:var(--gold)">'+c.name[0].toUpperCase()+'</div>'+
      '<div style="flex:1">'+
        '<div style="display:flex;align-items:center;gap:8px;margin-bottom:3px">'+
          '<div style="font-size:16px;font-weight:700">'+c.name+'</div>'+
          '<span style="font-size:10px;padding:2px 8px;border-radius:20px;border:1px solid '+statusCol+';color:'+statusCol+';background:'+statusCol.replace(')',',0.1)').replace('var(','rgba(')+'">'+'● '+statusLabel+'</span>'+
        '</div>'+
        (c.phone?'<div style="margin-bottom:2px"><a href="tel:'+c.phone+'" style="color:var(--blue);font-size:12px;text-decoration:none"><i class="ph ph-phone"></i> '+c.phone+'</a></div>':'')+
        (cSpecs.length?'<div style="font-size:11px;color:var(--text2)">'+cSpecs.join(' · ')+'</div>':'')+
      '</div>'+
    '</div>'+
    (c.rating?'<div style="display:flex;gap:2px;margin-bottom:10px">'+stars+'</div>':'')+
    (c.note?'<div style="background:rgba(255,255,255,.04);border-radius:10px;padding:10px 12px;font-size:13px;color:var(--text2);margin-bottom:12px;font-style:italic">"'+c.note+'"</div>':'')+
    '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:14px">'+
      '<div style="background:var(--bg3);border-radius:10px;padding:10px;text-align:center"><div style="font-size:9px;color:var(--text3);text-transform:uppercase;margin-bottom:4px">'+(lang==='ru'?'Договор':'Contract')+'</div><div style="font-size:13px;font-weight:700">'+fmtShort(stats.total)+'</div></div>'+
      '<div style="background:var(--bg3);border-radius:10px;padding:10px;text-align:center"><div style="font-size:9px;color:var(--text3);text-transform:uppercase;margin-bottom:4px">'+(lang==='ru'?'Выплачено':'Paid')+'</div><div style="font-size:13px;font-weight:700;color:var(--green)">'+fmtShort(stats.paid)+'</div></div>'+
      '<div style="background:var(--bg3);border-radius:10px;padding:10px;text-align:center"><div style="font-size:9px;color:'+(stats.debt>0?'var(--red)':'var(--text3)')+';text-transform:uppercase;margin-bottom:4px">'+(lang==='ru'?'Долг':'Debt')+'</div><div style="font-size:13px;font-weight:700;color:'+(stats.debt>0?'var(--red)':'var(--text3)')+'">'+( stats.debt>0?fmtShort(stats.debt):'—')+'</div></div>'+
    '</div>'+
    (payHistory?'<div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:.8px;margin-bottom:8px">'+(lang==='ru'?'История выплат':'Payment history')+'</div>'+payHistory+'<div style="margin-bottom:12px"></div>':'')+
    (stats.works.length&&!payHistory?'<div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:.8px;margin-bottom:8px">'+(lang==='ru'?'Работы':'Works')+'</div>'+worksHTML:'') +
    '<div style="margin-top:14px;display:flex;gap:8px">'+
      '<button onclick="editContractorPrompt('+id+')" class="btn btn-secondary" style="flex:1"><i class="ph ph-pencil"></i> '+(lang==='ru'?'Изменить':'Edit')+'</button>'+
      '<button class="btn btn-danger" style="flex:1" onclick="deleteContractor('+id+')">'+(lang==='ru'?'Удалить':'Delete')+'</button>'+
    '</div>';
  showModal(html);
  setTimeout(function(){
    const specWrap=document.querySelector('[data-spec]')?.parentElement;
    if(specWrap){
      specWrap.addEventListener('click',function(e){
        const el=e.target.closest('[data-spec]');
        if(el)setContractorSpec(id,el.dataset.spec);
      });
    }
  },0);
}

function setContractorSpec(id,spec){
  const list=loadContractors();
  const c=list.find(x=>String(x.id)===String(id));
  if(c){c.specialization=c.specialization===spec?'':spec;saveContractors(list);}
  closeModal();
  setTimeout(function(){showContractorDetail(id);},50);
}

function showMasterMenu(e,id){
  if(document.getElementById('ctxMenu'))return; // уже открыто
  const c=loadContractors().find(x=>x.id==id);if(!c)return;
  const x=Math.min((e.clientX||150),window.innerWidth-220);
  const y=Math.min((e.clientY||150),window.innerHeight-220);
  const menu=document.createElement('div');menu.className='ctx-menu';menu.id='ctxMenu';
  menu.style.left=x+'px';menu.style.top=y+'px';
  menu.innerHTML=
    `<div style="padding:10px 14px 6px;font-size:13px;font-weight:700;color:var(--text2)">${c.name}</div>`+
    `<div style="height:1px;background:var(--border);margin:0 0 4px"></div>`+
    (c.phone?
      `<div class="ctx-item" onclick="closeCtxMenu();location.href='tel:${c.phone}'"><i class="ph ph-phone"></i> ${lang==='ru'?'Позвонить':'Call'}</div>`+
      `<div class="ctx-item" style="color:#25D366" onclick="closeCtxMenu();window.open('https://wa.me/${c.phone.replace(/\D/g,'')}')"><i class="ph ph-chat-circle"></i> WhatsApp</div>`+
      `<div style="height:1px;background:var(--border);margin:4px 0"></div>`
    :'')+
    `<div class="ctx-item" onclick="closeCtxMenu();editContractorPrompt('${id}')"><i class="ph ph-pencil"></i> ${lang==='ru'?'Редактировать':'Edit'}</div>`+
    `<div class="ctx-item ctx-item-danger" onclick="closeCtxMenu();deleteContractor('${id}')"><i class="ph ph-trash"></i> ${lang==='ru'?'Удалить':'Delete'}</div>`;
  document.body.appendChild(menu);
  setTimeout(()=>document.addEventListener('click',closeCtxMenuOnOut,true),0);
}
const ALL_SPECS_RU=['Каменщик','Плотник','Кровельщик','Печник','Сантехник','Электрик','Штукатур','Маляр','Сварщик','Разнорабочий'];
function editContractorPrompt(id){
  const c=loadContractors().find(x=>x.id==id);
  if(!c)return;
  const cSpecs=c.specs||(c.specialization?[c.specialization]:[]);
  window._editCSpecs=[...cSpecs];
  window._editCRating=c.rating||0;
  window._editCStatus=c.status||'free';
  const specsHTML=ALL_SPECS_RU.map(s=>{
    const active=cSpecs.includes(s);
    return`<div data-s="${s}" onclick="toggleSpecChip(this,'${s}')" style="padding:5px 10px;border-radius:20px;font-size:12px;cursor:pointer;border:1px solid ${active?'var(--gold)':'var(--border)'};background:${active?'rgba(201,170,124,.12)':'none'};color:${active?'var(--gold)':'var(--text2)'}">${s}</div>`;
  }).join('');
  const stars=[1,2,3,4,5].map(n=>`<i class="ph ph-star" data-star="${n}" onclick="setEditStar(${n})" style="font-size:26px;cursor:pointer;color:${(c.rating||0)>=n?'var(--gold)':'var(--text3)'}"></i>`).join('');
  showModal(`<div class="modal-handle"></div>
    <div class="modal-title" style="margin-bottom:14px">${lang==='ru'?'Редактировать':'Edit'}</div>
    <div class="form-group"><label class="form-label">${lang==='ru'?'Имя':'Name'}</label>
      <input type="text" id="editCName" value="${c.name.replace(/"/g,'&quot;')}"/></div>
    <div class="form-group"><label class="form-label">${lang==='ru'?'Телефон':'Phone'}</label>
      <input type="text" id="editCPhone" value="${(c.phone||'').replace(/"/g,'&quot;')}" placeholder="+994 50 000 00 00"/></div>
    <div class="form-group"><label class="form-label">${lang==='ru'?'Специализации':'Skills'}</label>
      <div style="display:flex;flex-wrap:wrap;gap:6px">${specsHTML}</div></div>
    <div class="form-group"><label class="form-label">${lang==='ru'?'Статус':'Status'}</label>
      <div style="display:flex;gap:8px">
        <button id="statusFree" onclick="setEditStatus('free')" style="flex:1;padding:8px;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;font-family:Mulish,sans-serif;border:1px solid ${window._editCStatus==='free'?'var(--green)':'var(--border)'};background:${window._editCStatus==='free'?'rgba(128,200,154,.1)':'none'};color:${window._editCStatus==='free'?'var(--green)':'var(--text3)'}">● ${lang==='ru'?'Свободен':'Free'}</button>
        <button id="statusWorking" onclick="setEditStatus('working')" style="flex:1;padding:8px;border-radius:10px;font-size:12px;font-weight:600;cursor:pointer;font-family:Mulish,sans-serif;border:1px solid ${window._editCStatus==='working'?'var(--gold)':'var(--border)'};background:${window._editCStatus==='working'?'rgba(201,170,124,.1)':'none'};color:${window._editCStatus==='working'?'var(--gold)':'var(--text3)'}">● ${lang==='ru'?'Работает':'Working'}</button>
      </div></div>
    <div class="form-group"><label class="form-label">${lang==='ru'?'Оценка':'Rating'}</label>
      <div id="starsRow" style="display:flex;gap:4px">${stars}</div></div>
    <div class="form-group"><label class="form-label">${lang==='ru'?'Заметка':'Note'}</label>
      <textarea id="editCNote" placeholder="${lang==='ru'?'Надёжный, опаздывает, рекомендую...':'Notes...'}" style="height:60px">${(c.note||'')}</textarea></div>
    <div style="display:flex;gap:8px;margin-top:4px">
      <button class="btn btn-secondary" onclick="closeModal();showContractorDetail('${id}')">${t('cancel')}</button>
      <button class="btn btn-primary" style="flex:1" onclick="saveContractorEdit('${id}')">${t('save')}</button>
    </div>`);
}
function toggleSpecChip(el,spec){
  const idx=window._editCSpecs.indexOf(spec);
  if(idx>=0)window._editCSpecs.splice(idx,1);
  else window._editCSpecs.push(spec);
  const active=window._editCSpecs.includes(spec);
  el.style.borderColor=active?'var(--gold)':'var(--border)';
  el.style.background=active?'rgba(201,170,124,.12)':'none';
  el.style.color=active?'var(--gold)':'var(--text2)';
}
function setEditStar(n){
  window._editCRating=n;
  document.querySelectorAll('[data-star]').forEach(el=>{el.style.color=+el.dataset.star<=n?'var(--gold)':'var(--text3)';});
}
function setEditStatus(s){
  window._editCStatus=s;
  const cfg={free:{col:'var(--green)',bg:'rgba(128,200,154,.1)'},working:{col:'var(--gold)',bg:'rgba(201,170,124,.1)'}};
  ['free','working'].forEach(st=>{
    const btn=document.getElementById('status'+st.charAt(0).toUpperCase()+st.slice(1));
    if(!btn)return;
    const on=st===s;
    btn.style.borderColor=on?cfg[st].col:'var(--border)';
    btn.style.background=on?cfg[st].bg:'none';
    btn.style.color=on?cfg[st].col:'var(--text3)';
  });
}
function saveContractorEdit(id){
  const name=document.getElementById('editCName')?.value.trim();
  const phone=document.getElementById('editCPhone')?.value.trim();
  const note=document.getElementById('editCNote')?.value.trim();
  if(!name){showToast(t('enterName'),'err');return;}
  const list=loadContractors().map(c=>c.id==id?{...c,name,phone:phone||c.phone||'',specs:window._editCSpecs||[],specialization:(window._editCSpecs||[])[0]||c.specialization||'',rating:window._editCRating||0,status:window._editCStatus||'free',note:note||''}:c);
  saveContractors(list);
  closeModal();
  renderMasters();
  showToast(t('objUpdated'));
}
function deleteContractor(id){
  const list=loadContractors().filter(c=>c.id!=id);
  saveContractors(list);
  closeModal();
  showContractorsPage();
  showToast(lang==='ru'?'Подрядчик удалён':'Contractor deleted');
}

function addContractorManual(){
  showModal('<div class="modal-handle"></div>'+
    '<div class="modal-title"><i class="ph ph-hard-hat"></i> '+(lang==='ru'?'Новый подрядчик':'New contractor')+'</div>'+
    '<div class="form-group"><label class="form-label">'+(lang==='ru'?'Имя':'Name')+'</label><input type="text" id="cnName" placeholder="'+(lang==='ru'?'Иван Петров':'John Smith')+'"/></div>'+
    '<div class="form-group"><label class="form-label">'+(lang==='ru'?'Телефон':'Phone')+'</label><input type="text" id="cnPhone" placeholder="+7 000 000-00-00"/></div>'+
    '<div style="display:flex;gap:10px">'+
      '<button class="btn btn-secondary" onclick="closeModal()">'+(lang==='ru'?'Отмена':'Cancel')+'</button>'+
      '<button class="btn btn-primary" onclick="saveNewContractor()">'+(lang==='ru'?'Добавить':'Add')+'</button>'+
    '</div>');
}

function saveNewContractor(){
  const name=document.getElementById('cnName')?.value.trim();
  const phone=document.getElementById('cnPhone')?.value.trim()||'';
  if(!name){showToast(t('enterName'),'err');return;}
  upsertContractor(name,phone);
  closeModal();
  showContractorsPage();
  showToast(lang==='ru'?'Добавлен':'Added');
}

// Скроллим форму в видимую область когда появляется клавиатура
// ── TAB BAR ──
let _activeTab='home';

const TAB_PAGES={home:'pageDash',masters:'pageMasters',projects:'pageAnalytics',more:'pageMore',analytics:'pageProjects'};
function switchTab(tab){
  _activeTab=tab;
  ['home','masters','projects','more'].forEach(t=>{
    document.getElementById('tab-'+t)?.classList.toggle('active',t===tab);
  });
  // Скрыть детали/позиции
  document.getElementById('pageDetail').classList.add('page-hidden-right');
  document.getElementById('pagePos').classList.add('page-hidden-right');
  // Переключить страницы
  Object.entries(TAB_PAGES).forEach(([t,pg])=>{
    const el=document.getElementById(pg);
    if(!el)return;
    if(t===tab){el.classList.remove('page-hidden-right','page-hidden-left');}
    else{el.classList.add('page-hidden-right');}
  });
  if(tab==='home'){renderDash();setTimeout(initCarouselDots,150);}
  else if(tab==='masters'){renderMasters();}
  else if(tab==='projects'){renderAnalytics();}
  else if(tab==='more'){renderMore();}
  else if(tab==='analytics'){renderProjects();}
}
let _mastersSearch='';
function renderMastersList(){
  const allList=loadContractors().sort((a,b)=>{
    const da=getContractorStats(a.name).debt>0?1:0;
    const db2=getContractorStats(b.name).debt>0?1:0;
    return db2-da||(b.lastUsed||0)-(a.lastUsed||0);
  });
  const list=_mastersSearch
    ?allList.filter(c=>c.name.toLowerCase().startsWith(_mastersSearch.toLowerCase()))
    :allList;
  const noLabel=lang==='ru'?'Нет подрядчиков':'No contractors';
  const el=document.getElementById('mastersListContainer');
  if(!el)return;
  // Лонг-тап через делегирование
  let _mlpT=null,_mlpId=null;
  setTimeout(()=>{
    if(!el)return;
    el.addEventListener('pointerdown',e=>{
      const card=e.target.closest('[data-cid]');
      if(!card)return;
      _mlpId=+card.dataset.cid;
      _mlpT=setTimeout(()=>{_mlpT=null;if(navigator.vibrate)navigator.vibrate(40);showMasterMenu(e,_mlpId);},600);
    },{passive:true});
    el.addEventListener('pointerup',()=>{clearTimeout(_mlpT);_mlpT=null;},{passive:true});
    el.addEventListener('pointermove',()=>{clearTimeout(_mlpT);_mlpT=null;},{passive:true});
    el.addEventListener('pointercancel',()=>{clearTimeout(_mlpT);_mlpT=null;},{passive:true});
    el.addEventListener('contextmenu',e=>{e.preventDefault();const card=e.target.closest('[data-cid]');if(card)showMasterMenu(e,+card.dataset.cid);});
  },0);
  el.innerHTML=list.length?list.map(c=>{
    const stats=getContractorStats(c.name);
    const hasDebt=stats.debt>0;
    const activeWork=stats.works.find(w=>!w.done);
    const isWorking=!!activeWork;
    const statusColor=isWorking?'var(--gold)':'var(--green)';
    const statusLabel=isWorking?(lang==='ru'?'Занят':'Active'):(lang==='ru'?'Свободен':'Free');
    return`<div style="background:var(--bg2);border:1px solid ${hasDebt?'rgba(204,123,123,.2)':'var(--border)'};border-left:3px solid ${hasDebt?'var(--red)':'rgba(128,200,154,.35)'};border-radius:16px;margin-bottom:10px;overflow:hidden" data-cid="${c.id}">
      <div style="display:flex;align-items:center;gap:12px;padding:14px 14px 10px;cursor:pointer" onclick="showContractorDetail(${c.id})">
        <div style="width:48px;height:48px;border-radius:50%;background:${hasDebt?'rgba(204,123,123,.15)':'rgba(201,170,124,.15)'};display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;color:${hasDebt?'var(--red)':'var(--gold)'};flex-shrink:0">${c.name[0].toUpperCase()}</div>
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;gap:6px;margin-bottom:3px">
            <span style="width:7px;height:7px;border-radius:50%;flex-shrink:0;background:${statusColor}"></span>
            <div style="font-size:15px;font-weight:700">${c.name}</div><span style="font-size:10px;color:${statusColor};font-weight:600;background:${isWorking?'rgba(201,170,124,.1)':'rgba(128,200,154,.1)'};border-radius:6px;padding:1px 6px">${statusLabel}</span>
          </div>
          <div style="font-size:11px;color:var(--text2);margin-bottom:2px">${(c.specs&&c.specs.length?c.specs.join(' · '):(c.specialization||'—'))}</div>
          ${c.rating?`<div style="display:flex;gap:1px;margin-bottom:2px">${[1,2,3,4,5].map(n=>`<i class="ph ph-star" style="font-size:10px;color:${c.rating>=n?'var(--gold)':'var(--text3)'}"></i>`).join('')}</div>`:''}
          ${activeWork?`<div style="font-size:11px;color:var(--text3);white-space:nowrap;overflow:hidden;text-overflow:ellipsis"><i class="ph ph-hammer"></i> ${activeWork.stageName} · ${activeWork.workName}</div>`:''}
        </div>
        <div style="text-align:right;flex-shrink:0">
          ${hasDebt?`<div style="background:rgba(204,123,123,.12);border:1px solid rgba(204,123,123,.25);border-radius:8px;padding:3px 8px;font-size:11px;font-weight:700;color:var(--red);margin-bottom:4px">${fmtShort(stats.debt)}</div>`:''}
          <div style="font-size:11px;color:var(--green)">${lang==='ru'?'выпл.':'paid'} ${fmtShort(stats.paid)}</div>
        </div>
      </div>
      <div style="display:flex;border-top:1px solid var(--border);gap:0">
        ${hasDebt?`<button onclick="payContractorPrompt('${c.name.replace(/'/g,"\\'")}')" style="flex:1;display:flex;align-items:center;justify-content:center;gap:7px;padding:10px;background:none;border:none;color:var(--gold);font-size:13px;font-weight:600;font-family:'Mulish',sans-serif;cursor:pointer;border-right:1px solid var(--border)">
          <i class="ph ph-coins" style="font-size:16px"></i>${lang==='ru'?'Выплатить':'Pay'}
        </button>`:''}
        ${c.phone?`
        <a href="tel:${c.phone}" style="flex:1;display:flex;align-items:center;justify-content:center;gap:7px;padding:10px;color:var(--green);font-size:13px;font-weight:600;font-family:'Mulish',sans-serif;text-decoration:none${hasDebt?';border-right:1px solid var(--border)':''}">
          <i class="ph ph-phone" style="font-size:16px"></i>${lang==='ru'?'Звонок':'Call'}
        </a>
        <a href="https://wa.me/${c.phone.replace(/\D/g,'')}" target="_blank" style="flex:1;display:flex;align-items:center;justify-content:center;gap:7px;padding:10px;color:#25D366;font-size:13px;font-weight:600;font-family:'Mulish',sans-serif;text-decoration:none">
          <i class="ph ph-chat-circle" style="font-size:16px"></i>WA
        </a>`:`<div style="flex:1;padding:10px;text-align:center;color:var(--text3);font-size:12px">${lang==='ru'?'Нет телефона':'No phone'}</div>`}
      </div>
    </div>`;
  }).join(''):`<div style="text-align:center;padding:48px 0;color:var(--text3)">${_mastersSearch?lang==='ru'?'Не найдено':'Not found':noLabel}</div>`;
}
function renderMasters(){
  _mastersSearch=''; // сброс поиска при каждом входе
  syncContractorsFromData();
  const allList=loadContractors().sort((a,b)=>{
    const da=getContractorStats(a.name).debt>0?1:0;
    const db2=getContractorStats(b.name).debt>0?1:0;
    return db2-da||(b.lastUsed||0)-(a.lastUsed||0);
  });
  const list=_mastersSearch
    ?allList.filter(c=>c.name.toLowerCase().startsWith(_mastersSearch.toLowerCase()))
    :allList;
  const title=lang==='ru'?'Мастера':lang==='az'?'Ustalar':'Masters';
  const noLabel=lang==='ru'?'Нет подрядчиков':lang==='az'?'Podratçı yoxdur':'No contractors';
  // Итоги
  const totalDebt=allList.reduce((a,c)=>a+getContractorStats(c.name).debt,0);
  const totalPaid=allList.reduce((a,c)=>a+getContractorStats(c.name).paid,0);
  document.getElementById('mastersContent').innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;padding:16px 16px 8px">
      <button class="back-btn" onclick="switchTab('home')"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><polyline points="11,4 6,9 11,14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${t('backBtn')}</button>
      <div style="flex:1;font-family:'Unbounded',sans-serif;font-size:14px;font-weight:700">${title}</div>
      <button onclick="addContractorManual()" style="background:rgba(201,170,124,.1);border:1px solid rgba(201,170,124,.2);color:var(--gold);border-radius:10px;padding:6px 12px;font-size:12px;font-weight:600;cursor:pointer;font-family:Mulish,sans-serif">＋ ${lang==='ru'?'Добавить':'Add'}</button>
    </div>
    ${totalDebt>0||totalPaid>0?`
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 16px;margin-bottom:12px">
      <div style="background:rgba(204,123,123,.08);border:1px solid rgba(204,123,123,.2);border-radius:12px;padding:10px 12px">
        <div style="font-size:9px;color:var(--text3);text-transform:uppercase;letter-spacing:.6px;margin-bottom:3px">${lang==='ru'?'Общий долг':'Total debt'}</div>
        <div style="font-family:'DM Mono',monospace;font-size:14px;font-weight:700;color:var(--red)">${fmtShort(totalDebt)}</div>
      </div>
      <div style="background:rgba(128,200,154,.08);border:1px solid rgba(128,200,154,.2);border-radius:12px;padding:10px 12px">
        <div style="font-size:9px;color:var(--text3);text-transform:uppercase;letter-spacing:.6px;margin-bottom:3px">${lang==='ru'?'Выплачено':'Paid'}</div>
        <div style="font-family:'DM Mono',monospace;font-size:14px;font-weight:700;color:var(--green)">${fmtShort(totalPaid)}</div>
      </div>
    </div>`:''}
    <div style="padding:0 16px;margin-bottom:10px;position:relative">
      <i class="ph ph-magnifying-glass" style="position:absolute;left:28px;top:50%;transform:translateY(-50%);color:var(--text3);font-size:15px"></i>
      <input type="text" placeholder="${lang==='ru'?'Поиск мастера...':'Search...'}" value="${_mastersSearch}"
        id="mastersSearchInput" oninput="_mastersSearch=this.value;renderMastersList()"
        style="width:100%;padding:9px 12px 9px 36px;background:var(--bg2);border:1px solid var(--border);border-radius:10px;color:var(--text);font-family:'Mulish',sans-serif;font-size:13px;outline:none"/>
    </div>
    <div style="padding:0 16px" id="mastersListContainer"></div>`;
  renderMastersList();
}
function showProjectsSheet(){
  const addLabel=lang==='ru'?'Новый объект':lang==='az'?'Yeni obyekt':'New project';
  const title=lang==='ru'?'Все проекты':lang==='az'?'Bütün layihələr':'All projects';
  const html='<div class="modal-handle"></div>'+
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">'+
      '<div class="modal-title" style="margin-bottom:0">'+title+'</div>'+
      '<button onclick="closeModal();addObjectPrompt()" style="background:rgba(201,170,124,.1);border:1px solid rgba(201,170,124,.2);color:var(--gold);border-radius:10px;padding:6px 12px;font-size:12px;font-weight:600;cursor:pointer;font-family:Mulish,sans-serif">＋ '+addLabel+'</button>'+
    '</div>'+
    db.objects.map(o=>{
      const tf=(o.stages||[]).reduce((a,s)=>(s.positions||[]).reduce((b,p)=>b+posFact(p),a),0);
      const oSmeta=(o.stages||[]).reduce((a,s)=>(s.positions||[]).reduce((b,p)=>b+posSmeta(p),a),0);
      const pct=oSmeta>0?Math.min(tf/oSmeta*100,100):0;
      const isActive=o.id===db.activeObjectId;
      const ringCol=pct>=80?'var(--green)':pct>=40?'var(--gold)':'var(--blue)';
      return'<div style="display:flex;align-items:center;gap:14px;padding:14px;background:'+(isActive?'rgba(201,170,124,.06)':'var(--bg3)')+';border:1px solid '+(isActive?'rgba(201,170,124,.3)':'var(--border)')+';border-radius:16px;margin-bottom:10px">'+
        '<div style="width:48px;height:48px;border-radius:14px;background:rgba(255,255,255,.07);display:flex;align-items:center;justify-content:center;font-size:26px;flex-shrink:0">'+o.icon+'</div>'+
        '<div style="flex:1;min-width:0">'+
          '<div style="font-size:14px;font-weight:700;margin-bottom:3px">'+o.name+'</div>'+
          '<div style="font-size:11px;color:var(--text3)">'+(o.stages||[]).length+' '+(lang==='ru'?'эт.':'stages')+' · '+fmtShort(tf)+'</div>'+
        '</div>'+
        '<div style="display:flex;align-items:center;gap:10px;flex-shrink:0">'+
          (isActive?'<i class="ph ph-check-circle" style="font-size:18px;color:var(--gold)"></i>':'')+
          ringHTML(pct,ringCol,44)+
        '</div>'+
      '</div>';
    }).join('');
  showModal(html);
}
function openProjectsPage(){
  // Показать страницу проектов не меняя активный таб
  Object.entries(TAB_PAGES).forEach(([t,pg])=>{
    document.getElementById(pg)?.classList.add('page-hidden-right');
  });
  document.getElementById('pageProjects')?.classList.remove('page-hidden-right');
  renderProjects();
}
function renderProjects(){
  const title=lang==='ru'?'Проекты':lang==='az'?'Layihələr':'Projects';
  const addLabel=lang==='ru'?'Новый объект':lang==='az'?'Yeni obyekt':'New project';
  document.getElementById('projectsContent').innerHTML=`
    <div style="display:flex;align-items:center;gap:10px;padding:16px 16px 8px">
      <button class="back-btn" onclick="document.getElementById('pageProjects').classList.add('page-hidden-right')"><svg width="18" height="18" viewBox="0 0 18 18" fill="none"><polyline points="11,4 6,9 11,14" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${t('backBtn')}</button>
      <div style="flex:1;font-family:'Unbounded',sans-serif;font-size:14px;font-weight:700">${title}</div>
      <button onclick="addObjectPrompt()" style="background:rgba(201,170,124,.1);border:1px solid rgba(201,170,124,.2);color:var(--gold);border-radius:10px;padding:6px 12px;font-size:12px;font-weight:600;cursor:pointer;font-family:Mulish,sans-serif">＋ ${addLabel}</button>
    </div>
    <div style="padding:0 16px">
      ${db.objects.map(o=>{
        const tf=(o.stages||[]).reduce((a,s)=>(s.positions||[]).reduce((b,p)=>b+posFact(p),a),0);
        const oSmeta=(o.stages||[]).reduce((a,s)=>(s.positions||[]).reduce((b,p)=>b+posSmeta(p),a),0);
        const pct=oSmeta>0?Math.min(tf/oSmeta*100,100):0;
        const isActive=o.id===db.activeObjectId;
        const ringCol=pct>=80?'var(--green)':pct>=40?'var(--gold)':'var(--red)';
        return`<div style="display:flex;align-items:center;gap:14px;padding:14px;background:${isActive?'rgba(201,170,124,.06)':'var(--bg2)'};border:1px solid ${isActive?'rgba(201,170,124,.3)':'var(--border)'};border-radius:16px;margin-bottom:10px">
          <div style="width:48px;height:48px;border-radius:14px;background:rgba(255,255,255,.07);display:flex;align-items:center;justify-content:center;font-size:26px;flex-shrink:0">${o.icon}</div>
          <div style="flex:1;min-width:0">
            <div style="font-size:14px;font-weight:700;margin-bottom:3px">${o.name}</div>
            <div style="font-size:11px;color:var(--text3)">${(o.stages||[]).length} ${lang==='ru'?'эт.':'stages'} · ${fmtShort(tf)}</div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;flex-shrink:0">
            ${isActive?`<i class="ph ph-check-circle" style="font-size:18px;color:var(--gold)"></i>`:''}
            ${ringHTML(pct,ringCol,44)}
          </div>
        </div>`;
      }).join('')}
    </div>`;
}
function showAnalytics(){
  const allStages=db.objects.flatMap(o=>o.stages||[]);
  const allPos=allStages.flatMap(s=>s.positions||[]);
  const totalBudget=db.objects.reduce((a,o)=>a+(o.totalBudget||0),0);
  let workTotal=0,matTotal=0;
  allPos.forEach(p=>{
    workTotal+=(p.works||[]).reduce((a,w)=>a+(w.paid||0),0);
    matTotal+=(p.mats||[]).reduce((a,m)=>a+(m.qty||1)*(m.price||0),0);
  });
  const grandTotal=workTotal+matTotal||1;
  const workPct=Math.round(workTotal/grandTotal*100);
  const projBars=db.objects.map(o=>{
    const oFact=(o.stages||[]).flatMap(s=>s.positions||[]).reduce((a,p)=>a+posFact(p),0);
    const pct=o.totalBudget>0?Math.min(oFact/o.totalBudget*100,100):0;
    const over=o.totalBudget>0&&oFact>o.totalBudget;
    return`<div style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px">
        <div style="font-size:13px;font-weight:600">${o.icon} ${tName(o)||o.name}</div>
        <div style="font-size:11px;color:${over?'var(--red)':'var(--text3)'}">${fmtShort(oFact)}${o.totalBudget?' / '+fmtShort(o.totalBudget):''}</div>
      </div>
      <div style="height:7px;background:rgba(255,255,255,.07);border-radius:4px;overflow:hidden">
        <div style="height:100%;width:${pct}%;background:${pct>=80?'var(--green)':over?'var(--red)':'var(--gold)'};border-radius:4px"></div>
      </div>
    </div>`;
  }).join('');
  const ctrs=loadContractors().map(c=>{const s=getContractorStats(c.name);return{...c,...s};}).filter(c=>c.total>0).sort((a,b)=>b.total-a.total).slice(0,5);
  const r=40,circ=2*Math.PI*r;
  const donut=`<svg width="90" height="90" viewBox="0 0 100 100">
    <circle cx="50" cy="50" r="${r}" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="12"/>
    <circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--blue)" stroke-width="12" stroke-dasharray="${circ}" stroke-dashoffset="0" stroke-linecap="round" transform="rotate(-90 50 50)"/>
    <circle cx="50" cy="50" r="${r}" fill="none" stroke="var(--gold)" stroke-width="12" stroke-dasharray="${circ}" stroke-dashoffset="${circ*(1-workPct/100)}" stroke-linecap="round" transform="rotate(-90 50 50)"/>
    <text x="50" y="47" text-anchor="middle" fill="var(--text)" font-family="DM Mono,monospace" font-size="11" font-weight="700">${workPct}%</text>
    <text x="50" y="60" text-anchor="middle" fill="var(--text3)" font-size="8">${lang==='ru'?'работы':'work'}</text>
  </svg>`;
  showModal(`<div class="modal-handle"></div>
    <div class="modal-title">${lang==='ru'?'Аналитика':'Analytics'}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:16px">
      <div style="background:var(--bg3);border-radius:12px;padding:10px;text-align:center"><div style="font-size:9px;color:var(--text3);margin-bottom:4px">${lang==='ru'?'Проектов':'Projects'}</div><div style="font-family:'DM Mono',monospace;font-size:18px;font-weight:700;color:var(--gold)">${db.objects.length}</div></div>
      <div style="background:var(--bg3);border-radius:12px;padding:10px;text-align:center"><div style="font-size:9px;color:var(--text3);margin-bottom:4px">${l3('Потрачено','Xərcləndi','Spent')}</div><div style="font-family:'DM Mono',monospace;font-size:13px;font-weight:700;color:var(--green)">${fmtShort(workTotal+matTotal)}</div></div>
      <div style="background:var(--bg3);border-radius:12px;padding:10px;text-align:center"><div style="font-size:9px;color:var(--text3);margin-bottom:4px">${lang==='ru'?'Бюджет':'Budget'}</div><div style="font-family:'DM Mono',monospace;font-size:13px;font-weight:700">${totalBudget>0?fmtShort(totalBudget):'—'}</div></div>
    </div>
    <div style="background:var(--bg3);border-radius:14px;padding:14px;display:flex;align-items:center;gap:14px;margin-bottom:14px">
      ${donut}
      <div style="flex:1">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><div style="width:8px;height:8px;border-radius:2px;background:var(--gold)"></div><div style="flex:1;font-size:12px">${lang==='ru'?'Работы':'Labour'}</div><div style="font-family:'DM Mono',monospace;font-size:12px;font-weight:700">${fmtShort(workTotal)}</div></div>
        <div style="display:flex;align-items:center;gap:8px"><div style="width:8px;height:8px;border-radius:2px;background:var(--blue)"></div><div style="flex:1;font-size:12px">${lang==='ru'?'Материалы':'Materials'}</div><div style="font-family:'DM Mono',monospace;font-size:12px;font-weight:700">${fmtShort(matTotal)}</div></div>
      </div>
    </div>
    ${projBars?`<div style="font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:.7px;margin-bottom:10px">${lang==='ru'?'По проектам':'By project'}</div><div style="background:var(--bg3);border-radius:14px;padding:14px;margin-bottom:14px">${projBars}</div>`:''}
    ${ctrs.length?`<div style="font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:.7px;margin-bottom:10px">${lang==='ru'?'Топ мастеров':'Top workers'}</div><div style="background:var(--bg3);border-radius:14px;padding:14px">${ctrs.map(c=>`<div style="display:flex;align-items:center;gap:10px;padding:6px 0;border-bottom:1px solid var(--border)"><div style="width:30px;height:30px;border-radius:50%;background:rgba(201,170,124,.12);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:var(--gold)">${c.name[0]}</div><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:600">${c.name}</div><div style="font-size:10px;color:var(--text3)">${c.specialization||'—'}</div></div><div style="text-align:right"><div style="font-size:12px;font-weight:700;color:var(--green)">${fmtShort(c.paid)}</div>${c.debt>0?`<div style="font-size:10px;color:var(--red)">${fmtShort(c.debt)}</div>`:''}</div></div>`).join('')}</div>`:''}
    <button onclick="closeModal()" class="btn btn-secondary" style="width:100%;margin-top:14px">${lang==='ru'?'Закрыть':'Close'}</button>`);
}
function renderAnalytics(){
  const el=document.getElementById('analyticsContent');
  if(!el)return;
  // Пустое состояние
  if(db.objects.length===0){
    const hr=new Date().getHours();
    const greetTxt=lang==='ru'?(hr<12?'Доброе утро':hr<17?'Добрый день':'Добрый вечер'):(hr<12?'Good morning':hr<17?'Good afternoon':'Good evening');
    el.innerHTML=`
      <div style="background:linear-gradient(160deg,#1e1a10 0%,#181510 40%,#0f1218 100%);border-bottom:1px solid rgba(201,170,124,.15);padding:calc(var(--top) + 16px) 24px 40px;position:relative;overflow:hidden">
        <div style="font-family:'Unbounded',sans-serif;font-size:16px;font-weight:700;color:var(--text);margin-bottom:4px">${greetTxt} 👋</div>
        <div style="font-size:11px;color:rgba(255,255,255,.35)">${l3('Добро пожаловать в Construct','Construct-ə xoş gəldiniz','Welcome to Construct')}</div>
      </div>
      <div style="padding:40px 16px;text-align:center">
        <div style="font-size:48px;margin-bottom:16px">🏗</div>
        <div style="font-family:'Unbounded',sans-serif;font-size:16px;font-weight:700;color:var(--gold);margin-bottom:8px">${l3('Начните стройку','Tikintiyə başlayın','Start building')}</div>
        <div style="font-size:14px;color:var(--text2);margin-bottom:28px;line-height:1.6">${lang==='ru'?'Создайте первый проект чтобы начать отслеживать бюджет и этапы':'Create your first project to track budget and stages'}</div>
        <button onclick="addObjectPrompt()" class="btn btn-primary" style="max-width:240px;margin:0 auto;font-size:15px;padding:14px 24px">＋ ${l3('Новый проект','Yeni layihə','New project')}</button>
      </div>`;
    return;
  }
  const o=curObj();
  const allPos=db.objects.flatMap(obj=>(obj.stages||[]).flatMap(s=>s.positions||[]));
  const totalBudget=db.objects.reduce((a,obj)=>a+(obj.totalBudget||0),0);
  const totalSpent=allPos.reduce((a,p)=>a+posFact(p),0);
  const totalDebtAll=db.objects.flatMap(obj=>obj.stages||[]).reduce((a,s)=>a+stageDebt(s),0);
  const remaining=Math.max(0,totalBudget-totalSpent);
  const pct=totalBudget>0?Math.min(totalSpent/totalBudget*100,100):0;
  const isOver=totalBudget>0&&totalSpent>totalBudget;
  const today=new Date().toISOString().slice(0,10);
  // Алерты
  const alerts=[];
  db.objects.forEach(obj=>(obj.stages||[]).forEach(s=>{
    if(s.endDate&&s.status!=='done'){
      const diff=Math.round((new Date(s.endDate)-new Date(today))/(1000*60*60*24));
      if(diff<0)alerts.push({text:(tName(s)||s.name)+' · '+(tName(obj)||obj.name),sub:(lang==='ru'?'Просрочено':'Overdue')+' '+Math.abs(diff)+(lang==='ru'?' дн.':' d'),red:true});
      else if(diff<=3)alerts.push({text:(tName(s)||s.name)+' · '+(tName(obj)||obj.name),sub:(lang==='ru'?'Через ':'In ')+diff+(lang==='ru'?' дн.':' d'),red:false});
    }
  }));
  // Работают
  const working=[];
  db.objects.forEach(obj=>(obj.stages||[]).forEach(s=>(s.positions||[]).forEach(p=>(p.works||[]).filter(w=>!w.done&&w.contractor).forEach(w=>{
    if(!working.find(x=>x.name===w.contractor))working.push({name:w.contractor,phone:w.phone||'',stage:tName(s)||s.name,debt:Math.max(0,(w.contractAmount||0)-(w.paid||0))});
  }))));
  // Должники
  const debtors=loadContractors().map(c=>({...c,...getContractorStats(c.name)})).filter(c=>c.debt>0).sort((a,b)=>b.debt-a.debt);
  // Журнал
  const entries=(o?.journal||[]).slice(0,4);
  const iconMap={note:'<i class="ph ph-note-pencil"></i>',payment:'<i class="ph ph-coins"></i>',payment_adjust:'<i class="ph ph-pencil"></i>',stage_done:'<i class="ph ph-check-circle"></i>',stage_active:'<i class="ph ph-hammer"></i>',stage_created:'<i class="ph ph-plus-circle"></i>'};
  const colorMap={note:'var(--gold)',payment:'var(--green)',payment_adjust:'var(--text3)',stage_done:'var(--green)',stage_active:'var(--blue)',stage_created:'var(--gold)'};
  const hr=new Date().getHours();
  const greetTxt=lang==='ru'?(hr<12?'Доброе утро':hr<17?'Добрый день':'Добрый вечер'):(hr<12?'Good morning':hr<17?'Good afternoon':'Good evening');
  const syncIcon=_fbUser?'☁️':'';
  el.innerHTML=`
      <!-- ГЛАВНАЯ КАРТОЧКА БЮДЖЕТА — full width -->
      <div style="background:linear-gradient(145deg,#1c1708 0%,#151210 50%,#0d0f16 100%);border-bottom:1px solid rgba(201,170,124,.12);padding:calc(var(--top) + 16px) 24px 32px;position:relative;overflow:hidden">
        <!-- Текстура точек -->
        <svg style="position:absolute;inset:0;width:100%;height:100%;opacity:.04;pointer-events:none" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#C9AA7C"/></pattern></defs><rect width="100%" height="100%" fill="url(#dots)"/></svg>
        <!-- Большой светящийся круг справа -->
        <div style="position:absolute;top:-80px;right:-80px;width:280px;height:280px;border-radius:50%;background:radial-gradient(circle,rgba(201,170,124,.12) 0%,rgba(201,170,124,.04) 40%,transparent 70%);pointer-events:none"></div>
        <!-- Малый круг слева снизу -->
        <div style="position:absolute;bottom:-60px;left:-40px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(201,170,124,.06) 0%,transparent 70%);pointer-events:none"></div>
        <div style="position:relative">
          <!-- Шапка -->
          <div style="display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:24px">
            <div>
              <img src="icons/Construct-light.svg" alt="Construct" style="height:18px;display:block;margin-bottom:8px;opacity:.85"/>
              <div style="font-size:13px;font-weight:600;color:rgba(255,255,255,.6);letter-spacing:.2px">${new Date().toLocaleDateString(lang==='ru'?'ru-RU':lang==='az'?'az-AZ':'en-US',{weekday:'long',day:'numeric',month:'long'})}</div>
            </div>
            <div onclick="switchTab('more')" style="cursor:pointer;width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.08);display:flex;align-items:center;justify-content:center;color:rgba(255,255,255,.5);font-size:16px;flex-shrink:0"><i class="ph ph-user-circle"></i></div>
          </div>
          <!-- Главное число -->
          <div style="margin-bottom:6px">
            <div style="font-size:11px;color:rgba(201,170,124,.45);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:8px">${l3('Общий бюджет','Ümumi büdcə','Total budget')}</div>
            <div style="font-family:'DM Mono',monospace;font-size:44px;font-weight:700;color:var(--gold);line-height:1;letter-spacing:-2px;text-shadow:0 0 40px rgba(201,170,124,.3)">${totalBudget>0?fmtShort(totalBudget):'—'}</div>
          </div>
          <!-- Прогресс-бар улучшенный -->
          <div style="margin:20px 0 6px;position:relative">
            <div style="height:6px;background:rgba(255,255,255,.06);border-radius:3px;overflow:hidden">
              <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#C9AA7C,#e8c97e,rgba(201,170,124,.5));border-radius:3px;transition:width 1.2s cubic-bezier(.4,0,.2,1);box-shadow:0 0 8px rgba(201,170,124,.4)"></div>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:5px">
              <div style="font-size:10px;color:rgba(201,170,124,.4);font-weight:600">${fmtShort(totalSpent)}</div>
              <div style="font-size:10px;color:rgba(255,255,255,.25)">${Math.round(pct)}%</div>
              <div style="font-size:10px;color:rgba(255,255,255,.25)">${totalBudget>0?fmtShort(totalBudget):''}</div>
            </div>
          </div>
          <!-- 3 метрики — с иконками -->
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-top:16px">
            <div style="background:rgba(255,255,255,.04);border-radius:12px;padding:10px 12px">
              <div style="font-size:9px;color:rgba(255,255,255,.3);text-transform:uppercase;letter-spacing:.6px;margin-bottom:5px">${l3('Потрачено','Xərcləndi','Spent')}</div>
              <div style="font-family:'DM Mono',monospace;font-size:14px;font-weight:700;color:var(--green);white-space:nowrap">${fmtShort(totalSpent)}</div>
            </div>
            <div style="background:rgba(255,255,255,.04);border-radius:12px;padding:10px 12px">
              <div style="font-size:9px;color:rgba(255,255,255,.3);text-transform:uppercase;letter-spacing:.6px;margin-bottom:5px">${l3('Остаток','Qalıq','Left')}</div>
              <div style="font-family:'DM Mono',monospace;font-size:14px;font-weight:700;color:${isOver?'var(--red)':'rgba(255,255,255,.8)'};white-space:nowrap">${totalBudget>0?fmtShort(remaining):'—'}</div>
            </div>
            <div style="background:${totalDebtAll>0?'rgba(204,123,123,.08)':'rgba(255,255,255,.04)'};border-radius:12px;padding:10px 12px">
              <div style="font-size:9px;color:rgba(255,255,255,.3);text-transform:uppercase;letter-spacing:.6px;margin-bottom:5px">${l3('Долги','Borçlar','Debts')}</div>
              <div style="font-family:'DM Mono',monospace;font-size:14px;font-weight:700;color:${totalDebtAll>0?'var(--red)':'rgba(255,255,255,.3)'};white-space:nowrap">${totalDebtAll>0?fmtShort(totalDebtAll):'—'}</div>
            </div>
          </div>
        </div>
      </div>
    <div style="padding:0 16px;margin-top:14px">
      <!-- АЛЕРТЫ -->
      ${alerts.length?`<div style="border-radius:16px;border:1px solid rgba(204,123,123,.25);overflow:hidden;margin-bottom:14px">
        ${alerts.map((a,i)=>`<div style="display:flex;align-items:center;gap:10px;padding:11px 14px;${i<alerts.length-1?'border-bottom:1px solid rgba(204,123,123,.15)':''}">
          <i class="ph ph-${a.red?'warning-circle':'clock'}" style="color:${a.red?'var(--red)':'var(--gold)'};font-size:16px;flex-shrink:0"></i>
          <div style="flex:1;font-size:13px;font-weight:500">${a.text}</div>
          <div style="font-size:11px;color:${a.red?'var(--red)':'var(--gold)'};font-weight:600;flex-shrink:0">${a.sub}</div>
        </div>`).join('')}
      </div>`:''}
      <!-- ПРОЕКТЫ горизонтально -->
      <div style="display:flex;gap:10px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px;margin-bottom:14px">
        ${db.objects.map(obj=>{
          const oFact=(obj.stages||[]).flatMap(s=>s.positions||[]).reduce((a,p)=>a+posFact(p),0);
          const oSmeta=(obj.stages||[]).flatMap(s=>s.positions||[]).reduce((a,p)=>a+posSmeta(p),0);
          const p2=oSmeta>0?Math.min(oFact/oSmeta*100,100):0;
          const isAct=obj.id===db.activeObjectId;
          const col=p2>=80?'var(--green)':'var(--gold)';
          const activeStages=(obj.stages||[]).filter(s=>s.status==='active').length;
          return`<div onclick="switchObject('${obj.id}')" style="flex-shrink:0;width:160px;background:${isAct?'rgba(201,170,124,.08)':'var(--bg2)'};border:1px solid ${isAct?'rgba(201,170,124,.35)':'var(--border)'};border-radius:18px;padding:14px;cursor:pointer">
            <div style="font-size:24px;margin-bottom:8px">${obj.icon}</div>
            <div style="font-size:13px;font-weight:700;margin-bottom:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${tName(obj)||obj.name}</div>
            <div style="font-size:10px;color:var(--text3);margin-bottom:8px">${activeStages} ${lang==='ru'?'акт.':'active'} · ${(obj.stages||[]).length} ${lang==='ru'?'эт.':'st.'}</div>
            <div style="height:3px;background:rgba(255,255,255,.07);border-radius:2px;margin-bottom:6px"><div style="height:100%;width:${p2}%;background:${col};border-radius:2px"></div></div>
            <div style="font-family:'DM Mono',monospace;font-size:13px;font-weight:700;color:${col}">${Math.round(p2)}%</div>
          </div>`;
        }).join('')}
        <div onclick="addObjectPrompt()" style="flex-shrink:0;width:56px;background:none;border:2px dashed rgba(201,170,124,.2);border-radius:18px;display:flex;align-items:center;justify-content:center;color:var(--gold);font-size:22px;cursor:pointer"><i class="ph ph-plus"></i></div>
      </div>
      <!-- ЗАДОЛЖЕННОСТИ -->
      ${debtors.length?`<div style="margin-bottom:14px">
        <div style="font-size:10px;color:var(--red);text-transform:uppercase;letter-spacing:.8px;font-weight:600;margin-bottom:8px"><i class="ph ph-warning"></i> ${lang==='ru'?'К выплате':'Debts'} · ${fmtShort(debtors.reduce((a,c)=>a+c.debt,0))}</div>
        ${debtors.map(c=>`<div style="background:var(--bg3);border-radius:14px;padding:12px 14px;margin-bottom:8px;display:flex;align-items:center;gap:10px">
          <div style="width:36px;height:36px;border-radius:50%;background:rgba(204,123,123,.1);display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;color:var(--text2);flex-shrink:0">${c.name[0].toUpperCase()}</div>
          <div style="flex:1;min-width:0">
            <div style="font-size:13px;font-weight:700">${c.name}</div>
            <div style="font-size:11px;color:var(--text3);margin-top:1px">${c.specialization||''}</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-shrink:0">
            <div style="text-align:right">
              <div style="font-family:'DM Mono',monospace;font-size:14px;font-weight:700;color:var(--red)">${fmtShort(c.debt)}</div>
              <div style="font-size:9px;color:var(--text3)">${lang==='ru'?'выпл.':'paid'} ${fmtShort(c.paid)}</div>
            </div>
            ${c.phone?`<a href="tel:${c.phone}" style="width:32px;height:32px;border-radius:50%;background:rgba(128,200,154,.1);display:flex;align-items:center;justify-content:center;color:var(--green);font-size:15px;text-decoration:none"><i class="ph ph-phone"></i></a>`:''}
          </div>
        </div>`).join('')}
      </div>`:''}
      <!-- ЖУРНАЛ + быстрая заметка -->
      <div style="background:var(--bg3);border-radius:14px;overflow:hidden;margin-bottom:14px">
        <div style="padding:12px 14px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;border-bottom:1px solid rgba(255,255,255,.05)" onclick="goJournal()">
          <div style="display:flex;align-items:center;gap:8px">
            <i class="ph ph-list" style="color:var(--text3);font-size:16px"></i>
            <div>
              <div style="font-size:13px;font-weight:600">${l3('Журнал','Jurnal','Activity')}</div>
              <div style="font-size:11px;color:var(--text3);margin-top:1px">${entries.length?entries[0].text.slice(0,38)+(entries[0].text.length>38?'…':''):l3('Нет записей','Qeyd yoxdur','No entries')}</div>
            </div>
          </div>
          <i class="ph ph-arrow-right" style="color:var(--gold);font-size:15px;flex-shrink:0"></i>
        </div>
        <div style="display:flex;align-items:center;gap:8px;padding:8px 14px">
          <input type="text" id="homeQuickNote" placeholder="${l3('Быстрая заметка...','Sürətli qeyd...','Quick note...')}" style="flex:1;background:none;border:none;color:var(--text);font-family:'Mulish',sans-serif;font-size:13px;outline:none;-webkit-user-select:text;user-select:text" onkeydown="if(event.key==='Enter'){homeAddNote();}" />
          <button onclick="homeAddNote()" style="background:none;border:none;color:var(--gold);font-size:18px;cursor:pointer;padding:4px"><i class="ph ph-paper-plane-right"></i></button>
        </div>
      </div>
    </div>
    </div>`;
}
let _calcMode='concrete';
function showCalc(){
  const modes=[
    {id:'concrete',icon:'🧱',ru:'Бетон',az:'Beton',en:'Concrete'},
    {id:'brick',icon:'🏗',ru:'Кирпич',az:'Kərpic',en:'Brick'},
    {id:'area',icon:'📐',ru:'Площадь',az:'Sahə',en:'Area'},
    {id:'plaster',icon:'🎨',ru:'Штукатурка',az:'Suvaq',en:'Plaster'},
    {id:'roof',icon:'🏠',ru:'Кровля',az:'Dam',en:'Roof'},
  ];
  const inp=(id,lbl,ph='0',val='')=>`<div style="margin-bottom:12px">
    <label style="font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:.7px;display:block;margin-bottom:6px">${lbl}</label>
    <input type="number" id="${id}" placeholder="${ph}" ${val?`value="${val}"`:''}  oninput="calcUpdate()" style="-webkit-user-select:text;user-select:text"/>
  </div>`;
  const renderCalcContent=()=>{
    const m=_calcMode;
    const hint=(t)=>`<div style="display:flex;align-items:center;gap:6px;font-size:11px;color:var(--text3);margin-bottom:16px;padding:8px 12px;background:rgba(255,255,255,.03);border-radius:10px"><i class="ph ph-info"></i> ${t}</div>`;
    if(m==='concrete')return hint(lang==='ru'?'Объём = Длина × Ширина × Высота':'Volume = Length × Width × Height')+
      inp('calcL',lang==='ru'?'Длина (м)':'Length (m)')+
      inp('calcW',lang==='ru'?'Ширина (м)':'Width (m)')+
      inp('calcH',lang==='ru'?'Высота (м)':'Height (m)')+
      `<div class="calc-result" id="calcResult"></div>`;
    if(m==='brick')return hint(lang==='ru'?'Стандартный кирпич 250×120×65 мм, шов 10 мм':'Standard brick 250×120×65mm, joint 10mm')+
      inp('calcL',lang==='ru'?'Длина стены (м)':'Wall length (m)')+
      inp('calcH',lang==='ru'?'Высота стены (м)':'Wall height (m)')+
      inp('calcT',lang==='ru'?'Толщина кладки (м)':'Wall thickness (m)','0.25')+
      `<div class="calc-result" id="calcResult"></div>`;
    if(m==='area')return hint(lang==='ru'?'Площадь прямоугольника':'Rectangle area')+
      inp('calcL',lang==='ru'?'Длина (м)':'Length (m)')+
      inp('calcW',lang==='ru'?'Ширина (м)':'Width (m)')+
      `<div class="calc-result" id="calcResult"></div>`;
    if(m==='plaster')return hint(lang==='ru'?'Расход штукатурки на площадь':'Plaster consumption')+
      inp('calcL',lang==='ru'?'Длина стены (м)':'Wall length (m)')+
      inp('calcH',lang==='ru'?'Высота стены (м)':'Wall height (m)')+
      inp('calcK',lang==='ru'?'Расход (кг/м²)':'kg per m²','10','10')+
      `<div class="calc-result" id="calcResult"></div>`;
    if(m==='roof')return hint(lang==='ru'?'Площадь кровли увеличивается с уклоном':'Roof area increases with slope angle')+
      inp('calcL',lang==='ru'?'Длина (м)':'Length (m)')+
      inp('calcW',lang==='ru'?'Ширина (м)':'Width (m)')+
      inp('calcK',lang==='ru'?'Уклон (°)':'Slope (°)','30','30')+
      `<div class="calc-result" id="calcResult"></div>`;
    return '';
  };
  const tabs=modes.map(md=>`<button onclick="_calcMode='${md.id}';document.getElementById('calcBody').innerHTML=renderCalcContent();calcUpdate()" style="display:flex;align-items:center;gap:6px;padding:8px 14px;border-radius:12px;font-size:13px;font-weight:600;cursor:pointer;font-family:'Mulish',sans-serif;border:1px solid ${_calcMode===md.id?'var(--gold)':'var(--border)'};background:${_calcMode===md.id?'rgba(201,170,124,.12)':'var(--bg2)'};color:${_calcMode===md.id?'var(--gold)':'var(--text3)'};transition:all .18s">${md.icon} ${md[lang]||md.ru}</button>`).join('');
  showModal(`<div class="modal-handle"></div>
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:18px">
      <div style="width:40px;height:40px;border-radius:12px;background:rgba(201,170,124,.12);display:flex;align-items:center;justify-content:center">
        <i class="ph ph-calculator" style="font-size:20px;color:var(--gold)"></i>
      </div>
      <div>
        <div style="font-family:'Unbounded',sans-serif;font-size:15px;font-weight:700">${lang==='ru'?'Калькулятор':'Calculator'}</div>
        <div style="font-size:11px;color:var(--text3)">${lang==='ru'?'Стройматериалы':'Construction materials'}</div>
      </div>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:18px;padding-bottom:16px;border-bottom:1px solid var(--border)">${tabs}</div>
    <div id="calcBody">${renderCalcContent()}</div>`);
  window.renderCalcContent=renderCalcContent;
  setTimeout(calcUpdate,50);
}
function calcUpdate(){
  const L=parseFloat(document.getElementById('calcL')?.value)||0;
  const W=parseFloat(document.getElementById('calcW')?.value)||0;
  const H=parseFloat(document.getElementById('calcH')?.value)||0;
  const K=parseFloat(document.getElementById('calcK')?.value)||0;
  const el=document.getElementById('calcResult');
  if(!el)return;
  let result='',sub='';
  if(_calcMode==='concrete'){
    const v=L*W*H;
    result=(v>0?v.toFixed(2)+' м³':'—');
    if(v>0)sub=`≈ ${Math.ceil(v*400)} кг цемента (М200) · ≈ ${Math.ceil(v*0.8)} м³ щебня`;
  }else if(_calcMode==='brick'){
    // стандартный кирпич 250×120×65мм, шов 10мм
    const brickVol=0.26*0.13*0.075;
    const wallVol=L*H*Math.max(W,0.12);
    const n=Math.ceil(wallVol/brickVol*1.05);
    result=(wallVol>0?n+' шт':'—');
    if(wallVol>0)sub=`Объём кладки: ${wallVol.toFixed(2)} м³ · +5% запас`;
  }else if(_calcMode==='area'){
    const a=L*W;
    result=(a>0?a.toFixed(2)+' м²':'—');
    if(a>0)sub=`Периметр: ${(2*(L+W)).toFixed(1)} м`;
  }else if(_calcMode==='plaster'){
    const a=L*H;
    const kg=a*(K||10);
    const bags=Math.ceil(kg/25);
    result=(a>0?kg.toFixed(0)+' кг':'—');
    if(a>0)sub=`${bags} мешков по 25 кг · площадь ${a.toFixed(1)} м²`;
  }else if(_calcMode==='roof'){
    const angle=(K||30)*Math.PI/180;
    const a=L*W/Math.cos(angle);
    result=(a>0?a.toFixed(2)+' м²':'—');
    if(a>0)sub=`Горизонтальная: ${(L*W).toFixed(1)} м² · увеличение +${((a/(L*W||1)-1)*100).toFixed(0)}%`;
  }
  el.innerHTML=result==='—'?'':`
    <div style="background:rgba(201,170,124,.08);border:1px solid rgba(201,170,124,.25);border-radius:14px;padding:14px 16px;margin-top:4px">
      <div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:.6px;margin-bottom:4px">${lang==='ru'?'Результат':'Result'}</div>
      <div style="font-family:'DM Mono',monospace;font-size:22px;font-weight:700;color:var(--gold)">${result}</div>
      ${sub?`<div style="font-size:11px;color:var(--text2);margin-top:6px">${sub}</div>`:''}
    </div>`;
}
function renderMore(){
  const title=lang==='ru'?'Ещё':lang==='az'?'Daha çox':'More';
  document.getElementById('moreContent').innerHTML=`
    <div class="tab-page-title">${title}</div>
    <div style="padding:0 16px;display:flex;flex-direction:column;gap:10px">
      <button onclick="showAnalytics()" class="btn btn-secondary" style="justify-content:flex-start;gap:12px;padding:16px"><i class="ph ph-chart-bar" style="font-size:20px"></i> ${lang==='ru'?'Аналитика':'Analytics'}</button>
      <div style="background:var(--bg2);border:1px solid var(--border);border-radius:16px;padding:16px">
        <div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:.8px;margin-bottom:12px">${lang==='ru'?'Язык':lang==='az'?'Dil':'Language'}</div>
        <div style="display:flex;gap:8px">
          ${['az','ru','en'].map(l=>`<button onclick="setLang('${l}')" style="flex:1;padding:10px;border-radius:10px;border:1px solid ${lang===l?'var(--gold)':'var(--border)'};background:${lang===l?'rgba(201,170,124,.1)':'none'};color:${lang===l?'var(--gold)':'var(--text2)'};font-size:13px;font-weight:700;cursor:pointer;font-family:'Mulish',sans-serif">${l.toUpperCase()}</button>`).join('')}
        </div>
      </div>
      <button onclick="exportPDF()" class="btn btn-secondary" style="justify-content:flex-start;gap:12px;padding:16px"><i class="ph ph-file" style="font-size:20px"></i> PDF ${lang==='ru'?'Экспорт':'Export'}</button>
      <button onclick="exportData()" class="btn btn-secondary" style="justify-content:flex-start;gap:12px;padding:16px"><i class="ph ph-export" style="font-size:20px"></i> ${lang==='ru'?'Экспорт JSON':'Export JSON'}</button>
      <button id="moreImportBtn" class="btn btn-secondary" style="justify-content:flex-start;gap:12px;padding:16px;width:100%"><i class="ph ph-download" style="font-size:20px"></i> ${lang==='ru'?'Импорт JSON':'Import JSON'}</button>
      <button onclick="showCalc()" class="btn btn-secondary" style="justify-content:flex-start;gap:12px;padding:16px"><i class="ph ph-calculator" style="font-size:20px"></i> ${lang==='ru'?'Калькулятор материалов':'Material calculator'}</button>
      <button onclick="pinSettings()" class="btn btn-secondary" style="justify-content:flex-start;gap:12px;padding:16px"><i class="ph ph-lock" style="font-size:20px"></i> PIN</button>
      <!-- Firebase Auth -->
      <div style="background:var(--bg2);border:1px solid var(--border);border-radius:14px;padding:14px 16px">
        <div style="font-size:10px;color:var(--text3);text-transform:uppercase;letter-spacing:.8px;margin-bottom:10px">☁️ ${l3('Облачный аккаунт','Bulud hesabı','Cloud account')}</div>
        ${_fbUser?`
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
            <img src="${_fbUser.photoURL||''}" style="width:36px;height:36px;border-radius:50%;${_fbUser.photoURL?'':'display:none'}"/>
            <div>
              <div style="font-size:13px;font-weight:600">${_fbUser.displayName||''}</div>
              <div style="font-size:11px;color:var(--text3)">${_fbUser.email||''}</div>
            </div>
          </div>
          <div style="display:flex;gap:8px">
            <button onclick="cloudSave();showToast('Синхронизировано ✓')" class="btn btn-sm" style="flex:1;background:rgba(128,200,154,.1);color:var(--green);border:1px solid rgba(128,200,154,.2)">☁️ ${l3('Синхronizasiya','Sinxronizasiya','Sync now')}</button>
            <button onclick="signOut()" class="btn btn-sm btn-secondary">${l3('Выйти','Çıxış','Sign out')}</button>
          </div>
        `:`
          <div style="font-size:13px;color:var(--text2);margin-bottom:10px">${lang==='ru'?'Войдите чтобы данные сохранялись в облаке и были доступны на всех устройствах':'Sign in to sync data across devices'}</div>
          <button onclick="signInWithGoogle()" style="width:100%;display:flex;align-items:center;justify-content:center;gap:10px;background:white;color:#1f1f1f;border:none;border-radius:10px;padding:12px;font-size:14px;font-weight:600;font-family:'Mulish',sans-serif;cursor:pointer">
            <svg width="18" height="18" viewBox="0 0 18 18"><path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.875 2.684-6.615z"/><path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332C2.438 15.983 5.482 18 9 18z"/><path fill="#FBBC05" d="M3.964 10.71c-.18-.54-.282-1.117-.282-1.71s.102-1.17.282-1.71V4.958H.957C.347 6.173 0 7.548 0 9s.348 2.827.957 4.042l3.007-2.332z"/><path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58z"/></svg>
            ${l3('Войти через Google','Google ilə daxil ol','Sign in with Google')}
          </button>
        `}
      </div>
      <div style="background:var(--bg2);border:1px solid var(--border);border-radius:14px;padding:14px 16px;font-size:11px;color:var(--text3);display:flex;align-items:center;gap:10px">
        <i class="ph ph-coins" style="font-size:16px"></i>
        ${lang==='ru'?'Данные хранятся на устройстве':'Data stored on device'}
        <span id="storageBadge" style="margin-left:4px;color:var(--gold)"></span>
      </div>
    </div>`;
  // Импорт
  setTimeout(()=>{
    const btn=document.getElementById('moreImportBtn');
    if(btn)btn.onclick=()=>document.getElementById('importFile').click();
  },0);
  updateStorageBadge();
}

function onTabAdd(){
  const onPos=!document.getElementById('pagePos').classList.contains('page-hidden-right');
  const onDetail=!document.getElementById('pageDetail').classList.contains('page-hidden-right');
  // На детальных страницах — контекстное действие
  if(onPos){
    const wf=document.getElementById('workFormOuter');
    if(wf&&wf.style.display==='none'){toggleWorkForm();}
    document.getElementById('workFormOuter')?.scrollIntoView({behavior:'smooth',block:'center'});
    document.getElementById('newWorkName')?.focus();
    return;
  }
  if(onDetail){
    document.getElementById('newPosName')?.focus();
    document.getElementById('newPosName')?.scrollIntoView({behavior:'smooth',block:'center'});
    return;
  }
  // На главных экранах — быстрое меню
  showQuickActions();
}

function showQuickActions(){
  const o=curObj();
  showModal(`<div class="modal-handle"></div>
    <div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:.8px;font-weight:600;margin-bottom:14px">${l3('Быстрые действия','Sürətli əməliyyatlar','Quick actions')}</div>
    <div style="display:flex;flex-direction:column;gap:8px">
      <button onclick="closeModal();addObjectPrompt()" style="display:flex;align-items:center;gap:14px;background:var(--bg3);border:none;border-radius:14px;padding:14px 16px;cursor:pointer;width:100%;text-align:left">
        <div style="width:40px;height:40px;border-radius:12px;background:rgba(201,170,124,.12);display:flex;align-items:center;justify-content:center;font-size:20px;color:var(--gold);flex-shrink:0"><i class="ph ph-buildings"></i></div>
        <div><div style="font-size:14px;font-weight:700;color:var(--text)">${l3('Новый проект','Yeni layihə','New project')}</div><div style="font-size:11px;color:var(--text3);margin-top:2px">${l3('Добавить объект строительства','Tikinti layihəsi','Add a construction project')}</div></div>
      </button>
      ${o?`<button onclick="closeModal();showStageModal(null)" style="display:flex;align-items:center;gap:14px;background:var(--bg3);border:none;border-radius:14px;padding:14px 16px;cursor:pointer;width:100%;text-align:left">
        <div style="width:40px;height:40px;border-radius:12px;background:rgba(128,200,154,.1);display:flex;align-items:center;justify-content:center;font-size:20px;color:var(--green);flex-shrink:0"><i class="ph ph-hammer"></i></div>
        <div><div style="font-size:14px;font-weight:700;color:var(--text)">${l3('Новый этап','Yeni mərhələ','New stage')}</div><div style="font-size:11px;color:var(--text3);margin-top:2px">${tName(o)||o.name}</div></div>
      </button>`:``}
      ${o?`<button onclick="closeModal();goJournal()" style="display:flex;align-items:center;gap:14px;background:var(--bg3);border:none;border-radius:14px;padding:14px 16px;cursor:pointer;width:100%;text-align:left">
        <div style="width:40px;height:40px;border-radius:12px;background:rgba(123,184,204,.1);display:flex;align-items:center;justify-content:center;font-size:20px;color:var(--blue);flex-shrink:0"><i class="ph ph-note-pencil"></i></div>
        <div><div style="font-size:14px;font-weight:700;color:var(--text)">${l3('Заметка в журнал','Jurnala qeyd','Add note')}</div><div style="font-size:11px;color:var(--text3);margin-top:2px">${l3('Записать событие или заметку','Hadisə qeyd edin','Record an event or note')}</div></div>
      </button>`:``}
      <button onclick="closeModal();switchTab('masters')" style="display:flex;align-items:center;gap:14px;background:var(--bg3);border:none;border-radius:14px;padding:14px 16px;cursor:pointer;width:100%;text-align:left">
        <div style="width:40px;height:40px;border-radius:12px;background:rgba(204,123,123,.1);display:flex;align-items:center;justify-content:center;font-size:20px;color:var(--red);flex-shrink:0"><i class="ph ph-coins"></i></div>
        <div><div style="font-size:14px;font-weight:700;color:var(--text)">${l3('Выплатить мастеру','Usta ödənişi','Pay contractor')}</div><div style="font-size:11px;color:var(--text3);margin-top:2px">${l3('Перейти к списку мастеров','Ustalar siyahısı','Go to contractors')}</div></div>
      </button>
    </div>`);
}

function showProjectsPage(){
  const objs=db.objects;
  const title=lang==='ru'?'Проекты':lang==='az'?'Layihələr':'Projects';
  const addLabel=lang==='ru'?'Новый объект':lang==='az'?'Yeni obyekt':'New project';
  let html='<div class="modal-handle"></div>'+
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">'+
      '<div class="modal-title" style="margin-bottom:0"><i class="ph ph-folder-open"></i> '+title+'</div>'+
      '<button onclick="closeModal();showObjectModal()" style="background:rgba(201,170,124,.1);border:1px solid rgba(201,170,124,.2);color:var(--gold);border-radius:10px;padding:6px 12px;font-size:12px;font-weight:600;cursor:pointer">＋ '+addLabel+'</button>'+
    '</div>';
  objs.forEach(function(o){
    const tf=(o.stages||[]).reduce(function(a,s){return (s.positions||[]).reduce(function(b,p){return b+posFact(p);},a);},0);
    const isActive=o.id===db.activeObjectId;
    html+='<div style="display:flex;align-items:center;gap:12px;padding:12px;border-radius:14px;margin-bottom:8px;background:'+(isActive?'rgba(201,170,124,.08)':'var(--bg3)')+';border:1px solid '+(isActive?'rgba(201,170,124,.25)':'var(--border)')+';cursor:pointer" onclick="switchToObject(\''+o.id+'\')">'+
      '<div style="width:44px;height:44px;border-radius:12px;background:rgba(201,170,124,.1);border:1px solid rgba(201,170,124,.15);display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0">'+o.icon+'</div>'+
      '<div style="flex:1;min-width:0">'+
        '<div style="font-size:14px;font-weight:700;margin-bottom:2px">'+(o.name||'')+'</div>'+
        '<div style="font-size:11px;color:var(--text3)">'+(o.stages||[]).length+' '+(lang==='ru'?'этапов':'stages')+' · '+fmtShort(tf)+'</div>'+
      '</div>'+
      (isActive?'<div style="font-size:16px;color:var(--gold)"><i class="ph ph-check-circle"></i></div>':'')+
    '</div>';
  });
  showModal(html);
}

function switchToObject(id){
  db.activeObjectId=id;
  saveDB();
  switchTab('home');
}

function showMorePage(){
  const title=lang==='ru'?'Ещё':lang==='az'?'Daha çox':'More';
  const html='<div class="modal-handle"></div>'+
    '<div class="modal-title">••• '+title+'</div>'+
    '<div style="display:flex;flex-direction:column;gap:8px">'+
      // Язык
      '<div style="background:var(--bg3);border-radius:14px;padding:14px 16px">'+
        '<div style="font-size:11px;color:var(--text3);text-transform:uppercase;letter-spacing:.8px;margin-bottom:10px">'+(lang==='ru'?'Язык':lang==='az'?'Dil':'Language')+'</div>'+
        '<div style="display:flex;gap:8px">'+
          '<button data-lang="az" style="flex:1;padding:8px;border-radius:10px;border:1px solid '+(lang==='az'?'var(--gold)':'var(--border)')+';background:'+(lang==='az'?'rgba(201,170,124,.1)':'none')+';color:'+(lang==='az'?'var(--gold)':'var(--text2)')+';font-size:13px;font-weight:600;cursor:pointer">AZ</button>'+
          '<button data-lang="ru" style="flex:1;padding:8px;border-radius:10px;border:1px solid '+(lang==='ru'?'var(--gold)':'var(--border)')+';background:'+(lang==='ru'?'rgba(201,170,124,.1)':'none')+';color:'+(lang==='ru'?'var(--gold)':'var(--text2)')+';font-size:13px;font-weight:600;cursor:pointer">RU</button>'+
          '<button data-lang="en" style="flex:1;padding:8px;border-radius:10px;border:1px solid '+(lang==='en'?'var(--gold)':'var(--border)')+';background:'+(lang==='en'?'rgba(201,170,124,.1)':'none')+';color:'+(lang==='en'?'var(--gold)':'var(--text2)')+';font-size:13px;font-weight:600;cursor:pointer">EN</button>'+
        '</div>'+
      '</div>'+
      // PDF
      '<button onclick="closeModal();exportPDF()" style="background:var(--bg3);border:1px solid var(--border);border-radius:14px;padding:14px 16px;font-size:14px;font-weight:600;color:var(--text);cursor:pointer;text-align:left"><i class="ph ph-file"></i> PDF '+(lang==='ru'?'Экспорт':'Export')+'</button>'+
      // Экспорт JSON
      '<button onclick="closeModal();exportData()" style="background:var(--bg3);border:1px solid var(--border);border-radius:14px;padding:14px 16px;font-size:14px;font-weight:600;color:var(--text);cursor:pointer;text-align:left"><i class="ph ph-export"></i> '+(lang==='ru'?'Экспорт JSON':'Export JSON')+'</button>'+
      // Импорт JSON
      '<button id="moreImportBtn" style="background:var(--bg3);border:1px solid var(--border);border-radius:14px;padding:14px 16px;font-size:14px;font-weight:600;color:var(--text);cursor:pointer;text-align:left;width:100%"><i class="ph ph-download"></i> '+(lang==='ru'?'Импорт JSON':'Import JSON')+'</button>'+
      // PIN
      '<button onclick="closeModal();pinSettings()" style="background:var(--bg3);border:1px solid var(--border);border-radius:14px;padding:14px 16px;font-size:14px;font-weight:600;color:var(--text);cursor:pointer;text-align:left"><i class="ph ph-lock"></i> PIN</button>'+
      // Хранилище
      '<div style="background:var(--bg3);border-radius:14px;padding:12px 16px;font-size:11px;color:var(--text3)">'+
        '<i class="ph ph-coins"></i> '+(lang==='ru'?'Данные хранятся на устройстве':'Data stored on device')+
        '<span id="storageBadge" style="margin-left:8px;color:var(--gold)"></span>'+
      '</div>'+
    '</div>';
  showModal(html);
  setTimeout(function(){
    document.querySelectorAll('[data-lang]').forEach(function(btn){
      btn.addEventListener('click',function(){setLang(btn.dataset.lang);});
    });
    const ib=document.getElementById('moreImportBtn');
    if(ib)ib.addEventListener('click',function(){closeModal();document.getElementById('importFile').click();});
  },0);
}

function setLang(l){
  lang=l;
  localStorage.setItem('isapp_lang',l);
  const prevTab=_activeTab; // сохраняем до closeModal который может сбросить таб
  closeModal();
  _activeTab=prevTab; // восстанавливаем
  updateTabLabels();
  // Перерисовать текущую активную вкладку
  if(prevTab==='home'){renderAnalytics();}
  else if(prevTab==='masters'){renderMasters();}
  else if(prevTab==='projects'){renderDash();setTimeout(initCarouselDots,150);}
  else if(prevTab==='analytics'){renderProjects();}
  else if(prevTab==='more'){renderMore();}
  else{renderAnalytics();}
}

function updateTabLabels(){
  const labels={
    home:{ru:'Главная',az:'Əsas',en:'Home'},
    masters:{ru:'Мастера',az:'Ustalar',en:'Masters'},
    projects:{ru:'Проекты',az:'Layihələr',en:'Projects'},
    more:{ru:'Ещё',az:'Daha',en:'More'}
  };
  Object.keys(labels).forEach(function(t){
    const el=document.getElementById('tabLabel'+t.charAt(0).toUpperCase()+t.slice(1));
    if(el)el.textContent=labels[t][lang]||labels[t].ru;
  });
  // Бейдж на Мастера если есть должники
  const mastersTab=document.getElementById('tab-masters');
  if(mastersTab){
    const hasDebt=loadContractors().some(c=>getContractorStats(c.name).debt>0);
    let badge=mastersTab.querySelector('.tab-badge');
    if(hasDebt&&!badge){
      badge=document.createElement('div');badge.className='tab-badge';
      mastersTab.appendChild(badge);
    }else if(!hasDebt&&badge){badge.remove();}
  }
}

function setupFormScroll(){
  document.addEventListener('focusin', e=>{
    const input=e.target;
    if(!input.matches('input,textarea'))return;
    const form=input.closest('#workFormOuter,#matFormOuter');
    if(!form)return;
    setTimeout(()=>{
      form.scrollIntoView({behavior:'smooth',block:'nearest'});
      input.scrollIntoView({behavior:'smooth',block:'center'});
    },300);
  });
}
function toggleWorkExtra(){
  const el=document.getElementById('workExtraFields');
  const btn=document.getElementById('workExtraBtn');
  if(!el)return;
  const open=el.style.display==='none';
  el.style.display=open?'block':'none';
  if(btn)btn.textContent=(open?'▾ ':'▸ ')+(lang==='ru'?'Дополнительно':lang==='az'?'Əlavə':'More');
}
function fadeOutForm(el, cb){
  if(!el||el.style.display==='none'){if(cb)cb();return;}
  el.style.transition='opacity .2s ease';
  el.style.opacity='0';
  setTimeout(()=>{
    el.style.display='none';
    el.style.opacity='';
    el.style.transition='';
    if(cb)cb();
  },200);
}
function toggleWorkForm(){
  const outer=document.getElementById('workFormOuter');
  const matOuter=document.getElementById('matFormOuter');
  if(!outer)return;
  const open=outer.style.display==='none';
  if(open){
    if(matOuter)matOuter.style.display='none';
    outer.style.display='block';
    outer.style.opacity='0';
    outer.classList.remove('form-slide');void outer.offsetWidth;
    outer.classList.add('form-slide');
    outer.style.opacity='';
  } else {
    fadeOutForm(outer);
  }
}
function toggleMatForm(){
  const outer=document.getElementById('matFormOuter');
  const workOuter=document.getElementById('workFormOuter');
  if(!outer)return;
  const open=outer.style.display==='none';
  if(open){
    if(workOuter)workOuter.style.display='none';
    outer.style.display='block';
    outer.style.opacity='0';
    outer.classList.remove('form-slide');void outer.offsetWidth;
    outer.classList.add('form-slide');
    outer.style.opacity='';
  } else {
    fadeOutForm(outer);
  }
}
function animateNums(){
  // Анимируем все числа с классом stat-val на текущей странице
  document.querySelectorAll('.stat-val,.bb-val,.scs-val').forEach(el=>{
    el.classList.remove('num-pop');
    void el.offsetWidth;
    el.classList.add('num-pop');
  });
}
let db=loadDB();
let activeStageId=null,activePosId=null;
const curObj=()=>db.objects.find(o=>o.id===db.activeObjectId)||db.objects[0];
const stages=()=>curObj().stages||[];
const newId=()=>Date.now()+Math.floor(Math.random()*9999);
// calcs
const workTotal=w=>w.contractAmount||0;
const matTotal=m=>(m.qty||1)*(m.price||0);
const posSmeta=p=>(p.works||[]).reduce((a,w)=>a+workTotal(w),0)+(p.mats||[]).reduce((a,m)=>a+matTotal(m),0);
const posDebt=p=>(p.works||[]).reduce((a,w)=>a+Math.max(0,(w.contractAmount||0)-(w.paid||0)),0);
const posFact=p=>(p.works||[]).reduce((a,w)=>a+(w.paid||0),0)+(p.mats||[]).reduce((a,m)=>a+matTotal(m),0);
const stageSmeta=s=>(s.positions||[]).reduce((a,p)=>a+posSmeta(p),0);
const stageDebt=s=>(s.positions||[]).reduce((a,p)=>a+(p.works||[]).reduce((b,w)=>b+Math.max(0,(w.contractAmount||0)-(w.paid||0)),0),0);
const stagePaid=s=>(s.positions||[]).reduce((a,p)=>a+(p.works||[]).reduce((b,w)=>b+(w.paid||0),0),0);
const stageContract=s=>(s.positions||[]).reduce((a,p)=>a+(p.works||[]).reduce((b,w)=>b+(w.contractAmount||0),0),0);
const isOverdue=w=>{if(w.done||!w.endDate)return false;const t=new Date();t.setHours(0,0,0,0);return new Date(w.endDate)<t;};
const posHasOverdue=p=>(p.works||[]).some(w=>isOverdue(w));
const stageHasOverdue=s=>(s.positions||[]).some(p=>posHasOverdue(p));
const stageOverdueCount=s=>(s.positions||[]).reduce((a,p)=>a+(p.works||[]).filter(w=>isOverdue(w)).length,0);
const isStageDeadlineOverdue=s=>{if(!s.endDate||s.status==='done')return false;const t=new Date();t.setHours(0,0,0,0);return new Date(s.endDate)<t;};
const stageFact=s=>(s.positions||[]).reduce((a,p)=>a+posFact(p),0);
const totalSmeta=()=>stages().reduce((a,s)=>a+stageSmeta(s),0);
const totalFact=()=>stages().reduce((a,s)=>a+stageFact(s),0);
const totalBudget=()=>curObj().totalBudget||0;
const OBJ_ICONS=['🏠','🏡','🏗','🏢','🏬','🏭','🌳','🌿','🏊','🔑','⬛','🧱'];
const ICONS=['🏠','🏗','⬛','🪟','⚙️','🎨','🌿','🧱','🔧','💡','🚿','🛠','🏡','🌲','🪣','🔑','🏊','🌳'];
const COLORS=['#C9AA7C','#7BB8CC','#CC7B7B','#9E8ED4','#80C89A','#C8C07E','#CC9B7B','#7BC4CC','#B87BB8','#7BA8CC'];

// Словарь переводов для шаблонов
const TPL_TR={
  'Фундамент':{az:'Özül',en:'Foundation'},
  'Коробка дома':{az:'Ev korpusu',en:'House shell'},
  'Окна и двери':{az:'Pəncərə və qapılar',en:'Windows & doors'},
  'Электрика':{az:'Elektrik',en:'Electrical'},
  'Водопровод':{az:'Su kəməri',en:'Plumbing'},
  'Отопление':{az:'İstilik',en:'Heating'},
  'Отделка':{az:'Bəzək işləri',en:'Finishing'},
  'Бассейн':{az:'Hovuz',en:'Swimming pool'},
  'Земляные работы':{az:'Torpaq işləri',en:'Earthworks'},
  'Копка котлована':{az:'Qazmaq',en:'Excavation'},
  'Вывоз грунта':{az:'Torpaq daşıma',en:'Soil removal'},
  'Опалубка':{az:'Qəlib',en:'Formwork'},
  'Монтаж опалубки':{az:'Qəlib qurulması',en:'Formwork installation'},
  'Доски':{az:'Taxtalar',en:'Boards'},
  'Крепёж':{az:'Bərkitmə',en:'Fasteners'},
  'Армирование':{az:'Armatura işləri',en:'Reinforcement'},
  'Вязка арматуры':{az:'Armatura bağlama',en:'Rebar tying'},
  'Арматура 12мм':{az:'Armatura 12mm',en:'Rebar 12mm'},
  'Проволока':{az:'Məftil',en:'Wire'},
  'Бетонирование':{az:'Betonlama',en:'Concreting'},
  'Заливка бетона':{az:'Beton tökmə',en:'Concrete pouring'},
  'Бетон М300':{az:'Beton M300',en:'Concrete M300'},
  'Кладка стен':{az:'Divar hörməsi',en:'Wall masonry'},
  'Каменщики':{az:'Hörücülər',en:'Bricklayers'},
  'Кирпич/блок':{az:'Kərpic/blok',en:'Brick/block'},
  'Цемент':{az:'Sement',en:'Cement'},
  'Песок':{az:'Qum',en:'Sand'},
  'Перекрытие':{az:'Döşəmə',en:'Floor slab'},
  'Монтаж плит':{az:'Plitələrin quraşdırılması',en:'Slab installation'},
  'Плиты перекрытия':{az:'Döşəmə plitələri',en:'Floor slabs'},
  'Кровля':{az:'Dam',en:'Roof'},
  'Монтаж стропил':{az:'Çərçivə quraşdırılması',en:'Rafter installation'},
  'Укладка кровли':{az:'Dam örtüyü',en:'Roofing'},
  'Стропила':{az:'Çərçivə taxtaları',en:'Rafters'},
  'Кровельный материал':{az:'Dam örtüyü materialı',en:'Roofing material'},
  'Окна':{az:'Pəncərələr',en:'Windows'},
  'Установка окон':{az:'Pəncərə quraşdırılması',en:'Window installation'},
  'Окна ПВХ':{az:'PVC pəncərələr',en:'PVC windows'},
  'Откосы':{az:'Yan tərəflər',en:'Window reveals'},
  'Входная дверь':{az:'Giriş qapısı',en:'Front door'},
  'Установка двери':{az:'Qapı quraşdırılması',en:'Door installation'},
  'Дверь входная':{az:'Giriş qapısı',en:'Front door'},
  'Межкомнатные двери':{az:'Otaq qapıları',en:'Interior doors'},
  'Установка дверей':{az:'Qapıların quraşdırılması',en:'Doors installation'},
  'Двери':{az:'Qapılar',en:'Doors'},
  'Разводка':{az:'Elektrik xətləri',en:'Wiring'},
  'Прокладка кабеля':{az:'Kabel çəkilməsi',en:'Cable laying'},
  'Кабель ВВГ 3х2.5':{az:'Kabel VVG 3x2.5',en:'Cable VVG 3x2.5'},
  'Кабель ВВГ 3х1.5':{az:'Kabel VVG 3x1.5',en:'Cable VVG 3x1.5'},
  'Гофра':{az:'Qoruyucu boru',en:'Conduit'},
  'Щиток':{az:'Elektrik paneli',en:'Distribution board'},
  'Монтаж щитка':{az:'Panel quraşdırılması',en:'Board installation'},
  'Автоматы':{az:'Avtomatlar',en:'Circuit breakers'},
  'Розетки и выключатели':{az:'Rozetkalar və açarlar',en:'Sockets & switches'},
  'Установка':{az:'Quraşdırılma',en:'Installation'},
  'Розетки':{az:'Rozetkalar',en:'Sockets'},
  'Выключатели':{az:'Açarlar',en:'Switches'},
  'Холодная вода':{az:'Soyuq su',en:'Cold water'},
  'Монтаж труб':{az:'Boru çəkilməsi',en:'Pipe installation'},
  'Трубы ХВС':{az:'Soyuq su boruları',en:'Cold water pipes'},
  'Фитинги':{az:'Fitinqlər',en:'Fittings'},
  'Горячая вода':{az:'İsti su',en:'Hot water'},
  'Трубы ГВС':{az:'İsti su boruları',en:'Hot water pipes'},
  'Канализация':{az:'Kanalizasiya',en:'Sewage'},
  'Монтаж':{az:'Quraşdırılma',en:'Installation'},
  'Трубы канализационные':{az:'Kanalizasiya boruları',en:'Sewer pipes'},
  'Котельная':{az:'Qazan otağı',en:'Boiler room'},
  'Монтаж котла':{az:'Qazan quraşdırılması',en:'Boiler installation'},
  'Котёл':{az:'Qazan',en:'Boiler'},
  'Расширительный бак':{az:'Genişləndirici çən',en:'Expansion tank'},
  'Трубы отопления':{az:'İstilik boruları',en:'Heating pipes'},
  'Радиаторы':{az:'Radiatorlar',en:'Radiators'},
  'Установка радиаторов':{az:'Radiator quraşdırılması',en:'Radiator installation'},
  'Кронштейны':{az:'Kronşteynlər',en:'Brackets'},
  'Стяжка пола':{az:'Döşəmə hamarlanması',en:'Floor screed'},
  'Заливка стяжки':{az:'Stяжка tökmə',en:'Screed pouring'},
  'Маяки':{az:'Mayaklar',en:'Screeding rails'},
  'Штукатурка':{az:'Divar suvağı',en:'Wall plastering'},
  'Штукатурка стен':{az:'Divar suvağı',en:'Wall plastering'},
  'Штукатурная смесь':{az:'Suvaq qarışığı',en:'Plaster mix'},
  'Грунтовка':{az:'Astar',en:'Primer'},
  'Плитка':{az:'Kafel',en:'Tiling'},
  'Укладка плитки':{az:'Kafel döşənməsi',en:'Tile laying'},
  'Клей плиточный':{az:'Kafel yapışdırıcısı',en:'Tile adhesive'},
  'Затирка':{az:'Birləşdirici',en:'Grout'},
  'Покраска':{az:'Rəngləmə',en:'Painting'},
  'Покраска стен':{az:'Divar rəngləməsi',en:'Wall painting'},
  'Краска':{az:'Boya',en:'Paint'},
  'Валики и кисти':{az:'Val və fırçalar',en:'Rollers & brushes'},
  'Котлован':{az:'Qazmaq',en:'Excavation pit'},
  'Чаша бассейна':{az:'Hovuz gövdəsi',en:'Pool shell'},
  'Бетон М350':{az:'Beton M350',en:'Concrete M350'},
  'Гидроизоляция':{az:'Hidroizolyasiya',en:'Waterproofing'},
  'Отделка чаши':{az:'Hovuz örtüyü',en:'Pool finish'},
  'Укладка мозаики':{az:'Mozaika döşənməsi',en:'Mosaic laying'},
  'Мозаика/плитка':{az:'Mozaika/kafel',en:'Mosaic/tiles'},
  'Клей водостойкий':{az:'Su keçirməz yapışdırıcı',en:'Waterproof adhesive'},
  'Оборудование':{az:'Avadanlıq',en:'Equipment'},
  'Монтаж оборудования':{az:'Avadanlıq quraşdırılması',en:'Equipment installation'},
  'Насос/фильтр':{az:'Nasos/filtr',en:'Pump/filter'},
  'Скиммеры':{az:'Skimmerlər',en:'Skimmers'},
  'Форсунки':{az:'Forsunkalar',en:'Jets'},
  'Прожекторы':{az:'Proyektorlar',en:'Spotlights'},
  'Обвязка труб':{az:'Boru bağlantısı',en:'Pipe connections'},
  'Трубы ПВХ':{az:'PVC borular',en:'PVC pipes'},
  'Отмостка':{az:'Ətraf döşəmə',en:'Pool surround'},
  'Тротуарная плитка':{az:'Yol kafelı',en:'Paving tiles'},
};
function tr(key){if(!key)return'';if(lang==='ru')return key;const d=TPL_TR[key];if(!d)return key;return d[lang]||key;}

const BUILTIN_TEMPLATES=[
  {id:'f',name:'Фундамент',icon:'⬛',color:'#C9AA7C',positions:[
    {name:'Земляные работы',works:[{name:'Копка котлована'},{name:'Вывоз грунта'}],mats:[]},
    {name:'Опалубка',works:[{name:'Монтаж опалубки'}],mats:[{name:'Доски',unit:'шт'},{name:'Крепёж',unit:'шт'}]},
    {name:'Армирование',works:[{name:'Вязка арматуры'}],mats:[{name:'Арматура 12мм',unit:'кг'},{name:'Проволока',unit:'кг'}]},
    {name:'Бетонирование',works:[{name:'Заливка бетона'}],mats:[{name:'Бетон М300',unit:'м³'}]}
  ]},
  {id:'s',name:'Коробка дома',icon:'🏗',color:'#7BB8CC',positions:[
    {name:'Кладка стен',works:[{name:'Каменщики'}],mats:[{name:'Кирпич/блок',unit:'шт'},{name:'Цемент',unit:'мешок'},{name:'Песок',unit:'м³'}]},
    {name:'Перекрытие',works:[{name:'Монтаж плит'}],mats:[{name:'Плиты перекрытия',unit:'шт'}]},
    {name:'Кровля',works:[{name:'Монтаж стропил'},{name:'Укладка кровли'}],mats:[{name:'Стропила',unit:'шт'},{name:'Кровельный материал',unit:'м²'}]}
  ]},
  {id:'w',name:'Окна и двери',icon:'🪟',color:'#9E8ED4',positions:[
    {name:'Окна',works:[{name:'Установка окон'}],mats:[{name:'Окна ПВХ',unit:'шт'},{name:'Откосы',unit:'шт'}]},
    {name:'Входная дверь',works:[{name:'Установка двери'}],mats:[{name:'Дверь входная',unit:'шт'}]},
    {name:'Межкомнатные двери',works:[{name:'Установка дверей'}],mats:[{name:'Двери',unit:'шт'}]}
  ]},
  {id:'e',name:'Электрика',icon:'💡',color:'#C8C07E',positions:[
    {name:'Разводка',works:[{name:'Прокладка кабеля'}],mats:[{name:'Кабель ВВГ 3х2.5',unit:'л'},{name:'Кабель ВВГ 3х1.5',unit:'л'},{name:'Гофра',unit:'л'}]},
    {name:'Щиток',works:[{name:'Монтаж щитка'}],mats:[{name:'Автоматы',unit:'шт'},{name:'Щиток',unit:'шт'}]},
    {name:'Розетки и выключатели',works:[{name:'Установка'}],mats:[{name:'Розетки',unit:'шт'},{name:'Выключатели',unit:'шт'}]}
  ]},
  {id:'p',name:'Водопровод',icon:'🚿',color:'#7BC4CC',positions:[
    {name:'Холодная вода',works:[{name:'Монтаж труб'}],mats:[{name:'Трубы ХВС',unit:'л'},{name:'Фитинги',unit:'шт'}]},
    {name:'Горячая вода',works:[{name:'Монтаж труб'}],mats:[{name:'Трубы ГВС',unit:'л'},{name:'Фитинги',unit:'шт'}]},
    {name:'Канализация',works:[{name:'Монтаж'}],mats:[{name:'Трубы канализационные',unit:'л'},{name:'Фитинги',unit:'шт'}]}
  ]},
  {id:'h',name:'Отопление',icon:'🔧',color:'#CC9B7B',positions:[
    {name:'Котельная',works:[{name:'Монтаж котла'}],mats:[{name:'Котёл',unit:'шт'},{name:'Расширительный бак',unit:'шт'}]},
    {name:'Разводка',works:[{name:'Монтаж труб'}],mats:[{name:'Трубы отопления',unit:'л'},{name:'Фитинги',unit:'шт'}]},
    {name:'Радиаторы',works:[{name:'Установка радиаторов'}],mats:[{name:'Радиаторы',unit:'шт'},{name:'Кронштейны',unit:'шт'}]}
  ]},
  {id:'fin',name:'Отделка',icon:'🎨',color:'#80C89A',positions:[
    {name:'Стяжка пола',works:[{name:'Заливка стяжки'}],mats:[{name:'Цемент',unit:'мешок'},{name:'Песок',unit:'м³'},{name:'Маяки',unit:'шт'}]},
    {name:'Штукатурка',works:[{name:'Штукатурка стен'}],mats:[{name:'Штукатурная смесь',unit:'мешок'},{name:'Грунтовка',unit:'л'}]},
    {name:'Плитка',works:[{name:'Укладка плитки'}],mats:[{name:'Плитка',unit:'м²'},{name:'Клей плиточный',unit:'мешок'},{name:'Затирка',unit:'кг'}]},
    {name:'Покраска',works:[{name:'Покраска стен'}],mats:[{name:'Краска',unit:'л'},{name:'Грунтовка',unit:'л'},{name:'Валики и кисти',unit:'шт'}]}
  ]},
  {id:'pool',name:'Бассейн',icon:'🏊',color:'#7BA8CC',positions:[
    {name:'Котлован',works:[{name:'Копка котлована'},{name:'Вывоз грунта'}],mats:[]},
    {name:'Чаша бассейна',works:[{name:'Армирование'},{name:'Бетонирование'}],mats:[{name:'Арматура',unit:'кг'},{name:'Бетон М350',unit:'м³'},{name:'Гидроизоляция',unit:'м²'}]},
    {name:'Отделка чаши',works:[{name:'Укладка мозаики'}],mats:[{name:'Мозаика/плитка',unit:'м²'},{name:'Клей водостойкий',unit:'мешок'},{name:'Затирка',unit:'кг'}]},
    {name:'Оборудование',works:[{name:'Монтаж оборудования'}],mats:[{name:'Насос/фильтр',unit:'шт'},{name:'Скиммеры',unit:'шт'},{name:'Форсунки',unit:'шт'},{name:'Прожекторы',unit:'шт'}]},
    {name:'Обвязка труб',works:[{name:'Монтаж труб'}],mats:[{name:'Трубы ПВХ',unit:'л'},{name:'Фитинги',unit:'шт'}]},
    {name:'Отмостка',works:[{name:'Укладка плитки'}],mats:[{name:'Тротуарная плитка',unit:'м²'}]}
  ]}
];
const TPLS_KEY='isapp_tpls';
const CONTRACTORS_KEY='tikinti_contractors';

// ── БАЗА ПОДРЯДЧИКОВ ──
const SPECIALIZATIONS={
  ru:['Каменщик','Электрик','Сантехник','Кровельщик','Плотник','Штукатур','Плиточник','Маляр','Сварщик','Разнорабочий','Другое'],
  az:['Hörücü','Elektrik','Santexnik','Damçı','Dülgər','Suvaqçı','Kafelçi','Rəngkar','Qaynaqçı','Fəhlə','Digər'],
  en:['Mason','Electrician','Plumber','Roofer','Carpenter','Plasterer','Tiler','Painter','Welder','Labourer','Other']
};
function getSpecializations(){return SPECIALIZATIONS[lang]||SPECIALIZATIONS.ru;}

function loadContractors(){try{return JSON.parse(localStorage.getItem(CONTRACTORS_KEY))||[];}catch{return[];}}
function saveContractors(list){localStorage.setItem(CONTRACTORS_KEY,JSON.stringify(list));}

function upsertContractor(name,phone){
  if(!name)return;
  const list=loadContractors();
  const existing=list.find(c=>c.name.toLowerCase()===name.toLowerCase());
  if(existing){
    if(phone&&!existing.phone)existing.phone=phone;
    existing.lastUsed=Date.now();
  } else {
    list.push({id:newId(),name,phone:phone||'',specialization:'',lastUsed:Date.now()});
  }
  saveContractors(list);
}

function getContractorByName(name){
  return loadContractors().find(c=>c.name.toLowerCase()===name.toLowerCase());
}

function searchContractors(query){
  if(!query)return[];
  return loadContractors()
    .filter(c=>c.name.toLowerCase().includes(query.toLowerCase()))
    .sort((a,b)=>(b.lastUsed||0)-(a.lastUsed||0))
    .slice(0,5);
}

// Собрать всех подрядчиков из всех объектов и добавить в базу
function syncContractorsFromData(){
  db.objects.forEach(o=>{
    (o.stages||[]).forEach(s=>{
      (s.positions||[]).forEach(p=>{
        (p.works||[]).forEach(w=>{
          if(w.contractor)upsertContractor(w.contractor,w.phone||'');
        });
      });
    });
  });
}

// Получить статистику подрядчика
function getContractorStats(name){
  let total=0,paid=0,works=[];
  db.objects.forEach(o=>{
    (o.stages||[]).forEach(s=>{
      (s.positions||[]).forEach(p=>{
        (p.works||[]).forEach(w=>{
          if(w.contractor&&w.contractor.toLowerCase()===name.toLowerCase()){
            total+=w.contractAmount||0;
            paid+=w.paid||0;
            works.push({stageName:tName(s),posName:p.name,workName:w.name,contract:w.contractAmount||0,paid:w.paid||0,done:w.done});
          }
        });
      });
    });
  });
  return{total,paid,debt:total-paid,works};
}
function payContractorPrompt(name){
  const stats=getContractorStats(name);
  if(stats.debt<=0){showToast(lang==='ru'?'Долгов нет':'No debt');return;}
  // Список незакрытых работ
  const unpaidWorks=[];
  db.objects.forEach(o=>(o.stages||[]).forEach(s=>(s.positions||[]).forEach(p=>(p.works||[]).forEach(w=>{
    if(w.contractor&&w.contractor.toLowerCase()===name.toLowerCase()&&w.paid<w.contractAmount)
      unpaidWorks.push({objId:o.id,stageId:s.id,posId:p.id,workId:w.id,name:w.name,debt:w.contractAmount-w.paid,stageName:tName(s)||s.name});
  }))));
  const worksHTML=unpaidWorks.map(w=>`<div style="font-size:12px;color:var(--text3);padding:6px 0;border-bottom:1px solid var(--border);display:flex;justify-content:space-between"><span>${w.stageName} · ${w.name}</span><span style="color:var(--red);font-weight:600">${fmtShort(w.debt)}</span></div>`).join('');
  showModal(`<div class="modal-handle"></div>
    <div class="modal-title"><i class="ph ph-coins" style="color:var(--gold)"></i> ${lang==='ru'?'Выплата':'Payment'} — ${name}</div>
    <div style="margin-bottom:12px;background:var(--bg3);border-radius:12px;padding:10px 12px">
      ${worksHTML}
      <div style="display:flex;justify-content:space-between;padding-top:8px;font-size:13px;font-weight:700">
        <span>${lang==='ru'?'Итого долг':'Total debt'}</span>
        <span style="color:var(--red)">${fmtShort(stats.debt)}</span>
      </div>
    </div>
    <div class="form-group">
      <label class="form-label">${lang==='ru'?'Сумма выплаты ₼':'Payment amount ₼'}</label>
      <input type="number" id="ctPayAmt" value="${stats.debt}" inputmode="decimal" style="font-size:18px;font-weight:700"/>
    </div>
    <div style="display:flex;gap:10px;margin-top:4px">
      <button class="btn btn-secondary" onclick="closeModal()">${t('cancel')}</button>
      <button class="btn btn-primary" style="flex:1" onclick="confirmContractorPay('${name.replace(/'/g,"\\'")}')"><i class="ph ph-check"></i> ${lang==='ru'?'Выплатить':'Pay'}</button>
    </div>`);
}
function confirmContractorPay(name){
  const amt=parseFloat(document.getElementById('ctPayAmt')?.value)||0;
  if(!amt){showToast(t('enterBudget'),'err');return;}
  let remaining=amt;
  const ts=Date.now();
  // Распределяем по работам от первой к последней
  db.objects.forEach(o=>(o.stages||[]).forEach(s=>(s.positions||[]).forEach(p=>{
    p.works=(p.works||[]).map(w=>{
      if(remaining<=0)return w;
      if(!w.contractor||w.contractor.toLowerCase()!==name.toLowerCase())return w;
      const debt=Math.max(0,(w.contractAmount||0)-(w.paid||0));
      if(debt<=0)return w;
      const pay=Math.min(remaining,debt);
      remaining-=pay;
      return{...w,paid:(w.paid||0)+pay,paymentHistory:[...(w.paymentHistory||[]),{amount:pay,ts,contractor:name,name:w.name}]};
    });
  })));
  addJournalEntry(db.activeObjectId,'payment',(lang==='ru'?'Выплата: ':'Payment: ')+fmtShort(amt)+' → '+name,{amount:amt,contractor:name});
  saveDB();
  closeModal();
  renderMasters();
  showToast((lang==='ru'?'Выплачено: ':'Paid: ')+fmtShort(amt));
}
function loadMyTemplates(){try{return JSON.parse(localStorage.getItem(TPLS_KEY))||[];}catch{return[];}}
function openStageDatePicker(){
  const cur=document.getElementById('stageEndDate')?.value||'';
  openDrumPicker('stageEnd',cur);
}
function saveMyTemplates(t){localStorage.setItem(TPLS_KEY,JSON.stringify(t));}
function tplName(tpl){return tr(tpl.name)||tpl.name||'';}
function applyTemplate(tpl){
  const positions=(tpl.positions||[]).map(p=>({
    id:newId(),name:tr(p.name)||p.name||'',status:'idle',
    works:(p.works||[]).map(w=>({id:newId(),name:tr(w.name)||w.name||'',contractAmount:0,paid:0,contractor:'',phone:'',startDate:'',endDate:'',note:'',done:false})),
    mats:(p.mats||[]).map(m=>({id:newId(),name:tr(m.name)||m.name||'',qty:1,unit:m.unit||'шт',price:0,note:''}))
  }));
  const sid=newId();
  updateStages(ss=>[...ss,{id:sid,name:tplName(tpl),icon:tpl.icon||'🏗',color:tpl.color||'#7BB8CC',status:'idle',positions}]);
  closeModal();activeStageId=sid;
  document.getElementById('pageDash').classList.add('page-hidden-left');
  document.getElementById('pageDetail').classList.remove('page-hidden-right');
  renderDetail();
  showToast(lang==='ru'?'Этап создан из шаблона':lang==='az'?'Şablondan yaradıldı':'Stage created from template');
}
function saveAsTemplate(){
  const s=stages().find(st=>st.id===activeStageId);if(!s)return;
  const myTpls=loadMyTemplates();
  myTpls.push({id:'my_'+newId(),name:tplName(s),icon:s.icon,color:s.color,
    positions:(s.positions||[]).map(p=>({name:p.name,works:(p.works||[]).map(w=>({name:w.name})),mats:(p.mats||[]).map(m=>({name:m.name,unit:m.unit||'шт'}))}))
  });
  saveMyTemplates(myTpls);
  showToast(lang==='ru'?'Шаблон сохранён':'Template saved');
}
function ringHTML(pct,color,size){const r=size/2-5,circ=2*Math.PI*r,off=circ*(1-pct/100);return`<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" style="display:block;flex-shrink:0"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="4"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="4" stroke-dasharray="${circ}" stroke-dashoffset="${off}" stroke-linecap="round" transform="rotate(-90 ${size/2} ${size/2})" style="transition:stroke-dashoffset .5s"/><text x="50%" y="50%" text-anchor="middle" dominant-baseline="central" fill="${color}" font-family="'DM Mono',monospace" font-size="${size>50?11:9}" font-weight="700">${Math.round(pct)}%</text></svg>`;}
// ── TOAST ──
function showToast(msg,type='ok'){const el=document.getElementById('toast');el.textContent=(type==='ok'?'✓ ':type==='err'?'✕ ':'')+msg;el.className='toast show';clearTimeout(el._to);el._to=setTimeout(()=>{el.className='toast';},2400);}
function switchObject(id){db.activeObjectId=id;activeStageId=null;activePosId=null;saveDB();switchTab('home');showToast(tName(curObj()));}
function scrollCarouselTo(i){const c=document.getElementById('projCarousel');if(!c)return;const cards=c.querySelectorAll('.proj-carousel-card');if(cards[i])cards[i].scrollIntoView({behavior:'smooth',block:'nearest',inline:'start'});}
let _stackIdx=0;
function initStack(){
  const stack=document.getElementById('projStack');
  if(!stack)return;
  const cards=[...stack.querySelectorAll('.proj-stack-card')];
  const M=cards.length;
  if(!M)return;
  _stackIdx=Math.max(0,cards.findIndex(c=>String(c.dataset.objId)===String(db.activeObjectId)));
  requestAnimationFrame(()=>{
    const CARD_H=cards[0]?.offsetHeight||200;
    const PEEK=18;
    stack.style.height=(CARD_H+PEEK)+'px';
    positionStack(cards,_stackIdx,PEEK,CARD_H,M);
    // Лонг-тап на активной карточке → редактировать проект
    let _lpT=null;
    stack.addEventListener('touchstart',e=>{
      const idx=_stackIdx;
      _lpT=setTimeout(()=>{
        _lpT=null;
        if(navigator.vibrate)navigator.vibrate(40);
        const obj=db.objects[idx];
        const ac=cards[idx];
        if(ac){ac.style.transition='transform .25s cubic-bezier(.34,1.4,.64,1)';ac.style.transform='scale(1)';}
        if(obj)editObjectPrompt(obj.id);
      },600);
      // Запускаем scale после того как свайп-хендлер поставил transition:none
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        if(_lpT===null)return; // уже отменён
        const ac=cards[idx];
        if(ac){ac.style.transition='transform .6s ease';ac.style.transform='scale(0.96)';}
      }));
    },{passive:true});
    stack.addEventListener('touchend',()=>{
      clearTimeout(_lpT);_lpT=null;
      const ac=cards[_stackIdx];
      if(ac){ac.style.transition='transform .3s cubic-bezier(.34,1.4,.64,1)';ac.style.transform='scale(1)';}
    },{passive:true});
    stack.addEventListener('touchmove',()=>{
      clearTimeout(_lpT);_lpT=null;
      const ac=cards[_stackIdx];
      if(ac){ac.style.transition='none';ac.style.transform='scale(1)';}
    },{passive:true});
    // Горизонтальный свайп
    let tx0=0,ty0=0,swiping=false,hSwipe=false,_swipeDir=0;
    stack.addEventListener('touchstart',e=>{
      tx0=e.touches[0].clientX;ty0=e.touches[0].clientY;
      swiping=true;hSwipe=false;_swipeDir=0;
      const ac=cards[_stackIdx];if(ac)ac.style.transition='none';
    },{passive:true});
    stack.addEventListener('touchmove',e=>{
      if(!swiping)return;
      const dx=e.touches[0].clientX-tx0,dy=e.touches[0].clientY-ty0;
      if(!hSwipe){
        if(Math.abs(dx)<8&&Math.abs(dy)<8)return;
        hSwipe=Math.abs(dx)>Math.abs(dy);
        if(!hSwipe){swiping=false;return;}
      }
      const ac=cards[_stackIdx];if(!ac)return;
      const dir=dx<0?1:-1;
      // При первом определении направления — ставим нужную карточку за активной
      if(_swipeDir!==dir){
        _swipeDir=dir;
        const oldNi=(_stackIdx-dir+M)%M; // скрываем старую "заднюю"
        if(oldNi!==_stackIdx){
          const oc=cards[oldNi];
          oc.style.transition='none';oc.style.top='-9999px';oc.style.opacity='0';
        }
        const ni=(_stackIdx+dir+M)%M;
        if(ni!==_stackIdx){
          const nc=cards[ni];
          nc.style.transition='none';
          nc.style.transformOrigin='top center';
          nc.style.top='0px';
          nc.style.transform='scale(0.86)';
          nc.style.opacity='0.85';
          nc.style.zIndex='5';
        }
      }
      const pct=Math.min(Math.abs(dx)/200,1);
      ac.style.transform=`translateX(${dx}px)`;
      const ni=(_stackIdx+dir+M)%M;
      if(ni!==_stackIdx){
        const nc=cards[ni];
        nc.style.transition='none';
        nc.style.top=`${PEEK*pct}px`;
        nc.style.transform=`scale(${0.86+0.14*pct})`;
        nc.style.opacity=String(0.85+0.15*pct);
      }
    },{passive:true});
    stack.addEventListener('touchend',e=>{
      if(!swiping)return;swiping=false;
      const dx=e.changedTouches[0].clientX-tx0;
      const ac=cards[_stackIdx];if(!ac)return;
      if(hSwipe&&Math.abs(dx)>70){
        const dir=dx<0?1:-1;
        const newIdx=(_stackIdx+dir+M)%M;
        if(newIdx!==_stackIdx){
          const nc=cards[newIdx];
          // Активная уезжает влево/вправо
          ac.style.transition='transform .35s cubic-bezier(.4,0,.6,1),opacity .25s';
          ac.style.transform=`translateX(${-dir*110}vw)`;
          ac.style.opacity='0';
          // Следующая плавно занимает место
          nc.style.transition='transform .4s cubic-bezier(.34,1.2,.64,1),top .4s cubic-bezier(.34,1.2,.64,1),opacity .3s';
          nc.style.transformOrigin='top center';
          nc.style.top=PEEK+'px';
          nc.style.transform='scale(1)';
          nc.style.opacity='1';
          nc.style.zIndex='10';
          setTimeout(()=>stackGoTo(newIdx,cards,PEEK,CARD_H,M),380);
          return;
        }
      }
      // Отмена — возврат
      ac.style.transition='transform .35s cubic-bezier(.34,1.2,.64,1)';
      ac.style.transform='scale(1)';
      const dir2=dx<0?1:-1;
      const ni=(_stackIdx+dir2+M)%M;
      if(ni!==_stackIdx){
        const nc=cards[ni];
        nc.style.transition='transform .35s cubic-bezier(.34,1.2,.64,1),top .35s,opacity .3s';
        nc.style.top='0px';nc.style.transform='scale(0.92)';nc.style.opacity='0.8';
      }
    },{passive:true});
  });
}
function positionStack(cards,activeIdx,PEEK,CARD_H,M){
  cards.forEach((card,i)=>{
    const depth=(i-activeIdx+M)%M;
    card.style.transition='none';
    if(depth===0){
      // Активная — спереди, полный размер
      card.style.top=PEEK+'px';
      card.style.transformOrigin='top center';
      card.style.transform='scale(1)';
      card.style.opacity='1';
      card.style.zIndex='10';
      card.style.boxShadow='0 8px 32px rgba(0,0,0,.4)';
      card.classList.add('stack-active');
    } else if(depth===1){
      card.style.top='0px';
      card.style.transform='scale(0.88)';
      card.style.transformOrigin='top center';
      card.style.opacity='1';
      card.style.zIndex='5';
      card.style.boxShadow='none';
      card.classList.remove('stack-active');
    } else {
      // Остальные — скрыты
      card.style.top='-9999px';
      card.style.opacity='0';
      card.style.zIndex='1';
      card.classList.remove('stack-active');
    }
  });
}
function stackGoTo(idx,cards,PEEK,CARD_H,M){
  _stackIdx=idx;
  positionStack(cards,idx,PEEK,CARD_H,M);
  const obj=db.objects[idx];
  if(obj&&obj.id!==db.activeObjectId){
    db.activeObjectId=obj.id;
    saveDB();
    renderDashBottom();
  }
}
function initCarouselDots(){initStack();}
function scrollCarouselTo(){}
function addObjectPrompt(){window._objfd={icon:'🏠'};showModal(`<div class="modal-handle"></div><div class="modal-title">${t('newObj')}</div><div class="form-group"><label class="form-label">${t('objName')}</label><input type="text" id="oName" placeholder="${t('objNamePh')}"/></div><div class="form-group"><label class="form-label">${t('objBudget')}</label><input type="number" id="oBudget" placeholder="200000"/></div><div class="form-group"><label class="form-label">${t('objIcon')}</label><div class="icon-grid">${OBJ_ICONS.map(ic=>`<div class="icon-opt ${ic==='🏠'?'sel':''}" onclick="selObjIcon('${ic}')">${ic}</div>`).join('')}</div></div><div style="display:flex;gap:10px;margin-top:4px"><button class="btn btn-secondary" onclick="closeModal()">${t('cancel')}</button><button class="btn btn-primary" onclick="createObject()">${t('create')}</button></div>`);}
function editObjectPrompt(id){const o=db.objects.find(x=>x.id===id);if(!o)return;window._objfd={id,icon:o.icon};showModal(`<div class="modal-handle"></div><div class="modal-title">${t('editObj')}</div><div class="form-group"><label class="form-label">${t('objName')}</label><input type="text" id="oName" value="${tName(o).replace(/"/g,'&quot;')}"/></div><div class="form-group"><label class="form-label">${t('objBudget')}</label><input type="number" id="oBudget" value="${o.totalBudget||''}"/></div><div class="form-group"><label class="form-label">${t('objIcon')}</label><div class="icon-grid">${OBJ_ICONS.map(ic=>`<div class="icon-opt ${ic===o.icon?'sel':''}" onclick="selObjIcon('${ic}')">${ic}</div>`).join('')}</div></div><div style="display:flex;gap:10px;margin-top:4px"><button class="btn btn-secondary" onclick="closeModal()">${t('cancel')}</button><button class="btn btn-danger btn-sm" onclick="deleteObjectConfirm('${id}')" >${t('delete')}</button><button class="btn btn-primary" style="flex:1" onclick="saveObject()">${t('save')}</button></div>`);}
function selObjIcon(ic){window._objfd.icon=ic;document.querySelectorAll('.icon-opt').forEach(el=>el.classList.toggle('sel',el.textContent===ic));}
function createObject(){const name=document.getElementById('oName')?.value.trim();const budget=parseInt(document.getElementById('oBudget')?.value)||0;if(!name){showToast(t('enterName'),'err');return;}const id=newId();db.objects.push({id,name,icon:window._objfd.icon||'🏠',totalBudget:budget,stages:[]});db.activeObjectId=id;saveDB();closeModal();switchTab('home');setTimeout(initCarouselDots,150);showToast(t('objCreated'));}
function saveObject(){const name=document.getElementById('oName')?.value.trim();const budget=parseInt(document.getElementById('oBudget')?.value)||0;if(!name){showToast(t('enterName'),'err');return;}const id=window._objfd.id;db.objects=db.objects.map(o=>o.id===id?{...o,name,icon:window._objfd.icon||o.icon,totalBudget:budget}:o);saveDB();closeModal();renderDash();showToast(t('objUpdated'));}
function deleteObjectConfirm(id){showModal(`<div class="modal-handle"></div><div class="modal-title">${t('deleteObj')}?</div><p style="color:var(--text2);font-size:14px;margin-bottom:20px">${t('deleteObjConfirm')}</p><div style="display:flex;gap:10px"><button class="btn btn-secondary" onclick="closeModal()">${t('cancel')}</button><button class="btn btn-danger" style="flex:1" onclick="deleteObject('${id}')">${t('delete')}</button></div>`);}
function deleteObject(id){if(db.objects.length<=1){showToast(t('cantDeleteLast'),'err');closeModal();return;}db.objects=db.objects.filter(o=>o.id!==id);db.activeObjectId=db.objects[0].id;saveDB();closeModal();['pageDetail','pagePos'].forEach(pg=>document.getElementById(pg).classList.add('page-hidden-right'));renderDash();showToast(t('objDeleted'));}
