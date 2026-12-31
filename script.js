const COMPANY = {
  name: "Technomaze Technologies",
  email: "services@technomazetechnologies.co.zw",
  displayEmail: "services@technomazetechnologies.co.zw",
  phoneDisplay: "+263 713 024 678",
  whatsapp: "https://wa.me/263713024678",
  facebook: "https://www.facebook.com/profile.php?id=100095517394911",
  instagram:
    "https://www.instagram.com/technomazetechnologies?igsh=MWt4MnBycWdrbWU2OQ==",
  brochure: "assets/technomaze-brochure.pdf",
};

const chatbotAnswers = [
  {
    match: ["hello", "hi", "hey"],
    answer:
      "Hello. Welcome to Technomaze Technologies. We provide web development, custom software, mobile apps, IT consulting, cloud solutions, web hosting packages, AI automation, bot integration, and cybersecurity services.",
  },
  {
    match: ["services", "what do you do", "offer", "provide"],
    answer:
      "Technomaze Technologies offers web development, custom software development, mobile app development, IT consulting, cloud solutions, web hosting packages, AI automation, bot integration, and cybersecurity solutions.",
  },
  {
    match: ["about", "company", "who are you", "who is technomaze", "overview", "technomaze"],
    answer:
      "Technomaze Technologies is a technology company that helps businesses and organizations build practical digital solutions, including websites, custom software, mobile apps, IT consulting, cloud solutions, and cybersecurity support.",
  },
  {
    match: ["web", "website"],
    answer:
      "We design and develop responsive, modern, SEO-optimized websites for businesses, schools, organizations, and enterprises.",
  },
  {
    match: ["software", "system", "custom software"],
    answer:
      "We build tailored software systems such as school management systems, inventory systems, accounting systems, and business automation platforms.",
  },
  {
    match: ["mobile", "mobile app", "mobile apps", "android", "ios"],
    answer:
      "We develop high-performance Android and iOS mobile applications that help organizations connect with users and improve service delivery.",
  },
  {
    match: ["cloud", "hosting", "deployment"],
    answer:
      "Our cloud solutions include hosting, deployment, and scalability support so systems stay reliable and growth-ready.",
  },
  {
    match: ["cybersecurity", "security", "protect"],
    answer:
      "We provide cybersecurity support through security assessments, infrastructure protection, and safer digital operations planning.",
  },
  {
    match: ["consulting", "strategy", "digital transformation"],
    answer:
      "Our IT consulting helps organizations choose the right digital strategy, infrastructure, and systems for long-term growth.",
  },
  {
    match: ["portfolio", "projects", "work"],
    answer:
      "Our portfolio includes business websites, school management systems, inventory systems, workflow automation solutions, and digital product experiences.",
  },
  {
    match: ["mission"],
    answer:
      "Our mission is to deliver innovative and reliable technology solutions that empower businesses and organizations to thrive in a digital world.",
  },
  {
    match: ["vision"],
    answer:
      "Our vision is to become a leading technology company known for creating impactful and scalable digital innovations.",
  },
  {
    match: ["values", "core values"],
    answer:
      "Our core values are Innovation, Integrity, Reliability, Customer Success, and Continuous Improvement.",
  },
  {
    match: ["founder", "owner"],
    answer:
      "This website currently presents Technomaze Technologies primarily as a company brand focused on services, digital transformation, and client outcomes.",
  },
  {
    match: ["contact", "phone", "number", "whatsapp", "email", "call", "reach"],
    answer: `You can contact Technomaze Technologies on WhatsApp at ${COMPANY.phoneDisplay} or by email at ${COMPANY.displayEmail}.`,
  },
  {
    match: ["price", "pricing", "cost", "quote", "quotation", "how much", "charge"],
    answer:
      "Project pricing depends on the type of solution, features, timeline, and support needs. For an accurate quote, send your project details through the contact form or WhatsApp.",
  },
  {
    match: ["social", "facebook", "instagram"],
    answer:
      "You can find Technomaze Technologies on Facebook and Instagram using the social links in the website footer.",
  },
  {
    match: ["address", "office", "location", "where"],
    answer:
      "Our office address is Zimpost Building First Floor Office 112s. The contact page also includes a location map.",
  },
  {
    match: ["brochure", "download"],
    answer:
      "You can download the Technomaze Technologies brochure using the brochure buttons on the website. It contains the company overview, services, contact details, and visuals.",
  },
];

