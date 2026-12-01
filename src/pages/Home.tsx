import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroImage from "@/assets/boardroom-hero.jpg";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <div className="w-full h-full animate-hero-zoom">
              <img 
                src={heroImage} 
                alt="Executive boardroom" 
                className="w-full h-full object-cover opacity-70"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/40 to-background/80" />
          </div>
          
          <div className="relative z-10 container mx-auto px-6 text-center">
            <h1 className="font-serif text-5xl md:text-7xl font-bold mb-6 text-foreground">
              Strategy. Funding. Execution.
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-6 max-w-3xl mx-auto">
              Boutique advisory for businesses that need to move with confidence.
            </p>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-12 max-w-4xl mx-auto">
              McCarthy Highlands Corp is a boutique strategic advisory firm based in Edmonton, Alberta. We help businesses with business planning and corporate development, financing strategy and investor readiness, operational efficiency, international expansion and export advisory, and marketing and growth enablement. We work with a limited number of clients, most of whom come to us through referrals from trusted professional networks.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                <Link to="/contact">Request a Private Consultation</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/10">
                <Link to="/services">See Services</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Value Proposition */}
        <section className="py-24 bg-card">
          <div className="container mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center">
                <h3 className="font-serif text-2xl font-semibold text-primary mb-4">Strategic Clarity</h3>
                <p className="text-muted-foreground">
                  We cut through complexity to deliver actionable strategies aligned with your long-term vision.
                </p>
              </div>
              <div className="text-center">
                <h3 className="font-serif text-2xl font-semibold text-primary mb-4">Capital Readiness</h3>
                <p className="text-muted-foreground">
                  Position your business for investment with comprehensive planning and documentation support.
                </p>
              </div>
              <div className="text-center">
                <h3 className="font-serif text-2xl font-semibold text-primary mb-4">Operational Excellence</h3>
                <p className="text-muted-foreground">
                  Optimize operations and drive growth with proven frameworks and hands-on guidance.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-24">
          <div className="container mx-auto px-6 max-w-4xl">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-12 text-center text-foreground">
              Frequently Asked Questions
            </h2>
            <div className="space-y-10">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-primary mb-4">
                  What does McCarthy Highlands Corp do?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  McCarthy Highlands Corp is a boutique strategic advisory firm in Edmonton, Alberta. It advises on business planning, financing strategy and investor readiness, operational efficiency, international expansion and export, and marketing and growth.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-primary mb-4">
                  Who does the firm work with?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Businesses from emerging growth companies to established enterprises facing complex strategic challenges. The firm keeps a limited client roster and works mainly through referrals.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-primary mb-4">
                  How does an engagement work?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Every engagement follows a structured five-step process that begins with a discovery assessment and a formal retainer agreement.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-primary mb-4">
                  How is pricing set?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Each engagement is scoped to the client's needs, so pricing is discussed in consultation.
                </p>
              </div>
              <div>
                <h3 className="font-serif text-2xl font-semibold text-primary mb-4">
                  Where is the firm located?
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  McCarthy Highlands Corp is located at 121-9704 39 Avenue, Edmonton, Alberta, T6E 6M7.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container mx-auto px-6 text-center">
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">
              Ready to Move Forward?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help you achieve your strategic objectives.
            </p>
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
