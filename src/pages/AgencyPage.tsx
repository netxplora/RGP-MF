import { Smartphone, Store, Calculator, TrendingUp, Users, ShieldCheck, ArrowRight, CheckCircle2, QrCode, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/public/PageHero";
import heroAgency from "@/assets/hero-agency.png";
import posTerminal from "@/assets/pos-terminal.png";

const agentBenefits = [
  {
    icon: TrendingUp,
    title: "Earn Commisions",
    description: "Earn high commissions on every cash-in, cash-out, bill payment, and account opening performed at your location.",
  },
  {
    icon: Store,
    title: "Drive Foot Traffic",
    description: "Attract more customers to your existing business by providing essential banking services to your neighborhood.",
  },
  {
    icon: Calculator,
    title: "Low Starting Capital",
    description: "Start your banking entrepreneurship journey with minimal overhead and zero hidden recurring fees.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Technology",
    description: "Robust, bank-grade infrastructure that ensures every transaction is safe, recorded, and instantly settled.",
  },
];

const posFeatures = [
  "4G High-Speed Connectivity",
  "Long-Lasting Battery Life",
  "Multiple Payment Modes (Card, Transfer, QR)",
  "Instant Settlement to RGP MF Account",
  "Daily Transaction Statement Exports",
  "Dedicated 24/7 Agent Support Line"
];

const AgencyPage = () => {
  return (
    <div className="bg-background min-h-screen">
      <PageHero 
        title="Banking in Your Neighborhood" 
        description="Empowering local entrepreneurs to bring essential banking services closer to every community in Rivers State." 
        image={heroAgency} 
      />

      <section className="py-24">
        <div className="container px-4">
          <div className="max-w-3xl mb-16 text-center mx-auto">
            <span className="text-secondary font-bold text-xs uppercase tracking-[0.2em] mb-4 block">Agency & POS Services</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-serif">Empowering the RGP MF Agent Network</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We believe that banking should be within walking distance for everyone. Our Agency Banking model turns your store or office into a mini-bank, helping you grow your income while serving your community.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {agentBenefits.map((item, idx) => (
<<<<<<< HEAD
              <div key={idx} className="group p-8 rounded-3xl bg-card border border-border/50 transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
              <div key={idx} className="group p-8 rounded-3xl bg-card border border-border/50 hover:border-primary/20 hover:shadow-xl transition-all duration-300">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <item.icon className="h-6 w-6 text-primary group-hover:text-white" />
                </div>
                <h3 className="font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container px-4">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2 relative">
               <div className="relative z-10 bg-surface rounded-[3rem] shadow-2xl overflow-hidden aspect-[4/3] flex items-center justify-center">
                  <img src={posTerminal} alt="River Growth Pathway Microfinance POS Terminal" className="object-cover w-full h-full" />
               </div>
               {/* Floating Badge */}
               <div className="absolute -bottom-10 -right-10 bg-primary text-white p-8 rounded-[2rem] shadow-2xl z-20 hidden md:block border-4 border-background animate-bounce-subtle">
                  <p className="text-[10px] font-bold uppercase tracking-widest mb-1">Instant Payout</p>
                  <p className="text-3xl font-bold">₦0.00</p>
                  <p className="text-xs opacity-60">Settlement Fees</p>
               </div>
            </div>
            
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-8 font-serif leading-tight">Advanced Point of Sale (POS) Solutions</h2>
              <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                Take the guesswork out of payments. Our customized POS devices are built for speed and reliability, ensuring you never lose a sale due to downtime or network issues.
              </p>
              
              <div className="space-y-4 mb-12">
                {posFeatures.map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-4 text-foreground font-bold group">
                    <div className="h-6 w-6 rounded-full bg-secondary/10 flex items-center justify-center group-hover:bg-secondary transition-colors">
                      <CheckCircle2 className="h-4 w-4 text-secondary group-hover:text-white" />
                    </div>
                    {feature}
                  </div>
                ))}
              </div>

              <Button size="lg" className="h-14 px-10 rounded-2xl shadow-xl shadow-primary/20 group">
                Apply for POS Terminal <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container px-4 text-center">
          <div className="max-w-4xl mx-auto space-y-12">
             <h2 className="text-4xl md:text-6xl font-bold font-serif">How to Start</h2>
             <div className="grid md:grid-cols-3 gap-12 text-left">
                {[
                   { step: "01", title: "Apply Online", text: "Complete the easy agent application form through our website or visit any RGP MF branch." },
                   { step: "02", title: "KYC Review", text: "Provide basic business documentation for a quick 24-hour verification by our team." },
                   { step: "03", title: "Get Deployed", text: "Receive your toolkit, POS device, and training. You're ready to start earning!" },
                ].map((item, idx) => (
<<<<<<< HEAD
                   <div key={idx} className="relative p-8 rounded-3xl bg-surface border border-border transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
                   <div key={idx} className="relative p-8 rounded-3xl bg-surface border border-border">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                      <span className="text-5xl font-black text-primary/5 absolute top-4 right-8 select-none">{item.step}</span>
                      <h4 className="text-xl font-bold text-foreground mb-4">{item.title}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
                   </div>
                ))}
             </div>
             
             <div className="pt-12">
<<<<<<< HEAD
                <div className="p-12 rounded-[3.5rem] bg-[#0A2342] text-white relative overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8 transition-all duration-300 hover:border-secondary/30 hover:shadow-2xl hover:shadow-secondary/20">
=======
                <div className="p-12 rounded-[3.5rem] bg-[#0A2342] text-white relative overflow-hidden text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-8">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                   <div className="relative z-10">
                      <h3 className="text-3xl font-bold mb-4">Join 2,500+ Active Agents</h3>
                      <p className="text-white/60">Become a pillar of financial inclusion in Rivers State.</p>
                   </div>
                   <Button size="lg" className="h-14 truncate px-10 rounded-2xl bg-secondary hover:bg-secondary/90 text-foreground font-bold shadow-xl shadow-secondary/20 relative z-10">
                      Start Agent Application
                   </Button>
                   <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32" />
                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AgencyPage;
