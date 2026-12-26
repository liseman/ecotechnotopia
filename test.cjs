const assert=require('node:assert/strict'),src=require('node:fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
new Function(src);
const {simulate,evaluate,initial,baseline,replay,totals,perform,course,round,startStory}=new Function(src.split('// Orthographic')[0]+';return {simulate,evaluate,initial,baseline,replay,totals,perform,course,round,startStory}')();
const plan=[9,4,2,0,.9,0];
assert(!evaluate(simulate(initial)).win);
assert(evaluate(simulate(plan,[1,1])).win);
assert(!evaluate(simulate(plan,[1,2])).win);
assert(evaluate(simulate([0,11,5,0,.9,0],[1,1])).win);
assert(!evaluate(simulate([8,5,2,0,0,10])).win);
assert.equal(baseline.at(-1).reefYear,2031);assert.equal(baseline.at(-1).thawYear,2043);
for(let i=0;i<1000;i++){
 let rows=simulate([12,12,6,14,1,10].map(n=>n*Math.random()),[1+i%2,1+i%3%2]);
 assert.equal(rows.length,25);assert(Number.isFinite(evaluate(rows).points));
 for(let row of rows)for(let v of Object.values(row).flat())assert(typeof v==="boolean"||Number.isFinite(v));
}
console.log('Model checks passed');
const board=new Function(src.split('// Orthographic')[0]+src.slice(src.indexOf('const code=e=>'),src.indexOf('const home='))+';return standings')();
const run=(number,login,title='EcoRun v1 9,4,2,0,0.75,2,1,1')=>({number,user:{login,type:'User'},title,state:'open'});
const list=board([run(5,'Alice'),run(2,'Bob'),run(1,'Alice','EcoRun v1 9,4,2,0,0.75,2,1,2'),run(8,'Eve','EcoRun v1 99,4,2,0,0.75,2,1,1'),run(9,'Clare','9999999'),{...run(6,'Sam'),state:'closed'},run(12,'<img>'),{...run(7,'Pat'),pull_request:{}}]);
assert.deepEqual(list.map(d=>d.name),['Bob','Alice']);
console.log('Global score checks passed');
assert.equal(totals(replay('42acccccaa')).points,17087);
assert.equal(totals(replay('42acccccaa')).held,21);
assert.equal(replay('42a21'),null);
let campaignBoard=new Function(src.split('// Orthographic')[0]+src.slice(src.indexOf('function rankings('),src.indexOf("$('share').onclick=()=>storyOn"))+';return rankings')();
assert.deepEqual(campaignBoard([run(1,'One','NightShift v2 42acccccaa'),run(2,'Two','NightShift v2 42a')]).map(v=>v.points),[17087]);
for(let key=0;key<1296;key++){
 let lanes=Array.from({length:12},(_,j)=>course(0,j,key));
 assert.equal(perform(0,lanes.map(p=>p[0]).join(''),key).loot,12);
 assert.equal(perform(0,lanes.map(p=>p[1]).join(''),key).hits,12);
}
const half=simulate([9,4,2,0,.5,0]);
assert.equal(half[4].sai,10);
assert.equal(simulate([0,0,0,0,0,10])[4].dac,0);
assert(half[24].lives>0&&half[24].species>0);
console.log('Ecotechnotopia replay, climate, 1296 challenge seeds and ranking checks passed');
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
const factory=new Function('setInterval','document','$', 'let musicOn=true,volume=.6,driving=false,bauMode=false,storyOn=true,S={heat:0},running=false;'+audioSrc+';return [makeMixer,()=>driving=true]');
const [makeMixer,chase]=factory(f=>callbacks.push(f),{},()=>({style:{setProperty(){}}}));
const mixer=makeMixer(ac);
function advance(seconds){const before=starts;for(let i=0;i<seconds*30;i++){ac.currentTime+=1/30;callbacks.forEach(fn=>fn())}return starts-before}
const calm=advance(24);chase();const fast=advance(24);assert(fast>calm&&calm>0);
mixer.score.set(false);assert.equal(advance(1),0);
mixer.ride(1,0,1,.5,3);
for(const cue of ['blast','hit','skid','pass','alarm','win','lose','loot','dispatch','launch','deal','click'])mixer.cue(cue,1,3);
mixer.rest();assert(!src.slice(src.indexOf('function highway('),src.indexOf('let storyOn')).includes("cue(!trace"));
console.log('Audio checks passed', {calm,fast});
const {assignment,grant}=new Function(src.split('// Orthographic')[0]+';return {assignment,grant}')();
const first=new Set();
for(let seed=0;seed<1296;seed++){
 const deck=Array.from({length:8},(_,i)=>assignment(seed,i));
 assert.equal(new Set(deck).size,8);
 first.add(deck[0]);
 const trace=Array.from({length:12},(_,j)=>course(0,j,seed)[0]).join('');
 const st=startStory();assert(round(st,0,trace,seed));
 const r=replay(seed.toString(36).padStart(2,'0')+'A'+trace);
 assert.deepEqual(st.m,r.m);assert.deepEqual(totals(st),totals(r))
}
assert.equal(first.size,8);
let st=startStory();grant(st,0);assert.equal(st.m[4],.5);grant(st,3);assert.equal(st.m[3],0);
assert.equal(campaignBoard([run(3,'Boss','Ecotechnotopia v3 42ACCCCCAA')])[0].points,17087);
console.log('All eight mission rewards, shuffles and replays passed')
