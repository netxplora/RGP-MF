<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, User, Briefcase, Banknote, Smartphone, Store, Globe, Landmark, MessageSquare } from "lucide-react";
import Logo from "./Logo";

const servicesDropdownLinks = [
  { label: "Personal Banking", to: "/savings", desc: "Savings, checking, and everyday accounts.", icon: User },
  { label: "Business Banking", to: "/corporate", desc: "Tailored solutions for your enterprise.", icon: Briefcase },
  { label: "Loans & Credit", to: "/loans", desc: "Fast approval and flexible repayment.", icon: Banknote },
<<<<<<< HEAD
=======
=======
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
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
  { label: "Digital Banking", to: "/digital-banking", desc: "Bank anywhere with our digital tools.", icon: Smartphone },
  { label: "Agent Banking", to: "/agency", desc: "Access services in your neighborhood.", icon: Store },
];

<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
const moreLinks = [
  { label: "About Us", to: "/about" },
  { label: "Branches", to: "/branches" },
  { label: "News", to: "/news" },
  { label: "Careers", to: "/careers" },
  { label: "FAQ", to: "/faq" },
<<<<<<< HEAD
=======
=======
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
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
];

export function PublicNavbar() {
  const [isScrolled, setIsScrolled] = useState(false);
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  // Close mobile nav on route change
  useEffect(() => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
    setMobileMoreOpen(false);
    setDesktopDropdownOpen(false);
  }, [location.pathname]);
