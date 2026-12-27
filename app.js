'use strict'
const C=CONFIG, $=s=>document.querySelector(s), day=86400000, utc=Date.UTC
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const fmt=(t,options)=>new Date(t).toLocaleDateString(C.general.locale,{timeZone:'UTC',...options})
const zones=new Map()
function local(zone,now){
  if(!zones.has(zone)) zones.set(zone,new Intl.DateTimeFormat('sv-SE',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}))
  const [y,m,d,h,min]=zones.get(zone).formatToParts(now).filter(x=>x.type!=='literal').map(x=>x.value)
  return {y:+y,m:m-1,d:+d,h:+h,min:+min,time:h+':'+min,date:utc(+y,m-1,+d)}
}
for(const [id,on] of Object.entries(C.modules)) $('#'+id).hidden=!on
function section(id,html){
  const el=$('#'+id)
  el.hidden=!C.modules[id]||!html
  if(!el.hidden) el.innerHTML='<h2>'+esc(C.titles[id])+'</h2>'+html
}
const row=(title,value,left='')=>'<div class="row">'+left+'<strong>'+esc(title)+'</strong><small>'+value+'</small></div>'
const meter=p=>'<meter min="0" max="1" value="'+p+'"></meter>'
const days=n=>n===0?'Today':'In '+n+(n===1?' day':' days')
let today,offset=0,timer
function eventTime(e,from){
  let t=Date.parse(e.date)
  if(!e.annual||t>=from)return t
  const date=new Date(t),m=date.getUTCMonth(),d=date.getUTCDate()
  let y=new Date(from).getUTCFullYear()
  do{t=utc(y++,m,d)}while(t<from||new Date(t).getUTCMonth()!==m)
  return t
}
function calendar(){
  const {y,m,date}=today, first=utc(y,m+offset,1), start=C.general.weekStartsOn
  const begin=first-(new Date(first).getUTCDay()+7-start)%7*day
  $('#month').textContent=fmt(first,{month:'long',year:'numeric'})
  const marks=C.events.map(e=>eventTime(e,begin))
  let html=''
  for(let i=0;i<7;i++)html+='<b>'+fmt(begin+i*day,{weekday:'short'})+'</b>'
  for(let i=0;i<42;i++){
    const t=begin+i*day
    const cls=t===date?'today':t<first||t>=utc(y,m+offset+1,1)?'other':marks.includes(t)?'mark':''
    html+='<span class="'+cls+'">'+new Date(t).getUTCDate()+'</span>'
  }
  $('#grid').innerHTML=html
}
$('#prev').onclick=()=>{offset--;calendar()}
$('#next').onclick=()=>{offset++;calendar()}
$('#month').onclick=()=>{offset=0;calendar()}
function daily(){
  const {date,y}=today
  const thu=date+(3-(new Date(date).getUTCDay()+6)%7)*day
  $('#date').textContent=fmt(date,{dateStyle:'full'})
  $('#week').textContent='Week '+(1+Math.floor((thu-utc(new Date(thu).getUTCFullYear(),0,1))/(7*day)))+'  ·  Day '+(1+(date-utc(y,0,1))/day)
  offset=0
  calendar()
  section('chapters',C.chapters.map(c=>{
    const start=Date.parse(c.start),end=Date.parse(c.end),n=(date-start)/day
    if(end<date)return ''
    return row(c.title,n<0?days(-n):'Day '+(n+1))+(end&&n>=0?meter((date-start+day)/(end-start+day)):'')
  }).join(''))
  section('events',C.events.map(e=>({...e,t:eventTime(e,date)})).filter(e=>e.t>=date)
    .sort((a,b)=>a.t-b.t).slice(0,C.maxEvents).map(e=>row(e.title,days((e.t-date)/day),'<time>'+fmt(e.t,{day:'2-digit',month:'short'})+'</time>')).join(''))
  const {images,rotation}=C.photography
  const index=rotation==='weekly'?Math.floor((date/day+3)/7):date/day
  const img=$('img')
  function show(i){
    if(!C.modules.gallery||i>=images.length){$('#gallery').hidden=true;return}
    const pic=images[(index+i)%images.length]
    img.onerror=()=>show(i+1)
    img.onload=()=>{$('#gallery').hidden=false}
    img.style.objectPosition=pic.position||'center'
    img.src=pic.file
    $('figcaption').innerHTML='<span>'+esc(pic.title||'')+'</span><span>'+esc([pic.caption,pic.location,pic.year].filter(Boolean).join(' · '))+'</span>'
  }
  show(0)
}
function tick(){
  clearTimeout(timer)
  const now=new Date(),old=today?.date
  today=local(C.general.timezone,now)
  const {y,m,date,time,h,min}=today
  if(old!==date)daily()
  $('#clock').textContent=time
  section('progress',C.progress.map(label=>{
    const size={month:1,quarter:3,year:12}[label],month=m-m%size
    const start=utc(y,month,1),end=utc(y,month+size,1)
    const p=(date+(60*h+min)*60000-start)/(end-start)
    return '<div class="row"><strong>'+esc(label)+'</strong>'+meter(p)+'<small>'+(100*p).toFixed(1)+'%</small></div>'
  }).join(''))
  if(C.modules.worldClock)section('worldClock',C.cities.map(city=>{
    const c=local(city.zone,now)
    return '<div class="row"><span class="dial" style="--h:'+(30*c.h+c.min/2)+'deg;--m:'+6*c.min+'deg"></span><strong>'+esc(city.name)+'</strong><small>'+(date===c.date?'':fmt(c.date,{weekday:'short'}))+'</small><time>'+c.time+'</time></div>'
  }).join(''))
  weather()
  timer=setTimeout(tick,60020-Date.now()%60000)
}

