const Header = () => (
  <header className="border-b bg-background/80 backdrop-blur">
    <div className="container flex flex-col items-start gap-3 py-4 sm:h-16 sm:flex-row sm:items-center sm:justify-between sm:py-0">
      <a href="/" className="text-xl font-bold tracking-tight">BettingJobs<span className="text-accent">.nl</span></a>
      <nav aria-label="Hoofdnavigatie" className="flex flex-wrap items-center gap-5 text-sm font-medium">
        <a href="#jobs" className="hover:text-accent transition-colors">Vacatures</a>
        <a href="#employers" className="hover:text-accent transition-colors">Werkgevers</a>
        <a href="#about" className="hover:text-accent transition-colors">Over ons</a>
      </nav>
    </div>
  </header>
);

export default Header;
