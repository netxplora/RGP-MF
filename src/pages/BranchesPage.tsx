import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { MapPin, Phone, Clock, Navigation, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/public/PageHero";
import heroBranches from "@/assets/hero-branches.png";

const branches = [
  { 
    id: "head-office",
    name: "Head Office – Port Harcourt", 
    address: "12 Aba Road, Port Harcourt, Rivers State", 
    phone: "+234 84 123 4567", 
    hours: "Mon–Fri: 8:00 AM – 4:00 PM", 
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.7600!2d7.0498!3d4.8156!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069cea39cb3f619%3A0x7a78e0cc0e2e53a0!2s12+Aba+Rd%2C+Port+Harcourt!5e0!3m2!1sen!2sng!4v1700000000000",
    type: "Head Office" 
  },
  { 
    id: "d-line",
    name: "D-Line Branch", 
    address: "45 Ikwerre Road, D-Line, Port Harcourt", 
    phone: "+234 84 234 5678", 
    hours: "Mon–Fri: 8:00 AM – 4:00 PM", 
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.7800!2d7.0134!3d4.7942!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069cef79b000001%3A0x0!2s45+Ikwerre+Rd%2C+Port+Harcourt!5e0!3m2!1sen!2sng!4v1700000000001",
    type: "Branch" 
  },
  { 
    id: "obio-akpor",
    name: "Obio-Akpor Branch", 
    address: "Rukpokwu Junction, Obio-Akpor, Rivers State", 
    phone: "+234 84 345 6789", 
    hours: "Mon–Fri: 8:00 AM – 4:00 PM", 
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.8200!2d7.0227!3d4.8596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069d1a39b000001%3A0x0!2sRukpokwu+Junction!5e0!3m2!1sen!2sng!4v1700000000002",
    type: "Branch" 
  },
  { 
    id: "eleme",
    name: "Eleme Branch", 
    address: "15 Refinery Road, Eleme, Rivers State", 
    phone: "+234 84 456 7890", 
    hours: "Mon–Fri: 8:00 AM – 3:30 PM", 
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.9200!2d7.1189!3d4.7373!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069d3e39b000001%3A0x0!2sRefinery+Rd%2C+Eleme!5e0!3m2!1sen!2sng!4v1700000000003",
    type: "Branch" 
  },
  { 
    id: "oyigbo",
    name: "Oyigbo Branch", 
    address: "Market Road, Oyigbo, Rivers State", 
    phone: "+234 84 567 8901", 
    hours: "Mon–Fri: 8:00 AM – 3:30 PM", 
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.7600!2d7.1536!3d4.8744!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069d5e39b000001%3A0x0!2sMarket+Rd%2C+Oyigbo!5e0!3m2!1sen!2sng!4v1700000000004",
    type: "Branch" 
  },
  { 
    id: "bonny",
    name: "Bonny Island Branch", 
    address: "Main Street, Bonny Island, Rivers State", 
    phone: "+234 84 678 9012", 
    hours: "Mon–Fri: 8:00 AM – 3:30 PM", 
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.2400!2d7.1678!3d4.4393!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10682fe39b000001%3A0x0!2sMain+St%2C+Bonny!5e0!3m2!1sen!2sng!4v1700000000005",
    type: "Branch" 
  },
];

const BranchesPage = () => {
  const [selectedBranch, setSelectedBranch] = useState(branches[0]);
  const mapRef = useRef<HTMLDivElement>(null);

  const handleViewOnMap = (branch: typeof branches[0]) => {
    setSelectedBranch(branch);
    mapRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="min-h-screen bg-background">
      <PageHero 
        title="Find a Branch" 
        description="With branches across Rivers State, we're always close to your home and business. Experience banking with a human touch." 
        image={heroBranches} 
      />

      <section className="py-20 lg:py-32">
        <div className="container">
          <div className="grid lg:grid-cols-12 gap-12">
            
            {/* Branch List */}
            <div className="lg:col-span-5 space-y-6">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">Our Network</h2>
                <p className="text-sm text-muted-foreground">Select a location to view its details and map position.</p>
              </div>
              
              <div className="space-y-4 max-h-[800px] overflow-y-auto pr-2 custom-scrollbar">
                {branches.map((branch) => (
                  <div 
                    key={branch.id} 
                    className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer ${
                      selectedBranch.id === branch.id 
                      ? "bg-primary/5 border-primary shadow-md ring-1 ring-primary/20" 
<<<<<<< HEAD
                      : "bg-card border-border shadow-sm hover:border-secondary/30 hover:shadow-xl hover:shadow-secondary/20 transition-all duration-300"
=======
                      : "bg-card hover:bg-muted/30 border-border shadow-sm"
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                    }`}
                    onClick={() => handleViewOnMap(branch)}
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded ${
                        branch.type === "Head Office" ? "bg-primary text-white" : "bg-secondary/20 text-primary"
                      }`}>
                        {branch.type}
                      </span>
                      {selectedBranch.id === branch.id && (
                        <div className="flex items-center gap-1 text-[10px] font-bold text-primary uppercase">
                          <div className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" /> Selected
                        </div>
                      )}
                    </div>
                    
                    <h3 className="text-xl font-bold text-foreground mb-4">{branch.name}</h3>
                    
                    <div className="space-y-3 mb-6">
                      <div className="flex gap-3 text-sm text-muted-foreground">
                        <MapPin className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                        <span>{branch.address}</span>
                      </div>
                      <div className="flex gap-3 text-sm text-muted-foreground">
                        <Phone className="h-4 w-4 shrink-0 text-primary" />
                        <span>{branch.phone}</span>
                      </div>
                      <div className="flex gap-3 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4 shrink-0 text-primary" />
                        <span>{branch.hours}</span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Button 
                        variant={selectedBranch.id === branch.id ? "default" : "outline"} 
                        size="sm" 
                        className="flex-1"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleViewOnMap(branch);
                        }}
                      >
                        <Navigation className="h-3.5 w-3.5 mr-2" /> View on Map
                      </Button>
                      <Button variant="ghost" size="sm" className="px-3" asChild>
                        <a href={`https://www.google.com/maps?q=${branch.name}`} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Global Map Card */}
            <div className="lg:col-span-7 sticky top-24 h-fit" ref={mapRef}>
<<<<<<< HEAD
              <div className="bg-card rounded-3xl border border-border overflow-hidden shadow-2xl transition-all duration-300 hover:border-secondary/30 hover:shadow-secondary/20 hover:shadow-2xl">
=======
              <div className="bg-card rounded-3xl border border-border overflow-hidden shadow-2xl">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <div className="p-6 border-b bg-muted/20">
                  <h3 className="font-bold text-foreground flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" /> 
                    {selectedBranch.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">{selectedBranch.address}</p>
                </div>
                <div className="relative aspect-video lg:aspect-square max-h-[600px] w-full bg-muted">
                  <iframe
                    title={selectedBranch.name}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    loading="lazy"
                    src={selectedBranch.mapUrl}
                    allowFullScreen
                  />
                  <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                    <Button variant="secondary" size="sm" className="shadow-lg" asChild>
                      <a href={`https://www.google.com/maps?q=${selectedBranch.name}`} target="_blank" rel="noopener noreferrer">
                        Open in Google Maps
                      </a>
                    </Button>
                  </div>
                </div>
                <div className="p-8 bg-surface">
                   <div className="flex flex-col md:flex-row gap-8 justify-between items-center text-center md:text-left">
                      <div>
                        <div className="text-sm font-bold text-primary mb-1">Visit Us Today</div>
                        <p className="text-xs text-muted-foreground">Our expert staff is ready to help you grow your wealth.</p>
                      </div>
                      <Button variant="accent" asChild>
                         <Link to="/contact">Schedule an Appointment</Link>
                      </Button>
                   </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32 bg-primary text-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">Beyond Our Branches</h2>
              <p className="text-white/80 text-lg mb-8 leading-relaxed">
                We believe in taking banking to where you are. In addition to our full-service branches, RGP MF maintains a network of over 50 ATMs and 200+ authorized agent points across the state.
              </p>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { label: "24/7 Access", desc: "Withdraw cash and check balances anytime." },
                  { label: "Cardless Withdrawals", desc: "No card? Use our mobile app to get cash." },
                  { label: "Instant Deposits", desc: "Deposit cash directly into your account at selected ATMs." },
                  { label: "Agent Locations", desc: "Pay bills and withdraw cash at local neighborhood points." }
                ].map((item) => (
                  <div key={item.label}>
                    <div className="font-bold text-secondary mb-1">{item.label}</div>
                    <div className="text-xs text-white/50">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
<<<<<<< HEAD
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 transition-all duration-300 hover:border-secondary/30 hover:shadow-2xl hover:shadow-secondary/20">
=======
            <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
               <h3 className="text-xl font-bold mb-4">Upcoming Locations</h3>
               <p className="text-sm text-white/60 mb-6">We're expanding rapidly to reach more communities. Watch out for our new branches opening soon in:</p>
               <ul className="space-y-4">
                  {[
                    "Ahoada West Regional Hub",
                    "Degema Water-Side Branch",
                    "Ahoada East Community Point",
                    "Khana Innovation Center"
                  ].map((loc) => (
                    <li key={loc} className="flex items-center gap-3">
                      <div className="h-2 w-2 rounded-full bg-secondary" />
                      <span className="font-medium">{loc}</span>
                    </li>
                  ))}
               </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-32">
        <div className="container text-center max-w-3xl">
          <h2 className="text-3xl font-bold text-foreground mb-6 font-serif">Can't find a branch nearby?</h2>
          <p className="text-muted-foreground mb-10 leading-relaxed">
            Don't worry. With the RGP MF Digital Banking app, you have a full-service branch right in your pocket. Perform transfers, pay bills, and manage your accounts from anywhere in the world.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" asChild>
              <Link to="/digital-banking">Go Digital</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/contact">Contact Support</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BranchesPage;
