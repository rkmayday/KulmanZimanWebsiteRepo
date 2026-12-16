const {chromium}=require('playwright');const fs=require('fs');
const only=process.argv[2]?process.argv[2].split(',').map(Number):null;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1700,height:2100}});
p.on('pageerror',e=>console.log('PAGEERR',e.message));
await p.goto('http://localhost:8711/engine.html');const info=await p.evaluate(()=>setup());console.log(JSON.stringify(info.BB));
fs.mkdirSync('out',{recursive:true});const logs={};
for(let i=0;i<info.n;i++){ if(only&&!only.includes(i+1))continue;
 try{const t=Date.now();const r=await p.evaluate(i=>render(i),i);
 fs.writeFileSync(`out/${String(i+1).padStart(2,'0')}.png`,Buffer.from(r.url.split(',')[1],'base64'));logs[i+1]={name:r.name,logs:r.logs};console.log(i+1,r.name,r.logs.length,'logos',Date.now()-t,'ms');}
 catch(e){console.log('FAIL',i+1,e.message.slice(0,300));}}
const old=fs.existsSync('out/logs.json')?JSON.parse(fs.readFileSync('out/logs.json')):{};Object.assign(old,logs);fs.writeFileSync('out/logs.json',JSON.stringify(old));
await b.close()})();
