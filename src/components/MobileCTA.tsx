import { Phone, Calendar } from "lucide-react";

const MobileCTA = () => {
  return (
    <div className="mobile-cta-bar">
      <a
        href="tel:+19722745708"
        className="flex-1 flex items-center justify-center gap-2 py-4 text-secondary-foreground text-sm font-sans font-semibold border-r border-secondary-foreground/20"
      >
        <Phone className="w-4 h-4" />
        Call Now
      </a>
      <a
        href="/contact"
        className="flex-1 flex items-center justify-center gap-2 py-4 bg-primary text-primary-foreground text-sm font-sans font-semibold"
      >
        <Calendar className="w-4 h-4" />
        Book Appointment
      </a>
    </div>
  );
};

export default MobileCTA;
