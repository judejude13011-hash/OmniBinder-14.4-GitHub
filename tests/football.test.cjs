const assert=require('node:assert/strict'),fs=require('node:fs')
const {boot,key}=require('./runtime.cjs')
const memory=new Map(),game=boot(memory)
const all=JSON.parse(game('JSON.stringify(all)'))
const F=Function('all',fs.readFileSync('five.js','utf8')+';return Five')(all)
assert.equal(all.filter(F.eligible).length,53)
assert.equal(new Set(all.filter(F.eligible).map(x=>F.profile[x.id][0])).size,53)
assert.equal(all.filter(x=>x.id<5864&&x.b===2&&!F.eligible(x)).length,8)
const ids=[96,94,95,93,92],finishes=[0,0,0,0,0]
let before
game('for(const id of [92,93,94,95,132])file(all[id],1);file(all[96],1,true);Football.lineup(0,false);Football.start()')
assert.equal(game('!!Arena.read(2).active'),false)
game('Football.scout();tearNow();collectTo(s.pack,5);checkBackup(snapshot())')
assert.equal(game('new Set(s.pack.cards.map(v=>v.id)).size===5&&s.pack.cards.every(v=>Five.eligible(all[v.id])&&all[v.id].r===0)'),true)
assert.equal(game('Arena.eligible(2).length'),4)
assert.equal(game('Football.scout();s.packs'),1)
game('place(96,1);addLook(all[96],5);Football.lineup(0,false);Football.assign(96);Football.finish(5);Football.pickSlot(2);Football.assign(92);Football.change(0,1);Football.change(1,2);Football.start()')
let active=game('Arena.read(2).active')
active.seed=947;active.first=active.owner===4?0:1
assert.equal(active.ids[0],96);assert.equal(active.ids[2],92)
assert.equal(active.finishes[0],5);assert.equal(active.style,1);assert.equal(active.lane,2)
assert.equal(active.players[0].skill[3],77.5)
assert.equal(game('Arena.validate(s)'),true)
for(let j=0;j<415;j++)F.step(active)
game('save();checkBackup(snapshot())')
let restart=boot(memory),copy=restart('Arena.read(2).active')
assert.equal(JSON.stringify(active),JSON.stringify(copy))
const finish=m=>{let n=0;while(m.winner===null){
 if(m.phase==='half')F.second(m)
 F.step(m);if(++n>4000)throw Error('Unfinished match')
}}
finish(active);finish(copy)
assert.equal(JSON.stringify(active),JSON.stringify(copy))
restart('Arena.finish(2,Arena.read(2).active);Football.result();checkBackup(snapshot());Arena.hub(2)')
const after=restart('JSON.stringify(s)')
restart('Arena.finish(2,Arena.read(2).last.match)')
assert.equal(after,restart('JSON.stringify(s)'))
assert.equal(restart('Arena.read(2).cards[96].games'),1)
assert.equal(restart('Arena.read(0).games'),0)
assert.equal(restart('Arena.read(2).games'),1)
const corrupt=JSON.parse(restart('snapshot()'))
corrupt.progress.arena.subjects[2].last.match.players[0].id=129
assert.throws(()=>restart('checkBackup(input)',JSON.stringify(corrupt)))
const career=boot(new Map())
career('for(const id of [92,93,94,95,96,132])file(all[id],1);save()')
assert.equal(career('routeState(136).ready'),false)
let many=0,penalties=0,drawn=0
const strength=[]
for(const team of [ids,[97,111,109,98,125],[118,111,102,103,116]]){
 const tiers=[]
 for(let tier=0;tier<3;tier++){
  let wins=0
  for(let k=0;k<180;k++){
   const m=F.create({ids:team,finishes,tier,cup:false,style:0,lane:0},k*9013+51)
   finish(m);wins+=+!m.winner
   assert.equal(m.clock,2*F.HALF)
   if(m.score[0]===m.score[1]){
    drawn++;assert.ok(m.kicks>=4);assert.notEqual(m.pen[0],m.pen[1])
    assert.equal(m.winner,+(m.pen[0]<m.pen[1]))
   }else assert.equal(m.winner,+(m.score[0]<m.score[1]))
   if(m.kicks)penalties++
   for(let t=0;t<2;t++)assert.equal(m.score[t],m.players.slice(t*5,t*5+5).reduce((a,v)=>a+v.stats.goals,0))
   many++
  }
  tiers.push(wins)
 }
 assert.ok(tiers[0]>tiers[1]&&tiers[1]>tiers[2],tiers.join(' '))
 strength.push(tiers)
}
assert.ok(penalties>0&&drawn===penalties)
console.log('Completed',many,'fixtures including',penalties,'shootouts. Wins per 180 by team and tier',strength)
for(let tier=0;tier<3;tier++){
 let m
 for(let seed=0;seed<400;seed++){
  m=F.create({ids,finishes,tier,cup:true,style:1,lane:0},seed*713+14)
  finish(m);if(!m.winner)break
 }
 assert.equal(m.winner,0)
 career('Arena.start(2,input);Arena.finish(2,input);Football.result();checkBackup(snapshot())',m)
}
assert.equal(career('s.cups'),1);assert.equal(career('Arena.read(2).stage'),0)
assert.equal(career('Arena.read(2).cards[96].wins'),3)
assert.equal(career('Arena.read(2).records.owls'),3)
assert.equal(career('routeState(136).ready'),true)
assert.equal(career('routeState(139).ready'),false)
assert.equal(career('trips.length'),205);assert.equal(career('trails.length'),17)
assert.equal(career('trails.slice(0,16).every(t=>trips.filter(a=>a[7]===t).length===10)'),true)
assert.equal(career('commemoratives().every((v,i)=>i===v.i)'),true)
assert.equal(career('commemoratives().length'),340)
assert.equal(career('trips.slice(80,130).every(([,,icon,ids,q,opts,a,,b],i)=>b===i&&[icon,...ids].every(id=>all[id].b===b)&&q&&opts[a]&&new Set(opts).size===3)'),true)
assert.equal(career('trips.slice(130,160).every(t=>t[5].length===3&&!!t[5][t[6]])'),true)
career('for(let i=0;i<trips.length;i++){trackRoute(i);trip(i)};journeys();masteryHome();career();memoryBook();awards();inspectMemory(237)')
before=career('Arena.read(2).xp')
career('trackRoute(136);answerTrip(136,(trips[136][6]+1)%3)')
assert.equal(career('Arena.read(2).xp'),before)
career('answerTrip(136,trips[136][6]);answerTrip(136,trips[136][6]);checkBackup(snapshot())')
assert.equal(career('Arena.read(2).xp'),before+40)
assert.equal(career('s.routePin'),null)
assert.equal(career('commemoratives()[237].earned'),true)
before=career('subjectMastery(2).level')
career('answerTrip(82,trips[82][6]);masteryPage(2);checkBackup(snapshot())')
assert.equal(career('subjectMastery(2).level'),before+3)
career('Arena.openPack(2);tearNow();packSummary();checkBackup(snapshot())')
assert.equal(career('s.pack.cards.every(x=>Five.eligible(all[x.id])&&has(all[x.id],x.v))'),true)
console.log('PASS · eligibility, kit bonuses, lineup swaps, deterministic resume, cup, repeat protection, academy, 160 routes and saved progression')

