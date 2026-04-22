import { Link } from "react-router-dom";
import { Wallet, Banknote, Briefcase, TrendingUp, User, Smartphone, Store, ArrowRight } from "lucide-react";

const services = [
  {
    icon: User,
    title: "Personal Banking",
    description: "Manage your daily finances with savings accounts, debit cards, and mobile banking tools built for your lifestyle. From salary accounts to personal savings, we make banking effortless.",
    link: "/savings",
  },
  {
    icon: Briefcase,
    title: "Business Banking",
    description: "Tailored solutions for SMEs and growing enterprises. Get dedicated account management, business loans, payroll services, and tools to help you scale your business with confidence.",
    link: "/corporate",
  },
  {
    icon: Banknote,
    title: "Loans & Credit",
    description: "Affordable personal, SME, and agricultural loans with competitive rates starting from 2.5% monthly. Fast approval within 24-72 hours and flexible repayment terms that match your cash flow.",
    link: "/loans",
  },
  {
    icon: TrendingUp,
    title: "Savings & Investments",
    description: "Grow your wealth with savings products offering up to 12% annual returns. Choose from regular savings, target savings for specific goals, or fixed deposits for long-term growth.",
    link: "/savings",
  },
  {
    icon: Smartphone,
    title: "Digital Banking",
    description: "Bank from anywhere using our mobile app, internet banking portal, or USSD channel (*123#). Transfer funds, pay bills, check balances, and manage your accounts without visiting a branch.",
    link: "/digital-banking",
  },
  {
    icon: Store,
    title: "Agent Banking",
    description: "Access essential banking services through our network of over 200 agents across Rivers State. Perform cash deposits, withdrawals, transfers, and bill payments in your neighborhood.",
    link: "/agency",
  },
];

export function ServicesSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container px-4">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Our Services</p>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 font-serif">Banking Services for Everyone</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Comprehensive banking solutions designed to meet your personal and business financial needs — from everyday transactions to long-term wealth building.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, description, link }) => (
            <Link
              key={title}
              to={link}
<<<<<<< HEAD
              className="group bg-card rounded-2xl p-8 border border-border/50 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300 flex flex-col"
=======
              className="group bg-card rounded-2xl p-8 border border-border/50 hover:border-primary/20 hover:shadow-xl transition-all duration-300 flex flex-col"
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
            >
              <div className="h-12 w-12 rounded-xl bg-primary/5 flex items-center justify-center mb-5 group-hover:bg-primary transition-colors duration-300">
                <Icon className="h-6 w-6 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-bold text-foreground mb-3 text-lg">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">{description}</p>
              <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-wider group-hover:gap-3 transition-all">
                Learn More <ArrowRight className="h-3 w-3" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
