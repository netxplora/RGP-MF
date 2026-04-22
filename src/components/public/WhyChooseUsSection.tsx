import { Users, Zap, Headphones, Lock, Smartphone, TrendingUp } from "lucide-react";

const reasons = [
  { 
    icon: Users, 
    title: "Banking for Everyday People", 
    description: "We've removed the barriers to banking. Our products are designed for the market trader, the student, and the professional alike." 
  },
  { 
    icon: Zap, 
    title: "Easy Account Opening", 
    description: "Start your banking journey in minutes. With minimal documentation and instant processing, you can get an account on the go." 
  },
  { 
    icon: Headphones, 
    title: "Fast & Reliable Support", 
    description: "Our team is always ready to help. Whether in-branch or via our digital channels, we provide swift solutions to your needs." 
  },
  { 
    icon: Users, 
    title: "Community Focused", 
    description: "We are deeply rooted in Rivers State. Every loan and service we provide aims to grow our local community and empower families." 
  },
  { 
    icon: Lock, 
    title: "Secure Digital Presence", 
    description: "Rest easy knowing your money is safe. We use enterprise-grade encryption to protect every transaction and personal detail." 
  },
  { 
    icon: TrendingUp, 
    title: "Financial Growth Support", 
    description: "We don't just store money; we grow it. Our advisory services and high-interest savings are built to boost your financial path." 
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="py-24 bg-surface">
      <div className="container px-4">
        <div className="text-center mb-16">
          <p className="text-sm font-bold text-primary uppercase tracking-[0.2em] mb-4">Why Choose RGP MF</p>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-foreground mb-4 leading-tight">Banking You Can <span className="text-primary italic">Trust</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg leading-relaxed">
            Discover the human-centered approach that sets us apart. We build banking solutions around your life, not the other way around.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {reasons.map(({ icon: Icon, title, description }) => (
<<<<<<< HEAD
            <div key={title} className="text-center group p-6 rounded-3xl hover:bg-white border border-transparent hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300">
=======
            <div key={title} className="text-center group p-6 rounded-3xl hover:bg-white hover:shadow-xl transition-all duration-300">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <div className="h-16 w-16 rounded-[1.5rem] bg-primary/5 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors duration-300">
                <Icon className="h-8 w-8 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-bold text-foreground mb-3 text-xl font-serif">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
