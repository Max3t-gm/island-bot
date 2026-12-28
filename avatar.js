/* ===== Аватар і нік першого гравця з Telegram (окремий файл) ===== */
{const st=document.createElement('style');st.textContent=`#score .pl:first-child i{width:28px!important;height:28px!important;min-width:28px!important;max-width:28px!important;min-height:28px!important;max-height:28px!important;position:absolute!important;left:8px!important;top:19px!important;margin:0!important;z-index:5!important}#score .pl:first-child{position:relative!important}`;document.head.appendChild(st);
if(!window.Telegram){const sc=document.createElement('script');sc.src='https://telegram.org/js/telegram-web-app.js';document.head.appendChild(sc)}
const tgUser=()=>{try{return window.Telegram&&Telegram.WebApp&&Telegram.WebApp.initDataUnsafe&&Telegram.WebApp.initDataUnsafe.user||null}catch(e){return null}};
try{Telegram.WebApp.ready()}catch(e){}
setInterval(()=>{const u=tgUser();if(!u)return;const nm=(u.first_name||u.username||'Ти');
  if(typeof G!=='undefined'&&G&&G.P&&G.P[0]){G.P[0].tgPhoto=u.photo_url||'';if(G.P[0].name!==nm)G.P[0].name=nm}
  const card=document.querySelector('#score .pl:first-child');if(!card)return;
  const w=document.createTreeWalker(card,NodeFilter.SHOW_TEXT);let t;while((t=w.nextNode())){if(t.nodeValue.trim()==='Ти')t.nodeValue=t.nodeValue.replace('Ти',nm)}
},1000);}
