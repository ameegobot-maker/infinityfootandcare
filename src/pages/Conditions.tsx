import { useState, useMemo } from "react";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import { Link } from "react-router-dom";
import { useFadeIn } from "@/hooks/use-fade-in";
import { conditionsData, conditionCategories } from "@/data/conditions";
import { Helmet } from "react-helmet-async";
import { Search, ChevronRight, Footprints, Activity, Bone, Zap, Heart, ShieldAlert, Stethoscope, CircleDot } from "lucide-react";

const categoryIcons: Record<string, React.ReactNode> = {
  "Foot Pain & Deformities": <Footprints className="w-5 h-5" />,
  "Heel & Arch Conditions": <Activity className="w-5 h-5" />,
  "Sports & Tendon Injuries": <Zap className="w-5 h-5" />,
  "Fractures & Trauma": <Bone className="w-5 h-5" />,
  "Nerve & Circulation": <Heart className="w-5 h-5" />,
  "Skin, Nails & Infections": <ShieldAlert className="w-5 h-5" />,
  "Arthritis & Systemic Conditions": <Stethoscope className="w-5 h-5" />,
  "Masses & Tumors": <CircleDot className="w-5 h-5" />,
};

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const Conditions = () => {
  const ref = useFadeIn();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"category" | "alphabetical">("category");

  const filteredConditions = useMemo(() => {
    let results = conditionsData;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.shortDescription.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
      );
    }
    if (activeCategory) {
      results = results.filter((c) => c.category === activeCategory);
    }
    return results;
  }, [searchQuery, activeCategory]);

  const filteredCategories = useMemo(() => {
    if (searchQuery.trim() || activeCategory) {
      return conditionCategories
        .map((cat) => ({
          ...cat,
          conditions: cat.conditions.filter((c) =>
            filteredConditions.some((fc) => fc.id === c.id)
          ),
        }))
        .filter((cat) => cat.conditions.length > 0);
    }
    return conditionCategories;
  }, [filteredConditions, searchQuery, activeCategory]);

  const alphabeticalGroups = useMemo(() => {
    const sorted = [...filteredConditions].sort((a, b) =>
      a.name.localeCompare(b.name)
    );
    const groups: Record<string, typeof sorted> = {};
    sorted.forEach((c) => {
      const letter = c.name[0].toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(c);
    });
    return groups;
  }, [filteredConditions]);

  const availableLetters = useMemo(
    () => new Set(Object.keys(alphabeticalGroups)),
    [alphabeticalGroups]
  );

  return (
    <Layout>
      <Helmet>
        <title>Conditions We Treat | Foot & Ankle Specialist in DeSoto TX</title>
        <meta
          name="description"
          content="Comprehensive guide to foot and ankle conditions treated at Infinity Foot & Ankle in DeSoto, TX. Symptoms, causes, and advanced treatment options."
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            name: "Infinity Foot & Ankle",
            description: "Expert diagnosis and treatment for a full range of foot and ankle conditions in DeSoto, Dallas County, TX.",
            url: "https://infinityfootcare.lovable.app/conditions",
            address: {
              "@type": "PostalAddress",
              addressLocality: "DeSoto",
              addressRegion: "TX",
            },
          })}
        </script>
      </Helmet>

      <div ref={ref}>
        <PageHeader
          title="Conditions We Treat"
          subtitle="Expert diagnosis and treatment for a comprehensive range of foot and ankle conditions."
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Conditions" },
          ]}
        />

        {/* Intro + Search */}
        <section className="py-12 md:py-16 px-6 md:px-12 lg:px-20 bg-background">
          <div className="container-luxury">
            <p className="body-text max-w-3xl mb-10">
              At Infinity Foot & Ankle, we diagnose and treat a full range of foot and ankle conditions using advanced, evidence-based care. Explore common conditions below to learn symptoms, causes, and treatment options.
            </p>

            {/* Search Bar */}
            <div className="relative max-w-xl mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search conditions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 rounded-lg border border-border bg-background text-foreground text-sm font-sans placeholder:text-muted-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground"
                >
                  Clear
                </button>
              )}
            </div>

            {/* View Toggle + Category Filters */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <div className="flex rounded-lg border border-border overflow-hidden mr-4">
                <button
                  onClick={() => setViewMode("category")}
                  className={`px-4 py-2 text-xs font-sans font-medium transition-colors ${viewMode === "category" ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-muted"}`}
                >
                  By Category
                </button>
                <button
                  onClick={() => setViewMode("alphabetical")}
                  className={`px-4 py-2 text-xs font-sans font-medium transition-colors ${viewMode === "alphabetical" ? "bg-primary text-primary-foreground" : "bg-background text-muted-foreground hover:bg-muted"}`}
                >
                  A–Z
                </button>
              </div>

              <button
                onClick={() => setActiveCategory(null)}
                className={`px-3 py-1.5 rounded-full text-xs font-sans font-medium border transition-colors ${!activeCategory ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"}`}
              >
                All
              </button>
              {conditionCategories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() =>
                    setActiveCategory(
                      activeCategory === cat.name ? null : cat.name
                    )
                  }
                  className={`px-3 py-1.5 rounded-full text-xs font-sans font-medium border transition-colors ${activeCategory === cat.name ? "bg-primary text-primary-foreground border-primary" : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Results count */}
            {(searchQuery || activeCategory) && (
              <p className="text-xs font-sans text-muted-foreground mb-6">
                Showing {filteredConditions.length} of {conditionsData.length} conditions
              </p>
            )}
          </div>
        </section>

        {/* Alphabetical Index Bar */}
        {viewMode === "alphabetical" && (
          <div className="px-6 md:px-12 lg:px-20 pb-4">
            <div className="container-luxury flex flex-wrap gap-1">
              {alphabet.map((letter) => (
                <a
                  key={letter}
                  href={availableLetters.has(letter) ? `#letter-${letter}` : undefined}
                  className={`w-8 h-8 flex items-center justify-center rounded text-xs font-sans font-semibold transition-colors ${
                    availableLetters.has(letter)
                      ? "text-primary hover:bg-primary hover:text-primary-foreground cursor-pointer"
                      : "text-muted-foreground/30 cursor-default"
                  }`}
                >
                  {letter}
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Category View */}
        {viewMode === "category" && (
          <section className="pb-16 md:pb-24 px-6 md:px-12 lg:px-20">
            <div className="container-luxury space-y-16">
              {filteredCategories.map((category) => (
                <div key={category.slug} className="fade-up">
                  <div className="flex items-center gap-3 mb-8">
                    <span className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      {categoryIcons[category.name]}
                    </span>
                    <h2 className="font-serif text-2xl md:text-3xl font-medium text-secondary">
                      {category.name}
                    </h2>
                    <span className="text-xs font-sans text-muted-foreground ml-1">
                      ({category.conditions.length})
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {category.conditions.map((condition) => (
                      <Link
                        key={condition.id}
                        to={`/conditions/${condition.id}`}
                        className="group p-6 rounded-lg border border-border bg-background hover:border-primary/30 hover:shadow-md transition-all duration-300"
                      >
                        <h3 className="font-serif text-lg font-medium text-secondary mb-2 group-hover:text-primary transition-colors">
                          {condition.name}
                        </h3>
                        <p className="body-text text-sm mb-4 line-clamp-2">
                          {condition.shortDescription}
                        </p>
                        <span className="inline-flex items-center gap-1 text-sm font-sans font-semibold text-primary">
                          Learn More <ChevronRight className="w-4 h-4" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}

              {filteredCategories.length === 0 && (
                <div className="text-center py-16">
                  <p className="body-text text-lg">No conditions found matching your search.</p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory(null);
                    }}
                    className="mt-4 text-sm font-sans font-semibold text-primary hover:underline"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Alphabetical View */}
        {viewMode === "alphabetical" && (
          <section className="pb-16 md:pb-24 px-6 md:px-12 lg:px-20">
            <div className="container-luxury space-y-10">
              {alphabet
                .filter((letter) => alphabeticalGroups[letter])
                .map((letter) => (
                  <div key={letter} id={`letter-${letter}`} className="fade-up">
                    <h2 className="font-serif text-3xl font-medium text-primary mb-6 border-b border-border pb-2">
                      {letter}
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      {alphabeticalGroups[letter].map((condition) => (
                        <Link
                          key={condition.id}
                          to={`/conditions/${condition.id}`}
                          className="group p-5 rounded-lg border border-border bg-background hover:border-primary/30 hover:shadow-md transition-all duration-300"
                        >
                          <h3 className="font-serif text-lg font-medium text-secondary mb-1 group-hover:text-primary transition-colors">
                            {condition.name}
                          </h3>
                          <p className="text-xs font-sans text-primary/70 mb-2">{condition.category}</p>
                          <p className="body-text text-sm line-clamp-2">
                            {condition.shortDescription}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="section-padding bg-secondary">
          <div className="container-luxury text-center fade-up">
            <h2 className="font-serif text-3xl md:text-4xl font-medium text-primary-foreground mb-4">
              Experiencing Foot or Ankle Pain?
            </h2>
            <p className="text-sm font-sans text-primary-foreground/70 mb-8 max-w-xl mx-auto">
              Schedule an evaluation with our board-certified podiatrist in DeSoto, TX. Serving DeSoto, Dallas County, and South Dallas.
            </p>
            <Link
              to="/contact"
              className="inline-block px-10 py-4 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-all duration-300"
            >
              Schedule Appointment
            </Link>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Conditions;
