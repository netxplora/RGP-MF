import { Building2, Briefcase, BarChart3, ShieldCheck, Users, Globe, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/public/PageHero";
import heroCorporate from "@/assets/hero-corporate.png";

const solutions = [
  {
    icon: Building2,
    title: "Corporate Lending",
    description: "Tailored debt financing and revolving credit lines to fuel your large-scale expansion projects and infrastructure development.",
  },
  {
    icon: Briefcase,
    title: "Payroll Management",
    description: "Automated, secure, and compliant payroll solutions for organizations with high-volume staff requirements across Rivers State.",
  },
  {
    icon: BarChart3,
    title: "Treasury Services",
    description: "Optimize your institutional liquidity with our sophisticated cash management and short-term investment vehicles.",
  },
  {
    icon: ShieldCheck,
    title: "Institutional Insurance",
    description: "Comprehensive risk management framework to protect your corporate assets and provide employee benefit coverage.",
  },
];

const benefits = [
  "Dedicated Relationship Management",
  "Customized Credit Structures",
  "Priority Transaction Processing",
  "Institutional Web Banking Portal",
  "Multi-currency Account Support",
  "Supply Chain Finance Options"
];

const CorporatePage = () => {
  return (
    <div className="bg-background min-h-screen">
      <PageHero 
        title="Institutional Excellence" 
        description="Empowering the engines of growth in Rivers State with sophisticated corporate banking and treasury solutions." 
        image={heroCorporate} 
      />

      <section className="py-24">
        <div className="container px-4">
          <div className="max-w-3xl mb-16">
            <span className="text-secondary font-bold text-xs uppercase tracking-[0.2em] mb-4 block">Corporate Solutions</span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-serif">Tailored for Large Enterprises</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At RGP MF, we understand that large-scale organizations require more than just standard banking. We provide a partnership built on deep local market insight and institutional-grade financial intelligence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {solutions.map((item, idx) => (
<<<<<<< HEAD
              <div key={idx} className="group p-8 md:p-12 rounded-[2.5rem] bg-card border border-border/50 transition-all duration-500 hover:border-secondary/30 hover:shadow-2xl hover:shadow-secondary/20">
=======
              <div key={idx} className="group p-8 md:p-12 rounded-[2.5rem] bg-card border border-border/50 hover:border-primary/20 hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500">
                  <item.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-4 font-serif">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed mb-8">{item.description}</p>
                <Button variant="ghost" className="p-0 h-auto text-primary font-bold group-hover:translate-x-1 transition-transform">
                  Request consultation <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-muted/30">
        <div className="container px-4">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-8 font-serif">The RGP MF Corporate Advantage</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {benefits.map((benefit, idx) => (
<<<<<<< HEAD
                  <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border transition-all duration-300 hover:border-secondary/30 hover:shadow-lg hover:shadow-secondary/20">
=======
                  <div key={idx} className="flex items-center gap-4 p-4 rounded-2xl bg-card border border-border">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                    <CheckCircle2 className="h-6 w-6 text-emerald-500 shrink-0" />
                    <span className="text-sm font-bold text-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:w-1/2 w-full aspect-square bg-slate-900 rounded-[3rem] p-10 relative overflow-hidden flex items-center justify-center">
               <div className="absolute inset-0 opacity-20">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-primary/40 rounded-full blur-[100px]" />
                 <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/40 rounded-full blur-[100px]" />
               </div>
               <div className="relative z-10 text-center space-y-8">
                  <div className="h-20 w-20 bg-white/10 backdrop-blur-md rounded-[2rem] border border-white/20 flex items-center justify-center mx-auto shadow-2xl">
                    <Users className="h-10 w-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-white">Trust of over 500+ Institutions</h3>
                  <p className="text-white/60">From oil and gas subsidiaries to major logistics hubs in Port Harcourt, we fuel the growth of Rivers State's industrial landscape.</p>
                  <Button size="lg" className="h-14 truncate px-10 rounded-2xl bg-secondary hover:bg-secondary/90 text-foreground font-bold shadow-xl shadow-secondary/20">
                    Partner with us today
                  </Button>
               </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container px-4">
           <div className="p-12 md:p-20 rounded-[4rem] bg-[#0A2342] text-white overflow-hidden relative">
              <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
                 <div>
                    <h2 className="text-4xl md:text-6xl font-bold mb-8 font-serif">Ready to scale your institutional operations?</h2>
                    <p className="text-white/60 text-lg mb-10 leading-relaxed">Our relationship managers are standing by to design a customized financial ecosystem for your organization.</p>
                    <div className="flex flex-wrap gap-4">
                       <Button size="lg" className="h-14 px-10 rounded-2xl bg-primary shadow-xl shadow-primary/20">Speak with an Expert</Button>
                       <Button variant="outline" size="lg" className="h-14 px-10 rounded-2xl border-white/20 hover:bg-white/10">Download Brochure</Button>
                    </div>
                 </div>
                 <div className="hidden lg:block">
                    <div className="grid grid-cols-2 gap-6">
                       <div className="space-y-6 pt-12">
<<<<<<< HEAD
                          <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 p-8 flex flex-col justify-center text-center transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
                             <p className="text-3xl font-bold">24H</p>
                             <p className="text-xs text-secondary uppercase font-bold tracking-widest mt-2">Decision Speed</p>
                          </div>
                          <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 p-8 flex flex-col justify-center text-center transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
                          <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 p-8 flex flex-col justify-center text-center">
                             <p className="text-3xl font-bold">24H</p>
                             <p className="text-xs text-secondary uppercase font-bold tracking-widest mt-2">Decision Speed</p>
                          </div>
                          <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 p-8 flex flex-col justify-center text-center">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                             <p className="text-3xl font-bold">2.5%</p>
                             <p className="text-xs text-secondary uppercase font-bold tracking-widest mt-2">Starting Rates</p>
                          </div>
                       </div>
                       <div className="space-y-6">
<<<<<<< HEAD
                          <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 p-8 flex flex-col justify-center text-center transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
                             <p className="text-3xl font-bold">₦100M+</p>
                             <p className="text-xs text-secondary uppercase font-bold tracking-widest mt-2">Facility Limits</p>
                          </div>
                          <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 p-8 flex flex-col justify-center text-center transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
                          <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 p-8 flex flex-col justify-center text-center">
                             <p className="text-3xl font-bold">₦100M+</p>
                             <p className="text-xs text-secondary uppercase font-bold tracking-widest mt-2">Facility Limits</p>
                          </div>
                          <div className="aspect-square bg-white/5 rounded-3xl border border-white/10 p-8 flex flex-col justify-center text-center">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                             <p className="text-3xl font-bold">Global</p>
                             <p className="text-xs text-secondary uppercase font-bold tracking-widest mt-2">Settlements</p>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
              <Globe className="absolute -bottom-24 -right-24 h-[500px] w-[500px] text-white/[0.03] animate-pulse-slow" />
           </div>
        </div>
      </section>
    </div>
  );
};

export default CorporatePage;
