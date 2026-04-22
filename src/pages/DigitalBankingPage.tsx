import { ArrowRightLeft, Receipt, Phone, FileText, UserPlus, History, Smartphone, Globe, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/public/PageHero";
import heroDigital from "@/assets/hero-digital.png";

const features = [
  { icon: ArrowRightLeft, title: "Online Transfers", description: "Send money instantly to any bank account across the country with zero hassle." },
  { icon: Receipt, title: "Bill Payments", description: "Pay electricity, water, cable TV, and other bills from one convenient dashboard." },
  { icon: Phone, title: "Airtime & Data", description: "Purchase airtime and data bundles for all networks instantly." },
  { icon: FileText, title: "Loan Application", description: "Apply for loans online and get pre-approval within minutes." },
  { icon: UserPlus, title: "Account Opening", description: "Open a new bank account completely online in under 5 minutes." },
  { icon: History, title: "Transaction History", description: "View detailed transaction history and download statements anytime." },
];

const DigitalBankingPage = () => (
  <>
    <PageHero 
      title="Digital Banking Redefined" 
      description="Bank on your own terms. Our secure, human-centered digital platforms give you total control over your finances, anywhere in the world." 
      image={heroDigital} 
    />

    <section className="py-20">
      <div className="container">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Modern Banking Channels</p>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Your Bank, In Your Pocket</h2>
          <p className="text-muted-foreground leading-relaxed">
            We've eliminated the barriers to traditional banking. With RGP MF's digital suite, you can perform essential transactions in seconds, not hours.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map(({ icon: Icon, title, description }) => (
<<<<<<< HEAD
            <div key={title} className="bg-card rounded-xl p-8 border transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
            <div key={title} className="bg-card rounded-xl p-8 border hover:shadow-xl transition-all duration-300">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 bg-primary text-white">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="aspect-square bg-white/10 rounded-3xl backdrop-blur-3xl border border-white/20 p-8 flex flex-col justify-center">
               <h3 className="text-3xl font-bold mb-6 italic">"The USSD code saved my business when my data was out. I could still send money to my supplier instantly."</h3>
               <div className="flex items-center gap-4">
                 <div className="h-12 w-12 rounded-full bg-secondary" />
                 <div>
                   <div className="font-bold">John Chima</div>
                   <div className="text-sm text-white/60">RGP MF Business Customer</div>
                 </div>
               </div>
            </div>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Why Bank Digitally?</h2>
            <div className="space-y-8">
              {[
                { title: "No More Queues", desc: "Perform 95% of banking tasks without ever stepping into a branch." },
                { title: "Real-time Notifications", desc: "Get instant alerts for every transaction, keeping you in full control." },
                { title: "Universal Accessibility", desc: "Use our USSD code *123# even without an internet connection." },
                { title: "Enterprise Security", desc: "Biometric and multi-factor authentication protect your hard-earned money." },
              ].map(({ title, desc }) => (
                <div key={title} className="flex gap-4">
                  <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center shrink-0 mt-1">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">{title}</h4>
                    <p className="text-white/60 text-sm">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="py-20 lg:py-32 bg-surface">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-4">Channels for Every Lifestyle</h2>
          <p className="text-muted-foreground">Choose the platform that works best for you, wherever you are.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { 
              icon: Smartphone, 
              title: "Mobile App", 
              desc: "The full RGP MF experience on your iOS or Android device. Feature-rich, fast, and beautiful.",
              badge: "Popular" 
            },
            { 
              icon: Globe, 
              title: "Web Banking", 
              desc: "Securely manage your accounts from any browser. Perfect for business and detailed reporting.",
            },
            { 
              icon: Lock, 
              title: "USSD (*123#)", 
              desc: "The ultimate fallback. Send money and check balances without data or a smartphone.",
              badge: "Essential"
            }
          ].map((ch) => (
<<<<<<< HEAD
            <div key={ch.title} className="bg-card rounded-2xl p-8 border border-border/50 relative transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
            <div key={ch.title} className="bg-card rounded-2xl p-8 border border-border/50 relative">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              {ch.badge && <span className="absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider bg-secondary text-primary px-2 py-0.5 rounded-full">{ch.badge}</span>}
              <div className="h-14 w-14 rounded-2xl bg-primary text-white flex items-center justify-center mb-6">
                <ch.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{ch.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{ch.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 lg:py-32">
      <div className="container text-center max-w-2xl">
        <h2 className="text-3xl font-bold text-foreground mb-6">Take Control Today</h2>
        <p className="text-muted-foreground mb-10">
          Joining the digital banking movement is easy. Visit our Contact page to set up your digital profile or visit any branch for instant enrollment.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button size="lg" asChild>
            <Link to="/contact">Enroll Now</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <a href="#">Download App</a>
          </Button>
        </div>
      </div>
    </section>
  </>
);

export default DigitalBankingPage;
