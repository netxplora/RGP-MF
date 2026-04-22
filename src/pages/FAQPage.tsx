import { useState, useMemo } from "react";
import { ChevronDown, Search, HelpCircle, Wallet, Banknote, Smartphone, ShieldCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/public/PageHero";
import heroFaq from "@/assets/hero-faq.jpg";

const categories = [
  { id: "all", label: "All Questions", icon: HelpCircle },
  { id: "general", label: "General", icon: ShieldCheck },
  { id: "loans", label: "Loans", icon: Banknote },
  { id: "savings", label: "Savings", icon: Wallet },
  { id: "digital", label: "Digital Banking", icon: Smartphone },
];

const faqs = [
  { category: "general", q: "How do I open an account?", a: "To open an account, visit any RGP MF branch with a valid government ID (NIN, Voter's Card, or Passport) and two recent passport photographs. You can also start an inquiry via our contact page, and a specialist will reach out to guide you through the digital enrollment process." },
  { category: "loans", q: "What are the requirements for an SME loan?", a: "Basic requirements include a valid government ID, proof of business registration (CAC), 6 months of bank statements, and a completed application. SME loans feature competitive monthly interest rates starting from 2.5%, with flexible repayment terms tailored to your business cycle." },
  { category: "loans", q: "How long does loan approval take?", a: "Most personal loans are processed within 24 hours. SME and business loans typically require 48-72 hours for full verification and assessment, after which funds are disbursed directly to your RGP MF account." },
  { category: "general", q: "Is RGP MF licensed and my money secure?", a: "Absolutely. RGP MF is fully licensed by the Central Bank of Nigeria (CBN). All customer deposits are insured by the Nigeria Deposit Insurance Corporation (NDIC) up to ₦5 million, adhering to national financial safety standards." },
  { category: "digital", q: "What digital banking channels do you offer?", a: "We offer a full suite of digital tools: our secure Mobile App for iOS and Android, USSD banking via *123# for data-less transfers, and a secure Web Banking portal for business and detailed management." },
  { category: "savings", q: "What are the interest rates for RGP MF savings products?", a: "Our Regular Savings start at 4.5% per annum. For specific goals, our Target Savings offer up to 8%, while Fixed Deposits can yield up to 12% annual returns depending on the tenor." },
  { category: "general", q: "Where can I get support for my account?", a: "Our customer support team is available 24/7. Reach us via phone at +234 (0) 84 123 4567, email at support@rgpmf.com, or visit any of our neighborhood branches in Rivers State." },
  { category: "digital", q: "What are the daily transfer limits?", a: "Limits are based on your verification level. USSD transfers usually start at ₦50,000 daily, while verified Mobile App accounts can handle up to ₦1,000,000 or higher based on institutional requests." },
  { category: "general", q: "Are there any hidden maintenance fees?", a: "RGP MF operates with 100% transparency. We offer several zero-maintenance fee accounts. Standard regulatory charges apply (e.g., stamp duties), but we do not charge hidden 'management' or 'processing' fees." },
  { category: "general", q: "How do I become an Agent for RGP MF?", a: "You can apply to be an Agent at any branch or via our contact page. Assets like a physical location and a small float are required. RGP MF Agents earn commissions for providing neighborhood cash-in/cash-out services." },
];

const FAQPage = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const filteredFaqs = useMemo(() => {
    return faqs.filter(f => {
      const matchesSearch = f.q.toLowerCase().includes(search.toLowerCase()) || f.a.toLowerCase().includes(search.toLowerCase());
      const matchesTab = activeTab === "all" || f.category === activeTab;
      return matchesSearch && matchesTab;
    });
  }, [search, activeTab]);

  return (
    <div className="bg-background min-h-screen">
      <PageHero 
        title="We're Here to Help" 
        description="Find detailed answers to common inquiries about our banking services and security protocols." 
        image={heroFaq} 
      />

      <section className="py-20">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            
            {/* Search and Tabs */}
            <div className="mb-16 space-y-8">
              <div className="relative group max-w-2xl mx-auto">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={20} />
                <Input 
                  placeholder="Search for answers (e.g., 'loans', 'rates', 'security')..." 
                  className="h-16 pl-14 pr-6 rounded-2xl bg-muted/50 border-border/50 focus:ring-primary text-base shadow-inner"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                {categories.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => { setActiveTab(id); setOpenIndex(null); }}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all border ${
                      activeTab === id 
                      ? "bg-primary text-white border-primary shadow-lg shadow-primary/20" 
                      : "bg-surface text-muted-foreground border-border hover:bg-muted"
                    }`}
                  >
                    <Icon size={16} />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* FAQ List */}
            <div className="space-y-4">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map(({ q, a }, i) => (
<<<<<<< HEAD
                  <div key={i} className="group border border-border/50 rounded-2xl bg-card overflow-hidden transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
                  <div key={i} className="group border border-border/50 rounded-2xl bg-card overflow-hidden transition-all duration-300 hover:shadow-md hover:border-primary/20">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                    <button
                      className="w-full flex items-center justify-between p-6 md:p-8 text-left transition-colors"
                      onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    >
                      <span className="text-lg md:text-xl font-bold text-foreground pr-8 group-hover:text-primary transition-colors">{q}</span>
                      <div className={`h-8 w-8 rounded-full border border-border flex items-center justify-center shrink-0 transition-all duration-300 ${openIndex === i ? "bg-primary border-primary" : ""}`}>
                        <ChevronDown className={`h-4 w-4 transition-transform ${openIndex === i ? "rotate-180 text-white" : "text-muted-foreground"}`} />
                      </div>
                    </button>
                    {openIndex === i && (
                      <div className="px-6 md:px-8 pb-8 pt-0 animate-in fade-in slide-in-from-top-2 duration-300">
                        <div className="h-[2px] w-12 bg-primary/20 mb-6" />
                        <p className="text-muted-foreground leading-relaxed text-base md:text-lg">{a}</p>
                      </div>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-20 bg-muted/20 rounded-3xl border border-dashed border-border">
                  <p className="text-lg text-muted-foreground">No matches found for your search. Try another keyword or category.</p>
                </div>
              )}
            </div>

            {/* Need More Assistance */}
<<<<<<< HEAD
            <div className="mt-20 p-8 md:p-12 rounded-[2.5rem] bg-surface border border-border flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
            <div className="mt-20 p-8 md:p-12 rounded-[2.5rem] bg-surface border border-border flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Still have questions?</h3>
                <p className="text-muted-foreground">Our team of financial specialists is available 24/7 to provide assistance.</p>
              </div>
              <div className="flex gap-4">
                <Button size="lg" className="rounded-2xl h-14 px-8 shadow-xl shadow-primary/20" asChild>
                  <a href="mailto:support@rgpmf.com">Email Support</a>
                </Button>
                <Button variant="outline" size="lg" className="rounded-2xl h-14 px-8" asChild>
                  <a href="tel:+234841234567">Call Us</a>
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQPage;

