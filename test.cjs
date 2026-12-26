const assert=require('node:assert/strict'),html=require('node:fs').readFileSync(__dirname+'/index.html','utf8');
const src=html.split('<script>')[1].split('</script>')[0];
new Function(src);
assert(!/sandbox/i.test(html));
const {roll,opening,places,deal,contract,place,call,resolveCall,grid,tally,forecast,baseline,rankings,replay}=new Function(src.split('// End engine')[0]+';return {roll,opening,places,deal,contract,place,call,resolveCall,grid,tally,forecast,baseline,rankings,replay}')();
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
const opp=src.match(/const mayorCode='([a-z0-9]+)'/)[1],boss=replay(opp);
assert(boss.end);assert.equal(tally(boss).held,21);assert.equal(tally(boss).won,4);
assert.equal(replay(opp+'0'),null);assert.equal(replay('xx0z'),null);assert.equal(replay('00-1'),null);
const issue=(number,login,code=opp)=>({number,user:{login,type:'User'},state:'open',title:'Ecotechnotopia v4 '+code});
assert.deepEqual(rankings([issue(2,'Sam'),issue(3,'Sam'),issue(1,'Meg'),issue(4,'<img>'),issue(6,'Eve','ff2'),{...issue(5,'X'),state:'closed'},{...issue(7,'Y'),pull_request:{}}]).map(e=>e.name),['Meg','Sam']);
const broke={...opening(0),funds:2};
const financed=place(broke,1,7);
assert.equal(financed.loan,true);assert.equal(financed.funds,2);
assert.equal(places(financed,'atom').length,0);
assert.equal(tally({...boss,loan:true}).points,tally(boss).points-900);
const starters=new Set(),cards=new Set();let randomWins=0;
for(let k=0;k<1296;k++){
 let s=opening(k);
 starters.add(contract(s).id);
 for(let t=0;t<16;t++){
  const h=deal(s);assert.equal(new Set(h).size,3);
  const legal=h.flatMap((c,p)=>places(s,c).map(i=>[p,i]));
  assert(legal.length);
  const [p,i]=legal[Math.floor(roll(k,102+t)*legal.length)];
  cards.add(h[p]);
  const prev=s;s=place(s,p,i);assert(s.funds>=2);assert.equal(prev.t,t);
  if(s.pending){
   let options=call(s)[3].flatMap((o,i)=>o[3]?[]:[i]);assert(options.length);
   s=resolveCall(s,options[k%options.length]);assert(s.funds>=2)
  }
 }
 assert(s.end);assert.equal(s.code.length,37);assert.deepEqual(replay(s.code),s);
 assert.equal(forecast(s).length,25);assert(Number.isFinite(tally(s).points));if(tally(s).held===21)randomWins++;
 for(const d of forecast(s)){assert(d.power>=0);assert(d.cost>=0);assert(Number.isFinite(d.species+d.lives+d.temp))}
}
assert.equal(starters.size,5);assert.equal(cards.size,9);
console.log('1,296 campaigns and replays passed. Random wins:',randomWins,'Mayor score:',tally(boss).points);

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
const [makeMixer,chase]=factory(f=>callbacks.push(f),{},()=>({style:{setProperty(){}}}));
const mixer=makeMixer(ac);
function advance(seconds){const before=starts;for(let i=0;i<seconds*30;i++){ac.currentTime+=1/30;callbacks.forEach(fn=>fn())}return starts-before}
const calm=advance(24);chase();const fast=advance(24);assert(fast>calm&&calm>0);
mixer.score.set(false);assert.equal(advance(1),0);

for(const cue of ['blast','hit','alarm','win','lose','loot','dispatch','launch','deal','click'])mixer.cue(cue,1,3);
mixer.rest();console.log('Audio checks passed', {calm,fast});