const paper=$('#paper'),input=$('textarea'),statusLine=$('[role=status]'),key='pinboard.notes'
$('#notes h2').textContent=C.titles.notes
function warn(){statusLine.textContent='Storage unavailable. Export a copy before closing.'}
input.value=C.initialNote||''
try{input.value=localStorage.getItem(key)??input.value}catch{warn()}
function save(){
  try{localStorage.setItem(key,input.value);statusLine.textContent=''}catch{warn()}
}
function display(){
  const scroll=input.scrollTop
  paper.innerHTML=esc(input.value).replace(/^#{1,2} (.+)$/gm,'<b>$1</b>').replace(/^- /gm,'<i>–</i>  ')
    .replace(/^---$/gm,'<hr>').replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/~~(.+?)~~/g,'<del>$1</del>')
  input.hidden=true
  paper.hidden=false
  paper.scrollTop=scroll
}
display()
paper.onclick=()=>{
  if(!getSelection().isCollapsed)return
  const scroll=paper.scrollTop
  paper.hidden=true
  input.hidden=false
  input.focus()
  input.scrollTop=scroll
}
paper.onkeydown=e=>{if(e.key==='Enter')paper.click()}
input.oninput=save
input.onblur=()=>{save();display()}
input.onkeydown=e=>{if(e.key==='Escape'&&!e.isComposing)input.blur()}
$('#save').onclick=()=>{
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([input.value],{type:'text/plain;charset=utf-8'}))
  a.download='notes-'+new Date(today.date).toISOString().slice(0,10)+'.txt'
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
$('#load').onclick=()=>$('#file').click()
$('#file').onchange=async e=>{
  const f=e.target.files[0]
  if(!f)return
  e.target.value=''
  try{
    const text=await f.text()
    if(input.value&&text!==input.value&&!confirm('Replace current notes with this file?'))return
    input.value=text
    save();display()
  }catch{statusLine.textContent='Could not read file.'}
}

const {latitude,longitude,refreshMinutes}=C.weather
const cacheKey='weather:'+latitude+','+longitude+C.general.timezone
let cache,retry=0
try{cache=JSON.parse(localStorage.getItem(cacheKey))}catch{}
async function weather(){
  if(!C.modules.weather||Date.now()<retry)return
  const interval=refreshMinutes*60000
  function render(){
    if(!cache)return
    $('#weather').hidden=false
    $('#weather').textContent=cache.text+(Date.now()-cache.at>=interval?' · Cached':'')+'  ·  Open-Meteo'
  }
  render()
  if(cache&&Date.now()-cache.at<interval){retry=cache.at+interval;return}
  retry=Date.now()+interval
  try{
    const params=new URLSearchParams({latitude,longitude,timezone:C.general.timezone,current:'temperature_2m,weather_code',daily:'temperature_2m_max,temperature_2m_min,sunrise,sunset',forecast_days:1})
    const res=await fetch('https://api.open-meteo.com/v1/forecast?'+params,{signal:AbortSignal.timeout(12000)})
    const {current:c,daily:d}=await res.json(),w=c.weather_code
    const sky=['Clear','Mostly clear','Partly cloudy','Overcast'][w]||(w<50?'Fog':w<60?'Drizzle':w<70?'Rain':w<80?'Snow':w<83?'Showers':w<90?'Snow showers':'Thunderstorms')
    const deg=v=>Math.round(v)+'°'
    cache={at:Date.now(),text:[deg(c.temperature_2m)+'C '+sky,'High '+deg(d.temperature_2m_max[0]),'Low '+deg(d.temperature_2m_min[0]),'Sunrise '+d.sunrise[0].slice(-5),'Sunset '+d.sunset[0].slice(-5)].join('   ·   ')}
    render()
    localStorage.setItem(cacheKey,JSON.stringify(cache))
  }catch{/* Keep the last successful reading offline. */}
}
tick()
window.addEventListener('focus',tick)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)tick()})
window.addEventListener('online',()=>{retry=0;weather()})
