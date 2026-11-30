const $ = (s, root=document) => root.querySelector(s);
const landing = $('.landing');
const invitation = $('#invitation');
const toast = $('#toast');
let toastTimer;
function showToast(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),3200)}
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
$('#openInvitation').addEventListener('click',()=>{
  playMusic();
  const burst=$('.petal-burst');burst.innerHTML='';burst.classList.add('active');
  for(let i=0;i<38;i++){const p=document.createElement('i');const angle=(Math.PI*2*i)/38;const dist=100+Math.random()*260;p.style.setProperty('--x',`${Math.cos(angle)*dist}px`);p.style.setProperty('--y',`${Math.sin(angle)*dist}px`);p.style.animationDelay=`${Math.random()*.15}s`;burst.append(p)}
  document.body.classList.add('opening');setTimeout(()=>{landing.hidden=true;invitation.classList.add('revealed');document.body.classList.remove('opening');burst.classList.remove('active');},560);
});
soundButton.addEventListener('click',()=>{
  if(audio.paused) playMusic();
  else{audio.pause();updateSoundButton(false)}
});
audio.addEventListener('play',()=>updateSoundButton(true));
audio.addEventListener('pause',()=>updateSoundButton(false));
const monthNames=['January','February','March','April','May','June','July','August','September','October','November','December'];
function buildCalendar(container,marked){const year=2026,month=11,first=new Date(year,month,1).getDay(),days=new Date(year,month+1,0).getDate();container.innerHTML=`<div class="calendar-title">December 2026</div><div class="calendar-grid">${['S','M','T','W','T','F','S'].map(d=>`<span class="day">${d}</span>`).join('')}${Array.from({length:first},()=>'<span></span>').join('')}${Array.from({length:days},(_,i)=>`<span class="${i+1===marked?'marked':''}">${i+1}</span>`).join('')}</div>`}
$$('[data-calendar]').forEach(el=>buildCalendar(el,el.dataset.calendar==='wedding'?18:22));
function dateFor(type){return type==='wedding'?new Date(2026,11,18,4,38):new Date(2026,11,22,12,0)}
function updateCountdowns(){const now=new Date();$$('[data-countdown]').forEach(el=>{let ms=dateFor(el.dataset.countdown)-now;if(ms<=0){el.textContent=ms>-86400000?'Celebrating together today!':'With love, from Bharath & Anju';return}const d=Math.floor(ms/86400000),h=Math.floor(ms%86400000/3600000),m=Math.floor(ms%3600000/60000),s=Math.floor(ms%60000/1000);el.textContent=`${d} days · ${h} hours · ${m} minutes · ${s} seconds`})}
updateCountdowns();setInterval(updateCountdowns,1000);
function icsDate(type){return type==='wedding'?'20261218T043800':'20261222T120000'}
const events={
  wedding:{title:'Wedding Ceremony — Bharath & Anju',location:'Sunrise Convention, Arasavilli, Srikakulam',map:'https://maps.app.goo.gl/bgYaWX1FJCEPomQTA?g_st=aw',start:'20261218T043800',end:'20261218T053800',description:'Muhurtham at 4:38 AM. Dinner from 7:00 PM.'},
  reception:{title:'Wedding Reception — Bharath & Anju',location:'Vijay Function Hall, Bypass, Ramachandrapuram',map:'https://maps.app.goo.gl/4ZYpSXMx5iFLn5Xq5?g_st=aw',start:'20261222T120000',end:'20261222T150000',description:'Lunch from 12:00 PM.'}
};
$$('[data-calendar-link]').forEach(link=>{
  const key=link.dataset.calendarLink,e=events[key];
  const calendarUrl=new URL('https://calendar.google.com/calendar/r/eventedit');
  calendarUrl.searchParams.set('action','TEMPLATE');
  calendarUrl.searchParams.set('text',e.title);
  calendarUrl.searchParams.set('dates',`${e.start}/${e.end}`);
  calendarUrl.searchParams.set('stz','Asia/Kolkata');
  calendarUrl.searchParams.set('etz','Asia/Kolkata');
  calendarUrl.searchParams.set('details',`${e.description}\nDirections: ${e.map}`);
  calendarUrl.searchParams.set('location',e.location);
  link.href=calendarUrl.toString();
  link.target='_blank';
  link.rel='noopener';
});
function $$(s,root=document){return [...root.querySelectorAll(s)]}

