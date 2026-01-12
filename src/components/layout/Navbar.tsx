import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Dumbbell, User, BarChart3, Calculator, Home, LogOut, Menu, X, Info, HelpCircle, Mail } from "lucide-react";
import { useState } from "react";

export const Navbar = () => {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Public links - always visible
  const publicLinks = [
    { to: "/", label: "Kryefaqja", icon: Home },
    { to: "/programs", label: "Programet", icon: Dumbbell },
    { to: "/how-it-works", label: "Si Funksionon", icon: Info },
    { to: "/about", label: "Rreth Nesh", icon: User },
    { to: "/faq", label: "FAQ", icon: HelpCircle },
    { to: "/contact", label: "Kontakti", icon: Mail },
  ];

  // User-only links - require authentication
  const userOnlyLinks = [
    { to: "/workouts", label: "Stërvitjet", icon: Dumbbell },
    { to: "/bmi", label: "Kalkulatori BMI", icon: Calculator },
    { to: "/progress", label: "Progresi Im", icon: BarChart3 },
    { to: "/profile", label: "Profili Im", icon: User },
  ];

  // Combined navigation: user sees both public + user links
  const navLinks = user 
    ? [
        { to: "/", label: "Kryefaqja", icon: Home },
        ...userOnlyLinks,
        { to: "/programs", label: "Programet", icon: Info },
      ]
    : publicLinks;
  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl md:text-2xl tracking-wide">FITKOSOVA</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                <Button
                  variant={isActive(link.to) ? "default" : "ghost"}
                  size="sm"
                  className="gap-2"
                >
                  <link.icon className="w-4 h-4" />
                  {link.label}
                </Button>
              </Link>
            ))}
            {user ? (
              <Button variant="ghost" size="sm" onClick={signOut} className="gap-2 ml-2">
                <LogOut className="w-4 h-4" />
                Dilni
              </Button>
            ) : (
              <Link to="/auth">
                <Button variant="default" size="sm" className="ml-2">Kyçu</Button>
              </Link>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {isOpen && (
          <div className="lg:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link key={link.to} to={link.to} onClick={() => setIsOpen(false)}>
                  <Button
                    variant={isActive(link.to) ? "default" : "ghost"}
                    className="w-full justify-start gap-2"
                  >
                    <link.icon className="w-4 h-4" />
                    {link.label}
                  </Button>
                </Link>
              ))}
              {user ? (
                <Button variant="ghost" onClick={signOut} className="w-full justify-start gap-2">
                  <LogOut className="w-4 h-4" />
                  Dilni
                </Button>
              ) : (
                <Link to="/auth" onClick={() => setIsOpen(false)}>
                  <Button variant="default" className="w-full">Kyçu / Regjistrohu</Button>
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};