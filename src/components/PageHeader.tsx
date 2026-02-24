import { Link } from "react-router-dom";

interface Breadcrumb {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
}

const PageHeader = ({ title, subtitle, breadcrumbs }: PageHeaderProps) => {
  return (
    <section className="bg-secondary pt-32 md:pt-36 pb-16 md:pb-20 px-6 md:px-12 lg:px-20">
      <div className="container-luxury animate-fade-in">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="relative z-10 flex items-center gap-2 text-xs font-sans text-primary-foreground/60 mb-5">
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                {i > 0 && <span>/</span>}
                {crumb.href ? (
                  <Link to={crumb.href} className="hover:text-primary-foreground hover:underline transition-colors cursor-pointer">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-primary-foreground">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-primary-foreground mb-3">
          {title}
        </h1>
        {subtitle && (
          <p className="font-sans text-sm md:text-base text-primary-foreground/70 max-w-xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};

export default PageHeader;
