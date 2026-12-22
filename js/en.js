/* English texts + USD prices. Loaded before app.js */
if(LANG==="en")(function(){
const RATE=12000; /* 1 USD = so'm. Kurs o'zgarsa shu raqamni yangilang */
const money=p=>{if(/USD/.test(p))return "≈ $"+parseInt(p,10);const v=p.match(/\d+(?:\s\d{3})*/g).map(x=>Math.round(+x.replace(/\s/g,"")/RATE).toLocaleString("en-US"));return (/dan$/.test(p)?"from ":"")+"≈ $"+v.join("–")};
const C=CONFIG;
C.address="38 Tuzel-2, Yashnabad District, Tashkent";
/* [title, short, list, intro, who, price names] */
const S=[
["Consultation and check-up","Diagnosis and treatment plan",["Dentist's examination (with X-ray)","3D and 2D X-ray","Digital scanning"],"A planned visit: the dentist checks your teeth and gums, assesses home hygiene and advises on treatment and care.","Everyone, 1–2 times a year, even without pain. Come sooner for toothache, sensitivity, bleeding or sore gums, loose teeth or injury.",["Consultation and dental examination (with X-ray)","3D X-ray","2D X-ray (visiograph)","Single-use kit","Digital scan of one jaw"]],
["Restorative treatment","Cavities, root canals, fillings",["Fillings","Root canal treatment","Children's fillings"],"Treatment aimed at saving the tooth: filling cavities and defects, root canal treatment and retreatment.","For toothache, a cavity, sensitivity to hot or cold, or a chipped or worn tooth.",["Small defect","Medium defect","Large defect","Root canal treatment (filling not included, depends on tooth)","Root canal retreatment","Children's filling"]],
["Prosthodontics","Crowns, dentures, repairs",["Metal-ceramic and zirconia","Partial and plate dentures","Denture repair"],"Restoring lost or damaged teeth: crowns, posts, removable and fixed dentures, denture repair and crown re-cementing. Missing teeth gradually affect chewing and appearance, so restoring them matters.","For a lost tooth, a large defect a filling cannot fix, a broken denture or a fallen crown.",["Temporary plastic crown","Metal-ceramic crown (high aesthetic)","3D PR zirconia crown","Zirconia crown on implant","Zirconia crown on multi-unit abutment","All-ceramic (disilicate)","Cast, fibreglass or split cast post","Zirconia post","Micro-denture (1–2 teeth)","Candulor plate denture","Clasp (partial) denture","Plastic denture repair","Plastic denture relining","Crown cementing with glass ionomer","Crown cementing with temporary cement","Stamped crown removal","Cast crown removal","Gum retraction (1 unit)"]],
["Surgery and implants","Extractions and implants",["Simple extraction","Wisdom tooth removal","Implants (OSSTEM, Straumann)"],"Extractions, surgery for complex cases and implants to replace lost teeth. Implants carry the manufacturer's warranty.","When a tooth cannot be saved, a wisdom tooth is inflamed or a tooth is missing.",["Simple extraction","Wisdom tooth removal","Removal of an impacted, partly erupted or misaligned wisdom tooth","Removal of the gum flap over a wisdom tooth","Coagulation of an enlarged gum papilla","Implant, Korea (Implantium Dentium, Neo Biotech, Inno)","OSSTEM implant","OSSTEM TS3 SOI implant","Implant, Italy (B&B Dental)","Implant, Switzerland (Straumann)","Bone graft material (OSSTEM or Neobiotech), per tooth","Guided surgery template (1 unit)","Sinus lift"]],
["Cleaning and prevention","Tartar and enamel protection",["Ultrasonic cleaning","AirFlow","Remineralisation"],"Professional hygiene and enamel strengthening: tartar and plaque removal, polishing, remineralisation and fluoride.","For tartar, plaque, bad breath or sensitive teeth, and for prevention.",["Ultrasonic tartar removal and polishing","Professional AirFlow cleaning","Remineralisation treatment","Fluoride for sensitive teeth"]],
["Cosmetic dentistry","Veneers and whitening",["Veneers","Professional whitening"],"Improving your smile with veneers and professional whitening, after a dentist's examination.","If you are unhappy with the colour or shape of your teeth.",["Veneers","Teeth whitening (1 session, any number of teeth)"]],
["Pain relief","Pain-free treatment",["Infiltration injection","Nerve block injection"],"The type of anaesthesia depends on the scope of treatment. The anaesthetic blocks pain signals.","Any treatment, especially surgery and root canal work.",["Infiltration injection","Nerve block injection"]],
["Orthodontics and gnathology","Braces, splints, axiography",["Braces","Splint","Axiography"],"Bite correction and assessment of the jaw joint (TMJ): braces, splints and jaw movement measurement.","For crooked teeth, a bad bite, or pain or discomfort in the jaw joint.",["Braces","Consultation and X-ray","Splint","Axiography (jaw movement measurement)"]]];
C.services.forEach((s,i)=>{const r=S[i];Object.assign(s,{t:r[0],d:r[1],items:r[2],intro:r[3],who:r[4],prices:s.prices.map((p,j)=>[r[5][j],money(p[1])])})});
const D=[
["Botir Ergashev","Clinic director","15+ years","Head of Mister Dent clinic.\nResponsible for treatment quality, modern equipment and patient comfort."],
["Sardor Irisov","Restorative dentist","8 years","Focus: cavity treatment, fillings, root canals and saving teeth."],
["Kamila Mustafayeva","Prosthodontist","10 years","Focus: crowns, dentures and restoring lost teeth."],
["Shahnoza Ergasheva","Dental surgeon","9 years","Focus: extractions and oral surgery, preparation for implants."],
["Nurse","Dental nurse","5+ years","Assists the dentist during treatment and keeps the patient comfortable."]];
C.doctors.forEach((d,i)=>{const r=D[i];Object.assign(d,{n:r[0],r:r[1],e:r[2],b:r[3]})});
const K=[
["Braces","Bite aligned","Crowded teeth and an incorrect bite were corrected, with monthly check-ups.",["14 months","Metal braces"]],
["Aligners","Discreet treatment","Gaps between teeth were closed without changing the patient's daily life.",["10 months","Aligners"]],
["Veneers","Refreshed smile","Discoloured and misshapen front teeth were restored with ceramic veneers.",["2 visits","Ceramic veneers"]],
["Implant","Lost tooth restored","One tooth was restored with an implant and a zirconia crown.",["3 months","Implant + zirconia"]],
["Gnathology","Less jaw strain","After a gnathology assessment a splint was made and jaw joint discomfort eased.",["Splint","With follow-up visits"]]];
C.cases.forEach((c,i)=>{const r=K[i];Object.assign(c,{tag:r[0],t:r[1],d:r[2],meta:r[3]})});
const W={"Xizmatlar":"Services","Mutaxassislar":"Specialists","Bemorlarimiz tarixi":"Patient stories","Rasm joyi":"Photo","QANDAY ISHLAYMIZ":"HOW WE WORK",
"Toshkentda davolanish: bitta safarda rejalashtirilgan":"Treatment in Tashkent, planned for a single trip",
"Chet eldan keladigan bemorlar uchun davolanishni safardan oldin rejalashtiramiz. Kelishingizdan avval nima qilinishi, necha tashrif kerakligi va narxini bilib olasiz.":"For patients from abroad we plan treatment before the trip. Before you arrive you will know what will be done, how many visits it takes and the estimated cost.",
"Telefon yoki Telegram orqali onlayn konsultatsiya":"Online consultation by phone or Telegram",
"Rentgen va suratlaringiz asosida dastlabki davolash rejasi va narxi":"Preliminary plan and estimate based on your X-rays and photos",
"Kelish sanasi va tashriflar jadvalini kelishish":"Agree on your arrival date and visit schedule",
"Klinikada tekshiruv, rejani tasdiqlash va davolash":"Examination, plan confirmation and treatment at the clinic",
"Uyga qaytgach parvarish bo‘yicha tavsiyalar va aloqa":"Aftercare advice and contact once you are home",
"yillik shifokor tajribasi":"years of doctors' experience","yil garantiya":"year warranty","xizmat yo‘nalishi":"service areas","klinikada vinirdan implantgacha":"clinic, from veneers to implants",
"Ikkilanyapsizmi?":"Not sure yet?","Onlayn murojaat qiling va dastlabki davolash rejasini oling. Bu sizni hech narsaga majburlamaydi.":"Contact us online and get a preliminary treatment plan. No obligation.",
"Davolash rejasini olish":"Get a treatment plan","KONSULTATSIYA":"CONSULTATION","Bizga yozing va davolash rejangizni oling":"Write to us and get your treatment plan",
"Narxlari ko‘rsatilgan davolash rejasi":"Treatment plan with prices","Tashriflar soni va davomiyligi":"Number and length of visits","Safar sanasini rejalashtirishda maslahat":"Help with planning your travel dates",
"Ismingiz":"Your name","Telefon (davlat kodi bilan)":"Phone (with country code)","Telefon":"Phone","Yuborish":"Send","Rahmat! Tez orada bog‘lanamiz.":"Thank you! We will be in touch soon.",
"baxtli tabassum":"happy smiles","byudjet tejaladi":"budget savings","muvaffaqiyatli holat":"successful cases","yillik klinika tajribasi":"years of clinic experience",
"← Orqaga":"← Back","← Xizmatlar":"← Services","Konsultatsiyaga yozilish":"Book a consultation","Shifokor":"Doctor","Yozilish":"Book","So‘rov yuborildi. Tez orada qo‘ng‘iroq qilamiz.":"Request sent. We will call you soon.",
"Farqi yo‘q":"No preference","Batafsil":"Details","Oldin":"Before","Keyin":"After","Kimga kerak:":"Who needs it:","Xizmat turlari va narxlari":"Treatments and prices","Narx ustiga bosing: xizmat avtomatik tanlanadi.":"Tap a price to select that treatment.",
"Xizmat":"Treatment","Xizmatni tanlang":"Choose a treatment","Manzil":"Address","Qo‘ng‘iroq qilish":"Call","Bo‘limlar":"Menu","Til":"Language","Yopish":"Close","Davolash natijalari":"Treatment results","Klinika raqamlarda":"Clinic in numbers","Klinika manzili xaritada":"Clinic on the map","Mutaxassislarni tanlash":"Choose a specialist","Mister Dent klinikasida bemor":"A patient at Mister Dent"};
const NOTE="Prices in USD are approximate because the exchange rate changes. The exact price is confirmed at the clinic.";
const one=n=>{const k=n.nodeValue.trim();if(W[k])n.nodeValue=n.nodeValue.replace(k,W[k])};
const tr=root=>{const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())one(n);
 root.querySelectorAll("[aria-label],[alt],[title]").forEach(el=>["aria-label","alt","title"].forEach(a=>{const v=el.getAttribute(a);if(W[v])el.setAttribute(a,W[v])}));
 root.querySelectorAll(".plist").forEach(l=>l.insertAdjacentHTML("beforebegin",`<p class="note">${NOTE}</p>`))};
const al=window.alert.bind(window);window.alert=()=>al("Not sent. Please try again or call us.");
document.addEventListener("DOMContentLoaded",()=>{tr(document.body);new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(n=>{if(n.nodeType===1)tr(n);else if(n.nodeType===3)one(n)}))).observe(document.body,{childList:true,subtree:true})});
})();
