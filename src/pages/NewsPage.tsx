import { CalendarDays, ArrowRight, Tag, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PageHero } from "@/components/public/PageHero";
import heroNews from "@/assets/hero-news.jpg";

const articles = [
  { id: 1, title: "RGP MF Launches Mobile Banking App for Rivers State", excerpt: "Customers across Rivers State can now enjoy seamless banking on the go with our new mobile application featuring enhanced security and faster transactions.", date: "March 28, 2026", category: "Product Update", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop" },
  { id: 2, title: "SME Loan Facility Expanded for Rivers State Businesses", excerpt: "RGP MF expands lending to support small and medium enterprises across Rivers State with competitive interest rates and fast approvals.", date: "March 15, 2026", category: "Press Release", image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop" },
  { id: 3, title: "Financial Literacy Week: Free Workshops in Port Harcourt", excerpt: "Join our free financial literacy workshops happening across all branches in Rivers State. Learn budgeting, saving, and investing fundamentals.", date: "March 5, 2026", category: "Community", image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop" },
  { id: 4, title: "New Agent Banking Points Launched in Obio-Akpor", excerpt: "RGP MF expands its agent banking network in Obio-Akpor, bringing quality banking services closer to market traders and business owners.", date: "February 20, 2026", category: "Expansion", image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=600&h=400&fit=crop" },
  { id: 5, title: "Quarterly Results: Strong Growth in Digital Banking", excerpt: "RGP MF records 45% growth in digital banking transactions in Q4, reflecting our commitment to serving the Rivers State community.", date: "February 10, 2026", category: "Financial Results", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop" },
  { id: 6, title: "Protecting Your Banking Accounts: Security Tips", excerpt: "Learn essential tips to keep your banking information safe and secure. Stay ahead of fraud with practical advice from RGP MF.", date: "January 28, 2026", category: "Security", image: "https://images.unsplash.com/photo-1563986768609-322da13575f2?w=600&h=400&fit=crop" },
];

const NewsPage = () => {
  const featured = articles[0];
  const remaining = articles.slice(1);

  return (
    <div className="bg-background min-h-screen">
      <PageHero 
        title="Knowledge & Insights" 
        description="Stay updated with the latest financial trends, bank announcements, and community success stories from across Rivers State." 
        image={heroNews} 
      />

      <section className="py-20">
        <div className="container">
          
          {/* Featured Article */}
          <div className="mb-20">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-8 text-center lg:text-left">Featured Story</h2>
<<<<<<< HEAD
            <div className="grid lg:grid-cols-2 gap-12 items-center bg-card rounded-[2.5rem] border border-border overflow-hidden p-4 md:p-8 lg:p-0 transition-all duration-300 hover:border-secondary/30 hover:shadow-2xl hover:shadow-secondary/20">
=======
            <div className="grid lg:grid-cols-2 gap-12 items-center bg-card rounded-[2.5rem] border border-border overflow-hidden p-4 md:p-8 lg:p-0">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <div className="aspect-[16/10] lg:aspect-square overflow-hidden lg:rounded-none rounded-2xl">
                <img src={featured.image} alt={featured.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="lg:p-12 space-y-6">
                <div className="flex items-center gap-4">
                  <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">{featured.category}</span>
                  <span className="text-sm text-muted-foreground font-medium">{featured.date}</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-foreground font-serif leading-tight">{featured.title}</h3>
                <p className="text-lg text-muted-foreground leading-relaxed">{featured.excerpt}</p>
                <Button size="lg" variant="outline" className="group">
                  Read Full Article <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          </div>

          <hr className="mb-20 border-border/50" />

          {/* Grid Articles */}
          <div className="mb-20">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-12">Latest Updates</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {remaining.map((article) => (
<<<<<<< HEAD
                <article key={article.id} className="flex flex-col h-full bg-card rounded-3xl border border-border group transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
                <article key={article.id} className="flex flex-col h-full bg-card rounded-3xl border border-border group hover:border-primary transition-all duration-300">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                  <div className="aspect-video overflow-hidden rounded-t-3xl border-b border-border">
                    <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                  </div>
                  <div className="p-8 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-2 py-1 rounded">{article.category}</span>
                      <span className="text-xs text-muted-foreground font-medium">{article.date}</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-4 font-serif leading-snug group-hover:text-primary transition-colors">{article.title}</h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-8 leading-relaxed flex-1">{article.excerpt}</p>
                    <Button variant="ghost" className="p-0 h-auto text-primary justify-start hover:bg-transparent hover:text-primary hover:underline">
                      Read More <ArrowRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 lg:py-32 bg-primary text-white">
        <div className="container">
<<<<<<< HEAD
            <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-3xl rounded-[3rem] p-10 md:p-16 border border-white/20 relative overflow-hidden text-center transition-all duration-300 hover:border-secondary/30 hover:shadow-2xl hover:shadow-secondary/20">
=======
          <div className="max-w-4xl mx-auto bg-white/10 backdrop-blur-3xl rounded-[3rem] p-10 md:p-16 border border-white/20 relative overflow-hidden text-center">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
            <div className="relative z-10">
              <Mail className="h-10 w-10 text-secondary mx-auto mb-6" />
              <h2 className="text-3xl md:text-5xl font-bold mb-6 font-serif">Stay Ahead in Finance</h2>
              <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">Get the monthly RGP MF Insight newsletter delivered to your inbox. Market trends, bank news, and success stories.</p>
              
              <form className="flex flex-col sm:flex-row gap-4 max-w-2xl mx-auto">
                <Input placeholder="Enter your email" className="bg-white/10 border-white/20 text-white placeholder:text-white/40 h-14 rounded-2xl" />
                <Button variant="accent" size="lg" className="h-14 px-10 rounded-2xl">Subscribe Now</Button>
              </form>
              <p className="text-[10px] text-white/30 mt-6 uppercase tracking-widest">No spam. Only high-value insights. Unsubscribe anytime.</p>
            </div>
            
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/20 rounded-full blur-[100px] -mr-32 -mt-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px] -ml-32 -mb-32" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewsPage;
