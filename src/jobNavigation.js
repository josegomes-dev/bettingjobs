
export const slug = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
export const cities = job => job.city.split(' / ').map(x => x.trim());
const regionMap = {
  'Amsterdam':'Noord-Holland','Hoofddorp':'Noord-Holland','Rijswijk':'Zuid-Holland','Den Haag':'Zuid-Holland','Rotterdam':'Zuid-Holland','Utrecht':'Utrecht',
  'Eindhoven':'Noord-Brabant','Den Bosch':'Noord-Brabant','Breda':'Noord-Brabant','Groningen':'Groningen','Enschede':'Overijssel','Nijmegen':'Gelderland','Kerkrade':'Limburg',
  'Brussel':'Brussels Hoofdstedelijk Gewest','Brussels':'Brussels Hoofdstedelijk Gewest','Bruxelles':'Brussels Hoofdstedelijk Gewest','Antwerpen':'Antwerpen',
  'Gent':'Oost-Vlaanderen','Luik':'Luik','Liège':'Luik','Gand':'Oost-Vlaanderen','Brugge':'West-Vlaanderen','Hasselt':'Limburg','Leuven':'Vlaams-Brabant','Aalst':'Oost-Vlaanderen','Bruges':'West-Vlaanderen','Namur':'Namen','Namen':'Namen'
};
const frLabels = {'Data & Tech':'Data & technologie','Product & UX':'Produit & UX','Marketing & CRM':'Marketing & CRM','Compliance & RG':'Conformité & jeu responsable','Klantenservice':'Service client','Luik':'Liège','Gent':'Gand','Antwerpen':'Anvers','Brussel':'Bruxelles','Oost-Vlaanderen':'Flandre-Orientale','West-Vlaanderen':'Flandre-Occidentale','Vlaams-Brabant':'Brabant flamand','Brussels Hoofdstedelijk Gewest':'Région de Bruxelles-Capitale','Namen':'Namur','Finance & Operations':'Finance & opérations'};
export const translate = (s, fr) => fr ? frLabels[s]||s : s;
export const regions = job => [...new Set(cities(job).map(c=>regionMap[c]).filter(Boolean))];
export const activeJobs = jobs => jobs.filter(j => new Date(j.reviewBy+'T23:59:59Z')>=new Date());
export const pageGroups = (jobs,country) => {
 const records=activeJobs(jobs).filter(j=>j.country===country && (country!=='BE'||j.summaryFr));
 const kinds=[['vakgebied', j=>[j.category]],['stad',cities],['regio',regions],['werkgever',j=>[j.company]]];
 return kinds.flatMap(([kind,fn])=>{
 const counts=new Map();
 for(const j of records) for(const value of fn(j)) {const list=counts.get(value)||[];list.push(j);counts.set(value,list);}
 return [...counts].filter(([value,list])=>list.length>=2 && (kind!=='regio'||new Set(list.flatMap(cities).filter(c=>regionMap[c]===value)).size>=2)).map(([value,list])=>({kind,value,list,slug:slug(value)}));
 });
};
const route={vakgebied:'metier',stad:'ville',regio:'region',werkgever:'employeur'};
export const pagePath=(group,fr=false)=>`${fr?'/fr':''}/${fr?route[group.kind]:group.kind}/${group.slug}/`;
