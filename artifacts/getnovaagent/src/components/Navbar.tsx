import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  const [, setLocation] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/60 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
          <span className="text-lg font-bold tracking-tight text-white" data-testid="text-logo">
            GetNovaAgent
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#features" className="hover:text-primary transition-colors" data-testid="link-nav-features">Features</Link>
          <Link href="#pricing" className="hover:text-primary transition-colors" data-testid="link-nav-pricing">Pricing</Link>
          <Link href="#about" className="hover:text-primary transition-colors" data-testid="link-nav-about">About</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Button 
            className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all"
            data-testid="button-nav-get-started"
            onClick={() => setLocation("/dashboard")}
          >
            Get Started
          </Button>
        </div>
      </div>
    </header>
  );
}
