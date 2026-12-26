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
// Scores on old shared challenges survive, but only completed v5 runs rank.
const opp=src.match(/const mayorCode='([a-z0-9]+)'/)[1],boss=replay(opp);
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
