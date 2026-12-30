const { chromium } = require('playwright');
const B = [
 ['01-nochyu-24-7','Тісіңіз түнде ауырды ма?','Біз тәулік бойы ашықпыз, 24/7','Тексеру күндіз де, түнде де тегін. Түнде де күндізгі дәрігерлер қабылдайды','Алматыда және Талғарда филиалдар'],
 ['02-odna-cena','Күндіз де, түнде де баға бірдей','Барлық қызмет 20 000 ₸-ден','Рентгенді қоспағанда. Нақты бағаны дәрігер тегін тексеруден кейін, емдеу басталмай тұрып айтады','Түнгі тариф жоқ'],
 ['03-chlh','Жақ-бет хирургі','әр филиалда, 24/7','Тіс жұлу, ақыл тістерін қоса, және хирургиялық көмек күндіз де, түнде де','Қабылдау тірі кезек бойынша'],
 ['04-all-on-4','All-on-4: 850 000 ₸','бір жақ үшін','4 имплант және 12 тәжге дейін, кілтпен: операция, уақытша тістер, тұрақты тәждер. Акция 31.12.2026 дейін','3D-суретті (КТ) пациент алып келеді'],
 ['05-garantiya','6 ай кепілдік','пломба мен ортопедияға','Емдеген дәрігер кетіп қалса, пломбаны клиниканың басқа дәрігері қайта жасайды. Төлем: қолма-қол, карта, бөліп төлеу','Тексеру тегін'],
 ['06-deti','Балаларды 0 жасынан қабылдаймыз','Бүкіл отбасына тексеру тегін','Балаңыз 3 жасқа толмаса, алдымен қоңырау шалыңыз: қай филиалда қажетті дәрігер бар екенін айтамыз','Тәулік бойы, демалыссыз'],
 ['07-talgar','Талғарда жаңа филиал','Тәулік бойы жұмыс істейміз','Талғар қ., Қонаев көшесі, 214. Тексеру тегін, баға да, дәрігерлер де сол','Колл-орталық 24/7'],
];
const html=(b,w,h)=>`<html><body style="margin:0;width:${w}px;height:${h}px;font-family:'Liberation Sans','DejaVu Sans',sans-serif;background:linear-gradient(160deg,#0b6e6e,#0a3f4f);color:#fff;display:flex;flex-direction:column;justify-content:space-between;box-sizing:border-box;padding:${h>1500?110:80}px 72px">
<div style="font-size:40px;letter-spacing:1px;opacity:.9;font-weight:700">STOMATOLOG24.KZ</div>
<div>
<div style="display:inline-block;background:#ffd23f;color:#0a3f4f;font-weight:700;font-size:34px;padding:10px 22px;border-radius:40px;margin-bottom:36px">${b[4]}</div>
<div style="font-size:${h>1500?100:92}px;font-weight:700;line-height:1.05;margin-bottom:28px">${b[1]}</div>
<div style="font-size:${h>1500?66:60}px;font-weight:700;color:#ffd23f;line-height:1.1;margin-bottom:36px">${b[2]}</div>
<div style="font-size:40px;line-height:1.35;opacity:.95">${b[3]}</div>
</div>
<div>
<div style="background:#25d366;color:#04361a;font-weight:700;font-size:46px;padding:26px 0;border-radius:22px;text-align:center">WhatsApp-қа жазу +7 707 487-30-00</div>
<div style="font-size:26px;opacity:.7;margin-top:22px;text-align:center">Медициналық қызметке лицензия № 0105780, 21.05.2010. Қарсы көрсетімдер бар, дәрігермен кеңесіңіз</div>
</div></body></html>`;
(async()=>{
 const br=await chromium.launch(); 
 for(const [w,h,suf] of [[1080,1350,'feed-4x5'],[1080,1920,'stories-9x16']]){
  const p=await br.newPage({viewport:{width:w,height:h}});
  for(const b of B){ if(process.env.ONLY && b[0]!==process.env.ONLY) continue; await p.setContent(html(b,w,h)); await p.screenshot({path:`${__dirname}/../banners/${b[0]}_kz_${suf}.png`}); }
 }
 await br.close();
})();
