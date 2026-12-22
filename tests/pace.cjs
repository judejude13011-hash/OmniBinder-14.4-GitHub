const run=require('./runtime.cjs').boot()
console.log(run(`(()=>{
const z={club:78,clubs:{},people:{},links:{}}
let a=Array.from({length:8},(_,i)=>Eleven.auto(Roster.byClub[78],i)),b=Eleven.auto(Roster.byClub[86])
const result=[]
for(const q of a){
let t={shots:0,goals:0,xg:0,passes:0,attempts:0,cards:0},home=0,n=input||50
for(let i=0;i<n;i++){
let m=Eleven.finish(Eleven.start(q,b,z,{team:86,away:i%2},i*91347+15))
for(let k in t)for(const side of m.sides)t[k]+=side.stats[k]
home+=m.sides[0].stats.goals}
result.push([Eleven.forms[q.f],home/n,...Object.values(t).map(v=>+(v/n).toFixed(2))])}
return result})()`,+process.argv[2]||50))
