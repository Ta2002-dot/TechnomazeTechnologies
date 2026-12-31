/* Original scroll-timeline: no wheel hijacking, no timers that advance service cards.
   The exact same scroll coordinate reproduces the exact same scene in reverse. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else api.mount(root.document,root);
})(typeof window!=='undefined'?window:globalThis,function(){
  const clamp=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v));
  const eased=t=>{t=clamp(t);return t*t*t*(t*(6*t-15)+10)};
  const mix=(a,b,t)=>a+(b-a)*t;
  function state(progress,count=8){
    const x=clamp(progress,0,count),index=Math.min(count-1,Math.floor(x));
    const t=x-index,dir=index%2===0?1:-1,last=index===count-1;
    // Quintic transitions have matching velocity and acceleration at every
    // phase boundary. The shoulder leads; the elbow follows; the wrist
    // counter-rotates like a human wrist so the palm stays relaxed.
    const entry=eased(t/.20);
    const reach=eased((t-.09)/.28);
    const push=eased((t-.58)/.24);
    const settle=eased((t-.76)/.20);
    const handReturn=eased((t-.80)/.17);
    const exit=last?0:eased((t-.89)/.11);
    const cardReveal=eased((t-.04)/.18),cardExit=last?0:eased((t-.77)/.11);
    const shoulder=mix(9,-3,reach)-5*push+17*settle;
    const elbow=mix(43,5,reach)-8*push+40*handReturn;
    const wrist=mix(-20,-2,reach)+7*push-23*handReturn;
    return {index,t,dir,
      robotX:dir*(mix(-70,0,entry)+9*push-9*settle-70*exit),
      robotOpacity:entry*(1-exit),
      shoulder,elbow,wrist,
      cardX:dir*(mix(-12,0,cardReveal)+push*(last?0:135)),
      cardOpacity:cardReveal*(1-cardExit),
      progress:x/count,active:cardReveal>.8&&(last||t<.78)};
  }
  function mount(document,window){
    const story=document.querySelector('.service-story');if(!story)return;
    const stage=story.querySelector('.service-story-stage'),cards=[...story.querySelectorAll('.story-card')];
    const bot=story.querySelector('.swipe-robot'),rig=story.querySelector('.swipe-robot-rig');
    const counter=story.querySelector('.story-counter'),bar=story.querySelector('.story-progress span');
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    const compact=window.matchMedia('(max-height: 530px) and (orientation: landscape)');
    let frame=0,enabled=false,position=0,target=0,velocity=0,last=0,initialized=false;
    const num=(v,p=0)=>String(Math.round(v*10**p)/10**p);
    function restore(){story.classList.remove('story-motion');cards.forEach(card=>{card.removeAttribute('inert');card.removeAttribute('aria-hidden');card.style.cssText=''});bot.style.cssText='';if(frame)window.cancelAnimationFrame(frame);frame=0;initialized=false;velocity=0;last=0;}
    function read(){
      const box=story.getBoundingClientRect(),sbox=stage.getBoundingClientRect();
      const stickyTop=parseFloat(window.getComputedStyle(stage).top)||0;
      const distance=Math.max(1,box.height-sbox.height);
      target=clamp((stickyTop-box.top)/distance)*cards.length;
      if(!initialized){position=target;initialized=true;}
    }
    function render(s){
      bot.style.setProperty('--robot-x',num(s.robotX,2)+'%');
      bot.style.setProperty('--robot-side',s.dir===1?'0':'1');
      bot.style.opacity=num(s.robotOpacity,3);
      rig.style.setProperty('--flip',s.dir===1?'1':'-1');
      rig.style.setProperty('--shoulder-angle',num(s.shoulder,3)+'deg');
      rig.style.setProperty('--elbow-angle',num(s.elbow,3)+'deg');
      rig.style.setProperty('--wrist-angle',num(s.wrist,3)+'deg');
      cards.forEach((card,i)=>{
        const current=i===s.index;
        card.style.opacity=current?num(s.cardOpacity,3):'0';
        card.style.transform=current?'translateX('+num(s.cardX,2)+'%)':'translateX('+s.dir*100+'%)';
        card.style.zIndex=current?'3':'0';
        card.dataset.side=i%2===0?'right':'left';
        const active=current&&s.active;
        card.toggleAttribute('inert',!active);
        card.setAttribute('aria-hidden',String(!active));
        card.style.pointerEvents=active?'auto':'none';
      });
      counter.textContent=String(s.index+1).padStart(2,'0')+' / '+String(cards.length).padStart(2,'0');
      bar.style.transform='scaleX('+num(s.progress,4)+')';
    }
    function tick(now){
      frame=0;if(!enabled)return;
      const dt=last?Math.min(.05,(now-last)/1000):.016;last=now;
      // Exact critically damped spring integration: stable at 60/120Hz,
      // independent of frame rate, including during reverse scrolling.
      const omega=19,error=position-target,k=velocity+omega*error,decay=Math.exp(-omega*dt);
      position=target+(error+k*dt)*decay;
      velocity=(velocity-omega*k*dt)*decay;
      position=clamp(position,0,cards.length);
      if(Math.abs(target-position)<.0006&&Math.abs(velocity)<.006){position=target;velocity=0;}
      render(state(position,cards.length));
      if(position!==target||velocity!==0)frame=window.requestAnimationFrame(tick);
    }
    function queue(){if(!enabled)return;read();if(!frame){last=0;frame=window.requestAnimationFrame(tick);}}
    function configure(){
      enabled=!reduced.matches&&!compact.matches;
      if(!enabled){restore();return;}
      story.classList.add('story-motion');story.style.setProperty('--count',cards.length);
      queue();
    }
    // Keyboard users can read the full static list immediately if they request reduced motion;
    // the permanent View all services link is available throughout the animated version.
    reduced.addEventListener('change',configure);compact.addEventListener('change',configure);
    window.addEventListener('scroll',queue,{passive:true});window.addEventListener('resize',queue,{passive:true});
    window.addEventListener('pageshow',queue);
    configure();
  }
  return {state,mount};
});
