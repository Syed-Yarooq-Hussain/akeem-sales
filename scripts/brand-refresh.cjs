const fs=require('node:fs');
function edit(p,f){fs.writeFileSync(p,f(fs.readFileSync(p,'utf8')))}
edit('lib/services.ts',s=>s.replace(/\r?\n,\{slug:'talent-management-brand-partnerships'[\s\S]*?(?=\r?\n\];)/,''));
edit('components/ModernSite.tsx',s=>{
 s="import {BrandStory} from './BrandStory';\n"+s;
 // Keep the client directive first.
 s=s.replace("import {BrandStory} from './BrandStory';\n'use client';","'use client';\nimport {BrandStory} from './BrandStory';");
 s=s.replace(/function TalentSpotlight\(\)[\s\S]*?(?=function Collaboration)/,'');
 s=s.replaceAll('<TalentSpotlight />','<BrandStory />').replace('<Execution /><Collaboration /><Process /></>; }','<BrandStory /><Execution /><Collaboration /><Process /></>; }');
 s=s.replaceAll('SIX CONNECTED CAPABILITIES','OUR CAPABILITIES').replaceAll('Six connected capabilities.','Sales. Marketing. Business development.');
 s=s.replaceAll('Sales. Marketing. Talent. Partnerships.','Sales. Marketing. Business development.').replace(', t("Talent & Partnerships")','');
 s=s.replace('<BrandMark />','<span className="m-bm-mark" aria-hidden="true"/>');
 s=s.replaceAll('business-strategy-real-v2.webp','team-direction-real-v2.webp').replaceAll('business-strategy-mobile-real-v2.webp','team-direction-mobile-real-v2.webp');
 s=s.replace('Business colleagues discussing work around a laptop','Business colleagues building a partnership around a meeting table');
 s=s.replace('name="offline-sales" alt={t("Two professionals discussing product packaging in a workshop")}', 'name="team-delivery" alt={t("Business team working together on a commercial plan")}');
 return s;
});
edit('components/ServicePhoto.tsx',s=>s.replace(/^  'talent-management-brand-partnerships'.*\r?\n/m,''));
edit('app/[[...path]]/page.tsx',s=>s.replaceAll('/images/business-strategy-v1.webp','/images/team-direction-real-v2.webp'));
// Convert the established palette consistently, preserving opacity suffixes.
const copper=new Set(['925936','a77b5b','d6a77e','d5a77f','e1b58e','e5b182','e2c3a3','f0c9a1','f2cda6','dfbb98','e1b88a','7d462b','eac59a']);
function palette(match){let h=match.slice(1).toLowerCase();if(h.length!==6&&h.length!==8)return match;const alpha=h.slice(6);h=h.slice(0,6);if(copper.has(h))return '#632735'+alpha;const [r,g,b]=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16));const lum=.2126*r+.7152*g+.0722*b;return (lum<65?'#171313':lum<120?'#655956':lum<185?'#B4A5A0':lum<220?'#D4C8C1':'#F0E9E2')+alpha;}
for(const p of ['app/modern.css','app/imagery.css','app/languages.css'])edit(p,s=>s.replace(/#[a-fA-F0-9]{6,8}\b/g,palette));
edit('components/CommercialVisual.tsx',s=>s.replace(/#[a-fA-F0-9]{6,8}\b/g,palette));
edit('app/[[...path]]/layout.tsx',s=>s.replace("import '../languages.css';","import '../languages.css';\nimport '../brand.css';"));
// Content additions use the existing translation system.
const keys=['Where ambition meets direction.','A clear direction. The right connections. Practical steps towards growth.','Direction','Connection','Growth','Strategy shaped around your business.','People, partners and markets brought together.','From commercial ambition to hands-on delivery.','Sales. Marketing. Business development.'];
const copy={
 de:['Wo Ambition auf Richtung trifft.','Klare Richtung. Die richtigen Verbindungen. Konkrete Schritte zum Wachstum.','Richtung','Verbindung','Wachstum','Strategie, die zu Ihrem Unternehmen passt.','Menschen, Partner und Märkte zusammenbringen.','Von unternehmerischen Zielen zur praktischen Umsetzung.','Vertrieb. Marketing. Geschäftsentwicklung.'],
 fr:['L’ambition trouve sa direction.','Une direction claire. Les bonnes relations. Des actions pour grandir.','Direction','Connexion','Croissance','Une stratégie adaptée à votre entreprise.','Réunir les personnes, les partenaires et les marchés.','De l’ambition commerciale à la mise en œuvre.','Ventes. Marketing. Développement commercial.'],
 es:['Donde la ambición encuentra su rumbo.','Una dirección clara. Las conexiones adecuadas. Pasos concretos para crecer.','Dirección','Conexión','Crecimiento','Una estrategia adaptada a tu empresa.','Conectar personas, socios y mercados.','De la ambición comercial a la ejecución práctica.','Ventas. Marketing. Desarrollo de negocio.'],
 it:['Dove l’ambizione trova una direzione.','Una direzione chiara. Le relazioni giuste. Passi concreti per crescere.','Direzione','Connessione','Crescita','Una strategia su misura per la tua impresa.','Unire persone, partner e mercati.','Dall’ambizione commerciale all’esecuzione concreta.','Vendite. Marketing. Sviluppo commerciale.'],
 tr:['Hedeflerin yön bulduğu yer.','Net bir yön. Doğru bağlantılar. Büyümeye yönelik somut adımlar.','Yön','Bağlantı','Büyüme','İşletmenize uygun bir strateji.','İnsanları, ortakları ve pazarları bir araya getiriyoruz.','Ticari hedeflerden uygulamaya.','Satış. Pazarlama. İş geliştirme.'],
 pl:['Ambicja zyskuje kierunek.','Jasny kierunek. Właściwe kontakty. Konkretne kroki ku rozwojowi.','Kierunek','Relacje','Rozwój','Strategia dopasowana do Twojej firmy.','Łączymy ludzi, partnerów i rynki.','Od ambicji biznesowych do praktycznego działania.','Sprzedaż. Marketing. Rozwój biznesu.'],
 ro:['Ambiția își găsește direcția.','O direcție clară. Conexiunile potrivite. Pași concreți spre creștere.','Direcție','Conexiune','Creștere','O strategie adaptată afacerii tale.','Reunim oameni, parteneri și piețe.','De la ambiție comercială la acțiune concretă.','Vânzări. Marketing. Dezvoltarea afacerii.'],
 sq:['Aty ku ambicia gjen drejtim.','Drejtim i qartë. Lidhjet e duhura. Hapa konkretë drejt rritjes.','Drejtim','Lidhje','Rritje','Strategji e përshtatur për biznesin tuaj.','Bashkojmë njerëz, partnerë dhe tregje.','Nga ambicia tregtare te zbatimi praktik.','Shitje. Marketing. Zhvillim biznesi.'],
 el:['Εκεί όπου η φιλοδοξία βρίσκει κατεύθυνση.','Σαφής κατεύθυνση. Οι σωστές συνδέσεις. Πρακτικά βήματα ανάπτυξης.','Κατεύθυνση','Σύνδεση','Ανάπτυξη','Στρατηγική προσαρμοσμένη στην επιχείρησή σας.','Φέρνουμε κοντά ανθρώπους, συνεργάτες και αγορές.','Από την επιχειρηματική φιλοδοξία στην πράξη.','Πωλήσεις. Μάρκετινγκ. Επιχειρηματική ανάπτυξη.'],
 uk:['Де амбіції знаходять напрям.','Чіткий напрям. Правильні зв’язки. Практичні кроки до зростання.','Напрям','Зв’язки','Зростання','Стратегія для вашого бізнесу.','Об’єднуємо людей, партнерів і ринки.','Від комерційних амбіцій до практичних дій.','Продажі. Маркетинг. Розвиток бізнесу.'],
 bg:['Където амбицията намира посока.','Ясна посока. Правилните връзки. Практични стъпки към растеж.','Посока','Връзки','Растеж','Стратегия, съобразена с вашия бизнес.','Свързваме хора, партньори и пазари.','От търговска амбиция към практическо изпълнение.','Продажби. Маркетинг. Бизнес развитие.']};
for(const [lang,values] of Object.entries(copy))edit(`lib/locales/${lang}.json`,s=>JSON.stringify({...JSON.parse(s),...Object.fromEntries(keys.map((k,i)=>[k,values[i]]))},null,2)+'\n');
edit('lib/locales/de.json',s=>JSON.stringify({...JSON.parse(s),
 'A clearer path to your next sale.':'Ein klarer Weg zu Ihrem nächsten Verkauf.',
 'Turn conversations into customers.':'Aus Gesprächen werden Kunden.',
 'Build your next opportunity.':'Entwickeln Sie Ihre nächste Chance.',
 'Reach':'Reichweite','Engage':'Interesse','Convert':'Abschluss','Conversations':'Gespräche','Opportunities':'Chancen','Sales':'Vertrieb','Strategy':'Strategie','Partnerships':'Partnerschaften','New markets':'Neue Märkte','Illustrative service journey':'Schematische Darstellung',
 'Business colleagues building a partnership around a meeting table':'Geschäftspartner beim Austausch am Besprechungstisch',
 'Business team working together on a commercial plan':'Team bei der gemeinsamen Geschäftsplanung'
},null,2)+'\n');