// Verify every new hunt, including the dashboard, career, gold gate and save round trip.
const db=new Map(),hunts=boot(db)
hunts("Trials.show('Binder hunts')")
assert.equal(hunts("$('routeCount').textContent"),'50 of 205 expeditions')
hunts("Trials.show('Arena champions')")
assert.equal(hunts("$('routeCount').textContent"),'10 of 205 expeditions')
hunts("for(const t of trips.slice(80,130))for(const id of t[3])file(all[id],1);rewardCentre();career()")
assert.ok(hunts("rewardData().groups.some(g=>g[1].includes('Football XI'))"))
assert.ok(hunts("rewardData().groups.some(g=>g[1].includes('quizzes'))"))
const startXP=hunts('s.xp'),wonXP=hunts('trips.slice(80,130).reduce((n,t,i)=>n+routeState(i+80).xp,0)')
assert.equal(hunts("books.every((_,b)=>routeState(80+b).ready)"),true)
hunts('for(let i=80;i<130;i++){answerTrip(i,trips[i][6]);answerTrip(i,trips[i][6])} checkBackup(snapshot())')
assert.equal(hunts('s.xp'),startXP+wonXP)
const loaded=boot(db)
assert.equal(loaded('commemoratives().slice(181,231).every(c=>c.earned)'),true)
assert.equal(loaded('books.every((_,b)=>Trials.bonus(b).routes===3)'),true)
loaded("Arena.credit(2,200);dashboard();checkBackup(snapshot())")
assert.equal(loaded('Trials.bonus(2).total'),5)
assert.ok(loaded("rewardData().groups.some(g=>g[1].includes('specialist pack'))"))
loaded('for(const c of set(2)){if(!filed(c,1))file(c,1);file(c,2)}')
assert.equal(loaded('subjectMastery(2).level'),95)
loaded('for(const c of set(2).slice(0,Math.ceil(set(2).length/4)-1))addLook(c,2)')
assert.equal(loaded('subjectMastery(2).level'),99)
loaded('addLook(set(2)[Math.ceil(set(2).length/4)-1],2)')
assert.equal(loaded('subjectMastery(2).level'),100)
loaded("file(all[11],1);Tour.enter(0);Darts.beginMatch();Football.lineup(1,false);Football.start();save();checkBackup(snapshot())")
assert.ok(boot(db)('!!Arena.read(2).active&&!!Arena.read(0).active'))
const tactical=[0,1,2].map(style=>F.create({ids,finishes,tier:0,cup:false,style,lane:0},2744))
tactical.forEach(m=>{for(let i=0;i<600;i++)F.step(m)})
const energy=tactical.map(m=>m.players[1].energy)
assert.ok(energy[1]<energy[0]&&energy[0]<energy[2])
assert.notEqual(JSON.stringify(tactical[1].events),JSON.stringify(tactical[2].events))
console.log('PASS · all 50 hunt completions, saved XP, career links, gold cap, simultaneous matches and tactics')
