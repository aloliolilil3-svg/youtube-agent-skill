s=open('probe.cjs').read().split('\n')
out=s[0]+'\n'+s[1]+"""
const b=await chromium.launch();const alt=[];
await Promise.all(['geht','gesperrt','keins'].map(async art=>{const c=await b.newContext({viewport:{width:390,height:844}});const p=await c.newPage();const F=[];p.on('pageerror',e=>F.push(e.message));
await p.addInitScript(a=>{window.log=[];window.claude={use:async n=>n=='downloads'?{save:async o=>{window.log.push(['datei',o.filename,o.data.size])}}:null};
 const setz=(k,v)=>Object.defineProperty(navigator,k,{value:v,configurable:true});
 if(a=='keins'){setz('canShare',undefined);setz('share',undefined)}else{setz('canShare',d=>!!d.files);setz('share',async d=>{if(a=='gesperrt')throw new DOMException('x','NotAllowedError');window.log.push(['teilen',d.files[0].name,d.files[0].type,d.files[0].size,navigator.userActivation.isActive])})}},art);
await p.goto('http://localhost:8123/');await p.waitForSelector('.v');await p.click('#v-116-cold-spot-frank');await p.waitForTimeout(500);
const T=async i=>(await p.isVisible(i))?(await p.textContent(i)):'(versteckt)';const Z=[art,await T('#fotos')];
if(art!='keins'){await p.click('#fotos');await p.waitForFunction(()=>document.getElementById('fotos').textContent.startsWith('Jetzt'),null,{timeout:60000});Z.push(await T('#melde'));if(art=='geht')await p.screenshot({path:O+'/q1.png'});await p.click('#fotos');await p.waitForTimeout(400);Z.push(await T('#melde'))}
if(art!='geht'){await p.click('#speichern');await p.waitForFunction(()=>window.log.length,null,{timeout:60000});await p.waitForTimeout(300);Z.push(await T('#speichern'),await T('#melde'));await p.screenshot({path:O+'/q_'+art+'.png'})}
Z.push(JSON.stringify(await p.evaluate(()=>window.log)),'Breite '+await p.evaluate(()=>document.documentElement.scrollWidth),'Fehler '+F.length+' '+F.join());console.log(Z.join('\\n  '))}));
await b.close();s.close();process.exit(0)});
"""
open('probe2.cjs','w').write(out)
