import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Compass, Home, MessageSquare, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -mr-64 -mt-64" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] -ml-64 -mb-64" />

      <div className="max-w-2xl w-full text-center relative z-10">
        <div className="mb-12 inline-flex items-center justify-center h-24 w-24 rounded-[2rem] bg-surface border border-border shadow-xl">
          <Compass className="h-12 w-12 text-primary animate-pulse" />
        </div>
        
        <h1 className="text-7xl md:text-9xl font-bold text-foreground/10 mb-[-1.5rem] md:mb-[-2.5rem] select-none">404</h1>
        <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 font-serif">Lost in the Digital Vault?</h2>
        
        <p className="text-lg text-muted-foreground mb-12 max-w-lg mx-auto leading-relaxed">
          The page you are looking for might have been moved, deleted, or never existed in our current infrastructure. Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="h-14 truncate px-8 rounded-2xl shadow-xl shadow-primary/20 w-full sm:w-auto" asChild>
            <Link to="/">
              <Home className="mr-2 h-5 w-5" /> Return to Dashboard
            </Link>
          </Button>
          <Button variant="outline" size="lg" className="h-14 px-8 rounded-2xl w-full sm:w-auto" asChild>
            <Link to="/contact">
              <MessageSquare className="mr-2 h-5 w-5" /> Contact Support
            </Link>
          </Button>
        </div>

        <button 
          onClick={() => window.history.back()}
          className="mt-12 text-sm font-bold text-muted-foreground hover:text-primary flex items-center justify-center gap-2 mx-auto transition-colors group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
          Previous Page
        </button>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground/30">
        Institutional Trust • River Growth Pathway Microfinance
      </div>
    </div>
  );
};

export default NotFound;

