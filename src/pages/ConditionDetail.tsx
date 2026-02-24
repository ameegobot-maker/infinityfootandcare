import { useParams, Link, Navigate } from "react-router-dom";
import Layout from "@/components/Layout";
import PageHeader from "@/components/PageHeader";
import {
  conditionsData,
  conditionCategories,
  getConditionById,
} from "@/data/conditions";
import { Phone, ChevronRight, AlertCircle, Stethoscope, ClipboardList, HeartPulse, HelpCircle } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { useEffect } from "react";

const ConditionDetail = () => {
  const { conditionId } = useParams<{ conditionId: string }>();
  const condition = conditionId ? getConditionById(conditionId) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [conditionId]);

  if (!condition) {
    return <Navigate to="/conditions" replace />;
  }

  const relatedConditions = condition.relatedConditions
    .map((id) => getConditionById(id))
    .filter(Boolean);

  const currentCategory = conditionCategories.find(
    (cat) => cat.name === condition.category
  );

  const sectionIcon = (Icon: typeof AlertCircle) => (
    <span className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
      <Icon className="w-5 h-5 text-primary" />
    </span>
  );

  const bulletList = (items: string[]) => (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
          <span className="body-text">{item}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <Layout>
      <Helmet>
        <title>
          {condition.name} | Foot & Ankle Specialist in DeSoto TX
        </title>
        <meta
          name="description"
          content={`Symptoms, causes, and advanced treatment for ${condition.name} at Infinity Foot & Ankle in DeSoto, TX. Board-certified podiatrist serving Dallas County and South Dallas.`}
        />
        <link
          rel="canonical"
          href={`https://infinityfootcare.lovable.app/conditions/${condition.id}`}
        />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalCondition",
            name: condition.name,
            description: condition.overview,
            url: `https://infinityfootcare.lovable.app/conditions/${condition.id}`,
            possibleTreatment: condition.treatments.map((t) => ({
              "@type": "MedicalTherapy",
              name: t,
            })),
            signOrSymptom: condition.symptoms.map((s) => ({
              "@type": "MedicalSignOrSymptom",
              name: s,
            })),
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: condition.faq.map((f) => ({
              "@type": "Question",
              name: f.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: f.answer,
              },
            })),
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://infinityfootcare.lovable.app/" },
              { "@type": "ListItem", position: 2, name: "Conditions", item: "https://infinityfootcare.lovable.app/conditions" },
              { "@type": "ListItem", position: 3, name: condition.name, item: `https://infinityfootcare.lovable.app/conditions/${condition.id}` },
            ],
          })}
        </script>
      </Helmet>

      <div>
        <PageHeader
          title={condition.name}
          subtitle={condition.category}
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Conditions", href: "/conditions" },
            { label: condition.name },
          ]}
        />

        <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20">
          <div className="container-luxury">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-14">
                {/* Overview */}
                <div>
                  <h2 className="font-serif text-2xl md:text-3xl font-light text-secondary mb-6">
                    What is {condition.name}?
                  </h2>
                  <p className="body-text leading-relaxed">{condition.overview}</p>
                </div>

                {/* Symptoms */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    {sectionIcon(AlertCircle)}
                    <h2 className="font-serif text-xl md:text-2xl font-medium text-secondary">
                      Symptoms
                    </h2>
                  </div>
                  {bulletList(condition.symptoms)}
                </div>

                {/* Causes */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    {sectionIcon(HelpCircle)}
                    <h2 className="font-serif text-xl md:text-2xl font-medium text-secondary">
                      Causes
                    </h2>
                  </div>
                  {bulletList(condition.causes)}
                </div>

                {/* Diagnosis */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    {sectionIcon(Stethoscope)}
                    <h2 className="font-serif text-xl md:text-2xl font-medium text-secondary">
                      Diagnosis
                    </h2>
                  </div>
                  {bulletList(condition.diagnosis)}
                </div>

                {/* Treatment Options */}
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    {sectionIcon(HeartPulse)}
                    <h2 className="font-serif text-xl md:text-2xl font-medium text-secondary">
                      Treatment Options
                    </h2>
                  </div>
                  {bulletList(condition.treatments)}
                  <p className="body-text text-sm mt-6 italic">
                    Our podiatrists in DeSoto, TX provide personalized treatment plans tailored to your specific condition and lifestyle. Serving patients throughout Dallas County and South Dallas.
                  </p>
                </div>

                {/* When to See a Podiatrist */}
                <div className="bg-primary/5 border border-primary/15 rounded-xl p-8">
                  <div className="flex items-center gap-3 mb-6">
                    {sectionIcon(ClipboardList)}
                    <h2 className="font-serif text-xl md:text-2xl font-medium text-secondary">
                      When to See a Podiatrist
                    </h2>
                  </div>
                  {bulletList(condition.whenToSee)}
                  <Link
                    to="/contact"
                    className="inline-block mt-6 px-8 py-3.5 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-secondary transition-colors duration-300"
                  >
                    Schedule a Consultation
                  </Link>
                </div>

                {/* FAQ */}
                {condition.faq.length > 0 && (
                  <div>
                    <h2 className="font-serif text-xl md:text-2xl font-medium text-secondary mb-8">
                      Frequently Asked Questions
                    </h2>
                    <div className="space-y-6">
                      {condition.faq.map((f, i) => (
                        <div
                          key={i}
                          className="border border-border rounded-lg p-6"
                        >
                          <h3 className="font-sans text-sm font-semibold text-secondary mb-3">
                            {f.question}
                          </h3>
                          <p className="body-text text-sm">{f.answer}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Related Conditions */}
                {relatedConditions.length > 0 && (
                  <div>
                    <h2 className="font-serif text-xl md:text-2xl font-medium text-secondary mb-6">
                      Related Conditions
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {relatedConditions.map((rc) =>
                        rc ? (
                          <Link
                            key={rc.id}
                            to={`/conditions/${rc.id}`}
                            className="group flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary/30 hover:shadow-sm transition-all"
                          >
                            <div>
                              <h3 className="font-serif text-base font-medium text-secondary group-hover:text-primary transition-colors">
                                {rc.name}
                              </h3>
                              <p className="text-xs font-sans text-muted-foreground mt-1 line-clamp-1">
                                {rc.shortDescription}
                              </p>
                            </div>
                            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary shrink-0 ml-3" />
                          </Link>
                        ) : null
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar */}
              <aside className="space-y-8">
                {/* Category Conditions Nav */}
                {currentCategory && (
                  <div className="border border-border rounded-lg overflow-hidden">
                    <h3 className="font-serif text-base font-medium text-secondary p-5 border-b border-border bg-muted/30">
                      {currentCategory.name}
                    </h3>
                    <nav className="flex flex-col">
                      {currentCategory.conditions.map((c) => (
                        <Link
                          key={c.id}
                          to={`/conditions/${c.id}`}
                          className={`px-5 py-3 text-sm font-sans border-b border-border last:border-b-0 transition-colors duration-200 ${
                            c.id === condition.id
                              ? "bg-primary text-primary-foreground font-medium"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          {c.name}
                        </Link>
                      ))}
                    </nav>
                  </div>
                )}

                {/* All Categories */}
                <div className="border border-border rounded-lg overflow-hidden">
                  <h3 className="font-serif text-base font-medium text-secondary p-5 border-b border-border bg-muted/30">
                    All Categories
                  </h3>
                  <nav className="flex flex-col">
                    {conditionCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/conditions?category=${encodeURIComponent(cat.name)}`}
                        className={`px-5 py-3 text-sm font-sans border-b border-border last:border-b-0 transition-colors duration-200 ${
                          cat.name === condition.category
                            ? "text-primary font-medium"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        {cat.name} ({cat.conditions.length})
                      </Link>
                    ))}
                  </nav>
                </div>

                {/* Need Help CTA */}
                <div className="bg-secondary rounded-lg p-6 text-center">
                  <h3 className="font-serif text-lg font-medium text-primary-foreground mb-3">
                    Need Help?
                  </h3>
                  <p className="text-xs text-primary-foreground/70 font-sans mb-5 leading-relaxed">
                    Our board-certified podiatrists in DeSoto, TX can diagnose and treat your condition. Serving Dallas County and South Dallas.
                  </p>
                  <a
                    href="tel:9722745708"
                    className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-primary text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary/90 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    Call (972) 274-5708
                  </a>
                  <Link
                    to="/contact"
                    className="inline-block w-full mt-3 px-6 py-3 border border-primary-foreground/30 text-primary-foreground text-sm font-sans font-semibold rounded-full hover:bg-primary-foreground/10 transition-colors text-center"
                  >
                    Schedule Online
                  </Link>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default ConditionDetail;
