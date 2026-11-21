// Reproducible, non-generative download and resize of credited stock photographs.
const fs = require('node:fs/promises');
const path = require('node:path');
const sharp = require('sharp');
const photos = [
  ['business-strategy',5324991,'Anna Shvets','diverse-coworkers-using-laptop-and-speaking-about-job'],
  ['online-sales',7857532,'Kampus Production','woman-sitting-at-the-table-and-packing-orders'],
  ['offline-sales',7181105,'Thirdman','men-looking-at-a-product-and-it-s-packaging'],
  ['marketing',7180971,'Thirdman','person-holding-color-swatches-and-glass-vase-beside-laptop-on-wooden-table'],
  ['support',7682346,'Mikhail Nilov','selective-focus-photo-of-a-woman-wearing-a-black-headset'],
  ['growth',2977565,'The Coach Space','man-and-woman-discussing-and-sharing-ideas'],
  ['talent-campaign',7205900,'Tima Miroshnichenko','a-model-and-a-photographer-photoshoot-inside-a-studio'],
];
async function main(){
 const directory=path.resolve(__dirname,'../public/images');
 for(const [name,id] of photos){
  const response=await fetch(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?w=2000&auto=compress&cs=tinysrgb`);
  if(!response.ok)throw new Error(`${id}: ${response.status}`);
  const original=Buffer.from(await response.arrayBuffer());
  for(const width of [1440,640]){
   await sharp(original).rotate().resize({width}).webp({quality:84}).toFile(path.join(directory,`${name}${width===640?'-mobile':''}-real-v2.webp`));
  }
  console.log(`${name}: downloaded and resized`);
 }
 await fs.writeFile(path.join(directory,'photo-credits.md'), '# Photography sources\n\nReal stock photography from Pexels, replacing the generated v1 imagery. These are illustrative stock subjects, not Black Meridian staff or clients. Source pages publish these photographs in 2019–2021. Only resizing and WebP compression were applied; no generative edits.\n\nLicense: https://www.pexels.com/license/ (checked 2026-11-18).\n\n'+photos.map(([name,id,author,slug])=>`- ${name}-real-v2.webp (and mobile): ${author} — https://www.pexels.com/photo/${slug}-${id}/`).join('\n')+'\n');
}
main().catch(error=>{console.error(error);process.exit(1)});
