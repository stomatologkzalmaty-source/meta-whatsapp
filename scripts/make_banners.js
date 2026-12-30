const { chromium } = require('playwright');
const B = [
 ['01-nochyu-24-7','Зуб заболел ночью?','Мы открыты 24/7','Осмотр бесплатный днём и ночью. Ночью принимают те же врачи, что и днём','Филиалы по всему Алматы и в Талгаре'],
 ['02-odna-cena','Одна цена днём и ночью','Все услуги от 20 000 ₸','Кроме рентгена. Точную цену врач называет после бесплатного осмотра, до начала лечения','Ночного тарифа нет'],
 ['03-chlh','Челюстно-лицевой хирург','в каждом филиале, 24/7','Удаление, в том числе зубов мудрости, и хирургическая помощь днём и ночью','Приём по живой очереди'],
 ['04-all-on-4','All-on-4: 850 000 ₸','за одну челюсть','4 импланта и до 12 коронок под ключ: операция, временные зубы, постоянные коронки. Акция до 31.12.2026','3D-снимок (КТ) приносит пациент'],
 ['05-garantiya','Гарантия 6 месяцев','на пломбы и ортопедию','Если лечивший врач ушёл, пломбу переделает другой врач клиники. Оплата: наличные, карта, рассрочка','Осмотр бесплатный'],
 ['06-deti','Детей принимаем с 0 лет','Осмотр всей семьи бесплатный','Малышу до 3 лет? Сначала позвоните, подскажем филиал, где есть нужный врач','Круглосуточно, без выходных'],
 ['07-talgar','Новый филиал в Талгаре','Работаем круглосуточно','г. Талгар, ул. Кунаева, 214. Бесплатный осмотр, те же цены, те же врачи','Колл-центр 24/7'],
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
<div style="background:#25d366;color:#04361a;font-weight:700;font-size:46px;padding:26px 0;border-radius:22px;text-align:center">Написать в WhatsApp +7 707 487-30-00</div>
<div style="font-size:26px;opacity:.7;margin-top:22px;text-align:center">Лицензия на медицинскую деятельность № 0105780 от 21.05.2010. Есть противопоказания, проконсультируйтесь с врачом</div>
</div></body></html>`;
(async()=>{
 const br=await chromium.launch(); 
 for(const [w,h,suf] of [[1080,1350,'feed-4x5'],[1080,1920,'stories-9x16']]){
  const p=await br.newPage({viewport:{width:w,height:h}});
  for(const b of B){ if(process.env.ONLY && b[0]!==process.env.ONLY) continue; await p.setContent(html(b,w,h)); await p.screenshot({path:`${__dirname}/../banners/${b[0]}_${suf}.png`}); }
 }
 await br.close();
})();
