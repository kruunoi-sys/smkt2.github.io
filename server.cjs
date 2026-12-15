const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const pages=['index','sort','reduce','quiz','about','sources','finder','meter','craft','library','club','book']
const files=new Set([...pages.map(x=>x+'.html'),'app.js','plus.js','earth.png','style.css'])
const file=process.env.ECOKIDS_STATS||path.join(__dirname,'visit-data.json')
let stats=fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,'')):{version:1,total:0,days:{},views:{}}
const server=http.createServer((req,res)=>{
 const url=req.url.split('?')[0]
 const fail=code=>{res.writeHead(code);res.end()}
 if(url==='/eco-views'){
  res.setHeader('Cache-Control','no-store')
  res.setHeader('Content-Type','application/json')
  const date=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Bangkok'})
  if(req.method==='GET')return res.end(JSON.stringify({...stats,today:date()}))
  if(req.method!=='POST'||req.headers['content-type']!=='application/json')return fail(400)
  let body=''
  req.on('data',chunk=>{if(body.length<256)body+=chunk})
  req.on('end',()=>{
   let page
   try{page=JSON.parse(body).page}catch{return fail(400)}
   if(!pages.includes(page))return fail(400)
   const today=date(),next={...stats,total:stats.total+1,days:{...stats.days},views:{...stats.views},today}
   next.days[today]=(next.days[today]||0)+1
   next.views[page]=(next.views[page]||0)+1
   Object.keys(next.days).sort().slice(0,-7).forEach(d=>delete next.days[d])
   try{
    fs.writeFileSync(file+'.tmp',JSON.stringify(next))
    fs.renameSync(file+'.tmp',file)
    stats=next
    res.end(JSON.stringify(stats))
   }catch{fail(500)}
  })
  return
 }
 const name=url==='/'?'index.html':url.slice(1)
 if(!files.has(name))return fail(404)
 res.setHeader('Content-Type',({html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',png:'image/png'})[name.split('.').pop()])
 fs.createReadStream(path.join(__dirname,name)).on('error',()=>res.destroy()).pipe(res)
})
if(require.main===module)server.listen(Number(process.env.PORT||8080),process.env.HOST||'127.0.0.1',()=>console.log('EcoKids',server.address()))
module.exports=server

