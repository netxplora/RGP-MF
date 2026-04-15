import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Landmark, PieChart, ShieldCheck, HelpCircle, MessageSquare, MapPin, Newspaper, Briefcase, Smartphone, User, Banknote, TrendingUp, Store } from "lucide-react";
import Logo from "./Logo";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

const servicesLinks = [
  { label: "Personal Banking", to: "/savings", desc: "Manage your daily finances with ease.", icon: User },
  { label: "Business Banking", to: "/corporate", desc: "Tailored solutions for your enterprise.", icon: Briefcase },
  { label: "Loans & Credit", to: "/loans", desc: "Fast approval and flexible repayment.", icon: Banknote },
  { label: "Savings & Investments", to: "/savings", desc: "Grow your wealth with high returns.", icon: TrendingUp },
  { label: "Digital Banking", to: "/digital-banking", desc: "Bank anywhere with our digital tools.", icon: Smartphone },
  { label: "Agent Banking", to: "/agency", desc: "Access services in your neighborhood.", icon: Store },
];

const personalLinks = [
  { label: "Savings Accounts", to: "/savings", desc: "Grow your wealth with competitive rates.", icon: PieChart },
  { label: "Checking Accounts", to: "/checking", desc: "Everyday banking for your lifestyle.", icon: Landmark },
  { label: "Loan Facilities", to: "/loans", desc: "Funding for your dreams and projects.", icon: Briefcase },
  { label: "Digital Banking", to: "/digital-banking", desc: "Bank anywhere, anytime with ease.", icon: Smartphone },
];

const businessLinks = [
  { label: "Corporate Solutions", to: "/corporate", desc: "Institutional banking for large scales.", icon: Landmark },
  { label: "Agency & POS", to: "/agency", desc: "Empower your business as an agent.", icon: Smartphone },
  { label: "SME Loans", to: "/loans", desc: "Fuel your business growth today.", icon: PieChart },
];

const institutionalLinks = [
  { label: "About RGP MF", to: "/about", icon: ShieldCheck },
  { label: "Branches", to: "/branches", icon: MapPin },
  { label: "Careers", to: "/careers", icon: Briefcase },
  { label: "News & Insights", to: "/news", icon: Newspaper },
  { label: "Help Center", to: "/faq", icon: HelpCircle },
];

