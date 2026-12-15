/* Optional, consent-gated statistics. Never pass form values or contact targets. */
(()=>{
 const hosts=new Set(['peters-digital-factory.de','www.peters-digital-factory.de']);
 const events=new Set(['contact_phone_click','contact_email_click','contact_whatsapp_click','contact_tiktok_click','inquiry_accepted']);
 let enabled=false,allowed=false,loaded=false;const receipts=new Set();
 function permitted(){return enabled&&allowed&&hosts.has(location.hostname)}
 function clean(event){if(!permitted())return null;try{const u=new URL(event.url);return {...event,url:u.origin+u.pathname}}catch{return null}}
 function start(){if(!permitted()||loaded)return;loaded=true;window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};window.va('beforeSend',clean);const script=document.createElement('script');script.defer=true;script.src='/_vercel/insights/script.js';script.dataset.petersAnalytics='true';document.head.append(script)}
 function track(name){if(!permitted()||!events.has(name))return;try{window.va?.('event',{name,data:{page_type:location.pathname.startsWith('/beispiele/')?'example':location.pathname.startsWith('/kampagnen/')?'campaign':'website'}})}catch{}}
 globalThis.PetersAnalytics={configure(active,consent){enabled=active===true;allowed=consent===true;start()},accepted(id){if(typeof id!=='string'||receipts.has(id))return;receipts.add(id);track('inquiry_accepted')},clean};
 document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a)return;const href=a.getAttribute('href')||'';if(href.startsWith('tel:'))track('contact_phone_click');else if(href.startsWith('mailto:'))track('contact_email_click');else{try{const u=new URL(href,location.origin);if(['wa.me','api.whatsapp.com'].includes(u.hostname))track('contact_whatsapp_click');else if(['www.tiktok.com','tiktok.com'].includes(u.hostname))track('contact_tiktok_click')}catch{}}});
})();
