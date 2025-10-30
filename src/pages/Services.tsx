import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";

const services = [
  {
    title: "Business Planning & Corporate Development",
    description: "Comprehensive strategic planning, business model development, corporate restructuring, and growth strategy formulation. We help you build the roadmap for sustainable success.",
    priceRange: "Contact us for pricing"
  },
  {
    title: "Financing Strategy & Investor Readiness",
    description: "Capital structure planning, financial modeling, pitch deck development, and investor readiness assessments. We position your business to attract the right capital partners.",
    priceRange: "Contact us for pricing"
  },
  {
    title: "Operational Efficiency",
    description: "Process optimization, organizational design, performance management systems, and operational excellence initiatives. We help you do more with less.",
    priceRange: "Contact us for pricing"
  },
  {
    title: "International Expansion & Export Advisory",
    description: "Market entry strategy, export planning, cross-border operations, and international partnership development. We guide you through the complexities of global growth.",
    priceRange: "Contact us for pricing"
  },
  {
    title: "Marketing & Growth Enablement",
    description: "Go-to-market strategy, brand positioning, customer acquisition planning, and growth acceleration programs. We help you reach and convert your ideal customers.",
    priceRange: "Contact us for pricing"
  }
];

const Services = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="py-24">
        <div className="container mx-auto px-6 max-w-6xl">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-foreground">
            Our Services
          </h1>
          <p className="text-xl text-muted-foreground mb-16 max-w-3xl">
            Tailored advisory services designed to address your most critical strategic challenges. Each engagement is customized to your specific needs and objectives.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="p-8 bg-card border-border hover:border-primary/50 transition-colors">
                <h3 className="font-serif text-2xl font-semibold text-primary mb-4">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {service.description}
                </p>
                <p className="text-sm font-semibold text-primary">
                  {service.priceRange}
                </p>
              </Card>
            ))}
          </div>
          
          <div className="mt-16 p-8 bg-card border border-border rounded-lg">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
              Custom Engagements
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Every business is unique. If you need a combination of services or have specific requirements not listed above, we'll design a custom engagement tailored to your situation. Contact us to discuss your needs.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Services;
