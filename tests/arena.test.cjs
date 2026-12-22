// Run with Node 20+ from the package root. Tests use in-memory storage and throwaway collections.
const {boot,key}=require('./runtime.cjs'),assert=require('node:assert/strict')
const execute=boot(new Map()),D=execute('Darts501')
let seed=501
const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)
for(const h of Object.values(D.hits))assert.equal(D.read(h.x,h.y).name,h.name)
for(const [r,n] of [[0,'Bull'],[6.36,'25'],[16,'S20'],[98,'S20'],[100,'T20'],[109,'S20'],[165,'D20'],[171,'M']])assert.equal(D.read(0,-r).name,n)
for(const [score,hit] of [[40,'T20'],[20,'S20'],[21,'S20'],[3,'D1']]){
 const out=D.scoring(80,score,D.hits[hit])
 assert.equal(out.rest,80);assert.ok(out.bust&&!out.win)
}
assert.equal(D.route(170,3).map(h=>h.name).join(' '),'T20 T20 Bull')
for(const n of [169,168,166,165,163,162,159])assert.equal(D.route(n,3),null)
for(let n=2;n<=170;n++)for(const fav of [16,20])for(let k=1;k<=3;k++){
 const l=D.route(n,k,fav)
 if(!l){assert.ok(k<3||[169,168,166,165,163,162,159].includes(n));continue}
 assert.ok(l.length<=k&&l.at(-1).dbl)
 assert.equal(l.reduce((v,h)=>v+h.value,0),n)
}
assert.equal(D.aim(501,3,1,20).name,'T19')
assert.equal(D.aim(501,3,0,20).name,'T20')
assert.equal(D.route(48,2,16).at(-1).name,'D16')
assert.equal(D.route(48,2,20).at(-1).name,'D20')
const play=(m,rng=random)=>{
 while(m.winner==null){D.step(m,rng);assert.ok(m.log.length<100)}
 return m
}
const profile=(id,tier)=>({id,tier,skills:D.ratings(id,0,0,null),fav:D.roster[id][4],tactic:0})
const won={}
for(let id of [0,2,5,795,11,45]){
 won[id]=[]
 for(let tier=0;tier<3;tier++){
  let wins=0
  for(let k=0;k<2000;k++){
   const m=play(D.create(profile(id,tier),random)),end=m.log.at(-1)
   assert.ok(D.hits[end.marks.at(-1).hit].dbl)
   assert.equal(end.left,0)
   assert.equal(m.log.filter(v=>v.side===m.winner).reduce((v,x)=>v+x.score,0),501)
   assert.equal(end.side,m.winner)
   assert.ok(m.stats[m.winner].darts>=9)
   if(!m.winner)wins++
  }
  won[id].push(wins/20)
 }
 assert.ok(won[id][0]>won[id][1]&&won[id][1]>won[id][2])
}
assert.ok(won[11][2]>won[0][2]&&won[0][0]<85)
console.log('36,000 finishing legs passed. Win percentages by tier',won)
for(const [xp,level] of [[0,1],[99,1],[100,2],[299,2],[300,3],[1000,5],[5500,11]])assert.equal(execute("Arena.mastery(input).level",xp),level)
const raw=q=>JSON.parse(q('JSON.stringify(s)'))
const db=new Map()
let a=boot(db)
const initial=a('all.length')
assert.equal(initial,8944)
assert.equal(a('set(0).filter(Darts501.isPlayer).length'),147)
assert.equal(a('set(0).filter(Darts501.isKit).length'),12)
assert.equal(a('Arena.eligible(0).length'),0)
a('Darts.select(0,false);Darts.beginMatch()')
assert.equal(a('!!Arena.read(0).active'),false)
a('Darts.claim(0);Darts.claim(1)')
assert.deepEqual(raw(a).got,{'0:1':1})
// A legacy snapshot with a partially played tournament, museum, finish, claim, route, league and pack.
a(`for(const c of set(0))if(!has(c,1))file(c,1)
 file(all[11],2);addLook(all[11],6);s.journeys[2]='2026-10-10';s.atlas.answers[12]=true
 s.claimed.push('Arena wins10');s.stars.push('11:1');openBook(0,0,1);goPage(4)
 setExhibit(0,'c11');$('wingName').value='My museum <3';renameWing();collectMastery(0)
 for(let k=0;k<3;k++)chooseCircuitCard(k,k+2)
 playFixture();s.offers[8]=5;s.cupStep=1;s.wins=28;s.cups=2;s.cleanRun=true
 s.match={cup:true,log:['A 52 vs B 49'],score:1,d:1}
 begin([493,494,495,11,30].map(id=>({c:all[id],f:3})),'World',true);reveal(2);saveNow()`)
