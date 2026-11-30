const $ = (s, root=document) => root.querySelector(s);
const landing = $('.landing');
const invitation = $('#invitation');
const toast = $('#toast');
let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),3200)}
async function copyInvitationLink(){
  const url=window.location.href;
  if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(url);return}
  const field=document.createElement('textarea');
  field.value=url;field.setAttribute('readonly','');field.style.position='fixed';field.style.opacity='0';
  document.body.append(field);field.select();
  const copied=document.execCommand('copy');field.remove();
  if(!copied)throw new Error('Copy failed');
}
$('#shareInvitation').addEventListener('click',async()=>{
  const shareData={title:'Bharath & Anju',text:'With the blessings of our families, we invite you to celebrate with us.',url:window.location.href};
  if(navigator.share){
    try{await navigator.share(shareData);return}
    catch(error){if(error.name==='AbortError')return}
  }
  try{await copyInvitationLink();showToast('Invitation link copied')}
  catch{showToast('Could not share the link. Please copy it from your browser address bar.')}
});
// Calm falling petals on the cover.
const field=$('.petal-field');
for(let i=0;i<18;i++){const petal=document.createElement('i');petal.className='petal';petal.style.setProperty('--left',`${Math.random()*100}%`);petal.style.setProperty('--duration',`${8+Math.random()*10}s`);petal.style.setProperty('--delay',`${-Math.random()*16}s`);petal.style.setProperty('--drift',`${Math.random()*100-50}px`);field.append(petal)}
const invitationPetalField=$('.invitation-petal-field');
for(let i=0;i<14;i++){const petal=document.createElement('i');petal.style.setProperty('--left',`${Math.random()*100}%`);petal.style.setProperty('--duration',`${16+Math.random()*12}s`);petal.style.setProperty('--delay',`${-Math.random()*26}s`);petal.style.setProperty('--drift',`${Math.random()*60-30}px`);invitationPetalField.append(petal)}
const audio=$('#weddingAudio'), soundButton=$('#soundButton');
function updateSoundButton(isPlaying){
  soundButton.classList.toggle('playing',isPlaying);
  soundButton.setAttribute('aria-pressed',String(isPlaying));
  soundButton.setAttribute('aria-label',isPlaying?'Pause wedding music':'Play wedding music');
  $('.sound-state').textContent=isPlaying?'Sound on':'Sound off';
}
async function playMusic(){
  try{
    await audio.play();
    updateSoundButton(true);
  }catch{
    updateSoundButton(false);
    showToast('Music could not be played. Tap the sound button to try again.');
  }
}
let autoScrollFrame=0;
function stopAutoScroll(){
  if(!autoScrollFrame)return;
  cancelAnimationFrame(autoScrollFrame);
  autoScrollFrame=0;
  document.documentElement.classList.remove('auto-scrolling');
}
function startAutoScroll(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  stopAutoScroll();
  document.documentElement.classList.add('auto-scrolling');
  let previousTime=0;
  const step=time=>{
    if(!previousTime)previousTime=time;
    const delta=Math.min(time-previousTime,50);
    previousTime=time;
    const remaining=document.documentElement.scrollHeight-window.innerHeight-window.scrollY;
    if(remaining<=1){stopAutoScroll();return}
    window.scrollBy(0,Math.min(remaining,delta*.018));
    autoScrollFrame=requestAnimationFrame(step);
  };
  autoScrollFrame=requestAnimationFrame(step);
}
['wheel','touchstart','pointerdown','keydown'].forEach(type=>window.addEventListener(type,stopAutoScroll,{passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopAutoScroll();pauseMusicWhenAway()}});
$('#openInvitation').addEventListener('click',()=>{
  playMusic();
  const burst=$('.petal-burst');burst.innerHTML='';burst.classList.add('active');
  for(let i=0;i<38;i++){const p=document.createElement('i');const angle=(Math.PI*2*i)/38;const dist=100+Math.random()*260;p.style.setProperty('--x',`${Math.cos(angle)*dist}px`);p.style.setProperty('--y',`${Math.sin(angle)*dist}px`);p.style.animationDelay=`${Math.random()*.15}s`;burst.append(p)}
  document.body.classList.add('opening');setTimeout(()=>{landing.hidden=true;invitation.classList.add('revealed');document.body.classList.remove('opening');burst.classList.remove('active');setTimeout(startAutoScroll,650);},560);
});
soundButton.addEventListener('click',()=>{
  if(audio.paused) playMusic();
  else{audio.pause();updateSoundButton(false)}
});
audio.addEventListener('play',()=>updateSoundButton(true));
audio.addEventListener('pause',()=>updateSoundButton(false));
function pauseMusicWhenAway(){if(!audio.paused){audio.pause();updateSoundButton(false)}}
window.addEventListener('blur',pauseMusicWhenAway);
const monthNames=['January','February','March','April','May','June','July','August','September','October','November','December'];
function buildCalendar(container,marked){const year=2026,month=11,first=new Date(year,month,1).getDay(),days=new Date(year,month+1,0).getDate(),key=container.dataset.calendar;container.innerHTML=`<div class="calendar-title">December 2026</div><div class="calendar-grid">${['S','M','T','W','T','F','S'].map(d=>`<span class="day">${d}</span>`).join('')}${Array.from({length:first},()=>'<span></span>').join('')}${Array.from({length:days},(_,i)=>i+1===marked?`<a class="marked" data-calendar-event="${key}" href="#" aria-label="Add ${key==='wedding'?'wedding ceremony':'reception'} to calendar on December ${marked}, 2026">${i+1}</a>`:`<span>${i+1}</span>`).join('')}</div>`}
$$('[data-calendar]').forEach(el=>buildCalendar(el,el.dataset.calendar==='wedding'?18:22));
function dateFor(type){return type==='wedding'?new Date(2026,11,18,4,38):new Date(2026,11,22,12,0)}
function updateCountdowns(){const now=new Date();$$('[data-countdown]').forEach(el=>{let ms=dateFor(el.dataset.countdown)-now;if(ms<=0){el.textContent=ms>-86400000?'Celebrating together today!':'With love, from Bharath & Anju';return}const d=Math.floor(ms/86400000),h=Math.floor(ms%86400000/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000);el.textContent=`${d} days · ${h} hours · ${m} minutes · ${s} seconds`})}
updateCountdowns();setInterval(updateCountdowns,1000);
const events={
  wedding:{title:'Wedding Ceremony — Bharath & Anju',location:'Sunrise Convention, Arasavilli, Srikakulam',map:'https://maps.app.goo.gl/bgYaWX1FJCEPomQTA?g_st=aw',start:'20261217T230800Z',end:'20261218T000800Z',description:'Muhurtham at 4:38 AM. Early morning Saturday. Dinner from 7:00 PM.'},
  reception:{title:'Wedding Reception — Bharath & Anju',location:'Vijay Function Hall, Bypass, Ramachandrapuram',map:'https://maps.app.goo.gl/4ZYpSXMx5iFLn5Xq5?g_st=aw',start:'20261222T063000Z',end:'20261222T093000Z',description:'Lunch from 12:00 PM.'}
};
function attachCalendarLink(link,key){
  const event=events[key],calendarUrl=new URL('https://calendar.google.com/calendar/render');
  calendarUrl.searchParams.set('action','TEMPLATE');
  calendarUrl.searchParams.set('text',event.title);
  calendarUrl.searchParams.set('dates',`${event.start}/${event.end}`);
  calendarUrl.searchParams.set('stz','Asia/Kolkata');
  calendarUrl.searchParams.set('etz','Asia/Kolkata');
  calendarUrl.searchParams.set('details',`${event.description}\nDirections: ${event.map}`);
  calendarUrl.searchParams.set('location',event.location);
  link.href=calendarUrl.toString();
  link.target='_blank';
  link.rel='noopener';
}
$$('[data-calendar-link]').forEach(link=>attachCalendarLink(link,link.dataset.calendarLink));
$$('[data-calendar-event]').forEach(link=>attachCalendarLink(link,link.dataset.calendarEvent));
if('IntersectionObserver' in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  const eventObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('in-view');eventObserver.unobserve(entry.target)}}),{threshold:.12});
  $$('.event-section').forEach(section=>{section.classList.add('motion-ready');eventObserver.observe(section)});
}
function $$(s,root=document){return [...root.querySelectorAll(s)]}

