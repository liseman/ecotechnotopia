const assert=require('node:assert/strict'),html=require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const src=html.split('<script>')[1].split('</script>')[0];
new Function(src);
assert(!/sandbox/i.test(html));
const {roll,opening,places,deal,contract,place,summit,raidResult,raidStart,launch,physics,pair36,resolveCall,grid,tally,forecast,baseline,rankings,replay}=new Function(src.split('// End engine')[0]+';return {roll,opening,places,deal,contract,place,summit,raidResult,raidStart,launch,physics,pair36,resolveCall,grid,tally,forecast,baseline,rankings,replay}')();
const seed=opening(0),close=(a,b)=>assert(Math.abs(a-b)<1e-8);
assert.equal(baseline.at(-1).reefYear,2031);assert.equal(baseline.at(-1).thawYear,2043);
close(grid(seed).tw,3.52);
assert.equal(place(seed,0,12),null);assert.equal(place(seed,0,0),null);
const cool=place(seed,2,7);
assert.equal(cool.cells[7],'sky');assert.equal(seed.cells[7],'coal');
close(grid(cool).tw,2.52);assert(forecast(cool)[1].temp>1.05);assert(forecast(cool)[2].temp<1.05);
close(forecast({...seed,history:{2027:{m:[0,0,0,0,.5,2],care:0,park:0}}})[1].sai,10);
for(let pos of [[0,1],[1,0],[20,21],[21,20]]){
 const s=opening(0);s.cells[pos[0]]='sun';s.cells[pos[1]]='wind';
 close(grid(s).tw,3.52+.9+.8+.9+.4)
}
// Scores on old shared challenges survive, but these fixtures check completed v5 runs.
const opp='i2x2h1a050d11b0e1607022202i181191a0403',boss=replay(opp);
assert(seed.modern&&boss.modern&&boss.end);
assert.equal(seed.code,'00x');assert.equal(tally(boss).held,21);assert.equal(tally(boss).won,4);
const v4='i22h1a050d11b0e1607022202i181191a0403',legacy=replay(v4);
assert(legacy.end&&!legacy.modern);assert.equal(tally(legacy).points,25432);
assert.equal(tally({...boss,mandate:50}).points-tally({...boss,mandate:49}).points,2400);
assert.equal(tally(boss).points-tally({...boss,surges:0}).points,180*boss.surges);
for(const bad of [null,42,'','x','00X','xx0z','00-1','00x0','00x0c','00x3h',opp+'0',opp+'00'])assert.equal(replay(bad),null);
const issue=(number,login,code=opp)=>({number,user:{login,type:'User'},state:'open',title:'Ecotechnotopia v5 '+code});
const leaderboard=rankings([issue(2,'Sam'),issue(3,'sAM'),issue(1,'Meg'),issue(4,'<img>'),issue(6,'Eve','ff2'),
 {...issue(5,'X'),state:'closed'},{...issue(7,'Y'),pull_request:{}},{...issue(8,'Z'),title:'Ecotechnotopia v4 '+v4},
 issue(9,'Old',v4),issue(10,'Bad',opp+'00')]);
assert.deepEqual(leaderboard.map(e=>e.name),['Meg','Sam']);
const broke={...opening(0),funds:2};
const financed=place(broke,1,7);
assert.equal(financed.loan,true);assert.equal(financed.funds,2);
assert.equal(places(financed,'atom').length,0);
assert.equal(tally({...boss,loan:true}).points,tally(boss).points-900);

// Verify the 60% veto threshold on both late summits and the 25-point cost.
assert.equal(resolveCall(seed,0),null);
for(const t of [4,8,12]){
 const pending=replay(opp.slice(0,3+t*2+t/4-1));
 assert(pending.pending);assert.equal(pending.t,t);
 assert.deepEqual(deal(pending),[]);assert.equal(place(pending,0,1),null);
 const weak={...pending,mandate:59},strong={...pending,mandate:60};
 assert.equal(resolveCall(weak,3),null);
 if(t===4){assert.equal(resolveCall(strong,3),null);continue}
 assert(summit(weak)[3][3][3]);assert(!summit(strong)[3][3][3]);
 const next=resolveCall(strong,3);
 assert.equal(next.mandate,35);assert.equal(strong.mandate,60);assert.equal(next.funds,strong.funds);
 assert.deepEqual(grid(next),grid(strong));assert.equal(next.pending,false);
 assert.equal(resolveCall({...pending,funds:2},2),null);
 assert.equal(resolveCall({...pending,cells:seed.cells},1),null)
}

