import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock, MessageSquare, ShieldAlert, LifeBuoy } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { PageHero } from "@/components/public/PageHero";
import heroContact from "@/assets/hero-contact.jpg";

const departments = [
  { 
    name: "Customer Support", 
    email: "support@rgpmf.com", 
    phone: "0800-RGPMF-HELP",
    desc: "General inquiries, account issues, and digital banking support." 
  },
  { 
    name: "Loan Inquiries", 
    email: "loans@rgpmf.com", 
    phone: "0800-RGPMF-LOAN",
    desc: "Questions about personal, SME, or agricultural loan products." 
  },
  { 
    name: "Whistleblower & Ethics", 
    email: "ethics@rgpmf.com", 
    phone: "0800-RGPMF-SAFE",
    desc: "Report suspicious activities or unethical behavior securely." 
  }
];

const ContactPage = () => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast({ 
        title: "Message Received", 
        description: "Your reference number is #RMA-" + Math.floor(Math.random() * 9000 + 1000) + ". We'll reach out soon." 
      });
      (e.target as HTMLFormElement).reset();
    }, 1200);
  };

  return (
    <div className="bg-background min-h-screen">
      <PageHero 
        title="We're Here for You" 
        description="Have a question or need financial guidance? Our team in Port Harcourt is ready to assist you through every step of your journey." 
        image={heroContact} 
      />

      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-12">
            
            {/* Contact Info Column */}
            <div className="lg:col-span-1 space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Visit Our Office</h2>
                <p className="text-muted-foreground mb-8">Stop by our headquarters for a one-on-one consultation with our banking experts.</p>
                
                <div className="space-y-6">
<<<<<<< HEAD
                  <div className="flex gap-4 p-4 rounded-2xl bg-muted/30 border border-border/50 transition-all duration-300 hover:border-secondary/30 hover:shadow-lg hover:shadow-secondary/20">
=======
                  <div className="flex gap-4 p-4 rounded-2xl bg-muted/30 border border-border/50">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                    <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shrink-0">
                      <MapPin className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">Headquarters</p>
                      <p className="text-sm text-muted-foreground">12 Aba Road, Port Harcourt, Rivers State</p>
                    </div>
                  </div>
                  
<<<<<<< HEAD
                  <div className="flex gap-4 p-4 rounded-2xl bg-muted/30 border border-border/50 transition-all duration-300 hover:border-secondary/30 hover:shadow-lg hover:shadow-secondary/20">
=======
                  <div className="flex gap-4 p-4 rounded-2xl bg-muted/30 border border-border/50">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                    <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shrink-0">
                      <Phone className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">24/7 Hotline</p>
                      <p className="text-sm text-muted-foreground">+234 (0) 84 123 4567</p>
                    </div>
                  </div>
                  
<<<<<<< HEAD
                  <div className="flex gap-4 p-4 rounded-2xl bg-muted/30 border border-border/50 transition-all duration-300 hover:border-secondary/30 hover:shadow-lg hover:shadow-secondary/20">
=======
                  <div className="flex gap-4 p-4 rounded-2xl bg-muted/30 border border-border/50">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                    <div className="h-10 w-10 rounded-xl bg-primary flex items-center justify-center shrink-0">
                      <Clock className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-bold text-foreground">Banking Hours</p>
                      <p className="text-sm text-muted-foreground">Mon - Fri: 8:00 AM - 4:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

<<<<<<< HEAD
              <div className="p-8 rounded-3xl bg-primary text-white transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
              <div className="p-8 rounded-3xl bg-primary text-white">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <ShieldAlert className="h-8 w-8 mb-4 text-secondary" />
                <h3 className="text-xl font-bold mb-2">Report Fraud</h3>
                <p className="text-sm text-white/70 mb-4">Think your account is compromised? Call our emergency line immediately.</p>
                <Button variant="secondary" className="w-full">Call Emergency Line</Button>
              </div>
            </div>

            {/* Form Column */}
<<<<<<< HEAD
            <div className="lg:col-span-2 bg-card rounded-3xl border border-border p-8 md:p-12 shadow-sm transition-all duration-300 hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
            <div className="lg:col-span-2 bg-card rounded-3xl border border-border p-8 md:p-12 shadow-sm">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <div className="mb-10">
                <h2 className="text-3xl font-bold text-foreground mb-4 font-serif">Send Us a Message</h2>
                <p className="text-muted-foreground">Fill out the form below and the relevant department will review your request.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">First Name</label>
                    <Input placeholder="e.g. John" className="bg-muted/30 border-border/50" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Last Name</label>
                    <Input placeholder="e.g. Doe" className="bg-muted/30 border-border/50" required />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Email Address</label>
                    <Input type="email" placeholder="john@example.com" className="bg-muted/30 border-border/50" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold">Phone Number</label>
                    <Input placeholder="+234..." className="bg-muted/30 border-border/50" required />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold">Reason for Inquiry</label>
                  <select className="flex h-10 w-full rounded-md border border-border/50 bg-muted/30 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>General Support</option>
                    <option>Loan Application</option>
                    <option>Account Opening</option>
                    <option>Mobile App Feedback</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold">Your Message</label>
                  <Textarea placeholder="How can we help you today?" className="bg-muted/30 border-border/50" rows={6} required />
                </div>

                <Button type="submit" size="lg" disabled={loading} className="w-full md:w-auto px-12">
                  {loading ? "Sending..." : "Submit Message"}
                </Button>
              </form>
            </div>

          </div>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-20 bg-muted/20 border-t">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Talk to a Specialist</h2>
            <p className="text-muted-foreground">Direct lines to our specialized units for faster resolution.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {departments.map((dept) => (
<<<<<<< HEAD
              <div key={dept.name} className="bg-card p-8 rounded-3xl border border-border transition-all duration-300 group hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20">
=======
              <div key={dept.name} className="bg-card p-8 rounded-3xl border border-border hover:border-primary transition-colors group">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary transition-colors">
                  <LifeBuoy className="h-6 w-6 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{dept.name}</h3>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">{dept.desc}</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <Mail className="h-4 w-4" /> {dept.email}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                    <Phone className="h-4 w-4" /> {dept.phone}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
