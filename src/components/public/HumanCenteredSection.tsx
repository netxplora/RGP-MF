import { Heart, Accessibility, TrendingUp, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import marketTrader from "@/assets/market-trader.png";

const pillars = [
  {
    icon: Heart,
    title: "Simplicity First",
    description: "No complex paperwork or hidden charges. We keep banking straightforward so you can focus on what matters — your family and your business.",
  },
  {
    icon: Accessibility,
    title: "Accessible to Everyone",
    description: "From market traders in Mile 1 to professionals in GRA, our services are designed to reach every corner of Rivers State through branches, agents, and digital channels.",
  },
  {
    icon: TrendingUp,
    title: "Financial Growth",
    description: "Whether you are saving for school fees, growing a small shop, or expanding a business, we provide the tools and guidance to help you move forward.",
  },
  {
    icon: Users,
    title: "Community Empowerment",
    description: "We reinvest in the communities we serve. Through micro-loans, agent banking, and financial literacy programs, we help build stronger neighborhoods.",
  },
];

export function HumanCenteredSection() {
  return (
    <section className="py-20 lg:py-28 bg-muted/30">
      <div className="container px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Visual/Content */}
          <div className="lg:w-1/2 relative">
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src={marketTrader} 
                alt="Nigerian market trader using RGP MF mobile banking" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
              <div className="absolute bottom-10 left-10 text-white">
                <p className="text-xl font-serif italic mb-2">"RGP MF understands the rhythm of my business. Banking has never been this simple."</p>
                <p className="font-bold uppercase tracking-widest text-xs">— Mrs. Cecilia, Market Trader in Port Harcourt</p>
              </div>
            </div>
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10" />
          </div>

          {/* Right Content */}
          <div className="lg:w-1/2">
            <div className="max-w-xl">
              <span className="text-primary font-bold text-xs uppercase tracking-[0.2em] mb-4 block">
                People-First Banking
              </span>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 font-serif leading-tight">
                Banking Designed <br />Around <span className="text-primary">You</span>
              </h2>
              <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
                At RGP MF, we believe banking should work for people — not the other way around. Every product, every branch, and every digital tool we build starts with one question: how does this make life better for our customers?
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
                {pillars.map(({ icon: Icon, title, description }) => (
<<<<<<< HEAD
                  <div key={title} className="group p-4 rounded-2xl transition-all duration-300 hover:bg-white hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20 border border-transparent">
=======
                  <div key={title} className="group">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                    <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center mb-4 group-hover:bg-primary transition-colors duration-300">
                      <Icon className="h-5 w-5 text-primary group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="font-bold text-foreground mb-2 text-base">{title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{description}</p>
                  </div>
                ))}
              </div>

              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider hover:gap-4 transition-all group"
              >
                Learn About Our Mission
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
