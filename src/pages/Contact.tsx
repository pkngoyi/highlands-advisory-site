import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  company: z.string().trim().max(100),
  email: z.string().trim().email("Invalid email address").max(255),
  phone: z.string().trim().max(50),
  message: z.string().trim().min(1, "Message is required").max(2000),
});

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      contactSchema.parse(formData);
      setErrors({});
      
      toast({
        title: "Message sent",
        description: "We'll be in touch with you soon.",
      });
      
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(newErrors);
      }
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="py-24">
        <div className="container mx-auto px-6 max-w-5xl">
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6 text-foreground">
            Contact Us
          </h1>
          <p className="text-xl text-muted-foreground mb-16 max-w-3xl">
            Ready to discuss your strategic objectives? We're here to help.
          </p>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-foreground mb-8">
                Get in Touch
              </h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Address</h3>
                  <p className="text-muted-foreground">
                    121-9704 39 Avenue<br />
                    Edmonton, AB T6E 6M7<br />
                    Canada
                  </p>
                </div>
                
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Phone</h3>
                  <a 
                    href="tel:+15876541167" 
                    className="text-primary hover:underline"
                  >
                    +1 587-654-1167
                  </a>
                </div>
                
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Email</h3>
                  <a 
                    href="mailto:info@mccarthyhighlands.com" 
                    className="text-primary hover:underline"
                  >
                    info@mccarthyhighlands.com
                  </a>
                </div>
              </div>
              
              <div className="mt-12 p-6 bg-card border border-border rounded-lg">
                <h3 className="font-semibold text-foreground mb-3">
                  Referral-Only Advisory
                </h3>
                <p className="text-sm text-muted-foreground">
                  McCarthy Highlands Corp works exclusively through professional referrals. If you're reaching out without a referral, please mention how you learned about us.
                </p>
              </div>
            </div>
            
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Input
                    name="name"
                    placeholder="Name *"
                    value={formData.name}
                    onChange={handleChange}
                    className={errors.name ? "border-destructive" : ""}
                  />
                  {errors.name && (
                    <p className="text-sm text-destructive mt-1">{errors.name}</p>
                  )}
                </div>
                
                <div>
                  <Input
                    name="company"
                    placeholder="Company"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>
                
                <div>
                  <Input
                    name="email"
                    type="email"
                    placeholder="Email *"
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? "border-destructive" : ""}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive mt-1">{errors.email}</p>
                  )}
                </div>
                
                <div>
                  <Input
                    name="phone"
                    type="tel"
                    placeholder="Phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
                
                <div>
                  <Textarea
                    name="message"
                    placeholder="Message *"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    className={errors.message ? "border-destructive" : ""}
                  />
                  {errors.message && (
                    <p className="text-sm text-destructive mt-1">{errors.message}</p>
                  )}
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
