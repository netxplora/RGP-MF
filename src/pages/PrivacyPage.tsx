import { PageHero } from "@/components/public/PageHero";
import heroFaq from "@/assets/hero-faq.jpg";

const sections = [
  {
    title: "1. Introduction",
    content: "River Growth Pathway Microfinance ('RGP MF', 'we', 'us', or 'our') is committed to protecting the privacy and security of our customers' personal and financial information. This Privacy Policy describes how we collect, use, disclose, and protect your information when you use our banking services, mobile applications, and website. By using our services, you consent to the practices described in this policy."
  },
  {
    title: "2. Information We Collect",
    subsections: [
      {
        subtitle: "A. Personal Identification Information",
        text: "Full name, date of birth, gender, nationality, and marital status. Government-issued identification (NIN, Voter's Card, International Passport), and passport photographs."
      },
      {
        subtitle: "B. Contact & Residential Information",
        text: "Residential address, mailing address, email address, and telephone numbers."
      },
      {
        subtitle: "C. Financial & Transactional Data",
        text: "Bank Verification Number (BVN), income details, credit history, transaction history (deposits, withdrawals, transfers), and payment card details."
      },
      {
        subtitle: "D. Technical & Usage Data",
        text: "IP address, device type, operating system, mobile application usage patterns, and cookies for website performance optimization."
      }
    ]
  },
  {
    title: "3. How We Use Your Information",
    content: "We use your information for strictly defined banking and regulatory purposes, including:",
    list: [
      "Verifying your identity and performing Due Diligence (KYC).",
      "Processing financial transactions and managing your accounts.",
      "Assessing creditworthiness for loan applications.",
      "Complying with the Central Bank of Nigeria (CBN) and other regulatory reportings.",
      "Detecting and preventing fraud, money laundering, and other financial crimes.",
      "Improving our digital products and customer support experience."
    ]
  },
  {
    title: "4. Disclosure of Your Information",
    content: "We do not sell your personal data. We may share your information with:",
    list: [
      "Regulatory bodies (CBN, NDIC, EFCC) as required by law.",
      "Credit bureaus (CRC, FirstCentral) for credit reporting.",
      "Third-party service providers (payment processors, cloud storage) who assist in service delivery.",
      "Law enforcement agencies when required by a valid legal process."
    ]
  },
  {
    title: "5. Data Security",
    content: "We implement international best practices for data security, including 256-bit SSL encryption, multi-factor authentication (MFA), and regular security audits. Access to your personal data is strictly limited to authorized employees on a need-to-know basis."
  },
  {
    title: "6. Your Data Rights",
    content: "Under the Nigeria Data Protection Regulation (NDPR), you have the right to:",
    list: [
      "Request access to the personal data we hold about you.",
      "Request correction of inaccurate or incomplete data.",
      "Object to the processing of your data for marketing purposes.",
      "Withdraw consent for data processing (subject to legal and contractual obligations)."
    ]
  },
  {
    title: "7. Contact Us",
    content: "If you have questions about this policy or our data practices, please contact our Data Protection Officer at privacy@rgpmf.com or visit our Head Office at 12 Aba Road, Port Harcourt."
  }
];

const PrivacyPage = () => (
  <div className="bg-background min-h-screen">
    <PageHero 
      title="Privacy Policy" 
      description="Protecting your digital footprint and financial legacy is our highest priority." 
      image={heroFaq} 
    />
    
    <section className="py-20 lg:py-32">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          
          <div className="mb-16 pb-8 border-b border-border/50">
            <span className="text-primary font-bold text-xs uppercase tracking-widest mb-4 block">Institutional Transparency</span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 font-serif">Data Protection Commitment</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At RGP MF, we recognize that trust is the foundation of banking. We are committed to maintaining the confidentiality and integrity of your personal and financial data through robust governance and state-of-the-art security.
            </p>
          </div>

          <div className="space-y-16">
            {sections.map((section, idx) => (
              <div key={idx} className="group">
                <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-4">
                  <span className="h-10 w-10 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary text-sm font-bold">
                    {idx + 1}
                  </span>
                  {section.title.replace(/^[0-9.]+\s/, "")}
                </h3>
                
                {section.content && (
                  <p className="text-muted-foreground leading-[1.8] text-lg mb-6">
                    {section.content}
                  </p>
                )}

                {section.subsections && (
                  <div className="grid md:grid-cols-2 gap-6 mt-8">
                    {section.subsections.map((sub, sidx) => (
<<<<<<< HEAD
                      <div key={sidx} className="p-6 rounded-2xl bg-surface border border-border transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
                      <div key={sidx} className="p-6 rounded-2xl bg-surface border border-border group-hover:border-primary/20 transition-colors">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                        <h4 className="font-bold text-foreground mb-3">{sub.subtitle}</h4>
                        <p className="text-sm text-muted-foreground leading-relaxed">{sub.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {section.list && (
                  <ul className="space-y-4 mt-6">
                    {section.list.map((item, lidx) => (
                      <li key={lidx} className="flex gap-4 items-start text-muted-foreground">
                        <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2.5 shrink-0" />
                        <span className="text-base leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>

<<<<<<< HEAD
          <div className="mt-24 p-12 rounded-[3rem] bg-[#0A2342] text-white text-center relative overflow-hidden transition-all duration-300 hover:border-secondary/30 hover:shadow-2xl hover:shadow-secondary/20 border border-transparent">
=======
          <div className="mt-24 p-12 rounded-[3rem] bg-[#0A2342] text-white text-center relative overflow-hidden">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4">Security at Scale</h3>
              <p className="text-white/60 mb-8 max-w-xl mx-auto">Our security systems are monitored 24/7 by a dedicated team of cybersecurity experts to ensure your peace of mind.</p>
              <div className="flex flex-wrap justify-center gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40">
                <span>• ISO 27001 Certified</span>
                <span>• NDPR Compliant</span>
                <span>• PCIDSS Standard</span>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -mr-32 -mt-32" />
          </div>

        </div>
      </div>
    </section>
  </div>
);

export default PrivacyPage;

