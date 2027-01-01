import { useState } from 'react';
import { Search, MapPin, Building2, ArrowUpRight, ShieldCheck } from 'lucide-react';
import jobs from './data/jobs.json';
import './index.css';
import { cities, regions, translate } from './jobNavigation';
import Explore from './Explore';

const fr = document.documentElement.lang === 'fr-BE';
const t = fr ? {
  headline:'Emplois iGaming en Belgique', intro:'Consultez les offres en technologie, marketing, conformité et produit directement auprès des employeurs.', jobs:'Offres d’emploi', about:'À propos', badge:'Directement chez l’employeur', query:'Métier, ville ou entreprise', all:'Tous les domaines', category:'Domaine', search:'Rechercher', clear:'Effacer les filtres', found:'offres trouvées', salary:'Salaire non communiqué', checked:'Vérifié le', open:'Consulter chez l’employeur', empty:'Aucune offre correspondante', note:'Les offres sont résumées à partir des sites des employeurs. Vérifiez les conditions et la disponibilité auprès de l’employeur. Les offres non revérifiées sont automatiquement masquées.', aboutText:'BettingJobs.be est un site d’emploi indépendant pour le secteur iGaming belge. Nous recensons les offres publiques et redirigeons vers les employeurs, sans traiter les candidatures. Nous ne sommes pas affiliés à BettingJobs.com.', other:'Offres aux Pays-Bas'
} : {
  headline:'iGaming vacatures in België', intro:'Bekijk vacatures in technologie, marketing, compliance en product rechtstreeks bij de werkgever.', jobs:'Vacatures', about:'Over ons', badge:'Rechtstreeks naar de werkgever', query:'Functie, stad of werkgever', all:'Alle vakgebieden', category:'Vakgebied', search:'Zoeken', clear:'Filters wissen', found:'vacatures gevonden', salary:'Salaris niet vermeld', checked:'Gecontroleerd', open:'Bekijk bij werkgever', empty:'Geen vacatures gevonden', note:'Vacatures worden samengevat op basis van openbare carrièrepagina’s. Controleer beschikbaarheid en voorwaarden bij de werkgever. Niet opnieuw gecontroleerde vacatures worden automatisch verborgen.', aboutText:'BettingJobs.be is een onafhankelijk vacatureplatform voor de Belgische iGaming-sector. Wij verzamelen openbare vacatures en verwijzen rechtstreeks door; wij verwerken geen sollicitaties en zijn niet verbonden aan BettingJobs.com.', other:'Vacatures in Nederland'
};
const labels = {'Data & Tech':'Data & technologie','Product & UX':'Produit & UX','Marketing & CRM':'Marketing & CRM','Compliance & RG':'Conformité & jeu responsable','Klantenservice':'Service client'};
const label = v => fr ? labels[v] || translate(v,true) : v;
const city = v => fr ? v.replaceAll('Luik','Liège').replaceAll('Gent','Gand') : v;
const active=jobs.filter(j=>j.country==='BE' && (!fr || j.summaryFr) && new Date(j.reviewBy+'T23:59:59Z')>=new Date());
const cats=[...new Set(active.map(j=>j.category))];
const norm=v=>v.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function Card({job}) {
  return <article className="flex h-full flex-col rounded-xl border border-border bg-white p-6 shadow-sm">
    <span className="self-start rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">{label(job.category)}</span>
    <h3 className="mt-4 text-xl font-bold">{job.title}</h3>
    <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground"><Building2 className="h-4 w-4" aria-hidden="true"/>{job.company}</p>
    <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="h-4 w-4" aria-hidden="true"/>{city(job.city)}{job.work?' · '+job.work:''}</p>
    <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{fr?job.summaryFr:job.summary}</p>
    <p className="mt-4 text-sm font-semibold">{job.salary||t.salary}</p>
    <div className="mt-auto pt-5"><a className="flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white" href={job.url} target="_blank" rel="noopener noreferrer">{t.open}<ArrowUpRight className="h-4 w-4" aria-hidden="true"/></a>
    <p className="mt-3 text-xs text-muted-foreground">{t.checked}: {new Date(job.checkedOn+'T12:00:00Z').toLocaleDateString(fr?'fr-BE':'nl-BE')}</p></div>
  </article>
}
export default function Belgium(){
  const [query,setQuery]=useState('');
  const [category,setCategory]=useState('all');
  const [town,setTown]=useState('all'); const [region,setRegion]=useState('all');
  const words=norm(query.trim()).split(/\s+/).filter(Boolean);
  const filtered=active.filter(j=>(category==='all'||category===j.category)&&(town==='all'||cities(j).includes(town))&&(region==='all'||regions(j).includes(region))&&words.every(w=>norm([j.title,j.company,j.city,city(j.city),j.category,label(j.category),j.summary,j.summaryFr].join(' ')).includes(w)));
  const reset=()=>{setQuery('');setCategory('all');setTown('all');setRegion('all')};
  return <>
    <header className="border-b border-border bg-white"><nav aria-label={fr?'Navigation principale':'Hoofdnavigatie'} className="container flex flex-wrap items-center justify-between gap-4 py-5"><a href={fr?'/fr/':'/'} className="text-xl font-bold text-accent">BettingJobs.be</a><div className="flex flex-wrap items-center gap-4 text-sm font-semibold"><a href="#jobs">{t.jobs}</a><a href="#about">{t.about}</a><a href="/" lang="nl-BE" aria-current={!fr?'page':undefined}>NL</a><a href="/fr/" lang="fr-BE" aria-current={fr?'page':undefined}>FR</a></div></nav></header>
    <main><section className="bg-gradient-to-b from-secondary to-background py-14 md:py-20"><div className="container text-center">
      <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-sm font-semibold text-accent"><ShieldCheck className="h-4 w-4" aria-hidden="true"/>{t.badge}</p>
      <h1 className="mx-auto max-w-4xl text-4xl font-bold tracking-tight md:text-6xl">{t.headline}</h1><p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">{t.intro}</p>
      <form onSubmit={e=>{e.preventDefault();document.getElementById('jobs')?.scrollIntoView({behavior:'smooth'})}} className="mx-auto mt-8 flex max-w-3xl flex-col gap-3 rounded-xl border border-border bg-white p-3 shadow-sm sm:flex-row"><label className="flex flex-1 items-center gap-3 px-3"><Search className="h-5 w-5 text-accent" aria-hidden="true"/><span className="sr-only">{t.query}</span><input className="w-full min-w-0 py-3" type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.query}/></label><button className="rounded-lg bg-accent px-6 py-3 font-semibold text-white">{t.search}</button></form></div></section>
    <section id="jobs" className="bg-secondary/50 py-12"><div className="container"><div className="flex flex-wrap justify-between items-center gap-4"><h2 className="text-3xl font-bold">{t.jobs}</h2><label className="text-sm font-medium">{t.category}<select className="ml-2 rounded-lg border border-border bg-white px-3 py-2" value={category} onChange={e=>setCategory(e.target.value)}><option value="all">{t.all}</option>{cats.map(c=><option key={c} value={c}>{label(c)}</option>)}</select></label></div>
      <div className="mt-4 flex flex-wrap items-center gap-3"><label className="text-sm">{fr?"Ville":"Stad"} <select className="rounded border px-3 py-2" value={town} onChange={e=>setTown(e.target.value)}><option value="all">{fr?"Toutes les villes":"Alle steden"}</option>{[...new Set(active.flatMap(cities))].sort().map(c=><option value={c} key={c}>{translate(c,fr)}</option>)}</select></label><label className="text-sm">{fr?"Région":"Regio"} <select className="rounded border px-3 py-2" value={region} onChange={e=>setRegion(e.target.value)}><option value="all">{fr?"Toutes les régions":"Alle regio’s"}</option>{[...new Set(active.flatMap(regions))].sort().map(r=><option value={r} key={r}>{translate(r,fr)}</option>)}</select></label></div><div className="my-6 flex justify-between"><p aria-live="polite" className="text-sm text-muted-foreground">{filtered.length} {filtered.length===1?(fr?'offre trouvée':'vacature gevonden'):t.found}</p>{(query||category!=='all'||town!=='all'||region!=='all')&&<button className="text-sm text-accent underline" onClick={reset}>{t.clear}</button>}</div><div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">{filtered.map(j=><Card key={j.id} job={j}/>)}</div>{!filtered.length&&<p className="rounded-lg border bg-white p-8 text-center">{t.empty}</p>}<p className="mt-7 text-xs leading-relaxed text-muted-foreground">{t.note}</p></div></section>
    <Explore jobs={jobs} country="BE" fr={fr}/>
    <section id="about" className="container max-w-3xl py-14 text-center"><h2 className="text-2xl font-bold">{t.about}</h2><p className="mt-4 text-muted-foreground">{t.aboutText}</p></section></main>
    <footer className="border-t border-border py-6"><div className="container flex flex-wrap justify-between gap-3 text-sm text-muted-foreground"><span>© {new Date().getFullYear()} BettingJobs.be</span><a href="https://www.bettingjobs.nl/" className="text-accent underline">{t.other}</a></div></footer>
  </>
}
