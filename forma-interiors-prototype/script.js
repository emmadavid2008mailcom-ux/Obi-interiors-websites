
// Give the sticky header a subtle glass-like transparency after scrolling.
const siteHeader = document.querySelector('.site-header');
if (siteHeader) {
  const updateHeaderOnScroll = () => {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 32);
  };
  updateHeaderOnScroll();
  window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
}

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
if (menuToggle && nav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false');
  }));
}
const year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();

// Cinematic hero: each selectable scene owns a separate looping video.
// Two video layers are alternated so the incoming clip can buffer before the dissolve.
const hero = document.querySelector('.cinematic-hero');
const sceneButtons = [...document.querySelectorAll('.scene-chip')];
const heroKicker = document.getElementById('heroKicker');
const heroTitle = document.getElementById('heroTitle');
const heroCopy = document.getElementById('heroCopy');
const heroIndex = document.getElementById('heroIndex');
const videoA = document.getElementById('heroVideoA');
const videoB = document.getElementById('heroVideoB');
const stillA=document.getElementById('heroStillA');
const stillB=document.getElementById('heroStillB');
const scenes = {
  modern:{kicker:'THE MODERN RESIDENCE',title:'A better way<br><em>to live beautifully.</em>',copy:'Explore beautifully considered spaces, where architecture, atmosphere and every finishing detail come together.',video:'https://videos.pexels.com/video-files/11630727/11630727-hd_1920_1080_25fps.mp4',poster:'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90',slides:['https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90','https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=90']},
  vintage:{kicker:'TIMELESS VINTAGE HOMES',title:'A story worth<br><em>coming home to.</em>',copy:'Classic character meets thoughtful comfort through rich textures, heritage details and enduring design.',video:'https://videos.pexels.com/video-files/4768588/4768588-hd_1920_1080_25fps.mp4',poster:'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2200&q=90',slides:['https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2200&q=90','https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=90','https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2200&q=90']},
  office:{kicker:'WORKSPACES WITH PURPOSE',title:'Make room for<br><em>great ideas.</em>',copy:'Elevated offices and work environments designed to inspire focus, collaboration and confident first impressions.',video:'https://videos.pexels.com/video-files/4435249/4435249-hd_1920_1080_25fps.mp4',poster:'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=90',slides:['https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=2200&q=90','https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=2200&q=90','https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2200&q=90']},
  mansion:{kicker:'GRAND RESIDENCES',title:'A little more<br><em>extraordinary.</em>',copy:'Discover statement interiors, generous spaces and refined details made for elevated everyday living.',video:'https://videos.pexels.com/video-files/4474259/4474259-hd_1920_1080_25fps.mp4',poster:'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90',slides:['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=90','https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=90','https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=2200&q=90']},
  hospitality:{kicker:'HOSPITALITY & LIFESTYLE',title:'Make every stay<br><em>memorable.</em>',copy:'Welcoming spaces with atmosphere, comfort and a distinct sense of place.',video:'https://videos.pexels.com/video-files/10971386/10971386-hd_1920_1080_25fps.mp4',poster:'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2200&q=90',slides:['https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=2200&q=90','https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=2200&q=90','https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=2200&q=90']}
};
let stillTimer=null,stillIndex=0,activeStill=stillA;
function showSceneStills(scene){
  if(!stillA||!stillB)return;
  if(stillTimer)window.clearInterval(stillTimer);
  const slides=scene.slides||[scene.poster];stillIndex=0;activeStill=stillA;
  stillA.src=slides[0];stillB.src=slides[1%slides.length];
  stillA.classList.add('is-visible');stillB.classList.remove('is-visible');
  stillTimer=window.setInterval(()=>{
    stillIndex=(stillIndex+1)%slides.length;
    const incoming=activeStill===stillA?stillB:stillA;
    incoming.src=slides[stillIndex];
    incoming.onload=()=>{incoming.classList.add('is-visible');activeStill.classList.remove('is-visible');activeStill=incoming;};
  },5200);
}
showSceneStills(scenes[hero?.dataset.scene||'modern']);
let activeHeroVideo=videoA;
if(videoA){videoA.addEventListener('loadeddata',()=>videoA.classList.add('video-ready'),{once:true});videoA.addEventListener('error',()=>videoA.classList.remove('video-ready'));}
// Video errors retain a visible local poster instead of leaving a blank hero.
[videoA,videoB].filter(Boolean).forEach(video=>video.addEventListener('error',()=>{video.pause();video.poster=localImageFallback;}));

