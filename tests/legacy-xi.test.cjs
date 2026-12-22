const {boot}=require('./runtime.cjs'),assert=require('node:assert/strict')
const db=new Map(),run=boot(db)
run(`(()=>{
 FC.enter(78)
 const z=s.fc
 FC.kick();Eleven.finish(z.live);FC.settle()
 const ids=LegacyXI.groups.map((_,g)=>FC.current().ids.find(id=>Roster.out[id].g===g))
 for(const id of ids){
  const p=z.people[id]
  Object.assign(p,{major:250,clean:30,tackles:150,interceptions:150,assists:50,goals:100,motm:25})
  const g=Roster.out[id].g,k=LegacyXI.skill[g],v=Eleven.skill(id,z)[k]
  if(LegacyXI.rank(g,p)!==3||v>99)throw Error('training')
 }
 ArenaPrints.grant(ids[0],12,{season:1,day:'2026-12-20',club:78,event:0,matches:1,goals:0})
 z.clubs[78].wins=25;z.bank.length=14;delete z.legacyClubs
 checkBackup(snapshot());save()
})()`)
const a=boot(db)
assert(a(`(()=>{
 const z=s.fc
 FC.track(z);FC.track(z)
 if(!z.bank.slice(14).every(n=>n===1)||!s.journeys[204])throw Error('migration')
 if(ArenaPrints.top(FC.current().ids[0]).k!==12)throw Error('priority')
 for(const id of FC.current().ids){
  const g=Roster.out[id].g
  if(z.people[id]?.major>=250&&!ArenaPrints.book(id)[20+g])throw Error('honour')
 }
 Foot.go(0);Foot.go(9);Foot.go(10);Foot.go(11);Foot.filter('art','0')
 Foot.profile(FC.current().ids[0])
 Foot.watch(Roster.ids.find(i=>!FC.own(i)));Foot.go(0)
 checkBackup(snapshot());save()
 return true
})()`))
for(let k=14;k<=18;k++){
 const b=boot(db)
 assert(b(`(()=>{
  const z=s.fc,k=${k}
  if(z.bank[k]!==1)throw Error('duplicate')
  FC.open(k);tearNow();checkBackup(snapshot())
  const ids=s.pack.cards.map(x=>x.id)
  if(new Set(ids).size!==5||!ids.every(i=>k===18?Roster.byClub[78].includes(i):Roster.out[i].g===k-14))throw Error('pool')
  collectTo(s.pack,5);s.pack=null;FC.track(z);checkBackup(snapshot());save()
  return z.bank[k]===0
 })()`))
}
assert(boot(db)('s.fc.bank.slice(14).every(n=>n===0)'))
console.log('PASS · 13.1 migration, earned titles, routes, profile, watchlist, all five pack pools and reload protection')
const season=boot(new Map())
console.log(season(`(()=>{
 const z=s.fc
 z.seed=743;FC.enter(78)
 let played=0
 const count=()=>z.bank.slice(14).join(',')
 while(z.next&&played<75){
  const prev=Object.fromEntries(Object.entries(z.people).map(([id,p])=>[id,p.xp]))
  FC.kick();Eleven.finish(z.live);FC.settle();played++
  if(!z.last.xp.every(([id,xp])=>xp===z.people[id].xp-(prev[id]||0)))throw Error('XP report')
  const first=count();FC.track(z);if(first!==count())throw Error('repeat credit')
 }
 Foot.go(8);Foot.go(9);Foot.go(10);Foot.post();checkBackup(snapshot())
 if(z.next||played<46)throw Error('season incomplete')
 return [played+' fixtures',z.wins+' wins',count(),Object.keys(s.journeys).filter(i=>+i>=193).length+' new route steps']
})()`))

