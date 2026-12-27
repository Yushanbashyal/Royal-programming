const EMAIL='royalprogrammings@gmail.com';
// Put your real starting prices here, e.g. 'Rs. 5,000'. Empty shows "Ask for a quote".
const PRICES=['','',''];
let L=0;try{L=+localStorage.getItem('lang')||0}catch(e){}
const t=s=>s.split('|')[L];
const page=document.body.dataset.page;
const nav=[['index','home','Home|गृहपृष्ठ|होम'],['services','services','Services|सेवाहरू|सेवाएँ'],['pricing','pricing','Plans|योजना|प्लान'],['about','about','About|हाम्रोबारे|हमारे बारे में'],['order','order','Order|अर्डर|ऑर्डर']];
const services=[
['Business websites|व्यावसायिक वेबसाइट|बिज़नेस वेबसाइट','Show what you do and let customers reach you.|आफ्नो काम देखाउनुहोस् र ग्राहकसँग जोडिनुहोस्।|अपना काम दिखाएँ और ग्राहकों से जुड़ें।'],
['Online stores|अनलाइन स्टोर|ऑनलाइन स्टोर','List products and take orders online.|सामान राख्नुहोस् र अनलाइन अर्डर लिनुहोस्।|प्रोडक्ट दिखाएँ और ऑनलाइन ऑर्डर लें।'],
['Portfolio and landing pages|पोर्टफोलियो र ल्यान्डिङ पृष्ठ|पोर्टफोलियो और लैंडिंग पेज','One focused page for you or your offer.|तपाईं वा तपाईंको अफरका लागि एउटा पृष्ठ।|आप या आपके ऑफ़र के लिए एक पेज।'],
['Web applications|वेब एप|वेब ऐप','Booking, records and other custom tools.|बुकिङ, रेकर्ड र अन्य विशेष प्रणाली।|बुकिंग, रिकॉर्ड और अन्य खास टूल।'],
['Posters and graphics|पोस्टर र ग्राफिक्स|पोस्टर और ग्राफ़िक्स','Designs for promotions and social media.|प्रचार र सामाजिक सञ्जालका डिजाइन।|प्रचार और सोशल मीडिया के डिज़ाइन।'],
['Videos|भिडियो|वीडियो','Short promotional videos for your brand.|तपाईंको ब्रान्डका छोटा प्रचार भिडियो।|आपके ब्रांड के छोटे प्रचार वीडियो।']];
const plans=[
['Starter|स्टार्टर|स्टार्टर','Landing page or portfolio|ल्यान्डिङ पृष्ठ वा पोर्टफोलियो|लैंडिंग पेज या पोर्टफोलियो','Landing Page'],
['Business|बिजनेस|बिज़नेस','Several pages with a contact form|सम्पर्क फारमसहित धेरै पृष्ठ|संपर्क फ़ॉर्म वाले कई पेज','Business Website'],
['Premium|प्रिमियम|प्रीमियम','Online store or web application|अनलाइन स्टोर वा वेब एप|ऑनलाइन स्टोर या वेब ऐप','Online Store or Web App']];
const head=s=>`<h2>${t(s)}</h2>`;
const item=(h,p,x='')=>`<div class="item"><h3>${h}</h3><p>${p}</p>${x}</div>`;
const orderBtn=(q='')=>`<a class="btn" href="order.html${q}">${t('Start your order|अर्डर सुरु गर्नुहोस्|ऑर्डर शुरू करें')}</a>`;
const svc=()=>`<section>${head('What we make|हामी के बनाउँछौं|हम क्या बनाते हैं')}<div class="grid">${services.map(s=>item(t(s[0]),t(s[1]))).join('')}</div></section>`;
const steps=()=>`<section>${head('How it works|काम कसरी हुन्छ|काम कैसे होता है')}<ol>${[
'Send us your idea.|आफ्नो विचार पठाउनुहोस्।|अपना आइडिया भेजें।',
'Get a written quote with scope, price and date.|काम, मूल्य र मितिसहित लिखित कोटेसन पाउनुहोस्।|काम, कीमत और तारीख वाला लिखित कोटेशन पाएँ।',
'Pay by eSewa or bank, using details we email you.|हामीले इमेल गरेको विवरणमा eSewa वा बैंकबाट तिर्नुहोस्।|हमारे ईमेल किए विवरण पर eSewa या बैंक से भुगतान करें।',
'Review the site, then we publish it.|साइट जाँच्नुहोस्, अनि हामी प्रकाशित गर्छौं।|साइट देखें, फिर हम उसे लाइव करते हैं।'].map(s=>`<li>${t(s)}</li>`).join('')}</ol></section>`;
const hero=(h,p)=>`<section class="hero"><h1>${t(h)}</h1><p>${t(p)}</p>${orderBtn()}<div class="mock" aria-hidden="true"><i></i><b></b><s></s><s></s><s></s></div></section>`;
const views={
home:()=>hero('A professional website at a price you can afford|तपाईंले धान्न सक्ने मूल्यमा व्यावसायिक वेबसाइट|किफ़ायती कीमत पर प्रोफ़ेशनल वेबसाइट','Ready in as little as 1 week, depending on what you need. Pay by eSewa or bank.|आवश्यकताअनुसार १ हप्तामै तयार। eSewa वा बैंकबाट भुक्तानी।|ज़रूरत के अनुसार सिर्फ़ 1 हफ़्ते में तैयार। eSewa या बैंक से भुगतान।')+svc()+steps(),
services:()=>svc()+steps(),
pricing:()=>`<section>${head('Plans|योजनाहरू|प्लान')}<div class="grid">${plans.map((p,i)=>item(t(p[0]),t(p[1]),`<p class="price">${PRICES[i]||t('Ask for a quote|कोटेसन माग्नुहोस्|कोटेशन माँगें')}</p>${orderBtn('?type='+encodeURIComponent(p[2]))}`)).join('')}</div></section>`,
about:()=>`<section>${head('About Royal Programming|रोयल प्रोग्रामिङबारे|रॉयल प्रोग्रामिंग के बारे में')}<p>${t('We are an experienced team making websites, posters and videos that businesses can afford.|हामी अनुभवी टोली हौं, जसले किफायती वेबसाइट, पोस्टर र भिडियो बनाउँछ।|हम एक अनुभवी टीम हैं, जो किफ़ायती वेबसाइट, पोस्टर और वीडियो बनाती है।')}</p></section><section><div class="item"><h3>Yushan Bashyal</h3><p>${t('Chief Executive Officer|प्रमुख कार्यकारी अधिकृत|मुख्य कार्यकारी अधिकारी')}</p></div></section>`+steps(),
order:()=>`<section>${head('Tell us about your project|आफ्नो परियोजनाबारे बताउनुहोस्|अपने प्रोजेक्ट के बारे में बताएँ')}<form action="https://formsubmit.co/${EMAIL}" method="POST"><input type="hidden" name="_subject" value="New order"><input name="name" required placeholder="${t('Your name|तपाईंको नाम|आपका नाम')}"><input name="email" type="email" required placeholder="${t('Your email|तपाईंको इमेल|आपका ईमेल')}"><input name="type" id="type" placeholder="${t('What do you need?|के चाहिन्छ?|आपको क्या चाहिए?')}"><textarea name="details" rows="5" required placeholder="${t('Describe your idea|आफ्नो विचार लेख्नुहोस्|अपना आइडिया लिखें')}"></textarea><button class="btn">${t('Send order|अर्डर पठाउनुहोस्|ऑर्डर भेजें')}</button></form></section>`};
document.body.insertAdjacentHTML('beforeend',`<header><a class="logo" href="index.html">♛ Royal Programming</a><select id="lang" aria-label="Language"><option>English</option><option>नेपाली</option><option>हिन्दी</option></select><nav>${nav.map(n=>`<a href="${n[0]}.html" class="${n[1]==page?'on':''}">${t(n[2])}</a>`).join('')}</nav></header><main>${views[page]()}</main><footer><p>© ${new Date().getFullYear()} Royal Programming · <a href="mailto:${EMAIL}">${EMAIL}</a></p></footer><button class="btn" id="fab">${t('Help me choose|छान्न मद्दत|चुनने में मदद')}</button><div id="chat" hidden></div>`);
const $=s=>document.querySelector(s);
document.documentElement.lang=['en','ne','hi'][L];
$('#lang').selectedIndex=L;
$('#lang').onchange=e=>{try{localStorage.setItem('lang',e.target.selectedIndex)}catch(x){}location.reload()};
if($('#type'))$('#type').value=new URLSearchParams(location.search).get('type')||'';
// Guided chooser (automated questions, no API key needed)
function ask(q,opts){const c=$('#chat');c.innerHTML=`<p><b>${t(q)}</b></p>`;opts.forEach(([label,fn])=>{const b=document.createElement('button');b.textContent=t(label);b.onclick=fn;c.append(b)})}
function result(i){const p=plans[i];$('#chat').innerHTML=`<p><b>${t(p[0])}</b>: ${t(p[1])}</p><br>${orderBtn('?type='+encodeURIComponent(p[2]))}`}
function start(){ask('Do you need to sell or take bookings online?|अनलाइन बिक्री वा बुकिङ चाहिन्छ?|क्या ऑनलाइन बिक्री या बुकिंग चाहिए?',[['Yes|चाहिन्छ|हाँ',()=>result(2)],['No|चाहिँदैन|नहीं',()=>ask('How much do you want to show?|कति जानकारी राख्ने?|कितनी जानकारी दिखानी है?',[['One page|एक पृष्ठ|एक पेज',()=>result(0)],['Several pages|धेरै पृष्ठ|कई पेज',()=>result(1)]])]])}
$('#fab').onclick=()=>{const c=$('#chat');c.hidden=!c.hidden;if(!c.hidden)start()};
