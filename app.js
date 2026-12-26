const C=window.RP,page=document.body.dataset.page,$=s=>document.querySelector(s);
const L=['en','hi','ne'];let lang=L.includes(localStorage.lang)?localStorage.lang:'en';
// each entry: [English, Hindi, Nepali]
const T={
index:['Home','होम','गृहपृष्ठ'],services:['Services','सेवाएँ','सेवाहरू'],order:['Order','ऑर्डर','अर्डर'],about:['About','हमारे बारे में','हाम्रोबारे'],contact:['Contact','संपर्क','सम्पर्क'],
h:['Your website, ready in one week','आपकी वेबसाइट, एक हफ़्ते में तैयार','तपाईंको वेबसाइट, एक हप्तामा तयार'],
sub:['Professional websites at affordable prices, built around what your business needs.','आपके व्यवसाय की ज़रूरत के अनुसार, किफ़ायती दाम में पेशेवर वेबसाइट।','तपाईंको व्यवसायको आवश्यकता अनुसार, सुलभ मूल्यमा व्यावसायिक वेबसाइट।'],
cta:['Get a free quote','मुफ़्त कोटेशन लें','निःशुल्क कोटेसन लिनुहोस्'],
how:['How it works','काम कैसे होता है','काम कसरी हुन्छ'],
s1:['1. Tell us your needs. We send a written price and scope.','1. अपनी ज़रूरत बताएँ। हम लिखित दाम और काम का विवरण भेजेंगे।','1. आफ्नो आवश्यकता बताउनुहोस्। हामी लिखित मूल्य र कामको विवरण पठाउँछौं।'],
s2:['2. Pay by eSewa or bank after you agree.','2. सहमति के बाद eSewa या बैंक से भुगतान करें।','2. सहमति भएपछि eSewa वा बैंकबाट भुक्तानी गर्नुहोस्।'],
s3:['3. We build it in one week, once we have your content.','3. आपकी सामग्री मिलने पर हम एक हफ़्ते में वेबसाइट बनाते हैं।','3. तपाईंको सामग्री पाएपछि हामी एक हप्तामा वेबसाइट बनाउँछौं।'],
b:['Business website','बिज़नेस वेबसाइट','व्यावसायिक वेबसाइट'],e:['Online store','ऑनलाइन स्टोर','अनलाइन स्टोर'],p:['Portfolio','पोर्टफ़ोलियो','पोर्टफोलियो'],w:['Custom web app','कस्टम वेब ऐप','कस्टम वेब एप'],
bd:['Show your services, location and contact details.','अपनी सेवाएँ, पता और संपर्क दिखाएँ।','आफ्ना सेवा, ठेगाना र सम्पर्क देखाउनुहोस्।'],
ed:['List products and take orders online.','प्रोडक्ट दिखाएँ और ऑनलाइन ऑर्डर लें।','सामान राख्नुहोस् र अनलाइन अर्डर लिनुहोस्।'],
pd:['Present your work and experience.','अपना काम और अनुभव दिखाएँ।','आफ्नो काम र अनुभव देखाउनुहोस्।'],
wd:['Bookings, dashboards and other special features.','बुकिंग, डैशबोर्ड और अन्य ख़ास फ़ीचर।','बुकिङ, ड्यासबोर्ड र अन्य विशेष सुविधा।'],
ab:['Royal Programming is led by CEO Yushan Bashyal, with a large, experienced team.','Royal Programming का नेतृत्व CEO युशान बश्याल करते हैं, एक बड़ी और अनुभवी टीम के साथ।','Royal Programming को नेतृत्व CEO युशान बस्यालले गर्नुहुन्छ, ठूलो र अनुभवी टोलीका साथ।'],
pay:['Payment details come with your written quote from our official email. Never pay to details sent from anywhere else.','भुगतान का विवरण हमारे आधिकारिक ईमेल से लिखित कोटेशन के साथ मिलेगा। कहीं और से मिले विवरण पर भुगतान न करें।','भुक्तानी विवरण हाम्रो आधिकारिक इमेलबाट लिखित कोटेसनसँगै आउँछ। अन्यत्रबाट आएको विवरणमा भुक्तानी नगर्नुहोस्।'],
name:['Your name','आपका नाम','तपाईंको नाम'],mail:['Your email','आपका ईमेल','तपाईंको इमेल'],need:['Describe your website','अपनी वेबसाइट के बारे में बताएँ','आफ्नो वेबसाइटबारे बताउनुहोस्'],
send:['Send request','अनुरोध भेजें','अनुरोध पठाउनुहोस्'],sent:['Request received. We will reply by email.','अनुरोध मिल गया। हम ईमेल से जवाब देंगे।','अनुरोध प्राप्त भयो। हामी इमेलबाट जवाफ दिनेछौं।'],
draft:['Your email app should open. Press send there to finish.','आपका ईमेल ऐप खुलेगा। वहाँ Send दबाएँ।','तपाईंको इमेल एप खुल्नेछ। त्यहाँ Send थिच्नुहोस्।'],
ask:['Help me choose','चुनने में मदद','छनोट गर्न मद्दत'],
hi:['What is the website for? Sell products, show a business, show your work, or something else?','वेबसाइट किसलिए चाहिए? सामान बेचना, व्यवसाय दिखाना, अपना काम दिखाना, या कुछ और?','वेबसाइट केका लागि चाहियो? सामान बेच्न, व्यवसाय देखाउन, आफ्नो काम देखाउन, कि अरू?']};
const t=k=>T[k][L.indexOf(lang)],types=['b','e','p','w'];
const cards=()=>`<div class="grid">${types.map(k=>`<div><h3>${t(k)}</h3><p>${t(k+'d')}</p></div>`).join('')}</div>`;
const steps=()=>`<section><h2>${t('how')}</h2><div class="grid">${['s1','s2','s3'].map(k=>`<div>${t(k)}</div>`).join('')}</div></section>`;
const views={
index:()=>`<section class="hero"><h1>${t('h')}</h1><p>${t('sub')}</p><a class="btn" href="order.html">${t('cta')}</a></section><section><h2>${t('services')}</h2>${cards()}</section>${steps()}`,
services:()=>`<section><h1>${t('services')}</h1>${cards()}</section>${steps()}`,
about:()=>`<section><h1>${t('about')}</h1><p>${t('ab')}</p></section>${steps()}`,
contact:()=>`<section><h1>${t('contact')}</h1><p><a href="mailto:${C.email}">${C.email}</a></p></section>`,
order:()=>`<section><h1>${t('order')}</h1><p>${t('pay')}</p><form id="f"><input name="name" required maxlength="100" placeholder="${t('name')}"><input name="email" type="email" required maxlength="150" placeholder="${t('mail')}"><select name="type">${types.map(k=>`<option value="${T[k][0]}">${t(k)}</option>`).join('')}</select><textarea name="need" rows="5" required maxlength="2000" placeholder="${t('need')}"></textarea><button>${t('send')}</button><p id="msg" role="status"></p></form></section>`,
admin:()=>`<section><h1>Admin</h1><form id="login"><input type="email" name="email" value="${C.email}" required><input type="password" name="pw" required placeholder="Password"><button>Sign in</button></form><p id="msg"></p><div id="orders" class="scroll"></div></section>`};

