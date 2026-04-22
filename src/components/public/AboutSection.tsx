import { Target, Eye, Heart } from "lucide-react";

const values = [
  { icon: Target, title: "Our Mission", description: "To provide accessible and affordable financial services that empower the people of Rivers State to achieve sustainable economic growth." },
  { icon: Eye, title: "Our Vision", description: "To be the leading microfinance institution driving financial inclusion and community development across Rivers State." },
  { icon: Heart, title: "Core Values", description: "Integrity, Innovation, Customer Focus, Community Impact, and Transparency guide everything we do." },
];

export function AboutSection() {
  return (
    <section className="py-20 bg-surface">
      <div className="container">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">About RGP MF</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Your Trusted Financial Partner</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            River Growth Pathway Microfinance (RGP MF) has been serving communities by providing innovative financial solutions tailored to the needs of individuals and small businesses in Rivers State.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map(({ icon: Icon, title, description }) => (
<<<<<<< HEAD
            <div key={title} className="bg-card rounded-xl p-8 shadow-sm border transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
            <div key={title} className="bg-card rounded-xl p-8 shadow-sm border hover:shadow-md transition-shadow">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
