import { Link } from "react-router-dom";
import { Phone, MapPin, Clock, Mail } from "lucide-react";
import logo from "@/assets/logo.png";

const footerLinks = {
  services: [
    { label: "Diabetic Foot Care", href: "/services/diabetic-foot-care" },
    { label: "Heel Pain", href: "/services/heel-pain" },
    { label: "Wound Care", href: "/services/wound-care" },
    { label: "Laser Treatment", href: "/services/laser-treatment" },
    { label: "Custom Orthotics", href: "/services/orthotics" },
    { label: "Nail Fungus", href: "/services/nail-fungus" },
    { label: "Surgical Treatment", href: "/services/surgical-treatment" },
  ],
  conditions: [
    { label: "Bunions", href: "/conditions/bunions" },
    { label: "Hammertoes", href: "/conditions/hammertoes" },
    { label: "Ankle Sprains", href: "/conditions/ankle-sprains" },
    { label: "Athlete's Foot", href: "/conditions/athletes-foot" },
    { label: "Flat Feet", href: "/conditions/flat-feet" },
    { label: "Ingrown Toenails", href: "/conditions/ingrown-toenails" },
    { label: "Nail Fungus", href: "/conditions/nail-fungus" },
  ],
  quickLinks: [
    { label: "Dr. Parul Patel", href: "/dr-parul-patel" },
    { label: "Dr. Shiori Takashima", href: "/dr-shiori-takashima" },
    { label: "New Patient Info", href: "/new-patient-information" },
    { label: "Insurance", href: "/insurance" },
    { label: "Cash Pay Pricing", href: "/cash-pay" },
    { label: "Patient Resources", href: "/patient-resources" },
    { label: "Contact", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
};

const Footer = () => {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container-luxury py-24 pb-32 md:py-32 px-6 md:px-12 lg:px-20">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8">
          {/* Brand & Contact */}
          <div className="lg:col-span-1">
            <img src={logo} alt="Infinity Foot & Ankle" className="h-16 w-auto mb-8 brightness-0 invert" />
            <div className="space-y-4">
              <a href="tel:+19722745708" className="flex items-start gap-3 text-secondary-foreground/60 hover:text-secondary-foreground transition-colors">
                <Phone className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.5} />
                <span className="text-sm font-sans font-light">(972) 274-5708</span>
              </a>
              <div className="flex items-start gap-3 text-secondary-foreground/60">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.5} />
                <div className="text-sm font-sans font-light space-y-2">
                  <a href="https://www.google.com/maps/place/Infinity+Foot+%26+Ankle+-+DeSoto/@32.642802,-96.882069,89366m/data=!3m1!1e3!4m6!3m5!1s0x864e91608ccfa62f:0xac3189bac34443ca!8m2!3d32.6428108!4d-96.8789563!16s%2Fg%2F1tfrxx7k?hl=en-US&entry=ttu" target="_blank" rel="noopener noreferrer" className="block hover:text-secondary-foreground transition-colors">2611 Bolton Boone Dr, DeSoto, TX 75115</a>
                  <a href="https://www.google.com/maps/place/3500+Oak+Lawn+Ave+%23+380,+Dallas,+TX+75219,+USA/@32.811842,-96.805029,89196m/data=!3m1!1e3!4m6!3m5!1s0x864e9ece500ba4a7:0xbb11b68159d33fb6!8m2!3d32.8118421!4d-96.8050287!16s%2Fg%2F11qpmz7r4r?hl=en-US&entry=ttu" target="_blank" rel="noopener noreferrer" className="block hover:text-secondary-foreground transition-colors">3500 Oaklawn Ave #380, Dallas, TX 75219</a>
                  <a href="https://www.google.com/maps/place/490+US+Hwy+80+%23200,+Sunnyvale,+TX+75182" target="_blank" rel="noopener noreferrer" className="block hover:text-secondary-foreground transition-colors">490 US Highway 80 #200, Sunnyvale, TX 75182</a>
                </div>
              </div>
              <div className="flex items-start gap-3 text-secondary-foreground/60">
                <Clock className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.5} />
                <span className="text-sm font-sans font-light">
                  Mon–Thu: 8:30am – 4:30pm<br />
                  Fri: 8:00am – 12:00pm
                </span>
              </div>
              <a href="mailto:info@infinityfootandankle.com" className="flex items-start gap-3 text-secondary-foreground/60 hover:text-secondary-foreground transition-colors">
                <Mail className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.5} />
                <span className="text-sm font-sans font-light">info@infinityfootandankle.com</span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-sans font-medium uppercase tracking-[0.2em] text-secondary-foreground/40 mb-8">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm font-sans font-light text-secondary-foreground/60 hover:text-secondary-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Conditions */}
          <div>
            <h4 className="text-xs font-sans font-medium uppercase tracking-[0.2em] text-secondary-foreground/40 mb-8">Conditions</h4>
            <ul className="space-y-3">
              {footerLinks.conditions.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm font-sans font-light text-secondary-foreground/60 hover:text-secondary-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-sans font-medium uppercase tracking-[0.2em] text-secondary-foreground/40 mb-8">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.label}>
                  <Link to={link.href} className="text-sm font-sans font-light text-secondary-foreground/60 hover:text-secondary-foreground transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-20 pt-8 border-t border-secondary-foreground/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs font-sans font-light text-secondary-foreground/30">
              © {new Date().getFullYear()} Infinity Foot & Ankle. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link to="/privacy-policy" className="text-xs font-sans font-light text-secondary-foreground/30 hover:text-secondary-foreground/60 transition-colors">
                Privacy Policy
              </Link>
              <span className="text-xs text-secondary-foreground/15">|</span>
              <Link to="/contact" className="text-xs font-sans font-light text-secondary-foreground/30 hover:text-secondary-foreground/60 transition-colors">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
