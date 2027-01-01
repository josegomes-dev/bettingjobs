import { useState } from "react";
import { ArrowUpRight, Building2, Clock, MapPin, Search, ShieldCheck } from "lucide-react";
import jobs from "../data/jobs.json";
import { cities, regions } from "../jobNavigation";
import Explore from "../Explore";

const countries = { NL: "Nederland", BE: "België" };
const categories = [...new Set(jobs.map(job => job.category))];
const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const activeJobs = jobs.filter(job => new Date(job.reviewBy + "T23:59:59Z") >= new Date());

function JobCard({ job }) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-white p-5 sm:p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-accent/10 px-3 py-1 font-semibold text-accent">{job.category}</span>
        <span className="rounded-full bg-secondary px-3 py-1 text-muted-foreground">{countries[job.country]}</span>
      </div>
      <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight">{job.title}</h3>
      <div className="mt-3 space-y-2 text-sm text-muted-foreground">
        <p className="flex items-center gap-2"><Building2 aria-hidden="true" className="h-4 w-4" /> {job.company}</p>
        <p className="flex items-center gap-2"><MapPin aria-hidden="true" className="h-4 w-4" /> {job.city}, {countries[job.country]}</p>
        {job.work && <p className="flex items-center gap-2"><Clock aria-hidden="true" className="h-4 w-4" /> {job.work}</p>}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{job.summary}</p>
      <p className="mt-4 text-sm font-semibold">{job.salary || "Salaris: niet vermeld"}</p>
      <div className="mt-auto pt-5">
        <a href={job.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/90">
          Bekijk bij werkgever <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
        </a>
        <p className="mt-3 text-xs text-muted-foreground">Gecontroleerd: {new Date(job.checkedOn + "T12:00:00Z").toLocaleDateString("nl-NL")}</p>
      </div>
    </article>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("all");
  const [category, setCategory] = useState("all");
  const [city,setCity]=useState("all"); const [region,setRegion]=useState("all");
  const words = normalize(query.trim()).split(/\s+/).filter(Boolean);
  const filtered = activeJobs.filter(job => {
    const haystack = normalize([job.title, job.company, job.city, countries[job.country], job.category, job.summary].join(" "));
    return (country === "all" || job.country === country)
      && (category === "all" || job.category === category) && (city==="all" || cities(job).includes(city)) && (region==="all" || regions(job).includes(region))
      && words.every(word => haystack.includes(word));
  });
  const reset = () => { setQuery(""); setCountry("all"); setCategory("all"); setCity("all"); setRegion("all"); };
  const jump = () => document.getElementById("jobs")?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <section className="bg-gradient-to-b from-secondary to-background py-14 md:py-20">
        <div className="container text-center">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-3 py-1.5 text-sm font-semibold text-accent"><ShieldCheck aria-hidden="true" className="h-4 w-4" /> Rechtstreeks naar de werkgever</p>
          <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">Vind jouw volgende baan in <span className="text-accent">iGaming</span></h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">Vacatures in Nederland en België, van klantenservice en compliance tot technologie, marketing en product. Geen tussenpersoon: bekijk de vacature bij de werkgever.</p>
          <form onSubmit={event => { event.preventDefault(); jump(); }} className="mx-auto mt-8 flex max-w-3xl flex-col gap-3 rounded-xl border border-border bg-white p-3 shadow-sm sm:flex-row">
            <label className="flex flex-1 items-center gap-3 rounded-lg px-3">
              <Search aria-hidden="true" className="h-5 w-5 text-accent" />
              <span className="sr-only">Zoek vacatures</span>
              <input className="min-w-0 w-full bg-transparent py-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-accent" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Functie, bedrijf of trefwoord" />
            </label>
            <label className="rounded-lg border border-border sm:border-0 sm:border-l sm:rounded-none">
              <span className="sr-only">Land</span>
              <select className="w-full bg-white px-3 py-3 text-sm" value={country} onChange={event => setCountry(event.target.value)}>
                <option value="all">Alle landen</option><option value="NL">Nederland</option><option value="BE">België</option>
              </select>
            </label>
            <button className="rounded-lg bg-accent px-6 py-3 font-semibold text-white hover:bg-accent/90" type="submit">Zoek vacatures</button>
          </form>
          <div className="mx-auto mt-5 flex justify-center gap-3 text-sm text-muted-foreground">
            <span>{activeJobs.length} vacatures</span><span aria-hidden="true">·</span><span>2 landen</span><span aria-hidden="true">·</span><span>Directe bronnen</span>
          </div>
        </div>
      </section>

      <section id="jobs" className="bg-secondary/50 py-12 md:py-16">
        <div className="container">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div><h2 className="text-2xl font-bold tracking-tight md:text-3xl">Actuele iGaming-vacatures</h2><p className="mt-2 text-sm text-muted-foreground">Filter op land, stad, regio, vakgebied of trefwoord.</p></div>
            <label className="text-sm font-medium">Vakgebied
              <select aria-label="Vakgebied" className="ml-2 rounded-lg border border-border bg-white px-3 py-2 text-sm" value={category} onChange={event => setCategory(event.target.value)}>
                <option value="all">Alle vakgebieden</option>{categories.map(item => <option value={item} key={item}>{item}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3"><label className="text-sm">Stad <select className="rounded border px-3 py-2" value={city} onChange={e=>setCity(e.target.value)}><option value="all">Alle steden</option>{[...new Set(activeJobs.flatMap(cities))].sort().map(c=><option key={c}>{c}</option>)}</select></label><label className="text-sm">Regio <select className="rounded border px-3 py-2" value={region} onChange={e=>setRegion(e.target.value)}><option value="all">Alle regio’s</option>{[...new Set(activeJobs.flatMap(regions))].sort().map(r=><option key={r}>{r}</option>)}</select></label></div><div className="my-6 flex flex-wrap items-center gap-2">
            {["all", "NL", "BE"].map(code => (
              <button key={code} type="button" aria-pressed={country === code} onClick={() => setCountry(code)} className={"rounded-lg border px-4 py-2 text-sm font-semibold transition-colors " + (country === code ? "border-accent bg-accent text-white" : "border-border bg-white text-foreground hover:border-accent")}>
                {code === "all" ? "Alle landen" : countries[code]}
              </button>
            ))}
            {(query || country !== "all" || category !== "all" || city !== "all" || region !== "all") && <button type="button" onClick={reset} className="ml-1 px-2 py-2 text-sm font-medium text-accent underline">Filters wissen</button>}
            <p className="ml-auto text-sm text-muted-foreground" aria-live="polite">{filtered.length} {filtered.length === 1 ? "vacature" : "vacatures"} gevonden</p>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map(job => <JobCard key={job.id} job={job} />)}
          </div>
          {!filtered.length && <div className="rounded-xl border border-border bg-white p-8 text-center"><h3 className="text-lg font-bold">Geen vacatures gevonden</h3><p className="mt-2 text-muted-foreground">Probeer een ander trefwoord of pas de filters aan.</p><button onClick={reset} className="mt-4 rounded-lg bg-accent px-4 py-2 text-white">Alle vacatures tonen</button></div>}
          <p className="mt-7 text-xs leading-relaxed text-muted-foreground">De vacatures zijn samengevat op basis van openbare carrièrepagina's. Beschikbaarheid kan veranderen. Controleer altijd de actuele voorwaarden bij de werkgever. Salarissen zijn alleen vermeld wanneer de werkgever deze publiceert. Niet opnieuw gecontroleerde vacatures verdwijnen automatisch uit het overzicht.</p>
        </div>
      </section>

      <Explore jobs={jobs} country="NL" />
      <section id="about" className="py-12 md:py-16">
        <div className="container max-w-3xl text-center">
          <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Over BettingJobs.nl</h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">BettingJobs.nl is een onafhankelijk vacatureplatform in ontwikkeling voor professionals in de Nederlandse en Belgische iGaming-sector. Wij verzamelen vacatures uit openbare carrièrepagina's en verwijzen rechtstreeks door. Wij zijn geen werkgever, verwerken geen sollicitaties en zijn niet verbonden aan BettingJobs.com.</p>
        </div>
      </section>
      <section id="employers" className="border-t border-border py-12">
        <div className="container max-w-3xl text-center">
          <h2 className="text-2xl font-bold">Voor werkgevers</h2>
          <p className="mt-4 text-muted-foreground">We bouwen aan een gespecialiseerd platform voor vacatures in de Benelux. Een mogelijkheid om zelf vacatures te plaatsen volgt in een volgende versie.</p>
        </div>
      </section>
    </>
  );
}
