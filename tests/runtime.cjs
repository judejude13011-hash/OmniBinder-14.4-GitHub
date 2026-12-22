const vm=require('vm'),fs=require('fs'),assert=require('assert')
process.chdir(require("path").join(__dirname,"../dist"))
const src="let els={},document={getElementById:id=>els[id]??={value:'',showModal(){this.open=true},close(){this.open=false}},hidden:false},scrollTo=()=>{};"+Array.from(fs.readFileSync('index.html','utf8').matchAll(/<script src=([^>]+)>/g),m=>fs.readFileSync(m[1],'utf8')).join('\n')
const key='omnibinder1',store=new Map()
function boot(db=store){
 const ctx=vm.createContext({structuredClone,localStorage:{getItem:k=>db.get(k)??null,setItem:(k,v)=>db.set(k,v),removeItem:k=>db.delete(k)},console,setTimeout:()=>0,clearTimeout:()=>{},location:{reload(){}},Blob,URL:{createObjectURL:b=>'blob:'}})
 vm.runInContext(src,ctx)
 return (q,p)=>{ctx.input=p;return vm.runInContext(q,ctx)}
}
if(require.main===module)console.log(boot()(process.argv[2]||'books.map(([name],i)=>i+" "+name+" ("+set(i).length+")").join(", ")'))
module.exports={boot,key,store}
