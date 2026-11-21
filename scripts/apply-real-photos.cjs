const fs=require('node:fs');
const sharp=require('sharp');
async function main(){
for(const file of ['components/ServicePhoto.tsx','components/ModernSite.tsx']){
 let s=fs.readFileSync(file,'utf8').replaceAll('-mobile-v1.webp','-mobile-real-v2.webp').replaceAll('-v1.webp','-real-v2.webp');
 s=s.replace("${name==='talent-campaign'?600:640}",'640').replace("${name==='talent-campaign'?1200:1440}",'1440').replaceAll('600w,','640w,').replaceAll('1200w"','1440w"');
 const replacements={
 'Commercial strategists reviewing campaign plans around a table':'Business colleagues discussing work around a laptop',
 'Talent and a creative team reviewing photographs during a brand campaign shoot':'A photographer photographing a model in a bright studio',
 'E-commerce specialist managing online orders alongside packaged products':'Small business owners packing online orders beside a laptop',
 'Face-to-face sales consultation with product samples in a showroom':'Two professionals discussing product packaging in a workshop',
 'Creative team planning a campaign with photographs and colour swatches':'Creative professionals working with colour swatches and a laptop',
 'Business partners reviewing expansion plans beside a city skyline':'Two business professionals discussing ideas beside an office window',
 'Talent and creative partners reviewing a brand campaign shoot':'A photographer photographing a model in a bright studio'};
 for(const [before,after]of Object.entries(replacements))s=s.replaceAll(before,after);
 fs.writeFileSync(file,s);
}
const names=fs.readdirSync('public/images').filter(x=>x.endsWith('-real-v2.webp')&&!x.includes('mobile'));
const tiles=await Promise.all(names.map(async(n,i)=>({input:await sharp('public/images/'+n).resize(300,220,{fit:'contain',background:'#ffffff'}).png().toBuffer(),left:(i%3)*300,top:Math.floor(i/3)*220})));
await sharp({create:{width:900,height:660,channels:3,background:'#dddddd'}}).composite(tiles).png().toFile('qa/real-photo-contact-sheet.png');
console.log(names);
}
main().catch(e=>{console.error(e);process.exit(1)});