// Live stepping with effects must exactly match the physics-only score replay.
const hits=new Set();let maxBalls=0;
function playRaid(s,aims,pop,payout){
 const round=raidStart(s.seed,Math.floor(s.t/4));
 let inputs='';
 for(const aim of aims){
  assert(launch(round,aim));assert.equal(launch(round,aim),false);
  let frames=0;
  while(round.balls.length){
   assert(++frames<=390,'A shot stalled');
   physics(round,round.tick+1===pop,(event,x,y)=>{assert(Number.isFinite(x+y));hits.add(event)});
   maxBalls=Math.max(maxBalls,round.balls.length);assert(round.balls.length<=9);
   for(const ball of round.balls)assert(Number.isFinite(ball.x+ball.y+ball.vx+ball.vy))
  }
  inputs+=pair36(aim)+pair36(round.exploded?pop:0)
 }
 assert.equal(launch(round,300),false);
 const next=raidResult(s,inputs,payout);
 assert(next);assert.equal(next.t,s.t);
 const record=next.raids.at(-1);
 assert.equal(record.bank,round.bank);assert.equal(record.best,round.best);assert.equal(record.points,round.bonus);
 assert.equal(record.loot,Math.min(6,Math.floor(round.bank/6)));
 assert.equal(next.funds,s.funds+(payout?0:record.loot));
 assert.equal(next.mandate,Math.min(100,s.mandate+(payout?4*record.loot:0)));
 assert.equal(raidResult(next,inputs,payout),null);
 return next
}
for(const aim of [-1,601,300.5,NaN])assert.equal(launch(raidStart(0,0),aim),false);
const demo=playRaid(seed,[300,102,456],30,0),trace=demo.code.slice(4,-1);
assert(demo.raids[0].best>=3);assert(maxBalls>=3);assert.deepEqual(replay(demo.code),demo);
assert.equal(replay(demo.code+demo.code.slice(3)),null);
for(const target of [boss,legacy,replay(opp.slice(0,11))])assert.equal(raidResult(target,trace,0),null);
for(const bad of ['','zz'+trace.slice(2),'00zz'+trace.slice(4),trace.slice(1)])assert.equal(raidResult(seed,bad,1),null);
assert.equal(raidResult(seed,trace,2),null);assert.equal(replay(seed.code+'h'+trace+'2'),null);
assert.equal(replay(seed.code+'h'+trace),null);assert.equal(replay(boss.code+'h'+trace+'0'),null);
assert.equal(raidResult(seed,pair36(300)+pair36(390)+trace.slice(4),0),null); // after the shot drains

// Test every opening, including 64 runs with one to four optional raids.
const starters=new Set(),cards=new Set(),summits=new Set();
let randomWins=0,raids=0,raidRuns=0;
for(let k=0;k<1296;k++){
 let s=opening(k);
 starters.add(contract(s).id);
 const visits=k%20===0&&k<1280?1+(k/20)%4:0;
 for(let t=0;t<16;t++){
  const chapter=Math.floor(t/4);
  if(chapter<visits&&t%4===(k/20+chapter)%4){
   const angles=[0,1,2].map(i=>Math.round(roll(k,600+t*3+i)*600));
   s=playRaid(s,angles,(47*k+t*11)%130,(k/20+chapter)%2);
   raids++
  }
  const h=deal(s);assert.equal(new Set(h).size,3);
  const legal=h.flatMap((c,p)=>places(s,c).map(i=>[p,i]));
  assert(legal.length);
  const [p,i]=legal[Math.floor(roll(k,102+t)*legal.length)];
  cards.add(h[p]);
  const prev=s;s=place(s,p,i);assert(s.funds>=2);assert.equal(prev.t,t);
  const links=grid(s).links.length-grid(prev).links.length;
  assert.equal(s.streak,links?prev.streak+1:0);
  assert.equal(s.surges,prev.surges+Number(links>=2||s.streak>=3));
  if(s.pending){
   const options=summit(s)[3].flatMap((o,i)=>o[3]?[]:[i]);assert(options.length);
   const choice=options[k%options.length];
   summits.add(s.t+'-'+choice);
   s=resolveCall(s,choice);assert(s.funds>=2)
  }
  assert(s.mandate>=0&&s.mandate<=100)
 }
 assert(s.end);assert.equal(s.raids.length,visits);assert.equal(s.code.length,38+14*visits);
 assert.deepEqual(replay(s.code),s);
 if(visits){raidRuns++;assert.equal(rankings([issue(1,'Sam',s.code)])[0].points,tally(s).points)}
 const history=forecast(s),score=tally(s,history);
 assert.equal(history.length,25);assert(Number.isFinite(score.points));if(score.held===21)randomWins++;
 assert.equal(score.raidPoints,s.raids.reduce((n,r)=>n+r.points,0));
 for(const d of history){assert(d.power>=0);assert(d.cost>=0);assert(Number.isFinite(d.species+d.lives+d.temp))}
}
assert.equal(starters.size,5);assert.equal(cards.size,9);assert.equal(summits.size,11);
assert.equal(raidRuns,64);assert.equal(raids,160);
for(const event of ['vault','wave','split','bomb','edge','rock','boss'])assert(hits.has(event));
console.log('1,296 campaigns and replays passed, including',raids,'raids. Random wins:',randomWins,'Rival score:',tally(boss).points);

