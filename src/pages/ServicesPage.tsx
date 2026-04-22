import { Wallet, Banknote, TrendingUp, Smartphone, Store, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/public/PageHero";
import heroServices from "@/assets/hero-services.png";

const services = [
  { icon: Wallet, title: "Smart Savings", description: "Secure your future with RGP MF's range of savings plans. From daily savings for micro-traders to fixed deposits for long-term wealth, we offer up to 12% interest per annum to help your money grow faster.", highlights: ["Daily & Weekly Savings", "Fixed Deposit (3-12 months)", "Target Savings for Specific Goals"], link: "/savings" },
  { icon: Banknote, title: "Checking & Daily Banking", description: "Experience zero-hassle banking with our checking accounts. No hidden maintenance fees, free debit cards, and instant access to your funds through our digital channels and branch network.", highlights: ["Basic Checking for Students", "Premium Personal Accounts", "Corporate Checking for SMEs"], link: "/checking" },
  { icon: TrendingUp, title: "Growth Loans", description: "We believe in your dreams. Our loan products are designed to support personal needs and business expansion with minimal documentation and disbursement within 24-48 hours.", highlights: ["Personal/Salary-based Loans", "Sime/Business Micro Loans", "Agricultural Funding"], link: "/loans" },
  { icon: Smartphone, title: "Digital Channels", description: "Bank on your own terms. Our secure mobile and USSD channels allow you to transfer money, pay bills, and purchase utilities from any device, anywhere, 24/7.", highlights: ["USSD Banking (*123#)", "Secure Mobile App", "Web Banking Portal"], link: "/digital-banking" },
  { icon: Store, title: "Agency & POS Services", description: "Bring banking closer to your community or simplify your business payments. Our agent network and POS terminals make it easy to deposit, withdraw, and accept card payments.", highlights: ["Cash-in/Cash-out Agents", "Instant POS Settlement", "Bill Payment Points"], link: "/services" },
  { icon: Briefcase, title: "Corporate Solutions", description: "Specialized financial management for organizations and cooperatives. We provide payroll processing, bulk payment solutions, and dedicated account management.", highlights: ["Payroll Management", "Cooperative Funding", "Bulk Payment Solutions"], link: "/services" },
];

const ServicesPage = () => {
  return (
    <>
      <PageHero 
        title="Our Financial Solutions" 
        description="Empowering individuals, families, and businesses with reliable financial tools built for local needs and digital speed." 
        image={heroServices} 
      />

      <section className="py-20">
        <div className="container">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Comprehensive Services</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Banking Tailored to You</h2>
            <p className="text-muted-foreground">Whether you are growing a small business or saving for your first home, RGP MF has the right financial product to get you there.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map(({ icon: Icon, title, description, highlights, link }) => (
<<<<<<< HEAD
              <div key={title} className="bg-card rounded-xl p-8 border transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
              <div key={title} className="bg-card rounded-xl p-8 border hover:shadow-lg transition-all duration-300">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">{description}</p>
                <ul className="space-y-2 mb-6">
                  {highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2 text-xs font-medium text-foreground/80">
                      <div className="h-1 w-1 rounded-full bg-primary" />
                      {h}
                    </li>
                  ))}
                </ul>
                <Button variant="outline" size="sm" className="w-full" asChild>
                  <Link to={link}>View Details</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white overflow-hidden">
        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Financial Inclusion for Everyone</h2>
              <p className="text-white/80 text-lg mb-8 leading-relaxed">
                At RGP MF, we believe that financial stability should not be a luxury. We have designed our services to meet people where they are, from the market stall to the corporate office.
              </p>
              <div className="space-y-6">
                {[
                  { title: "For Individuals", desc: "Build a safety net and manage daily life with ease." },
                  { title: "For Micro-Entrepreneurs", desc: "Access the capital needed to buy stock and inventory." },
                  { title: "For Cooperatives", desc: "Scale the collective impact of your group members." },
                ].map(({ title, desc }) => (
                  <div key={title} className="flex gap-4">
                    <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center shrink-0">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-1">{title}</h4>
                      <p className="text-white/60 text-sm">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
<<<<<<< HEAD
              <div className="bg-white/10 backdrop-blur-3xl rounded-3xl p-8 border border-white/20 transition-all duration-300 hover:border-secondary/30 hover:shadow-2xl hover:shadow-secondary/20">
=======
              <div className="bg-white/10 backdrop-blur-3xl rounded-3xl p-8 border border-white/20">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <blockquote className="text-2xl font-light italic mb-6">
                  "RGP MF didn't just give me a loan; they gave me a path to expand my grocery store. Today, I employ three people and serve my entire neighborhood."
                </blockquote>
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 rounded-full bg-secondary" />
                  <div>
                    <div className="font-bold">Mrs. Adebayo</div>
                    <div className="text-sm text-white/60">SME Licensee, Port Harcourt</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