<<<<<<< HEAD
=======
=======
  const [open, setOpen] = useState(false);
  const location = useLocation();
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
  // Close desktop dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDesktopDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDesktopMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setDesktopDropdownOpen(true);
  };

  const handleDesktopMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setDesktopDropdownOpen(false);
    }, 200);
  };

  const isActive = (path: string) => location.pathname === path;
  const isServiceActive = servicesDropdownLinks.some(link => isActive(link.to)) || isActive("/services") || isActive("/checking");

  const navLinkClass = (path: string) =>
    `px-4 py-2 text-sm font-bold uppercase tracking-widest transition-colors ${
      isActive(path) ? "text-primary" : "text-muted-foreground hover:text-primary"
    }`;

  return (
    <header
<<<<<<< HEAD
=======
=======
  return (
    <header 
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
      className={`sticky top-0 z-50 transition-all duration-300 border-b ${
        isScrolled ? "bg-background/95 backdrop-blur-md border-border/50 shadow-sm" : "bg-background border-transparent"
      }`}
    >
      <div className="container flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center group">
          <Logo className="h-10 lg:h-12" />
        </Link>

        {/* Desktop Navigation */}
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
        <nav className="hidden lg:flex items-center gap-1">
          <Link to="/" className={navLinkClass("/")}>
            Home
          </Link>

          <Link to="/about" className={navLinkClass("/about")}>
            About
          </Link>

          {/* Services with dropdown on hover, click navigates to /services */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={handleDesktopMouseEnter}
            onMouseLeave={handleDesktopMouseLeave}
          >
            <button
              onClick={() => navigate("/services")}
              className={`flex items-center gap-1 px-4 py-2 text-sm font-bold uppercase tracking-widest transition-colors ${
                isServiceActive ? "text-primary" : "text-muted-foreground hover:text-primary"
              }`}
            >
              Services
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${desktopDropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            {/* Desktop Dropdown */}
            <div
              className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all duration-200 ${
                desktopDropdownOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-2 pointer-events-none"
              }`}
            >
              <div className="w-[520px] bg-background rounded-2xl border border-border shadow-xl p-5">
                <ul className="grid grid-cols-2 gap-2">
                  {servicesDropdownLinks.map((link) => (
                    <li key={link.to}>
                      <Link
                        to={link.to}
                        className="flex items-start gap-3 rounded-xl p-3.5 transition-colors hover:bg-muted group"
                      >
                        <div className="h-9 w-9 rounded-lg bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors shrink-0 mt-0.5">
                          <link.icon size={16} />
                        </div>
                        <div>
                          <div className="text-sm font-bold text-foreground leading-none mb-1">{link.label}</div>
                          <p className="text-xs text-muted-foreground leading-snug">{link.desc}</p>
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 pt-3 border-t border-border">
                  <Link
                    to="/services"
                    className="flex items-center justify-center gap-2 py-2.5 text-xs font-bold uppercase tracking-widest text-primary hover:text-primary/80 transition-colors"
                  >
                    View All Services
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Link to="/contact" className={navLinkClass("/contact")}>
            Contact
          </Link>

          {/* More dropdown for secondary pages */}
          <div className="relative group">
            <button
              className="flex items-center gap-1 px-4 py-2 text-sm font-bold uppercase tracking-widest text-muted-foreground hover:text-primary transition-colors"
            >
              More
              <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
            </button>
            <div className="absolute top-full right-0 pt-3 opacity-0 -translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-200">
              <div className="w-[200px] bg-background rounded-xl border border-border shadow-xl p-2">
                {moreLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`block px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
                      isActive(link.to) ? "text-primary bg-primary/5" : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <Button className="rounded-xl h-12 px-8 font-bold text-xs uppercase tracking-widest shadow-xl shadow-primary/20" asChild>
            <Link to="/contact">Open Account</Link>
<<<<<<< HEAD
=======
=======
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
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
          </Button>
        </div>

        {/* Mobile Toggle */}
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
        <button
          className="lg:hidden p-2 rounded-xl hover:bg-muted transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X /> : <Menu />}
<<<<<<< HEAD
=======
=======
        <button className="lg:hidden p-2 rounded-xl hover:bg-muted transition-colors" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
<<<<<<< HEAD
=======
<<<<<<< HEAD
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-20 bg-background z-50 animate-in fade-in slide-in-from-top-5 duration-300">
          <nav className="container py-8 flex flex-col gap-4 h-[calc(100vh-80px)] overflow-y-auto">
            {/* Home */}
            <Link
              to="/"
              className={`flex items-center justify-between p-4 rounded-2xl font-bold transition-colors ${
                isActive("/") ? "bg-primary/10 text-primary" : "bg-muted/50 text-foreground hover:bg-muted"
              }`}
              onClick={() => setMobileOpen(false)}
            >
              Home
              <ChevronDown className="-rotate-90 h-4 w-4" />
            </Link>

            {/* About */}
            <Link
              to="/about"
              className={`flex items-center justify-between p-4 rounded-2xl font-bold transition-colors ${
                isActive("/about") ? "bg-primary/10 text-primary" : "bg-muted/50 text-foreground hover:bg-muted"
              }`}
              onClick={() => setMobileOpen(false)}
            >
              About Us
              <ChevronDown className="-rotate-90 h-4 w-4" />
            </Link>

            {/* Services - collapsible */}
            <div className="space-y-2">
              <button
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                className="flex items-center justify-between w-full p-4 rounded-2xl bg-muted/50 font-bold text-foreground hover:bg-muted transition-colors"
              >
                Services
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`} />
              </button>

              {mobileServicesOpen && (
                <div className="space-y-1 pl-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  {/* Link to main Services page */}
                  <Link
                    to="/services"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-primary/5 text-primary font-bold transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    All Services
                  </Link>
                  {servicesDropdownLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`flex items-center gap-4 p-4 rounded-2xl transition-colors ${
                        isActive(link.to) ? "bg-primary/10 text-primary" : "hover:bg-muted"
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <div className="h-10 w-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                        <link.icon size={18} />
                      </div>
                      <div>
                        <span className="font-bold text-sm">{link.label}</span>
                        <p className="text-xs text-muted-foreground mt-0.5">{link.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Contact */}
            <Link
              to="/contact"
              className={`flex items-center justify-between p-4 rounded-2xl font-bold transition-colors ${
                isActive("/contact") ? "bg-primary/10 text-primary" : "bg-muted/50 text-foreground hover:bg-muted"
              }`}
              onClick={() => setMobileOpen(false)}
            >
              Contact
              <ChevronDown className="-rotate-90 h-4 w-4" />
            </Link>

            {/* More - collapsible */}
            <div className="space-y-2">
              <button
                onClick={() => setMobileMoreOpen(!mobileMoreOpen)}
                className="flex items-center justify-between w-full p-4 rounded-2xl bg-muted/50 font-bold text-foreground hover:bg-muted transition-colors"
              >
                More
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${mobileMoreOpen ? "rotate-180" : ""}`} />
              </button>

              {mobileMoreOpen && (
                <div className="space-y-1 pl-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  {moreLinks.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`flex items-center gap-4 p-4 rounded-2xl transition-colors ${
                        isActive(link.to) ? "bg-primary/10 text-primary" : "hover:bg-muted"
                      }`}
                      onClick={() => setMobileOpen(false)}
                    >
                      <span className="font-bold text-sm">{link.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Mobile CTA */}
            <div className="mt-auto pt-8 border-t space-y-4">
              <Button className="w-full h-16 rounded-2xl text-base font-bold" asChild>
                <Link to="/contact" onClick={() => setMobileOpen(false)}>
                  Open Account
                </Link>
              </Button>
              <div className="flex justify-center gap-6 pb-8">
                {[Landmark, Globe, MessageSquare].map((Icon, idx) => (
                  <div key={idx} className="h-12 w-12 rounded-full border border-border flex items-center justify-center text-muted-foreground">
                    <Icon size={20} />
                  </div>
                ))}
              </div>
            </div>
<<<<<<< HEAD
=======
=======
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
>>>>>>> ee41f2a27cde2f73727980a155dde8e972088d82
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
          </nav>
        </div>
      )}
    </header>
  );
}
