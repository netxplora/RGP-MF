import { Link } from "react-router-dom";
import { CreditCard, Wifi, Globe, Smartphone, ShieldCheck, Zap, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import atmCardImg from "@/assets/atm-card.png";

const cardFeatures = [
  { icon: Globe, title: "Nationwide ATM Access", description: "Withdraw cash from any ATM across Nigeria with zero hassle." },
  { icon: ShieldCheck, title: "Secure Chip Enabled", description: "EMV chip technology protects every transaction you make." },
  { icon: Wifi, title: "Contactless Payments", description: "Tap and pay at supported terminals for faster checkout." },
  { icon: CreditCard, title: "Online Payments", description: "Shop securely on any website or app that accepts card payments." },
  { icon: Zap, title: "Instant Card Issuance", description: "Walk into any branch and get your card activated the same day." },
  { icon: Smartphone, title: "Mobile Integration", description: "Manage your card, set limits, and track spending from the RGP MF app." },
];

export function ATMCardSection() {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-br from-[#0A1A2F] via-[#0F2847] to-[#0A1A2F] text-white overflow-hidden">
      <div className="container px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Card Visual */}
          <div className="lg:w-5/12 relative flex justify-center">
            <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
            <div className="absolute -bottom-16 -right-16 w-56 h-56 bg-secondary/15 rounded-full blur-[80px]" />
            <div className="relative z-10 w-full max-w-md">
              <img
                src={atmCardImg}
                alt="RGP MF Premium Debit Card"
                className="w-full h-auto drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          </div>

          {/* Content */}
          <div className="lg:w-7/12">
            <span className="text-secondary font-bold text-xs uppercase tracking-[0.2em] mb-4 block">
              ATM & Debit Cards
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 font-serif leading-tight">
              Smart Banking with Your <span className="text-secondary">RGP MF</span> Debit Card
            </h2>
            <p className="text-white/60 text-lg mb-10 leading-relaxed max-w-xl">
              Access your money anytime, anywhere with secure and convenient debit cards designed for everyday banking. Pay bills, shop online, or withdraw cash — all with one card.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
              {cardFeatures.map(({ icon: Icon, title, description }) => (
                <div key={title} className="flex items-start gap-4 group">
                  <div className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-5 w-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white mb-1">{title}</h4>
                    <p className="text-white/40 text-xs leading-relaxed">{description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 rounded-2xl bg-secondary hover:bg-secondary/90 text-foreground font-bold shadow-xl shadow-secondary/20 group" asChild>
                <Link to="/contact">
                  Request Card <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="h-14 px-8 rounded-2xl border-white/20 text-white hover:bg-white/10 font-bold" asChild>
                <Link to="/services">
                  Learn More
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
