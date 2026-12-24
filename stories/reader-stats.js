/* Reach-to-end is a browsing signal, never proof that someone read a chapter.
   Reuses the existing GoatCounter service. No answers or personal details here. */
(()=>{
  'use strict';
  const chapter=document.querySelector('[data-story-chapter]');
  if(!chapter || navigator.globalPrivacyControl || navigator.doNotTrack==='1')return;
  const slug=chapter.dataset.storyChapter;
  if(!/^[a-z0-9-]+$/.test(slug))return;
  const last=document.querySelector('#story > p:last-child');
  if(!last || !('IntersectionObserver' in window))return;
  const key='shm:chapter-end:'+slug;
  try{if(sessionStorage.getItem(key)==='sent')return}catch{}
  const opened=performance.now();
  let visible=false,visibleSince=0,finished=false,retries=0,timer=null;
  const observer=new IntersectionObserver(entries=>{
    const entry=entries.find(e=>e.target===last);
    if(!entry)return;
    visible=entry.isIntersecting && entry.intersectionRatio>=0.5;
    visibleSince=visible && document.visibilityState==='visible'?performance.now():0;
    check();
  },{threshold:[0,0.5,1]});
  function stop(){finished=true;observer.disconnect();clearInterval(timer);document.removeEventListener('visibilitychange',onVisibility)}
  function onVisibility(){visibleSince=visible && document.visibilityState==='visible'?performance.now():0}
  function check(){
    if(finished || !visible || document.visibilityState!=='visible' || !visibleSince)return;
    const now=performance.now();
    if(now-opened<30000 || now-visibleSince<2000)return;
    const gc=window.goatcounter;
    if(!gc || typeof gc.count!=='function'){if(++retries>=30)stop();return}
    if(typeof gc.filter==='function' && gc.filter()){stop();return}
    try{
      gc.count({path:'story-'+slug+'-end-reached',title:'Chapter '+slug.replace('chapter-','')+' — end reached (30s+ visit)',event:true});
      try{sessionStorage.setItem(key,'sent')}catch{}
      stop();
    }catch{if(++retries>=30)stop()}
  }
  document.addEventListener('visibilitychange',onVisibility);
  observer.observe(last);
  timer=setInterval(check,1000);
})();