let heroTransitionId=0;
let heroTransitionTimer=null;
function waitForVideoFrame(video){
  return new Promise(resolve=>{
    if(video.readyState>=2){resolve(true);return;}
    let settled=false;
    const finish=ok=>{if(settled)return;settled=true;video.removeEventListener('loadeddata',onReady);video.removeEventListener('canplay',onReady);video.removeEventListener('error',onError);resolve(ok);};
    const onReady=()=>finish(true);
    const onError=()=>finish(false);
    video.addEventListener('loadeddata',onReady,{once:true});
    video.addEventListener('canplay',onReady,{once:true});
    video.addEventListener('error',onError,{once:true});
    // A still poster remains visible if a remote clip cannot be reached.
    window.setTimeout(()=>finish(video.readyState>=2),12000);
  });
}
async function switchHeroScene(button,index){
  const sceneName=button.dataset.scene;
  const scene=scenes[sceneName];
  if(!hero||!scene||hero.dataset.scene===sceneName)return;
  const transitionId=++heroTransitionId;
  showSceneStills(scene);
  if(heroTransitionTimer)window.clearTimeout(heroTransitionTimer);
  const outgoing=activeHeroVideo;
  const incoming=outgoing===videoA?videoB:videoA;

  // Load the selected clip into the hidden layer and wait for a decoded frame.
  incoming.pause();
  incoming.classList.remove('is-active','is-leaving');
  incoming.setAttribute('poster',scene.poster);
  incoming.src=scene.video;
  incoming.load();
  const ready=await waitForVideoFrame(incoming);
  if(transitionId!==heroTransitionId)return;
  if(ready){
    try{await incoming.play();incoming.classList.add('video-ready');}catch(_){incoming.classList.remove('video-ready');}
  } else { incoming.classList.remove('video-ready'); }
  if(transitionId!==heroTransitionId){incoming.pause();return;}

  sceneButtons.forEach(item=>{const active=item===button;item.classList.toggle('active',active);item.setAttribute('aria-pressed',String(active));});
  hero.classList.remove('scene-copy-in','scene-copy-out');
  hero.classList.add('video-scene-transition','scene-copy-out');
  incoming.classList.add('is-active');
  outgoing.classList.remove('is-active');
  outgoing.classList.add('is-leaving');
  activeHeroVideo=incoming;

  // Update text in the middle of the long video dissolve.
  window.setTimeout(()=>{
    if(transitionId!==heroTransitionId)return;
    hero.dataset.scene=sceneName;
    if(heroKicker)heroKicker.textContent=scene.kicker;
    if(heroTitle)heroTitle.innerHTML=scene.title;
    if(heroCopy)heroCopy.textContent=scene.copy;
    if(heroIndex)heroIndex.textContent=String(index+1).padStart(2,'0');
    hero.classList.remove('scene-copy-out');
    hero.classList.add('scene-copy-in');
  },900);

  heroTransitionTimer=window.setTimeout(()=>{
    if(transitionId!==heroTransitionId)return;
    outgoing.pause();
    outgoing.classList.remove('is-leaving','video-ready');
    hero.classList.remove('video-scene-transition');
    window.setTimeout(()=>hero.classList.remove('scene-copy-in'),850);
  },2600);
}
sceneButtons.forEach((button,index)=>button.addEventListener('click',()=>switchHeroScene(button,index)));

// Portfolio category filters (query cards dynamically so showroom uploads join the gallery).
const filterButtons=[...document.querySelectorAll('.filter-btn')];
const projectGrid=document.querySelector('.project-grid');
let activeFilter='all';
function allProjectCards(){return [...document.querySelectorAll('.project-card')];}
function applyProjectFilter(){allProjectCards().forEach(card=>card.classList.toggle('hidden',activeFilter!=='all'&&card.dataset.category!==activeFilter));}
filterButtons.forEach(button=>button.addEventListener('click',()=>{
  filterButtons.forEach(item=>{const selected=item===button;item.classList.toggle('active',selected);item.setAttribute('aria-pressed',String(selected));});
  activeFilter=button.dataset.filter;applyProjectFilter();
}));

// Showroom management has been removed from the public portfolio page.
// Upload controls live in the private studio portal and require server-side authentication in production.

