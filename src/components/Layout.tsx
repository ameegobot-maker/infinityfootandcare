import { ReactNode } from "react";
import Navigation from "./Navigation";
import Footer from "./Footer";
import MobileCTA from "./MobileCTA";
import ScrollToTop from "./ScrollToTop";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navigation />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileCTA />
    </div>
  );
};

export default Layout;
