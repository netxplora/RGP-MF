import { Star } from "lucide-react";

const testimonials = [
  { 
    name: "Adebayo Johnson", 
    role: "SME Owner, Port Harcourt", 
    image: "https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?q=80&w=256&h=256&auto=format&fit=crop",
    text: "RGP MF helped me scale my distribution business with their extremely fast loan process. Their digital banking gives me complete control over my daily transactions." 
  },
  { 
    name: "Chioma Okafor", 
    role: "Educator, Obio-Akpor", 
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?q=80&w=256&h=256&auto=format&fit=crop",
    text: "Saving towards my goals has never been easier. The mobile banking capabilities provided by RGP MF are unmatched in convenience and security." 
  },
  { 
    name: "Ibrahim Musa", 
    role: "Market Trader, Rivers State", 
    image: "https://images.unsplash.com/photo-1506272517358-ee31f3113ddb?q=80&w=256&h=256&auto=format&fit=crop",
    text: "Their community-focused approach to banking means I get dedicated support whenever I need it. The agent network is always accessible for my daily deposits." 
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 bg-surface">
      <div className="container">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Testimonials</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 font-serif">What Our Customers Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(({ name, role, text, image }) => (
<<<<<<< HEAD
            <div key={name} className="bg-card rounded-2xl p-8 border shadow-sm flex flex-col h-full transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
            <div key={name} className="bg-card rounded-2xl p-8 border shadow-sm flex flex-col h-full hover:shadow-md transition-shadow">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <div className="flex items-center gap-4 mb-6">
                <div className="h-14 w-14 rounded-full overflow-hidden border-2 border-primary/10 shadow-inner shrink-0">
                  <img src={image} alt={name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <div>
                  <p className="font-bold text-foreground text-sm">{name}</p>
                  <p className="text-xs text-primary font-medium">{role}</p>
                </div>
              </div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                ))}
              </div>
              
              <p className="text-[15px] text-muted-foreground leading-relaxed flex-grow italic">
                "{text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

