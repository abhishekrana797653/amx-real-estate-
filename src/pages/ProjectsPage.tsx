import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { PROJECTS_LIST } from "../data/projects";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/MotionPrimitives";

export function ProjectsPage({
  initialFilter = "all",
}: {
  initialFilter?: "all" | "featured" | "residential" | "industrial";
}) {
  const [filter, setFilter] = useState<"all" | "residential" | "industrial">(
    initialFilter === "featured" ? "all" : initialFilter
  );

  useEffect(() => {
    if (initialFilter !== "featured") {
      setFilter(initialFilter);
    }
  }, [initialFilter]);

  const isFeaturedOnly = initialFilter === "featured";
  const visibleProjects = isFeaturedOnly
    ? PROJECTS_LIST.filter((p) => p.featured)
    : filter === "all"
      ? PROJECTS_LIST
      : PROJECTS_LIST.filter((p) => p.type === filter);

  const heroTitle = isFeaturedOnly ? "Featured Project" : "Our Projects";
  const heroSubtitle = isFeaturedOnly
    ? "Our Signature Development"
    : "Building Excellence";

  return (
    <div data-testid="v13-projects-page">
      <PageHero
        title={heroTitle}
        subtitle={heroSubtitle}
        backgroundImage="/assets/hero-skyline.jpg"
      />

      <section className="py-20 lg:py-32 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {!isFeaturedOnly && (
            <div className="flex flex-wrap gap-3 mb-12 justify-center">
              {(["all", "residential", "industrial"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-5 py-2 text-xs uppercase tracking-wider border transition-all ${
                    filter === tab
                      ? "bg-[#0A4F3B] text-white border-[#0A4F3B]"
                      : "border-gray-200 text-[#4A4A4A] hover:border-[#0A4F3B]"
                  }`}
                >
                  {tab === "all" ? "All Projects" : tab}
                </button>
              ))}
            </div>
          )}

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.05}>
                <Link
                  to={`/projects/${project.id}`}
                  className="group block bg-white border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow h-full"
                >
                  <div className="overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-[220px] object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs uppercase tracking-wider text-[#C4A265]">
                        {project.categoryLabel}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 ${
                          project.status === "Delivered"
                            ? "bg-[#0A4F3B]/10 text-[#0A4F3B]"
                            : "bg-[#C4A265]/10 text-[#C4A265]"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl text-[#0A0A0A] mb-2">
                      {project.name}
                    </h3>
                    <p className="text-sm text-[#4A4A4A] mb-4 leading-relaxed">
                      {project.desc}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-[#4A4A4A]">
                      <MapPin size={12} className="text-[#C4A265]" />
                      <span>{project.location}</span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
