const assert=require('node:assert/strict'),{boot}=require('./runtime.cjs')
const db=new Map(),run=boot(db)
const r=run(`(()=>{
 const z=s.fc
 z.seed=743;FC.enter(78)
 let goals=0,shots=0,saves=0
 for(let k=0;k<8;k++){
  z.squads[0]=Eleven.auto(FC.owned(),k,z)
  FC.kick()
  const m=z.live,instant=Eleven.finish(structuredClone(m))
  while(!m.done){
   const next=structuredClone(m);Eleven.step(next)
   for(const f of MatchFilm.sequence(m,next,k%3+1)){
    if(!f.event)continue
    if(f.event.kind==='goal'){
     if(Math.abs(f.ball[0]-50)>6||Math.abs(f.ball[1]-50)<=48)throw Error('goal geometry')
     goals++
    }
    if(f.event.kind==='save')saves++
    shots++
   }
   Object.assign(m,next)
  }
  if(JSON.stringify(m)!==JSON.stringify(instant))throw Error('mode drift')
  FC.settle();if(FC.settle())throw Error('duplicate')
 }
 while(z.next){FC.kick();Eleven.finish(z.live);FC.settle()}
 checkBackup(snapshot())
 return [goals,shots,saves,z.games,z.history[0].place,z.fcp]
})()`)
assert(r[0]>0&&r[2]>0&&r[3]>=46)
console.log('Goals, shots, saves in eight matches, season games, position, FCP',r)
run("delete s.fc.pathVersion;s.fc.fcp=9500;save()")
const second=boot(db),a=second('s.coins+s.fc.tokens')
assert.equal(boot(db)('s.coins+s.fc.tokens'),a)
assert(second('FC.milestones.length===118&&s.fc.backfill.coins>0'))
assert(second('Roster.ids.every(id=>all[id].r===[65,72,80,90].filter(n=>Roster.out[id].ovr>=n).length)'))
console.log('PASS · replay geometry, equivalent scores, full unforced season, migration, grades')
