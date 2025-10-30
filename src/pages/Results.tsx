import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";

const Results = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-foreground">
            Client Results
          </h1>
          <p className="text-xl text-muted-foreground mb-16 max-w-3xl">
            Due to the confidential nature of our client relationships, we share results only with prospective clients during consultation discussions.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 bg-card border-border">
              <div className="mb-4">
                <span className="inline-block px-4 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                  Technology Sector
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Series A Preparation
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Comprehensive investor readiness program including financial modeling, pitch development, and strategic positioning. Client successfully raised target capital within 6 months.
              </p>
            </Card>

            <Card className="p-8 bg-card border-border">
              <div className="mb-4">
                <span className="inline-block px-4 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                  Manufacturing
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
                International Expansion
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Market entry strategy and operational planning for expansion into three new international markets. Client achieved profitability in target markets ahead of schedule.
              </p>
            </Card>

            <Card className="p-8 bg-card border-border">
              <div className="mb-4">
                <span className="inline-block px-4 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                  Professional Services
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Operational Transformation
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Complete organizational redesign and process optimization program. Client reduced operational costs by 30% while improving service delivery metrics.
              </p>
            </Card>

            <Card className="p-8 bg-card border-border">
              <div className="mb-4">
                <span className="inline-block px-4 py-1 bg-primary/10 text-primary text-sm font-semibold rounded-full">
                  Consumer Products
                </span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
                Growth Strategy
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Comprehensive go-to-market strategy and customer acquisition planning. Client tripled revenue within 18 months while maintaining healthy unit economics.
              </p>
            </Card>
          </div>
          
          <div className="mt-16 p-8 bg-card border border-primary/20 rounded-lg text-center">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
              Learn More About Our Work
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              During a private consultation, we can discuss specific case studies relevant to your industry and situation, along with detailed outcomes and methodologies.
            </p>
            <a 
              href="/contact" 
              className="inline-block px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-md hover:bg-primary/90 transition-colors"
            >
              Request a Consultation
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Results;
