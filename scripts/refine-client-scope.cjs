const fs=require('node:fs');
let p='components/ModernSite.tsx',s=fs.readFileSync(p,'utf8');
s=s.replace("import {BrandStory} from './BrandStory';\n",'').replaceAll('<BrandStory />','').replace('<span className="m-bm-mark" aria-hidden="true"/>','<BrandMark />');
fs.writeFileSync(p,s);
const unused=['Where ambition meets direction.','A clear direction. The right connections. Practical steps towards growth.','Direction','Connection','Growth','Strategy shaped around your business.','People, partners and markets brought together.','From commercial ambition to hands-on delivery.'];
for(const name of fs.readdirSync('lib/locales').filter(n=>n.endsWith('.json'))){const file='lib/locales/'+name;const d=JSON.parse(fs.readFileSync(file,'utf8'));for(const key of unused)delete d[key];fs.writeFileSync(file,JSON.stringify(d,null,2)+'\n')}
fs.writeFileSync('app/brand.css',`/* Selective reference colours; retain the established sales-site identity. */
.modern{--paper:#F0E9E2;--ink:#171313;--copper:#632735;--muted:#655956;background:var(--paper);color:var(--ink)}
.modern .m-header,.modern .m-footer{background:#F0E9E2;color:#171313;border-color:#D4C8C1}
.modern .m-header .m-button{background:#632735;border-color:#632735;color:#F0E9E2}
.modern .m-button:hover{background:#632735;color:#F0E9E2}
.modern .m-language-select{color:#171313}.modern .m-language-select select{background:transparent;color:inherit;border-color:#B4A5A0}
.modern .m-language-select option{background:#F0E9E2;color:#171313}
.modern .m-mega,.modern .m-mobile-nav{color:#171313;background:#F0E9E2}
.modern .m-hero{background:#171313;color:#F0E9E2}
.modern .m-hero h1>span{color:#D9BFC2}.modern .m-hero h1>span:after{display:none}
.modern .m-hero .m-label,.modern .m-hero .m-spark{color:#D9BFC2}
.modern .m-hero-copy>p:not(.m-label){color:#D4C8C1;font-size:16px}
.modern .m-hero .m-button{background:#F0E9E2;border-color:#F0E9E2;color:#171313}
.modern .m-hero .m-button:hover{background:#D4C8C1}
.modern .m-hero-note{border-color:#B4A5A0}.modern .m-hero-note>span{color:#B4A5A0}.modern .m-hero-note strong{color:#F0E9E2}
.modern .m-discipline-strip{color:#D4C8C1;border-color:#655956}.modern .m-discipline-strip b{color:#B4A5A0}
.modern .m-hero-photo{height:560px;border:0;border-radius:3px;margin-left:25px}
.modern .m-hero-photo>.m-editorial-photo{filter:none;object-position:47% center}
.modern .m-hero-photo figcaption{background:linear-gradient(transparent,#171313ed);color:#F0E9E2}
.modern .m-hero-photo figcaption span{color:#F0E9E2}.modern .m-hero-photo figcaption strong{font-family:var(--sans);font-size:24px;font-weight:500}
.modern .m-service-photo:not(.growth-visual),.modern .m-execution-photo img,.modern .m-about-photo,.modern .m-contact-photo{filter:none;border-radius:3px}
.modern .m-service-row,.modern .m-service-row.featured{border:0;background:transparent}.modern .m-service-row:hover{background:transparent}
.modern .growth-visual{background:#e6ddd6;color:#171313;border-top:2px solid #632735}
.modern .growth-pipeline{background:#eee5df}.modern .growth-expansion{background:#171313;color:#F0E9E2}
.modern .growth-stages{border-color:#B4A5A0}.modern .growth-visual small{color:#655956}
.modern .growth-expansion .growth-stages{border-color:#655956}.modern .growth-visual.growth-expansion small{color:#B4A5A0}
.modern .growth-expansion svg path[stroke="#655956"]{stroke:#B4A5A0}.modern .growth-expansion svg circle[fill="#171313"]{fill:#632735}.modern .growth-expansion svg path[stroke="#632735"]{stroke:#F0E9E2}
.modern .m-service-row>.growth-visual{aspect-ratio:auto;min-height:365px;height:auto}.modern .growth-visual small,.modern .growth-stages{flex-shrink:0}
.modern .m-service-row:last-child:nth-child(odd){grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}
.modern .m-service-row:last-child:nth-child(odd)>div:not(.growth-visual){padding:25px 0}
.modern .m-collaboration{background:#171313;color:#F0E9E2}.modern .m-collaboration .m-label,.modern .m-collaboration h2 em{color:#D9BFC2}
.modern .m-collaboration p{color:#D4C8C1}.modern .m-collaboration .m-model-number,.modern .m-models article>a{color:#D9BFC2}
.modern .m-execution{background:#e7dfd8}.modern .m-process,.modern .m-closing{background:#F0E9E2}
.modern .m-execution-photo{border-radius:3px}.modern .m-execution-photo img{height:340px}
.modern .m-whatsapp{background:#632735;border:1px solid #B4A5A0;color:#F0E9E2}
.modern .m-footer-main>div>p,.modern .m-footer-base{color:#655956}
.modern .navigator{background:#e5dcd5}.modern .navigator-panel{background:#F0E9E2;color:#171313}
@media(max-width:1000px){.modern .m-hero-photo{height:490px;margin-left:15px}}
@media(max-width:640px){.modern .m-hero-photo{height:360px;margin:30px 0 25px}.modern .m-service-row:last-child:nth-child(odd){display:flex;gap:0}.modern .m-execution-photo img{height:260px}.modern .m-hero-photo figcaption strong{font-size:21px}}
`);
console.log('Removed the extra brand story and logo treatment; restored original typography and natural photography.');
