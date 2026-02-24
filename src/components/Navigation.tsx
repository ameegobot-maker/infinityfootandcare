import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { Phone, Menu, X, ChevronDown } from "lucide-react";
import logo from "@/assets/logo.png";

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Physicians",
    href: "#",
    children: [
      { label: "Dr. Parul Patel", href: "/dr-parul-patel" },
      { label: "Dr. Shiori Takashima", href: "/dr-shiori-takashima" },
    ],
  },
  { label: "Services", href: "/services" },
  { label: "Conditions", href: "/conditions" },
  { label: "Cash Pay", href: "/cash-pay" },
  { label: "Surgery", href: "/services" },
  {
    label: "New Patients",
    href: "#",
    children: [
      { label: "New Patient Info", href: "/new-patient-information" },
      { label: "Insurance", href: "/insurance" },
      { label: "Patient Resources", href: "/patient-resources" },
    ],
  },
  {
    label: "Locations",
    href: "#",
    children: [
      { label: "DeSoto (Primary)", href: "/locations/desoto" },
      { label: "Dallas", href: "/locations/dallas" },
      { label: "Sunnyvale", href: "/locations/sunnyvale" },
    ],
  },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const location = useLocation();
  const dropdownTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isOpen) setExpandedMenu(null);
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    setOpenDropdown(null);
    setIsOpen(false);
  }, [location.pathname]);

  const handleDropdownEnter = (label: string) => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setOpenDropdown(label);
  };

  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 200);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
        ? "bg-background shadow-[0_1px_10px_rgba(0,0,0,0.06)]"
        : "bg-transparent"
        }`}
    >
      {/* Main Navigation Bar */}
      <div
        className={`flex items-center justify-between transition-all duration-500 overflow-visible ${scrolled
          ? "px-4 md:px-8 xl:px-12 py-2"
          : "px-6 md:px-8 xl:px-16 py-6 md:py-8"
          }`}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center shrink-0">
          <img
            src={logo}
            alt="Infinity Foot & Ankle"
            className={`w-auto transition-all duration-700 ease-in-out ${scrolled ? "h-10 md:h-11" : "h-16 md:h-20 lg:h-24"
              }`}
          />
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 ml-8">
          {navLinks.map((link) =>
            link.children ? (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => handleDropdownEnter(link.label)}
                onMouseLeave={handleDropdownLeave}
              >
                <button
                  className={`flex items-center gap-1 px-3 py-2 text-[13px] font-sans font-medium tracking-wide transition-colors rounded ${scrolled
                    ? link.children.some((c) => location.pathname === c.href)
                      ? "text-primary"
                      : "text-foreground/80 hover:text-primary"
                    : link.children.some((c) => location.pathname === c.href)
                      ? "text-white"
                      : "text-white/80 hover:text-white"
                    }`}
                >
                  {link.label}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-200 ${openDropdown === link.label ? "rotate-180" : ""
                      }`}
                  />
                </button>
                {/* Dropdown */}
                <div
                  className={`absolute top-full left-0 mt-0 min-w-[200px] bg-white border border-border rounded shadow-xl transition-all duration-200 ${openDropdown === link.label
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                    }`}
                >
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      to={child.href}
                      className={`block px-4 py-2.5 text-[13px] font-sans transition-colors ${location.pathname === child.href
                        ? "text-primary bg-primary/5"
                        : "text-foreground/70 hover:text-primary hover:bg-primary/5"
                        }`}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={link.href}
                to={link.href}
                className={`px-3 py-2 text-[13px] font-sans font-medium tracking-wide transition-colors rounded ${scrolled
                  ? location.pathname === link.href
                    ? "text-primary"
                    : "text-foreground/80 hover:text-primary"
                  : location.pathname === link.href
                    ? "text-white"
                    : "text-white/80 hover:text-white"
                  }`}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>

        {/* Right Side: CTA + Mobile Menu */}
        <div className="flex items-center gap-3 md:gap-5">
          <a
            href="https://www.infinityfootandankle.com/request-an-appointment/"
            target="_blank"
            rel="noopener noreferrer"
            className={`hidden md:inline-block text-[11px] font-sans font-medium uppercase tracking-[0.12em] transition-all duration-300 ${scrolled
              ? "px-5 py-2 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full"
              : "px-6 py-2.5 border border-primary-foreground/40 text-primary-foreground hover:bg-primary-foreground/10"
              }`}
          >
            Schedule Appointment
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden flex items-center gap-2 text-xs font-sans font-medium uppercase tracking-[0.2em] transition-colors ${isOpen
              ? "text-secondary-foreground relative z-50"
              : scrolled
                ? "text-foreground"
                : "text-primary-foreground"
              }`}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            <span className="hidden sm:inline">{isOpen ? "Close" : "Menu"}</span>
          </button>
        </div>
      </div>

      {/* Full-screen Menu Overlay (Mobile + Tablet) */}
      <div
        className={`fixed inset-0 bg-secondary z-40 transition-all duration-500 ease-in-out ${isOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
          }`}
      >
        <div className="flex flex-col items-center justify-center h-full overflow-y-auto py-20">
          <nav className="flex flex-col items-center gap-1">
            {navLinks.map((link, i) =>
              link.children ? (
                <div
                  key={link.label}
                  className="flex flex-col items-center"
                  style={{
                    transition: `opacity 0.4s ease ${i * 0.06}s, transform 0.4s ease ${i * 0.06}s`,
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen ? "translateY(0)" : "translateY(20px)",
                  }}
                >
                  <button
                    onClick={() =>
                      setExpandedMenu(expandedMenu === link.label ? null : link.label)
                    }
                    className="flex items-center gap-2 font-serif text-3xl md:text-4xl font-light tracking-wide text-secondary-foreground/70 hover:text-secondary-foreground transition-colors duration-300 py-3"
                  >
                    {link.label}
                    <ChevronDown
                      className={`w-5 h-5 transition-transform duration-300 ${expandedMenu === link.label ? "rotate-180" : ""
                        }`}
                    />
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-400 ease-in-out"
                    style={{
                      maxHeight: expandedMenu === link.label ? `${link.children.length * 56}px` : "0px",
                      opacity: expandedMenu === link.label ? 1 : 0,
                    }}
                  >
                    <div className="flex flex-col items-center gap-1 pb-2">
                      {link.children.map((child) => (
                        <Link
                          key={child.href}
                          to={child.href}
                          onClick={() => setIsOpen(false)}
                          className={`font-serif text-xl md:text-2xl font-light tracking-wide transition-colors duration-300 py-1 ${location.pathname === child.href
                            ? "text-primary"
                            : "text-secondary-foreground/50 hover:text-primary"
                            }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`font-serif text-3xl md:text-4xl font-light tracking-wide transition-colors duration-300 py-3 ${location.pathname === link.href
                    ? "text-primary"
                    : "text-secondary-foreground/70 hover:text-secondary-foreground"
                    }`}
                  style={{
                    transition: `opacity 0.4s ease ${i * 0.06}s, transform 0.4s ease ${i * 0.06}s, color 0.3s`,
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen ? "translateY(0)" : "translateY(20px)",
                  }}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>
          <div
            className="mt-12 flex items-center gap-8"
            style={{
              transition: "opacity 0.4s ease 0.5s, transform 0.4s ease 0.5s",
              opacity: isOpen ? 1 : 0,
              transform: isOpen ? "translateY(0)" : "translateY(20px)",
            }}
          >
            <a
              href="tel:+19722745708"
              className="flex items-center gap-2 text-xs font-sans uppercase tracking-[0.2em] text-secondary-foreground/60 hover:text-secondary-foreground transition-colors"
            >
              <Phone className="w-4 h-4" />
              (972) 274-5708
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
