import sharp from 'sharp'; import fs from 'fs'; import path from 'path';
const [,,dir,out]=process.argv;
const files=fs.readdirSync(dir).filter(f=>/\.(jpe?g|png|webp)$/i.test(f)).sort();
const W=240,H=240,C=7; const comps=[];
for(let i=0;i<files.length;i++){
 const img=await sharp(path.join(dir,files[i])).resize(W,H,{fit:'contain',background:'#000'}).toBuffer();
 const label=Buffer.from(`<svg width="60" height="24"><rect width="60" height="24" fill="#000"/><text x="4" y="18" font-size="18" fill="#ff0" font-family="Arial">${files[i].slice(0,2)}</text></svg>`);
 const x=(i%C)*W,y=Math.floor(i/C)*H; comps.push({input:img,left:x,top:y},{input:label,left:x,top:y});
}
await sharp({create:{width:W*C,height:H*Math.ceil(files.length/C),channels:3,background:'#fff'}}).composite(comps).jpeg({quality:80}).toFile(out);