// Exercise the live sequencer with a virtual Web Audio clock.
const audioSrc=src.slice(src.indexOf('function sequencer('),src.indexOf('let mixBus,volume'));
let nodes=0,starts=0,callbacks=[];
const param=()=>({setValueAtTime:verify,linearRampToValueAtTime:verify,exponentialRampToValueAtTime:verify,setTargetAtTime:verify});
function verify(...xs){assert(xs.every(Number.isFinite))}
function node(){
 nodes++;
 return Object.assign(Object.fromEntries('gain frequency Q threshold knee attack release ratio pan delayTime'.split(' ').map(k=>[k,param()])),{connect(){},start(...xs){verify(...xs);starts++},stop:verify,getFloatTimeDomainData(){}})
}
const ac=new Proxy({sampleRate:8000,currentTime:0,state:'running',createBuffer:()=>({getChannelData:()=>new Float32Array(16000)})},{get:(o,k)=>o[k]??node});
const factory=new Function('setInterval','document','$', 'let musicOn=true,volume=.6,rushUntil=0,S={};'+audioSrc+';return [makeMixer,()=>rushUntil=Infinity]');
const [makeMixer,chase]=factory(f=>callbacks.push(f),{},()=>({open:false,classList:{contains(){return false}},style:{setProperty(){}}}));
const mixer=makeMixer(ac);
function advance(seconds){const before=starts;for(let i=0;i<seconds*30;i++){ac.currentTime+=1/30;callbacks.forEach(fn=>fn())}return starts-before}
const calm=advance(24);chase();const fast=advance(24);assert(fast>calm&&calm>0);
mixer.score.set(false);assert.equal(advance(1),0);

for(const cue of ['blast','hit','alarm','win','lose','loot','dispatch','launch','deal','click'])mixer.cue(cue,1,3);
mixer.rest();console.log('Audio checks passed', {calm,fast});


