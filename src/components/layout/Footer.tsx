import { Link } from "react-router-dom";
import { Dumbbell, Facebook, Instagram, Youtube, Mail } from "lucide-react";

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = {
    platform: [
      { label: "Kryefaqja", to: "/" },
      { label: "Programet", to: "/programs" },
      { label: "Si Funksionon", to: "/how-it-works" },
      { label: "Kalkulatori BMI", to: "/bmi" },
    ],
    company: [
      { label: "Rreth Nesh", to: "/about" },
      { label: "Pyetje të Shpeshta", to: "/faq" },
      { label: "Kontakti", to: "/contact" },
    ],
  };

  const socials = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Youtube, href: "#", label: "Youtube" },
    { icon: Mail, href: "mailto:info@fitkosova.com", label: "Email" },
  ];

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                <Dumbbell className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-display text-2xl tracking-wide">FITKOSOVA</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-6">
              Platforma #1 e fitnesit në Kosovë. Stërvitje profesionale, programe
              të personalizuara dhe ndjekje e progresit për të gjithë.
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-secondary/50 flex items-center justify-center hover:bg-primary/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Platform Links */}
          <div>
            <h3 className="font-display text-lg mb-4">PLATFORMA</h3>
            <ul className="space-y-3">
              {links.platform.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-display text-lg mb-4">KOMPANIA</h3>
            <ul className="space-y-3">
              {links.company.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-display text-lg mb-4">MBANI KONTAKTIN</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Ndiqni rrjetet tona sociale për këshilla fitnesit dhe lajme.
            </p>
            <div className="p-4 rounded-lg bg-secondary/30 border border-border">
              <p className="text-xs text-muted-foreground mb-2">Na vizitoni në:</p>
              <p className="text-sm font-medium text-primary">info@fitkosova.com</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} FitKosova. Të gjitha të drejtat e rezervuara.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <Link to="/faq" className="hover:text-primary transition-colors">
              Kushtet e Përdorimit
            </Link>
            <Link to="/faq" className="hover:text-primary transition-colors">
              Privatësia
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;