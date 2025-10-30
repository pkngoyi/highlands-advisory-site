import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="py-24">
        <div className="container mx-auto px-6 max-w-4xl">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-8 text-foreground">
            About McCarthy Highlands Corp
          </h1>
          
          <div className="space-y-8 text-lg text-muted-foreground leading-relaxed">
            <p>
              McCarthy Highlands Corp is a boutique, referral-only advisory firm serving businesses that demand excellence and confidentiality. We work exclusively with clients who come to us through trusted professional networks.
            </p>
            
            <p>
              Our team brings decades of global experience across corporate development, financing strategy, operations, and international expansion. We've advised businesses from emerging growth companies to established enterprises navigating complex strategic challenges.
            </p>
            
            <h2 className="font-serif text-3xl font-semibold text-foreground mt-12 mb-6">
              Our Approach
            </h2>
            
            <p>
              We believe that exceptional advisory work requires deep engagement and genuine partnership. That's why we limit our client roster and work only through referrals—ensuring we can dedicate the attention and expertise your business deserves.
            </p>
            
            <p>
              Our methodology combines rigorous analysis with practical execution. We don't just deliver plans; we help you implement them, standing alongside your team through critical transitions and growth phases.
            </p>
            
            <h2 className="font-serif text-3xl font-semibold text-foreground mt-12 mb-6">
              Global Experience, Local Commitment
            </h2>
            
            <p>
              Based in Edmonton, Alberta, we serve clients across North America and internationally. Our experience spans diverse industries, markets, and business models, giving us the perspective to see around corners and identify opportunities others might miss.
            </p>
            
            <p>
              Whether you're preparing for a major funding round, planning international expansion, or optimizing operations for the next phase of growth, we bring the strategic insight and hands-on support to help you succeed.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
