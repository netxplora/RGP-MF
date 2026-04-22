import { Settings, Shield, Globe, HardDrive } from "lucide-react";
import { PageHero } from "@/components/public/PageHero";
import heroFaq from "@/assets/hero-faq.jpg";

const cookieTypes = [
  {
    icon: Shield,
    title: "1. Strictly Necessary Cookies",
    description: "These cookies are essential for you to browse the Website and use its features, such as accessing secure areas of the site (e.g., your digital banking portal). Disabling these cookies will prevent the core functionalities of our banking services from operating properly."
  },
  {
    icon: Settings,
    title: "2. Performance & Analytics Cookies",
    description: "These cookies collect information about how you use our Website, such as which pages you visit most often and if you encounter error messages. We use this data to improve how our Website works and to understand the needs of our customers."
  },
  {
    icon: HardDrive,
    title: "3. Functionality Cookies",
    description: "These cookies allow our Website to remember choices you make (such as your language or the region you are in) and provide enhanced, more personal features. They may also be used to provide services you have asked for, such as watching a video."
  },
  {
    icon: Globe,
    title: "4. Targeting & Advertising Cookies",
    description: "These cookies are used to deliver advertisements more relevant to you and your financial interests. They are also used to limit the number of times you see an advertisement and help measure the effectiveness of advertising campaigns."
  }
];

const CookiesPage = () => (
  <div className="bg-background min-h-screen">
    <PageHero 
      title="Cookie Policy" 
      description="Understanding how River Growth Pathway Microfinance uses cookies to deliver a secure and optimized digital experience." 
      image={heroFaq} 
    />
    
    <section className="py-20 lg:py-32">
      <div className="container px-4">
        
        <div className="max-w-4xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest mb-4 block">Transparency & Control</span>
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 font-serif">How We Use Cookies</h2>
          <p className="text-lg text-muted-foreground leading-relaxed mb-6">
            River Growth Pathway Microfinance uses cookies, web beacons, and similar tracking technologies to improve our services, enhance security, and personalize your experience on our website and digital banking platforms.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed">
            A cookie is a small text file placed on your device when you visit our Website. It enables the Website to remember your actions and preferences over a period of time, so you don't have to keep re-entering them whenever you come back to the site or browse from one page to another.
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-12 mb-20">
          {cookieTypes.map((cookie, idx) => (
<<<<<<< HEAD
            <div key={idx} className="flex flex-col sm:flex-row gap-6 p-8 rounded-3xl bg-surface border border-border hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300">
=======
            <div key={idx} className="flex flex-col sm:flex-row gap-6 p-8 rounded-3xl bg-surface border border-border">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <cookie.icon className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-foreground mb-3">{cookie.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {cookie.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-foreground mb-6 font-serif">Managing Your Cookie Preferences</h3>
          <div className="prose prose-muted max-w-none">
            <p className="text-muted-foreground leading-relaxed mb-6">
              You can control and manage cookies in various ways. Please keep in mind that removing or blocking cookies can negatively impact your user experience, and certain parts of our secure banking portal may no longer be fully accessible.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Most browsers allow you to view, manage, delete and block cookies for a specific website or all websites. Be aware that if you delete all cookies, any preferences you have set—including the preference to opt-out of cookies—will be lost.
            </p>
            <div className="p-8 rounded-2xl border border-dashed border-border bg-muted/20">
              <h4 className="font-bold text-foreground mb-2">Browser Configuration</h4>
              <p className="text-sm text-muted-foreground">
                For detailed guidance on how to control cookies for popular browsers, please visit the official help pages for Google Chrome, Mozilla Firefox, Microsoft Edge, or Apple Safari.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  </div>
);

export default CookiesPage;
