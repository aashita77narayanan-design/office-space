import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Search } from "lucide-react";

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 py-4">
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center transform group-hover:rotate-12 transition-transform">
              <div className="w-4 h-4 border-2 border-white rounded-sm" />
            </div>
            <span className="font-heading font-bold text-xl tracking-tight text-foreground uppercase">
              Officespaceindore
            </span>
          </a>
        </Link>

        {/* Navigation Links - Hidden on Mobile */}
        <div className="hidden md:flex items-center gap-8 font-medium text-sm text-muted-foreground">
          <Link href="/">
            <a className="text-foreground hover:text-primary transition-colors">
              Home
            </a>
          </Link>
          <Link href="/about">
            <a className="hover:text-primary transition-colors">About Us</a>
          </Link>
          <Link href="/services">
            <a className="hover:text-primary transition-colors">Services</a>
          </Link>
          <Link href="/residential">
            <a className="hover:text-primary transition-colors">Residential</a>
          </Link>
          <Link href="/events">
            <a className="hover:text-primary transition-colors">Events</a>
          </Link>
          <Link href="/contact">
            <a className="hover:text-primary transition-colors">Contact Us</a>
          </Link>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <Link href="/contact">
             <Button
               size="sm"
               className="bg-primary hover:bg-primary/90 text-white font-bold px-6 rounded-full shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5"
             >
               Get In Touch
             </Button>
          </Link>
        </div>
      </div>
    </nav>
  );
}