
import { pageGroups, pagePath, translate } from './jobNavigation';
export default function Explore({jobs,country,fr=false}){
 const groups=pageGroups(jobs,country);
 const labels = fr ? {vakgebied:'Domaines',stad:'Villes',regio:'Régions',werkgever:'Employeurs'} : {vakgebied:'Vakgebieden',stad:'Steden',regio:'Regio’s',werkgever:'Werkgevers'};
 return <section className="container py-10" aria-label={fr?'Explorer les offres':'Vacatures verkennen'}><h2 className="text-2xl font-bold">{fr?'Explorer les offres':'Verken vacatures'}</h2><div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{Object.entries(labels).map(([kind,label])=>{const items=groups.filter(g=>g.kind===kind);return items.length>0&&<div key={kind}><h3 className="font-semibold">{label}</h3><ul className="mt-3 space-y-2 text-sm">{items.map(g=><li key={g.slug}><a className="text-accent underline" href={pagePath(g,fr)}>{translate(g.value,fr)} ({g.list.length})</a></li>)}</ul></div>})}</div></section>;
}
