import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { TrendingUp, User, CheckCircle, Clock, Shield, Percent } from "lucide-react";
import { PageHero } from "@/components/public/PageHero";
import heroLoans from "@/assets/hero-loans.png";

const loanTypes = [
  { icon: TrendingUp, title: "SME Loans", description: "Scale your business with affordable funding from ₦100,000 to ₦10,000,000.", features: ["Quick approval (24-48hrs)", "Flexible repayment up to 24 months", "No collateral up to ₦500,000", "Competitive interest rates"] },
  { icon: User, title: "Personal Loans", description: "Meet your personal financial needs with our flexible personal loan options.", features: ["Salary-based lending", "Up to ₦5,000,000", "Repayment up to 12 months", "Same-day disbursement"] },
];

const benefits = [
  { icon: Clock, title: "Fast Approval", description: "Get your loan approved within 24-48 hours." },
  { icon: Percent, title: "Low Interest", description: "Competitive rates starting from 2.5% monthly." },
  { icon: Shield, title: "Secure Process", description: "Your data is protected with bank-grade security." },
  { icon: CheckCircle, title: "Easy Application", description: "Apply online in minutes with minimal documents." },
];

const LoansPage = () => (
  <>
    <PageHero title="Loans" description="Quick, affordable loans to fuel your personal and business growth." image={heroLoans} />

    <section className="py-20">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-8">
          {loanTypes.map(({ icon: Icon, title, description, features }) => (
<<<<<<< HEAD
            <div key={title} className="bg-card rounded-xl p-8 border transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
            <div key={title} className="bg-card rounded-xl p-8 border">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4"><Icon className="h-6 w-6 text-primary" /></div>
              <h3 className="text-2xl font-bold text-foreground mb-2">{title}</h3>
              <p className="text-muted-foreground mb-6">{description}</p>
              <ul className="space-y-3">
                {features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-foreground"><CheckCircle className="h-4 w-4 text-primary shrink-0" />{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Button size="lg" asChild><Link to="/contact">Contact Loan Specialist</Link></Button>
        </div>
      </div>
    </section>

    <section className="py-20 bg-surface">
      <div className="container">
        <h2 className="text-3xl font-bold text-foreground text-center mb-12">Why Borrow From Us</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map(({ icon: Icon, title, description }) => (
            <div key={title} className="text-center">
              <div className="h-14 w-14 rounded-full bg-gold-light flex items-center justify-center mx-auto mb-4"><Icon className="h-7 w-7 text-accent" /></div>
              <h3 className="font-semibold text-foreground mb-2">{title}</h3>
              <p className="text-sm text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="py-20 lg:py-32">
      <div className="container overflow-hidden">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-bold text-sm uppercase tracking-widest mb-4 inline-block">Empowering Ambition</span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground leading-tight">Your Success is Our Business</h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              At RGP MF, we don't just lend money—we invest in your potential. Whether you're a market trader looking to restock or a tech entrepreneur expanding your team, our loan products are designed with your reality in mind.
            </p>
            <div className="space-y-4">
<<<<<<< HEAD
              <div className="p-6 bg-surface rounded-2xl border border-primary/10 transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20 hover:-translate-y-1">
=======
              <div className="p-6 bg-surface rounded-2xl border border-primary/10 transition-transform hover:-translate-y-1">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <h4 className="font-bold text-primary mb-1">Impact Highlight</h4>
                <p className="text-sm text-muted-foreground">In 2023, RGP MF disbursed over ₦500 Million in micro-loans to women-led small businesses across Rivers State, supporting over 2,500 new jobs.</p>
              </div>
            </div>
          </div>
          <div className="relative">
             <div className="aspect-square bg-blue-100 rounded-[60px] absolute -top-10 -right-10 w-full h-full -z-10 animate-pulse" />
             <div className="rounded-[40px] overflow-hidden shadow-2xl">
               <img src="/src/assets/loan-success.png" alt="Successful artisan" className="w-full h-full object-cover" />
             </div>
          </div>
        </div>
      </div>
    </section>

    <section className="py-20 lg:py-32 bg-primary text-white">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">How to Apply</h2>
          <p className="text-white/70 max-w-2xl mx-auto">Getting the funding you need is simpler than you think. Follow our 4-step process to get started.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { step: "01", title: "Consultation", desc: "Speak with a loan officer to discuss your needs and eligibility." },
            { step: "02", title: "Documentation", desc: "Submit basic documents like ID, bank statements, and utility bills." },
            { step: "03", title: "Assessment", desc: "Our team reviews your application with a human-centered approach." },
            { step: "04", title: "Disbursement", desc: "Once approved, funds are paid directly into your RGP MF account." }
          ].map((item) => (
<<<<<<< HEAD
            <div key={item.step} className="relative p-8 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm transition-all duration-300 hover:border-secondary/30 hover:shadow-2xl hover:shadow-secondary/20">
=======
            <div key={item.step} className="relative p-8 bg-white/5 rounded-2xl border border-white/10 backdrop-blur-sm">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <div className="text-4xl font-black text-secondary mb-4 opacity-50">{item.step}</div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-white/60 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Button variant="accent" size="lg" asChild>
            <Link to="/contact">Start Your Application</Link>
          </Button>
        </div>
      </div>
    </section>
  </>
);

export default LoansPage;