// Project image preview
const lightbox=document.getElementById('lightbox');
const lightboxImage=document.getElementById('lightboxImage');
const lightboxTitle=document.getElementById('lightboxTitle');
const lightboxDesc=document.getElementById('lightboxDesc');
let currentProject=0;
function visibleProjects(){return allProjectCards().filter(card=>!card.classList.contains('hidden'));}
function showProject(index){const cards=visibleProjects();if(!cards.length||!lightbox)return;currentProject=(index+cards.length)%cards.length;const card=cards[currentProject];lightboxImage.src=card.querySelector('img').src;lightboxImage.alt=card.querySelector('img').alt;lightboxTitle.textContent=card.dataset.title;lightboxDesc.textContent=card.dataset.desc;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function closeProject(){if(!lightbox)return;lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow='';}
document.addEventListener('click',event=>{const card=event.target.closest('.project-card');if(card)showProject(visibleProjects().indexOf(card));});
const closeBtn=document.querySelector('.lightbox-close'),prevBtn=document.querySelector('.lightbox-prev'),nextBtn=document.querySelector('.lightbox-next');
if(closeBtn)closeBtn.addEventListener('click',closeProject);if(prevBtn)prevBtn.addEventListener('click',()=>showProject(currentProject-1));if(nextBtn)nextBtn.addEventListener('click',()=>showProject(currentProject+1));
if(lightbox)lightbox.addEventListener('click',event=>{if(event.target===lightbox)closeProject();});
document.addEventListener('keydown',event=>{if(!lightbox||!lightbox.classList.contains('open'))return;if(event.key==='Escape')closeProject();if(event.key==='ArrowLeft')showProject(currentProject-1);if(event.key==='ArrowRight')showProject(currentProject+1);});

// Enquiry API: remains in safe demo mode until a real HTTPS endpoint is configured.
const enquiryForm=document.getElementById('enquiryForm');
if(enquiryForm)enquiryForm.addEventListener('submit',async event=>{
  event.preventDefault();if(!enquiryForm.reportValidity())return;
  const feedback=document.getElementById('formFeedback');
  const endpoint=window.FORMA_CONFIG?.enquiryEndpoint?.trim();
  const submit=enquiryForm.querySelector('[type=submit]');
  const payload=Object.fromEntries(new FormData(enquiryForm).entries());
  if(!endpoint){if(feedback)feedback.textContent='Demo mode: connect a secure enquiry API endpoint before collecting live submissions.';return;}
  if(!/^https:\/\//i.test(endpoint)){if(feedback)feedback.textContent='The enquiry endpoint must use HTTPS.';return;}
  try{if(submit){submit.disabled=true;submit.setAttribute('aria-busy','true');}
    const response=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload)});
    if(!response.ok)throw new Error('Request failed');
    if(feedback)feedback.textContent='Thank you. Your enquiry has been sent successfully.';enquiryForm.reset();
  }catch(error){if(feedback)feedback.textContent='We could not send your enquiry right now. Please try again later.';}
  finally{if(submit){submit.disabled=false;submit.removeAttribute('aria-busy');}}
});

// Image resilience: if a remote stock image is unavailable, show a bundled local visual.
const localImageFallback='images/image-fallback.svg';
// Capture errors at document level so both original and dynamically uploaded images are covered.
document.addEventListener('error',event=>{
  const img=event.target;
  if(img instanceof HTMLImageElement&&!img.dataset.fallbackApplied){
    img.dataset.fallbackApplied='true';img.src=localImageFallback;img.alt=img.alt||'Interior design preview';
  }
},true);

// Optional Google Analytics 4. Configure only after the real site owner enables consent.
const measurementId=window.FORMA_CONFIG?.analyticsMeasurementId?.trim();
if(measurementId&&/^G-[A-Z0-9]+$/i.test(measurementId)){
  const ga=document.createElement('script');ga.async=true;ga.src=`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;document.head.appendChild(ga);
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config',measurementId,{anonymize_ip:true});
}


// Gentle scroll reveals, respecting reduced-motion preferences.
const revealTargets=document.querySelectorAll('.intro-grid,.intro-stats,.section-heading,.service-card,.feature-panel,.project-card,.process-grid,.steps article,.contact-copy,.enquiry-form,.faq-list');
if('IntersectionObserver'in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){revealTargets.forEach(target=>target.classList.add('reveal'));const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.12});revealTargets.forEach(target=>observer.observe(target));}
