import { Smartphone, Download, Star, Send, CreditCard, Receipt, ArrowUpRight, ArrowDownLeft, Eye, LayoutGrid, Bell, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MobileAppSection() {
  return (
    <section className="py-24 overflow-hidden">
      <div className="container">
<<<<<<< HEAD
        <div className="relative bg-card rounded-[3rem] border border-border/50 shadow-2xl overflow-hidden transition-all duration-300 hover:border-secondary/30 hover:shadow-secondary/20">
=======
        <div className="relative bg-card rounded-[3rem] border border-border/50 shadow-2xl overflow-hidden">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full -mr-64 -mt-64 blur-[100px]" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-secondary/10 rounded-full -ml-32 -mb-32 blur-[80px]" />

          <div className="grid lg:grid-cols-2 lg:items-center relative z-10">
            {/* Content Side */}
            <div className="p-10 md:p-16 lg:p-20 order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
                <Smartphone className="h-4 w-4" />
                Digital Banking Excellence
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 font-serif leading-tight">
                Your Bank, <br />Always in Your Pocket
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-xl">
                Experience the next level of financial control. Our mobile app puts the power of River Growth Pathway Microfinance directly in your hands—fast, secure, and intuitive solutions for every Rivers State resident.
              </p>

              <div className="grid sm:grid-cols-2 gap-8 mb-10">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="font-semibold text-foreground text-sm">Biometric Security</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="font-semibold text-foreground text-sm">Real-time Notifications</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="font-semibold text-foreground text-sm">24/7 USSD Support</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="font-semibold text-foreground text-sm">Instant Transfers</span>
                  </div>
                </div>
              </div>

<<<<<<< HEAD
              <div className="flex items-center gap-6 mb-10 p-4 rounded-2xl bg-muted/30 border border-border/50 w-fit transition-all duration-300 hover:border-secondary/30 hover:shadow-lg hover:shadow-secondary/20">
=======
              <div className="flex items-center gap-6 mb-10 p-4 rounded-2xl bg-muted/30 border border-border/50 w-fit">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-10 w-10 rounded-full border-2 border-card bg-muted flex items-center justify-center overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="User" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-secondary text-secondary" />
                    ))}
                  </div>
                  <p className="text-[11px] text-muted-foreground font-medium uppercase tracking-wider">50,000+ Active Users</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="h-14 px-8 rounded-2xl gap-3 text-base shadow-lg shadow-primary/20">
                  <Download className="h-5 w-5" /> App Store
                </Button>
                <Button variant="outline" size="lg" className="h-14 px-8 rounded-2xl gap-3 text-base">
                  <Download className="h-5 w-5" /> Google Play
                </Button>
              </div>
            </div>

            {/* Mockup Side */}
            <div className="bg-primary/5 lg:bg-transparent p-12 lg:p-20 flex justify-center order-1 lg:order-2">
              <div className="relative">
                {/* Phone Frame */}
                <div className="relative w-[320px] h-[640px] bg-[#050505] rounded-[3.5rem] border-[10px] border-[#1a1a1a] shadow-[0_0_0_2px_rgba(255,255,255,0.1),0_50px_100px_-20px_rgba(0,0,0,0.5)] overflow-hidden scale-90 md:scale-100 origin-center transition-transform duration-500 hover:scale-105">
                  {/* Dynamic Island / Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#050505] rounded-b-2xl z-50" />

                  {/* App UI Header */}
                  <div className="p-6 pt-12 bg-primary text-white space-y-6">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-full bg-white/20 border border-white/10 flex items-center justify-center">
                          <User className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="text-[10px] text-white/60 font-medium">Welcome back,</p>
                          <p className="text-sm font-bold">Samuel Okon</p>
                        </div>
                      </div>
                      <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center relative">
                        <Bell className="h-5 w-5" />
                        <span className="absolute top-2.5 right-2.5 h-1.5 w-1.5 rounded-full bg-secondary" />
                      </div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6 border border-white/10 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                      <div className="relative z-10">
                        <div className="flex justify-between items-center mb-1">
                          <p className="text-[10px] font-medium text-white/70 uppercase tracking-widest">Total Balance</p>
                          <Eye className="h-4 w-4 text-white/50" />
                        </div>
                        <p className="text-2xl font-bold tracking-tight">₦4,250,850.00</p>
                        <div className="mt-4 flex items-center gap-2">
                          <div className="px-2 py-0.5 rounded bg-secondary/20 text-secondary text-[8px] font-bold">SAVINGS ACCT</div>
                          <p className="text-[10px] text-white/50 font-mono">**** 4291</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* App UI Body */}
                  <div className="p-6 bg-[#f8fafc] h-full space-y-8">
                    {/* Quick Actions */}
                    <div className="grid grid-cols-4 gap-4">
                      {[
                        { icon: Send, label: "Send", color: "bg-blue-600 shadow-blue-500/20" },
                        { icon: CreditCard, label: "Pay", color: "bg-purple-600 shadow-purple-500/20" },
                        { icon: Receipt, label: "Bills", color: "bg-emerald-600 shadow-emerald-500/20" },
                        { icon: LayoutGrid, label: "More", color: "bg-orange-600 shadow-orange-500/20" },
                      ].map((action) => (
                        <div key={action.label} className="text-center space-y-2">
                          <div className={`h-12 w-12 rounded-2xl ${action.color} flex items-center justify-center shadow-lg text-white mx-auto`}>
                            <action.icon className="h-5 w-5" />
                          </div>
                          <span className="text-[10px] font-bold text-slate-500">{action.label}</span>
                        </div>
                      ))}
                    </div>

                    {/* Recent Transactions */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-sm font-bold text-slate-900">Recent Activity</h3>
                        <span className="text-[10px] font-bold text-primary cursor-pointer hover:underline">View All</span>
                      </div>
                      <div className="space-y-3 pb-24">
                        {[
                          { title: "Transfer to Musa", amount: "-₦25,000", type: "out", time: "2:15 PM" },
                          { title: "Salary Deposit", amount: "+₦450,000", type: "in", time: "10:30 AM" },
                          { title: "ATM Withdrawal", amount: "-₦10,000", type: "out", time: "Yesterday" },
                        ].map((tx, i) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                            <div className="flex items-center gap-3">
                              <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${tx.type === 'in' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                                {tx.type === 'in' ? <ArrowDownLeft className="h-4 w-4" /> : <ArrowUpRight className="h-4 w-4" />}
                              </div>
                              <div>
                                <p className="text-xs font-bold text-slate-800">{tx.title}</p>
                                <p className="text-[9px] text-slate-400 font-medium">{tx.time}</p>
                              </div>
                            </div>
                            <p className={`text-xs font-bold ${tx.type === 'in' ? 'text-emerald-600' : 'text-slate-800'}`}>{tx.amount}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Navigation */}
                  <div className="absolute bottom-0 inset-x-0 h-20 bg-white border-t border-slate-100 px-8 flex items-center justify-between z-50">
                    <div className="flex flex-col items-center gap-1 text-primary">
                      <LayoutGrid className="h-5 w-5" />
                      <span className="text-[8px] font-bold uppercase tracking-tighter">Home</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 text-slate-400">
                      <Receipt className="h-5 w-5" />
                      <span className="text-[8px] font-bold uppercase tracking-tighter">History</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 text-slate-400">
                      <CreditCard className="h-5 w-5" />
                      <span className="text-[8px] font-bold uppercase tracking-tighter">Cards</span>
                    </div>
                    <div className="flex flex-col items-center gap-1 text-slate-400">
                      <User className="h-5 w-5" />
                      <span className="text-[8px] font-bold uppercase tracking-tighter">Account</span>
                    </div>
                  </div>
                </div>

                {/* Floating indicator */}
<<<<<<< HEAD
                <div className="absolute -right-8 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-md p-5 rounded-[2rem] border border-border shadow-2xl space-y-3 z-50 transform transition-all duration-300 hover:scale-110 hover:border-secondary/30 hover:shadow-secondary/20 hidden md:block">
=======
                <div className="absolute -right-8 top-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-md p-5 rounded-[2rem] border border-border shadow-2xl space-y-3 z-50 transform hover:scale-110 transition-transform hidden md:block">
>>>>>>> f0a19fc4d18dcf30ca06a432fc8e848784ba798e
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-emerald-500 text-white flex items-center justify-center animate-pulse">
                      <ArrowDownLeft className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-foreground">Inflow Received</p>
                      <p className="text-lg font-bold text-emerald-600">₦450,000</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
