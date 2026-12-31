(function(){
  const story=document.querySelector('.about-narrative');if(!story)return;
  const chapters=[...story.querySelectorAll('[data-chapter]')],steps=[...story.querySelectorAll('[data-step]')],trail=story.querySelector('.about-story-trail');
  let scheduled=false;
  const update=()=>{
    scheduled=false;
    const focus=window.innerHeight*.48;
    let current=0;
    for(let i=0;i<chapters.length;i++)if(chapters[i].getBoundingClientRect().top<focus)current=i;
    steps.forEach((step,i)=>step.classList.toggle('active',i<=current));
    trail.style.setProperty('--route-progress',String(current/Math.max(1,chapters.length-1)));
  };
  const queue=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}};
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue,{passive:true});
  window.addEventListener('pageshow',queue);
  queue();
})();
