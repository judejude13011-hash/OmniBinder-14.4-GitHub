const assert=require('node:assert/strict')
const fs=require('fs')
const {boot,key}=require('./runtime.cjs')
const db=new Map(),g=boot(db)
function test(s){assert.ok(g(s),s)}
test('Roster.ids.length===2973 && new Set(Roster.ids).size===2973 && Roster.byClub.every(x=>x.length>=26)')
test('Roster.clubs.every(c=>all[c.ground].fc==="ground" && all[c.id].n===c.club) && Roster.out[1262].league==="Championship"')
for(const path of g('all.filter(c=>c.fc&&(c.photo||media[c.id])).map(imagePath)'))assert(fs.existsSync(path),path)
test('Roster.clubs.every(c=>imagePath(all[c.ground]))')
test('commemoratives().every((c,i)=>c.i===i)')
test('!FC.enter(0)&&FC.enter(78)&&FC.owned().length===18&&!FC.enter(78)')
test('FC.valid(FC.current()) && FC.current().bench.length===7')
g('for(let i=0;i<15;i++)Foot.go(i);Foot.profile(1262);Foot.go(1);Foot.edit(2);Foot.swap(FC.current().bench[1]);Foot.automatic();Foot.shape(7);Foot.pre();checkBackup(snapshot())')
test('FC.kick()&&!FC.kick()')
g('for(let k=0;k<84;k++)Eleven.step(s.fc.live);save();checkBackup(snapshot())')
const reload=boot(db)
assert.equal(g('JSON.stringify(Eleven.finish(JSON.parse(JSON.stringify(s.fc.live))))'),reload('JSON.stringify(Eleven.finish(JSON.parse(JSON.stringify(s.fc.live))))'))
test('Eleven.sub(s.fc.live,0,6,1)&&Eleven.sub(s.fc.live,0,10,2)')
g('s.fc.live.sides[0].q.t[1]=2;Eleven.finish(s.fc.live);FC.settle();checkBackup(snapshot())')
test('s.fc.games===1&&Object.values(s.fc.people).filter(x=>x.apps).length===13&&!FC.settle()')
test('s.fc.bank.every(x=>x===0)&&Object.values(s.fc.people).every(p=>p.mins>0)')
test('(()=>{let z=JSON.parse(snapshot());z.progress.fc.fcp=-1;try{checkBackup(JSON.stringify(z));return false}catch{return true}})()')
console.log('PASS · ownership, assets, saved team sheets, substitutions, deterministic resume, invalid backup and duplicate prevention')
const run=boot(new Map())
console.log(run(`(()=>{
 const z=s.fc
 z.seed=411;FC.enter(78)
 const test=(a,b)=>{if(!a)throw Error(b)}
 const summaries=[]
 for(let y=1;y<=6;y++){
  if(y>1)test(FC.enter(78),'next season')
  let before=z.fcp
  while(z.next){
   test(FC.kick(),'kick-off');let m=Eleven.finish(z.live)
   // Fixtures still run their entire simulation. Override the final result only
   // to force every downstream branch, including the world event, in six seasons.
   m.sides[0].stats.goals=Math.max(1,m.sides[0].stats.goals)
   m.sides[1].stats.goals=0;delete m.pens
   const id=m.sides[0].q.ids[9];m.sides[0].units[id].goals=1
   test(FC.settle(),'settle')
   if(z.games===11)test(!z.bank[0],'early pack')
   if(z.games===12)test(z.bank[0]===1,'pack')
   if(z.games%20===0)checkBackup(snapshot())
  }
  const h=z.season
  test(h.rows.every(r=>r.w+r.l+r.d===2*h.rows.length-2),'matches')
  test(new Set(z.div.flat()).size===92&&z.div.map(x=>x.length).join()==='0,20,24,24,24','pyramid')
  test(h.place===1&&h.tier===Math.max(1,5-y),'promotion')
  test(z.fcp>before&&h.won.includes(1)&&h.won.includes(2),'trophies')
  if(y===5)test(h.won.includes(5)&&z.bank[12]>0,'European treble')
  if(y===6)test(h.won.includes(9)&&h.won.includes(8),'world and super')
  summaries.push([z.yr,h.tier,h.results.length,z.fcp,h.won.join(',')])
  checkBackup(snapshot())
 }
 test(DartCareer.awarded()===0,'darts contamination')
 const id=FC.current().ids[9],grade=all[id].r
 test(ArenaPrints.book(id)[13]&&ArenaPrints.book(id)[15]&&ArenaPrints.book(id)[17],'title histories')
 test(FC.current().bench.every(i=>!ArenaPrints.top(i)),'unused substitute')
 ArenaPrints.pin(id,13)
 test(all[id].r===grade&&ArenaPrints.label(id).includes('European Champion'),'dual rarity')
 Foot.profile(id);Foot.go(7);Foot.go(8);Foot.go(9);Foot.go(10)
 const before=z.bank[0]
 FC.open(0);tearNow();checkBackup(snapshot())
 test(before-1===z.bank[0]&&s.pack.cards.length===5&&new Set(s.pack.cards.map(x=>x.id)).size===5,'pack spend')
 collectTo(s.pack,5);checkBackup(snapshot())
 const pts=z.fcp;FC.give(96);FC.enter(38)
 test(z.club===38&&z.fcp===pts&&ArenaPrints.book(id)[13],'job change')
 return {summaries,bytes:snapshot().length}
})()`))
console.log('PASS · controlled progression, awards, treble, six seasons, dual rarities, no passive medals, pack checks and job change')

