const KEY='greenhouse';
const defaults=()=>({sensors:{temp:24,soil:50,light:500,hum:60},devices:{pump:false,fan:false,heater:false,lamp:false},limits:Object.fromEntries(Object.entries(LIMITS).map(([k,v])=>[k,v[1]])),auto:true,history:[],log:[]});
let state=defaults();
try{state={...state,...JSON.parse(localStorage.getItem(KEY))}}catch(e){}
const $=id=>document.getElementById(id);
function addLog(t){state.log.unshift({time:new Date().toLocaleString('ru-RU'),text:t});state.log=state.log.slice(0,100);}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}if(window.cloudSave)window.cloudSave(state);}
function apply(){if(!state.auto)return;const n=automate(state.sensors,state.limits);for(const k in n)if(n[k]!==state.devices[k]){state.devices[k]=n[k];addLog('Авто: '+DEVICES[k][0]+(n[k]?' қосылды':' өшірілді'));}}
function record(){state.history.push({t:Date.now(),...state.sensors});state.history=state.history.slice(-60);}
function commit(){apply();record();render();save();}
function render(){
for(const k in SENSORS){$('v-'+k).textContent=state.sensors[k]+' '+SENSORS[k].unit;$('s-'+k).value=state.sensors[k];}
for(const k in DEVICES){const on=state.devices[k];$('d-'+k).className='dev'+(on?' on':'');const b=$('b-'+k);b.textContent=on?'Қосулы':'Өшірулі';b.className=on?'on':'';}
for(const k in LIMITS)$('l-'+k).value=state.limits[k];
$('auto').checked=state.auto;
$('alerts').innerHTML=warnings(state.sensors,state.limits).map(w=>'<div class="alert">⚠️ '+w+'</div>').join('');
$('charts').innerHTML=Object.entries(SENSORS).map(([k,s])=>{const h=state.history,p=h.map((r,i)=>(h.length<2?0:i*300/(h.length-1))+','+(110-(r[k]-s.min)/(s.max-s.min)*100)).join(' ');return '<div><b>'+s.name+', '+s.unit+'</b><svg viewBox="0 0 300 120" preserveAspectRatio="none"><polyline fill="none" stroke="#1f6b3a" stroke-width="2" points="'+p+'"/></svg></div>'}).join('');
const h=state.history;$('stats').textContent=h.length?'Орташа мәндер: '+Object.entries(SENSORS).map(([k,s])=>s.name+' — '+(h.reduce((a,r)=>a+r[k],0)/h.length).toFixed(1)+' '+s.unit).join('; '):'';
$('log').innerHTML=state.log.map(e=>'<li>'+e.time+' — '+e.text+'</li>').join('');
}
for(const [k,s] of Object.entries(SENSORS)){$('sensors').insertAdjacentHTML('beforeend',`<div class="row">${s.name}: <b id="v-${k}"></b><input type="range" id="s-${k}" min="${s.min}" max="${s.max}"></div>`);}
for(const k in SENSORS){$('s-'+k).oninput=e=>{state.sensors[k]=+e.target.value;$('v-'+k).textContent=e.target.value+' '+SENSORS[k].unit};$('s-'+k).onchange=()=>commit();}
for(const [k,[n,i]] of Object.entries(DEVICES)){$('devices').insertAdjacentHTML('beforeend',`<div id="d-${k}" class="dev"><div class="icon"><i class="${k}" style="font-style:normal">${i}</i></div><span>${n}</span><button id="b-${k}"></button></div>`);}
for(const k in DEVICES)$('b-'+k).onclick=()=>{state.auto=false;state.devices[k]=!state.devices[k];addLog('Қолмен: '+DEVICES[k][0]+(state.devices[k]?' қосылды':' өшірілді'));render();save();};
for(const [k,[n]] of Object.entries(LIMITS)){$('limits').insertAdjacentHTML('beforeend',`<div class="row">${n}: <input type="number" id="l-${k}"></div>`);}
for(const k in LIMITS)$('l-'+k).onchange=e=>{state.limits[k]=+e.target.value;commit();};
$('auto').onchange=e=>{state.auto=e.target.checked;addLog('Автоматты режим '+(state.auto?'қосылды':'өшірілді'));commit();};
setInterval(()=>{if(!$('sim').checked)return;for(const [k,s] of Object.entries(SENSORS)){const step=(s.max-s.min)*0.04;state.sensors[k]=Math.round(Math.min(s.max,Math.max(s.min,state.sensors[k]+(Math.random()-.5)*2*step)));}commit();},3000);
$('clear').onclick=()=>{state.history=[];state.log=[];render();save();};
window.loadCloud=d=>{state={...defaults(),...d};render();};
apply();record();render();
