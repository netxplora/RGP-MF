import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin, ArrowRight, ShieldCheck } from "lucide-react";
import Logo from "./Logo";
import { Button } from "@/components/ui/button";

const personalLinks = [
  { label: "Savings Plans", to: "/savings" },
  { label: "Checking Accounts", to: "/checking" },
  { label: "Loan Facilities", to: "/loans" },
  { label: "Digital Banking", to: "/digital-banking" },
];

const businessLinks = [
  { label: "Corporate Solutions", to: "/corporate" },
  { label: "Agency & POS", to: "/agency" },
  { label: "SME Funding", to: "/loans" },
<<<<<<< HEAD
=======
<<<<<<< HEAD
=======
  { label: "Payroll Control", to: "/corporate" },
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
];

const companyLinks = [
  { label: "Our Story", to: "/about" },
  { label: "Branch Network", to: "/branches" },
  { label: "Career Portal", to: "/careers" },
  { label: "News & Insights", to: "/news" },
  { label: "Help Center", to: "/faq" },
];

const legalLinks = [
  { label: "Privacy Policy", to: "/privacy" },
  { label: "Terms of Service", to: "/terms" },
<<<<<<< HEAD
  { label: "Cookie Policy", to: "/cookies" },
  { label: "Compliance", to: "/compliance" },
=======
<<<<<<< HEAD
  { label: "Cookie Policy", to: "/cookies" },
  { label: "Compliance", to: "/compliance" },
=======
  { label: "Cookie Policy", to: "/privacy" },
  { label: "Compliance", to: "/contact" },
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
];

export function PublicFooter() {
  return (
    <footer className="bg-[#0A1A2F] text-white pt-24 pb-12 overflow-hidden relative">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          <div className="lg:col-span-1 sm:col-span-2">
            <div className="mb-8 text-center sm:text-left">
              <Logo invert={true} className="h-10 lg:h-12 mx-auto sm:mx-0" />
            </div>
            <p className="text-white/50 text-[15px] leading-relaxed mb-8 max-w-sm mx-auto sm:mx-0 text-center sm:text-left">
              Established in 2010, River Growth Pathway Microfinance is dedicated to providing premium digital banking solutions and empowering communities across Rivers State.
            </p>
            <div className="flex gap-4 justify-center sm:justify-start">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <Link key={i} to="#" className="h-10 w-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300">
                  <Icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-8 text-xs uppercase tracking-[0.2em] relative inline-block">
<<<<<<< HEAD
              Personal Banking
=======
<<<<<<< HEAD
              Personal Banking
=======
              Personal
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-primary" />
            </h4>
            <ul className="space-y-4">
              {personalLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-white/50 hover:text-primary transition-colors text-[14px] flex items-center gap-2 group">
                    <span className="h-1 w-1 rounded-full bg-white/20 group-hover:bg-primary transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-8 text-xs uppercase tracking-[0.2em] relative inline-block">
<<<<<<< HEAD
              Business Banking
=======
<<<<<<< HEAD
              Business Banking
=======
              Business
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-secondary" />
            </h4>
            <ul className="space-y-4">
              {businessLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-white/50 hover:text-secondary transition-colors text-[14px] flex items-center gap-2 group">
                    <span className="h-1 w-1 rounded-full bg-white/20 group-hover:bg-secondary transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-8 text-xs uppercase tracking-[0.2em] relative inline-block">
              Company
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-primary" />
            </h4>
            <ul className="space-y-4">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-white/50 hover:text-primary transition-colors text-[14px] flex items-center gap-2 group">
                    <span className="h-1 w-1 rounded-full bg-white/20 group-hover:bg-primary transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-8 text-xs uppercase tracking-[0.2em] relative inline-block">
<<<<<<< HEAD
              Legal
=======
<<<<<<< HEAD
              Legal
=======
              Institutional
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-secondary" />
            </h4>
            <ul className="space-y-4">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.to} className="text-white/50 hover:text-secondary transition-colors text-[14px] flex items-center gap-2 group">
                    <span className="h-1 w-1 rounded-full bg-white/20 group-hover:bg-secondary transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-20 pt-16 border-t border-white/5 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h4 className="font-bold text-white mb-8 text-xs uppercase tracking-[0.2em] relative inline-block">
              Stay Connected
              <span className="absolute -bottom-2 left-0 w-8 h-0.5 bg-primary" />
            </h4>
            <p className="text-white/50 text-sm mb-6 leading-relaxed">
              Subscribe to get the latest financial insights and bank updates from RGP MF.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm flex-grow focus:outline-none focus:border-primary transition-colors"
              />
              <Button size="icon" className="h-12 w-16 group">
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
             <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                   <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                   <p className="text-white text-sm font-bold mb-1">Headquarters</p>
                   <p className="text-white/50 text-xs">Port Harcourt, Rivers State, Nigeria</p>
                </div>
             </div>
             <div className="flex items-start gap-4">
                <div className="h-10 w-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                   <Phone className="h-5 w-5 text-secondary" />
                </div>
                <div>
                   <p className="text-white text-sm font-bold mb-1">Direct Line</p>
                   <p className="text-white/50 text-xs">+234 (0) 84 123 4567</p>
                </div>
             </div>
          </div>
        </div>

        <div className="pt-12 mt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 text-center md:text-left">
            <div className="flex items-center gap-3 text-white/30 text-xs">
              <p>© 2026 River Growth Pathway Microfinance RC: 123456</p>
            </div>
            <div className="flex items-center gap-2 text-white/30 text-[10px] sm:text-xs">
              <ShieldCheck className="h-4 w-4 text-emerald-500/50" />
              <p>Licensed by the Central Bank of Nigeria (CBN). NDIC Insured.</p>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-[10px] uppercase font-bold tracking-widest text-white/30">
            <Link to="/branches" className="hover:text-primary transition-colors">Find Branch</Link>
            <Link to="/faq" className="hover:text-primary transition-colors">Help Center</Link>
            <Link to="/news" className="hover:text-primary transition-colors">Newsroom</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