function buildMailtoLink(subject, body) {
  return `mailto:${COMPANY.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const THEME_STORAGE_KEY = "tm-theme";

function getStoredTheme() {
  let storedTheme;
  try { storedTheme = localStorage.getItem(THEME_STORAGE_KEY); } catch { return null; }
  return storedTheme === "dark" || storedTheme === "light" ? storedTheme : null;
}

function getPreferredTheme() {
  return getStoredTheme() || "light";
}

function updateThemeToggles(theme) {
  const isDark = theme === "dark";
  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.setAttribute("aria-pressed", String(isDark));
    button.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    button.title = isDark ? "Switch to light mode" : "Switch to dark mode";
  });
}

function applyTheme(theme = getPreferredTheme()) {
  const nextTheme = theme === "dark" ? "dark" : "light";
  document.body.dataset.theme = nextTheme;
  try { localStorage.setItem(THEME_STORAGE_KEY, nextTheme); } catch {}
  updateThemeToggles(nextTheme);
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  document.body.classList.add("js-ready");
  createScrollProgress();
  initializeGlassNavigation();
  initializeRobotMotion();
  createCookieConsent();

  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      applyTheme(document.body.dataset.theme === "dark" ? "light" : "dark");
    });
  });
});

const siteHeader = document.querySelector(".site-header");

if (siteHeader && !document.querySelector(".site-topbar")) {
  const topbar = document.createElement("div");
  topbar.className = "site-topbar";
  topbar.innerHTML = `
    <div class="container topbar-shell">
      <p>Connecting the world one innovation at a time</p>
      <div class="topbar-links">
        <a href="${COMPANY.whatsapp}" target="_blank" rel="noreferrer">${COMPANY.phoneDisplay}</a>
        <a href="mailto:${COMPANY.displayEmail}">${COMPANY.displayEmail}</a>
      </div>
    </div>
  `;
  siteHeader.parentNode.insertBefore(topbar, siteHeader);
}

const COOKIE_STORAGE_KEY = "tm-cookie-consent";

function createCookieConsent() {
  if (document.body.classList.contains("home-page")) return;
  let consentSaved = false;
  try { consentSaved = Boolean(localStorage.getItem(COOKIE_STORAGE_KEY)); } catch {}
  if (consentSaved || document.querySelector(".cookie-consent")) {
    return;
  }

  const consent = document.createElement("aside");
  consent.className = "cookie-consent";
  consent.setAttribute("aria-label", "Cookie consent");
  consent.innerHTML = `
    <div class="cookie-consent-copy">
      <span class="cookie-kicker">Privacy Notice</span>
      <h2>We use cookies to improve your experience.</h2>
      <p>
        Technomaze Technologies uses essential cookies for site preferences and optional cookies to
        understand how visitors use the website.
      </p>
    </div>
    <div class="cookie-consent-actions">
      <button class="button-secondary cookie-choice" type="button" data-cookie-choice="essential">Essential only</button>
      <button class="button cookie-choice" type="button" data-cookie-choice="accepted">Accept all</button>
    </div>
  `;

  document.body.appendChild(consent);

  requestAnimationFrame(() => {
    consent.classList.add("is-visible");
  });

  consent.querySelectorAll(".cookie-choice").forEach((button) => {
    button.addEventListener("click", () => {
      try { localStorage.setItem(COOKIE_STORAGE_KEY, button.dataset.cookieChoice || "accepted"); } catch {}
      consent.classList.remove("is-visible");
      window.setTimeout(() => consent.remove(), 360);
    });
  });
}

function openBrochureDownload() {
  const brochureLink = document.createElement("a");
  brochureLink.href = COMPANY.brochure;
  brochureLink.download = "";
  brochureLink.click();
}

let scrollProgressBar;

function createScrollProgress() {
  if (document.querySelector(".scroll-progress")) {
    scrollProgressBar = document.querySelector(".scroll-progress span");
    return;
  }

  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  progress.innerHTML = "<span></span>";
  document.body.appendChild(progress);
  scrollProgressBar = progress.querySelector("span");
  updateHeaderScrollState();
}

function initializeGlassNavigation() {
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const navs=[...document.querySelectorAll(".glass-nav")];
  const key="tm-glass-navigation";
  let incoming=null,pending=false;
  try {
    incoming=JSON.parse(sessionStorage.getItem(key)||"null");
    sessionStorage.removeItem(key);
    if(incoming?.to!==location.pathname.split("/").pop())incoming=null;
  } catch {}
  function place(nav,link) {
    if(!link||!nav.getBoundingClientRect().width){nav.classList.remove("pill-ready");return;}
    const a=link.getBoundingClientRect(),r=nav.getBoundingClientRect();
    nav.style.setProperty("--pill-x",Math.round(a.left-r.left-nav.clientLeft)+"px");
    nav.style.setProperty("--pill-width",Math.round(a.width)+"px");
    nav.classList.add("pill-ready");
  }
  function showCurrent() {
    navs.forEach(nav=>place(nav,nav.querySelector('[aria-current="page"]')));
  }
  navs.forEach(nav=>{
    const links=[...nav.querySelectorAll("a")];
    const current=links.findIndex(a=>a.matches('[aria-current="page"]'));
    if(incoming && !reduce.matches && current>=0 && links[incoming.from]){
      place(nav,links[incoming.from]);
      requestAnimationFrame(()=>requestAnimationFrame(()=>place(nav,links[current])));
    }else place(nav,links[current]);
    links.forEach((link,i)=>link.addEventListener("click",e=>{
      if(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||reduce.matches||pending||current===i)return;
      const url=new URL(link.href,location.href);
      if(url.origin!==location.origin||link.target==="_blank")return;
      e.preventDefault();pending=true;
      navs.forEach(n=>place(n,n.querySelectorAll("a")[i]));
      try{sessionStorage.setItem(key,JSON.stringify({from:Math.max(0,current),to:url.pathname.split("/").pop()}));}catch{}
      setTimeout(()=>location.assign(url.href),290);
    }));
  });
  if(incoming&&!reduce.matches){
    const main=document.querySelector("main");
    if(main){main.style.setProperty("--enter-direction",incoming.from<([...(navs[0]?.querySelectorAll("a")||[])].findIndex(a=>a.matches('[aria-current="page"]')))?1:-1);main.classList.add("glass-page-enter");}
  }
  const showDock=()=>document.body.classList.toggle("dock-visible",window.scrollY>250);
  window.addEventListener("scroll",showDock,{passive:true});showDock();
  window.addEventListener("resize",showCurrent,{passive:true});
  window.addEventListener("pageshow",()=>{pending=false;showCurrent();});
  document.fonts?.ready.then(showCurrent);
}

function initializeRobotMotion() {
  const stage=document.querySelector(".premium-robot");if(!stage)return;
  const scene=stage.querySelector(".robot-scene"),art=stage.querySelector("#robot-art");
  const canvas=stage.querySelector("#robot-motion"),ctx=canvas.getContext("2d",{willReadFrequently:true});
  const hero=stage.closest(".premium-hero"),status=document.getElementById("typing-status-text");
  const replay=document.getElementById("replay-motion"),reduce=matchMedia("(prefers-reduced-motion: reduce)");
  if(!ctx)return;
  const W=1448,H=1086;
  canvas.width=W;canvas.height=H;
  const letters=[],schedule=[];
  const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
  const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
  // Four independently articulated digits per hand, calibrated to the exact studio robot.
  // The knuckle stays planted while the intermediate and distal phalanges rise and strike.
  const fingers=[{"kx":470,"ky":887,"tx":514,"ty":970,"poly":[[454,873],[468,873],[482,876],[494,886],[498,906],[506,922],[517,941],[525,958],[525,968],[520,975],[511,976],[503,970],[495,959],[486,940],[478,920],[467,902],[458,892],[452,881]]},{"kx":535,"ky":875,"tx":564,"ty":972,"poly":[[520,864],[535,856],[547,857],[555,870],[559,888],[565,914],[570,944],[576,959],[574,970],[566,977],[556,978],[548,972],[543,955],[538,934],[534,913],[526,889],[520,876]]},{"kx":581,"ky":864,"tx":609,"ty":970,"poly":[[569,851],[581,849],[595,854],[603,870],[608,890],[613,911],[620,941],[623,953],[622,965],[613,974],[604,973],[596,966],[591,951],[587,928],[579,906],[570,882],[567,864]]},{"kx":622,"ky":866,"tx":651,"ty":954,"poly":[[608,849],[621,849],[634,856],[643,873],[648,890],[655,910],[662,934],[662,948],[655,959],[645,962],[636,954],[632,941],[628,921],[619,904],[610,885],[607,866]]},{"kx":841,"ky":875,"tx":803,"ty":956,"poly":[[842,861],[857,865],[864,875],[859,892],[845,910],[833,930],[818,951],[809,961],[799,961],[793,953],[794,942],[803,923],[816,902],[829,879]]},{"kx":882,"ky":879,"tx":850,"ty":972,"poly":[[874,861],[890,859],[903,867],[906,878],[900,896],[889,915],[879,940],[869,963],[861,973],[850,976],[842,971],[838,959],[842,944],[850,922],[859,904],[867,883]]},{"kx":928,"ky":884,"tx":903,"ty":973,"poly":[[918,867],[933,866],[945,873],[952,884],[946,900],[935,918],[925,940],[918,962],[909,974],[899,977],[890,971],[886,961],[890,944],[899,921],[909,904],[915,883]]},{"kx":977,"ky":896,"tx":950,"ty":972,"poly":[[968,880],[984,878],[997,886],[1000,900],[993,916],[981,931],[970,950],[961,964],[952,975],[942,976],[937,969],[939,957],[949,935],[960,916],[968,900]]}];
  const eyes=[{x:655,y:214,rx:30,ry:27},{x:742,y:201,rx:31,ry:28}];
  const group=["qaz","wsx","edc","rtfgvb","yuhjnm","ik","ol","p.,’!?"];
  let ready=false,source=null,visible=true,typing=false,frame=0,startedAt=0,at=0;
  let target=null,gazeX=0,gazeY=0;
  let cells=[],rigLayers=[];
  // The silver head has a separate set of rendered yaw samples; the torso,
  // fingers and keyboard stay in place. Interpolated yaw and pitch follow the
  // desktop pointer, with easing and a reduced-motion fallback.
  const headAtlas=new Image();
  headAtlas.decoding="async";
  headAtlas.src="assets/robot-head-smooth-atlas.webp";
  const headMeta={"x": 540, "y": 0, "w": 400, "h": 450, "cols": 9, "frames": 81, "eyes": [[[117.44, 205], [201.09, 205]], [[117.98, 205], [202.17, 205]], [[118.53, 205], [203.26, 205]], [[119.08, 205], [204.34, 205]], [[119.65, 205], [205.43, 205]], [[120.22, 205], [206.53, 205]], [[120.79, 205], [207.62, 205]], [[121.38, 205], [208.72, 205]], [[121.98, 205], [209.82, 205]], [[122.58, 205], [210.91, 205]], [[123.19, 205], [212.01, 205]], [[123.81, 205], [213.11, 205]], [[124.44, 205], [214.21, 205]], [[125.08, 205], [215.31, 205]], [[125.72, 205], [216.4, 205]], [[126.38, 205], [217.49, 205]], [[127.05, 205], [218.58, 205]], [[127.72, 205], [219.67, 205]], [[128.4, 205], [220.76, 205]], [[129.1, 205], [221.84, 205]], [[129.8, 205], [222.91, 205]], [[130.51, 205], [223.98, 205]], [[131.24, 205], [225.05, 205]], [[131.97, 205], [226.11, 205]], [[132.71, 205], [227.17, 205]], [[133.47, 205], [228.21, 205]], [[134.23, 205], [229.26, 205]], [[135.0, 205], [230.29, 205]], [[135.79, 205], [231.32, 205]], [[136.58, 205], [232.34, 205]], [[137.38, 205], [233.35, 205]], [[138.2, 205], [234.36, 205]], [[139.02, 205], [235.36, 205]], [[139.86, 205], [236.34, 205]], [[140.71, 205], [237.32, 205]], [[141.56, 205], [238.29, 205]], [[142.43, 205], [239.25, 205]], [[143.31, 205], [240.2, 205]], [[144.19, 205], [241.15, 205]], [[145.09, 205], [242.08, 205]], [[146.0, 205], [243.0, 205]], [[146.92, 205], [243.91, 205]], [[147.85, 205], [244.81, 205]], [[148.78, 205], [245.71, 205]], [[149.73, 205], [246.59, 205]], [[150.69, 205], [247.46, 205]], [[151.66, 205], [248.32, 205]], [[152.63, 205], [249.17, 205]], [[153.62, 205], [250.01, 205]], [[154.61, 205], [250.84, 205]], [[155.61, 205], [251.66, 205]], [[156.62, 205], [252.47, 205]], [[157.64, 205], [253.27, 205]], [[158.67, 205], [254.05, 205]], [[159.7, 205], [254.83, 205]], [[160.74, 205], [255.6, 205]], [[161.79, 205], [256.36, 205]], [[162.84, 205], [257.11, 205]], [[163.9, 205], [257.84, 205]], [[164.97, 205], [258.57, 205]], [[166.04, 205], [259.29, 205]], [[167.11, 205], [260.0, 205]], [[168.19, 205], [260.69, 205]], [[169.28, 205], [261.38, 205]], [[170.37, 205], [262.06, 205]], [[171.46, 205], [262.73, 205]], [[172.55, 205], [263.39, 205]], [[173.64, 205], [264.04, 205]], [[174.74, 205], [264.69, 205]], [[175.84, 205], [265.32, 205]], [[176.94, 205], [265.95, 205]], [[178.04, 205], [266.56, 205]], [[179.14, 205], [267.17, 205]], [[180.24, 205], [267.77, 205]], [[181.34, 205], [268.36, 205]], [[182.44, 205], [268.94, 205]], [[183.53, 205], [269.52, 205]], [[184.62, 205], [270.08, 205]], [[185.71, 205], [270.64, 205]], [[186.8, 205], [271.19, 205]], [[187.89, 205], [271.73, 205]]]};
  const headWork=document.createElement("canvas"),headPitch=document.createElement("canvas");
  headWork.width=headPitch.width=headMeta.w;
  headWork.height=headPitch.height=headMeta.h;
  const headCtx=headWork.getContext("2d",{willReadFrequently:true});
  const pitchCtx=headPitch.getContext("2d");
  let headYaw=0,headTilt=0,lastDraw=0,cycleDuration=0;
  const headReady=()=>headAtlas.complete&&headAtlas.naturalWidth>0&&headCtx&&pitchCtx;
  function moveLocalEye(x,y,dx,dy){
    const radius=24,bx=Math.round(x-radius),by=Math.round(y-radius),n=radius*2;
    if(bx<0||by<0||bx+n>headMeta.w||by+n>headMeta.h)return;
    const region=headCtx.getImageData(bx,by,n,n),original=new Uint8ClampedArray(region.data);
    for(let j=0;j<n;j++)for(let i=0;i<n;i++){
      const weight=smooth(1-Math.hypot(i-radius,j-radius)/radius);
      const sx=clamp(i-dx*weight,0,n-2),sy=clamp(j-dy*weight,0,n-2);
      const ix=Math.floor(sx),iy=Math.floor(sy),fx=sx-ix,fy=sy-iy;
      const a=(iy*n+ix)*4,b=a+4,c=a+4*n,d=c+4,p=(j*n+i)*4;
      for(let k=0;k<3;k++)region.data[p+k]=original[a+k]*(1-fx)*(1-fy)+original[b+k]*fx*(1-fy)+original[c+k]*(1-fx)*fy+original[d+k]*fx*fy;
    }
    headCtx.putImageData(region,bx,by);
  }
  function drawHead(yaw,pitch,eyeX,eyeY){
    if(!headReady())return false;
    const phase=clamp((yaw+1)*.5*(headMeta.frames-1),0,headMeta.frames-1);
    const frameIndex=Math.floor(phase),nextIndex=Math.min(headMeta.frames-1,frameIndex+1),blend=phase-frameIndex;
    const sw=headMeta.w,sh=headMeta.h,sx=(frameIndex%headMeta.cols)*sw,sy=Math.floor(frameIndex/headMeta.cols)*sh;
    headCtx.clearRect(0,0,sw,sh);
    headCtx.drawImage(headAtlas,sx,sy,sw,sh,0,0,sw,sh);
    if(blend>0){
      headCtx.save();headCtx.globalAlpha=blend;
      headCtx.drawImage(headAtlas,(nextIndex%headMeta.cols)*sw,Math.floor(nextIndex/headMeta.cols)*sh,sw,sh,0,0,sw,sh);headCtx.restore();
    }
    const eyesNow=headMeta.eyes[frameIndex].map((e,i)=>e.map((v,k)=>v*(1-blend)+headMeta.eyes[nextIndex][i][k]*blend));
    // Irises are baked into the continuous head surface rather than re-warped each frame.
    if(Math.abs(pitch)<.001){
      ctx.drawImage(headWork,headMeta.x,headMeta.y);
    }else{
      // A neck-anchored vertical transform moves the full face, not a floating
      // pupil. The edge of the composited render stays fixed to avoid a seam.
      pitchCtx.clearRect(0,0,sw,sh);
      const sourceY=y=>clamp(y-pitch*23*Math.sin(Math.PI*clamp(y/Math.min(380,sh),0,1))**2,0,sh);
      for(let y=0;y<sh;y+=2){
        const destH=Math.min(2,sh-y),top=sourceY(y),bottom=sourceY(y+destH);
        pitchCtx.drawImage(headWork,0,top,sw,Math.max(.5,bottom-top),0,y,sw,destH);
      }
      ctx.drawImage(headPitch,headMeta.x,headMeta.y);
    }
    return true;
  }

  const cleanPlate=new Image();cleanPlate.decoding="async";cleanPlate.src="assets/robot-keyboard-clean.webp";
  function prepareText(){
    hero.querySelectorAll("[data-type]").forEach(node=>{
      const walker=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);let n;const nodes=[];
      while(n=walker.nextNode())nodes.push(n);
      nodes.forEach(textNode=>{
        const fragment=document.createDocumentFragment();
        for(const token of textNode.data.split(/(\s+)/)){
          if(!token)continue;
          if(/^\s+$/.test(token)){fragment.append(token);continue;}
          const word=document.createElement("span");word.className="type-word";
          for(const ch of token){
            const letter=document.createElement("span");letter.className="type-letter";letter.textContent=ch;word.append(letter);letters.push(letter);
          }
          fragment.append(word);
        }
        textNode.replaceWith(fragment);
      });
    });
    let ts=380;
    letters.forEach((letter,i)=>{
      const v=letter.textContent.toLowerCase();
      const finger=group.findIndex(chars=>chars.includes(v));
      schedule.push({time:ts,finger:finger>=0?finger:(i%2?3:4),index:i,action:"type"});
      ts+=i<32?86:53;
      if(/[.,]/.test(v))ts+=130;
    });
    ts+=2300;
    for(let i=letters.length-1;i>=0;i--){
      schedule.push({time:ts,finger:7,index:i,action:"erase"});ts+=58;
    }
    cycleDuration=ts+520;
  }
  // A rendered clean plate preserves rigid keyboard geometry. Isolated
  // metal fingers pivot at their knuckles and foreshorten independently.
  // No background pixels are warped when a key is struck.
  function buildLayer(f){
    const xs=f.poly.map(p=>p[0]),ys=f.poly.map(p=>p[1]);
    const x=Math.min(...xs)-4,y=Math.min(...ys)-4,right=Math.max(...xs)+4,bottom=Math.max(...ys)+4;
    const w=right-x,h=bottom-y;
    function masked(image,margin){
      const layer=document.createElement("canvas");layer.width=w;layer.height=h;
      const c=layer.getContext("2d");
      c.drawImage(image,x,y,w,h,0,0,w,h);
      c.globalCompositeOperation="destination-in";
      c.beginPath();f.poly.forEach((p,i)=>i?c.lineTo(p[0]-x,p[1]-y):c.moveTo(p[0]-x,p[1]-y));c.closePath();
      c.fillStyle="#fff";c.fill();
      if(margin){
        // Use a second mask canvas to expand the silhouette without dark edge remnants.
        const mask=document.createElement("canvas");mask.width=w;mask.height=h;const m=mask.getContext("2d");
        m.beginPath();f.poly.forEach((p,i)=>i?m.lineTo(p[0]-x,p[1]-y):m.moveTo(p[0]-x,p[1]-y));m.closePath();m.fillStyle="#fff";m.strokeStyle="#fff";m.lineJoin="round";m.lineWidth=4;m.fill();m.stroke();
        c.globalCompositeOperation="source-over";c.clearRect(0,0,w,h);c.drawImage(image,x,y,w,h,0,0,w,h);c.globalCompositeOperation="destination-in";c.drawImage(mask,0,0);
      }
      return layer;
    }
    return {x,y,w,h,f,sprite:masked(art,0),plate:masked(cleanPlate,1)};
  }
  function drawFingerLayers(move){
    move.forEach((v,i)=>{if(Math.abs(v)>.3){const r=rigLayers[i];ctx.drawImage(r.plate,r.x,r.y);}});
    move.forEach((v,i)=>{
      if(Math.abs(v)<=.3)return;
      const r=rigLayers[i],q=r.f;
      const angle=(i<4?-1:1)*(-v/42)*.12;
      ctx.save();ctx.translate(q.kx,q.ky);ctx.rotate(angle);
      ctx.scale(1,1+v/166);
      ctx.drawImage(r.sprite,r.x-q.kx,r.y-q.ky);ctx.restore();
    });
  }
  function deform(cell,dx,dy){
    if(!source||Math.abs(dx)+Math.abs(dy)<.15)return;
    const {x,y,w,h,weights}=cell;
    const region=ctx.getImageData(x,y,w,h),out=region.data,src=source.data;
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const p=j*w+i,q=weights[p];if(q<.012)continue;
      const sx=clamp(x+i-dx*q,0,W-2),sy=clamp(y+j-dy*q,0,H-2);
      const ix=Math.floor(sx),iy=Math.floor(sy),fx=sx-ix,fy=sy-iy;
      const a=(iy*W+ix)*4,b=a+4,c=a+W*4,d=c+4;
      for(let channel=0;channel<3;channel++)out[p*4+channel]=src[a+channel]*(1-fx)*(1-fy)+src[b+channel]*fx*(1-fy)+src[c+channel]*(1-fx)*fy+src[d+channel]*fx*fy;
    }
    ctx.putImageData(region,x,y);
  }
  function eyeCell(e){
    const x=e.x-e.rx,y=e.y-e.ry,w=e.rx*2,h=e.ry*2,weights=new Float32Array(w*h);
    for(let j=0;j<h;j++)for(let i=0;i<w;i++)weights[j*w+i]=smooth(1-Math.hypot((i-e.rx)/e.rx,(j-e.ry)/e.ry));
    return {x,y,w,h,weights};
  }
  function finish(){
    typing=false;hero.classList.remove("is-typing");
    letters.forEach(l=>{l.classList.add("typed");l.classList.remove("current");});
    if(status)status.textContent="SYSTEM ONLINE";
    if(replay)replay.hidden=reduce.matches||!ready;
    queue();
  }
  function start(){
    if(!ready||reduce.matches||!visible){finish();return;}
    at=0;typing=true;startedAt=performance.now();
    letters.forEach(l=>l.classList.remove("typed","current"));
    hero.classList.add("is-typing");
    if(status)status.textContent="TYPING YOUR NEXT IDEA";
    if(replay)replay.hidden=true;
    queue();
  }
  function queue(){if(!frame)frame=requestAnimationFrame(draw);}
  function draw(now){
    frame=0;if(!ready||!visible||reduce.matches)return;
    const rect=hero.getBoundingClientRect(),bounds=art.getBoundingClientRect();
    stage.style.setProperty("--scroll",clamp(-rect.top/Math.max(rect.height,1),0,1).toFixed(3));
    const fittedScale=Math.min(bounds.width/W,bounds.height/H);
    const headX=bounds.left+(bounds.width-W*fittedScale)*.5+744*fittedScale;
    const headY=bounds.top+(bounds.height-H*fittedScale)+190*fittedScale;
    const rangeX=Math.max(125,Math.min(320,window.innerWidth*.24));
    const rangeY=Math.max(125,Math.min(220,window.innerHeight*.32));
    const nextYaw=target?clamp((target.x-headX)/rangeX,-1,1):0;
    const nextTilt=target?clamp((target.y-headY)/rangeY,-1,1):0;
    const dt=lastDraw?clamp(now-lastDraw,1,50):16.7;lastDraw=now;
    const ease=1-Math.exp(-dt/185),tiltEase=1-Math.exp(-dt/220);
    headYaw+=(nextYaw-headYaw)*ease;headTilt+=(nextTilt-headTilt)*tiltEase;
    const dx=target?nextYaw*6:0,dy=target?nextTilt*5:0;
    gazeX+=(dx-gazeX)*ease;gazeY+=(dy-gazeY)*ease;
    stage.style.setProperty("--look-x",(headYaw*3).toFixed(2)+"px");
    ctx.drawImage(art,0,0,W,H);
    const drawn=drawHead(headYaw,headTilt,gazeX*.62,gazeY*.64);
    if(!drawn&&(Math.abs(gazeX)+Math.abs(gazeY)>.15))eyes.forEach((e,i)=>deform(cells[i],gazeX,gazeY));
    if(typing){
      let elapsed=now-startedAt;
      if(cycleDuration>0&&elapsed>=cycleDuration){
        startedAt+=Math.floor(elapsed/cycleDuration)*cycleDuration;elapsed=now-startedAt;at=0;
        letters.forEach(l=>l.classList.remove("typed","current"));
      }
      while(at<schedule.length&&schedule[at].time<=elapsed){
        const stroke=schedule[at++];
        letters.forEach(l=>l.classList.remove("current"));
        const letter=letters[stroke.index];
        if(stroke.action==="type")letter.classList.add("typed","current");
        else{
          letter.classList.remove("typed");
          if(stroke.index>0)letters[stroke.index-1].classList.add("current");
        }
      }
      const move=new Float32Array(8);
      // Each keystroke has a distinct anticipation, downward contact, and release.
      // Neighboring fingers prepare for the next letter with a slight stagger.
      for(let i=Math.max(0,at-3);i<Math.min(schedule.length,at+3);i++){
        const stroke=schedule[i],d=elapsed-stroke.time;
        if(d< -160||d>180)continue;
        let amplitude;
        if(d< -70)amplitude=-42*smooth((d+160)/90);
        else if(d<0)amplitude=-42*(1-smooth((d+70)/70));
        else if(d<44)amplitude=8*Math.sin(Math.PI*d/44);
        else if(d<108)amplitude=-32*smooth((d-44)/64);
        else amplitude=-32*(1-smooth((d-108)/72));
        if(Math.abs(amplitude)>Math.abs(move[stroke.finger]))move[stroke.finger]=amplitude;
      }
      drawFingerLayers(move);
      if(at>0){
        const stroke=schedule[at-1],d=elapsed-stroke.time;
        if(d>=0&&d<95){
          const r=fingers[stroke.finger],pulse=1-d/95;
          const y=r.ty+11;
          ctx.save();ctx.globalCompositeOperation="screen";
          const glow=ctx.createRadialGradient(r.tx,y,1,r.tx,y,32);
          glow.addColorStop(0,"rgba(100,206,240,"+(.42*pulse)+")");glow.addColorStop(1,"rgba(100,206,240,0)");
          ctx.fillStyle=glow;ctx.fillRect(r.tx-32,y-32,64,64);ctx.restore();
        }
      }

    }
    scene.classList.add("is-rendering");
    if(typing||Math.abs(dx-gazeX)+Math.abs(dy-gazeY)>.2||Math.abs(nextYaw-headYaw)+Math.abs(nextTilt-headTilt)>.012)queue();
  }
  prepareText();
  function onReady(){
    if(ready||!art.naturalWidth||!cleanPlate.naturalWidth)return;
    try{ctx.drawImage(art,0,0,W,H);source=ctx.getImageData(0,0,W,H);cells=eyes.map(eyeCell);rigLayers=fingers.map(buildLayer);ready=true;}catch{finish();return;}
    if(!reduce.matches)start();else finish();
  }
  headAtlas.addEventListener("load",queue,{once:true});
  art.addEventListener("error",finish,{once:true});
  cleanPlate.addEventListener("error",finish,{once:true});
  if(cleanPlate.complete)onReady();else cleanPlate.addEventListener("load",onReady,{once:true});
  if(art.complete)onReady();else art.addEventListener("load",onReady,{once:true});
  replay?.addEventListener("click",start);
  window.addEventListener("pointermove",e=>{if(e.pointerType==="touch")return;target={x:e.clientX,y:e.clientY};queue();},{passive:true});
  document.addEventListener("pointerleave",()=>{target=null;queue();});
  window.addEventListener("blur",()=>{target=null;queue();});
  window.addEventListener("scroll",queue,{passive:true});
  window.addEventListener("resize",queue,{passive:true});
  reduce.addEventListener("change",()=>{if(reduce.matches){finish();scene.classList.remove("is-rendering");headYaw=0;headTilt=0;stage.style.setProperty("--scroll","0");stage.style.setProperty("--look-x","0px");}else{if(visible)start();}});
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(!visible&&typing)finish();if(visible&&!reduce.matches){start();}}).observe(hero);
}

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("open");
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navToggle.setAttribute("aria-expanded", "false");
      navLinks.classList.remove("open");
    });
  });
}

function updateHeaderScrollState() {
  document.body.classList.toggle("header-scrolled", window.scrollY > 18);

  if (scrollProgressBar) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
    scrollProgressBar.style.transform = `scaleX(${progress})`;
  }
}

if (siteHeader) {
  updateHeaderScrollState();
  window.addEventListener("scroll", updateHeaderScrollState, { passive: true });
}

function prepareMotionElements() {
  const motionSelectors = [
    ".landing-copy > *",
    ".landing-team",
    ".landing-side > *",
    ".landing-about-panel > *",
    ".page-intro-copy > *",
    ".page-intro-visual",
    ".spotlight",
    ".section-heading",
    ".service-card",
    ".feature-card",
    ".portfolio-card",
    ".blog-card",
    ".info-card",
    ".testimonial-card",
    ".value-card",
    ".strip-card",
    ".timeline",
    ".contact-form",
    ".map-card",
    ".home-impact-intro",
    ".home-impact-item",
    ".home-delivery-copy",
    ".home-delivery-list li",
    ".home-delivery-visual",
    ".page-actions",
    ".footer-newsletter",
    ".footer-wrap",
  ];

  document.querySelectorAll(motionSelectors.join(",")).forEach((element, index) => {
    if (!element.hasAttribute("data-reveal")) {
      element.setAttribute("data-reveal", "lift");
    }

    const delay = Math.min(index % 7, 6) * 55;
    element.style.setProperty("--reveal-delay", `${delay}ms`);
  });
}

prepareMotionElements();

const revealItems = document.querySelectorAll("[data-reveal]");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

requestAnimationFrame(() => {
  document.body.classList.add("motion-ready");
});

function finishReveal(item) {
  const delayValue = item.style.getPropertyValue("--reveal-delay") || "0ms";
  const delay = Number.parseFloat(delayValue) || 0;
  window.setTimeout(() => item.classList.add("reveal-complete"), 980 + delay);
}

if (prefersReducedMotion) {
  revealItems.forEach((item) => {
    item.classList.add("revealed", "reveal-complete");
  });
} else if ("IntersectionObserver" in window && revealItems.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          finishReveal(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => {
    item.classList.add("revealed");
    finishReveal(item);
  });
}

const contactForm = document.querySelector("[data-contact-form]");
const statusMessage = document.querySelector(".status-message");

if (contactForm && statusMessage) {
  const serviceChoices = {"web-hosting":"Web Hosting Packages","ai-automation":"AI Automation & Bot Integration"};
  const requestedService = new URLSearchParams(location.search).get("service");
  const serviceSelect = contactForm.querySelector("#service");
  if (serviceSelect && Object.hasOwn(serviceChoices, requestedService)) serviceSelect.value = serviceChoices[requestedService];
  const fields = contactForm.querySelector("[data-contact-fields]");
  const fallback = contactForm.querySelector("[data-contact-fallback]");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const subject = `Website Inquiry - ${formData.get("service") || "General Inquiry"}`;
    const body = [
      "Hello Technomaze Technologies,",
      "",
      "I would like to request a consultation or quotation for the project below.",
      "",
      "Client Details",
      `Name: ${formData.get("name") || ""}`,
      `Email: ${formData.get("email") || ""}`,
      `Phone: ${formData.get("phone") || ""}`,
      "",
      "Service Interest",
      `Service: ${formData.get("service") || ""}`,
      "",
      "Project Message",
      `${formData.get("message") || ""}`,
      "",
      "Preferred next step: Please contact me to discuss scope, timeline, and pricing.",
      "",
      "Sent from the Technomaze Technologies website contact form.",
    ].join("\n");

    window.location.href = buildMailtoLink(subject, body);
    statusMessage.textContent =
      `If your email app opened, please review and send the draft to ${COMPANY.displayEmail}. If it did not open, use our direct email or WhatsApp links above.`;
  });
  if (fields) fields.disabled = false;
  if (fallback) fallback.hidden = true;
}

const newsletterForm = document.querySelector("[data-newsletter-form]");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = newsletterForm.querySelector('input[name="newsletter_email"]').value.trim();
    if (!email) {
      return;
    }
    openBrochureDownload();
    const subject = "Brochure Subscription Request";
    const body = `Please add this subscriber and share the Technomaze Technologies PDF brochure.\n\nSubscriber Email: ${email}`;
    window.location.href = buildMailtoLink(subject, body);
  });
  newsletterForm.querySelectorAll("input[disabled], button[disabled]").forEach((control) => { control.disabled = false; });
}

const chatbotMarkup = `
  <button class="chatbot-toggle" type="button" aria-expanded="false" aria-controls="chatbot-panel" aria-label="Open Technomaze Assistant"><span class="bot-avatar" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none"><rect x="3" y="7" width="26" height="22" rx="9" fill="#a9d6ff"/><path d="M16 7V3" stroke="#a4f05e" stroke-width="2.5" stroke-linecap="round"/><rect x="6" y="10" width="20" height="15" rx="6" fill="#0a243d"/><circle cx="12" cy="17" r="2.5" fill="#72e2f4"/><circle cx="20" cy="17" r="2.5" fill="#72e2f4"/><path d="M14 22h4" stroke="#72e2f4" stroke-width="1.5" stroke-linecap="round"/></svg></span>Ask us</button>
  <section class="chatbot-panel" id="chatbot-panel" hidden>
    <div class="chatbot-header">
      <strong>Technomaze Assistant</strong>
      <button class="chatbot-close" type="button" aria-label="Close chatbot">×</button>
    </div>
    <div class="chatbot-messages" role="log" aria-live="polite">
      <div class="chatbot-message bot">Hello. Ask me anything about Technomaze Technologies, our services, brochure, or contact details.</div>
    </div>
    <form class="chatbot-form">
      <input type="text" name="chat_input" placeholder="Ask a question..." aria-label="Ask a question" required />
      <button class="button" type="submit">Send</button>
    </form>
  </section>
`;

const chatbot = document.createElement("div");
chatbot.className = "chatbot-widget";
chatbot.innerHTML = chatbotMarkup;
if (!document.body.classList.contains("home-page")) document.body.appendChild(chatbot);

const chatbotToggle = chatbot.querySelector(".chatbot-toggle");
const chatbotPanel = chatbot.querySelector(".chatbot-panel");
const chatbotClose = chatbot.querySelector(".chatbot-close");
const chatbotForm = chatbot.querySelector(".chatbot-form");
const chatbotMessages = chatbot.querySelector(".chatbot-messages");

function setChatbotOpen(open) {
  chatbotToggle.setAttribute("aria-expanded", String(open));
  chatbotPanel.hidden = !open;
  chatbotToggle.setAttribute("aria-label", open ? "Close Technomaze Assistant" : "Open Technomaze Assistant");
  if (open) chatbotForm.elements.chat_input.focus();
}

function addChatMessage(text, role) {
  const bubble = document.createElement("div");
  bubble.className = `chatbot-message ${role}`;
  bubble.textContent = text;
  chatbotMessages.appendChild(bubble);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function answerQuestion(question) {
  const normalized = normalizeQuestion(question);
  const directAnswer = getDirectAnswer(normalized);

  if (directAnswer) {
    return directAnswer;
  }

  const bestHit = chatbotAnswers
    .map((item) => ({
      item,
      score: item.match.reduce((score, keyword) => {
        return score + getKeywordScore(normalized, keyword);
      }, 0),
    }))
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)[0];

  return (
    bestHit?.item.answer ||
    "I do not have that exact detail in the website content yet. I can accurately help with Technomaze services, contact details, office location, brochure, portfolio, mission, vision, values, and project quotes. For anything more specific, contact Technomaze on WhatsApp at " +
      COMPANY.phoneDisplay +
      " or email " +
      COMPANY.displayEmail +
      "."
  );
}

function normalizeQuestion(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9+@.]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function keywordMatches(text, keyword) {
  const normalizedKeyword = normalizeQuestion(keyword);

  if (!normalizedKeyword) {
    return false;
  }

  if (normalizedKeyword.includes(" ")) {
    return text.includes(normalizedKeyword);
  }

  const pattern = new RegExp(`(^|\\s)${escapeRegExp(normalizedKeyword)}s?(?=\\s|$)`);
  return pattern.test(text);
}

function getKeywordScore(text, keyword) {
  if (!keywordMatches(text, keyword)) {
    return 0;
  }

  const normalizedKeyword = normalizeQuestion(keyword);
  return normalizedKeyword.includes(" ") ? normalizedKeyword.length + 8 : normalizedKeyword.length;
}

function getDirectAnswer(text) {
  if (["whatsapp bot", "ai bot", "chatbot", "bot integration", "ai automation", "workflow automation", "ai assistant"].some(word => keywordMatches(text, word))) {
    return "Technomaze Technologies offers WhatsApp bot integration, AI assistants, and business workflow automation. Contact us to discuss your requirements and a tailored quote.";
  }
  if (["hosting package", "hosting plan", "web hosting", "website hosting"].some(word => keywordMatches(text, word))) {
    return "Technomaze Technologies offers web hosting packages tailored to your website and business. Please contact us for current package features, availability and pricing.";
  }
  if (keywordMatches(text, "whatsapp")) {
    return `Technomaze Technologies WhatsApp number is ${COMPANY.phoneDisplay}. You can also use this link: ${COMPANY.whatsapp}`;
  }

  if (keywordMatches(text, "email")) {
    return `Technomaze Technologies email address is ${COMPANY.displayEmail}.`;
  }

  if (keywordMatches(text, "phone") || keywordMatches(text, "number") || keywordMatches(text, "call")) {
    return `You can contact Technomaze Technologies on ${COMPANY.phoneDisplay}.`;
  }

  if (keywordMatches(text, "address") || keywordMatches(text, "office") || keywordMatches(text, "location")) {
    return "Technomaze Technologies is located at Zimpost Building First Floor Office 112s.";
  }

  return "";
}

chatbotToggle.addEventListener("click", () => {
  setChatbotOpen(chatbotPanel.hidden);
});

chatbotClose.addEventListener("click", () => {
  setChatbotOpen(false);
  chatbotToggle.focus();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !chatbotPanel.hidden) { setChatbotOpen(false);chatbotToggle.focus(); }
  if (e.key === "Escape" && navLinks?.classList.contains("open")) { navLinks.classList.remove("open");navToggle.setAttribute("aria-expanded","false");navToggle.focus(); }
});

chatbotForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = chatbotForm.elements.chat_input;
  const question = input.value.trim();
  if (!question) {
    return;
  }
  addChatMessage(question, "user");
  addChatMessage(answerQuestion(question), "bot");
  input.value = "";
});