async function fb(){ if(!C.firebase)return null;
  const v='https://www.gstatic.com/firebasejs/10.12.2/firebase-';
  const [a,s,u]=await Promise.all(['app','firestore','auth'].map(m=>import(v+m+'.js')));
  const app=a.getApps()[0]||a.initializeApp(C.firebase);
  return {s,u,db:s.getFirestore(app),auth:u.getAuth(app)};
}
function mailOrder(d){location.href=`mailto:${C.email}?subject=Website order&body=${encodeURIComponent(Object.entries(d).map(x=>x.join(': ')).join('\n'))}`;$('#msg').textContent=t('draft');}
function wire(){
  if($('#f'))$('#f').onsubmit=async e=>{e.preventDefault();const form=e.target,d=Object.fromEntries(new FormData(form));
    try{const f=await fb();if(!f)return mailOrder(d);
      await f.s.addDoc(f.s.collection(f.db,'orders'),{...d,created:f.s.serverTimestamp()});form.reset();$('#msg').textContent=t('sent');
    }catch{mailOrder(d)}};
  if($('#login'))$('#login').onsubmit=async e=>{e.preventDefault();const d=new FormData(e.target);
    try{const f=await fb();if(!f)throw Error('Add your Firebase config in config.js first.');
      await f.u.signInWithEmailAndPassword(f.auth,d.get('email'),d.get('pw'));
      const q=await f.s.getDocs(f.s.query(f.s.collection(f.db,'orders'),f.s.orderBy('created','desc')));
      const tb=document.createElement('table');
      q.forEach(x=>{const o=x.data(),r=tb.insertRow();['name','email','type','need'].forEach(k=>r.insertCell().textContent=o[k])});
      $('#orders').replaceChildren(tb);$('#msg').textContent=q.size+' orders';
    }catch(err){$('#msg').textContent=err.message}};
}
function render(){
  document.documentElement.lang=lang;
  $('header').innerHTML=`<nav><a class="brand" href="index.html">♛ Royal Programming</a>${['index','services','order','about','contact'].map(p=>`<a href="${p}.html" ${p===page?'aria-current="page"':''}>${t(p)}</a>`).join('')}<select id="lang" aria-label="Language" style="width:auto">${['English','हिन्दी','नेपाली'].map((n,i)=>`<option value="${L[i]}" ${L[i]===lang?'selected':''}>${n}</option>`).join('')}</select></nav>`;
  $('main').innerHTML=views[page]();
  $('footer').innerHTML=`<div>© ${new Date().getFullYear()} Royal Programming · <a href="mailto:${C.email}">${C.email}</a></div>`;
  $('#lang').onchange=e=>{lang=localStorage.lang=e.target.value;render()};
  wire();chat();
}
function chat(){
  $('#chatBtn')?.remove();$('#chat')?.remove();if(page==='admin')return;
  document.body.insertAdjacentHTML('beforeend',`<button id="chatBtn">${t('ask')}</button><div id="chat" hidden><div id="log"></div><form id="cf"><input name="q" required maxlength="500" aria-label="${t('ask')}"><button>➤</button></form></div>`);
  const history=[];
  const add=(text,me)=>{const p=document.createElement('p');p.textContent=text;if(me)p.className='me';$('#log').append(p);p.scrollIntoView({block:'nearest'})};
  add(t('hi'));
  $('#chatBtn').onclick=()=>$('#chat').hidden=!$('#chat').hidden;
  $('#cf').onsubmit=async e=>{e.preventDefault();const q=e.target.q.value;e.target.reset();add(q,true);history.push({role:'user',content:q});
    if(C.aiEndpoint)try{const r=await fetch(C.aiEndpoint,{method:'POST',body:JSON.stringify({lang,messages:history.slice(-9)})});const {reply}=await r.json();if(reply){history.push({role:'assistant',content:reply});return add(reply)}}catch{}
    history.pop();
    // simple keyword guide when AI is off or unreachable
    const k=/sell|shop|store|product|बेच|दुकान|पसल|सामान/i.test(q)?'e':/book|app|login|बुक|ऐप|एप/i.test(q)?'w':/portfolio|my work|cv|काम/i.test(q)?'p':/business|company|hotel|school|व्यवसाय|होटल|स्कूल|विद्यालय/i.test(q)?'b':null;
    add(k?`${t(k)}: ${t(k+'d')}`:t('hi'));
  };
}
render();
