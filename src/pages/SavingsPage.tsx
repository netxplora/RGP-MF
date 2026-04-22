import { PiggyBank, TrendingUp, Shield, Clock, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/public/PageHero";
import heroSavings from "@/assets/hero-savings.png";

const savingsProducts = [
  { name: "Regular Savings", rate: "4.5%", minBalance: "₦1,000", features: ["No monthly fees", "Free debit card", "Mobile & internet banking access", "Withdraw anytime"], highlighted: false },
  { name: "Target Savings", rate: "8.0%", minBalance: "₦5,000", features: ["Set savings goals", "Auto-debit from salary", "Higher interest rate", "Goal tracking dashboard"], highlighted: true },
  { name: "Fixed Deposit", rate: "12.0%", minBalance: "₦100,000", features: ["Guaranteed returns", "Flexible tenors (30–365 days)", "Interest paid at maturity", "Rollover option"], highlighted: false },
];

const benefits = [
  { icon: TrendingUp, title: "Competitive Rates", description: "Earn up to 12% per annum on your deposits." },
  { icon: Shield, title: "NDIC Insured", description: "Your deposits are insured up to ₦5 million by NDIC." },
  { icon: Clock, title: "24/7 Access", description: "Manage your savings anytime via mobile or online banking." },
  { icon: PiggyBank, title: "Start Small", description: "Open a savings account with as little as ₦1,000." },
];

const SavingsPage = () => (
  <>
    <PageHero title="Savings Accounts" description="Grow your money with our flexible savings products. Competitive interest rates and zero hidden charges." image={heroSavings} />

    <section className="py-16 bg-muted/30">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-start gap-3">
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0"><Icon className="h-5 w-5 text-primary" /></div>
              <div>
                <h3 className="font-semibold text-foreground text-sm">{title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20">
      <div className="container">
        <h2 className="text-3xl font-bold text-foreground mb-4 text-center">Choose Your Savings Plan</h2>
        <p className="text-muted-foreground text-center mb-12 max-w-2xl mx-auto">Pick the account that fits your financial goals, from daily growth to long-term wealth building.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {savingsProducts.map((product) => (
<<<<<<< HEAD
            <div key={product.name} className={`rounded-2xl border p-8 flex flex-col transition-all duration-300 ${product.highlighted ? "bg-primary text-primary-foreground border-primary shadow-lg scale-[1.02] hover:shadow-secondary/20 hover:shadow-2xl" : "bg-card hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20"}`}>
=======
            <div key={product.name} className={`rounded-2xl border p-8 flex flex-col transition-all duration-300 hover:shadow-xl ${product.highlighted ? "bg-primary text-primary-foreground border-primary shadow-lg scale-[1.02]" : "bg-card"}`}>
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <h3 className={`text-xl font-bold mb-1 ${product.highlighted ? "" : "text-foreground"}`}>{product.name}</h3>
              <div className="mb-4">
                <span className={`text-4xl font-black ${product.highlighted ? "" : "text-primary"}`}>{product.rate}</span>
                <span className={`text-sm ml-1 ${product.highlighted ? "text-primary-foreground/70" : "text-muted-foreground"}`}>Annual Return</span>
              </div>
              <p className={`text-sm mb-6 ${product.highlighted ? "text-primary-foreground/70" : "text-muted-foreground"}`}>Opening Balance: {product.minBalance}</p>
              <ul className="space-y-3 mb-8 flex-1">
                {product.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <CheckCircle className={`h-4 w-4 shrink-0 stroke-[3px] ${product.highlighted ? "text-primary-foreground" : "text-secondary"}`} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button variant={product.highlighted ? "accent" : "outline"} className="w-full h-12" asChild>
                <Link to="/contact">Open Account</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 lg:py-32 bg-primary text-white overflow-hidden">
      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-secondary font-bold text-sm uppercase tracking-widest mb-4 inline-block">Customer Success</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">From Saving to Scaling</h2>
            <p className="text-white/80 text-lg mb-8 leading-relaxed">
              "We started with the RGP MF Target Savings plan, putting away a small portion of our daily sales. Within 18 months, we had enough to renovate our grocery store and double our inventory. RGP MF made it possible for us to dream bigger."
            </p>
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center text-primary font-bold">BN</div>
              <div>
                <div className="font-bold">Bamidele & Ngozi</div>
                <div className="text-sm text-white/50">Small Business Owners, P.H.</div>
              </div>
            </div>
          </div>
          <div className="relative">
             <div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10">
               <img src="/src/assets/savings-success.png" alt="Successful business owners" className="w-full h-auto" />
             </div>
          </div>
        </div>
      </div>
    </section>

    <section className="py-20 lg:py-32">
      <div className="container">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">The Power of Consistency</h2>
            <p className="text-muted-foreground">Small drops of water make a mighty ocean. Start your savings journey today and see how fast your wealth grows with our market-leading rates.</p>
          </div>
          <div className="grid gap-12">
            {[
              { 
                step: "01", 
                title: "Define Your Goal", 
                desc: "Whether it's for a new home, education, or business expansion, knowing what you're saving for keeps you motivated." 
              },
              { 
                step: "02", 
                title: "Automate Your Savings", 
                desc: "Set up automatic transfers from your checking account to your savings. You won't miss what you don't see." 
              },
              { 
                step: "03", 
                title: "Watch It Grow", 
                desc: "With interest rates up to 12% per annum, your money works just as hard as you do." 
              }
            ].map(({ step, title, desc }) => (
              <div key={title} className="flex gap-8 items-start">
                <div className="text-5xl font-black text-primary/10 tracking-tighter">{step}</div>
                <div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">{title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-20 p-10 rounded-3xl bg-secondary/10 border border-secondary/20 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">Ready to crunch the numbers?</h3>
              <p className="text-muted-foreground">Speak with a savings advisor to get a personalized growth projection.</p>
            </div>
            <Button size="lg" asChild>
              <Link to="/contact">Talk to an Advisor</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  </>
);

export default SavingsPage;