export function PublicNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header 
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        isScrolled ? "bg-background/95 backdrop-blur-md border-border/50 shadow-sm" : "bg-background border-transparent"
      }`}
    >
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center group">
          <Logo className="h-10 lg:h-12" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:block">
          <NavigationMenu>
            <NavigationMenuList className="gap-2">
              <NavigationMenuItem>
                <Link to="/" className={`px-4 py-2 text-sm font-bold uppercase tracking-widest transition-colors ${location.pathname === "/" ? "text-primary" : "text-muted-foreground hover:text-primary"}`}>
                  Home
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent font-bold uppercase tracking-widest text-xs h-auto py-2">Services</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-6 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {servicesLinks.map((link) => (
                      <li key={link.label}>
                        <Link to={link.to} className="block select-none space-y-1 rounded-2xl p-4 leading-none no-underline outline-none transition-colors hover:bg-muted hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground group">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-lg bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                              <link.icon size={16} />
                            </div>
                            <div className="text-sm font-bold leading-none">{link.label}</div>
                          </div>
                          <p className="line-clamp-2 text-xs leading-snug text-muted-foreground pt-2">
                            {link.desc}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent font-bold uppercase tracking-widest text-xs h-auto py-2">Personal</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-6 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {personalLinks.map((link) => (
                      <li key={link.to}>
                        <Link to={link.to} className="block select-none space-y-1 rounded-2xl p-4 leading-none no-underline outline-none transition-colors hover:bg-muted hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground group">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                              <link.icon size={16} />
                            </div>
                            <div className="text-sm font-bold leading-none">{link.label}</div>
                          </div>
                          <p className="line-clamp-2 text-xs leading-snug text-muted-foreground pt-2">
                            {link.desc}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent font-bold uppercase tracking-widest text-xs h-auto py-2">Business</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-6 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                    {businessLinks.map((link) => (
                      <li key={link.to}>
                        <Link to={link.to} className="block select-none space-y-1 rounded-2xl p-4 leading-none no-underline outline-none transition-colors hover:bg-muted hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground group">
                          <div className="flex items-center gap-3">
                            <div className="h-8 w-8 rounded-lg bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-colors">
                              <link.icon size={16} />
                            </div>
                            <div className="text-sm font-bold leading-none">{link.label}</div>
                          </div>
                          <p className="line-clamp-2 text-xs leading-snug text-muted-foreground pt-2">
                            {link.desc}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className="bg-transparent font-bold uppercase tracking-widest text-xs h-auto py-2">Institutional</NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[400px] gap-3 p-4 md:w-[250px] lg:w-[300px]">
                    {institutionalLinks.map((link) => (
                      <li key={link.to}>
                        <Link to={link.to} className="flex items-center gap-3 select-none rounded-xl p-3 leading-none no-underline outline-none transition-colors hover:bg-muted hover:text-accent-foreground">
                          <link.icon size={16} className="text-primary" />
                          <div className="text-sm font-bold">{link.label}</div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <Button variant="ghost" className="font-bold text-xs uppercase tracking-widest" asChild>
            <Link to="/contact">Help</Link>
          </Button>
          <Button className="rounded-xl h-12 px-8 font-bold text-xs uppercase tracking-widest shadow-xl shadow-primary/20" asChild>
            <Link to="/contact">Get Started</Link>
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button className="lg:hidden p-2 rounded-xl hover:bg-muted transition-colors" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
      {open && (
        <div className="lg:hidden fixed inset-0 top-20 bg-background z-50 animate-in fade-in slide-in-from-top-5 duration-300">
          <nav className="container py-8 flex flex-col gap-6 h-[calc(100vh-80px)] overflow-y-auto">
             <div className="space-y-4">
               <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50 px-3">Main Navigation</p>
               <Link to="/" className="flex items-center justify-between p-4 rounded-2xl bg-muted/50 font-bold" onClick={() => setOpen(false)}>Home <ChevronDown className="-rotate-90 h-4 w-4" /></Link>
             </div>

             <div className="space-y-4">
               <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50 px-3">Our Services</p>
               <div className="grid grid-cols-1 gap-2">
                 {servicesLinks.map(link => (
                   <Link key={link.label} to={link.to} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-muted transition-colors" onClick={() => setOpen(false)}>
                     <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary"><link.icon size={18} /></div>
                     <span className="font-bold">{link.label}</span>
                   </Link>
                 ))}
               </div>
             </div>

             <div className="space-y-4">
               <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50 px-3">Personal Banking</p>
               <div className="grid grid-cols-1 gap-2">
                 {personalLinks.map(link => (
                   <Link key={link.to} to={link.to} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-muted transition-colors" onClick={() => setOpen(false)}>
                     <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary"><link.icon size={18} /></div>
                     <span className="font-bold">{link.label}</span>
                   </Link>
                 ))}
               </div>
             </div>

             <div className="space-y-4">
               <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50 px-3">Business Banking</p>
               <div className="grid grid-cols-1 gap-2">
                 {businessLinks.map(link => (
                   <Link key={link.to} to={link.to} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-muted transition-colors" onClick={() => setOpen(false)}>
                     <div className="h-10 w-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary"><link.icon size={18} /></div>
                     <span className="font-bold">{link.label}</span>
                   </Link>
                 ))}
               </div>
             </div>

             <div className="mt-auto pt-8 border-t space-y-4">
                <Button className="w-full h-16 rounded-2xl text-base font-bold" asChild onClick={() => setOpen(false)}>
                  <Link to="/contact text-white">Client Portal Login</Link>
                </Button>
                <div className="flex justify-center gap-6 pb-8">
                   {[Landmark, Globe, MessageSquare].map((Icon, idx) => (
                      <div key={idx} className="h-12 w-12 rounded-full border border-border flex items-center justify-center text-muted-foreground"><Icon size={20} /></div>
                   ))}
                </div>
             </div>
          </nav>
        </div>
      )}
    </header>
  );
}
