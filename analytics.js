(() => {
  'use strict';
  const id='G-2306PS5CVC', key='silaylar-analytics-v1';
  const panel=document.getElementById('analytics-panel');
  const settings=document.getElementById('analytics-settings');
  const yes=document.getElementById('analytics-yes'), no=document.getElementById('analytics-no');
  let active=false;
  const read=()=>{try{return localStorage.getItem(key)}catch{return null}};
  function tag(){window.dataLayer.push(arguments)}
  function start(){
    if(active) return;
    window['ga-disable-'+id]=false;
    window.dataLayer=window.dataLayer||[];
    window.gtag=tag;
    tag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    tag('js',new Date());
    tag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none',page_location:location.origin+location.pathname});
    const script=document.createElement('script');
    script.async=true;
    script.src='https://www.googletagmanager.com/gtag/js?id='+id;
    document.head.appendChild(script);
    active=true;
  }
  function choose(allow){
    try{localStorage.setItem(key,allow?'yes':'no')}catch{}
    panel.hidden=true;
    if(allow) start();
    else if(active){
      window['ga-disable-'+id]=true;
      active=false;
      tag('consent','update',{analytics_storage:'denied'});
      for(const pair of document.cookie.split(';')){
        const name=pair.split('=')[0].trim();
        if(name==='_ga'||name==='_ga_2306PS5CVC') document.cookie=name+'=; Max-Age=0; Path=/';
      }
      location.reload();
    }
  }
  yes.onclick=()=>choose(true);
  no.onclick=()=>choose(false);
  settings.onclick=()=>{panel.hidden=false;panel.scrollIntoView({block:'center'});no.focus({preventScroll:true})};
  document.addEventListener('click',e=>{
    if(!active) return;
    const a=e.target.closest('a[href]');
    if(!a) return;
    const url=new URL(a.href,location.href);
    let name;
    if(url.hostname==='wa.me') name='whatsapp_click';
    else if(url.protocol==='tel:') name='phone_click';
    else if(url.hostname==='www.google.com'&&url.pathname.startsWith('/maps/')) name='directions_click';
    if(name) tag('event',name,{send_to:id,button_location:a.closest('.hero')?'hero':a.closest('.end')?'footer':'content'});
  },true);
  window.addEventListener('storage',e=>{if(e.key===key)location.reload()});
  const saved=read();
  if(saved==='yes') start();
  else if(saved!=='no') panel.hidden=false;
})();
