const fs=require('node:fs');
let p='components/ModernSite.tsx',s=fs.readFileSync(p,'utf8');
s=s.replace('<GrowthVisual compact/>','').replace("import { GrowthVisual } from './GrowthVisual';\n",'');fs.writeFileSync(p,s);
p='components/ServicePhoto.tsx';s=fs.readFileSync(p,'utf8').replace("from './GrowthVisual'","from './CommercialVisual'");fs.writeFileSync(p,s);
const css='app/imagery.css';let c=fs.readFileSync(css,'utf8');
const start=c.indexOf('\n.modern .growth-visual'),partnership=c.indexOf('/* Each editorial section'),end=c.indexOf('.modern .m-service-row .growth-visual svg');
if(start>=0&&partnership>start&&end>partnership)c=c.slice(0,start)+'\n'+c.slice(partnership,end);
c+=`
.modern .m-hero-photo{position:relative;padding:0;height:620px;overflow:hidden;border-radius:4px;margin-bottom:0}
.modern .m-hero-photo>.m-editorial-photo{display:block;width:100%;height:100%;max-height:none;object-fit:cover;object-position:center 40%;filter:none}
.modern .m-hero-photo figcaption{position:absolute;inset:auto 0 0;padding:65px 30px 28px;background:linear-gradient(transparent,rgba(7,28,26,.92));color:#fff}
.modern .m-hero-photo figcaption span{color:#eac59a}.modern .m-hero-photo figcaption strong{font-size:26px}
.modern .growth-visual{display:flex;flex-direction:column;justify-content:space-between;background:#edf1e9;color:#173e35;box-sizing:border-box;overflow:hidden;position:relative}
.modern .m-service-row>.growth-visual{padding:28px 30px 22px;width:100%;aspect-ratio:3/2;min-height:350px}
.growth-heading{display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:600;letter-spacing:.12em;text-transform:uppercase}
.growth-title{font-size:clamp(22px,2.15vw,32px);font-weight:500;line-height:1.15;max-width:360px;letter-spacing:-.035em;margin-top:15px}
.modern .m-service-row .growth-visual svg,.modern .growth-visual svg{display:block;position:static;width:100%;height:auto;min-height:130px;max-height:250px;flex:1;margin:12px 0;overflow:visible}
.growth-stages{display:flex;justify-content:space-between;gap:10px;border-top:1px solid #b9c8bc;padding-top:13px;font-size:14px;font-weight:500}
.growth-visual small{font-size:11px;color:#5b6e60;margin-top:12px}
.modern .growth-pipeline{background:#f0ece3}.modern .growth-expansion{background:#e5ece3}
.modern .growth-visual.m-detail-photo{padding:40px 50px;min-height:440px;aspect-ratio:2.25;border-radius:4px}
.modern .m-service-row{border:0;background:transparent}.modern .m-service-row>div:not(.growth-visual){padding:25px 0 32px;border-bottom:1px solid #bfc8bb}
.modern .m-service-row p{font-size:16px;line-height:1.6}.modern .m-service-chips span{font-size:12px}
.modern .m-service-photo{border-radius:4px}.modern .m-service-list{gap:40px}
@media(max-width:1000px){.modern .m-service-row>.growth-visual{padding:22px;min-height:320px}.growth-title{font-size:24px}.growth-stages{font-size:12px}.modern .m-hero-photo{height:540px}}
@media(max-width:640px){.modern .m-hero-photo{height:440px;margin-top:30px}.modern .m-hero-photo figcaption{padding:60px 22px 24px}.modern .m-hero-photo figcaption strong{font-size:23px}.modern .m-service-row>.growth-visual{min-height:330px;padding:23px 20px}.growth-title{font-size:27px}.modern .m-service-row .growth-visual svg{min-height:135px;max-height:170px}.modern .growth-visual.m-detail-photo{aspect-ratio:auto;min-height:360px;padding:26px 20px}.modern .m-service-list{gap:28px}}
`;
fs.writeFileSync(css,c);
