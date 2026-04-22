import { ShieldCheck, Scale, FileText, AlertTriangle, Building, Eye } from "lucide-react";
import { PageHero } from "@/components/public/PageHero";
import heroFaq from "@/assets/hero-faq.jpg";

const complianceAreas = [
  {
    icon: ShieldCheck,
    title: "Anti-Money Laundering (AML) & CFT",
    description: "RGP MF strictly adheres to the Central Bank of Nigeria (CBN) regulations regarding Anti-Money Laundering and Combating the Financing of Terrorism. We maintain rigorous transaction monitoring, threshold reporting, and customer profiling protocols."
  },
  {
    icon: FileText,
    title: "Know Your Customer (KYC)",
    description: "Our comprehensive Customer Due Diligence (CDD) procedures ensure that we accurately verify the identity of every individual and institutional customer. We apply multi-tier KYC levels based on account functionality and transaction volume."
  },
  {
    icon: Building,
    title: "NDIC Insurance",
    description: "Customer deposits at River Growth Pathway Microfinance are fully insured by the Nigeria Deposit Insurance Corporation (NDIC). We comply with all NDIC reporting and risk management directives to guarantee the safety of your funds."
  },
  {
    icon: Scale,
    title: "Corporate Governance",
    description: "Our Board of Directors ensures strict adherence to corporate governance best practices. We maintain independent audit committees and robust internal controls to prevent conflict of interest and ensure financial transparency."
  },
  {
    icon: AlertTriangle,
    title: "Whistleblower Framework",
    description: "RGP MF maintains a secure and confidential whistleblower portal. Employees, vendors, and customers can anonymously report unethical behavior, fraud, or regulatory violations without fear of retaliation."
  },
  {
    icon: Eye,
    title: "Consumer Protection",
    description: "We are committed to fair lending practices and transparent fee structures. RGP MF complies fully with the CBN Consumer Protection Framework, ensuring that all advertising, contracts, and dispute resolution mechanisms meet regulatory standards."
  }
];

const CompliancePage = () => (
  <div className="bg-background min-h-screen">
    <PageHero 
      title="Compliance & Corporate Ethics" 
      description="Our commitment to maintaining the highest standards of regulatory compliance, institutional governance, and ethical banking." 
      image={heroFaq} 
    />
    
    <section className="py-20 lg:py-32">
      <div className="container px-4">
        
        <div className="max-w-4xl mx-auto mb-16 text-center">
          <span className="text-secondary font-bold text-xs uppercase tracking-widest mb-4 block">Regulatory Standards</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 font-serif">A Foundation of Trust</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            At River Growth Pathway Microfinance, compliance is not just a regulatory obligation; it is a fundamental business principle. We protect our customers, our community, and the Nigerian financial system by enforcing strict adherence to local and international banking laws.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {complianceAreas.map((area, idx) => (
<<<<<<< HEAD
            <div key={idx} className="bg-card p-8 rounded-3xl border border-border hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300">
=======
            <div key={idx} className="bg-card p-8 rounded-3xl border border-border hover:border-primary/50 transition-colors">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <area.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-4">{area.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {area.description}
              </p>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mt-24">
          <div className="p-12 rounded-[3rem] bg-[#0A2342] text-white overflow-hidden relative">
            <div className="relative z-10 text-center md:text-left flex flex-col md:flex-row items-center gap-10">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-4 font-serif">Report a Compliance Concern</h3>
                <p className="text-white/70 leading-relaxed text-sm mb-6 max-w-lg">
                  If you suspect any fraudulent activity, compliance violation, or unethical behavior involving RGP MF accounts or personnel, please utilize our secure reporting channel. All submissions are treated with strict confidentiality.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <a href="mailto:ethics@rgpmf.com" className="inline-flex items-center justify-center px-6 py-3 bg-secondary text-primary font-bold rounded-xl hover:bg-secondary/90 transition-colors text-sm">
                    Contact Ethics Desk
                  </a>
                  <a href="tel:0800RGPMFSAFE" className="inline-flex items-center justify-center px-6 py-3 border border-white/20 text-white font-bold rounded-xl hover:bg-white/10 transition-colors text-sm">
                    Call Whistleblower Hotline
                  </a>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-80 h-80 bg-primary/20 rounded-full blur-[100px] -mr-40 -mt-40" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] -ml-32 -mb-32" />
          </div>
        </div>

      </div>
    </section>
  </div>
);

export default CompliancePage;
