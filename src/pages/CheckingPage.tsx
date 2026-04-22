import { Banknote, ShieldCheck, Zap, CreditCard, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/public/PageHero";
import heroChecking from "@/assets/hero-checking.png";

const checkingProducts = [
  {
    name: "Basic Checking",
    monthlyFee: "₦0",
    minBalance: "₦0",
    features: [
      "No monthly maintenance fee",
      "Free debit card",
      "Mobile & internet banking access",
      "Free direct deposits",
    ],
    highlighted: false,
  },
  {
    name: "Premium Checking",
    monthlyFee: "₦2,000",
    minBalance: "₦10,000",
    features: [
      "Waived fee with ₦10,000 min. balance",
      "Free checks & cashier's checks",
      "ATM fee refunds nationwide",
      "Overdraft protection included",
    ],
    highlighted: true,
  },
  {
    name: "Business Checking",
    monthlyFee: "₦5,000",
    minBalance: "₦50,000",
    features: [
      "Unlimited transactions",
      "Integrated payroll tools",
      "Dedicated relationship manager",
      "No per-check fees",
    ],
    highlighted: false,
  },
];

const benefits = [
  {
    icon: Zap,
    title: "Instant Access",
    description: "Use your funds immediately with debit card and check access.",
  },
  {
    icon: ShieldCheck,
    title: "NDIC Insured",
    description: "Your deposits are insured up to ₦5 million by the NDIC.",
  },
  {
    icon: CreditCard,
    title: "Free Debit Card",
    description: "Get a free Visa debit card with every checking account.",
  },
  {
    icon: Banknote,
    title: "No Hidden Fees",
    description: "Transparent fee structure with no surprise charges.",
  },
];

const CheckingPage = () => (
  <>
    <PageHero
      title="Checking Accounts"
      description="Manage your daily finances with ease. Flexible checking accounts with no hidden fees and full digital access."
      image={heroChecking}
    />

    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm">
                  {title}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20">
      <div className="container">
        <h2 className="text-2xl font-bold text-foreground mb-2 text-center">
          Choose Your Checking Plan
        </h2>
        <p className="text-muted-foreground text-center mb-10">
          Pick the account that fits your daily banking needs.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {checkingProducts.map((product) => (
            <div
              key={product.name}
<<<<<<< HEAD
              className={`rounded-xl border p-8 flex flex-col transition-all duration-300 ${
                product.highlighted
                  ? "bg-primary text-primary-foreground border-primary shadow-lg scale-[1.02] hover:shadow-2xl hover:shadow-secondary/20 hover:border-secondary/30"
                  : "bg-card hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20"
=======
              className={`rounded-xl border p-8 flex flex-col ${
                product.highlighted
                  ? "bg-primary text-primary-foreground border-primary shadow-lg scale-[1.02]"
                  : "bg-card"
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              }`}
            >
              <h3
                className={`text-xl font-bold mb-1 ${
                  product.highlighted ? "" : "text-foreground"
                }`}
              >
                {product.name}
              </h3>
              <div className="mb-4">
                <span
                  className={`text-3xl font-bold ${
                    product.highlighted ? "" : "text-primary"
                  }`}
                >
                  {product.monthlyFee}
                </span>
                <span
                  className={`text-sm ml-1 ${
                    product.highlighted
                      ? "text-primary-foreground/70"
                      : "text-muted-foreground"
                  }`}
                >
                  /month
                </span>
              </div>
              <p
                className={`text-sm mb-4 ${
                  product.highlighted
                    ? "text-primary-foreground/70"
                    : "text-muted-foreground"
                }`}
              >
                Min. balance: {product.minBalance}
              </p>
              <ul className="space-y-2 mb-6 flex-1">
                {product.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <CheckCircle
                      className={`h-4 w-4 shrink-0 ${
                        product.highlighted
                          ? "text-primary-foreground"
                          : "text-green-600"
                      }`}
                    />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button
                variant={product.highlighted ? "secondary" : "default"}
                className="w-full"
                asChild
              >
                <Link to="/contact">Get Started</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="py-20 lg:py-32 bg-surface">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">Compare Our Checking Accounts</h2>
          <p className="text-muted-foreground">Find the perfect balance of features and flexibility for your daily life.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-primary text-white">
                <th className="p-6 text-left rounded-tl-2xl">Features</th>
                <th className="p-6 text-center">Basic</th>
                <th className="p-6 text-center">Premium</th>
                <th className="p-6 text-center rounded-tr-2xl">Business</th>
              </tr>
            </thead>
            <tbody className="bg-card">
              {[
                { feature: "Monthly Fee", basic: "₦0", premium: "₦2,000", business: "₦5,000" },
                { feature: "Opening Balance", basic: "₦1,000", premium: "₦10,000", business: "₦50,000" },
                { feature: "Debit Card", basic: "Free", premium: "Free", business: "Free" },
                { feature: "Online Banking", basic: "Unlimited", premium: "Unlimited", business: "Unlimited" },
                { feature: "Overdraft Protection", basic: "-", premium: "Available", business: "Available" },
                { feature: "Dedicated Manager", basic: "-", premium: "-", business: "Included" },
              ].map((row, idx) => (
                <tr key={row.feature} className={idx % 2 === 0 ? "bg-muted/30" : ""}>
                  <td className="p-6 font-medium text-foreground border-b">{row.feature}</td>
                  <td className="p-6 text-center text-muted-foreground border-b">{row.basic}</td>
                  <td className="p-6 text-center text-muted-foreground border-b font-bold">{row.premium}</td>
                  <td className="p-6 text-center text-muted-foreground border-b">{row.business}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <section className="py-20 lg:py-32">
       <div className="container">
         <div className="grid lg:grid-cols-2 gap-16 items-center">
           <div className="relative">
             <div className="bg-gradient-to-br from-primary to-primary/80 rounded-[40px] p-2">
               <div className="bg-white rounded-[38px] overflow-hidden p-8">
                 <img src="/src/assets/security-checking.png" alt="Card security" className="w-full h-auto" />
               </div>
             </div>
           </div>
           <div>
             <span className="text-primary font-bold text-sm uppercase tracking-widest mb-4 inline-block">Safe & Secure</span>
             <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground leading-tight">Banking You Can Trust</h2>
             <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
               Your security is our priority. Every RGP MF Checking account comes with enterprise-grade protection, ensuring your hard-earned money and personal data are safe from unauthorized access.
             </p>
             <div className="space-y-6">
                {[
                  { title: "EMV Chip Technology", desc: "Our debit cards feature advanced chip technology for secure in-person transactions." },
                  { title: "Instant Card Lock", desc: "Misplaced your card? Lock it instantly from our mobile app to prevent unauthorized use." },
                  { title: "24/7 Fraud Monitoring", desc: "Our automated systems monitor your account for suspicious activity around the clock." }
                ].map(({ title, desc }) => (
                  <div key={title} className="flex gap-4">
                    <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-1">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-foreground mb-1">{title}</h4>
                      <p className="text-muted-foreground text-sm">{desc}</p>
                    </div>
                  </div>
                ))}
             </div>
           </div>
         </div>
       </div>
    </section>

    <section className="py-20 lg:py-32 bg-primary text-white">
      <div className="container text-center max-w-2xl">
        <h2 className="text-3xl font-bold mb-6">Start Your Daily Banking Journey</h2>
        <p className="text-white/70 mb-10">
          Open your account in minutes and enjoy the freedom of banking without compromise. Visit our Contact page to get started.
        </p>
        <Button size="lg" variant="accent" asChild>
          <Link to="/contact">Open Account Today</Link>
        </Button>
      </div>
    </section>
  </>
);

export default CheckingPage;
