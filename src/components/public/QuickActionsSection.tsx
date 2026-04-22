import { Link } from "react-router-dom";
import { UserPlus, Banknote, Store, MapPin, Smartphone, HeadphonesIcon } from "lucide-react";

const actions = [
  { icon: UserPlus, label: "Open Account", desc: "Start banking in minutes", to: "/contact" },
  { icon: Banknote, label: "Apply for Loan", desc: "Quick approval process", to: "/loans" },
  { icon: Store, label: "Become an Agent", desc: "Earn with RGP MF", to: "/agency" },
  { icon: MapPin, label: "Locate Branch", desc: "Find us near you", to: "/branches" },
  { icon: Smartphone, label: "Download App", desc: "Bank on the go", to: "/digital-banking" },
  { icon: HeadphonesIcon, label: "Contact Support", desc: "We're here 24/7", to: "/contact" },
];

export function QuickActionsSection() {
  return (
    <section className="py-8 bg-transparent z-30 relative lg:container">
      <div className="mx-auto max-w-6xl px-4">
<<<<<<< HEAD
        <div className="bg-slate-50/95 backdrop-blur-xl border border-border/50 shadow-2xl shadow-primary/10 rounded-[2rem] p-4 md:p-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-4 -mt-16 sm:-mt-20">
=======
<<<<<<< HEAD
        <div className="bg-slate-50/95 backdrop-blur-xl border border-border/50 shadow-2xl shadow-primary/10 rounded-[2rem] p-4 md:p-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-4 -mt-16 sm:-mt-20">
=======
        <div className="bg-white/95 backdrop-blur-xl border border-border/50 shadow-2xl shadow-primary/10 rounded-[2rem] p-4 md:p-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-4 -mt-16 sm:-mt-20">
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
          {actions.map(({ icon: Icon, label, desc, to }) => (
            <Link
              key={label}
              to={to}
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              className="flex flex-col items-center justify-center p-3 sm:p-5 rounded-2xl bg-transparent hover:bg-white transition-all duration-300 text-center group border border-transparent hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20 hover:-translate-y-1"
            >
              <div className="h-12 w-12 rounded-2xl bg-primary/5 flex items-center justify-center mb-3 group-hover:bg-primary/10 transition-colors duration-300">
                <Icon className="h-6 w-6 text-primary/80 group-hover:text-primary transition-colors duration-300" />
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-foreground group-hover:text-[#0A2342] uppercase tracking-widest transition-colors duration-300">
                {label}
              </span>
              <span className="text-[10px] text-muted-foreground group-hover:text-muted-foreground/80 mt-1 hidden sm:block transition-colors duration-300">
<<<<<<< HEAD
=======
=======
              className="flex flex-col items-center justify-center p-3 sm:p-5 rounded-2xl hover:bg-primary transition-all duration-300 text-center group border border-transparent hover:border-primary/20 hover:shadow-xl hover:shadow-primary/20"
            >
              <div className="h-12 w-12 rounded-2xl bg-primary/5 flex items-center justify-center mb-3 group-hover:bg-white/20 transition-all duration-300">
                <Icon className="h-6 w-6 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-foreground group-hover:text-white uppercase tracking-widest transition-colors duration-300">
                {label}
              </span>
              <span className="text-[10px] text-muted-foreground group-hover:text-white/60 mt-1 hidden sm:block transition-colors duration-300">
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                {desc}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
