import { ShieldCheck, Award, ThumbsUp, CheckCircle, Lock, Globe } from "lucide-react";

export function TrustSection() {
  return (
    <section className="py-24 lg:py-40 bg-background relative overflow-hidden">
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <Lock className="h-3 w-3 text-primary" />
              <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Bank-Grade Security</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground mb-8 leading-[1.1]">
              Banking Built on <br />
              <span className="text-primary italic">Generations</span> of Trust
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-10 max-w-xl">
              Since 2010, RGP MF has been at the forefront of financial stability in Rivers State. We combine heavy-duty security with human-centric service to ensure your prosperity is always protected.
            </p>
            <div className="grid sm:grid-cols-1 gap-8">
              {[
                { icon: ShieldCheck, title: "CBN Licensed & Regulated", desc: "Operating under the highest regulatory standards of the Central Bank and NDIC insured." },
                { icon: Award, title: "Premier Microfinance Status", desc: "Recognized annually for operational excellence and community transformation impact." },
                { icon: Globe, title: "Statewide Accessibility", desc: "Connecting over 1,000 communities through our robust digital and agent networks." },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex gap-5 group">
                  <div className="h-14 w-14 rounded-2xl bg-surface border flex items-center justify-center shrink-0 group-hover:bg-primary transition-colors duration-300">
                    <Icon className="h-6 w-6 text-primary group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div>
                    <h4 className="font-bold text-xl text-foreground mb-1.5">{title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            {/* Decorative background shape */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="grid grid-cols-2 gap-6 relative z-10">
              <div className="space-y-6 lg:translate-y-12">
<<<<<<< HEAD
                <div className="bg-white p-10 rounded-[2.5rem] border shadow-2xl shadow-primary/5 flex flex-col items-center text-center group hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300">
=======
                <div className="bg-white p-10 rounded-[2.5rem] border shadow-2xl shadow-primary/5 flex flex-col items-center text-center group hover:border-primary/50 transition-colors">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                  <div className="h-16 w-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6">
                    <CheckCircle className="h-8 w-8" />
                  </div>
                  <div className="text-4xl font-bold text-foreground mb-2">24/7</div>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Active Support</div>
                </div>
                
                <div className="bg-[#0A2342] p-10 rounded-[2.5rem] text-white flex flex-col items-center text-center shadow-2xl">
                  <div className="text-5xl font-bold mb-3">100%</div>
                  <div className="text-[10px] font-bold text-white/50 uppercase tracking-widest">Digital Uptime</div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-primary p-10 rounded-[2.5rem] text-white flex flex-col items-center text-center shadow-2xl">
                  <div className="text-5xl font-bold mb-3">50K+</div>
                  <div className="text-[10px] font-bold text-white/70 uppercase tracking-widest">Trusted Clients</div>
                </div>
                
<<<<<<< HEAD
                <div className="bg-white p-10 rounded-[2.5rem] border shadow-2xl shadow-primary/5 flex flex-col items-center text-center group hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300">
=======
                <div className="bg-white p-10 rounded-[2.5rem] border shadow-2xl shadow-primary/5 flex flex-col items-center text-center group hover:border-primary/50 transition-colors">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                  <div className="h-16 w-16 rounded-full bg-blue-50 text-primary flex items-center justify-center mb-6">
                    <Lock className="h-8 w-8" />
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-2">SECURE</div>
                  <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">AES-256 Bit</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

