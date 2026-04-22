import { Briefcase, MapPin, Clock, Users, Heart, GraduationCap, TrendingUp, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/public/PageHero";
import heroCareers from "@/assets/hero-careers.jpg";

const openings = [
  { title: "SME Relationship Manager", location: "Port Harcourt (Aba Road)", type: "Full-time", department: "Business Banking" },
  { title: "Mobile Banking Developer", location: "Remote / Port Harcourt", type: "Full-time", department: "Technology" },
  { title: "Micro-Credit Officer", location: "Eleme / Oyigbo", type: "Full-time", department: "Operations" },
  { title: "Branch Operations Lead", location: "Obio-Akpor", type: "Full-time", department: "Operations" },
  { title: "Compliance & Risk Officer", location: "Port Harcourt", type: "Full-time", department: "Risk Management" },
  { title: "Agent Network Coordinator", location: "Rivers State (Field based)", type: "Full-time", department: "Agency Banking" },
];

const perks = [
  { icon: Heart, title: "Health & Wellness", description: "Comprehensive health insurance for you and your family." },
  { icon: GraduationCap, title: "Learning & Growth", description: "Sponsored certifications, conferences, and training programs." },
  { icon: TrendingUp, title: "Career Advancement", description: "Clear growth paths and internal promotion opportunities." },
  { icon: Users, title: "Inclusive Culture", description: "A diverse and supportive workplace where everyone thrives." },
];

const CareersPage = () => {
  return (
    <div className="bg-background min-h-screen">
      <PageHero 
        title="Impact Lives with RGP MF" 
        description="We're more than a bank; we're a community of innovators and problem solvers dedicated to financial inclusion in Rivers State." 
        image={heroCareers} 
      />

      <section className="py-20 lg:py-32 bg-muted/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 font-serif">Why Join the RGP MF Family?</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At RGP MF, your work directly contributes to the growth of over 10,000 small businesses and families across our state. We value curiosity, empathy, and a drive for excellence.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {perks.map(({ icon: Icon, title, description }) => (
<<<<<<< HEAD
              <div key={title} className="bg-card rounded-3xl border border-border p-8 text-center transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
              <div key={title} className="bg-card rounded-3xl border border-border p-8 text-center hover:border-primary transition-all duration-300">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:bg-primary transition-colors">
                  <Icon className="h-8 w-8 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="container">
          <div className="flex flex-col lg:flex-row gap-16 items-start">
            <div className="lg:w-1/3 sticky top-24">
              <h2 className="text-3xl font-bold text-foreground mb-6 font-serif">Our Workplace Culture</h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                We foster an environment where local insights meet global standards. We are fast-paced, collaborative, and deeply committed to our customers' success.
              </p>
              <div className="space-y-4">
                {[
                  "Customer-First Mindset",
                  "Transparency & Integrity",
                  "Continuous Innovation",
                  "Community Impact"
                ].map((value) => (
                  <div key={value} className="flex items-center gap-3 font-semibold text-foreground">
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                    {value}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="lg:w-2/3 w-full">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">Open Positions</h2>
                  <p className="text-muted-foreground text-sm flex items-center gap-2 mt-1">
                    <span className="h-2 w-2 rounded-full bg-green-500" /> {openings.length} Active roles
                  </p>
                </div>
                <Button variant="outline" size="sm">Filter by Department</Button>
              </div>
              
              <div className="space-y-6">
                {openings.map((job) => (
<<<<<<< HEAD
                  <div key={job.title} className="bg-card rounded-2xl border border-border p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-300 border-l-4 hover:border-l-secondary hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20 group">
=======
                  <div key={job.title} className="bg-card rounded-2xl border border-border p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-lg transition-all duration-300 border-l-4 hover:border-l-primary">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                    <div className="space-y-2">
                      <h3 className="text-xl font-bold text-foreground">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1.5"><Briefcase className="h-4 w-4 text-primary" />{job.department}</span>
                        <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-primary" />{job.location}</span>
                        <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-primary" />{job.type}</span>
                      </div>
                    </div>
                    <Button size="lg" className="shrink-0">Apply Now</Button>
                  </div>
                ))}
              </div>
              
<<<<<<< HEAD
              <div className="mt-12 p-8 rounded-3xl bg-surface border border-border text-center transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
              <div className="mt-12 p-8 rounded-3xl bg-surface border border-border text-center">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <h3 className="text-xl font-bold mb-2">Don't see a fit?</h3>
                <p className="text-muted-foreground mb-6">Send your CV to <span className="text-primary font-bold">careers@rgpmf.com</span> for future consideration.</p>
                <Button variant="outline">Join Talent Pool</Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CareersPage;
