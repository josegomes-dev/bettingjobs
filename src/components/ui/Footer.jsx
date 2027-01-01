const Footer = () => (
  <footer className="border-t bg-background py-8">
    <div className="container text-center text-sm text-muted-foreground">
      <p className="mb-4">© {new Date().getFullYear()} BettingJobs.nl · Onafhankelijk vacatureplatform</p>
      <nav aria-label="Voetnavigatie" className="flex flex-wrap justify-center gap-6">
        <a href="#jobs" className="hover:text-accent">Vacatures</a>
        <a href="#employers" className="hover:text-accent">Werkgevers</a>
        <a href="#about" className="hover:text-accent">Over ons</a><a href="https://www.bettingjobs.be/" className="hover:text-accent">Vacatures in België</a>
      </nav>
    </div>
  </footer>
);
export default Footer;
