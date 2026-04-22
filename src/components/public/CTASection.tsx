import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container px-4">
        <div className="relative bg-[#0A2342] rounded-[3rem] p-12 md:p-24 text-center overflow-hidden shadow-2xl border border-white/10 group">
          {/* Background effects */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full -mr-64 -mt-64 blur-[120px] group-hover:bg-primary/30 transition-colors duration-500" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-secondary/10 rounded-full -ml-32 -mb-32 blur-[100px]" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white text-[10px] font-bold uppercase tracking-widest mb-8 border border-white/10">
              <Sparkles className="h-4 w-4 text-secondary" />
              Empowering Rivers State
            </div>
            
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-8 leading-[1.1]">
              Ready to Start Your <br />
              <span className="text-secondary italic">Financial Success</span> Story?
            </h2>
            
            <p className="text-lg text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed">
              Join 50,000+ satisfied customers who have chosen RGP MF as their primary financial partner. Secure, accessible, and fast banking at your fingertips.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
              <Button size="lg" className="h-16 px-10 rounded-2xl bg-white text-primary hover:bg-secondary hover:text-white transition-all text-base font-bold gap-3 group/btn shadow-xl shadow-black/20" asChild>
                <Link to="/contact">
                  Open Account Today <ArrowRight className="h-5 w-5 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </Button>
              
              <Button size="lg" variant="outline" className="h-16 px-10 rounded-2xl border-white/20 text-white hover:bg-white/10 transition-all text-base font-bold bg-transparent" asChild>
                <Link to="/loans">Apply for Loan</Link>
              </Button>
            </div>
          </div>
          
          {/* Institutional subtext */}
          <div className="mt-16 pt-8 border-t border-white/5 flex flex-wrap justify-center gap-8 text-[10px] font-bold text-white/30 uppercase tracking-widest">
            <span>• RC: 123456</span>
            <span>• Licensed by CBN</span>
            <span>• NDIC Insured</span>
            <span>• Established 2010</span>
          </div>
        </div>
      </div>
    </section>
  );
}

