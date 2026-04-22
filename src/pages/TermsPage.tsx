import { PageHero } from "@/components/public/PageHero";
import heroFaq from "@/assets/hero-faq.jpg";

const sections = [
  {
    title: "1. Agreement to Terms",
    content: "By accessing our website, mobile applications, or opening an account with River Growth Pathway Microfinance ('RGP MF', 'we', 'us'), you agree to be bound by these Terms and Conditions and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing our banking services."
  },
  {
    title: "2. Account Opening and Maintenance",
    list: [
      "Customers must provide accurate, current, and complete information during the account opening process.",
      "Maintenance of account security (passwords, PINs, OTPs) is the sole responsibility of the account holder.",
      "We reserve the right to decline account opening or close existing accounts at our discretion, subject to regulatory guidelines.",
      "Accounts that remain inactive for a period defined by the CBN will be classified as dormant."
    ]
  },
  {
    title: "3. Financial Transactions",
    subsections: [
      {
        subtitle: "A. Processing Times",
        text: "While most digital transfers are instantaneous, some transactions may be subject to processing delays for security verification or due to inter-bank settlement cycles."
      },
      {
        subtitle: "B. Fees and Charges",
        text: "Applicable fees for various services (transfers, card maintenance, SMS alerts) are as set out in our standard Tariff Sheet, which is updated periodically in line with regulatory changes."
      },
      {
        subtitle: "C. Limits",
        text: "Transaction limits are set based on account tiers. Requests for limit increases must be accompanied by appropriate documentation and undergo internal risk assessment."
      }
    ]
  },
  {
    title: "4. Loan and Credit Facilities",
    content: "All credit facilities provided by RGP MF are subject to specific loan agreements including:",
    list: [
      "Interest rates and repayment schedules must be strictly adhered to.",
      "Defaulting on loan repayments may result in penalties and negative reporting to Credit Bureaus.",
      "We reserve the right to set-off any outstanding loan balance against funds in any other account you hold with us."
    ]
  },
  {
    title: "5. Digital Banking Channels",
    content: "Use of our USSD (*123#), Mobile App, and Web Banking channels is subject to your acceptance of the risks inherent in electronic communications. We are not liable for losses resulting from your disclosure of security credentials to third parties."
  },
  {
    title: "6. Intellectual Property",
    content: "The content, logos, designs, and software associated with RGP MF are the intellectual property of River Growth Pathway Microfinance. Unauthorized reproduction or distribution is strictly prohibited."
  },
  {
    title: "7. Governing Law",
    content: "These terms are governed by and construed in accordance with the laws of the Federal Republic of Nigeria. Any disputes arising shall be subject to the exclusive jurisdiction of the courts in Nigeria."
  }
];

const TermsPage = () => (
  <div className="bg-background min-h-screen">
    <PageHero 
      title="Terms & Conditions" 
      description="The legal framework governing our mutual partnership and institutional standards." 
      image={heroFaq} 
    />
    
    <section className="py-20 lg:py-32">
      <div className="container px-4">
        <div className="max-w-4xl mx-auto">
          
          <div className="mb-16 pb-8 border-b border-border/50">
            <span className="text-primary font-bold text-xs uppercase tracking-widest mb-4 block">Regulatory Framework</span>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 font-serif">Terms of Service</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              These terms constitute a legally binding agreement between you and River Growth Pathway Microfinance. We encourage you to read these documents carefully to understand your rights and obligations as a valued customer.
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
                  <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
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

          <div className="mt-24 p-8 border border-dashed border-border rounded-3xl text-center">
            <p className="text-muted-foreground italic">
              RGP MF reserves the right to modify these terms at any time. Continued use of our services following such changes constitutes your acceptance of the revised terms.
            </p>
          </div>

        </div>
      </div>
    </section>
  </div>
);

export default TermsPage;

