const fs=require('node:fs/promises');const sharp=require('sharp');
(async()=>{
 await sharp('D:/Akeem/sales/pdf-tools/page-1.png').resize(1000).webp({quality:90}).toFile('public/images/brand-reference.webp');
 const photos=[['team-direction',3184291],['team-delivery',3184339]];
 for(const [name,id] of photos){
  const url=`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1800`;
  const r=await fetch(url);if(!r.ok)throw Error(`${name}: ${r.status}`);const b=Buffer.from(await r.arrayBuffer());
  for(const width of [1440,640])await sharp(b).rotate().resize({width}).webp({quality:85}).toFile(`public/images/${name}${width===640?'-mobile':''}-real-v2.webp`);
  console.log(name);
 }
 await fs.appendFile('public/images/photo-credits.md','\nBrand refresh: team-direction: https://www.pexels.com/photo/3184291/; team-delivery: https://www.pexels.com/photo/3184339/. Illustrative stock photography, not company personnel. Brand reference rendered from user-supplied Black_Meridian_Eierschalenweiss.pdf; original artwork preserved.\n');
})().catch(e=>{console.error(e);process.exit(1)});
