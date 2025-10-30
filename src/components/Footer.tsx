const Footer = () => {
  return (
    <footer className="border-t border-border bg-card py-12">
      <div className="container mx-auto px-6">
        <div className="mb-8">
          <h3 className="font-serif text-2xl font-semibold text-primary mb-4">
            McCarthy Highlands Corp
          </h3>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl">
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                121-9704 39 Avenue<br />
                Edmonton, AB T6E 6M7
              </p>
              <p className="text-sm text-muted-foreground">
                Phone: <a href="tel:+15876541167" className="hover:text-primary transition-colors">+1 587-654-1167</a><br />
                Email: <a href="mailto:info@mccarthyhighlands.com" className="hover:text-primary transition-colors">info@mccarthyhighlands.com</a>
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border pt-8">
          <p className="text-xs text-muted-foreground leading-relaxed max-w-4xl">
            McCarthy Highlands Corp provides strategic advisory services only. We do not act as a broker or dealer and do not raise capital. All funding-related services are limited to planning, documentation, and readiness support.
          </p>
          <p className="text-xs text-muted-foreground mt-4">
            © {new Date().getFullYear()} McCarthy Highlands Corp. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
