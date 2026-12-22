/* Pastki qism (kontaktlar, bot), raqamlar animatsiyasi, til almashganda joyni saqlash */
(function(){
const C=CONFIG,i={uz:0,ru:1,en:2}[LANG]||0,t=a=>a[i];
const bot="https://t.me/"+C.telegram,tel="tel:"+C.phone.replace(/\s/g,"");
const a=(href,label)=>`<a href="${href}"${href.startsWith("http")?' target="_blank" rel="noopener"':""}>${label}</a>`;
const row=(h,v)=>`<div><b>${t(h)}</b><span>${v}</span></div>`;
document.getElementById("about").innerHTML=`<img src="images/logo-white.png" alt="${C.brand}">
<p>${t(["Estetika va funksiya. Vinirlar, E.max, sirkoniy, implantlar, breketlar va elaynerlar bir klinikada.","Эстетика и функция. Виниры, E.max, цирконий, импланты, брекеты и элайнеры в одной клинике.","Aesthetics and function. Veneers, E.max, zirconia, implants, braces and aligners in one clinic."])}</p>
<div class="soc">${a(bot,t(["Telegram bot","Telegram-бот","Telegram bot"]))}${a("https://instagram.com/misterdent.uz","Instagram")}${a("https://wa.me/"+C.phone.replace(/\D/g,""),"WhatsApp")}</div>
<h3>${t(["Kontaktlar","Контакты","Contacts"])}</h3>
${row(["Telefon","Телефон","Phone"],a(tel,C.phone))}
${row(["Onlayn yozilish va savollar","Онлайн-запись и вопросы","Online booking and questions"],a(bot,"@"+C.telegram))}
${row(["E-mail","E-mail","E-mail"],a("mailto:info@misterdent.uz","info@misterdent.uz"))}
${row(["Manzil","Адрес","Address"],C.address)}
${row(["Ish vaqti","График работы","Opening hours"],t(["09:00–21:00<br>Bot orqali 24/7 javob olish va onlayn yozilish mumkin","09:00–21:00<br>Через бота можно получить ответ и записаться онлайн 24/7","09:00–21:00<br>Get answers and book online via our bot 24/7"]))}
<small>© ${new Date().getFullYear()} ${C.brand}</small>`;
document.querySelector("#contact .wrap").insertAdjacentHTML("beforeend",`<p><a class="btn" href="${bot}" target="_blank" rel="noopener">${t(["Bot orqali yozilish","Записаться через бота","Book via our bot"])}</a></p>`);

/* raqamlar 0 dan sanab ko'tariladi */
const nums=document.querySelectorAll(".stats b");
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
  const el=e.target,end=parseInt(el.dataset.n,10),suf=el.dataset.n.replace(/\d/g,"");let s;
  const step=now=>{s=s||now;const k=Math.min((now-s)/1600,1);el.textContent=Math.round(end*(1-Math.pow(1-k,3)))+suf;if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step)}),{threshold:.6});
 nums.forEach(b=>{b.dataset.n=b.textContent;b.textContent="0"+b.textContent.replace(/\d/g,"");io.observe(b)});
}
/* til almashgandan keyin o'sha joyga qaytish */
addEventListener("load",()=>{let p;try{p=JSON.parse(sessionStorage.getItem("pos"));sessionStorage.removeItem("pos")}catch(e){}
 if(!p)return;const el=document.querySelectorAll("main>section,footer")[p.i];
 if(el)requestAnimationFrame(()=>scrollTo({top:scrollY+el.getBoundingClientRect().top-p.top,behavior:"instant"}))});
})();
function savePos(){const l=[...document.querySelectorAll("main>section,footer")],i=l.findIndex(e=>e.getBoundingClientRect().bottom>80);
 if(i<0||scrollY<10)return;try{sessionStorage.setItem("pos",JSON.stringify({i,top:l[i].getBoundingClientRect().top}));history.scrollRestoration="manual"}catch(e){}}
