

const Header = () => {
  return (
    <header className="border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex flex-col items-start gap-3 py-4 sm:h-16 sm:flex-row sm:items-center sm:justify-between sm:py-0">
        <a href="/" className="text-xl font-bold tracking-tight">
          BettingJobs<span className="text-accent">.nl</span>
        </a>
        <nav className="flex flex-wrap items-center text-sm font-medium">
          <a href="#employers" className="mr-6 hover:text-accent transition-colors">
            Employers
          </a>
          <a href="#jobs" className="mr-6 hover:text-accent transition-colors">
            Candidates
          </a>
          <a href="#about" className="hover:text-accent transition-colors">
            About
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
