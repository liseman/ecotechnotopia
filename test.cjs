const assert=require('node:assert/strict'),src=require('node:fs').readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
new Function(src);
const {simulate,evaluate,initial}=new Function(src.split('// Orthographic')[0]+';return {simulate,evaluate,initial}')();
const plan=[9,4,2,0,.75,2];
assert(!evaluate(simulate(initial)).win);
assert(evaluate(simulate(plan,[1,1])).win);
assert(!evaluate(simulate(plan,[1,2])).win);
assert(evaluate(simulate([0,11,5,0,.9,0],[1,1])).win);
assert(!evaluate(simulate([8,5,2,0,0,10])).win);
assert(simulate(initial).every(d=>Math.abs(d.lives)<1e-6&&Math.abs(d.species)<1e-6));
for(let i=0;i<1000;i++){
 let rows=simulate([12,12,6,14,1,10].map(n=>n*Math.random()),[1+i%2,1+i%3%2]);
 assert.equal(rows.length,25);assert(Number.isFinite(evaluate(rows).points));
 for(let row of rows)for(let v of Object.values(row).flat())assert(typeof v==="boolean"||Number.isFinite(v));
}
console.log('Model checks passed');
const board=new Function(src.split('// Orthographic')[0]+src.slice(src.indexOf('const code=e=>'),src.indexOf('const home='))+';return standings')();
const run=(number,login,title='EcoRun v1 9,4,2,0,0.75,2,1,1')=>({number,user:{login,type:'User'},title,state:'open'});
const list=board([run(5,'Alice'),run(2,'Bob'),run(1,'Alice','EcoRun v1 9,4,2,0,0.75,2,1,2'),run(8,'Eve','EcoRun v1 99,4,2,0,0.75,2,1,1'),run(9,'Clare','9999999'),{...run(6,'Sam'),state:'closed'},run(12,'<img>'),{...run(7,'Pat'),pull_request:{}}]);
assert.deepEqual(list.map(d=>[d.name,d.points]),[['Bob',9737],['Alice',9737]]);
console.log('Global score checks passed');
