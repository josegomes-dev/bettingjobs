
import { Users, Globe, Shield, MapPin, Building2, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const Home = () => {
  const valueProps = [
    {
      icon: Users,
      title: "Dutch-Speaking Talent Pool",
      description: "Access qualified professionals with Dutch language skills and local market knowledge.",
    },
    {
      icon: Globe,
      title: "NL & Malta Focus",
      description: "Specialized in the key European iGaming hubs where Dutch talent is in demand.",
    },
    {
      icon: Shield,
      title: "Regulated Market Expertise",
      description: "Focus on licensed operators compliant with Dutch gambling regulations.",
    },
  ];

  const sampleJobs = [
    {
      title: "Compliance Officer",
      company: "Leading NL Operator",
      location: "Amsterdam, NL",
      type: "Full-time",
    },
    {
      title: "CRM Manager",
      company: "iGaming Scale-up",
      location: "Malta",
      type: "Full-time",
    },
    {
      title: "Payment Specialist",
      company: "Sports Betting Company",
      location: "Rotterdam, NL",
      type: "Full-time",
    },
  ];

  return (
    <>
      <section className="bg-gradient-to-b from-secondary to-background py-24 md:py-32">
        <div className="container text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Betting & iGaming Jobs in the Netherlands
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Connecting Dutch-speaking talent with licensed betting and iGaming employers in the Netherlands and Malta.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="text-base">
              <a href="#employers">For Employers</a>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base">
              <a href="#jobs">For Candidates</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <h2 id="employers" className="text-2xl md:text-3xl font-bold text-center mb-12">
            Why Choose BettingJobs.nl?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {valueProps.map((prop, index) => (
              <Card key={index} className="text-center border-border/50 hover:border-accent/30 transition-colors">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
                    <prop.icon className="h-7 w-7 text-accent" />
                  </div>
                  <CardTitle className="text-lg">{prop.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{prop.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="jobs" className="section-padding bg-secondary/50">
        <div className="container">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-4">
            Examples of iGaming roles
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
            Illustrative roles only. Verified vacancies will be added as the job board develops.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sampleJobs.map((job, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <CardTitle className="text-lg">{job.title}</CardTitle>
                  <CardDescription className="flex items-center gap-1">
                    <Building2 className="h-4 w-4" />
                    {job.company}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {job.type}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <a href="#about">About BettingJobs.nl</a>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div id="about" className="container max-w-3xl text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">
            The Dutch iGaming Talent Platform
          </h2>
          <p className="text-muted-foreground text-lg mb-6">
            BettingJobs.nl is a niche recruitment platform for the Netherlands’ regulated betting and iGaming market. We connect Dutch-speaking professionals with licensed operators looking to grow locally.
          </p>
          <p className="text-muted-foreground">
            Whether you are hiring for the Dutch market or exploring your next move in iGaming, BettingJobs.nl helps connect the right people.
          </p>
        </div>
      </section>
    </>
  );
};

export default Home;