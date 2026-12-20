"use strict";
const http=require("node:http"),fs=require("node:fs"),path=require("node:path");
const {createStore}=require("./src/store");
const store=createStore(),PORT=process.env.PORT||4181;
const INDEX=path.join(__dirname,"public","index.html");
function json(res,code,obj){res.writeHead(code,{"content-type":"application/json; charset=utf-8"});res.end(JSON.stringify(obj))}
function body(req){return new Promise(r=>{let d="";req.on("data",c=>{d+=c;if(d.length>1e6)req.destroy()});
 req.on("end",()=>{try{r(JSON.parse(d||"{}"))}catch{r({})}})})}
const server=http.createServer(async(req,res)=>{
 const url=new URL(req.url,"http://localhost");
 try{
  if(url.pathname==="/"||url.pathname==="/index.html"){
   res.writeHead(200,{"content-type":"text/html; charset=utf-8"});return res.end(fs.readFileSync(INDEX))}
  if(url.pathname==="/api/health")return json(res,200,{ok:true,app:"chainlymarketplace"});
  if(url.pathname==="/api/state"&&req.method==="GET")return json(res,200,{ok:true});
  return json(res,404,{error:"not found"});
 }catch(e){return json(res,400,{error:e.message})}
});
if(require.main===module)server.listen(PORT,()=>console.log("chainlymarketplace on http://localhost:"+PORT));
module.exports={server,store};
