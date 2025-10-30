import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "We begin with a comprehensive assessment of your business, challenges, and objectives. Through in-depth conversations and analysis, we develop a clear understanding of where you are and where you need to go."
  },
  {
    number: "02",
    title: "Engagement & Retainer",
    description: "Once we've defined the scope and approach, we formalize our engagement through a clear retainer agreement. This ensures alignment on deliverables, timelines, and investment."
  },
  {
    number: "03",
    title: "Development",
    description: "Our team works closely with yours to develop strategies, frameworks, and deliverables. This is a highly collaborative phase where we leverage our expertise while incorporating your market knowledge and operational insights."
  },
  {
    number: "04",
    title: "Review & Finalize",
    description: "We present our work for your review and refinement. This iterative process ensures the final deliverables are exactly what you need to move forward with confidence."
  },
  {
    number: "05",
    title: "Execution Support",
    description: "Implementation is where strategy meets reality. We provide ongoing support to help you execute effectively, troubleshoot challenges, and adapt as circumstances evolve."
  }
];

const Process = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-foreground">
            Our Process
          </h1>
          <p className="text-xl text-muted-foreground mb-16 max-w-3xl">
            A structured approach designed to deliver clarity, quality, and results. Every engagement follows our proven five-step methodology.
          </p>
          
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-8">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full border-2 border-primary flex items-center justify-center">
                    <span className="font-serif text-2xl font-bold text-primary">
                      {step.number}
                    </span>
                  </div>
                </div>
                <div className="pt-2">
                  <h3 className="font-serif text-3xl font-semibold text-foreground mb-4">
                    {step.title}
                  </h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-16 p-8 bg-card border border-border rounded-lg">
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-4">
              Timeline & Flexibility
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Most engagements span 8-16 weeks, though timelines vary based on scope and complexity. We're committed to delivering quality work on schedule while remaining flexible enough to adapt to your evolving needs.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Process;
