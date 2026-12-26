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
console.log('Night Shift replay, climate, 1296 traffic seeds and ranking checks passed');