// Mission rotation, deterministic interaction logs and public playthrough counts.
{
 const {catalogue,emptyData,odds,drawMissions,campaignStart,slotAt,missionSeed,
  completeMission,decodeMicro,lootFor,readRecord,aggregate,roll,deal,places,place,resolveCall,
  replay,tally,rankings,pair36}=new Function(src.split('// End engine')[0]+
  ';return {catalogue,emptyData,odds,drawMissions,campaignStart,slotAt,missionSeed,completeMission,decodeMicro,lootFor,readRecord,aggregate,roll,deal,places,place,resolveCall,replay,tally,rankings,pair36}')();
 assert.equal(catalogue.length,8);
 assert.equal(new Set(catalogue.map(g=>g.name)).size,8);
 assert.deepEqual([0,149,150,899,900,1000].map(lootFor),[0,0,1,5,6,6]);
 const local=emptyData(),publicCounts=emptyData(),neutral=odds(local,publicCounts);
 assert.equal(new Set(neutral).size,1);
 local[1]=[20,0,0,0];local[2]=[20,19,0,0];local[3]=[20,19,18,0];local[4]=[20,19,18,16];
 publicCounts[5]=[20,0,0,0];publicCounts[6]=[20,20,20,0];
 const weights=odds(local,publicCounts);
 assert(weights.every(n=>n>0&&Number.isFinite(n)));
 assert(weights[1]<weights[2]&&weights[2]<weights[3]&&weights[3]<weights[4]);
 assert(weights[5]<weights[0]&&weights[6]>weights[0]);
 function samples(w){
  const first=w.map(()=>0);
  for(let k=0;k<6000;k++){
   let j=0;
   const line=drawMissions(w,()=>roll(k,300+j++));
   assert.match(line,/^[0-7]{5}$/);assert.equal(new Set(line).size,5);
   first[+line[0]]++
  }
  const sum=w.reduce((a,b)=>a+b,0);
  first.forEach((n,i)=>assert(Math.abs(n/6000-w[i]/sum)<.025,'Biased first pick '+i));
  return first
 }
 samples(neutral);const sampled=samples(weights);assert(sampled[4]>sampled[1]*2);
 for(const line of ['','1234','12345a','12341','12348','1234x']){
  assert.equal(campaignStart(13,line),null);
  assert.equal(replay('0dv'+line),null)
 }
 // Search the clickable surface with valid, quantized UI coordinates.
 function play(s){
  const id=+s.line[slotAt(s)],g=catalogue[id],seed=missionSeed(s),live=g.init(seed);
  let payload='';
  for(let i=0;!live.done;i++){
   if(id===7){
    assert(i<160);
    const steer=Math.round(17+13*Math.sin(i*.4));
    g.run(live,steer);payload+=steer.toString(36);continue
   }
   assert(i<12,'Too many moves in '+g.name);
   const tick=30+i*60;
   const accept=(x,y)=>{
    if(!g.act(live,x,y,tick))return false;
    payload+=pair36(x)+pair36(y)+tick.toString(36).padStart(3,'0');return true
   };
   let acted=false;
   if(id===3)acted=accept([160,430,720][i%3],451);
   if(id===4)acted=accept(85+120*(live.files[i]%4),80+120*Math.floor(live.files[i]/4));
   for(let j=0;!acted&&j<1170;j++){
    const pos=(j+127*i)%1170;
    acted=accept(10+20*(pos%45),10+20*Math.floor(pos/45))
   }
   assert(acted,'No accepted move for '+g.name)
  }
  const pts=decodeMicro(g,seed,payload);
  assert(Number.isInteger(pts)&&pts>=0&&pts<=1000);assert.equal(pts,live.score);
  if(id===4)assert.equal(pts,1000);
  assert.equal(decodeMicro(g,seed,payload.slice(0,-1)),null);
  assert.equal(decodeMicro(g,seed,payload+'0000000'),null);
  if(id!==7){
   assert.equal(decodeMicro(g,seed,'zzzz'+payload.slice(4)),null);
   if(payload.length>=14)assert.equal(decodeMicro(g,seed,payload.slice(0,11)+'000'+payload.slice(14)),null)
  }
  for(const bad of ['','!',payload+'x',payload.slice(1),'z'.repeat(161)])assert.equal(completeMission(s,bad,0),null);
  assert.equal(completeMission(s,payload,2),null);
  for(const payout of [0,1]){
   const next=completeMission(s,payload,payout);
   assert(next);assert.equal(next.t,s.t);assert.equal(next.raids.at(-1).points,pts);
   assert.equal(next.funds,s.funds+(payout?0:lootFor(pts)));
   assert.equal(next.mandate,Math.min(100,s.mandate+(payout?4*lootFor(pts):0)));
   assert.equal(completeMission(next,payload,payout),null);
   assert.deepEqual(replay(next.code),next);
   assert.equal(replay(next.code.slice(0,-1)),null);
   assert.equal(replay(next.code.slice(0,-1)+'2'),null)
  }
  return completeMission(s,payload,id%2)
 }
 function run(line,howMany){
  let s=campaignStart(18,line);
  assert.equal(s.code,'0iv'+line);
  assert.equal(slotAt(s),0);
  assert.deepEqual(replay(s.code),s);
  while(!s.end){
   if(s.pending){s=resolveCall(s,0);continue}
   const n=slotAt(s);
   if(n<howMany&&n===s.raids.length)s=play(s);
   const available=places(s,deal(s)[0]);assert(available.length);
   s=place(s,0,available[0])
  }
  assert.equal(s.raids.length,howMany);
  assert.equal(tally(s).raidPoints,s.raids.reduce((sum,r)=>sum+r.points,0));
  assert.deepEqual(replay(s.code),s);return s
 }
 const full=run('12347',5),other=run('56712',5),skipped=run('12347',0);
 const entry=(number,name,s)=>({number,state:'open',user:{type:'User',login:name},
  title:'Ecotechnotopia v6 999999 pts',body:'Challenge my world: https://liseman.github.io/ecotechnotopia/#grid-'+s.code});
 const a=entry(1,'Sam',full),b=entry(2,'sAM',skipped),c=entry(3,'Jess',other);
 assert.deepEqual(readRecord(a).s,full);assert.deepEqual(readRecord(c).s,other);
 assert.equal(rankings([a])[0].points,tally(full).points);
 assert.equal(rankings([a,b,c]).length,2);
 const rejected=[{...a,state:'closed'},{...a,pull_request:{}},{...a,body:a.body+'!'},{...a,title:'invalid'},
  {...a,user:{login:'Sam',type:'Bot'}},entry(10,'Eve',campaignStart(2,'12345'))];
 for(const r of rejected)assert.equal(readRecord(r),null);
 const counts=aggregate([a,c,b,...rejected]);
 assert.deepEqual(counts[0],[0,0,0,0]);
 assert.deepEqual(counts[1],[2,1,1,0]);assert.deepEqual(counts[3],[1,0,0,0]);
 assert.deepEqual(counts[5],[1,1,1,0]);assert.deepEqual(counts[7],[2,1,1,0]);
 console.log('Mission weights, all seven microgames, full v6 replays and public samples passed')
}

