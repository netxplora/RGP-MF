import { Smartphone, Globe, Hash, CreditCard, ShieldCheck, Zap, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const digitalFeatures = [
  { 
    icon: Smartphone, 
    title: "Mobile Banking", 
    description: "Our state-of-the-art mobile app allows you to transfer funds, pay bills, and manage your accounts instantly from your smartphone.", 
    link: "/digital-banking" 
  },
  { 
    icon: Globe, 
    title: "Internet Banking", 
    description: "Securely access your accounts from any browser. Perfect for business owners managing payroll and corporate transactions.", 
    link: "/digital-banking" 
  },
  { 
    icon: Hash, 
    title: "USSD Banking", 
    description: "No data? No problem. Dial *123# to check balances, transfer money, and buy airtime even on basic feature phones.", 
    link: "/digital-banking" 
  },
  { 
    icon: CreditCard, 
    title: "ATM & Cards", 
    description: "Naira debit cards with nationwide acceptance. Withdraw cash and pay at POS terminals across the country with ease.", 
    link: "/digital-banking" 
  },
  { 
    icon: ShieldCheck, 
    title: "Secure Access", 
    description: "Multi-factor authentication and biometric security ensure your digital transactions are protected around the clock.", 
    link: "/digital-banking" 
  },
];

export function FeaturesSection() {
  return (
    <section className="py-24 bg-surface/50 border-y">
      <div className="container">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-16 px-4 gap-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Digital Banking Suite</p>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6 leading-tight">
              Banking at Your <span className="text-primary italic">Fingertips</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We've built a robust digital ecosystem that ensures every Rivers State resident can access premium banking services anytime, anywhere.
            </p>
          </div>
          <Link to="/digital-banking" className="hidden lg:flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-widest hover:gap-4 transition-all pb-2">
            View All Channels <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {digitalFeatures.map(({ icon: Icon, title, description, link }) => (
            <Link 
              key={title} 
              to={link}
<<<<<<< HEAD
              className="group bg-white p-10 rounded-[2.5rem] border border-border/50 shadow-sm hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300 relative flex flex-col justify-between"
=======
              className="group bg-white p-10 rounded-[2.5rem] border border-border/50 shadow-sm hover:shadow-2xl hover:shadow-primary/5 transition-all duration-300 relative flex flex-col justify-between"
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
            >
              <div>
                <div className="h-14 w-14 rounded-2xl bg-primary/5 flex items-center justify-center mb-8 group-hover:bg-primary transition-colors duration-300">
                  <Icon className="h-7 w-7 text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4 font-serif">{title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-8 text-sm">{description}</p>
              </div>
              
              <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider group-hover:gap-4 transition-all">
                Explore Channel <ChevronRight className="h-4 w-4" />
              </div>
            </Link>
          ))}
          
          <div className="bg-primary p-10 rounded-[2.5rem] flex flex-col justify-center items-center text-center text-white space-y-6">
            <div className="h-16 w-16 rounded-full bg-white/20 flex items-center justify-center">
              <ShieldCheck className="h-8 w-8" />
            </div>
            <h3 className="text-2xl font-bold font-serif leading-tight">Securing Your Digital Future</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Experience the gold standard in digital security and convenience with RGP MF.
            </p>
            <Link to="/contact" className="px-8 py-3 bg-white text-primary rounded-xl font-bold text-sm uppercase tracking-widest hover:bg-secondary hover:text-white transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
