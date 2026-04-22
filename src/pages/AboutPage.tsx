import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Target, Eye, Heart, Users, Award, Building } from "lucide-react";
import { PageHero } from "@/components/public/PageHero";
import heroAbout from "@/assets/hero-about.png";
import leaderCEO from "@/assets/leader-ceo.png";
import leaderCOO from "@/assets/leader-coo.png";
import leaderDigital from "@/assets/leader-digital.png";
import leaderMicro from "@/assets/leader-micro.png";

const leaders = [
  { name: "Dr. Samuel Okoro", role: "Chief Executive Officer", bio: "With over 25 years in retail banking, Dr. Okoro is a visionary leader dedicated to expanding financial access across underserved regions.", image: leaderCEO },
  { name: "Mrs. Amina Yusuf", role: "Chief Operating Officer", bio: "Amina brings expertise in micro-lending and community-led finance, overseeing RGP MF's operational integrity and growth.", image: leaderCOO },
  { name: "Engr. David Okon", role: "Head of Digital Strategy", bio: "David leads our digital transformation efforts, ensuring our mobile and USSD platforms remain secure, intuitive, and accessible.", image: leaderDigital },
  { name: "Ms. Blessing Chinedu", role: "Head of Micro-Entrepreneurship", bio: "Blessing focuses on developing financial products that empower small business owners to scale and thrive.", image: leaderMicro },
];

const values = [
  { icon: Heart, title: "Integrity", description: "We maintain the highest ethical standards in all our dealings." },
  { icon: Users, title: "Customer Focus", description: "Our customers are at the heart of everything we do." },
  { icon: Award, title: "Innovation", description: "We continuously seek better ways to serve our communities." },
  { icon: Building, title: "Community Impact", description: "We invest in the growth and development of our communities." },
];

const AboutPage = () => {
  return (
    <>
      <PageHero 
        title="About River Growth Pathway Microfinance" 
        description="Driving financial inclusion and community prosperity through innovative, human-centered banking solutions since 2010." 
        image={heroAbout} 
      />

      <section className="py-20 lg:py-32">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Our Legacy</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Built on Trust, <br />Powered by Progress</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2010, RGP MF emerged from a pressing need for accessible financial services in underserved communities. What started as a small microfinance project has grown into a regional leader in digital micro banking.
                </p>
                <p>
                  Our journey has been defined by a deep-seated commitment to our customers. We understand that behind every transaction is a human story—a dream of owning a home, a vision for a thriving business, or a commitment to a child's education.
                </p>
                <p>
                  Today, we serve over 50,000 customers across a network of digital channels and physical branches, providing the financial heartbeat for micro-entrepreneurs and families alike.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
<<<<<<< HEAD
              <div className="bg-primary/5 rounded-2xl p-8 border border-primary/10 transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
              <div className="bg-primary/5 rounded-2xl p-8 border border-primary/10">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Our Mission</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  To provide accessible, affordable, and sustainable financial services that enable individuals and micro-enterprises to build wealth and achieve economic security.
                </p>
              </div>
<<<<<<< HEAD
              <div className="bg-primary/5 rounded-2xl p-8 border border-primary/10 transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
              <div className="bg-primary/5 rounded-2xl p-8 border border-primary/10">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Eye className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">Our Vision</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  To be the preferred digital microfinance partner, recognized for our commitment to financial literacy, innovation, and community-led growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-surface">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">The RGP MF Advantage</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">What Sets Us Apart</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map(({ icon: Icon, title, description }) => (
<<<<<<< HEAD
              <div key={title} className="bg-card rounded-xl p-8 border transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
              <div key={title} className="bg-card rounded-xl p-8 border hover:shadow-lg transition-all duration-300">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <div className="h-14 w-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <Icon className="h-7 w-7 text-primary" />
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
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Our Reach</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Empowering Every Corner of the Community</h2>
            </div>
            <div className="text-muted-foreground text-sm max-w-xs">
              Through our hybrid model of digital accessibility and physical presence, we ensure no one is left behind.
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: "Active Customers", value: "50,000+" },
              { label: "Loans Disbursed", value: "₦10B+" },
              { label: "Banking Agents", value: "2,500+" },
              { label: "Community Projects", value: "150+" },
            ].map(({ label, value }) => (
<<<<<<< HEAD
              <div key={label} className="p-8 bg-surface rounded-2xl text-center border transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
              <div key={label} className="p-8 bg-surface rounded-2xl text-center border">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{value}</div>
                <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 lg:py-32 bg-surface">
        <div className="container">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Our Leadership</p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">The People Behind the Promise</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Meet the dedicated team working to transform the financial landscape and empower our community.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leaders.map(({ name, role, bio, image }) => (
              <div key={name} className="group">
                <div className="relative mb-6 overflow-hidden rounded-2xl aspect-[4/5]">
                  <img 
                    src={image} 
                    alt={name} 
                    className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-white text-xs leading-relaxed">{bio}</p>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-1">{name}</h3>
                <p className="text-sm text-primary font-medium">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 lg:py-32 bg-primary text-white">
        <div className="container">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Values That Guide Us</h2>
            <p className="text-white/70 max-w-2xl mx-auto">Our culture is built on a foundation of integrity, empowerment, and local impact.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 text-center">
            {[
              { title: "Integrity", desc: "Transparency in every transaction and honesty in every interaction." },
              { title: "Empowerment", desc: "Equipping our customers with the tools they need to achieve financial independence." },
              { title: "Inclusion", desc: "Banking for everyone, regardless of background or financial status." }
            ].map(({ title, desc }) => (
<<<<<<< HEAD
              <div key={title} className="p-8 rounded-2xl bg-white/5 border border-white/10 transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
              <div key={title} className="p-8 rounded-2xl bg-white/5 border border-white/10">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <h3 className="text-xl font-bold mb-3">{title}</h3>
                <p className="text-white/60 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="container text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Ready to Grow with Us?</h2>
          <p className="text-muted-foreground text-lg mb-10">
            Join thousands of satisfied customers who have chosen RGP MF as their partner in financial growth. Our specialists are ready to help you find the right path.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link to="/contact">Contact a Loan Specialist</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/services">Explore Our Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;