// The fifth slot can also be a heist. It should be worth exactly one payout.
{
 const {campaignStart,slotAt}=new Function(src.split('// End engine')[0]+';return {campaignStart,slotAt}')();
 const dates=[new Set(),new Set(),new Set(),new Set(),new Set()];
 const challenge=src.match(/const mayorCode='([a-z0-9]+)'/)[1];
 assert.equal(tally(replay(challenge)).points,27892);
 for(let seed=0;seed<1296;seed++){
  const target=seed%5;
  let s=campaignStart(seed,'1234'.slice(0,target)+'0'+'1234'.slice(target));
  dates.forEach((d,i)=>d.add(s.dates[i]));
  while(!s.end){
   if(s.pending){s=resolveCall(s,0);continue}
   if(slotAt(s)===target&&!s.raids.length){
    const next=raidResult(s,'560056005600',seed%2);
    assert(next&&next.raids[0].points<=1000);
    assert.equal(next.raids[0].level,target);
    assert.equal(raidResult(next,'560056005600',0),null);
    s=next
   }
   if(seed<12)assert.equal(raidResult(s,'560056005600',0),null);
   s=place(s,0,places(s,deal(s)[0])[0])
  }
  assert.equal(s.raids.length,1);
  assert.deepEqual(replay(s.code),s)
 }
 assert.deepEqual(dates.map(d=>d.size),[1,3,3,3,4]);
 console.log('1,296 randomized mission schedules passed, including all five heist positions')
}

// Check 3D pointer selection with node test.cjs. Boot the shipped game unmodified in a
// browser-like VM with no hardware context. Keep CSS pixels distinct from DPR.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');

