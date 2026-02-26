import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import heroImage from "@/assets/hero-clinic.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-end">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Infinity Foot & Ankle modern clinic"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/40 to-secondary/20" />
      </div>

      {/* Large Overlaid Name - always visible */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <h1 className="font-serif text-[8vw] md:text-[6vw] lg:text-[4.5vw] font-light text-primary-foreground/15 uppercase tracking-[0.15em] leading-none select-none text-center">
          Infinity Foot &amp; Ankle
        </h1>
      </div>

      {/* Bottom Content */}
      <div className="relative w-full pb-20 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
          <div className="max-w-2xl animate-fade-in-up">
            <p className="text-xs font-sans uppercase tracking-[0.35em] text-primary-foreground/60 mb-6">
              Board-Certified Podiatrist · DeSoto · Dallas · Sunnyvale, TX
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-[1.05] text-primary-foreground mb-8">
              Advanced Foot &<br />Ankle Care
            </h2>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/request-an-appointment"
                className="px-8 py-3.5 bg-primary text-primary-foreground text-xs font-sans font-medium uppercase tracking-[0.2em] hover:bg-primary/90 transition-all duration-300 text-center"
              >
                Schedule Appointment
              </Link>
              <a
                href="tel:+19722745708"
                className="px-8 py-3.5 border border-primary-foreground/30 text-primary-foreground text-xs font-sans font-medium uppercase tracking-[0.2em] hover:bg-primary-foreground/10 transition-all duration-300 text-center"
              >
                Call (972) 274-5708
              </a>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary-foreground/40">
          <span className="text-[10px] font-sans uppercase tracking-[0.3em]">Scroll</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="absolute bottom-0 left-0 right-0 hidden md:flex items-center justify-between px-8 xl:px-16 py-4 bg-secondary/80 backdrop-blur-sm border-t border-primary-foreground/10">
        <a
          href="https://easypay5.com/swidgetR101/?m=tNCIAY/mz4lSDoNIEG8lvLeYBFcDDXsrH+TYKVLyMQrVS60DknFJJ02sLBrRqG9TuhJDpAGawU1JMKd64H6230pMpaAFM1dWI+WoBfxuBx0=&i=bhReW/HTLDU=&EINDEX=100"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 text-xs font-sans uppercase tracking-[0.2em] text-primary-foreground/70 hover:text-primary-foreground transition-colors"
        >
          <span className="w-8 h-8 border border-primary-foreground/30 rounded-full flex items-center justify-center">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </span>
          Online Scheduling
        </a>
        <a
          href="tel:+19722745708"
          className="flex items-center gap-3 text-xs font-sans uppercase tracking-[0.2em] text-primary-foreground/70 hover:text-primary-foreground transition-colors"
        >
          <span className="w-8 h-8 border border-primary-foreground/30 rounded-full flex items-center justify-center">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </span>
          (972) 274-5708
        </a>
        <div className="flex items-center gap-3 text-xs font-sans uppercase tracking-[0.2em] text-primary-foreground/70">
          <span className="w-8 h-8 border border-primary-foreground/30 rounded-full flex items-center justify-center">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </span>
          <span>
            <a href="https://www.google.com/maps/place/Infinity+Foot+%26+Ankle+-+DeSoto/@32.642802,-96.882069,89366m/data=!3m1!1e3!4m6!3m5!1s0x864e91608ccfa62f:0xac3189bac34443ca!8m2!3d32.6428108!4d-96.8789563!16s%2Fg%2F1tfrxx7k?hl=en-US&entry=ttu" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors cursor-pointer">DeSoto</a>
            {" · "}
            <a href="https://www.google.com/maps/place/3500+Oak+Lawn+Ave+%23+380,+Dallas,+TX+75219,+USA/@32.811842,-96.805029,89196m/data=!3m1!1e3!4m6!3m5!1s0x864e9ece500ba4a7:0xbb11b68159d33fb6!8m2!3d32.8118421!4d-96.8050287!16s%2Fg%2F11qpmz7r4r?hl=en-US&entry=ttu" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors cursor-pointer">Dallas</a>
            {" · "}
            <a href="https://www.google.com/maps/place/490+US+Hwy+80+%23200,+Sunnyvale,+TX+75182" target="_blank" rel="noopener noreferrer" className="hover:text-primary-foreground transition-colors cursor-pointer">Sunnyvale</a>
            , TX
          </span>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
