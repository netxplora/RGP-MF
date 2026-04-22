import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Smartphone, Zap, ArrowRight, Phone } from "lucide-react";
import heroHome from "@/assets/hero-home.png";
import Logo from "./Logo";

const badges = [
  { icon: ShieldCheck, label: "Secure Banking" },
  { icon: Smartphone, label: "Digital Banking" },
  { icon: Zap, label: "Fast Approval" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden h-[520px] md:h-[620px] lg:h-[700px] flex items-center">
      <img src={heroHome} alt="RGP MF digital banking" className="absolute inset-0 w-full h-full object-cover" width={1920} height={800} />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/20" />
      <div className="container relative z-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4 mb-6 animate-fade-in group">
            <Logo showText={false} className="h-10 lg:h-12 bg-white/10 backdrop-blur-md p-2 rounded-xl border border-white/20" />
            <span className="bg-white/10 backdrop-blur-sm text-white text-xs font-medium px-4 py-1.5 rounded-full border border-white/20">
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              🏦 River Growth Pathway Microfinance
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6 animate-fade-in">
            <span className="text-secondary">Empowering</span> Rivers State <br />Through Smart Financial Growth
<<<<<<< HEAD
=======
=======
              🏦 Rivers State's Premier Microfinance Bank
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight mb-6 animate-fade-in">
            Empowering Rivers State <br />Through Smart Financial Growth
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed max-w-lg animate-fade-in" style={{ animationDelay: "0.1s" }}>
            Experience seamless digital banking with RGP MF. Save, borrow, and grow your business with confidence in our community.
          </p>
          <div className="flex flex-wrap gap-4 mb-12 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <Button size="lg" variant="hero-outline" asChild>
              <Link to="/contact" className="gap-2">Get Started <ArrowRight className="h-4 w-4" /></Link>
            </Button>
            <Button size="lg" variant="accent" asChild>
              <Link to="/loans">Apply for Loan</Link>
            </Button>
            <Button size="lg" variant="hero-outline" asChild>
              <Link to="/contact" className="gap-2"><Phone className="h-4 w-4" /> Contact Bank</Link>
            </Button>
          </div>
          <div className="flex flex-wrap gap-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
            {badges.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2 text-white/70">
                <Icon className="h-5 w-5" />
                <span className="text-sm font-medium">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
