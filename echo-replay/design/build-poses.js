const fs=require('fs');const {poses}=require('./mascote/poses.js');
const oficial=fs.readFileSync(__dirname+'/brand/gato-oficial.svg','utf8').replace(/<\?xml[^>]*>/,'');
for(const [k,v] of Object.entries(poses)) fs.writeFileSync(__dirname+'/mascote/'+k+'.svg',v.replace(/var\(--amarelo, (#[0-9A-F]+)\)/g,'$1'));
const cells=[['oficial (arquivo da marca)',`<div class="of">${oficial}</div>`],...Object.entries(poses).map(([k,v])=>[k,v])];
const html=`<!doctype html><html><head><style>
@font-face{font-family:Geist;src:url(../materiais/fontes/Geist-Variable.woff2)}
:root{--amarelo:#FFD500}
body{margin:0;width:1920px;height:1080px;background:#0A0A0B;font-family:Geist;color:#F4F4F2;padding:56px 80px;box-sizing:border-box}
h1{font-weight:700;font-size:44px;margin:0 0 8px}p{color:#AEAEB3;margin:0 0 32px;font-size:20px}
.g{display:grid;grid-template-columns:repeat(4,1fr);gap:24px}
.c{background:var(--amarelo);border-radius:18px;height:390px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;overflow:hidden}
.c svg{width:320px;height:320px}.of svg{height:320px;width:auto}
.c span{font-weight:600;font-size:20px;color:#0A0A0B;padding:10px 0 14px}
</style></head><body><h1>Mascote Echo — proposta de poses</h1><p>Silhueta chapada + olhos âmbar do arquivo oficial. Para aprovação, pose a pose.</p>
<div class="g">${cells.map(([k,v])=>`<div class="c">${v}<span>${k}</span></div>`).join('')}</div></body></html>`;
fs.writeFileSync(__dirname+'/poses-sheet.html',html);