const source=src;
function boot(width,height,dpr){
 const left=41.25,top=73.5;
 const frames=[],nodes=new Map(),noop=()=>{},contexts=new Map();
 function target(t){
  const handlers={};
  return Object.assign(t,{
   addEventListener(k,f){(handlers[k]??=[]).push(f)},
   removeEventListener(k,f){handlers[k]=(handlers[k]||[]).filter(a=>a!==f)},
   dispatchEvent(e){e.currentTarget=this;this['on'+e.type]?.(e);for(const f of handlers[e.type]||[])f.call(this,e)}
  })
 }
 function create(id){
  const e=target({
   id,value:0,width,height,clientWidth:width,clientHeight:height,offsetWidth:width,offsetHeight:height,
   dataset:{},style:{setProperty:noop},classList:{add:noop,remove:noop,toggle:noop},isConnected:true,
   setAttribute:noop,focus(){doc.activeElement=e},showModal(){e.open=true},close(){e.open=false},
   querySelector:el,querySelectorAll(){return []},append:noop,appendChild:noop,
   setPointerCapture(i){e.captured=i},hasPointerCapture(i){return e.captured===i},releasePointerCapture(){delete e.captured},
   getBoundingClientRect(){return {left,top,x:left,y:top,width,height,right:left+width,bottom:top+height}},
   getContext(type){
    if(type!=='2d')return null;
    if(!contexts.has(e))contexts.set(e,new Proxy({canvas:e,measureText:()=>({width:60}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)})},
     {get:(o,k)=>o[k]??(/^create.*Gradient$/.test(String(k))?()=>({addColorStop:noop}):noop)}));
    return contexts.get(e)
   }
  });
  return e
 }
 function el(id){if(!nodes.has(id))nodes.set(id,create(id));return nodes.get(id)}
 const doc=target({getElementById:el,createElement:create,querySelectorAll:()=>[],querySelector:el,hidden:false});
 doc.body=el('body');
 let time=100;
 const env=target({console,document:doc,location:{hash:'',protocol:'file:'},navigator:{},performance:{now:()=>time},
  devicePixelRatio:dpr,innerWidth:width,innerHeight:height,matchMedia:()=>target({matches:true}),
  setTimeout:noop,clearTimeout:noop,setInterval:noop,clearInterval:noop,
  requestAnimationFrame(f){frames.push(f);return frames.length},cancelAnimationFrame:noop,
  ResizeObserver:class{observe(){} disconnect(){}},Image:class{},Path2D:class{}
 });
 env.window=env;
 const state=vm.runInNewContext(source+'\nfresh(42,null,"12347"); ({island,read:()=>S,sites:()=>legal.slice()})',env);
 function paint(){
  for(let n=0;n<6&&frames.length;n++){
   time+=50;
   for(const f of frames.splice(0))f(time)
  }
 }
 paint();
 function event(type,i,pointerType='mouse'){
  const [x,y]=state.island.point(i);
  const map=el('map');
  return {type,target:map,pointerId:1,pointerType,isPrimary:true,button:0,buttons:type==='pointerup'?0:1,clientX:left+x,clientY:top+y,
   offsetX:x,offsetY:y,preventDefault:noop,stopPropagation:noop,timeStamp:time}
 }
 function send(type,i,pointerType){
  const e=event(type,i,pointerType);
  el('map').dispatchEvent(e);env.dispatchEvent(e);time+=20;
 }
 return {...state,paint,event,send,control:id=>el(id).onclick()}
}
for(const [width,height,dpr,pointer] of [[850,530,1,'mouse'],[366,290,3,'touch']]){
 const {island,read,sites,paint,event,send,control}=boot(width,height,dpr);
 const bad=[];
 for(let i=0;i<25;i++){
  const [x,y]=island.point(i),got=island.hit(event('pointermove',i));
  if(got!==i||!(x>=0&&x<width&&y>=0&&y<height))bad.push({i,x,y,got})
 }
 assert.deepEqual(bad,[],width+'px bad picks '+JSON.stringify(bad));
 assert.equal(island.hit({clientX:-1,clientY:-1}),-1);
 for(const btn of ['tiltCam','plusCam','plusCam','homeCam','minusCam','homeCam']){
  control(btn);paint();
  const [x,y]=island.point(12);assert(x>=0&&x<width&&y>height*.24&&y<height*.63,'Capital clipped with '+btn)
 }
 const a=sites()[0],b=sites().at(-1);assert.notEqual(a,b);
 const before=read().code;
 send('pointerdown',a,pointer);send('pointermove',b,pointer);send('pointerup',b,pointer);paint();
 assert.equal(read().code,before,'orbit drag must never build a project');
 const tap=sites().find(i=>island.hit(event('pointerup',i))===i);
 assert.notEqual(tap,undefined,'at least one visible build site after orbit');
 send('pointerdown',tap,pointer);send('pointerup',tap,pointer);paint();
 assert.equal(read().t,1,'one direct tap should build once');assert(read().cells[tap]);
 console.log(width+'×'+height+' DPR '+dpr+' · 25/25 point→hit, '+pointer+' drag suppressed, tap built at '+tap)
}
