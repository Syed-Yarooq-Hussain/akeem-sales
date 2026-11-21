const fs = require('node:fs');
const file = 'components/ModernSite.tsx';
let source = fs.readFileSync(file, 'utf8');
source = source.replace(/<img className="m-talent-photo"[^>]+\/>/, '<div className="m-partnership-visual"><span>{t("Talent positioning")}</span><div aria-hidden="true" className="m-partnership-link">&amp;</div><span>{t("Brand collaborations")}</span><strong>{t("A shared direction.")}</strong><small>{t("Campaign coordination")}</small></div>');
source = source.replace('name="marketing" alt={t("Marketing team developing a campaign with creative materials")}', 'name="offline-sales" alt={t("Two professionals discussing product packaging in a workshop")}');
source = source.replace(/<EditorialPhoto name="marketing" alt=\{t\("Creative team reviewing a campaign brief and visual materials"\)\} className="m-process-photo"\/>/, '');
fs.writeFileSync(file, source);
fs.appendFileSync('app/imagery.css', `
/* Each editorial section has its own visual language. */
.m-partnership-visual{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:20px;padding:45px 28px;margin-bottom:30px;border:1px solid #a9b8ab;background:#e4e9df;color:#173b35;min-height:280px}
.m-partnership-visual>span{display:flex;align-items:center;justify-content:center;text-align:center;min-height:110px;padding:20px 12px;border:1px solid #819b8c;border-radius:50%;font-size:17px;line-height:1.4}
.m-partnership-link{font-family:var(--serif);font-size:46px;color:#925936}
.m-partnership-visual>strong,.m-partnership-visual>small{grid-column:1/-1;text-align:center}
.m-partnership-visual>strong{font-size:27px;font-weight:500}.m-partnership-visual>small{font-size:14px}
.modern .m-process-grid{margin-top:40px}
@media(max-width:640px){.m-partnership-visual{gap:12px;padding:28px 18px;min-height:240px}.m-partnership-visual>span{font-size:14px;padding:16px 8px}.m-partnership-link{font-size:32px}.m-partnership-visual>strong{font-size:24px}}
`);
