import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";
import businessPlanImage from "@/assets/business-plan-article.jpg";

const Insights = () => {
  const sampleArticle = {
    id: 1,
    title: "The Importance of a Solid Business Plan",
    excerpt: "A well-crafted business plan is more than just a document—it's a strategic roadmap that guides decision-making, attracts investors, and positions your business for long-term success. Learn why every serious business needs a comprehensive plan.",
    date: "2025-10-15",
    image: businessPlanImage,
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center bg-gradient-to-b from-background via-background to-card">
        <div className="container mx-auto px-6 text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-primary mb-6">
            Insights & Articles
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore our thought leadership on strategic business planning, funding strategies, 
            and corporate advisory insights from our team of experienced consultants.
          </p>
        </div>
      </section>

      {/* Articles Section */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-12">
            Featured Insights
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Sample Article Card */}
            <Card className="overflow-hidden border-border hover:border-primary/50 transition-colors group">
              <div className="aspect-video overflow-hidden bg-muted">
                <img 
                  src={sampleArticle.image} 
                  alt="Business planning documents and strategy charts on executive desk"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                  <Calendar className="h-4 w-4" />
                  <time dateTime={sampleArticle.date}>
                    {new Date(sampleArticle.date).toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </time>
                </div>
                <CardTitle className="text-2xl font-serif text-primary group-hover:text-primary/80 transition-colors">
                  {sampleArticle.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed mb-6">
                  {sampleArticle.excerpt}
                </CardDescription>
                <Button variant="link" className="p-0 h-auto text-primary" asChild>
                  <Link to="#">
                    Read More →
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Placeholder Card */}
            <Card className="overflow-hidden border-border border-dashed">
              <div className="aspect-video bg-muted flex items-center justify-center">
                <div className="text-center p-8">
                  <p className="text-muted-foreground">More articles coming soon</p>
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-2xl font-serif text-muted-foreground/50">
                  Coming Soon
                </CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  We're preparing more insights on funding strategies, international expansion, 
                  and operational excellence. Check back soon for new thought leadership articles.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Coming Soon Banner */}
      <section className="py-16 bg-card border-y border-border">
        <div className="container mx-auto px-6 text-center max-w-3xl">
          <h2 className="font-serif text-3xl font-semibold text-foreground mb-4">
            More Insights Coming Soon
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Our team is developing comprehensive articles on strategic planning, 
            capital raising, market entry strategies, and more. Follow us for updates 
            or <Link to="/contact" className="text-primary hover:text-primary/80 transition-colors">
              reach out directly
            </Link> to discuss your specific challenges.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Insights;
