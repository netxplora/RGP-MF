const stats = [
  { value: "50,000+", label: "Active Customers", sub: "Growing community of savers" },
  { value: "₦10B+", label: "Loans Disbursed", sub: "Fueling local businesses" },
  { value: "10,000+", label: "SMEs Supported", sub: "Driving economic progress" },
  { value: "2,500+", label: "Agent Points", sub: "Accessible banking everywhere" },
];

export function ImpactSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-[#0A2342]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} 
      />
      
      <div className="container relative z-10">
        <div className="text-center mb-16">
          <p className="text-sm font-bold text-secondary uppercase tracking-[0.2em] mb-3">Our Lasting Impact</p>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">Empowering Rivers State</h2>
          <div className="h-1 w-20 bg-secondary mx-auto rounded-full" />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map(({ value, label, sub }) => (
<<<<<<< HEAD
            <div key={label} className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-secondary/30 hover:shadow-2xl hover:shadow-secondary/20 transition-all duration-300 text-center">
=======
            <div key={label} className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-secondary/30 transition-all duration-300 text-center">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
              <p className="text-4xl md:text-5xl font-bold text-white mb-3 tracking-tight group-hover:scale-110 transition-transform duration-300">{value}</p>
              <p className="text-sm font-bold text-secondary uppercase tracking-wider mb-2">{label}</p>
              <p className="text-xs text-white/50 leading-relaxed font-medium">{sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-white/40 text-sm font-medium italic">
            "We aren't just a bank; we are the foundation of your financial future."
          </p>
        </div>
      </div>
    </section>
  );
}

