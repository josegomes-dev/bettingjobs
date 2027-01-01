
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { pageGroups, pagePath, translate } from '../src/jobNavigation.js';
const [dir='dist',country='NL']=process.argv.slice(2);
if (!['dist','dist-be'].includes(dir)||!['NL','BE'].includes(country)) throw new Error('Invalid build target');
const jobs=JSON.parse(await readFile('src/data/jobs.json','utf8'));
const home=await readFile(join(dir,'index.html'),'utf8');
const styles=home.match(/<link[^>]+rel="stylesheet"[^>]*>/g)?.join('')||'';
if (!styles) throw new Error('Built stylesheet unavailable');
const domain='https://www.bettingjobs.'+(country==='NL'?'nl':'be');
const groups=pageGroups(jobs,country);
const variants=country==='BE'?[false,true]:[false];
const escape=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const urls=[];
const title=(g,fr)=>{
 const v=translate(g.value,fr);
 if(fr) return g.kind==='werkgever'?`Offres d'emploi chez ${v}`:g.kind==='vakgebied'?`Emplois iGaming : ${v}`:`Emplois iGaming à ${v}`;
 return g.kind==='werkgever'?`Vacatures bij ${v}`:g.kind==='vakgebied'?`${v} vacatures in iGaming`:`iGaming vacatures in ${v}`;
};
const descriptions={
 'Data & Tech':['Functies in softwareontwikkeling, data en technische infrastructuur. Bekijk de vereiste technische vaardigheden in elke vacature.','Postes en développement logiciel, données et infrastructure technique. Consultez les compétences demandées pour chaque offre.'],
 'Compliance & RG':['Functies rond klantonderzoek, naleving, fraudepreventie en verantwoord spelen. Controleer de gevraagde ervaring en kennis van lokale regelgeving.','Postes en connaissance client, conformité, prévention de la fraude et jeu responsable. Vérifiez les exigences et les règles locales.'],
 'Klantenservice':['Functies rond klantvragen en klachtenafhandeling. Controleer de taalvereisten, werktijden en verantwoordelijkheden voor verantwoord spelen.','Postes liés aux questions des clients et au traitement des réclamations. Vérifiez les langues, horaires et responsabilités liées au jeu responsable.'],
 'Marketing & CRM':['Functies in marketing, klantcommunicatie en datagedreven CRM. Let op privacy, regelgeving en de vereiste tools.','Postes en marketing, communication client et CRM. Examinez les exigences en matière de confidentialité, de réglementation et d’outils.'],
 'Product & UX':['Functies waarin productontwikkeling en gebruikerservaring centraal staan. Bekijk specifieke taken, gebruikersgroepen en teamstructuur.','Postes en développement produit et expérience utilisateur. Consultez les tâches, les utilisateurs concernés et la structure de l’équipe.']
};
for(const fr of variants) {
 const homePath=fr?'/fr/':'/';
 urls.push(domain+homePath);
 for(const g of groups){
 const path=pagePath(g,fr), canonical=domain+path; urls.push(canonical);
 const heading=title(g,fr);
 const companies=[...new Set(g.list.map(j=>j.company))].join(', ');
 const cities=[...new Set(g.list.map(j=>translate(j.city,fr)))].join(', ');
 const desc=g.kind==='vakgebied'?(descriptions[g.value]?.[fr?1:0]||heading+'.'):
 g.kind==='werkgever'?(fr?`Les offres recensées chez ${g.value} concernent actuellement ${cities}. Vérifiez les conditions sur le site de l'employeur.`:`De gevonden functies bij ${g.value} bevinden zich momenteel in ${cities}. Bekijk de voorwaarden op de website van de werkgever.`):
 fr?`Consultez les postes recensés dans cette zone, notamment auprès de ${companies}. Vérifiez la localisation et les modalités de travail de chaque offre.`:`Bekijk de vacatures in deze omgeving, onder meer bij ${companies}. Controleer de exacte locatie, reisafstand en eventuele hybride werkmogelijkheden per vacature.`;
 const links=groups.filter(x=>x!==g).map(x=>`<li><a class="text-accent underline" href="${pagePath(x,fr)}">${escape(title(x,fr))} (${x.list.length})</a></li>`).join('');
 const cards=g.list.map(j=>`<article data-review="${escape(j.reviewBy)}" class="flex flex-col rounded-xl border border-border bg-white p-6 shadow-sm"><p class="text-xs font-semibold text-accent">${escape(translate(j.category,fr))}</p><h2 class="mt-3 text-xl font-bold">${escape(j.title)}</h2><p class="mt-2 text-sm text-muted-foreground">${escape(j.company)} · ${escape(translate(j.city,fr))}</p><p class="mt-4 text-sm leading-relaxed">${escape(fr?j.summaryFr:j.summary)}</p><p class="mt-4 text-sm">${escape(j.salary|| (fr?'Salaire non communiqué':'Salaris niet vermeld'))}</p><a class="mt-auto pt-5 font-semibold text-accent underline" href="${escape(j.url)}" target="_blank" rel="noopener noreferrer">${fr?"Consulter chez l'employeur":"Bekijk bij werkgever"}</a><p class="mt-3 text-xs text-muted-foreground">${fr?'Vérifié le':'Gecontroleerd'}: ${escape(j.checkedOn)}</p></article>`).join('');
 const alternate=country==='BE'?`<link rel="alternate" hreflang="nl-BE" href="${domain+pagePath(g,false)}"><link rel="alternate" hreflang="fr-BE" href="${domain+pagePath(g,true)}"><link rel="alternate" hreflang="x-default" href="${domain+pagePath(g,false)}">`:'';
 const language=country==='BE'?`<a href="${pagePath(g,!fr)}" class="text-accent underline" lang="${fr?'nl-BE':'fr-BE'}">${fr?'NL':'FR'}</a>`:'';
 const html=`<!doctype html><html lang="${fr?'fr-BE':country==='BE'?'nl-BE':'nl-NL'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escape(heading)} | BettingJobs.${country.toLowerCase()}</title><meta name="description" content="${escape(desc)}"><link rel="canonical" href="${canonical}">${alternate}${styles}</head><body><header class="border-b border-border bg-white"><nav class="container flex flex-wrap items-center justify-between gap-4 py-5"><a class="text-xl font-bold text-accent" href="${homePath}">BettingJobs.${country.toLowerCase()}</a><div class="flex gap-4"><a href="${homePath}#jobs">${fr?'Toutes les offres':'Alle vacatures'}</a>${language}</div></nav></header><main><section class="bg-secondary py-12"><div class="container"><p class="text-sm"><a class="text-accent underline" href="${homePath}">Home</a> / ${escape(heading)}</p><h1 class="mt-5 text-4xl font-bold tracking-tight">${escape(heading)}</h1><p class="mt-5 max-w-3xl text-lg text-muted-foreground">${escape(desc)}</p></div></section><section class="container py-10"><p class="mb-5 text-sm text-muted-foreground" id="jobCount">${g.list.length} ${fr?'offres recensées':'vacatures gevonden'}</p><div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">${cards}</div><p class="mt-6 text-sm text-muted-foreground">${fr?"Les offres sont issues des sites publics des employeurs. Vérifiez toujours la disponibilité auprès de l'employeur.":"Vacatures zijn afkomstig van openbare carrièresites. Controleer beschikbaarheid bij de werkgever."}</p></section><section class="container py-10"><h2 class="text-2xl font-bold">${fr?'Autres offres':'Andere vacatures'}</h2><ul class="mt-5 grid gap-3 sm:grid-cols-2">${links}</ul></section></main><footer class="border-t border-border py-6"><div class="container text-sm text-muted-foreground">${fr?"Site d'emploi indépendant, sans affiliation à BettingJobs.com.":"Onafhankelijk vacatureplatform, niet verbonden aan BettingJobs.com."} <a class="text-accent underline" href="https://www.bettingjobs.${country==='NL'?'be':'nl'}/">${fr?'Offres aux Pays-Bas':country==='NL'?'Vacatures in België':'Vacatures in Nederland'}</a></div></footer><script>const cards=[...document.querySelectorAll('[data-review]')];const active=cards.filter(c=>new Date(c.dataset.review+'T23:59:59Z')>=new Date());cards.filter(c=>!active.includes(c)).forEach(c=>c.remove());document.getElementById('jobCount').textContent=active.length+' ${fr?'offres recensées':'vacatures gevonden'}';if(!active.length){const robots=document.createElement('meta');robots.name='robots';robots.content='noindex';document.head.append(robots)}</script></body></html>`;
 const target=join(dir,path.slice(1)); await mkdir(target,{recursive:true});await writeFile(join(target,'index.html'),html);
 }
}
await writeFile(join(dir,'sitemap.xml'),'<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(url=>'<url><loc>'+escape(url)+'</loc></url>').join('')+'</urlset>\n');
console.log(`Generated ${urls.length-variants.length} indexable job pages for ${country}`);