const legacy=raw(a)
delete legacy.arena;delete legacy.savedAt
db.set(key,JSON.stringify(legacy));a=boot(db)
assert.equal(a('Arena.read(0).stage'),0)
a('playMenu();Darts.intro();Darts.select(0,false,11,0);Darts.adjust("gear",32);Darts.beginMatch();Darts.pause();Darts.single();Darts.tactic(1);Darts.prefer(20);Darts.focus();Darts.single();Darts.single();Darts.single()')
assert.equal(a('Arena.read(0).active.event'),0)
assert.equal(a('Arena.read(0).active.finish'),6)
assert.equal(a('Arena.read(0).active.gear'),32)
const shot=a('snapshot()')
for(const [k,v] of Object.entries(legacy))assert.deepEqual(raw(a)[k],v,k)
let same=boot(db)
assert.deepEqual(raw(same),raw(a))
const dest=new Map(),b=boot(dest)
b('file(all[255],1);saveNow()')
const target=dest.get(key)
b('previewText(input)',shot);assert.equal(dest.get(key),target)
b('applyBackup()')
let c=boot(dest)
const loaded=raw(c)
delete loaded.savedAt
const expected=raw(a);delete expected.savedAt
assert.deepEqual(loaded,expected)
c('reviewPrevious();applyBackup()')
assert.equal(boot(dest)('has(all[255],1)'),1)
const fail=boot(new Map()),bad=JSON.parse(shot)
bad.progress.arena.subjects[0].active.marks[0].hit='Bullseye'
for(const x of [JSON.stringify(bad),'{}','{}x','{"__proto__":{}}',shot.slice(0,-8)])assert.throws(()=>fail('checkBackup(input)',x))
const blocked=new Map([[key,target]]),blockedGame=boot(blocked)
blockedGame('reviewBackup(checkBackup(input)); localStorage.setItem=(k,v)=>{if(k===key)throw Error("full")};applyBackup()',shot)
assert.equal(blocked.get(key),target)
const stale=boot(db)
a('s.ink++;save()')
assert.equal(stale('save()'),false)
same=boot(db)
same('Darts.resume();Darts.pause();for(let i=0;i<150&&Arena.read(0).active;i++){Darts.single();checkBackup(snapshot())}Darts.results();Arena.hub();awards();memoryBook();inspectMemory(169);storefront();packSummary();checkBackup(snapshot())')
assert.equal(same('Arena.read(0).games'),1)
const tour=boot(new Map())
tour('file(all[11],1);addLook(all[11],6);file(all[32],1)')
for(let leg=0;leg<4;leg++){
 tour('Darts.select(0,false,11,0);Darts.adjust("gear",32);Darts.beginMatch()')
 const m=tour('Arena.read(0).active')
 // A fixed 9-dart path by sending the selected targets to their centre.
 m.first=m.side=0
 const rng=()=>1
 play(m,rng)
 assert.equal(m.winner,0)
 assert.equal(m.stats[0].darts,9)
 tour('Arena.finish(0,Arena.read(0).active);checkBackup(snapshot());Darts.results()')
 const settled=tour('snapshot()')
 tour('Arena.finish(0,Arena.read(0).last.match)')
 assert.deepEqual(JSON.parse(tour('snapshot()')).progress,JSON.parse(settled).progress)
}
assert.equal(tour('s.cups'),1)
assert.equal(tour('s.cleanCups'),1)
assert.equal(tour('s.wins'),4)
assert.equal(tour('s.boss'),0)
const paid=tour('s.coins')
assert.ok(paid>0)
assert.ok(tour('commemoratives().find(c=>c.world).earned&&Arena.read(0).awards[0]&&Arena.read(0).awards[5]'))
assert.equal(tour('Arena.read(0).packs'),0)
assert.equal(tour('Arena.read(1).xp'),0)
tour('Arena.data(0).packs=3') // Legacy stock remains available.
tour('Arena.openPack(0);tearNow();checkBackup(snapshot());packSummary();checkBackup(snapshot())')
assert.equal(tour('s.pack.cards.length'),3)
assert.ok(tour('s.pack.cards.some(x=>Darts501.isPlayer(all[x.id]))&&s.pack.cards.every(x=>all[x.id].b===0&&all[x.id].r<=2&&has(all[x.id],x.v))'))
assert.equal(tour('Arena.read(0).packs'),2)
tour('rip(0,true);reveal(1);checkBackup(snapshot());packSummary();checkBackup(snapshot())')
assert.equal(tour('s.coins'),paid+1)
assert.equal(tour('s.pack.cards.length'),5)
assert.equal(tour('commemoratives().every((v,i)=>v.i===i)'),true)
console.log('PASS · 501 rules, World Tour draw, mastery, trophies, card ownership and equipment, save migration and recovery, browser conflicts, reward and ordinary packs')
