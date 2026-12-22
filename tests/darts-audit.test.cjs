// Re-run without network access. Verifies references, variants, training and simulated match balance.
const fs=require('node:fs'),assert=require('node:assert/strict')
const game=require('./runtime.cjs').boot(new Map())
const D=game('Darts501'),T=game('TourEngine'),C=game('TourCards'),cards=game('all')
const images=new Set(),problems=[]
for(const c of game('set(0)')){
 const html=game('picture(all[input])',c.id)
 if(c.title==='Checkouts'){
  const route=game("notes[input][1].split(' · ')",c.id).map(n=>D.hits[n])
  assert.ok(route.at(-1).dbl&&route.reduce((sum,h)=>sum+h.value,0)===+c.n)
 }
 if(!(html.includes('<svg')||html.includes('<img')))problems.push(c.n)
 for(const m of html.matchAll(/src="([^"]+)"/g)){
  const path=m[1]
  if(!fs.existsSync(path)||fs.statSync(path).size<100)problems.push([c.n,path])
  images.add(path)
 }
}
assert.deepEqual(problems,[])
assert.equal(C.entrants.length,147)
assert.equal(new Set(C.entrants).size,147)
assert.ok(C.entrants.every(i=>D.isPlayer(cards[i])))
assert.equal(game('TourCards.entrants.filter(i=>!!media[i]).length'),98)
assert.equal(game('new Set(Object.values(dartPhotos).map(m=>m[1])).size'),88)
assert.ok(game('Object.values(dartPhotos).every(m=>m.slice(0,5).every(Boolean))'))
assert.ok(game('TourCards.places.every(id=>!!dartHistory[id])'))
assert.equal(game('TourCards.byId[43].country'),'Netherlands')
assert.ok(game('TourCards.byId[45].legend'))
assert.ok(game('TourCards.entrants.every(id=>DartArt.badge(id).length>10)'))
console.log('PASS · 202 artworks, '+images.size+' local image and flag references, 147 distinct players, 20 venue notes')
game('for(let i of TourCards.entrants)file(all[i],1)')
for(const i of C.entrants){
 assert.ok(T.development(i,1).every(x=>x===0))
 assert.ok(T.development(i,13).every(x=>x>=0&&x<=18))
 const d=D.roster[i]
 assert.ok(d.slice(0,4).every(x=>x>0&&x<=100))
 for(let k=0;k<8;k++){
  for(let f=0;f<=6;f++){
   const q=T.ratings({id:i,print:k,gear:32,finish:f,training:true,familiar:true,venue:53,event:22,development:13})
   assert.ok(q.every((v,j)=>v>=d[j]&&v<=100))
   const face=game('face(all[input[0]],1,true,input[1],false,ArenaPrints.defs()[input[2]])',[i,f,k])
   assert.ok(face.includes(game('rar[all[input].r]',i))&&face.includes(game('ArenaPrints.defs()[input].name',k)))
   if(f)assert.ok(face.includes(game('variants[input]',f)))
   assert.ok(!face.includes('undefined'))
  }
 }
}
console.log('PASS · 8,232 player, title and finish combinations, with caps and original grade')
for(let i=0;i<6;i++){
 for(let k=0;k<200;k++){
  const draws=game('DartCareer.roll(input)',i)
  assert.equal(draws.length,game('DartCareer.packs[input][0]',i))
  assert.equal(new Set(draws.map(r=>r.c.id)).size,draws.length)
  assert.ok(draws.every(r=>r.c.b===0&&r.f>=0&&r.f<=6))
  const p=draws[0]
  assert.ok(D.isPlayer(p.c))
  if(i===0)assert.ok(p.c.r<=2)
  if(i===1)assert.ok(p.c.r===2&&C.isVenue(draws[1].c.id))
  if(i>=2)assert.ok(p.f>0&&(p.c.r===3||i===4&&p.c.r===4))
  if(i===5)assert.equal(p.f,6)
 }
}
console.log('PASS · 1,200 career packs including late-game collections')

let seed=3285
const rng=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const scenarios=[[0,null],[0,0],[0,4],[0,7],[5,0],[5736,0],[11,null],[11,7],[45,7]]
for(const [id,print] of scenarios){
 const skills=T.ratings({id,print,development:print==null?1:13,finish:print==null?0:6,training:print!=null,familiar:print!=null,gear:print==null?null:32,venue:print==null?null:53,event:22})
 let p=[]
 for(const [start,n,tier] of [[85,43,0],[40,80,1],[8,48,2],[0,12,2]]){
  let v=0
  for(let j=0;j<1400;j++){
   const foe=C.ranked[start+Math.floor(rng()*n)]
   let m=D.create({id,skills,foe,tier,tactic:0,fav:D.roster[id][4],native:D.roster[id][4]},rng)
   while(m.winner===null){
    if(!m.side&&m.stats[0].left<151&&m.focus===0)m.focus=1
    D.step(m,rng)
   }
   v+=m.winner===0
  }
  p.push(Math.round(1000*v/1400)/10)
 }
 assert.ok(p[3]>0&&p[3]<80&&p[0]>p[3]);console.log(cards[id].n,print,skills,p)
}
