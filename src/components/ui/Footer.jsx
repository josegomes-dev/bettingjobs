

const Footer = () => {
  return (
    <footer className="border-t bg-background py-8 mt-12">
      <div className="container text-center text-sm text-muted-foreground">
        <p className="mb-4">
          © {new Date().getFullYear()} BettingJobs.nl — Dutch iGaming Talent Platform
        </p>

        <nav className="flex justify-center gap-6 text-sm">
          <a href="#about" className="hover:text-accent transition-colors">
            About
          </a>
          <a href="#employers" className="hover:text-accent transition-colors">
            Employers
          </a>
          <a href="#jobs" className="hover:text-accent transition-colors">
            Candidates
          </a>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
